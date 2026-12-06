const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const express = require('express');
const http = require('node:http');

const adminAuth = require('../middleware/adminAuth');
const authRouter = require('../routes/auth');

function mockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

test('adminAuth returns 500 when JWT_SECRET is missing', () => {
  const prevSecret = process.env.JWT_SECRET;
  const prevPass = process.env.ADMIN_PASSWORD;
  delete process.env.JWT_SECRET;
  process.env.ADMIN_PASSWORD = 'secret';

  const req = { headers: { authorization: 'Bearer sometoken' } };
  const res = mockRes();
  let nextCalled = false;

  adminAuth(req, res, () => { nextCalled = true; });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 500);

  if (prevSecret !== undefined) process.env.JWT_SECRET = prevSecret;
  if (prevPass !== undefined) process.env.ADMIN_PASSWORD = prevPass;
});

test('adminAuth returns 401 when Authorization header is missing', () => {
  process.env.ADMIN_PASSWORD = 'secret';
  process.env.JWT_SECRET = 'test-jwt-secret';

  const req = { headers: {} };
  const res = mockRes();
  let nextCalled = false;

  adminAuth(req, res, () => { nextCalled = true; });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 401);
});

test('adminAuth returns 401 for expired token', () => {
  process.env.ADMIN_PASSWORD = 'secret';
  process.env.JWT_SECRET = 'test-jwt-secret';

  const expiredToken = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: -10 });
  const req = { headers: { authorization: `Bearer ${expiredToken}` } };
  const res = mockRes();
  let nextCalled = false;

  adminAuth(req, res, () => { nextCalled = true; });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 401);
});

test('adminAuth returns 403 for non-admin role', () => {
  process.env.ADMIN_PASSWORD = 'secret';
  process.env.JWT_SECRET = 'test-jwt-secret';

  const userToken = jwt.sign({ role: 'user' }, process.env.JWT_SECRET, { expiresIn: '1h' });
  const req = { headers: { authorization: `Bearer ${userToken}` } };
  const res = mockRes();
  let nextCalled = false;

  adminAuth(req, res, () => { nextCalled = true; });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 403);
});

test('adminAuth calls next() for valid admin token', () => {
  process.env.ADMIN_PASSWORD = 'secret';
  process.env.JWT_SECRET = 'test-jwt-secret';

  const adminToken = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
  const req = { headers: { authorization: `Bearer ${adminToken}` } };
  const res = mockRes();
  let nextCalled = false;

  adminAuth(req, res, () => { nextCalled = true; });

  assert.equal(nextCalled, true);
  assert.equal(req.user.role, 'admin');
});

test('POST /login enforces rate limiting after 5 failed attempts', async () => {
  process.env.ADMIN_PASSWORD = 'correct-password';
  process.env.JWT_SECRET = 'test-jwt-secret';

  const app = express();
  app.use(express.json());
  app.use('/api/auth', authRouter);

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  const postLogin = (password) =>
    fetch(`http://127.0.0.1:${port}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

  try {
    for (let i = 0; i < 5; i++) {
      const r = await postLogin('wrong-password');
      assert.equal(r.status, 401);
    }
    const r6 = await postLogin('wrong-password');
    assert.equal(r6.status, 429);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
