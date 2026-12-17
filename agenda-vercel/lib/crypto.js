'use strict';
const crypto = require('crypto');

// scrypt com parâmetros da lista da OWASP (N=2^15, r=8, p=3, cerca de 32 MiB por senha).
const N = 32768, R = 8, P = 3;

const scrypt = (pw, salt, n, r, p) => new Promise((resolve, reject) => {
  crypto.scrypt(pw, salt, 64, { N: n, r, p, maxmem: 256 * 1024 * 1024 }, (e, k) => (e ? reject(e) : resolve(k)));
});

async function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(pw.normalize('NFKC'), salt, N, R, P);
  return ['scrypt', N, R, P, salt.toString('base64'), key.toString('base64')].join('$');
}

async function verifyPassword(pw, stored) {
  const [alg, n, r, p, s, k] = String(stored).split('$');
  if (alg !== 'scrypt') return false;
  const expected = Buffer.from(k, 'base64');
  const key = await scrypt(pw.normalize('NFKC'), Buffer.from(s, 'base64'), Number(n), Number(r), Number(p));
  return key.length === expected.length && crypto.timingSafeEqual(key, expected);
}

const newToken = () => crypto.randomBytes(32).toString('base64url');
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const safeEqual = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

module.exports = { hashPassword, verifyPassword, newToken, sha256, safeEqual };
