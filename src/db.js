const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, 'registrations.db'));
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS registrations (
    id TEXT PRIMARY KEY,
    ho_ten TEXT NOT NULL,
    gioi_tinh TEXT NOT NULL,
    nam_sinh INTEGER NOT NULL,
    sdt TEXT NOT NULL,
    dia_chi TEXT NOT NULL,
    mon_thi TEXT NOT NULL,
    nhom_tuoi TEXT,
    noi_dung TEXT,
    ten_ban_cap TEXT,
    vai_tro_keo_co TEXT,
    ghi_chu TEXT,
    submitted_at TEXT NOT NULL
  )
`);

const insertStmt = db.prepare(`
  INSERT INTO registrations
    (id, ho_ten, gioi_tinh, nam_sinh, sdt, dia_chi, mon_thi, nhom_tuoi, noi_dung, ten_ban_cap, vai_tro_keo_co, ghi_chu, submitted_at)
  VALUES
    (@id, @hoTen, @gioiTinh, @namSinh, @sdt, @diaChi, @monThi, @nhomTuoi, @noiDung, @tenBanCap, @vaiTroKeoCo, @ghiChu, @submittedAt)
`);

const listStmt = db.prepare(`SELECT * FROM registrations ORDER BY submitted_at ASC`);

function insertRegistration(record) {
  insertStmt.run({
    id: record.id,
    hoTen: record.hoTen,
    gioiTinh: record.gioiTinh,
    namSinh: record.namSinh,
    sdt: record.sdt,
    diaChi: record.diaChi,
    monThi: JSON.stringify(record.monThi),
    nhomTuoi: record.nhomTuoi || null,
    noiDung: record.noiDung || null,
    tenBanCap: record.tenBanCap || null,
    vaiTroKeoCo: record.vaiTroKeoCo || null,
    ghiChu: record.ghiChu || null,
    submittedAt: record.submittedAt
  });
}

function listRegistrations() {
  return listStmt.all().map(row => ({
    id: row.id,
    hoTen: row.ho_ten,
    gioiTinh: row.gioi_tinh,
    namSinh: row.nam_sinh,
    sdt: row.sdt,
    diaChi: row.dia_chi,
    monThi: JSON.parse(row.mon_thi),
    nhomTuoi: row.nhom_tuoi,
    noiDung: row.noi_dung,
    tenBanCap: row.ten_ban_cap,
    vaiTroKeoCo: row.vai_tro_keo_co,
    ghiChu: row.ghi_chu,
    submittedAt: row.submitted_at
  }));
}

module.exports = { insertRegistration, listRegistrations };
