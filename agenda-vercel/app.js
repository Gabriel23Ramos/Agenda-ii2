
(() => {
  const { useState, useEffect, useMemo, useRef, useCallback } = React;
  const h = React.createElement;
  const T = (t) => (p, ...c) => h(t, p, ...c);
  const div = T('div'), span = T('span'), button = T('button'), label = T('label'), input = T('input'),
    select = T('select'), textarea = T('textarea'), option = T('option'), para = T('p'), h1 = T('h1'), h2 = T('h2'),
    h3 = T('h3'), header = T('header'), svg = T('svg'), rect = T('rect'), line = T('line'), text = T('text'),
    table = T('table'), thead = T('thead'), tbody = T('tbody'), tr = T('tr'), th = T('th'), td = T('td'),
    g = T('g'), dl = T('dl'), dt = T('dt'), dd = T('dd'), code = T('code'), em = T('em'), b = T('b'), small = T('small'), i_ = T('i');

  const COLS = ['alunos', 'eventos', 'pagamentos', 'registros', 'tarefas'];
  const LS = 'agenda-de-alunos-v1';
  // Ícones Phosphor, peso bold (licença MIT)
  const ICONS = {"calendar":["M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"],"book":["M108,108a12,12,0,0,1,12-12h56a12,12,0,0,1,0,24H120A12,12,0,0,1,108,108Zm68,28H120a12,12,0,0,0,0,24h56a12,12,0,0,0,0-24Zm52-88V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28H208A20,20,0,0,1,228,48ZM52,204H68V52H52ZM204,52H92V204H204Z"],"users":["M164.38,181.1a52,52,0,1,0-72.76,0,75.89,75.89,0,0,0-30,28.89,12,12,0,0,0,20.78,12,53,53,0,0,1,91.22,0,12,12,0,1,0,20.78-12A75.89,75.89,0,0,0,164.38,181.1ZM100,144a28,28,0,1,1,28,28A28,28,0,0,1,100,144Zm147.21,9.59a12,12,0,0,1-16.81-2.39c-8.33-11.09-19.85-19.59-29.33-21.64a12,12,0,0,1-1.82-22.91,20,20,0,1,0-24.78-28.3,12,12,0,1,1-21-11.6,44,44,0,1,1,73.28,48.35,92.18,92.18,0,0,1,22.85,21.69A12,12,0,0,1,247.21,153.59Zm-192.28-24c-9.48,2.05-21,10.55-29.33,21.65A12,12,0,0,1,6.41,136.79,92.37,92.37,0,0,1,29.26,115.1a44,44,0,1,1,73.28-48.35,12,12,0,1,1-21,11.6,20,20,0,1,0-24.78,28.3,12,12,0,0,1-1.82,22.91Z"],"wallet":["M196,136a16,16,0,1,1-16-16A16,16,0,0,1,196,136Zm40-36v80a32,32,0,0,1-32,32H60a32,32,0,0,1-32-32V60.92A32,32,0,0,1,60,28H192a12,12,0,0,1,0,24H60a8,8,0,0,0-8,8.26v.08A8.32,8.32,0,0,0,60.48,68H204A32,32,0,0,1,236,100Zm-24,0a8,8,0,0,0-8-8H60.48A33.72,33.72,0,0,1,52,90.92V180a8,8,0,0,0,8,8H204a8,8,0,0,0,8-8Z"],"left":["M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"],"right":["M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"],"close":["M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"],"sun":["M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z"],"moon":["M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z"],"check":["M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"],"plus":["M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"]};
  const Ic = (name, size) => React.createElement('svg', { className: 'ic', viewBox: '0 0 256 256', width: size || 18, height: size || 18, fill: 'currentColor', 'aria-hidden': true, focusable: 'false' },
    ICONS[name].map((d, k) => React.createElement('path', { key: k, d })));

  const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const DIAS_CURTO = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const LETRAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const ORDEM = [1, 2, 3, 4, 5, 6, 0];
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const MES_CURTO = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const NIVEIS = [['A1', 'Iniciante'], ['A2', 'Básico'], ['B1', 'Intermediário'], ['B2', 'Intermediário superior'], ['C1', 'Avançado'], ['C2', 'Proficiente']];
  const DURACOES = [30, 45, 60, 75, 90, 120];
  const FOCOS = ['Conversação', 'Gramática', 'Vocabulário', 'Pronúncia', 'Listening', 'Leitura', 'Escrita', 'Business English', 'Viagem', 'Entrevista de emprego', 'IELTS', 'TOEFL', 'Cambridge (FCE/CAE)', 'Inglês para crianças'];
  const FORMAS = ['Pix', 'Dinheiro', 'Cartão', 'Transferência', 'Boleto'];
  const TABS = [['semana', 'Agenda'], ['diario', 'Diário'], ['alunos', 'Alunos'], ['recebimentos', 'Recebimentos']];
  const ROW = 80;

  const pad = (n) => String(n).padStart(2, '0');
  const fmt = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = (s) => { const a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const num = (v) => { const n = Number(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : 0; };
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const moneyN = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
  const mins = (t) => { const p = String(t || '0:0').split(':').map(Number); return (p[0] || 0) * 60 + (p[1] || 0); };
  const hm = (m) => pad(Math.floor(m / 60)) + ':' + pad(m % 60);
  const shortDate = (s) => { const d = parse(s); return DIAS_CURTO[d.getDay()] + ', ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1); };
  const longDate = (d) => (d.getDay() === 0 || d.getDay() === 6 ? DIAS[d.getDay()] : DIAS[d.getDay()] + '-feira') + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const byName = (a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR');
  const hash = (s) => { let x = 0; for (let k = 0; k < s.length; k++) x = (x * 31 + s.charCodeAt(k)) >>> 0; return x; };
  const colorIdx = (a) => (a && Number.isInteger(a.cor) && a.cor >= 0 && a.cor < 8) ? a.cor : hash((a && a.id) || 'x') % 8;
  const colorVar = (a) => 'var(--s' + (colorIdx(a) + 1) + ')';
  const inkVar = (a) => 'var(--sink' + (colorIdx(a) + 1) + ')';
  const initials = (n) => (n || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const idade = (s) => { if (!s) return null; const d = parse(s), n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a >= 0 && a < 120 ? a : null; };

  const weekStart = (base) => { const d = new Date(base.getFullYear(), base.getMonth(), base.getDate()); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
  const cancelId = (alunoId, ds, hora) => 'c_' + alunoId + '_' + ds + '_' + String(hora).replace(':', '');

  function lessonsOn(date, alunos, eventos) {
    const ds = fmt(date), dow = date.getDay(), out = [];
    alunos.filter((a) => a.ativo !== false).forEach((a) => {
      (a.aulas || []).forEach((s, i) => {
        if (Number(s.dia) === dow) {
          const ev = eventos.find((e) => e.alunoId === a.id && e.data === ds && e.tipo === 'cancelada' && (!e.hora || e.hora === s.hora));
          out.push({ key: a.id + '-' + i, aluno: a, hora: s.hora, dur: Number(s.dur) || 60, kind: 'regular', cancelada: !!ev, ev });
        }
      });
    });
    eventos.filter((e) => e.data === ds && (e.tipo === 'reposicao' || e.tipo === 'extra' || e.tipo === 'experimental')).forEach((e) => {
      const a = e.tipo === 'experimental' ? { id: 'exp_' + e.id, nome: e.nome || 'Aula experimental', cor: 7, nivel: '', modalidade: e.modalidade || '', local: e.local || '', telefone: e.telefone || '', experimental: true } : alunos.find((x) => x.id === e.alunoId);
      if (a) out.push({ key: e.id, aluno: a, hora: e.hora || '00:00', dur: Number(e.dur) || 60, kind: e.tipo, ev: e, nota: e.nota });
    });
    return out.sort((x, y) => String(x.hora).localeCompare(String(y.hora)));
  }

  const kindTag = (l, longo) => l.cancelada ? ['bad', 'Cancelada'] : l.kind === 'reposicao' ? ['warn', 'Reposição'] : l.kind === 'extra' ? ['ok', longo ? 'Aula extra' : 'Extra'] : l.kind === 'experimental' ? ['exp', longo ? 'Aula experimental' : 'Experimental'] : null;
  const tagEl = (l, longo) => { const t = kindTag(l, longo); return t ? span({ className: 'tag ' + t[0] }, t[1]) : null; };

  function layoutDay(items) {
    const arr = items.map((l) => ({ l, s: mins(l.hora), e: mins(l.hora) + (l.dur || 60), lane: 0, lanes: 1 })).sort((a, c) => a.s - c.s || a.e - c.e);
    const out = []; let cluster = [], clusterEnd = -1;
    const flush = () => {
      const lanes = [];
      cluster.forEach((it) => { let k = 0; while (lanes[k] !== undefined && lanes[k] > it.s) k++; lanes[k] = it.e; it.lane = k; });
      cluster.forEach((it) => { it.lanes = lanes.length; out.push(it); });
      cluster = [];
    };
    arr.forEach((it) => { if (cluster.length && it.s >= clusterEnd) { flush(); clusterEnd = -1; } cluster.push(it); clusterEnd = Math.max(clusterEnd, it.e); });
    if (cluster.length) flush();
    return out;
  }

  function monthStats(a, ano, mes, eventos) {
    const dias = new Date(ano, mes + 1, 0).getDate();
    let regulares = 0, canceladas = 0;
    for (let d = 1; d <= dias; d++) {
      const dtt = new Date(ano, mes, d), ds = fmt(dtt), dow = dtt.getDay();
      (a.aulas || []).forEach((s) => {
        if (Number(s.dia) === dow) {
          const c = eventos.some((e) => e.alunoId === a.id && e.data === ds && e.tipo === 'cancelada' && (!e.hora || e.hora === s.hora));
          if (c) canceladas++; else regulares++;
        }
      });
    }
    const ym = ano + '-' + pad(mes + 1);
    const evs = eventos.filter((e) => e.alunoId === a.id && e.data && e.data.slice(0, 7) === ym);
    const repos = evs.filter((e) => e.tipo === 'reposicao').length, extras = evs.filter((e) => e.tipo === 'extra').length;
    const cobrarC = !!a.cobrarCanceladas;
    const aulas = regulares + (cobrarC ? canceladas + extras : repos + extras);
    const total = a.cobranca === 'mensal' ? num(a.mensalidade) : aulas * num(a.valor);
    return { regulares, canceladas, repos, extras, aulas, total, ym, cobrarC };
  }

  function computeMonth(alunos, eventos, pagamentos, ano, mes, now) {
    const ym = ano + '-' + pad(mes + 1);
    const rows = alunos.filter((a) => a.ativo !== false).sort(byName).map((a) => {
      const st = monthStats(a, ano, mes, eventos);
      const pid = a.id + '_' + ym;
      const pag = pagamentos.find((p) => p.id === pid);
      let atrasado = false;
      if (!pag && st.total > 0 && a.vencimento) {
        const cur = now.getFullYear() * 12 + now.getMonth(), tgt = ano * 12 + mes;
        atrasado = tgt < cur || (tgt === cur && now.getDate() > Number(a.vencimento));
      }
      return { a, st, pid, pago: !!pag, atrasado, recebido: pag ? (pag.valor != null ? num(pag.valor) : st.total) : 0 };
    });
    const previsto = rows.reduce((t, r) => t + r.st.total, 0);
    const recebido = rows.reduce((t, r) => t + r.recebido, 0);
    const aulas = rows.reduce((t, r) => t + r.st.aulas, 0);
    return { rows, previsto, recebido, aulas, ym };
  }

  const regId = (l, d) => l.kind === 'experimental' && l.ev ? 'x_' + l.ev.id : l.aluno.id + '_' + fmt(d) + '_' + String(l.hora).replace(':', '');
  const STATUS = [['dada', 'Aula dada'], ['faltou', 'Aluno faltou'], ['cancelada', 'Não aconteceu']];
  const NOTAS = [[1, 'Difícil'], [2, 'Regular'], [3, 'Boa'], [4, 'Ótima']];
  const RESULT_EXP = [['continuar', 'Quer continuar'], ['pensar', 'Vai pensar'], ['nao', 'Não seguiu']];
  const lessonEnded = (l, d, now) => { const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, mins(l.hora) + l.dur); return end <= now; };
  function pendingLessons(alunos, eventos, regMap, now, dias) {
    const out = [];
    for (let k = 0; k <= (dias || 14); k++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - k);
      lessonsOn(d, alunos, eventos).forEach((l) => {
        if (l.cancelada || !lessonEnded(l, d, now)) return;
        if (l.aluno.inicio && fmt(d) < l.aluno.inicio) return;
        if (!regMap[regId(l, d)]) out.push({ l, d, id: regId(l, d) });
      });
    }
    return out.sort((x, y) => (fmt(y.d) + y.l.hora).localeCompare(fmt(x.d) + x.l.hora));
  }
  const lastNote = (alunoId, registros) => { const l = registros.filter((r) => r.alunoId === alunoId && r.status !== 'dispensada').sort((x, y) => (y.data + y.hora).localeCompare(x.data + x.hora))[0]; return l && (l.proxima || '').trim() ? l : null; };

  function nextLessonOf(a, eventos, now) {
    const nowMin = now.getHours() * 60 + now.getMinutes();
    for (let k = 0; k < 21; k++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k);
      const ls = lessonsOn(d, [a], eventos).filter((l) => !l.cancelada && (k > 0 || mins(l.hora) > nowMin));
      if (ls.length) return { d, l: ls[0], k };
    }
    return null;
  }
  const relDay = (k, d) => k === 0 ? 'hoje' : k === 1 ? 'amanhã' : DIAS_CURTO[d.getDay()].toLowerCase() + ' ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1);

  /* ---------- Hooks ---------- */
  const reduced = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  function useNow() { const [n, setN] = useState(() => new Date()); useEffect(() => { const t = setInterval(() => setN(new Date()), 30000); return () => clearInterval(t); }, []); return n; }
  function useWide() {
    const q = '(min-width: 900px)';
    const [w, setW] = useState(() => { try { return window.matchMedia(q).matches; } catch (e) { return true; } });
    useEffect(() => { try { const m = window.matchMedia(q), f = () => setW(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); } catch (e) {} }, []);
    return w;
  }
  function useCount(target) {
    const [v, setV] = useState(target), prev = useRef(target);
    useEffect(() => {
      const from = prev.current, to = target;
      if (from === to) return;
      if (reduced()) { setV(to); prev.current = to; return; }
      let raf, t0;
      const step = (t) => {
        if (!t0) t0 = t;
        const k = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - k, 3);
        setV(from + (to - from) * e);
        if (k < 1) raf = requestAnimationFrame(step); else prev.current = to;
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    }, [target]);
    return v;
  }

  /* ---------- Servidor: requisições e armazenamento ---------- */
  let onAuthLost = () => {};
  async function api(method, url, body) {
    let res;
    try {
      res = await fetch('/api' + url, { method, credentials: 'same-origin', headers: body === undefined ? {} : { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    } catch (e) { const er = new Error('Sem conexão com o servidor.'); er.offline = true; throw er; }
    if (res.status === 304) return { notModified: true };
    let j = null; try { j = await res.json(); } catch (e) {}
    if (!res.ok) {
      const er = new Error((j && j.error) || 'Erro ' + res.status); er.status = res.status;
      if (res.status === 401 && !/\/auth\//.test(url)) onAuthLost();
      throw er;
    }
    return j || {};
  }
  const EMPTY = () => ({ alunos: [], eventos: [], pagamentos: [], registros: [], tarefas: [] });
  const LEGACY_OFF = 'agenda-legacy-dispensado';

  function useStore(user) {
    const [data, setData] = useState(EMPTY);
    const [status, setStatus] = useState('loading');
    const [loaded, setLoaded] = useState(false);
    const [slow, setSlow] = useState(false);
    const [legacy, setLegacy] = useState(null);
    const etag = useRef(null), pending = useRef(0), alive = useRef(true), fetching = useRef(false);

    const pull = useCallback(async (force) => {
      if (fetching.current || (!force && pending.current > 0)) return;
      fetching.current = true;
      try {
        const res = await fetch('/api/data', { credentials: 'same-origin', headers: !force && etag.current ? { 'If-None-Match': etag.current } : {} });
        if (res.status === 401) { onAuthLost(); return; }
        if (res.status === 304) { setStatus('cloud'); return; }
        if (!res.ok) throw new Error('http ' + res.status);
        const j = await res.json();
        if (!alive.current || (!force && pending.current > 0)) return;
        etag.current = res.headers.get('ETag');
        const d = EMPTY(); COLS.forEach((c) => { if (Array.isArray(j[c])) d[c] = j[c]; });
        setData(d); setStatus('cloud'); setLoaded(true); setSlow(false);
      } catch (e) {
        if (alive.current) { setStatus('error'); }
      } finally { fetching.current = false; }
    }, []);

    useEffect(() => {
      alive.current = true;
      const timer = setTimeout(() => setSlow(true), 8000);
      pull(true).then(() => {
        try {
          if (localStorage.getItem(LEGACY_OFF) === user.id + '') return;
          const raw = localStorage.getItem(LS), j = raw ? JSON.parse(raw) : null;
          if (j && Array.isArray(j.alunos) && j.alunos.length) setLegacy(j);
        } catch (e) {}
      });
      const tick = () => { if (document.visibilityState === 'visible') pull(false); };
      const iv = setInterval(tick, 20000);
      document.addEventListener('visibilitychange', tick);
      window.addEventListener('focus', tick);
      return () => { alive.current = false; clearTimeout(timer); clearInterval(iv); document.removeEventListener('visibilitychange', tick); window.removeEventListener('focus', tick); };
    }, [pull, user.id]);

    const write = useCallback(async (apply, request) => {
      pending.current++;
      setData(apply);
      try { await request(); }
      catch (e) { pending.current--; await pull(true); throw e; }
      pending.current--;
      if (pending.current === 0) etag.current = null;
    }, [pull]);

    const save = useCallback((col, id, obj) => write(
      (prev) => { const n = Object.assign({}, prev); n[col] = prev[col].filter((r) => r.id !== id).concat([Object.assign({}, obj, { id })]); return n; },
      () => api('PUT', '/docs/' + col + '/' + encodeURIComponent(id), obj)), [write]);
    const remove = useCallback((col, id) => write(
      (prev) => { const n = Object.assign({}, prev); n[col] = prev[col].filter((r) => r.id !== id); return n; },
      () => api('DELETE', '/docs/' + col + '/' + encodeURIComponent(id))), [write]);
    const importBulk = useCallback(async (obj) => {
      pending.current++;
      try { await api('POST', '/import', obj); } finally { pending.current--; }
      etag.current = null; await pull(true);
    }, [pull]);
    const dismissLegacy = useCallback(() => { try { localStorage.setItem(LEGACY_OFF, user.id + ''); } catch (e) {} setLegacy(null); }, [user.id]);
    const importLegacy = useCallback(async () => {
      if (!legacy) return;
      const o = {}; COLS.forEach((c) => { o[c] = (legacy[c] || []).filter((r) => r && typeof r === 'object' && typeof r.id === 'string'); });
      await importBulk(o); dismissLegacy();
    }, [legacy, importBulk, dismissLegacy]);
    return { data, status, loaded, slow, save, remove, importBulk, legacy, importLegacy, dismissLegacy, reload: () => pull(true) };
  }


  /* ---------- Peças básicas ---------- */
  function Avatar(p) {
    const s = p.size || 40, a = p.a;
    return div({ className: 'avatar', 'aria-hidden': 'true', style: { background: colorVar(a), color: inkVar(a), width: s, height: s, fontSize: Math.round(s * 0.4) } }, initials(a.nome));
  }

  function Overlay(p) {
    const onClose = p.onClose;
    useEffect(() => {
      const k = (e) => { if (e.key === 'Escape') onClose(); };
      window.addEventListener('keydown', k);
      const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
      return () => { window.removeEventListener('keydown', k); document.body.style.overflow = prev; };
    }, [onClose]);
    const v = p.variant || 'modal';
    return div({ className: 'ov ' + v, onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); } },
      div({ className: 'panel ' + v, role: 'dialog', 'aria-modal': 'true', 'aria-label': p.label }, p.children));
  }

  function Field(p) {
    return div({ className: 'field' + (p.full ? ' full' : '') }, label({ htmlFor: p.id }, p.label), p.children, p.hint ? span({ className: 'hint' }, p.hint) : null);
  }

  function Hero(p) {
    const { alunos, eventos, pagamentos, now } = p;
    const hr = now.getHours();
    const g = hr < 12 ? ['Good morning', 'Bom dia'] : hr < 18 ? ['Good afternoon', 'Boa tarde'] : ['Good evening', 'Boa noite'];
    const nowMin = hr * 60 + now.getMinutes();
    const today = lessonsOn(now, alunos, eventos).filter((l) => !l.cancelada);
    const andamento = today.find((l) => mins(l.hora) <= nowMin && nowMin < mins(l.hora) + l.dur);
    const prox = today.find((l) => mins(l.hora) > nowMin);
    const ws = weekStart(now); let semana = 0;
    for (let k = 0; k < 7; k++) semana += lessonsOn(new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + k), alunos, eventos).filter((l) => !l.cancelada).length;
    const mo = computeMonth(alunos, eventos, pagamentos, now.getFullYear(), now.getMonth(), now);
    const aReceber = Math.max(0, mo.previsto - mo.recebido);
    const cnt = useCount(aReceber);
    const pct = mo.previsto > 0 ? Math.min(100, Math.round(mo.recebido / mo.previsto * 100)) : 0;
    const sub = andamento ? 'Em andamento: ' + andamento.aluno.nome : prox ? 'Próxima às ' + prox.hora + ' · ' + prox.aluno.nome : today.length ? 'Aulas de hoje já terminaram' : 'Dia livre';
    return div({ className: 'hero' },
      div({ style: { position: 'relative', zIndex: 1 } },
        h1(null, g[0] + ', ', em(null, 'teacher'), '.'),
        div({ className: 'pt' }, g[1] + '! ' + (alunos.length === 0 ? 'Cadastre seu primeiro aluno para montar a agenda.' : today.length === 0 ? 'Você não tem aulas hoje.' : 'Hoje você tem ' + today.length + (today.length === 1 ? ' aula.' : ' aulas.')))),
      div({ className: 'stats' },
        button({ className: 'stat', onClick: () => p.goTab('semana') }, div({ className: 'k' }, 'Hoje'), div({ className: 'v' }, today.length), div({ className: 's' }, sub)),
        button({ className: 'stat', onClick: () => p.goTab('semana') }, div({ className: 'k' }, 'Esta semana'), div({ className: 'v' }, semana), div({ className: 's' }, semana === 1 ? 'aula marcada' : 'aulas marcadas')),
        button({ className: 'stat', onClick: () => p.goTab('recebimentos') }, div({ className: 'k' }, 'A receber em ' + MESES[now.getMonth()]), div({ className: 'v tnum' }, money.format(cnt)),
          div({ className: 'meter', role: 'img', 'aria-label': pct + '% do previsto já recebido' }, i_({ style: { width: pct + '%' } })),
          div({ className: 's' }, pct + '% de ' + money.format(mo.previsto) + ' já recebido'))));
  }

  /* ---------- Semana ---------- */
  function WeekGrid(p) {
    const { days, cols, now } = p;
    const dragRef = useRef(null);
    const [hint, setHint] = useState(null);
    let minM = 8 * 60, maxM = 21 * 60;
    cols.forEach((ls) => ls.forEach((l) => { const s = mins(l.hora); minM = Math.min(minM, Math.floor(s / 60) * 60); maxM = Math.max(maxM, Math.ceil((s + l.dur) / 60) * 60); }));
    const H = (maxM - minM) / 60 * ROW;
    const todayStr = fmt(now), nowMin = now.getHours() * 60 + now.getMinutes();
    const hours = []; for (let m = minM; m < maxM; m += 60) hours.push(m);
    const slotFrom = (e) => {
      const r = e.currentTarget.getBoundingClientRect(), y = e.clientY - r.top;
      const m = minM + Math.round((y / ROW * 60) / 30) * 30;
      return Math.max(minM, Math.min(maxM - 30, m));
    };
    return div({ className: 'tg', style: { '--row': ROW + 'px' } },
      div({ className: 'tg-corner' }),
      days.map((d) => div({ key: 'h' + fmt(d), className: 'tg-head' + (fmt(d) === todayStr ? ' today' : '') }, span({ className: 'dow' }, DIAS_CURTO[d.getDay()]), span({ className: 'dnum tnum' }, d.getDate()))),
      div({ className: 'tg-times', style: { height: H } }, hours.map((m) => div({ key: m, className: 'tg-time', style: { top: (m - minM) / 60 * ROW } }, hm(m)))),
      days.map((d, i) => {
        const items = layoutDay(cols[i]), isToday = fmt(d) === todayStr;
        return div({
          key: fmt(d), className: 'tg-col' + (isToday ? ' today' : ''), style: { height: H }, title: 'Clique em um horário vazio para marcar uma aula',
          onClick: (e) => { if (e.target !== e.currentTarget) return; p.onSlot(d, hm(slotFrom(e))); },
          onDragOver: (e) => { if (!dragRef.current) return; e.preventDefault(); const m = slotFrom(e); setHint((pv) => pv && pv.i === i && pv.m === m ? pv : { i, m, dur: dragRef.current.l.dur }); },
          onDragLeave: (e) => { if (e.currentTarget === e.target) setHint(null); },
          onDrop: (e) => { e.preventDefault(); const dr = dragRef.current; dragRef.current = null; const m = slotFrom(e); setHint(null); if (dr) p.onMove(dr.l, dr.from, d, hm(m)); }
        },
          hint && hint.i === i ? div({ className: 'tg-hint', style: { top: (hint.m - minM) / 60 * ROW, height: Math.max(24, hint.dur / 60 * ROW) } }) : null,
          items.map((it) => {
            const l = it.l, height = Math.max(24, (it.e - it.s) / 60 * ROW - 3);
            const canDrag = l.kind === 'regular' && !l.cancelada;
            return div({
              key: l.key, role: 'button', tabIndex: 0, draggable: canDrag,
              'aria-label': l.aluno.nome + ', ' + l.hora + (l.cancelada ? ', cancelada' : ''),
              className: 'blk ' + l.kind + (l.cancelada ? ' cancelled' : '') + (height < 46 ? ' tiny' : ''),
              style: { '--c': colorVar(l.aluno), top: (it.s - minM) / 60 * ROW + 1, height, left: 'calc(' + (it.lane / it.lanes * 100) + '% + 2px)', width: 'calc(' + (100 / it.lanes) + '% - 4px)' },
              onClick: (e) => { e.stopPropagation(); p.onOpen(l, d); },
              onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.onOpen(l, d); } },
              onDragStart: (e) => { dragRef.current = { l, from: d }; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', l.key); } catch (x) {} },
              onDragEnd: () => { dragRef.current = null; setHint(null); }
            },
              div({ className: 'blk-name' }, l.aluno.nome),
              div({ className: 'blk-time' }, l.hora + '–' + hm(it.e), p.regs && p.regs[regId(l, d)] && p.regs[regId(l, d)].status !== 'dispensada' ? span({ className: 'ok', title: 'Aula registrada' }, Ic('check', 11)) : null),
              height >= 46 ? tagEl(l) : null);
          }),
          isToday && nowMin >= minM && nowMin <= maxM ? div({ className: 'now', style: { top: (nowMin - minM) / 60 * ROW } }) : null);
      }));
  }

  function DayList(p) {
    const { days, cols, now } = p;
    const todayStr = fmt(now);
    const [sel, setSel] = useState(() => { const k = days.findIndex((d) => fmt(d) === todayStr); return k >= 0 ? k : 0; });
    useEffect(() => { const k = days.findIndex((d) => fmt(d) === todayStr); setSel(k >= 0 ? k : 0); }, [fmt(days[0])]);
    const d = days[sel], ls = cols[sel];
    return div({ style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
      div({ className: 'daychips' }, days.map((dd_, k) => button({
        key: fmt(dd_), className: 'dchip' + (fmt(dd_) === todayStr ? ' today' : ''), 'aria-pressed': sel === k, onClick: () => setSel(k), 'aria-label': longDate(dd_)
      }, small(null, DIAS_CURTO[dd_.getDay()]), b(null, dd_.getDate()),
        div({ className: 'dots' }, cols[k].slice(0, 4).map((l) => i_({ key: l.key, style: { '--c': colorVar(l.aluno) } })))))),
      div({ className: 'range', style: { fontSize: '18px' } }, cap(longDate(d))),
      ls.length === 0 ? div({ className: 'empty', style: { padding: '24px' } }, para(null, 'Sem aulas neste dia.')) :
        div({ className: 'dlist' }, ls.map((l) => button({ key: l.key, className: 'lcard' + (l.cancelada ? ' cancelled' : ''), style: { '--c': colorVar(l.aluno) }, onClick: () => p.onOpen(l, d) },
          div({ className: 't' }, l.hora),
          div({ style: { minWidth: 0 } }, div({ className: 'n' }, l.aluno.nome), div({ className: 'm' }, l.dur + ' min' + (l.aluno.modalidade ? ' · ' + l.aluno.modalidade : '') + (l.aluno.nivel ? ' · ' + l.aluno.nivel : ''))),
          tagEl(l)))),
      button({ className: 'btn', onClick: () => p.onSlot(d, '14:00') }, Ic('plus', 14), 'Marcar aula neste dia'));
  }

  function MonthGrid(p) {
    const { alunos, eventos, now } = p;
    const wide = useWide();
    const [ref, setRef] = useState({ ano: now.getFullYear(), mes: now.getMonth() });
    const [sel, setSel] = useState(fmt(now));
    const todayStr = fmt(now);
    const first = new Date(ref.ano, ref.mes, 1);
    const gridStart = new Date(ref.ano, ref.mes, 1 - ((first.getDay() + 6) % 7));
    const nWeeks = Math.ceil((((first.getDay() + 6) % 7) + new Date(ref.ano, ref.mes + 1, 0).getDate()) / 7);
    const cells = Array.from({ length: nWeeks * 7 }, (_, k) => new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + k));
    const shift = (n) => { const d = new Date(ref.ano, ref.mes + n, 1); setRef({ ano: d.getFullYear(), mes: d.getMonth() }); };
    const lessons = (d) => lessonsOn(d, alunos, eventos);
    const selDate = parse(sel), selLs = lessons(selDate);
    const monthTotal = cells.filter((d) => d.getMonth() === ref.mes).reduce((t, d) => t + lessons(d).filter((l) => !l.cancelada).length, 0);
    return div({ style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
      div({ className: 'toolbar' },
        button({ className: 'icon-btn', onClick: () => shift(-1), 'aria-label': 'Mês anterior' }, Ic('left')),
        button({ className: 'icon-btn', onClick: () => shift(1), 'aria-label': 'Próximo mês' }, Ic('right')),
        button({ className: 'btn', onClick: () => { setRef({ ano: now.getFullYear(), mes: now.getMonth() }); setSel(todayStr); } }, 'Hoje'),
        div({ className: 'grow' }, div({ className: 'range' }, cap(MESES[ref.mes]) + ' de ' + ref.ano), span({ className: 'muted tnum' }, monthTotal + (monthTotal === 1 ? ' aula' : ' aulas') + ' no mês')),
        button({ className: 'btn primary', onClick: () => p.onSlot(selDate, '14:00') }, Ic('plus', 14), 'Marcar aula')),
      div({ className: 'mg' },
        ORDEM.map((d) => div({ key: 'h' + d, className: 'mg-h' }, DIAS_CURTO[d])),
        cells.map((d) => {
          const ds = fmt(d), ls = lessons(d), out = d.getMonth() !== ref.mes, shown = wide ? ls.slice(0, 3) : [];
          return div({ key: ds, className: 'mg-c' + (out ? ' out' : '') + (ds === todayStr ? ' today' : '') + (ds === sel ? ' sel' : ''), role: 'button', tabIndex: 0, 'aria-label': longDate(d) + ', ' + ls.length + ' aulas',
            onClick: () => setSel(ds), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(ds); } } },
            div({ className: 'mg-n tnum' }, d.getDate()),
            shown.map((l) => button({ key: l.key, className: 'mg-p' + (l.cancelada ? ' cancelled' : ''), style: { '--c': colorVar(l.aluno) }, onClick: (e) => { e.stopPropagation(); p.onOpen(l, d); } }, span({ className: 'tnum' }, l.hora), ' ', l.aluno.nome.split(' ')[0])),
            wide && ls.length > 3 ? div({ className: 'mg-more' }, '+' + (ls.length - 3) + ' mais') : null,
            !wide && ls.length ? div({ className: 'dots', style: { justifyContent: 'center' } }, ls.slice(0, 4).map((l) => i_({ key: l.key, style: { '--c': colorVar(l.aluno) } }))) : null);
        })),
      div({ className: 'range', style: { fontSize: '18px' } }, cap(longDate(selDate))),
      selLs.length === 0 ? div({ className: 'note' }, 'Sem aulas neste dia.') :
        div({ className: 'dlist' }, selLs.map((l) => button({ key: l.key, className: 'lcard' + (l.cancelada ? ' cancelled' : ''), style: { '--c': colorVar(l.aluno) }, onClick: () => p.onOpen(l, selDate) },
          div({ className: 't' }, l.hora),
          div({ style: { minWidth: 0 } }, div({ className: 'n' }, l.aluno.nome), div({ className: 'm' }, l.dur + ' min' + (l.aluno.modalidade ? ' · ' + l.aluno.modalidade : '') + (l.aluno.nivel ? ' · ' + l.aluno.nivel : ''))),
          tagEl(l)))));
  }

  function SemanaView(p) {
    const [modo, setModo] = useState(() => { try { return localStorage.getItem('agenda-modo') === 'mes' ? 'mes' : 'semana'; } catch (e) { return 'semana'; } });
    const pick = (m) => { setModo(m); try { localStorage.setItem('agenda-modo', m); } catch (e) {} };
    return div({ style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
      div({ className: 'chips' }, [['semana', 'Semana'], ['mes', 'Mês']].map((x) => button({ key: x[0], className: 'chip', 'aria-pressed': modo === x[0], onClick: () => pick(x[0]) }, x[1]))),
      modo === 'mes' ? h(MonthGrid, p) : h(WeekView, p));
  }

  function WeekView(p) {
    const { alunos, eventos, now } = p;
    const wide = useWide();
    const [base, setBase] = useState(new Date());
    const start = useMemo(() => weekStart(base), [base]);
    const days = [0, 1, 2, 3, 4, 5, 6].map((k) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + k));
    const cols = days.map((d) => lessonsOn(d, alunos, eventos));
    const total = cols.reduce((t, ls) => t + ls.filter((l) => !l.cancelada).length, 0);
    const end = days[6];
    const rangeTxt = start.getMonth() === end.getMonth()
      ? start.getDate() + ' a ' + end.getDate() + ' de ' + MESES[end.getMonth()]
      : start.getDate() + ' de ' + MES_CURTO[start.getMonth()] + ' a ' + end.getDate() + ' de ' + MES_CURTO[end.getMonth()];
    const shift = (n) => setBase(new Date(start.getFullYear(), start.getMonth(), start.getDate() + n * 7));
    return div({ style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
      div({ className: 'toolbar' },
        button({ className: 'icon-btn', onClick: () => shift(-1), 'aria-label': 'Semana anterior' }, Ic('left')),
        button({ className: 'icon-btn', onClick: () => shift(1), 'aria-label': 'Próxima semana' }, Ic('right')),
        button({ className: 'btn', onClick: () => setBase(new Date()) }, 'Hoje'),
        div({ className: 'grow' }, div({ className: 'range' }, rangeTxt + ' de ' + end.getFullYear()), span({ className: 'muted tnum' }, total + (total === 1 ? ' aula' : ' aulas') + ' nesta semana')),
        button({ className: 'btn primary', onClick: () => p.onSlot(null, null) }, Ic('plus', 14), 'Marcar aula')),
      wide ? h(WeekGrid, { days, cols, now, regs: p.regs, onOpen: p.onOpen, onSlot: p.onSlot, onMove: p.onMove }) : h(DayList, { days, cols, now, onOpen: p.onOpen, onSlot: p.onSlot }),
      wide ? div({ className: 'tip' }, 'Dica: clique em um horário vazio para marcar uma aula e arraste uma aula para outro dia ou horário para remarcar.') : null);
  }

  /* ---------- Alunos ---------- */
  const linkOk = (u) => /^https:\/\/\S+$/i.test(String(u || '').trim());
  const classroomLink = (a, cls) => linkOk(a.classroom) ? h('a', { className: cls, href: a.classroom.trim(), target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Abrir Classroom de ' + a.nome }, 'Abrir Classroom') : null;

  // lembretes: de 15 min antes até o início/duração (antes) e nas 24 h seguintes ao fim (depois)
  function classroomDue(alunos, eventos, now) {
    const out = [];
    [-1, 0, 1].forEach((k) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k);
      lessonsOn(d, alunos, eventos).forEach((l) => {
        const a = l.aluno;
        if (l.cancelada || a.experimental || !linkOk(a.classroom) || (a.inicio && fmt(d) < a.inicio)) return;
        const ini = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, mins(l.hora)).getTime();
        const fim = ini + l.dur * 60000, t = now.getTime();
        const fase = t >= ini - 15 * 60000 && t < fim ? 'antes' : t >= fim && t < fim + 24 * 3600000 ? 'depois' : null;
        if (!fase) return;
        const id = fmt(d) + '_' + l.hora + '_' + fase;
        if (!(a.classroomOk || []).includes(id)) out.push({ a, l, d, fase, id });
      });
    });
    return out;
  }
  const dueText = (x) => (x.fase === 'antes' ? 'Antes da aula' : 'Depois da aula') + ' de ' + x.a.nome + ' (' + x.l.hora + '): cadastre as informações no Classroom.';

  function ClassroomReminders(p) {
    const due = p.due;
    const can = typeof window.Notification === 'function' && 'serviceWorker' in navigator;
    const [perm, setPerm] = useState(() => can ? Notification.permission : 'no');
    const sent = useRef(new Set());
    useEffect(() => { if (can) navigator.serviceWorker.register('/sw.js').catch(() => {}); }, []);
    useEffect(() => {
      if (perm !== 'granted') return;
      due.forEach((x) => {
        const tag = x.a.id + x.id;
        if (sent.current.has(tag)) return;
        sent.current.add(tag);
        navigator.serviceWorker.ready.then((r) => r.showNotification('Lembrete do Classroom', { body: dueText(x), tag, icon: '/icon-192.png', data: { url: x.a.classroom.trim() } })).catch(() => {});
      });
    }, [due, perm]);
    if (!due.length && perm !== 'default') return null;
    return div({ className: 'cls-list' },
      due.map((x) => div({ key: x.a.id + x.id, className: 'banner cls-b' }, span(null, dueText(x)),
        div({ className: 'cls-act' }, classroomLink(x.a, 'btn small primary'), button({ className: 'btn small', onClick: () => p.onDone(x) }, 'Já cadastrei')))),
      perm === 'default' ? button({ className: 'btn small ghost', onClick: () => Notification.requestPermission().then(setPerm) }, 'Ativar avisos de aula neste aparelho') : null);
  }

  // próxima data de uma tarefa repetida (mensal respeita o fim do mês)
  function nextDate(data, repete) {
    const [y, m, d] = data.split('-').map(Number);
    if (repete === 'semanal') return fmt(new Date(y, m - 1, d + 7));
    return fmt(new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate())));
  }

  function Tasks(p) {
    const hoje = fmt(p.now);
    const [titulo, setTitulo] = useState('');
    const [data, setData] = useState(hoje);
    const [hora, setHora] = useState('');
    const [repete, setRepete] = useState('');
    const [verFeitas, setVerFeitas] = useState(false);
    const key = (t) => (t.data || '') + ' ' + (t.hora || '99');
    const all = (p.tarefas || []).slice().sort((a, b) => key(a).localeCompare(key(b)));
    const abertas = all.filter((t) => !t.feita), feitas = all.filter((t) => t.feita).reverse();
    const add = () => {
      if (!titulo.trim()) return;
      p.onSave(uid(), { titulo: titulo.trim().slice(0, 200), data: data || hoje, hora, repete, feita: false });
      setTitulo(''); setHora(''); setRepete('');
    };
    const quando = (t) => (t.data === hoje ? 'Hoje' : t.data.split('-').reverse().join('/')) + (t.hora ? ' às ' + t.hora : '') + (t.repete ? ' · ' + t.repete : '');
    const item = (t) => h('li', { key: t.id, className: 'task' + (t.feita ? ' done' : !t.feita && t.data < hoje ? ' late' : '') },
      button({ className: 'task-check', role: 'checkbox', 'aria-checked': !!t.feita, 'aria-label': 'Concluir ' + t.titulo, onClick: () => p.onToggle(t) }, t.feita ? Ic('check', 14) : null),
      div({ className: 'task-main' }, span({ className: 'task-title' }, t.titulo), span({ className: 'task-when' }, quando(t))),
      button({ className: 'task-del', 'aria-label': 'Apagar ' + t.titulo, onClick: () => p.onRemove(t) }, Ic('close', 16)));
    return h('section', { className: 'tasks', 'aria-label': 'Tarefas' },
      h('h2', null, 'Tarefas'),
      h('form', { className: 'task-form', onSubmit: (e) => { e.preventDefault(); add(); } },
        input({ className: 'ctl task-name', 'aria-label': 'Nova tarefa', placeholder: 'Adicionar tarefa', maxLength: 200, value: titulo, onChange: (e) => setTitulo(e.target.value) }),
        input({ className: 'ctl', type: 'date', 'aria-label': 'Data', value: data, onChange: (e) => setData(e.target.value) }),
        input({ className: 'ctl', type: 'time', 'aria-label': 'Horário (opcional)', value: hora, onChange: (e) => setHora(e.target.value) }),
        h('select', { className: 'ctl', 'aria-label': 'Repetir', value: repete, onChange: (e) => setRepete(e.target.value) },
          h('option', { value: '' }, 'Não repete'), h('option', { value: 'semanal' }, 'Toda semana'), h('option', { value: 'mensal' }, 'Todo mês')),
        button({ className: 'btn primary', type: 'submit' }, 'Adicionar')),
      abertas.length ? h('ul', null, abertas.map(item)) : div({ className: 'muted' }, 'Nenhuma tarefa pendente.'),
      feitas.length ? button({ className: 'btn small ghost', onClick: () => setVerFeitas(!verFeitas) }, (verFeitas ? 'Ocultar' : 'Mostrar') + ' concluídas (' + feitas.length + ')') : null,
      verFeitas ? h('ul', null, feitas.slice(0, 20).map(item)) : null);
  }

  function AlunosView(p) {
    const [q, setQ] = useState('');
    const [st, setSt] = useState('ativos');
    const [nv, setNv] = useState('');
    const [ord, setOrd] = useState('nome');
    const niveisUsados = NIVEIS.filter((n) => p.alunos.some((a) => a.nivel === n[0]));
    const list = p.alunos.filter((a) => {
      if (st === 'ativos' && a.ativo === false) return false;
      if (st === 'inativos' && a.ativo !== false) return false;
      if (nv && a.nivel !== nv) return false;
      return !q || (a.nome || '').toLowerCase().includes(q.toLowerCase());
    }).sort((a, c) => {
      if (ord === 'nivel') return NIVEIS.findIndex((n) => n[0] === a.nivel) - NIVEIS.findIndex((n) => n[0] === c.nivel) || byName(a, c);
      if (ord === 'proxima') {
        const x = nextLessonOf(a, p.eventos, p.now), y = nextLessonOf(c, p.eventos, p.now);
        const kx = x ? x.d.getTime() + mins(x.l.hora) * 60000 : Infinity, ky = y ? y.d.getTime() + mins(y.l.hora) * 60000 : Infinity;
        return kx === ky ? byName(a, c) : kx - ky;
      }
      return byName(a, c);
    });
    const nInativos = p.alunos.filter((a) => a.ativo === false).length;
    return div({ style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
      div({ className: 'toolbar' },
        input({ className: 'ctl search', type: 'search', placeholder: 'Buscar aluno pelo nome', value: q, 'aria-label': 'Buscar aluno', onChange: (e) => setQ(e.target.value) }),
        div({ className: 'chips' },
          [['ativos', 'Ativos'], ['todos', 'Todos']].concat(nInativos ? [['inativos', 'Inativos (' + nInativos + ')']] : []).map((x) => button({ key: x[0], className: 'chip', 'aria-pressed': st === x[0], onClick: () => setSt(x[0]) }, x[1]))),
        div({ className: 'grow' }),
        select({ className: 'ctl', style: { width: 'auto' }, 'aria-label': 'Ordenar alunos', value: ord, onChange: (e) => setOrd(e.target.value) }, option({ value: 'nome' }, 'Ordem alfabética'), option({ value: 'proxima' }, 'Próxima aula'), option({ value: 'nivel' }, 'Nível')),
        button({ className: 'btn primary', onClick: p.onNew }, Ic('plus', 14), 'Novo aluno')),
      niveisUsados.length > 1 ? div({ className: 'chips' },
        button({ className: 'chip', 'aria-pressed': nv === '', onClick: () => setNv('') }, 'Todos os níveis'),
        niveisUsados.map((n) => button({ key: n[0], className: 'chip', 'aria-pressed': nv === n[0], onClick: () => setNv(n[0]) }, n[0] + ' · ' + n[1]))) : null,
      list.length === 0
        ? div({ className: 'empty' }, h2(null, q || nv ? 'Nenhum aluno encontrado' : 'Nenhum aluno aqui'), para(null, q || nv ? 'Confira a busca ou os filtros.' : 'Cadastre um aluno para montar a agenda e as contas do mês.'))
        : div({ className: 'cards' }, list.map((a, idx) => {
          const dias = (a.aulas || []).map((x) => Number(x.dia));
          const nx = a.ativo !== false ? nextLessonOf(a, p.eventos, p.now) : null;
          return div({ key: a.id, className: 'swrap' }, button({ className: 'scard', style: { '--c': colorVar(a), '--sinkc': inkVar(a), animationDelay: Math.min(idx, 8) * 30 + 'ms' }, onClick: () => p.onOpen(a.id) },
            div({ className: 'top' }, h(Avatar, { a, size: 46 }),
              div({ style: { minWidth: 0, flex: 1 } }, h3(null, a.nome), div({ className: 'sub' }, [a.modalidade, a.formato].filter(Boolean).join(' · ') || 'Aluno')),
              span({ className: 'tag' }, a.nivel || '—')),
            div({ className: 'body' },
              div({ className: 'wk', 'aria-label': 'Dias de aula' }, ORDEM.map((d, k) => span({ key: d, className: dias.includes(d) ? 'on' : '', title: DIAS[d] }, LETRAS[k]))),
              div({ className: 'next' }, a.ativo === false ? span({ className: 'tag' }, 'Inativo') : nx ? [span({ key: 'a', className: 'muted' }, 'Próxima aula: '), b({ key: 'b' }, relDay(nx.k, nx.d) + ' às ' + nx.l.hora)] : span({ className: 'muted' }, 'Sem aula marcada')),
              (() => { const nt = lastNote(a.id, p.registros || []); return nt ? div({ className: 'clamp', style: { color: 'var(--accent)' } }, 'Próxima aula: ' + nt.proxima) : null; })(),
              a.material ? div({ className: 'clamp' }, 'Material: ' + a.material) : null,
              div({ className: 'srow' }, b({ className: 'tnum' }, a.cobranca === 'mensal' ? money.format(num(a.mensalidade)) + ' / mês' : money.format(num(a.valor)) + ' / aula'), a.exemplo ? span({ className: 'tag warn' }, 'Exemplo') : null))), classroomLink(a, 'btn cls'));
        })));
  }

  /* ---------- Recebimentos ---------- */
  function niceMax(v) {
    if (v <= 0) return 400;
    const raw = v / 4, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw);
    return step * 4;
  }

  function BarsChart(p) {
    const { data, sel, onPick } = p;
    const [hov, setHov] = useState(null);
    const W = 560, Ht = 230, L = 52, R = 8, Tp = 16, B = 30, pw = W - L - R, ph = Ht - Tp - B;
    const top = niceMax(Math.max.apply(null, data.map((d) => Math.max(d.previsto, d.recebido))));
    const y = (v) => Tp + ph - v / top * ph;
    const gw = pw / data.length, bw = 20;
    const ticks = [0, 1, 2, 3, 4].map((k) => top / 4 * k);
    const active = hov != null ? hov : null;
    return div({ style: { position: 'relative' } },
      svg({ className: 'chart', viewBox: '0 0 ' + W + ' ' + Ht, role: 'img', 'aria-label': 'Previsto e recebido nos últimos seis meses' },
        ticks.map((t) => [line({ key: 'g' + t, x1: L, x2: W - R, y1: y(t), y2: y(t), stroke: 'var(--line)', strokeWidth: 1 }), text({ key: 't' + t, x: L - 8, y: y(t) + 4, textAnchor: 'end' }, moneyN.format(t))]),
        data.map((d, k) => {
          const cx = L + gw * k + gw / 2, isSel = d.key === sel, isHov = active === k;
          return g({ key: d.key, onMouseEnter: () => setHov(k), onMouseLeave: () => setHov(null), onClick: () => onPick(d), style: { cursor: 'pointer' }, tabIndex: 0, role: 'button', 'aria-label': cap(MESES[d.mes]) + ': previsto ' + money.format(d.previsto) + ', recebido ' + money.format(d.recebido), onFocus: () => setHov(k), onBlur: () => setHov(null), onKeyDown: (e) => { if (e.key === 'Enter') onPick(d); } },
            rect({ x: cx - gw / 2 + 4, y: Tp, width: gw - 8, height: ph, rx: 8, fill: isSel || isHov ? 'var(--surface2)' : 'transparent' }),
            rect({ x: cx - bw - 1, y: y(d.previsto), width: bw, height: Math.max(0, Tp + ph - y(d.previsto)), rx: 4, fill: 'var(--bar-prev)' }),
            rect({ x: cx - bw - 1, y: Tp + ph - 4, width: bw, height: 4, fill: 'var(--bar-prev)' }),
            rect({ x: cx + 1, y: y(d.recebido), width: bw, height: Math.max(0, Tp + ph - y(d.recebido)), rx: 4, fill: 'var(--bar-rec)' }),
            rect({ x: cx + 1, y: Tp + ph - 4, width: bw, height: d.recebido > 0 ? 4 : 0, fill: 'var(--bar-rec)' }),
            text({ x: cx, y: Ht - 8, textAnchor: 'middle', style: isSel ? { fill: 'var(--fg)', fontWeight: 700 } : null }, MES_CURTO[d.mes]));
        }),
        line({ x1: L, x2: W - R, y1: Tp + ph, y2: Tp + ph, stroke: 'var(--line)', strokeWidth: 1.5 }),
        active != null ? (() => {
          const d = data[active], cx = L + gw * active + gw / 2, tw = 150, tx = Math.max(L, Math.min(W - R - tw, cx - tw / 2));
          return g({ key: 'tip', style: { pointerEvents: 'none' } },
            rect({ x: tx, y: 2, width: tw, height: 44, rx: 8, fill: 'var(--ink)' }),
            text({ x: tx + 10, y: 18, style: { fill: 'var(--ink-fg)', fontWeight: 700, fontSize: 13 } }, cap(MESES[d.mes]) + ' de ' + d.ano),
            text({ x: tx + 10, y: 32, style: { fill: 'var(--ink-fg)', fontSize: 13 } }, 'Previsto ' + money.format(d.previsto)),
            text({ x: tx + 10, y: 42, style: { fill: 'var(--ink-fg)', fontSize: 13, opacity: .8 } }, 'Recebido ' + money.format(d.recebido)));
        })() : null),
      div({ className: 'legend' }, span(null, i_({ style: { background: 'var(--bar-prev)' } }), 'Previsto'), span(null, i_({ style: { background: 'var(--bar-rec)' } }), 'Recebido')));
  }

  function RankBars(p) {
    const rows = p.rows.filter((r) => r.st.total > 0).sort((a, c) => c.st.total - a.st.total);
    const max = rows.length ? rows[0].st.total : 1;
    const [hov, setHov] = useState(null);
    if (!rows.length) return para({ className: 'note' }, 'Nenhum valor neste mês ainda.');
    return div({ className: 'rank' }, rows.map((r) => button({
      key: r.a.id, className: 'rk' + (hov && hov !== r.a.id ? ' dim' : ''), style: { '--c': colorVar(r.a) },
      onMouseEnter: () => setHov(r.a.id), onMouseLeave: () => setHov(null), onFocus: () => setHov(r.a.id), onBlur: () => setHov(null), onClick: () => p.onOpen(r.a.id),
      'aria-label': r.a.nome + ': ' + money.format(r.st.total)
    }, div({ className: 'nm' }, r.a.nome), div({ className: 'tr' }, div({ className: 'bar-fill', style: { width: 'calc(' + (r.st.total / max * 100) + '% - 70px)' } }), span({ className: 'vv' }, money.format(r.st.total))))));
  }

  function RecebimentosView(p) {
    const { now } = p;
    const [ref, setRef] = useState({ ano: now.getFullYear(), mes: now.getMonth() });
    const [tabela, setTabela] = useState(false);
    const shift = (n) => { const d = new Date(ref.ano, ref.mes + n, 1); setRef({ ano: d.getFullYear(), mes: d.getMonth() }); };
    const mo = computeMonth(p.alunos, p.eventos, p.pagamentos, ref.ano, ref.mes, now);
    const hist = [5, 4, 3, 2, 1, 0].map((k) => {
      const d = new Date(ref.ano, ref.mes - k, 1), m = computeMonth(p.alunos, p.eventos, p.pagamentos, d.getFullYear(), d.getMonth(), now);
      return { key: m.ym, ano: d.getFullYear(), mes: d.getMonth(), previsto: m.previsto, recebido: m.recebido };
    });
    const aReceber = Math.max(0, mo.previsto - mo.recebido);
    const cPrev = useCount(mo.previsto), cRec = useCount(mo.recebido), cAr = useCount(aReceber);
    const pct = mo.previsto > 0 ? Math.min(100, Math.round(mo.recebido / mo.previsto * 100)) : 0;
    return div({ style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
      div({ className: 'toolbar' },
        button({ className: 'icon-btn', onClick: () => shift(-1), 'aria-label': 'Mês anterior' }, Ic('left')),
        button({ className: 'icon-btn', onClick: () => shift(1), 'aria-label': 'Próximo mês' }, Ic('right')),
        button({ className: 'btn', onClick: () => setRef({ ano: now.getFullYear(), mes: now.getMonth() }) }, 'Este mês'),
        div({ className: 'range' }, cap(MESES[ref.mes]) + ' de ' + ref.ano)),
      div({ className: 'tiles' },
        div({ className: 'tile' }, div({ className: 'k' }, 'Previsto no mês'), div({ className: 'v tnum' }, money.format(cPrev)), div({ className: 'note' }, mo.aulas + (mo.aulas === 1 ? ' aula' : ' aulas') + ' no mês')),
        div({ className: 'tile' }, div({ className: 'k' }, 'Já recebido'), div({ className: 'v tnum' }, money.format(cRec)), div({ className: 'meter', role: 'img', 'aria-label': pct + '% recebido' }, i_({ style: { width: pct + '%' } }))),
        div({ className: 'tile' }, div({ className: 'k' }, 'A receber'), div({ className: 'v tnum' }, money.format(cAr)), div({ className: 'note' }, pct + '% do previsto já foi pago'))),
      div({ className: 'panels' },
        div({ className: 'panel-card' }, div({ className: 'hd' }, h3(null, 'Últimos 6 meses'), button({ className: 'btn small ghost', onClick: () => setTabela(!tabela) }, tabela ? 'Ver gráfico' : 'Ver como tabela')),
          tabela
            ? table({ className: 'tbl' }, thead(null, tr(null, th(null, 'Mês'), th(null, 'Previsto'), th(null, 'Recebido'))), tbody(null, hist.map((d) => tr({ key: d.key }, td(null, cap(MESES[d.mes]) + ' ' + d.ano), td({ className: 'tnum' }, money.format(d.previsto)), td({ className: 'tnum' }, money.format(d.recebido))))))
            : h(BarsChart, { data: hist, sel: mo.ym, onPick: (d) => setRef({ ano: d.ano, mes: d.mes }) }),
          para({ className: 'note', style: { margin: 0 } }, 'Os meses anteriores usam os horários e valores atuais de cada aluno.')),
        div({ className: 'panel-card' }, h3(null, 'Quanto cada aluno rende'), h(RankBars, { rows: mo.rows, onOpen: p.onOpen }))),
      mo.rows.length === 0
        ? div({ className: 'empty' }, h2(null, 'Sem alunos ativos'), para(null, 'Cadastre alunos com o valor da aula e as contas do mês aparecem aqui.'))
        : div({ className: 'plist' }, mo.rows.map((r) => {
          let det = r.st.aulas + (r.st.aulas === 1 ? ' aula' : ' aulas');
          if (r.st.repos + r.st.extras) det += ' (' + (r.st.repos + r.st.extras) + ' reposição/extra)';
          if (r.st.canceladas) det += ' · ' + r.st.canceladas + (r.st.canceladas === 1 ? ' cancelada' : ' canceladas') + (r.st.cobrarC ? ' (cobrada)' : '');
          const cobr = r.a.cobranca === 'mensal' ? 'Mensalidade' : money.format(num(r.a.valor)) + ' por aula';
          return div({ key: r.a.id, className: 'prow', style: { '--c': colorVar(r.a) } },
            div({ className: 'who' }, h(Avatar, { a: r.a, size: 40 }), div({ style: { minWidth: 0 } }, button({ className: 'nm', onClick: () => p.onOpen(r.a.id) }, r.a.nome),
              div({ className: 'note' }, cobr + (r.a.vencimento ? ' · vence dia ' + r.a.vencimento : '') + (r.a.forma ? ' · ' + r.a.forma : '')))),
            div({ className: 'det' }, det, r.atrasado ? span({ className: 'tag bad', style: { marginLeft: '8px' } }, 'Atrasado') : null),
            div({ className: 'tot tnum' }, money.format(r.st.total)),
            button({ className: 'paybtn' + (r.pago ? ' on' : ''), 'aria-pressed': r.pago, onClick: () => p.onTogglePago(r) }, span({ className: 'dot' }, Ic('check', 12)), r.pago ? 'Pago' : 'Marcar pago'));
        })),
      para({ className: 'note', style: { margin: 0 } }, 'Aulas canceladas não entram na conta, a menos que você marque “cobrar aulas canceladas” no cadastro do aluno. Reposições e extras entram no mês em que acontecem.'));
  }

  /* ---------- Detalhe da aula ---------- */
  function LessonSheet(p) {
    const { l, d } = p, a = l.aluno;
    const ds = fmt(d), fim = hm(mins(l.hora) + l.dur);
    const isLink = /^https?:\/\//i.test(a.local || '');
    const copiar = () => { try { navigator.clipboard.writeText(a.local).then(() => p.notify('Link copiado'), () => p.notify('Não consegui copiar. Selecione o texto e copie.')); } catch (e) { p.notify('Não consegui copiar. Selecione o texto e copie.'); } };
    return h(Overlay, { onClose: p.onClose, label: 'Aula de ' + a.nome },
      div({ className: 'ph' }, h(Avatar, { a, size: 44 }), h2(null, a.nome), button({ className: 'icon-btn', onClick: p.onClose, 'aria-label': 'Fechar' }, Ic('close'))),
      div({ className: 'pb' },
        div({ className: 'chips' }, (tagEl(l, true) || span({ className: 'tag' }, 'Aula fixa')), a.nivel ? span({ className: 'tag' }, a.nivel) : null),
        (() => {
          const rg = p.regMap[regId(l, d)];
          const nt = a.experimental ? null : lastNote(a.id, p.registros.filter((x) => x.id !== regId(l, d) && (x.data + x.hora) < (ds + l.hora)));
          const jaPassou = lessonEnded(l, d, p.now);
          return [
            nt ? div({ key: 'nt', className: 'callout' }, div({ className: 'k' }, 'Anotado na aula de ' + shortDate(nt.data)), div(null, nt.proxima)) : null,
            rg && rg.status !== 'dispensada' ? div({ key: 'rg', className: 'callout', style: { background: 'var(--ok-bg)', borderLeftColor: 'var(--ok-fg)' } }, div({ className: 'k', style: { color: 'var(--ok-fg)' } }, 'Aula registrada'), div(null, [rg.status === 'faltou' ? 'Aluno faltou' : rg.status === 'cancelada' ? 'Não aconteceu' : (rg.conteudo || 'Sem detalhes do conteúdo')].concat(rg.proxima ? ['Próxima aula: ' + rg.proxima] : []).join(' · '))) : null,
            !l.cancelada && jaPassou && !(rg && rg.status !== 'dispensada') ? div({ key: 'pd', className: 'banner pend-b' }, 'Esta aula já terminou. Que tal registrar como foi?') : null
          ];
        })(),
        dl({ className: 'kv' },
          dt(null, 'Quando'), dd({ className: 'tnum' }, cap(longDate(d)) + ', ' + l.hora + ' às ' + fim + ' (' + l.dur + ' min)'),
          a.modalidade ? [dt({ key: 'm1' }, 'Modalidade'), dd({ key: 'm2' }, [a.modalidade, a.formato].filter(Boolean).join(' · '))] : null,
          a.local ? [dt({ key: 'l1' }, 'Local / link'), dd({ key: 'l2' }, div({ className: 'linkrow' }, code(null, a.local), button({ className: 'btn small', onClick: copiar }, 'Copiar'), isLink ? h('a', { href: a.local, target: '_blank', rel: 'noopener noreferrer', className: 'btn small', style: { textDecoration: 'none', display: 'inline-flex', alignItems: 'center' } }, 'Abrir') : null))] : null,
          a.experimental ? null : [dt({ key: 'c1' }, 'Classroom'), dd({ key: 'c2' }, classroomLink(a, 'btn small primary') || span({ className: 'muted' }, 'Sem link. Adicione em “Abrir ficha do aluno”.'))],
          a.material ? [dt({ key: 'a1' }, 'Material'), dd({ key: 'a2' }, a.material + (a.unidade ? ' — ' + a.unidade : ''))] : null,
          a.licao ? [dt({ key: 'h1' }, 'Lição de casa'), dd({ key: 'h2' }, a.licao)] : null,
          l.nota ? [dt({ key: 'n1' }, 'Observação'), dd({ key: 'n2' }, l.nota)] : null)),
      div({ className: 'pf' },
        a.experimental ? button({ className: 'btn accent', onClick: () => p.onConvert(a) }, 'Cadastrar como aluno') : button({ className: 'btn', onClick: () => p.onFicha(a.id) }, 'Abrir ficha do aluno'),
        div({ className: 'right' },
          !l.cancelada && fmt(d) <= fmt(p.now) ? button({ className: 'btn accent', onClick: () => p.onRegistrar(l, d) }, p.regMap[regId(l, d)] && p.regMap[regId(l, d)].status !== 'dispensada' ? 'Editar registro' : 'Registrar aula') : null,
          l.kind === 'regular' && !l.cancelada ? button({ className: 'btn', onClick: () => p.onRemarcar(l, d) }, 'Remarcar') : null,
          l.kind === 'regular' && l.cancelada ? button({ className: 'btn', onClick: () => p.onRemarcar(l, d) }, 'Marcar reposição') : null,
          l.kind === 'regular' && !l.cancelada ? button({ className: 'btn danger', onClick: () => p.onCancel(l, d) }, 'Cancelar aula') : null,
          l.kind === 'regular' && l.cancelada ? button({ className: 'btn', onClick: () => p.onUndoCancel(l.ev) }, 'Desfazer cancelamento') : null,
          l.kind !== 'regular' ? button({ className: 'btn', onClick: () => p.onEditEvento(l.ev) }, 'Editar') : null,
          l.kind !== 'regular' ? button({ className: 'btn danger', onClick: () => p.onRemoveEvento(l.ev) }, 'Remover') : null)));
  }

  /* ---------- Marcar aula (reposição / extra / remarcar) ---------- */
  const TIPOS = [['reposicao', 'Reposição'], ['extra', 'Aula extra'], ['experimental', 'Aula experimental']];
  function AulaModal(p) {
    const ativos = p.alunos.filter((a) => a.ativo !== false).sort(byName);
    const ev = p.evento, pre = p.pre || {};
    const [f, setF] = useState(() => ev
      ? { alunoId: ev.alunoId || '', tipo: ev.tipo, data: ev.data, hora: ev.hora || '14:00', dur: Number(ev.dur) || 60, nota: ev.nota || '', nome: ev.nome || '', telefone: ev.telefone || '', modalidade: ev.modalidade || 'Presencial', local: ev.local || '' }
      : { alunoId: pre.alunoId || (ativos[0] ? ativos[0].id : ''), tipo: pre.tipo || 'reposicao', data: pre.data || fmt(new Date()), hora: pre.hora || '14:00', dur: pre.dur || 60, nota: pre.nota || '', nome: '', telefone: '', modalidade: 'Presencial', local: '' });
    const [cancelOrig, setCancelOrig] = useState(!!pre.cancelOrig);
    const [erro, setErro] = useState('');
    const set = (k, v) => setF((o) => Object.assign({}, o, { [k]: v }));
    const exp = f.tipo === 'experimental';
    const submit = () => {
      if (exp && !f.nome.trim()) { setErro('Informe o nome de quem vai fazer a aula experimental.'); return; }
      if (!exp && !f.alunoId) { setErro('Escolha o aluno.'); return; }
      if (!f.data || !f.hora) { setErro('Informe a data e o horário.'); return; }
      const base = { tipo: f.tipo, data: f.data, hora: f.hora, dur: Number(f.dur) || 60, nota: f.nota.trim() };
      const obj = exp ? Object.assign(base, { alunoId: '', nome: f.nome.trim(), telefone: f.telefone.trim(), modalidade: f.modalidade, local: f.local.trim() }) : Object.assign(base, { alunoId: f.alunoId });
      p.onSave(obj, { id: ev ? ev.id : null, cancelOrig: cancelOrig ? pre.cancelOrig : null });
    };
    const hoje = new Date(), amanha = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + 1);
    const titulo = ev ? 'Editar aula' : pre.cancelOrig ? 'Remarcar aula' : 'Marcar aula';
    return h(Overlay, { onClose: p.onClose, label: titulo },
      div({ className: 'ph' }, h2(null, titulo), button({ className: 'icon-btn', onClick: p.onClose, 'aria-label': 'Fechar' }, Ic('close'))),
      div({ className: 'pb' },
        div({ className: 'field' }, span({ className: 'lbl' }, 'Tipo de aula'), div({ className: 'chips' }, TIPOS.map((x) => button({ key: x[0], className: 'chip', 'aria-pressed': f.tipo === x[0], onClick: () => set('tipo', x[0]) }, x[1])))),
        exp ? [
          div({ key: 'e0', className: 'banner', style: { background: 'var(--accent-soft)', color: 'var(--accent)' } }, 'Para quem ainda não é aluno. A aula aparece na agenda, mas não entra nas contas do mês.'),
          div({ key: 'e1', className: 'form2' },
            h(Field, { id: 'x-nome', label: 'Nome do interessado *', full: true }, input({ id: 'x-nome', className: 'ctl', value: f.nome, autoFocus: true, onChange: (e) => set('nome', e.target.value) })),
            h(Field, { id: 'x-tel', label: 'Telefone / WhatsApp' }, input({ id: 'x-tel', className: 'ctl', type: 'tel', value: f.telefone, onChange: (e) => set('telefone', e.target.value) })),
            h(Field, { id: 'x-mod', label: 'Modalidade' }, select({ id: 'x-mod', className: 'ctl', value: f.modalidade, onChange: (e) => set('modalidade', e.target.value) }, ['Presencial', 'Online'].map((x) => option({ key: x, value: x }, x)))),
            h(Field, { id: 'x-local', label: 'Local ou link', full: true }, input({ id: 'x-local', className: 'ctl', value: f.local, onChange: (e) => set('local', e.target.value) })))
        ] : [
          ativos.length === 0 ? div({ key: 'a0', className: 'banner' }, 'Cadastre um aluno ativo antes de marcar uma aula.') : null,
          h(Field, { key: 'a1', id: 'r-aluno', label: 'Aluno' }, select({ id: 'r-aluno', className: 'ctl', value: f.alunoId, onChange: (e) => set('alunoId', e.target.value) }, ativos.map((a) => option({ key: a.id, value: a.id }, a.nome))))
        ],
        div({ className: 'field' }, span({ className: 'lbl' }, 'Dia'), div({ className: 'chips' },
          button({ className: 'chip', 'aria-pressed': f.data === fmt(hoje), onClick: () => set('data', fmt(hoje)) }, 'Hoje'),
          button({ className: 'chip', 'aria-pressed': f.data === fmt(amanha), onClick: () => set('data', fmt(amanha)) }, 'Amanhã'))),
        div({ className: 'form2' },
          h(Field, { id: 'r-data', label: 'Data' }, input({ id: 'r-data', className: 'ctl', type: 'date', value: f.data, onChange: (e) => set('data', e.target.value) })),
          h(Field, { id: 'r-hora', label: 'Horário' }, input({ id: 'r-hora', className: 'ctl', type: 'time', value: f.hora, onChange: (e) => set('hora', e.target.value) })),
          h(Field, { id: 'r-dur', label: 'Duração' }, select({ id: 'r-dur', className: 'ctl', value: f.dur, onChange: (e) => set('dur', Number(e.target.value)) }, DURACOES.map((x) => option({ key: x, value: x }, x + ' min')))),
          h(Field, { id: 'r-nota', label: 'Observação', hint: 'Opcional' }, input({ id: 'r-nota', className: 'ctl', value: f.nota, onChange: (e) => set('nota', e.target.value) }))),
        f.data ? div({ className: 'note' }, cap(longDate(parse(f.data))) + (f.hora ? ', ' + f.hora + ' às ' + hm(mins(f.hora) + (Number(f.dur) || 60)) : '')) : null,
        pre.cancelOrig ? label({ className: 'check' }, input({ type: 'checkbox', checked: cancelOrig, onChange: (e) => setCancelOrig(e.target.checked) }), 'Cancelar a aula original (' + shortDate(pre.cancelOrig.ds) + ', ' + pre.cancelOrig.hora + ')') : null,
        erro ? div({ className: 'banner bad', role: 'alert' }, erro) : null),
      div({ className: 'pf' }, span(null), div({ className: 'right' }, button({ className: 'btn', onClick: p.onClose }, 'Cancelar'), button({ className: 'btn primary', onClick: submit, disabled: !exp && ativos.length === 0 }, ev ? 'Salvar' : 'Marcar aula'))));
  }

  /* ---------- Ficha / cadastro do aluno ---------- */
  const NOVO = () => ({ classroom: '', classroomOk: [],
    nome: '', cor: null, nascimento: '', ocupacao: '', telefone: '', email: '', responsavel: '', inicio: fmt(new Date()), ativo: true,
    formato: 'Individual', modalidade: 'Presencial', local: '', aulas: [{ dia: 1, hora: '14:00', dur: 60 }],
    cobranca: 'aula', valor: '', mensalidade: '', vencimento: '', forma: 'Pix', cobrarCanceladas: false, obsFinanceira: '',
    nivel: 'B1', objetivo: '', foco: [], material: '', unidade: '', licao: '', fortes: '', dificuldades: '', interesses: '', notas: '', exemplo: false
  });

  function AlunoDrawer(p) {
    const a = p.aluno;
    const [f, setF] = useState(() => {
      if (!a) return Object.assign(NOVO(), p.prefill || {});
      const n = NOVO();
      Object.keys(n).forEach((k) => { if (a[k] !== undefined && a[k] !== null) n[k] = a[k]; });
      n.telefone = a.telefone || a.contato || '';
      n.valor = a.valor == null ? '' : String(a.valor); n.mensalidade = a.mensalidade == null ? '' : String(a.mensalidade);
      n.vencimento = a.vencimento ? String(a.vencimento) : '';
      n.aulas = (a.aulas || []).map((x) => ({ dia: Number(x.dia), hora: x.hora, dur: Number(x.dur) || 60 }));
      n.ativo = a.ativo !== false; n.cor = Number.isInteger(a.cor) ? a.cor : colorIdx(a);
      return n;
    });
    const [tab, setTab] = useState('dados');
    const [erro, setErro] = useState('');
    const [confirmDel, setConfirmDel] = useState(false);
    const set = (k, v) => setF((o) => Object.assign({}, o, { [k]: v }));
    const setAula = (k, key, v) => setF((o) => Object.assign({}, o, { aulas: o.aulas.map((x, j) => j === k ? Object.assign({}, x, { [key]: v }) : x) }));
    const toggleFoco = (x) => setF((o) => Object.assign({}, o, { foco: o.foco.includes(x) ? o.foco.filter((y) => y !== x) : o.foco.concat([x]) }));
    const corAtual = f.cor == null ? hash((a && a.id) || f.nome || 'x') % 8 : f.cor;
    const prev = { id: a ? a.id : 'novo', cor: corAtual, nome: f.nome || '?' };
    const submit = () => {
      if (!f.nome.trim()) { setTab('dados'); setErro('Informe o nome do aluno.'); return; }
      if (f.aulas.some((x) => !x.hora)) { setTab('aulas'); setErro('Preencha o horário de todas as aulas ou remova a linha.'); return; }
      if (f.classroom.trim() && !linkOk(f.classroom)) { setTab('dados'); setErro('O link do Classroom precisa começar com https://'); return; }
      const o = Object.assign({}, f, {
        classroom: f.classroom.trim(),
        nome: f.nome.trim(), cor: corAtual, valor: num(f.valor), mensalidade: num(f.mensalidade),
        vencimento: f.vencimento ? Number(f.vencimento) : 0,
        aulas: f.aulas.map((x) => ({ dia: Number(x.dia), hora: x.hora, dur: Number(x.dur) || 60 }))
      });
      delete o.contato;
      p.onSave(a ? a.id : uid(), o);
    };
    const evs = a ? p.eventos.filter((e) => e.alunoId === a.id).sort((x, y) => String(y.data).localeCompare(String(x.data))) : [];
    const pags = a ? p.pagamentos.filter((x) => x.alunoId === a.id).sort((x, y) => String(y.mes).localeCompare(String(x.mes))) : [];
    const age = idade(f.nascimento);
    const T_ = [['dados', 'Dados'], ['aulas', 'Aulas'], ['cobranca', 'Cobrança'], ['pedagogico', 'Pedagógico']].concat(a ? [['diario', 'Diário'], ['historico', 'Histórico']] : []);

    let body;
    if (tab === 'dados') {
      body = [
        div({ key: 'c', className: 'field' }, span({ className: 'lbl' }, 'Cor do aluno'), div({ className: 'swatches' }, [0, 1, 2, 3, 4, 5, 6, 7].map((k) => button({ key: k, className: 'sw', style: { background: 'var(--s' + (k + 1) + ')' }, 'aria-pressed': corAtual === k, 'aria-label': 'Cor ' + (k + 1), onClick: () => set('cor', k) }))), span({ className: 'hint' }, 'A cor identifica o aluno na agenda e nos gráficos.')),
        div({ key: 'f', className: 'form2' },
          h(Field, { id: 'f-nome', label: 'Nome *', full: true }, input({ id: 'f-nome', className: 'ctl', value: f.nome, autoFocus: !a, onChange: (e) => set('nome', e.target.value) })),
          h(Field, { id: 'f-cls', label: 'Link do Classroom do aluno', full: true, hint: 'Abra o aluno no Classroom, copie o endereço do navegador e cole aqui' }, input({ id: 'f-cls', className: 'ctl', type: 'url', inputMode: 'url', placeholder: 'https://…', value: f.classroom, onChange: (e) => set('classroom', e.target.value) })),
          h(Field, { id: 'f-nasc', label: 'Data de nascimento', hint: age != null ? age + ' anos' : '' }, input({ id: 'f-nasc', className: 'ctl', type: 'date', value: f.nascimento, onChange: (e) => set('nascimento', e.target.value) })),
          h(Field, { id: 'f-ocup', label: 'Profissão ou escola' }, input({ id: 'f-ocup', className: 'ctl', value: f.ocupacao, onChange: (e) => set('ocupacao', e.target.value) })),
          h(Field, { id: 'f-tel', label: 'Telefone / WhatsApp' }, input({ id: 'f-tel', className: 'ctl', type: 'tel', value: f.telefone, onChange: (e) => set('telefone', e.target.value) })),
          h(Field, { id: 'f-mail', label: 'E-mail' }, input({ id: 'f-mail', className: 'ctl', type: 'email', value: f.email, onChange: (e) => set('email', e.target.value) })),
          h(Field, { id: 'f-resp', label: 'Responsável', hint: 'Para alunos menores de idade' }, input({ id: 'f-resp', className: 'ctl', value: f.responsavel, onChange: (e) => set('responsavel', e.target.value) })),
          h(Field, { id: 'f-ini', label: 'Início das aulas' }, input({ id: 'f-ini', className: 'ctl', type: 'date', value: f.inicio, onChange: (e) => set('inicio', e.target.value) })),
          div({ className: 'field full' }, label({ className: 'check' }, input({ type: 'checkbox', checked: f.ativo, onChange: (e) => set('ativo', e.target.checked) }), 'Aluno ativo (aparece na agenda e nas contas do mês)')))
      ];
    } else if (tab === 'aulas') {
      body = [
        div({ key: 'f', className: 'form2' },
          h(Field, { id: 'f-form', label: 'Formato' }, select({ id: 'f-form', className: 'ctl', value: f.formato, onChange: (e) => set('formato', e.target.value) }, ['Individual', 'Dupla', 'Grupo'].map((x) => option({ key: x, value: x }, x)))),
          h(Field, { id: 'f-mod', label: 'Modalidade' }, select({ id: 'f-mod', className: 'ctl', value: f.modalidade, onChange: (e) => set('modalidade', e.target.value) }, ['Presencial', 'Online', 'Híbrido'].map((x) => option({ key: x, value: x }, x)))),
          h(Field, { id: 'f-local', label: 'Local ou link da aula', full: true, hint: 'Endereço, link do Meet/Zoom, etc.' }, input({ id: 'f-local', className: 'ctl', value: f.local, onChange: (e) => set('local', e.target.value) }))),
        div({ key: 's', className: 'field' }, span({ className: 'lbl' }, 'Horários fixos na semana'),
          div({ className: 'slots' }, f.aulas.map((x, k) => div({ key: k, className: 'slot' },
            select({ className: 'ctl', 'aria-label': 'Dia da semana', value: x.dia, onChange: (e) => setAula(k, 'dia', Number(e.target.value)) }, ORDEM.map((d) => option({ key: d, value: d }, DIAS[d]))),
            input({ className: 'ctl', type: 'time', 'aria-label': 'Horário', value: x.hora, onChange: (e) => setAula(k, 'hora', e.target.value) }),
            select({ className: 'ctl', 'aria-label': 'Duração', value: x.dur, onChange: (e) => setAula(k, 'dur', Number(e.target.value)) }, DURACOES.map((d) => option({ key: d, value: d }, d + ' min'))),
            button({ className: 'icon-btn', onClick: () => setF((o) => Object.assign({}, o, { aulas: o.aulas.filter((_, j) => j !== k) })), 'aria-label': 'Remover horário' }, Ic('close'))))),
          div(null, button({ className: 'btn small', onClick: () => setF((o) => Object.assign({}, o, { aulas: o.aulas.concat([{ dia: 1, hora: '14:00', dur: 60 }]) })) }, Ic('plus', 14), 'Adicionar horário')),
          span({ className: 'hint' }, 'Aluno sem horário fixo? Deixe a lista vazia e marque aulas avulsas na agenda.'))
      ];
    } else if (tab === 'cobranca') {
      body = [
        div({ key: 'f', className: 'form2' },
          h(Field, { id: 'f-cobr', label: 'Como você cobra' }, select({ id: 'f-cobr', className: 'ctl', value: f.cobranca, onChange: (e) => set('cobranca', e.target.value) }, option({ value: 'aula' }, 'Por aula'), option({ value: 'mensal' }, 'Mensalidade fixa'))),
          f.cobranca === 'aula'
            ? h(Field, { id: 'f-valor', label: 'Valor por aula (R$)' }, input({ id: 'f-valor', className: 'ctl', type: 'number', inputMode: 'decimal', min: '0', step: '0.01', value: f.valor, onChange: (e) => set('valor', e.target.value) }))
            : h(Field, { id: 'f-mens', label: 'Mensalidade (R$)' }, input({ id: 'f-mens', className: 'ctl', type: 'number', inputMode: 'decimal', min: '0', step: '0.01', value: f.mensalidade, onChange: (e) => set('mensalidade', e.target.value) })),
          h(Field, { id: 'f-venc', label: 'Dia de vencimento' }, select({ id: 'f-venc', className: 'ctl', value: f.vencimento, onChange: (e) => set('vencimento', e.target.value) }, option({ value: '' }, 'Sem dia fixo'), Array.from({ length: 31 }, (_, k) => option({ key: k + 1, value: String(k + 1) }, 'Dia ' + (k + 1))))),
          h(Field, { id: 'f-forma', label: 'Forma de pagamento' }, select({ id: 'f-forma', className: 'ctl', value: f.forma, onChange: (e) => set('forma', e.target.value) }, FORMAS.map((x) => option({ key: x, value: x }, x)))),
          f.cobranca === 'aula' ? div({ className: 'field full' }, label({ className: 'check' }, input({ type: 'checkbox', checked: f.cobrarCanceladas, onChange: (e) => set('cobrarCanceladas', e.target.checked) }), 'Cobrar aulas canceladas'), span({ className: 'hint' }, 'Com esta opção, a aula cancelada continua na conta e a reposição dela não é cobrada de novo.')) : null,
          h(Field, { id: 'f-of', label: 'Observações sobre pagamento', full: true }, textarea({ id: 'f-of', className: 'ctl', value: f.obsFinanceira, onChange: (e) => set('obsFinanceira', e.target.value) })))
      ];
    } else if (tab === 'pedagogico') {
      body = [
        div({ key: 'f', className: 'form2' },
          h(Field, { id: 'f-nivel', label: 'Nível' }, select({ id: 'f-nivel', className: 'ctl', value: f.nivel, onChange: (e) => set('nivel', e.target.value) }, NIVEIS.map((n) => option({ key: n[0], value: n[0] }, n[0] + ' · ' + n[1])))),
          h(Field, { id: 'f-obj', label: 'Objetivo do aluno' }, input({ id: 'f-obj', className: 'ctl', value: f.objetivo, onChange: (e) => set('objetivo', e.target.value) })),
          div({ className: 'field full' }, span({ className: 'lbl' }, 'Foco das aulas'), div({ className: 'chips' }, FOCOS.map((x) => button({ key: x, className: 'chip', 'aria-pressed': f.foco.includes(x), onClick: () => toggleFoco(x) }, x)))),
          h(Field, { id: 'f-mat', label: 'Material em uso', full: true, hint: 'Livro, apostila, podcast, site… o que você usa com este aluno agora' }, textarea({ id: 'f-mat', className: 'ctl', value: f.material, onChange: (e) => set('material', e.target.value) })),
          h(Field, { id: 'f-uni', label: 'Unidade ou página atual' }, input({ id: 'f-uni', className: 'ctl', value: f.unidade, onChange: (e) => set('unidade', e.target.value) })),
          h(Field, { id: 'f-lic', label: 'Lição de casa atual' }, input({ id: 'f-lic', className: 'ctl', value: f.licao, onChange: (e) => set('licao', e.target.value) })),
          h(Field, { id: 'f-for', label: 'Pontos fortes' }, textarea({ id: 'f-for', className: 'ctl', value: f.fortes, onChange: (e) => set('fortes', e.target.value) })),
          h(Field, { id: 'f-dif', label: 'Dificuldades' }, textarea({ id: 'f-dif', className: 'ctl', value: f.dificuldades, onChange: (e) => set('dificuldades', e.target.value) })),
          h(Field, { id: 'f-int', label: 'Interesses e hobbies', full: true, hint: 'Ajuda a escolher temas de conversa' }, input({ id: 'f-int', className: 'ctl', value: f.interesses, onChange: (e) => set('interesses', e.target.value) })),
          h(Field, { id: 'f-notas', label: 'Anotações e progresso', full: true }, textarea({ id: 'f-notas', className: 'ctl', style: { minHeight: '120px' }, value: f.notas, onChange: (e) => set('notas', e.target.value) })))
      ];
    } else if (tab === 'diario') {
      const regs = (p.registros || []).filter((r) => a && r.alunoId === a.id && r.status !== 'dispensada').sort((x, y) => (y.data + y.hora).localeCompare(x.data + x.hora));
      const nt = a ? lastNote(a.id, p.registros || []) : null;
      body = [
        nt ? div({ key: 'nt', className: 'callout' }, div({ className: 'k' }, 'Para a próxima aula'), div(null, nt.proxima)) : null,
        div({ key: 'l', className: 'field' }, span({ className: 'sect' }, 'Aulas registradas (' + regs.length + ')'),
          regs.length === 0 ? span({ className: 'hint' }, 'Nenhuma aula registrada ainda. Depois que a aula termina, registre como foi na aba Diário do site ou ao abrir a aula na agenda.')
            : div({ className: 'plist' }, regs.map((r) => h(RegCard, { key: r.id, r, a: prev, hideName: true, onEdit: p.onEditRegistro }))))
      ];
    } else {
      body = [
        div({ key: 'e', className: 'field' }, span({ className: 'sect' }, 'Reposições, extras e cancelamentos'),
          evs.length === 0 ? span({ className: 'hint' }, 'Nada registrado ainda.') : div({ className: 'evlist' }, evs.map((e) => div({ key: e.id, className: 'ev' },
            span({ className: 'tnum' }, shortDate(e.data) + (e.hora ? ' · ' + e.hora : '') + ' — ' + (e.tipo === 'reposicao' ? 'Reposição' : e.tipo === 'extra' ? 'Aula extra' : e.tipo === 'experimental' ? 'Aula experimental' : 'Aula cancelada') + (e.nota ? ' (' + e.nota + ')' : '')),
            button({ className: 'btn small ghost', onClick: () => p.onRemoveEvento(e) }, 'Remover'))))),
        div({ key: 'p', className: 'field' }, span({ className: 'sect' }, 'Pagamentos registrados'),
          pags.length === 0 ? span({ className: 'hint' }, 'Nenhum pagamento marcado ainda.') : div({ className: 'evlist' }, pags.map((x) => div({ key: x.id, className: 'ev' },
            span({ className: 'tnum' }, cap(MESES[Number(String(x.mes).slice(5)) - 1] || '') + ' de ' + String(x.mes).slice(0, 4) + ' — ' + money.format(num(x.valor))), span({ className: 'tag ok' }, 'Pago' + (x.pagoEm ? ' em ' + shortDate(x.pagoEm) : ''))))))
      ];
    }

    return h(Overlay, { onClose: p.onClose, variant: 'drawer', label: a ? 'Ficha de ' + a.nome : 'Novo aluno' },
      div({ className: 'ph' }, h(Avatar, { a: prev, size: 46 }),
        div({ style: { flex: 1, minWidth: 0 } }, h2(null, a ? (f.nome || a.nome) : 'Novo aluno'), div({ className: 'note' }, a ? [f.nivel, f.modalidade, f.formato].filter(Boolean).join(' · ') : 'Preencha os dados em cada aba')),
        button({ className: 'icon-btn', onClick: p.onClose, 'aria-label': 'Fechar' }, Ic('close'))),
      div({ className: 'dtabs', role: 'tablist' }, T_.map((x) => button({ key: x[0], className: 'dtab', role: 'tab', 'aria-selected': tab === x[0], onClick: () => setTab(x[0]) }, x[1]))),
      div({ className: 'pb' }, body, erro ? div({ className: 'banner bad', role: 'alert' }, erro) : null),
      div({ className: 'pf' },
        a ? (confirmDel
          ? div({ className: 'right' }, span({ className: 'muted' }, 'Apagar este aluno e o histórico dele?'), button({ className: 'btn danger', onClick: () => p.onDelete(a) }, 'Sim, apagar'), button({ className: 'btn', onClick: () => setConfirmDel(false) }, 'Não'))
          : button({ className: 'btn danger ghost', onClick: () => setConfirmDel(true) }, 'Apagar aluno')) : span(null),
        div({ className: 'right' }, button({ className: 'btn', onClick: p.onClose }, 'Cancelar'), button({ className: 'btn primary', onClick: submit }, 'Salvar aluno'))));
  }

  /* ---------- Diário das aulas ---------- */
  function RegistroModal(p) {
    const b0 = p.base, a = b0.aluno, r = b0.existing || {};
    const [f, setF] = useState(() => ({
      status: r.status && r.status !== 'dispensada' ? r.status : 'dada', nota: r.nota || null, conteudo: r.conteudo || '', licao: r.licao || '', obs: r.obs || '',
      proxima: r.proxima || '', unidade: r.unidade !== undefined ? r.unidade : (a.unidade || ''), resultado: r.resultado || ''
    }));
    const [confirmDel, setConfirmDel] = useState(false);
    const set = (k, v) => setF((o) => Object.assign({}, o, { [k]: v }));
    const prev = b0.exp ? null : lastNote(a.id, p.registros.filter((x) => x.id !== b0.id));
    const dada = f.status === 'dada';
    const d = parse(b0.data);
    const submit = () => {
      const reg = {
        alunoId: b0.exp ? '' : a.id, nome: b0.exp ? a.nome : '', data: b0.data, hora: b0.hora, dur: b0.dur, kind: b0.kind, status: f.status,
        nota: dada ? f.nota : null, conteudo: f.conteudo.trim(), licao: f.licao.trim(), obs: f.obs.trim(), proxima: f.proxima.trim(),
        unidade: f.unidade.trim(), resultado: b0.exp ? f.resultado : '', atualizadoEm: new Date().toISOString()
      };
      let patch = null;
      if (!b0.exp && dada && ((reg.unidade && reg.unidade !== (a.unidade || '')) || (reg.licao && reg.licao !== (a.licao || '')))) {
        const obj = Object.assign({}, a); delete obj.id;
        if (reg.unidade) obj.unidade = reg.unidade;
        if (reg.licao) obj.licao = reg.licao;
        patch = { id: a.id, obj };
      }
      p.onSave(b0.id, reg, patch);
    };
    return h(Overlay, { onClose: p.onClose, label: 'Registrar aula de ' + a.nome },
      div({ className: 'ph' }, h(Avatar, { a, size: 44 }),
        div({ style: { flex: 1, minWidth: 0 } }, h2(null, a.nome), div({ className: 'note tnum' }, cap(longDate(d)) + ', ' + b0.hora + ' às ' + hm(mins(b0.hora) + b0.dur))),
        button({ className: 'icon-btn', onClick: p.onClose, 'aria-label': 'Fechar' }, Ic('close'))),
      div({ className: 'pb' },
        prev ? div({ className: 'callout' }, div({ className: 'k' }, 'Você anotou para esta aula (' + shortDate(prev.data) + ')'), div(null, prev.proxima)) : null,
        div({ className: 'field' }, span({ className: 'lbl' }, 'O que aconteceu'), div({ className: 'chips' }, STATUS.map((x) => button({ key: x[0], className: 'chip', 'aria-pressed': f.status === x[0], onClick: () => set('status', x[0]) }, x[1])))),
        dada ? div({ className: 'field' }, span({ className: 'lbl' }, 'Como foi a aula?'), div({ className: 'chips' }, NOTAS.map((x) => button({ key: x[0], className: 'chip', 'aria-pressed': f.nota === x[0], onClick: () => set('nota', f.nota === x[0] ? null : x[0]) }, x[1])))) : null,
        dada ? h(Field, { id: 'g-cont', label: 'O que vocês viram' }, textarea({ id: 'g-cont', className: 'ctl', value: f.conteudo, placeholder: 'Ex.: Present Perfect, vocabulário de viagem, conversação sobre o trabalho', onChange: (e) => set('conteudo', e.target.value) })) : null,
        dada ? div({ className: 'form2' },
          h(Field, { id: 'g-lic', label: 'Lição de casa passada' }, input({ id: 'g-lic', className: 'ctl', value: f.licao, onChange: (e) => set('licao', e.target.value) })),
          b0.exp ? null : h(Field, { id: 'g-uni', label: 'Unidade ou página agora', hint: 'Atualiza a ficha do aluno' }, input({ id: 'g-uni', className: 'ctl', value: f.unidade, onChange: (e) => set('unidade', e.target.value) }))) : null,
        h(Field, { id: 'g-obs', label: dada ? 'Como o aluno foi' : 'Observação', hint: dada ? 'Facilidades, dificuldades, comportamento, erros que se repetem' : '' }, textarea({ id: 'g-obs', className: 'ctl', value: f.obs, onChange: (e) => set('obs', e.target.value) })),
        h(Field, { id: 'g-prox', label: 'Para a próxima aula', hint: 'Aparece como lembrete na agenda, na ficha e na hora de registrar a aula seguinte' }, textarea({ id: 'g-prox', className: 'ctl', value: f.proxima, placeholder: 'Ex.: Corrigir a lição, revisar o th, levar o texto sobre viagens', onChange: (e) => set('proxima', e.target.value) })),
        b0.exp ? div({ className: 'field' }, span({ className: 'lbl' }, 'Resultado da aula experimental'), div({ className: 'chips' }, RESULT_EXP.map((x) => button({ key: x[0], className: 'chip', 'aria-pressed': f.resultado === x[0], onClick: () => set('resultado', f.resultado === x[0] ? '' : x[0]) }, x[1])))) : null),
      div({ className: 'pf' },
        b0.existing && b0.existing.status !== 'dispensada' ? (confirmDel
          ? div({ className: 'right' }, span({ className: 'muted' }, 'Apagar este registro?'), button({ className: 'btn danger', onClick: () => p.onDelete(b0.id) }, 'Sim, apagar'), button({ className: 'btn', onClick: () => setConfirmDel(false) }, 'Não'))
          : button({ className: 'btn danger ghost', onClick: () => setConfirmDel(true) }, 'Apagar registro')) : span(null),
        div({ className: 'right' }, button({ className: 'btn', onClick: p.onClose }, 'Cancelar'), button({ className: 'btn primary', onClick: submit }, 'Salvar registro'))));
  }

  function RegCard(p) {
    const r = p.r, a = p.a, d = parse(r.data);
    const st = r.status === 'faltou' ? ['warn', 'Aluno faltou'] : r.status === 'cancelada' ? ['bad', 'Não aconteceu'] : ['ok', 'Aula dada'];
    const nt = NOTAS.find((x) => x[0] === r.nota);
    const rs = RESULT_EXP.find((x) => x[0] === r.resultado);
    return button({ className: 'reg', style: { '--c': colorVar(a) }, onClick: () => p.onEdit(r) },
      div({ className: 'srow' }, div({ className: 'who' }, p.hideName ? null : h(Avatar, { a, size: 34 }), div({ style: { minWidth: 0 } }, p.hideName ? null : b(null, a.nome), div({ className: 'note tnum' }, shortDate(r.data) + ' · ' + r.hora))),
        div({ className: 'chips' }, span({ className: 'tag ' + st[0] }, st[1]), nt ? span({ className: 'tag' }, nt[1]) : null, rs ? span({ className: 'tag exp' }, rs[1]) : null)),
      r.conteudo ? div({ className: 'rl' }, b(null, 'Vimos: '), r.conteudo) : null,
      r.licao ? div({ className: 'rl' }, b(null, 'Lição de casa: '), r.licao) : null,
      r.obs ? div({ className: 'rl' }, b(null, 'Observações: '), r.obs) : null,
      r.proxima ? div({ className: 'rl nx' }, b(null, 'Próxima aula: '), r.proxima) : null);
  }

  function DiarioView(p) {
    const { alunos, eventos, registros, now } = p;
    const [filtro, setFiltro] = useState('');
    const [mais, setMais] = useState(false);
    const [confirmAll, setConfirmAll] = useState(false);
    const regMap = useMemo(() => { const m = {}; registros.forEach((r) => { m[r.id] = r; }); return m; }, [registros]);
    const pend = pendingLessons(alunos, eventos, regMap, now, 14);
    const ativos = alunos.filter((a) => a.ativo !== false);
    const lembretes = ativos.map((a) => ({ a, n: lastNote(a.id, registros), nx: nextLessonOf(a, eventos, now) })).filter((x) => x.n)
      .sort((x, y) => (x.nx ? x.nx.d.getTime() + mins(x.nx.l.hora) * 60000 : Infinity) - (y.nx ? y.nx.d.getTime() + mins(y.nx.l.hora) * 60000 : Infinity));
    const feed = registros.filter((r) => r.status !== 'dispensada' && (!filtro || r.alunoId === filtro)).sort((x, y) => (y.data + y.hora).localeCompare(x.data + x.hora));
    const shown = mais ? feed : feed.slice(0, 12);
    const alunoOf = (r) => alunos.find((a) => a.id === r.alunoId) || { id: 'x_' + r.id, nome: r.nome || 'Aula experimental', cor: 7 };
    const visiveis = pend.slice(0, mais ? 50 : 8);
    return div({ style: { display: 'flex', flexDirection: 'column', gap: '18px' } },
      div({ className: 'panel-card' },
        div({ className: 'hd' }, div({ style: { display: 'flex', alignItems: 'center', gap: '10px' } }, h3(null, 'Para registrar'), pend.length ? span({ className: 'tag bad' }, pend.length) : null),
          pend.length > 3 ? (confirmAll
            ? div({ style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' } }, span({ className: 'note' }, 'Dispensar as ' + pend.length + ' aulas?'), button({ className: 'btn small danger', onClick: () => { p.onPularTodas(pend); setConfirmAll(false); } }, 'Sim'), button({ className: 'btn small', onClick: () => setConfirmAll(false) }, 'Não'))
            : button({ className: 'btn small ghost', onClick: () => setConfirmAll(true) }, 'Dispensar todas')) : null),
        pend.length === 0
          ? div({ className: 'note' }, alunos.length ? 'Tudo em dia. Quando uma aula terminar, ela aparece aqui para você anotar como foi.' : 'Cadastre alunos e marque aulas para começar o diário.')
          : [para({ key: 'n', className: 'note', style: { margin: 0 } }, 'Aulas dos últimos 14 dias que já terminaram e ainda não têm registro.'),
            div({ key: 'l', className: 'plist' }, visiveis.map((it) => div({ key: it.id, className: 'pend', style: { '--c': colorVar(it.l.aluno) } },
              div({ className: 'who' }, h(Avatar, { a: it.l.aluno, size: 40 }), div({ style: { minWidth: 0 } }, b(null, it.l.aluno.nome), div({ className: 'note tnum' }, shortDate(fmt(it.d)) + ' · ' + it.l.hora + ' às ' + hm(mins(it.l.hora) + it.l.dur)),
                it.l.kind !== 'regular' ? span({ className: 'tag ' + (kindTag(it.l) || ['mute'])[0] }, (kindTag(it.l) || ['', ''])[1]) : null)),
              div({ className: 'right', style: { display: 'flex', gap: '8px' } }, button({ className: 'btn primary small', onClick: () => p.onRegistrar(it) }, 'Registrar'), button({ className: 'btn small ghost', onClick: () => p.onPular(it) }, 'Pular'))))),
            pend.length > 8 && !mais ? button({ key: 'm', className: 'btn small', onClick: () => setMais(true) }, 'Ver todas (' + pend.length + ')') : null]),
      lembretes.length ? div({ className: 'panel-card' },
        h3(null, 'Lembretes para a próxima aula'),
        div({ className: 'plist' }, lembretes.map((x) => button({ key: x.a.id, className: 'reg nx', style: { '--c': colorVar(x.a) }, onClick: () => p.onOpen(x.a.id) },
          div({ className: 'srow' }, div({ className: 'who' }, h(Avatar, { a: x.a, size: 34 }), b(null, x.a.nome)), span({ className: 'note' }, x.nx ? 'Próxima: ' + relDay(x.nx.k, x.nx.d) + ' às ' + x.nx.l.hora : 'Sem aula marcada')),
          div({ className: 'rl' }, x.n.proxima))))) : null,
      div({ className: 'panel-card' },
        div({ className: 'hd' }, h3(null, 'Últimos registros'),
          select({ className: 'ctl', style: { width: 'auto', maxWidth: '100%' }, 'aria-label': 'Filtrar por aluno', value: filtro, onChange: (e) => { setFiltro(e.target.value); setMais(false); } }, option({ value: '' }, 'Todos os alunos'), alunos.slice().sort(byName).map((a) => option({ key: a.id, value: a.id }, a.nome)))),
        feed.length === 0 ? div({ className: 'note' }, 'Nenhuma aula registrada ainda.') : div({ className: 'plist' }, shown.map((r) => h(RegCard, { key: r.id, r, a: alunoOf(r), onEdit: p.onEdit }))),
        feed.length > 12 && !mais ? button({ className: 'btn small', onClick: () => setMais(true) }, 'Ver mais (' + (feed.length - 12) + ')') : null));
  }

  /* ---------- Backup e transferência de dados ---------- */
  const BK_COLS = ['alunos', 'eventos', 'pagamentos', 'registros', 'tarefas'];
  function lerBackup(texto) {
    let j; try { j = JSON.parse(texto); } catch (e) { return { erro: 'Não consegui ler esse conteúdo. Cole o arquivo de backup inteiro, sem cortar nada.' }; }
    if (!j || typeof j !== 'object') return { erro: 'Esse conteúdo não parece um backup deste site.' };
    const obj = {};
    BK_COLS.forEach((c) => { obj[c] = Array.isArray(j[c]) ? j[c].filter((r) => r && typeof r === 'object' && !Array.isArray(r)) : []; });
    if (!obj.alunos.length && !obj.eventos.length && !obj.pagamentos.length && !obj.registros.length) return { erro: 'Não encontrei alunos nem aulas nesse conteúdo.' };
    return { obj };
  }

  function BackupModal(p) {
    const [texto, setTexto] = useState('');
    const [busy, setBusy] = useState(false);
    const r = useMemo(() => texto.trim() ? lerBackup(texto) : null, [texto]);
    const json = () => JSON.stringify({ versao: 1, exportadoEm: new Date().toISOString(), alunos: p.data.alunos, eventos: p.data.eventos, pagamentos: p.data.pagamentos, registros: p.data.registros, tarefas: p.data.tarefas }, null, 2);
    const baixar = async () => {
      const name = 'agenda-alunos-backup-' + fmt(new Date()) + '.json', conteudo = json();
      try {
        const url = URL.createObjectURL(new Blob([conteudo], { type: 'application/json' }));
        const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 3000); p.notify('Backup baixado');
      } catch (e) { p.notify('Não consegui baixar. Use o botão Copiar dados.'); }
    };
    const copiar = () => {
      const conteudo = json();
      try { navigator.clipboard.writeText(conteudo).then(() => p.notify('Dados copiados'), () => { setTexto(conteudo); p.notify('Selecione o texto da caixa e copie'); }); }
      catch (e) { setTexto(conteudo); p.notify('Selecione o texto da caixa e copie'); }
    };
    const arquivo = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader(); rd.onload = () => setTexto(String(rd.result || '')); rd.onerror = () => p.notify('Não consegui ler o arquivo'); rd.readAsText(f);
      e.target.value = '';
    };
    const importar = async () => { if (!r || !r.obj) return; setBusy(true); await p.onImport(r.obj); setBusy(false); p.onClose(); };
    const n = (a) => (a || []).length;
    return h(Overlay, { onClose: p.onClose, label: 'Backup dos dados' },
      div({ className: 'ph' }, h2(null, 'Backup e transferência'), button({ className: 'icon-btn', onClick: p.onClose, 'aria-label': 'Fechar' }, Ic('close'))),
      div({ className: 'pb' },
        div({ className: 'field' }, span({ className: 'sect' }, 'Levar os dados para outro lugar'),
          div({ className: 'note' }, 'Hoje: ' + n(p.data.alunos) + ' alunos, ' + n(p.data.eventos) + ' aulas avulsas e cancelamentos, ' + n(p.data.pagamentos) + ' pagamentos e ' + n(p.data.registros) + ' registros do diário.'),
          div({ style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } }, button({ className: 'btn primary', onClick: baixar }, 'Baixar backup'), button({ className: 'btn', onClick: copiar }, 'Copiar dados'))),
        div({ className: 'field' }, span({ className: 'sect' }, 'Trazer dados de outro lugar'),
          div({ className: 'note' }, 'Escolha o arquivo de backup ou cole o conteúdo abaixo. Os dados são somados aos que já existem aqui. Se um aluno ou aula já existir, ele é atualizado.'),
          h(Field, { id: 'bk-file', label: 'Arquivo de backup' }, input({ id: 'bk-file', className: 'ctl', type: 'file', accept: '.json,application/json,text/plain', onChange: arquivo })),
          h(Field, { id: 'bk-txt', label: 'Ou cole o conteúdo aqui' }, textarea({ id: 'bk-txt', className: 'ctl', style: { minHeight: '110px', fontFamily: 'monospace', fontSize: '12px' }, value: texto, onChange: (e) => setTexto(e.target.value) })),
          r && r.erro ? div({ className: 'banner bad', role: 'alert' }, r.erro) : null,
          r && r.obj ? div({ className: 'callout' }, div({ className: 'k' }, 'Pronto para importar'), div(null, n(r.obj.alunos) + ' alunos, ' + n(r.obj.eventos) + ' aulas avulsas e cancelamentos, ' + n(r.obj.pagamentos) + ' pagamentos e ' + n(r.obj.registros) + ' registros do diário.')) : null),
        div({ className: 'note' }, 'Tem dados no site antigo? Abra o site antigo, entre em Backup e transferência, toque em Baixar backup e importe o arquivo aqui.')),
      div({ className: 'pf' }, span(null), div({ className: 'right' }, button({ className: 'btn', onClick: p.onClose }, 'Fechar'), button({ className: 'btn accent', onClick: importar, disabled: !(r && r.obj) || busy }, busy ? 'Importando…' : 'Importar dados'))));
  }

  /* ---------- App ---------- */
  const tabFromHash = () => { const t = (location.hash || '').replace('#', ''); return TABS.some((x) => x[0] === t) ? t : 'semana'; };

  function ThemeToggle() {
    const eff = () => { const at = document.documentElement.getAttribute('data-theme'); if (at === 'dark') return true; if (at === 'light') return false; try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { return false; } };
    const [dark, setDark] = useState(eff);
    useEffect(() => { try { const t = localStorage.getItem('agenda-tema'); if (t === 'dark' || t === 'light') { document.documentElement.setAttribute('data-theme', t); setDark(t === 'dark'); } } catch (e) {} }, []);
    const toggle = () => { const n = dark ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); setDark(n === 'dark'); try { localStorage.setItem('agenda-tema', n); } catch (e) {} };
    return button({ className: 'theme', onClick: toggle, 'aria-label': dark ? 'Usar tema claro' : 'Usar tema escuro', title: dark ? 'Tema claro' : 'Tema escuro' }, Ic(dark ? 'sun' : 'moon', 20));
  }

  function App(props) {
    const user = props.user;
    const store = useStore(user), data = store.data, now = useNow();
    const [tab, setTab] = useState(tabFromHash);
    const [editing, setEditing] = useState(null);
    const [aula, setAula] = useState(null);
    const [prefill, setPrefill] = useState(null);
    const [regModal, setRegModal] = useState(null);
    const [conta, setConta] = useState(false);
    const [backup, setBackup] = useState(false);
    const importData = (obj) => act(() => {
      const o = {};
      BK_COLS.forEach((c) => { o[c] = (obj[c] || []).map((r) => Object.assign({}, r, { id: typeof r.id === 'string' && r.id ? r.id : uid() })); });
      return store.importBulk(o);
    }, 'Dados importados');
    const regMap = useMemo(() => { const m = {}; data.registros.forEach((r) => { m[r.id] = r; }); return m; }, [data.registros]);
    const pend = useMemo(() => pendingLessons(data.alunos, data.eventos, regMap, now, 14), [data.alunos, data.eventos, regMap, now]);
    const [sheet, setSheet] = useState(null);
    const [toast, setToast] = useState('');
    const tRef = useRef(null);
    useEffect(() => { const f = () => setTab(tabFromHash()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
    const goTab = (t) => { setTab(t); try { location.hash = t; } catch (e) {} };
    const notify = (m) => { setToast(m); clearTimeout(tRef.current); tRef.current = setTimeout(() => setToast(''), 2800); };
    const act = (fn, ok) => Promise.resolve().then(fn).then(() => { if (ok) notify(ok); }).catch(() => notify('Não foi possível salvar. Tente de novo.'));

    const saveAluno = (id, obj) => { act(() => store.save('alunos', id, obj), 'Aluno salvo'); setEditing(null); setPrefill(null); };
    const deleteAluno = (a) => {
      act(() => {
        const ps = [store.remove('alunos', a.id)];
        data.eventos.filter((e) => e.alunoId === a.id).forEach((e) => ps.push(store.remove('eventos', e.id)));
        data.pagamentos.filter((x) => x.alunoId === a.id).forEach((x) => ps.push(store.remove('pagamentos', x.id)));
        data.registros.filter((x) => x.alunoId === a.id).forEach((x) => ps.push(store.remove('registros', x.id)));
        return Promise.all(ps);
      }, 'Aluno apagado');
      setEditing(null);
    };
    const saveAula = (obj, opts) => {
      act(() => {
        const ps = [store.save('eventos', opts.id || uid(), obj)];
        if (opts.cancelOrig) { const c = opts.cancelOrig; ps.push(store.save('eventos', cancelId(obj.alunoId, c.ds, c.hora), { alunoId: obj.alunoId, tipo: 'cancelada', data: c.ds, hora: c.hora, nota: '' })); }
        return Promise.all(ps);
      }, opts.id ? 'Aula atualizada' : obj.tipo === 'extra' ? 'Aula extra marcada' : obj.tipo === 'experimental' ? 'Aula experimental marcada' : 'Reposição marcada');
      setAula(null);
    };
    const openRegistro = (it) => { const a = it.l.aluno; setSheet(null); setRegModal({ id: it.id, aluno: a, exp: !!a.experimental, kind: it.l.kind, data: fmt(it.d), hora: it.l.hora, dur: it.l.dur, existing: regMap[it.id] || null }); };
    const editRegistro = (r) => {
      const a = data.alunos.find((x) => x.id === r.alunoId) || { id: 'x_' + r.id, nome: r.nome || 'Aula experimental', cor: 7, experimental: true };
      setRegModal({ id: r.id, aluno: a, exp: !!a.experimental, kind: r.kind || 'regular', data: r.data, hora: r.hora, dur: Number(r.dur) || 60, existing: r });
    };
    const saveRegistro = (id, reg, patch) => {
      act(() => Promise.all([store.save('registros', id, reg)].concat(patch ? [store.save('alunos', patch.id, patch.obj)] : [])), 'Registro salvo');
      setRegModal(null);
    };
    const deleteRegistro = (id) => { act(() => store.remove('registros', id), 'Registro apagado'); setRegModal(null); };
    const pularRegistro = (it) => act(() => store.save('registros', it.id, { alunoId: it.l.aluno.experimental ? '' : it.l.aluno.id, nome: it.l.aluno.experimental ? it.l.aluno.nome : '', data: fmt(it.d), hora: it.l.hora, dur: it.l.dur, kind: it.l.kind, status: 'dispensada' }), 'Aula dispensada do diário');
    const pularTodas = (lista) => act(() => Promise.all(lista.map((it) => store.save('registros', it.id, { alunoId: it.l.aluno.experimental ? '' : it.l.aluno.id, nome: it.l.aluno.experimental ? it.l.aluno.nome : '', data: fmt(it.d), hora: it.l.hora, dur: it.l.dur, kind: it.l.kind, status: 'dispensada' }))), 'Aulas dispensadas do diário');
    const removeEvento = (e) => { act(() => store.remove('eventos', e.id), 'Removido'); setSheet(null); };
    const cancelLesson = (l, d) => { const ds = fmt(d); act(() => store.save('eventos', cancelId(l.aluno.id, ds, l.hora), { alunoId: l.aluno.id, tipo: 'cancelada', data: ds, hora: l.hora, nota: '' }), 'Aula cancelada'); setSheet(null); };
    const togglePago = (r) => {
      if (r.pago) act(() => store.remove('pagamentos', r.pid), 'Pagamento desmarcado');
      else act(() => store.save('pagamentos', r.pid, { alunoId: r.a.id, mes: r.st.ym, valor: r.st.total, pagoEm: fmt(new Date()) }), 'Pagamento de ' + r.a.nome + ' registrado');
    };
    const remarcar = (l, d) => { const ds = fmt(d); setSheet(null); setAula({ pre: { alunoId: l.aluno.id, tipo: 'reposicao', data: ds, hora: l.hora, dur: l.dur, nota: 'Repõe a aula de ' + shortDate(ds), cancelOrig: l.cancelada ? null : { ds, hora: l.hora } } }); };
    const onMove = (l, from, to, hora) => {
      const ds = fmt(to), fs = fmt(from);
      if (ds === fs && hora === l.hora) return;
      setAula({ pre: { alunoId: l.aluno.id, tipo: 'reposicao', data: ds, hora, dur: l.dur, nota: 'Remarcada de ' + shortDate(fs) + ', ' + l.hora, cancelOrig: { ds: fs, hora: l.hora } } });
    };
    const onSlot = (d, hora) => setAula({ pre: { data: d ? fmt(d) : fmt(new Date()), hora: hora || '14:00', tipo: 'extra' } });

    const loadExamples = () => {
      const ws = weekStart(new Date());
      const dayOf = (k) => fmt(new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + k));
      act(() => Promise.all([
        store.save('alunos', 'ex_marina', { nome: 'Marina Souza', cor: 0, nivel: 'B1', telefone: '(84) 90000-0001', email: 'marina@exemplo.com', ocupacao: 'Analista de marketing', cobranca: 'aula', valor: 90, mensalidade: 0, vencimento: 5, forma: 'Pix', cobrarCanceladas: false, formato: 'Individual', modalidade: 'Online', local: 'https://meet.google.com/exemplo', foco: ['Entrevista de emprego', 'Conversação'], aulas: [{ dia: 1, hora: '18:00', dur: 60 }, { dia: 3, hora: '18:00', dur: 60 }], material: 'English File Intermediate. Podcast 6 Minute English para listening.', unidade: 'Unidade 5, Present Perfect', licao: 'Exercícios 3 e 4 da página 52', objetivo: 'Entrevista de emprego em inglês', fortes: 'Boa fluência em conversas curtas', dificuldades: 'Pronúncia do th', interesses: 'Séries, corrida, viagens', notas: 'Revisar pronúncia no começo da aula.', ativo: true, exemplo: true }),
        store.save('alunos', 'ex_carlos', { nome: 'Carlos Lima', cor: 1, nivel: 'A2', telefone: '', email: '', cobranca: 'aula', valor: 75, mensalidade: 0, vencimento: 10, forma: 'Dinheiro', cobrarCanceladas: true, formato: 'Individual', modalidade: 'Presencial', local: 'Rua das Flores, 120', foco: ['Viagem', 'Vocabulário'], aulas: [{ dia: 2, hora: '19:30', dur: 60 }], material: 'Cambridge Empower A2. Vocabulário no Anki.', unidade: 'Unit 3', licao: '', objetivo: 'Viagem a Lisboa', interesses: 'Futebol, culinária', notas: '', ativo: true, exemplo: true }),
        store.save('alunos', 'ex_beatriz', { nome: 'Beatriz Alves', cor: 2, nivel: 'C1', telefone: '', email: '', cobranca: 'mensal', valor: 0, mensalidade: 640, vencimento: 1, forma: 'Transferência', formato: 'Individual', modalidade: 'Online', local: 'https://zoom.us/j/exemplo', foco: ['IELTS', 'Escrita'], aulas: [{ dia: 4, hora: '09:00', dur: 90 }, { dia: 5, hora: '09:00', dur: 90 }], material: 'Advanced Grammar in Use e artigos do The Economist.', unidade: '', licao: 'Redação sobre urbanização', objetivo: 'IELTS, meta banda 7.5', notas: 'Simulado de writing toda sexta.', ativo: true, exemplo: true }),
        store.save('alunos', 'ex_pedro', { nome: 'Pedro Nunes', cor: 4, nivel: 'B2', telefone: '', email: '', cobranca: 'aula', valor: 100, mensalidade: 0, vencimento: 15, forma: 'Pix', formato: 'Individual', modalidade: 'Online', local: '', foco: ['Business English'], aulas: [{ dia: 1, hora: '18:30', dur: 60 }, { dia: 4, hora: '12:00', dur: 45 }], material: 'Market Leader Upper-Intermediate.', unidade: 'Unit 7, Negotiations', objetivo: 'Reuniões com clientes no exterior', notas: '', ativo: true, exemplo: true }),
        store.save('eventos', 'ex_ev1', { alunoId: 'ex_marina', tipo: 'cancelada', data: dayOf(2), hora: '18:00', nota: '' }),
        store.save('eventos', 'ex_ev2', { alunoId: 'ex_marina', tipo: 'reposicao', data: dayOf(5), hora: '10:00', dur: 60, nota: 'Repõe a aula de quarta' }),
        store.save('eventos', 'ex_ev3', { alunoId: 'ex_carlos', tipo: 'extra', data: dayOf(3), hora: '20:00', dur: 45, nota: 'Revisão antes da viagem' })
      ]), 'Exemplos carregados');
    };
    const clearExamples = () => act(() => {
      const ids = data.alunos.filter((a) => a.exemplo).map((a) => a.id), ps = [];
      ids.forEach((id) => ps.push(store.remove('alunos', id)));
      data.eventos.filter((e) => ids.includes(e.alunoId)).forEach((e) => ps.push(store.remove('eventos', e.id)));
      data.pagamentos.filter((x) => ids.includes(x.alunoId)).forEach((x) => ps.push(store.remove('pagamentos', x.id)));
      return Promise.all(ps);
    }, 'Exemplos apagados');

    const temExemplos = data.alunos.some((a) => a.exemplo);
    const editAluno = editing && editing !== 'new' ? data.alunos.find((a) => a.id === editing) : null;
    const tabIdx = Math.max(0, TABS.findIndex((x) => x[0] === tab));

    let body;
    if (!store.loaded) {
      body = div({ className: 'empty' }, h2(null, 'Carregando seus alunos…'), para(null, store.slow ? 'Está demorando mais que o normal para acessar seus dados salvos. Confira sua conexão.' : 'Buscando a agenda e as contas do mês.'));
    } else if (data.alunos.length === 0) {
      body = div({ className: 'empty' }, h2(null, 'Comece cadastrando seu primeiro aluno'),
        para(null, 'Cada aluno tem horários fixos, valor da aula, material em uso e anotações. A agenda da semana e as contas do mês saem daí.'),
        div({ style: { display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' } }, button({ className: 'btn primary', onClick: () => setEditing('new') }, 'Cadastrar aluno'), button({ className: 'btn', onClick: loadExamples }, 'Ver com exemplos')));
    } else if (tab === 'diario') {
      body = h(DiarioView, { key: 'diario', alunos: data.alunos, eventos: data.eventos, registros: data.registros, now, onRegistrar: openRegistro, onPular: pularRegistro, onPularTodas: pularTodas, onEdit: editRegistro, onOpen: setEditing });
    } else if (tab === 'alunos') {
      body = h(AlunosView, { key: 'alunos', alunos: data.alunos, eventos: data.eventos, registros: data.registros, now, onOpen: setEditing, onNew: () => setEditing('new') });
    } else if (tab === 'recebimentos') {
      body = h(RecebimentosView, { key: 'rec', alunos: data.alunos, eventos: data.eventos, pagamentos: data.pagamentos, now, onOpen: setEditing, onTogglePago: togglePago });
    } else {
      body = div({ key: 'sem', className: 'agenda-wrap' }, h(SemanaView, { alunos: data.alunos, eventos: data.eventos, regs: regMap, registros: data.registros, now, onOpen: (l, d) => setSheet({ l, d }), onSlot, onMove }),
        h(Tasks, { tarefas: data.tarefas, now,
          onSave: (id, t) => act(() => store.save('tarefas', id, t), 'Tarefa adicionada'),
          onRemove: (t) => act(() => store.remove('tarefas', t.id), 'Tarefa apagada'),
          onToggle: (t) => act(() => {
            const o = Object.assign({}, t, { feita: !t.feita }); delete o.id;
            const ps = [store.save('tarefas', t.id, o)];
            if (o.feita && t.repete) {
              const base = t.base || t.id, prox = nextDate(t.data, t.repete), nid = base + '_' + prox;
              if (!(data.tarefas || []).some((x) => x.id === nid)) ps.push(store.save('tarefas', nid, Object.assign({}, o, { base, data: prox, feita: false })));
            }
            return Promise.all(ps);
          }, t.feita ? 'Tarefa reaberta' : 'Tarefa concluída') }));
    }

    return div({ className: 'app t-' + tab },
      header({ className: 'bar' },
        div({ className: 'brand' }, h('img', { className: 'brand-logo on-light', src: '/logo.png', width: 341, height: 155, alt: 'Idioma Independente' }), h('img', { className: 'brand-logo on-dark', src: '/logo-dark.png', width: 341, height: 155, alt: 'Idioma Independente' })),
        div({ className: 'tabs', role: 'tablist', style: { '--i': tabIdx, '--n': TABS.length } }, div({ className: 'tab-ind' }), TABS.map((t) => button({ key: t[0], className: 'tab', role: 'tab', 'aria-selected': tab === t[0], onClick: () => goTab(t[0]) }, Ic({ semana: 'calendar', diario: 'book', alunos: 'users', recebimentos: 'wallet' }[t[0]], 17), span(null, t[1])))),
        div({ className: 'topbtns' }, button({ className: 'theme calbtn', onClick: () => setConta(true), 'aria-label': 'Minha conta', title: user.email }, span({ className: 'ac-i', 'aria-hidden': 'true' }, initials(user.name)), span({ className: 'ac-n' }, user.name.split(' ')[0])), h(ThemeToggle))),
      store.loaded ? h(ClassroomReminders, { due: classroomDue(data.alunos, data.eventos, now), onDone: (x) => { const o = Object.assign({}, x.a, { classroomOk: (x.a.classroomOk || []).concat([x.id]).slice(-60) }); delete o.id; act(() => store.save('alunos', x.a.id, o), 'Marcado como cadastrado'); } }) : null,
      store.loaded ? h(Hero, { alunos: data.alunos, eventos: data.eventos, pagamentos: data.pagamentos, now, goTab }) : null,
      store.status === 'error' ? div({ className: 'banner bad', role: 'alert' }, span(null, 'Não consegui falar com o servidor. Suas últimas alterações podem não ter sido salvas.'), button({ className: 'btn small', onClick: store.reload }, 'Tentar de novo')) : null,
      store.legacy ? div({ className: 'banner' }, span(null, 'Encontrei ' + store.legacy.alunos.length + (store.legacy.alunos.length === 1 ? ' aluno salvo' : ' alunos salvos') + ' neste navegador. Quer trazer para a sua conta?'),
        div({ style: { display: 'flex', gap: '8px' } }, button({ className: 'btn small primary', onClick: () => act(() => store.importLegacy(), 'Alunos importados') }, 'Importar agora'), button({ className: 'btn small', onClick: store.dismissLegacy }, 'Agora não'))) : null,
      store.loaded && tab !== 'diario' && pend.length ? div({ className: 'banner pend-b' }, span(null, pend.length === 1 ? 'Você tem 1 aula para registrar.' : 'Você tem ' + pend.length + ' aulas para registrar.'), button({ className: 'btn small accent', onClick: () => goTab('diario') }, 'Registrar agora')) : null,
      temExemplos ? div({ className: 'banner' }, span(null, 'Você está vendo dados de exemplo.'), button({ className: 'btn small', onClick: clearExamples }, 'Apagar exemplos')) : null,
      div({ className: 'view', key: tab + (store.loaded ? 'l' : 'x') }, body),
      div({ className: 'foot', style: { display: 'flex', gap: '8px 14px', flexWrap: 'wrap', alignItems: 'center' } },
        span(null, store.status === 'cloud' ? 'Seus dados ficam salvos na sua conta e aparecem em qualquer aparelho em que você entrar.' : store.status === 'local' ? 'Seus dados ficam salvos só neste navegador. Se você limpar os dados do site, eles somem.' : ''),
        store.loaded ? button({ className: 'btn small ghost', onClick: () => setBackup(true) }, 'Backup e transferência de dados') : null),
      editing ? h(AlunoDrawer, { key: editing, prefill: editing === 'new' ? prefill : null, registros: data.registros, onEditRegistro: editRegistro, aluno: editAluno, eventos: data.eventos, pagamentos: data.pagamentos, onSave: saveAluno, onDelete: deleteAluno, onRemoveEvento: (e) => act(() => store.remove('eventos', e.id), 'Removido'), onClose: () => { setEditing(null); setPrefill(null); } }) : null,
      sheet ? h(LessonSheet, { l: sheet.l, d: sheet.d, notify, regMap, registros: data.registros, now, onRegistrar: (l, d) => openRegistro({ l, d, id: regId(l, d) }), onClose: () => setSheet(null), onFicha: (id) => { setSheet(null); setEditing(id); }, onConvert: (a) => { setSheet(null); setPrefill({ nome: a.nome, telefone: a.telefone || '', modalidade: a.modalidade || 'Presencial', local: a.local || '' }); setEditing('new'); }, onCancel: cancelLesson, onUndoCancel: (e) => { removeEvento(e); }, onRemoveEvento: removeEvento, onRemarcar: remarcar, onEditEvento: (e) => { setSheet(null); setAula({ evento: e }); } }) : null,
      backup ? h(BackupModal, { data, notify, onImport: importData, onClose: () => setBackup(false) }) : null,
      conta ? h(AccountModal, { user, onClose: () => setConta(false), onLogout: props.onLogout, onGone: props.onLogout }) : null,
      regModal ? h(RegistroModal, { key: regModal.id, base: regModal, registros: data.registros, onSave: saveRegistro, onDelete: deleteRegistro, onClose: () => setRegModal(null) }) : null,
      aula ? h(AulaModal, { key: JSON.stringify(aula).length + (aula.evento ? aula.evento.id : ''), alunos: data.alunos, pre: aula.pre, evento: aula.evento, onSave: saveAula, onClose: () => setAula(null) }) : null,
      toast ? div({ className: 'toast', role: 'status' }, toast) : null);
  }

  /* ---------- Entrar, criar conta e conta ---------- */
  function AuthScreen(p) {
    const [mode, setMode] = useState('login');
    const [cfg, setCfg] = useState({ signup: true, invite: false });
    const [f, setF] = useState({ name: '', email: '', password: '', invite: '' });
    const [err, setErr] = useState('');
    const [busy, setBusy] = useState(false);
    useEffect(() => { api('GET', '/config').then(setCfg).catch(() => {}); }, []);
    const set = (k) => (e) => setF((x) => Object.assign({}, x, { [k]: e.target.value }));
    const reg = mode === 'register';
    const submit = async (e) => {
      e.preventDefault(); if (busy) return;
      setErr(''); setBusy(true);
      try {
        const r = await api('POST', reg ? '/auth/register' : '/auth/login', reg ? f : { email: f.email, password: f.password });
        p.onUser(r.user);
      } catch (x) { setErr(x.message); setBusy(false); }
    };
    return div({ className: 'auth' },
      div({ className: 'auth-card' },
        div({ className: 'brand', style: { marginBottom: '6px' } }, h('img', { className: 'brand-logo on-light', src: '/logo.png', width: 341, height: 155, alt: 'Idioma Independente' }), h('img', { className: 'brand-logo on-dark', src: '/logo-dark.png', width: 341, height: 155, alt: 'Idioma Independente' })),
        h1({ className: 'auth-h' }, reg ? 'Crie sua conta' : 'Bem-vindo de volta'),
        para({ className: 'note' }, reg ? 'Cada professor tem a sua própria agenda, alunos e recebimentos. Ninguém vê os dados dos outros.' : 'Entre para ver a agenda, os alunos e os recebimentos.'),
        h('form', { onSubmit: submit, className: 'auth-form' },
          reg ? h(Field, { id: 'au-name', label: 'Seu nome' }, input({ id: 'au-name', className: 'ctl', value: f.name, onChange: set('name'), autoComplete: 'name', required: true, maxLength: 80 })) : null,
          h(Field, { id: 'au-email', label: 'E-mail' }, input({ id: 'au-email', className: 'ctl', type: 'email', value: f.email, onChange: set('email'), autoComplete: 'email', required: true, inputMode: 'email', autoCapitalize: 'none' })),
          h(Field, { id: 'au-pass', label: 'Senha', hint: reg ? 'Pelo menos 8 caracteres.' : null }, input({ id: 'au-pass', className: 'ctl', type: 'password', value: f.password, onChange: set('password'), autoComplete: reg ? 'new-password' : 'current-password', required: true, minLength: reg ? 8 : undefined, maxLength: 200 })),
          reg && cfg.invite ? h(Field, { id: 'au-inv', label: 'Código de convite', hint: 'Peça a quem administra este site.' }, input({ id: 'au-inv', className: 'ctl', value: f.invite, onChange: set('invite'), autoComplete: 'off', required: true })) : null,
          err ? div({ className: 'banner bad', role: 'alert' }, err) : null,
          button({ className: 'btn primary auth-go', type: 'submit', disabled: busy }, busy ? 'Aguarde…' : reg ? 'Criar conta' : 'Entrar')),
        cfg.signup ? div({ className: 'auth-sw' }, reg ? 'Já tem conta? ' : 'Ainda não tem conta? ',
          button({ className: 'link', type: 'button', onClick: () => { setMode(reg ? 'login' : 'register'); setErr(''); } }, reg ? 'Entrar' : 'Criar conta')) : div({ className: 'note', style: { textAlign: 'center' } }, 'Novos cadastros estão desativados neste servidor.'),
        div({ style: { display: 'flex', justifyContent: 'center' } }, h(ThemeToggle))));
  }

  function AccountModal(p) {
    const [cur, setCur] = useState(''), [nw, setNw] = useState('');
    const [msg, setMsg] = useState(null), [busy, setBusy] = useState(false);
    const [del, setDel] = useState(false), [delPw, setDelPw] = useState('');
    const changePw = async (e) => {
      e.preventDefault(); setMsg(null); setBusy(true);
      try { await api('PUT', '/me/password', { current: cur, next: nw }); setCur(''); setNw(''); setMsg({ ok: true, t: 'Senha alterada. Os outros aparelhos precisarão entrar de novo.' }); }
      catch (x) { setMsg({ ok: false, t: x.message }); }
      setBusy(false);
    };
    const delAccount = async (e) => {
      e.preventDefault(); setMsg(null); setBusy(true);
      try { await api('DELETE', '/me', { password: delPw }); p.onGone(); }
      catch (x) { setMsg({ ok: false, t: x.message }); setBusy(false); }
    };
    return h(Overlay, { onClose: p.onClose, label: 'Minha conta' },
      div({ className: 'ph' }, h2(null, 'Minha conta'), button({ className: 'icon-btn', onClick: p.onClose, 'aria-label': 'Fechar' }, Ic('close'))),
      div({ className: 'pb' },
        div({ className: 'field' }, span({ className: 'sect' }, p.user.name), div({ className: 'note' }, p.user.email)),
        h('form', { className: 'field', onSubmit: changePw, style: { gap: '10px' } },
          span({ className: 'sect' }, 'Trocar senha'),
          h(Field, { id: 'ac-cur', label: 'Senha atual' }, input({ id: 'ac-cur', className: 'ctl', type: 'password', value: cur, onChange: (e) => setCur(e.target.value), autoComplete: 'current-password', required: true })),
          h(Field, { id: 'ac-new', label: 'Nova senha', hint: 'Pelo menos 8 caracteres.' }, input({ id: 'ac-new', className: 'ctl', type: 'password', value: nw, onChange: (e) => setNw(e.target.value), autoComplete: 'new-password', required: true, minLength: 8 })),
          div(null, button({ className: 'btn', type: 'submit', disabled: busy }, 'Salvar nova senha'))),
        msg ? div({ className: 'banner' + (msg.ok ? '' : ' bad'), role: msg.ok ? 'status' : 'alert', style: msg.ok ? { background: 'var(--ok-bg)', color: 'var(--ok-fg)' } : null }, msg.t) : null,
        div({ className: 'field' },
          span({ className: 'sect' }, 'Apagar conta'),
          div({ className: 'note' }, 'Apaga a conta e todos os alunos, aulas, registros e pagamentos. Não dá para desfazer. Baixe um backup antes.'),
          del ? h('form', { onSubmit: delAccount, style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
            h(Field, { id: 'ac-del', label: 'Digite sua senha para confirmar' }, input({ id: 'ac-del', className: 'ctl', type: 'password', value: delPw, onChange: (e) => setDelPw(e.target.value), autoComplete: 'current-password', required: true })),
            div({ style: { display: 'flex', gap: '8px' } }, button({ className: 'btn danger', type: 'submit', disabled: busy }, 'Apagar para sempre'), button({ className: 'btn', type: 'button', onClick: () => { setDel(false); setDelPw(''); } }, 'Voltar')))
            : div(null, button({ className: 'btn danger', onClick: () => setDel(true) }, 'Apagar minha conta')))),
      div({ className: 'pf' }, span(null), div({ className: 'right' }, button({ className: 'btn', onClick: p.onLogout }, 'Sair da conta'), button({ className: 'btn', onClick: p.onClose }, 'Fechar'))));
  }

  function Root() {
    const [user, setUser] = useState(undefined);
    const [down, setDown] = useState(false);
    useEffect(() => {
      onAuthLost = () => setUser(null);
      api('GET', '/me').then((r) => setUser(r.user)).catch((e) => { if (e.status === 401) setUser(null); else { setDown(true); } });
    }, []);
    const logout = async () => { try { await api('POST', '/auth/logout', {}); } catch (e) {} setUser(null); };
    if (down) return div({ className: 'auth' }, div({ className: 'auth-card' }, h1({ className: 'auth-h' }, 'Servidor fora do ar'), para({ className: 'note' }, 'Não consegui falar com o servidor. Confira sua conexão e tente de novo.'), button({ className: 'btn primary', onClick: () => location.reload() }, 'Tentar de novo')));
    if (user === undefined) return div({ className: 'auth' }, div({ className: 'note' }, 'Carregando…'));
    if (!user) return h(AuthScreen, { onUser: setUser });
    return h(App, { key: user.id, user, onLogout: logout });
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(Root));
})();
