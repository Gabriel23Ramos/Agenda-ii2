'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createApp } = require('../server');

let app, server, base;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agenda-test-'));

test.before(async () => {
  app = createApp({ DATA_DIR: dir, ALLOW_SIGNUP: 'true', INVITE_CODE: '' });
  await new Promise((r) => { server = app.listen(0, r); });
  base = 'http://127.0.0.1:' + server.address().port;
});
test.after(() => { server.close(); app.close(); fs.rmSync(dir, { recursive: true, force: true }); });

function client() {
  let cookie = '';
  return async (method, url, body, headers = {}) => {
    const res = await fetch(base + url, {
      method,
      headers: { 'Content-Type': 'application/json', ...(cookie ? { cookie } : {}), ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
      redirect: 'manual'
    });
    const sc = res.headers.get('set-cookie');
    if (sc) cookie = sc.split(';')[0].endsWith('=') ? '' : sc.split(';')[0];
    let json = null; try { json = await res.json(); } catch (_) {}
    return { status: res.status, json, headers: res.headers, sc };
  };
}

const A = { name: 'Ana', email: 'Ana@Exemplo.com', password: 'senha-da-ana-1' };
const B = { name: 'Bruno', email: 'bruno@exemplo.com', password: 'senha-do-bruno-1' };

test('cadastro, cookie seguro e /me', async () => {
  const a = client();
  const r = await a('POST', '/api/auth/register', A);
  assert.equal(r.status, 201);
  assert.match(r.sc, /HttpOnly/); assert.match(r.sc, /SameSite=Lax/);
  const me = await a('GET', '/api/me');
  assert.equal(me.json.user.email, 'ana@exemplo.com');
  assert.equal((await a('POST', '/api/auth/register', A)).status, 409);
  assert.equal((await a('POST', '/api/auth/register', { ...B, password: 'curta' })).status, 400);
});

test('login errado, login certo, logout', async () => {
  const a = client();
  assert.equal((await a('POST', '/api/auth/login', { email: A.email, password: 'errada123' })).status, 401);
  assert.equal((await a('POST', '/api/auth/login', { email: 'ninguem@x.com', password: 'errada123' })).status, 401);
  assert.equal((await a('POST', '/api/auth/login', A)).status, 200);
  assert.equal((await a('GET', '/api/me')).status, 200);
  await a('POST', '/api/auth/logout', {});
  assert.equal((await a('GET', '/api/me')).status, 401);
});

test('sem login não acessa dados', async () => {
  const x = client();
  assert.equal((await x('GET', '/api/data')).status, 401);
  assert.equal((await x('PUT', '/api/docs/alunos/a1', { nome: 'x' })).status, 401);
});

test('CRUD, ETag e isolamento entre contas', async () => {
  const a = client(), b = client();
  await a('POST', '/api/auth/login', A);
  await b('POST', '/api/auth/register', B);

  assert.equal((await a('PUT', '/api/docs/alunos/a1', { nome: 'Marina', valor: 80 })).status, 200);
  assert.equal((await a('PUT', '/api/docs/pagamentos/a1_2026-12', { pago: true })).status, 200);
  const d = await a('GET', '/api/data');
  assert.equal(d.json.alunos.length, 1);
  assert.equal(d.json.alunos[0].nome, 'Marina');
  assert.equal(d.json.alunos[0].id, 'a1');

  const etag = d.headers.get('etag');
  const again = await fetch(base + '/api/data', { headers: { cookie: (await (async () => { const r = await fetch(base + '/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(A) }); return r.headers.get('set-cookie').split(';')[0]; })()), 'If-None-Match': etag } });
  assert.equal(again.status, 304);

  // B não vê nada de A e não consegue apagar
  const db = await b('GET', '/api/data');
  assert.equal(db.json.alunos.length, 0);
  await b('DELETE', '/api/docs/alunos/a1');
  assert.equal((await a('GET', '/api/data')).json.alunos.length, 1);
  // mesmo id em contas diferentes não colide
  await b('PUT', '/api/docs/alunos/a1', { nome: 'Outro' });
  assert.equal((await a('GET', '/api/data')).json.alunos[0].nome, 'Marina');
  assert.equal((await b('GET', '/api/data')).json.alunos[0].nome, 'Outro');

  await a('DELETE', '/api/docs/alunos/a1');
  assert.equal((await a('GET', '/api/data')).json.alunos.length, 0);
});

test('validação de coleção, id, tamanho e formato', async () => {
  const a = client(); await a('POST', '/api/auth/login', A);
  assert.equal((await a('PUT', '/api/docs/usuarios/x', { a: 1 })).status, 400);
  assert.equal((await a('PUT', '/api/docs/alunos/..%2F..%2Fx', { a: 1 })).status, 400);
  assert.equal((await a('PUT', '/api/docs/alunos/ok', [1, 2])).status, 400);
  assert.equal((await a('PUT', '/api/docs/alunos/grande', { t: 'x'.repeat(70000) })).status, 413);
  // __proto__ como dado não quebra
  const r = await a('PUT', '/api/docs/alunos/p', JSON.parse('{"__proto__":{"x":1},"nome":"p"}'));
  assert.equal(r.status, 200);
  await a('DELETE', '/api/docs/alunos/p');
});

test('importação em lote filtra linhas inválidas', async () => {
  const a = client(); await a('POST', '/api/auth/login', A);
  const r = await a('POST', '/api/import', {
    alunos: [{ id: 'i1', nome: 'I1' }, { nome: 'sem id' }, 'lixo', { id: 'bad id!', nome: 'x' }],
    eventos: [{ id: 'e1', tipo: 'extra' }], outra: [{ id: 'z' }]
  });
  assert.equal(r.json.imported, 2);
  const d = await a('GET', '/api/data');
  assert.equal(d.json.alunos.length, 1); assert.equal(d.json.eventos.length, 1);
  assert.equal((await a('POST', '/api/import', { alunos: 'x' })).status, 400);
});

test('CSRF: origem de outro site e content-type errado são recusados', async () => {
  const a = client(); await a('POST', '/api/auth/login', A);
  assert.equal((await a('PUT', '/api/docs/alunos/c1', { n: 1 }, { Origin: 'https://evil.example' })).status, 403);
  const text = await fetch(base + '/api/docs/alunos/c2', { method: 'PUT', headers: { 'Content-Type': 'text/plain', cookie: 'x=1' }, body: '{}' });
  assert.equal(text.status, 415);
});

test('trocar senha encerra outras sessões; senha errada recusada', async () => {
  const a1 = client(), a2 = client();
  await a1('POST', '/api/auth/login', A); await a2('POST', '/api/auth/login', A);
  assert.equal((await a1('PUT', '/api/me/password', { current: 'errada', next: 'nova-senha-1' })).status, 403);
  assert.equal((await a1('PUT', '/api/me/password', { current: A.password, next: 'nova-senha-1' })).status, 200);
  assert.equal((await a1('GET', '/api/me')).status, 200);
  assert.equal((await a2('GET', '/api/me')).status, 401);
  assert.equal((await client()('POST', '/api/auth/login', { email: A.email, password: 'nova-senha-1' })).status, 200);
});

test('apagar conta remove dados e sessão', async () => {
  const b = client(); await b('POST', '/api/auth/login', B);
  assert.equal((await b('DELETE', '/api/me', { password: 'errada' })).status, 403);
  assert.equal((await b('DELETE', '/api/me', { password: B.password })).status, 200);
  assert.equal((await b('GET', '/api/me')).status, 401);
  assert.equal((await app.db.get('SELECT COUNT(*) AS n FROM docs WHERE user_id NOT IN (SELECT id FROM users)')).n, 0);
  assert.equal((await client()('POST', '/api/auth/login', B)).status, 401);
});

test('limite de tentativas de login e cabeçalhos de segurança', async () => {
  const c = client(); let last;
  for (let i = 0; i < 10; i++) last = await c('POST', '/api/auth/login', { email: 'alvo@x.com', password: 'chute-errado' });
  assert.equal(last.status, 429);
  const h = await fetch(base + '/healthz');
  assert.match(h.headers.get('content-security-policy'), /script-src 'self'/);
  assert.equal(h.headers.get('x-content-type-options'), 'nosniff');
});
