'use strict';
// Teste de ponta a ponta: node test/e2e.js  (precisa do Playwright + Chromium)
const fs = require('fs'), os = require('os'), path = require('path');
const { chromium } = require('playwright');
const { createApp } = require('../server');
const OUT = process.env.SHOTS || fs.mkdtempSync(path.join(os.tmpdir(), 'shots-'));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agenda-e2e-'));
const ok = (c, m) => { if (!c) { console.error('FALHOU:', m); process.exitCode = 1; } else console.log('ok -', m); };

(async () => {
  const app = createApp({ DATA_DIR: dir });
  const server = await new Promise((r) => { const s = app.listen(0, () => r(s)); });
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  const errors = [];
  const watch = (page) => {
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)|status of 401|ERR_(NAME|INTERNET|CONNECTION|TUNNEL|PROXY)/.test(m.text() + m.location().url)) errors.push('console: ' + m.text()); });
  };

  // --- Ana, no computador ---
  const ctxA = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  const a = await ctxA.newPage(); watch(a);
  await a.goto(base);
  await a.waitForSelector('.auth-card');
  ok(await a.locator('h1').innerText() === 'Bem-vindo de volta', 'tela de login aparece');
  await a.screenshot({ path: OUT + '/1-login-desktop.png' });
  await a.getByRole('button', { name: 'Criar conta' }).first().click();
  await a.fill('#au-name', 'Ana Prof'); await a.fill('#au-email', 'ana@exemplo.com'); await a.fill('#au-pass', 'senha-segura-1');
  await a.locator('button[type=submit]').click();
  await a.waitForSelector('.empty, .hero');
  ok(await a.locator('.empty h2').innerText() === 'Comece cadastrando seu primeiro aluno', 'conta criada e app aberto');
  await a.getByRole('button', { name: 'Ver com exemplos' }).click();
  await a.waitForSelector('.hero');
  await a.waitForTimeout(600);
  await a.screenshot({ path: OUT + '/2-agenda-desktop.png' });
  for (const t of ['Diário', 'Alunos', 'Recebimentos', 'Agenda']) { await a.getByRole('tab', { name: t }).click(); await a.waitForTimeout(250); }
  await a.getByRole('tab', { name: 'Alunos' }).click(); await a.waitForTimeout(300);
  await a.screenshot({ path: OUT + '/3-alunos-desktop.png' });
  ok(await a.locator('text=Marina Souza').first().isVisible(), 'alunos de exemplo aparecem');

  // dados persistem após recarregar (vêm do servidor)
  await a.reload(); await a.waitForSelector('.hero');
  await a.getByRole('tab', { name: 'Alunos' }).click();
  ok(await a.locator('text=Marina Souza').first().isVisible(), 'dados continuam após recarregar');
  const row = await app.db.get("SELECT COUNT(*) AS n FROM docs WHERE col='alunos'");
  ok(row.n === 4, 'quatro alunos gravados no banco (' + row.n + ')');

  // --- Bruno, outra conta, no celular ---
  const ctxB = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const b = await ctxB.newPage(); watch(b);
  await b.goto(base); await b.waitForSelector('.auth-card');
  await b.screenshot({ path: OUT + '/4-login-mobile.png' });
  await b.getByRole('button', { name: 'Criar conta' }).first().click();
  await b.fill('#au-name', 'Bruno Prof'); await b.fill('#au-email', 'bruno@exemplo.com'); await b.fill('#au-pass', 'outra-senha-22');
  await b.locator('button[type=submit]').click();
  await b.waitForSelector('.empty');
  ok(await b.locator('text=Marina Souza').count() === 0, 'Bruno não vê alunos da Ana');
  await b.getByRole('button', { name: 'Cadastrar aluno' }).click();
  await b.waitForSelector('[role=dialog]');
  await b.screenshot({ path: OUT + '/5-cadastro-mobile.png' });
  await b.keyboard.press('Escape');
  await b.getByRole('button', { name: 'Ver com exemplos' }).click();
  await b.waitForSelector('.hero'); await b.waitForTimeout(600);
  await b.screenshot({ path: OUT + '/6-agenda-mobile.png', fullPage: true });
  const sw = await b.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  ok(sw <= 1, 'sem rolagem horizontal no celular (' + sw + 'px)');
  await b.getByRole('button', { name: 'Minha conta' }).click();
  await b.waitForSelector('[role=dialog]');
  await b.screenshot({ path: OUT + '/7-conta-mobile.png' });
  await b.getByRole('button', { name: 'Sair da conta' }).click();
  await b.waitForSelector('.auth-card');
  ok(true, 'logout volta para o login');
  // login errado e certo
  await b.fill('#au-email', 'bruno@exemplo.com'); await b.fill('#au-pass', 'errada-errada');
  await b.locator('button[type=submit]').click();
  await b.waitForSelector('.banner.bad');
  ok((await b.locator('.banner.bad').innerText()).includes('incorretos'), 'senha errada mostra erro');
  await b.fill('#au-pass', 'outra-senha-22'); await b.locator('button[type=submit]').click();
  await b.waitForSelector('.hero');
  ok(true, 'login com a senha certa entra');

  // Ana vê só os dela; mudança de Ana aparece sem recarregar? (polling 20s: não esperamos, só checamos isolamento)
  await a.reload(); await a.waitForSelector('.hero');
  ok(await a.locator('.stat').count() === 3, 'painel da Ana intacto');

  ok(errors.length === 0, 'sem erros no console/página' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close(); server.close(); app.close(); fs.rmSync(dir, { recursive: true, force: true });
  console.log('Capturas em', OUT);
})().catch((e) => { console.error(e); process.exit(1); });
