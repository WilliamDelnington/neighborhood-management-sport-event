const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envPath = path.join(__dirname, '..', '.env');

function ensureAdminToken() {
  if (process.env.ADMIN_TOKEN) return process.env.ADMIN_TOKEN;

  let existing = '';
  if (fs.existsSync(envPath)) {
    existing = fs.readFileSync(envPath, 'utf8');
    const match = existing.match(/^ADMIN_TOKEN=(.+)$/m);
    if (match) {
      process.env.ADMIN_TOKEN = match[1].trim();
      return process.env.ADMIN_TOKEN;
    }
  }

  const token = crypto.randomBytes(24).toString('hex');
  const line = `ADMIN_TOKEN=${token}\n`;
  fs.appendFileSync(envPath, existing.endsWith('\n') || !existing ? line : `\n${line}`);
  process.env.ADMIN_TOKEN = token;
  return token;
}

module.exports = { ensureAdminToken };
