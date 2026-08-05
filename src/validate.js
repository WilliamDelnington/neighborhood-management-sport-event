function validateRegistration(body) {
  const errors = {};
  const f = body || {};

  const hoTen = (f.hoTen || '').toString().trim();
  if (!hoTen) errors.hoTen = true;

  const gioiTinh = f.gioiTinh;
  if (gioiTinh !== 'Nam' && gioiTinh !== 'Nữ') errors.gioiTinh = true;

  const namSinh = parseInt(f.namSinh, 10);
  if (!namSinh || namSinh < 1955 || namSinh > 2008) errors.namSinh = true;

  const sdt = (f.sdt || '').toString().trim();
  if (!/^0[0-9]{9}$/.test(sdt)) errors.sdt = true;

  const diaChi = (f.diaChi || '').toString().trim();
  if (!diaChi) errors.diaChi = true;

  const monThi = Array.isArray(f.monThi) ? f.monThi.filter(m => ['caulong', 'bongban', 'keoco'].includes(m)) : [];
  if (monThi.length === 0) errors.monThi = true;

  const hasCauLong = monThi.includes('caulong');
  const hasBongBan = monThi.includes('bongban');
  const hasKeoCo = monThi.includes('keoco');
  if (hasCauLong && hasBongBan) errors.monThi = true;

  const NHOM_TUOI = ['nhom1', 'nhom2', 'nhom3'];
  const NOI_DUNG = ['cl_doi_nam', 'cl_doi_nu', 'cl_doi_nam_nu', 'bb_don_nam', 'bb_don_nu'];
  const VAI_TRO = ['chinh_thuc', 'du_bi'];

  if ((hasCauLong || hasBongBan) && !(hasCauLong && hasBongBan)) {
    if (!NHOM_TUOI.includes(f.nhomTuoi)) errors.nhomTuoi = true;
    if (!NOI_DUNG.includes(f.noiDung)) errors.noiDung = true;
  }

  if (hasKeoCo && !VAI_TRO.includes(f.vaiTroKeoCo)) errors.vaiTroKeoCo = true;

  const clean = {
    hoTen,
    gioiTinh,
    namSinh,
    sdt,
    diaChi,
    monThi,
    nhomTuoi: (hasCauLong || hasBongBan) ? (f.nhomTuoi || '') : '',
    noiDung: (hasCauLong || hasBongBan) ? (f.noiDung || '') : '',
    tenBanCap: (f.tenBanCap || '').toString().trim(),
    vaiTroKeoCo: hasKeoCo ? (f.vaiTroKeoCo || '') : '',
    ghiChu: (f.ghiChu || '').toString().trim()
  };

  return { errors, clean, valid: Object.keys(errors).length === 0 };
}

module.exports = { validateRegistration };
