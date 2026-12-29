const $ = (s, r = document) => r.querySelector(s),
  esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const pad = (n) => String(n).padStart(2, '0'),
  iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dt = (s) => {
    const [a, b, c] = s.split('-');
    return new Date(+a, b - 1, +c, 12);
  },
  add = (s, n) => {
    const d = dt(s);
    d.setDate(d.getDate() + n);
    return iso(d);
  },
  diff = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
const today = () => iso(new Date()),
  wdi = (s) => (dt(s).getDay() + 6) % 7,
  WD = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
  WDL = ['Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy', 'Chủ nhật'];
const vn = (n, d = 0) => Number(n).toLocaleString('vi-VN', { maximumFractionDigits: d }),
  dm = (s) => +s.slice(8) + '/' + +s.slice(5, 7),
  clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const num = (v) => parseFloat(String(v).replace(',', '.'));
