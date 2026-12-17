'use strict';
// Banco: Turso (libSQL) na Vercel; arquivo SQLite local no computador ou Docker.
const fs = require('fs');
const path = require('path');
const { createClient } = require('@libsql/client');

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    pass_hash TEXT NOT NULL,
    rev INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL)`,
  'CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id)',
  `CREATE TABLE IF NOT EXISTS docs (
    user_id INTEGER NOT NULL,
    col TEXT NOT NULL,
    id TEXT NOT NULL,
    data TEXT NOT NULL,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, col, id)) WITHOUT ROWID`,
  'CREATE TABLE IF NOT EXISTS limits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, reset INTEGER NOT NULL)'
];

function openDb(env = process.env) {
  let client, ready;

  const connect = async () => {
    let url = env.TURSO_DATABASE_URL;
    if (!url) {
      if (env.VERCEL) throw Object.assign(new Error('Banco não configurado: defina TURSO_DATABASE_URL e TURSO_AUTH_TOKEN na Vercel.'), { config: true });
      const dir = env.DATA_DIR || path.join(__dirname, '..', 'data');
      fs.mkdirSync(dir, { recursive: true });
      url = 'file:' + path.join(dir, 'agenda.db');
    }
    client = createClient({ url, authToken: env.TURSO_AUTH_TOKEN });
    await client.batch(SCHEMA, 'write');
  };
  // conecta só no primeiro uso; se falhar, tenta de novo no próximo pedido
  const init = () => (ready ||= connect().catch((e) => { ready = undefined; throw e; }));
  const exec = async (sql, ...args) => { await init(); return client.execute({ sql, args }); };

  return {
    init,
    get: async (sql, ...args) => (await exec(sql, ...args)).rows[0],
    all: async (sql, ...args) => (await exec(sql, ...args)).rows,
    run: exec,
    // várias escritas em uma única transação
    batch: async (list) => { await init(); return client.batch(list.map(([sql, ...args]) => ({ sql, args })), 'write'); },
    close: () => client && client.close()
  };
}

module.exports = { openDb };
