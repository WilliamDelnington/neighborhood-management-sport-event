require('dotenv').config({ quiet: true });
const path = require('path');
const crypto = require('crypto');
const express = require('express');

const { ensureAdminToken } = require('./adminToken');
const { insertRegistration, listRegistrations } = require('./db');
const { validateRegistration } = require('./validate');

const ADMIN_TOKEN = ensureAdminToken();
const PORT = process.env.PORT || 4500;

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public'), { index: 'index.html' }));

function timingSafeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function requireAdminToken(req, res, next) {
  const token = req.get('x-admin-token') || req.query.token;
  if (!token || !timingSafeEqual(token, ADMIN_TOKEN)) {
    return res.status(404).end();
  }
  next();
}

app.post('/api/register', (req, res) => {
  const { valid, errors, clean } = validateRegistration(req.body);
  if (!valid) {
    return res.status(400).json({ ok: false, errors });
  }

  const record = {
    ...clean,
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString()
  };

  try {
    insertRegistration(record);
    res.json({ ok: true, hoTen: record.hoTen });
  } catch (err) {
    console.error('Lỗi khi lưu đăng ký:', err);
    res.status(500).json({ ok: false });
  }
});

app.get('/admin/:token', (req, res, next) => {
  if (!timingSafeEqual(req.params.token, ADMIN_TOKEN)) return next();
  res.sendFile(path.join(__dirname, '..', 'public', 'admin.html'));
});

app.get('/api/admin/entries', requireAdminToken, (req, res) => {
  res.json({ ok: true, entries: listRegistrations() });
});

app.listen(PORT, () => {
  console.log(`Đang chạy tại http://localhost:${PORT}`);
  console.log(`Trang quản trị (bí mật): http://localhost:${PORT}/admin/${ADMIN_TOKEN}`);
});
