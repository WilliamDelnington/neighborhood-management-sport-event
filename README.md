# Đăng ký thi đấu 2026

Small Node.js/Express app for collecting sport-event registrations from residents, backed by SQLite.

- `public/index.html` — the public registration form residents fill in.
- `public/admin.html` — the results table, only reachable through a secret URL.
- `src/server.js` — Express server and routes.
- `src/db.js` — SQLite storage (file: `data/registrations.db`).
- `src/validate.js` — server-side validation mirroring the form's rules.

## Run locally

```
npm install
npm start
```

On first run, a random admin token is generated and saved to `.env` (created automatically, gitignored). The console prints the full admin URL, e.g.:

```
Đang chạy tại http://localhost:4500
Trang quản trị (bí mật): http://localhost:4500/admin/8f3a1c9d2e4b...
```

Default port is 4500 (pick something else with `PORT=xxxx npm start` if that's already taken too — check with `netstat -ano | findstr :4500` on Windows).

- Give residents the base URL (e.g. `http://<server>:4500/`) for the registration form.
- Only share the `/admin/<token>` URL with yourself and your relative — anyone without the exact token gets a 404.

## Data

All submissions are stored in `data/registrations.db` (SQLite). To inspect it directly (e.g. for a backup or to open in a spreadsheet), use any SQLite browser (e.g. [DB Browser for SQLite](https://sqlitebrowser.org/)) or the `sqlite3` CLI:

```
sqlite3 data/registrations.db "SELECT * FROM registrations;"
```

The admin page also has a "Sao chép dạng bảng" button that copies all entries as tab-separated rows, ready to paste into Excel/Google Sheets.

## Deploying on a VPS

1. Copy this folder to the VPS (excluding `node_modules`, `data/`, `.env` — they're gitignored).
2. Install Node.js on the VPS, then run `npm install --omit=dev` and `npm start`.
3. Keep the process running with a process manager, e.g. `pm2 start src/server.js --name dang-ky-2026` or a `systemd` service — otherwise it stops when the SSH session ends.
4. Put it behind a reverse proxy (nginx/Caddy) with HTTPS if the VPS is reachable from the internet, and point a subdomain or path at port 3000 (or set `PORT` env var to whatever you prefer).
5. The `.env` file with `ADMIN_TOKEN` is generated on the VPS the first time the server starts — copy that token down somewhere safe, since losing it means generating a new one (edit/delete `.env` to rotate it).

## Notes

- `dang_ky_the_thao_2026.html` (repo root) is the original static mockup this app was built from — it used a `window.storage` API that only exists in a sandboxed preview tool, not in real browsers, so it can't be deployed as-is. It's kept for reference; the working app lives in `public/` + `src/`.
