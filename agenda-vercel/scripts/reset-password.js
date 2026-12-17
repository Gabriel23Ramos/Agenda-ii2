'use strict';
// Uso: node scripts/reset-password.js email@exemplo.com NovaSenha123
const { openDb } = require('../lib/db');
const { hashPassword } = require('../lib/crypto');
(async () => {
  const [email, pw] = process.argv.slice(2);
  if (!email || !pw || pw.length < 8) { console.error('Uso: node scripts/reset-password.js email nova-senha (mínimo 8 caracteres)'); process.exit(1); }
  const db = openDb();
  const u = await db.get('SELECT id FROM users WHERE email = ?', email.trim().toLowerCase());
  if (!u) { console.error('Conta não encontrada.'); process.exit(1); }
  await db.run('UPDATE users SET pass_hash = ? WHERE id = ?', await hashPassword(pw), u.id);
  await db.run('DELETE FROM sessions WHERE user_id = ?', u.id);
  console.log('Senha redefinida e sessões encerradas.');
})();
