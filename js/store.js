/* ---------- Trạng thái và lưu trữ ---------- */
let P = null,
  D = {},
  chat = [],
  tab = 'hom-nay',
  draft = null,
  editing = false,
  play = null,
  sel = today(),
  chatDraft = '';
const LS = 'pt-giam-can-v1';
let hold;
// Câu hỏi sức khoẻ, dựa theo nhóm câu hỏi của phiếu PAR-Q+. Mục có số 1 cần bác sĩ đồng ý trước.
const HC = [
  ['ngat', 'Đau ngực, chóng mặt hoặc ngất trong 12 tháng qua', 1],
  ['tim', 'Bệnh tim hoặc huyết áp cao', 1],
  ['td', 'Tiểu đường', 1],
  ['than', 'Bệnh thận hoặc gan', 1],
  ['hen', 'Hen suyễn hoặc bệnh phổi', 1],
  ['bau', 'Mang thai, cho con bú hoặc mới sinh', 1],
  ['phau', 'Mới phẫu thuật hoặc chấn thương', 1],
  ['khac', 'Bệnh mạn tính khác, hoặc đang uống thuốc bác sĩ kê', 1],
  ['ed', 'Từng bị rối loạn ăn uống'],
  ['nga', 'Hay mất thăng bằng hoặc từng bị ngã'],
  ['goi', 'Đau gối'],
  ['lung', 'Đau lưng'],
  ['vai', 'Đau vai'],
];
const day = (s) => D[s] || {};
// Mọi dữ liệu nằm trong localStorage của trình duyệt, không gửi đi đâu.
function save() {
  try {
    localStorage.setItem(LS, JSON.stringify({ v: 1, P, D, chat }));
  } catch {
    toast('Trình duyệt này không cho lưu dữ liệu. Hãy tắt chế độ ẩn danh rồi thử lại.');
  }
}
function setDay(s, f) {
  const d = JSON.parse(JSON.stringify(day(s)));
  f(d);
  D = { ...D, [s]: d };
  save();
}
function toast(t) {
  const e = $('#toast');
  e.textContent = t;
  e.hidden = false;
  clearTimeout(hold);
  hold = setTimeout(() => (e.hidden = true), 4500);
}
function load() {
  try {
    const o = clean(JSON.parse(localStorage.getItem(LS) || '{}'));
    P = o.P;
    D = o.D;
    chat = o.chat;
  } catch {
    P = null;
    D = {};
    chat = [];
  }
}
// Chỉ nhận đúng kiểu dữ liệu, vì tệp sao lưu có thể đã bị sửa.
function clean(o) {
  const n = (v, a, b) => (typeof v === 'number' && v >= a && v <= b ? v : undefined),
    isDate = (k) => /^\d{4}-\d\d-\d\d$/.test(k) && iso(dt(k)) === k,
    pick = (v, L) => (L.includes(v) ? v : undefined),
    obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const map = (v, ok, a, b) => Object.fromEntries(Object.entries(obj(v)).filter(([k, x]) => ok(k) && n(x, a, b) != null)),
    slot = (k) => k in SL,
    ex = (k) => Object.hasOwn(X, k);
  const p = obj(o?.P),
    q = {
      cm: n(p.cm, 120, 220),
      kg: n(p.kg, 30, 250),
      goal: n(p.goal, 30, 250),
      age: n(p.age, 13, 90),
      kg0: n(p.kg0, 30, 250),
      sex: pick(p.sex, ['nam', 'nu']),
      job: pick(p.job, [1.2, 1.375, 1.55]),
      pl: pick(p.pl, ['nha', 'gym']),
      lv: pick(p.lv, ['moi', 'quen']),
      pace: pick(p.pace, [250, 400, 550]),
      start: isDate(p.start || '') ? p.start : undefined,
      kadj: n(p.kadj, -1000, 1500),
    };
  const okP =
    Object.values(q).every((v) => v !== undefined) &&
    Array.isArray(p.wd) &&
    p.wd.length >= 2 &&
    p.wd.length <= 5 &&
    p.wd.every((x) => Number.isInteger(x) && x >= 0 && x < 7);
  const list = (v, L) => L.filter((k) => Array.isArray(v) && v.includes(k)),
    P = okP
      ? {
          ...q,
          wd: [...new Set(p.wd)].sort(),
          av: list(p.av, ['chay', 'heo', 'bo', 'hs', 'trung', 'sua', 'dn', 'lac']),
          hc: list(
            p.hc,
            HC.map((x) => x[0]),
          ),
          eat: pick(p.eat, ['nau', 'ca', 'ngoai']) || 'nau',
          ok: p.ok === true,
        }
      : null,
    D = {};
  for (const [k, v] of Object.entries(obj(o?.D)))
    if (isDate(k)) {
      const d = {
        kg: n(v?.kg, 30, 250),
        st: n(v?.st, 1, 100000),
        fb: pick(v?.fb, ['de', 'vua', 'nang']),
        ok: v?.ok ? 1 : undefined,
        ls: v?.ls ? 1 : undefined,
        rd: pick(v?.rd, ['tot', 'met', 'dau']),
        sets: map(v?.sets, ex, 0, 20),
        ld: map(v?.ld, ex, 0, 500),
        ate: map(v?.ate, slot, 0, 6000),
        xs: Object.fromEntries(Object.entries(obj(v?.xs)).filter(([a, b]) => ex(a) && typeof b === 'string' && ex(b))),
        sw: map(v?.sw, slot, 0, 9999),
        ex: (Array.isArray(v?.ex) ? v.ex : [])
          .filter((x) => typeof x?.n === 'string' && n(x?.k, 0, 6000) != null)
          .map((x) => ({ n: x.n.slice(0, 120), k: x.k })),
      };
      for (const i in d) if (d[i] === undefined || (typeof d[i] === 'object' && !Object.keys(d[i]).length)) delete d[i];
      if (Object.keys(d).length) D[k] = d;
    }
  return {
    P,
    D,
    chat: (Array.isArray(o?.chat) ? o.chat : [])
      .filter((m) => ['u', 'a'].includes(m?.r) && typeof m.t === 'string')
      .slice(-20)
      .map((m) => ({ r: m.r, t: m.t.slice(0, 4000) })),
  };
}
function backup() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ v: 1, P, D, chat }, null, 1)], { type: 'application/json' }));
  a.download = `pt-giam-can-${today()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
}
async function restore(f) {
  try {
    const o = clean(JSON.parse(await f.text()));
    if (!o.P) throw 0;
    P = o.P;
    D = o.D;
    chat = o.chat;
    save();
    editing = false;
    draft = null;
    render();
    scrollTo(0, 0);
    toast('Đã khôi phục dữ liệu từ tệp sao lưu.');
  } catch {
    toast('Tệp này không phải bản sao lưu của PT giảm cân.');
  }
}
const typing = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');
