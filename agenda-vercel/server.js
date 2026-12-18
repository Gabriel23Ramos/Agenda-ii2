'use strict';
const path = require('path');
const express = require('express');
const { openDb } = require('./lib/db');
const { hashPassword, verifyPassword, newToken, sha256, safeEqual } = require('./lib/crypto');

const COLS = new Set(['alunos', 'eventos', 'pagamentos', 'registros', 'tarefas']);
const ID_RE = /^[A-Za-z0-9_\-.:@+]{1,200}$/;
const SESSION_MS = 30 * 24 * 3600 * 1000;
const COOKIE = 'agenda_sid';
const MAX_DOC_BYTES = 64 * 1024;
const MAX_DOCS_PER_USER = 20000;
const DUMMY_HASH_PROMISE = hashPassword('senha-falsa-para-igualar-tempo');

function createApp(opts = {}) {
  const env = { ...process.env, ...opts };
  const db = openDb(env);
  const inviteCode = env.INVITE_CODE ? String(env.INVITE_CODE) : '';
  const allowSignup = String(env.ALLOW_SIGNUP ?? 'true') !== 'false';
  const secureCookie = String(env.COOKIE_SECURE || (env.VERCEL ? 'true' : '')) === 'true';

  const PUT_DOC = `INSERT INTO docs (user_id, col, id, data, updated_at) VALUES (?,?,?,?,?)
    ON CONFLICT(user_id, col, id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`;
  const BUMP = 'UPDATE users SET rev = rev + 1 WHERE id = ?';
  const userByEmail = (email) => db.get('SELECT * FROM users WHERE email = ?', email);
  const countDocs = async (uid) => Number((await db.get('SELECT COUNT(*) AS n FROM docs WHERE user_id = ?', uid)).n);

  const app = express();
  app.disable('x-powered-by');
  const proxy = env.TRUST_PROXY || (env.VERCEL ? 'true' : '');
  if (proxy) app.set('trust proxy', proxy === 'true' ? 1 : proxy);

  app.use((req, res, next) => {
    res.set({
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; manifest-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'",
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'same-origin',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
    });
    if (req.secure) res.set('Strict-Transport-Security', 'max-age=15552000');
    next();
  });

  app.get('/healthz', (req, res) => res.json({ ok: true }));

  // na Vercel a pasta public/ é servida pela CDN; isto vale para o computador e Docker
  app.use(express.static(path.join(__dirname, 'public'), { maxAge: 0, etag: true, index: 'index.html' }));

  // --- API ---
  const api = express.Router();
  api.use((req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });

  // proteção CSRF: métodos que alteram dados exigem JSON e mesma origem
  api.use((req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const origin = req.get('origin');
    if (origin) {
      let ok = false;
      try { ok = new URL(origin).host === req.get('host'); } catch (_) { /* ignora */ }
      if (!ok) return res.status(403).json({ error: 'Origem não permitida.' });
    }
    const ct = req.get('content-type') || '';
    if (!/^application\/json/i.test(ct) && req.get('content-length') !== '0' && req.method !== 'DELETE') {
      return res.status(415).json({ error: 'Envie JSON.' });
    }
    next();
  });
  api.use(express.json({ limit: '4mb' }));

  const parseCookies = (req) => {
    const out = {};
    for (const part of String(req.headers.cookie || '').split(';')) {
      const i = part.indexOf('=');
      if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
    }
    return out;
  };
  const setCookie = (res, token, maxAgeMs) => {
    const bits = [`${COOKIE}=${encodeURIComponent(token)}`, 'Path=/', 'HttpOnly', 'SameSite=Lax', `Max-Age=${Math.floor(maxAgeMs / 1000)}`];
    if (secureCookie) bits.push('Secure');
    res.append('Set-Cookie', bits.join('; '));
  };
  const startSession = async (res, userId) => {
    const token = newToken();
    const now = Date.now();
    await db.batch([
      ['DELETE FROM sessions WHERE expires_at < ?', now],
      ['INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?,?,?,?)', sha256(token), userId, now, now + SESSION_MS]
    ]);
    setCookie(res, token, SESSION_MS);
  };

  // encaminha erros de rotas assíncronas para o tratador de erros
  const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

  const auth = wrap(async (req, res, next) => {
    const token = parseCookies(req)[COOKIE];
    if (!token) return res.status(401).json({ error: 'Faça login.' });
    const th = sha256(token);
    const s = await db.get('SELECT user_id, expires_at FROM sessions WHERE token_hash = ?', th);
    if (!s || s.expires_at < Date.now()) {
      if (s) await db.run('DELETE FROM sessions WHERE token_hash = ?', th);
      return res.status(401).json({ error: 'Sessão expirada. Entre novamente.' });
    }
    const user = await db.get('SELECT id, email, name, rev FROM users WHERE id = ?', s.user_id);
    if (!user) return res.status(401).json({ error: 'Faça login.' });
    req.user = user; req.tokenHash = th;
    next();
  });

  const clientIp = (req) => req.ip || req.socket.remoteAddress || 'x';
  const limit = async (key, max, windowMs, res) => {
    const now = Date.now();
    const r = await db.get(`INSERT INTO limits (k, n, reset) VALUES (?, 1, ?)
      ON CONFLICT(k) DO UPDATE SET
        n = CASE WHEN limits.reset <= ? THEN 1 ELSE limits.n + 1 END,
        reset = CASE WHEN limits.reset <= ? THEN excluded.reset ELSE limits.reset END
      RETURNING n, reset`, key, now + windowMs, now, now);
    if (r.n <= max) return true;
    const retry = Math.max(1, Math.ceil((r.reset - now) / 1000));
    res.set('Retry-After', String(retry));
    res.status(429).json({ error: `Muitas tentativas. Tente novamente em ${Math.ceil(retry / 60)} min.` });
    return false;
  };

  const cleanEmail = (v) => String(v || '').trim().toLowerCase();
  const validEmail = (e) => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name });

  api.get('/config', (req, res) => res.json({ signup: allowSignup, invite: !!inviteCode }));

  api.post('/auth/register', async (req, res) => {
    try {
      if (!allowSignup) return res.status(403).json({ error: 'Novos cadastros estão desativados neste servidor.' });
      if (!(await limit('reg:' + clientIp(req), 10, 3600 * 1000, res))) return;
      const b = req.body || {};
      const email = cleanEmail(b.email);
      const name = String(b.name || '').trim().slice(0, 80);
      const password = String(b.password || '');
      if (inviteCode && !safeEqual(String(b.invite || '').trim(), inviteCode)) return res.status(403).json({ error: 'Código de convite inválido.' });
      if (!name) return res.status(400).json({ error: 'Informe seu nome.' });
      if (!validEmail(email)) return res.status(400).json({ error: 'E-mail inválido.' });
      if (password.length < 8) return res.status(400).json({ error: 'A senha precisa ter pelo menos 8 caracteres.' });
      if (password.length > 200) return res.status(400).json({ error: 'Senha longa demais.' });
      if (await userByEmail(email)) return res.status(409).json({ error: 'Já existe uma conta com esse e-mail.' });
      const hash = await hashPassword(password);
      let info;
      try { info = await db.run('INSERT INTO users (email, name, pass_hash) VALUES (?, ?, ?)', email, name, hash); }
      catch (e) { if (!/UNIQUE/i.test(e.message)) throw e; return res.status(409).json({ error: 'Já existe uma conta com esse e-mail.' }); }
      await startSession(res, Number(info.lastInsertRowid));
      res.status(201).json({ user: { id: Number(info.lastInsertRowid), email, name } });
    } catch (e) { console.error(e); res.status(500).json({ error: 'Erro interno.' }); }
  });

  api.post('/auth/login', async (req, res) => {
    try {
      const b = req.body || {};
      const email = cleanEmail(b.email);
      const password = String(b.password || '').slice(0, 200);
      const ipKey = 'login-ip:' + clientIp(req);
      const mailKey = 'login-mail:' + email;
      if (!(await limit(ipKey, 30, 15 * 60 * 1000, res))) return;
      if (!(await limit(mailKey, 8, 15 * 60 * 1000, res))) return;
      const u = await userByEmail(email);
      let ok = false;
      if (u) ok = await verifyPassword(password, u.pass_hash);
      else await verifyPassword(password, await DUMMY_HASH_PROMISE);
      if (!ok) return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
      await db.run('DELETE FROM limits WHERE k = ?', mailKey);
      await startSession(res, u.id);
      res.json({ user: publicUser(u) });
    } catch (e) { console.error(e); res.status(500).json({ error: 'Erro interno.' }); }
  });

  api.post('/auth/logout', wrap(async (req, res) => {
    const token = parseCookies(req)[COOKIE];
    if (token) await db.run('DELETE FROM sessions WHERE token_hash = ?', sha256(token));
    setCookie(res, '', 0);
    res.json({ ok: true });
  }));

  api.get('/me', auth, (req, res) => res.json({ user: publicUser(req.user) }));

  api.put('/me/password', auth, async (req, res) => {
    try {
      if (!(await limit('pw:' + req.user.id, 10, 3600 * 1000, res))) return;
      const { current, next } = req.body || {};
      const row = await userByEmail(req.user.email);
      if (!(await verifyPassword(String(current || ''), row.pass_hash))) return res.status(403).json({ error: 'Senha atual incorreta.' });
      if (String(next || '').length < 8) return res.status(400).json({ error: 'A nova senha precisa ter pelo menos 8 caracteres.' });
      if (String(next).length > 200) return res.status(400).json({ error: 'Senha longa demais.' });
      await db.batch([
        ['UPDATE users SET pass_hash = ? WHERE id = ?', await hashPassword(String(next)), req.user.id],
        ['DELETE FROM sessions WHERE user_id = ? AND token_hash != ?', req.user.id, req.tokenHash]
      ]);
      res.json({ ok: true });
    } catch (e) { console.error(e); res.status(500).json({ error: 'Erro interno.' }); }
  });

  api.delete('/me', auth, async (req, res) => {
    try {
      if (!(await limit('del:' + req.user.id, 5, 3600 * 1000, res))) return;
      const row = await userByEmail(req.user.email);
      if (!(await verifyPassword(String((req.body || {}).password || ''), row.pass_hash))) return res.status(403).json({ error: 'Senha incorreta.' });
      await db.batch(['docs WHERE user_id', 'sessions WHERE user_id', 'users WHERE id']
        .map((t) => [`DELETE FROM ${t} = ?`, req.user.id]));
      setCookie(res, '', 0);
      res.json({ ok: true });
    } catch (e) { console.error(e); res.status(500).json({ error: 'Erro interno.' }); }
  });

  // --- dados ---
  api.get('/data', auth, wrap(async (req, res) => {
    const rev = req.user.rev;
    const etag = `"r${rev}"`;
    res.set('ETag', etag);
    if (req.get('if-none-match') === etag) return res.status(304).end();
    const out = { alunos: [], eventos: [], pagamentos: [], registros: [], tarefas: [] };
    for (const r of await db.all('SELECT col, id, data FROM docs WHERE user_id = ?', req.user.id)) {
      if (!out[r.col]) continue;
      try { out[r.col].push({ ...JSON.parse(r.data), id: r.id }); } catch (_) { /* ignora linha corrompida */ }
    }
    res.json(out);
  }));

  const checkDoc = (col, id, body) => {
    if (!COLS.has(col)) return 'Coleção inválida.';
    if (!ID_RE.test(id)) return 'Identificador inválido.';
    if (!body || typeof body !== 'object' || Array.isArray(body)) return 'Documento inválido.';
    return null;
  };

  api.put('/docs/:col/:id', auth, wrap(async (req, res) => {
    const { col, id } = req.params;
    const err = checkDoc(col, id, req.body);
    if (err) return res.status(400).json({ error: err });
    const data = JSON.stringify({ ...req.body, id });
    if (Buffer.byteLength(data) > MAX_DOC_BYTES) return res.status(413).json({ error: 'Registro grande demais.' });
    const uid = req.user.id;
    const exists = await db.get('SELECT 1 FROM docs WHERE user_id = ? AND col = ? AND id = ?', uid, col, id);
    if (!exists && await countDocs(uid) >= MAX_DOCS_PER_USER) return res.status(413).json({ error: 'Limite de registros da conta atingido.' });
    await db.batch([[PUT_DOC, uid, col, id, data, Date.now()], [BUMP, uid]]);
    res.json({ ok: true });
  }));

  api.delete('/docs/:col/:id', auth, wrap(async (req, res) => {
    const { col, id } = req.params;
    if (!COLS.has(col) || !ID_RE.test(id)) return res.status(400).json({ error: 'Pedido inválido.' });
    await db.batch([['DELETE FROM docs WHERE user_id = ? AND col = ? AND id = ?', req.user.id, col, id], [BUMP, req.user.id]]);
    res.json({ ok: true });
  }));

  api.post('/import', auth, wrap(async (req, res) => {
    const body = req.body || {};
    const uid = req.user.id;
    const rows = [];
    for (const col of COLS) {
      const list = body[col];
      if (list === undefined) continue;
      if (!Array.isArray(list)) return res.status(400).json({ error: 'Formato inválido.' });
      for (const d of list) {
        if (!d || typeof d !== 'object' || Array.isArray(d) || !ID_RE.test(String(d.id || ''))) continue;
        const data = JSON.stringify({ ...d, id: String(d.id) });
        if (Buffer.byteLength(data) > MAX_DOC_BYTES) continue;
        rows.push([col, String(d.id), data]);
      }
    }
    const have = new Set((await db.all('SELECT col, id FROM docs WHERE user_id = ?', uid)).map((r) => r.col + '/' + r.id));
    const writes = [];
    for (const [col, id, data] of rows) {
      const key = col + '/' + id;
      if (!have.has(key)) { if (have.size >= MAX_DOCS_PER_USER) continue; have.add(key); }
      writes.push([PUT_DOC, uid, col, id, data, Date.now()]);
    }
    await db.batch([...writes, [BUMP, uid]]);
    res.json({ ok: true, imported: writes.length });
  }));

  api.use((req, res) => res.status(404).json({ error: 'Não encontrado.' }));
  api.use((err, req, res, next) => {
    if (err && err.type === 'entity.too.large') return res.status(413).json({ error: 'Arquivo grande demais.' });
    if (err && err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON inválido.' });
    console.error(err);
    if (err && err.config) return res.status(503).json({ error: err.message });
    res.status(500).json({ error: 'Erro interno.' });
  });
  app.use('/api', api);

  app.close = () => db.close();
  app.db = db;
  return app;
}

// a Vercel usa o app exportado; os testes usam createApp
module.exports = createApp();
module.exports.createApp = createApp;

if (require.main === module) {
  const app = module.exports;
  const port = Number(process.env.PORT) || 3000;
  const server = app.listen(port, () => console.log(`Agenda de Alunos rodando em http://localhost:${port}`));
  const stop = () => server.close(() => { app.close(); process.exit(0); });
  process.on('SIGTERM', stop); process.on('SIGINT', stop);
}
