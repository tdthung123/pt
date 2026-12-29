/* ---------- Tính toán ---------- */
const weights = () =>
  Object.keys(D)
    .filter((k) => D[k].kg)
    .sort()
    .map((k) => [k, D[k].kg]);
const curKg = () => {
  const w = weights();
  return w.length ? w[w.length - 1][1] : P.kg;
};
const bmi = (k, c) => k / (c / 100) ** 2,
  has = (c) => (P.hc || []).includes(c);
const gated = () => ['tim', 'td', 'bau'].some(has) && !P.ok;
function hold0() {
  const b = bmi(curKg(), P.cm);
  if (P.age < 18) return 'Bạn dưới 18 tuổi nên web không cắt calo. Hãy tập đều, ăn đủ và hỏi bác sĩ nếu muốn giảm cân.';
  if (has('bau')) return 'Bạn đang mang thai hoặc mới sinh nên web không cắt calo. Hãy hỏi bác sĩ sản khoa về cân nặng phù hợp.';
  if (has('ed'))
    return 'Bạn từng bị rối loạn ăn uống nên web ẩn số calo và không cắt khẩu phần. Hãy đi cùng một chuyên gia dinh dưỡng hoặc tâm lý.';
  if (gated()) return 'Hãy hỏi bác sĩ trước. Trong lúc chờ, web giữ mức ăn ổn định và chỉ xếp đi bộ nhẹ.';
  if (b < 18.5) return 'Bạn đang thiếu cân so với chiều cao nên không nên giảm thêm. Web giữ mức ăn ổn định.';
  if (curKg() <= P.goal) return 'Bạn đã đạt mục tiêu. Web chuyển sang mức ăn giữ cân.';
  return '';
}
function nutr() {
  const w = curKg(),
    bmr = 10 * w + 6.25 * P.cm - 5 * P.age + (P.sex === 'nam' ? 5 : -161),
    tdee = bmr * +P.job,
    h = hold0(),
    floor = P.sex === 'nam' ? 1500 : 1200;
  let k = tdee;
  if (!h) k = Math.max(floor, tdee - Math.min(+P.pace, tdee * 0.22) + (P.kadj || 0));
  k = Math.round(k / 10) * 10;
  const ref = Math.min(w, 25 * (P.cm / 100) ** 2);
  return { tdee, k, floor, pro: Math.round((ref * (h ? 1.2 : 1.6)) / 5) * 5, h, def: h ? 0 : Math.max(0, tdee - k) };
}
const noK = () => has('ed');
const monday = (s) => add(s, -wdi(s)),
  week = (s) => Math.max(0, Math.floor(diff(monday(P.start), s) / 7));
function adjTo(s) {
  let a = 0;
  for (const k of Object.keys(D).sort())
    if (k < s && D[k].fb) a = clamp(a + (D[k].fb === 'de' ? 1 : D[k].fb === 'nang' ? -1 : 0), -4, 8);
  return a;
}
function session(s) {
  if (s < P.start) return null;
  const w = week(s),
    i = P.wd.indexOf(wdi(s)),
    step = Math.max(0, w + (P.lv === 'quen' ? 4 : 0) + adjTo(s));
  const walk = (m) => ({ id: 'walk', sec: m * 60, sets: 1 });
  if (gated()) return i < 0 ? null : { n: 'Đi bộ nhẹ', k: 'w', ex: [walk(15)] };
  if (i < 0) return null;
  const c = P.wd.length;
  if (c > 3 && i % 2)
    return {
      n: 'Tim phổi và bụng',
      k: 'c',
      ex: [walk(Math.min(35, 20 + 5 * Math.floor(step / 3))), ...['deadbug', 'birddog'].map((id) => dose(id, step))],
    };
  const o = c > 3 ? i / 2 + w * Math.ceil(c / 2) : w * c + i,
    B = o % 2,
    gym = P.pl === 'gym';
  let L = gym
    ? B
      ? ['hinge', 'seatrow', 'press', 'lunge', 'deadbug']
      : ['legpress', 'chest', 'pulldown', 'bridge', 'core']
    : B
      ? ['hinge', 'lunge', 'press', 'birddog', 'core']
      : ['squat', 'push', 'bridge', 'row', 'deadbug'];
  const sw = (m) => (L = L.map((x) => m[x] || x));
  if (has('goi')) sw({ lunge: 'bridge', squat: 'bridge', legpress: 'bridge' });
  if (has('lung')) sw({ hinge: 'bridge', row: 'birddog', lunge: has('goi') ? 'bridge' : 'squat', seatrow: 'pulldown' });
  if (has('vai')) sw({ press: 'calf', push: 'wall', chest: 'birddog', pulldown: 'seatrow', core: 'deadbug' });
  L = [...new Set(L)];
  for (const x of ['calf', 'deadbug', 'bridge', 'birddog']) if (L.length < 4 && !L.includes(x)) L.push(x);
  return { n: B ? 'Toàn thân, buổi B' : 'Toàn thân, buổi A', k: 's', ex: L.map((x) => dose(x, step)) };
}
function dose(id, step) {
  let s = step;
  if (LADDER[id]) {
    const l = LADDER[id],
      cut = id === 'push' ? [0, 4, 10] : [0, 6];
    let i = 0;
    while (i + 1 < l.length && step >= cut[i + 1]) i++;
    id = l[i];
    s = step - cut[i];
  }
  const sets = step < 2 ? 2 : 3,
    n = Math.min(3, Math.floor(s / 2));
  return X[id].s ? { id, sec: 20 + n * 10, sets } : { id, reps: (X[id].per ? 6 : 8) + n * 2, sets };
}
const dtext = (e) =>
  e.sec
    ? e.sec >= 600
      ? e.sec / 60 + ' phút'
      : `${e.sets} hiệp × ${e.sec} giây`
    : `${e.sets} hiệp × ${e.reps} lần${X[e.id].per ? ' ' + X[e.id].per : ''}`;
const mins = (s) =>
  Math.round(
    (360 + s.ex.reduce((a, e) => a + e.sets * ((e.sec || e.reps * (X[e.id].per ? 7 : 4)) + (e.sec >= 600 ? 0 : 55)), 0)) / 60,
  );
const steps = (s) => Math.min(9000, 5000 + Math.floor(week(s) / 2) * 500 + (P.job > 1.3 ? 1000 : 0));
const done = (s) => !!day(s).fb || !!day(s).ok;
function tagsOut(m) {
  return m[1].every(([k]) => {
    const t = I[k][3],
      a = P.av || [];
    if (a.includes('chay') && MEAT.includes(k)) return false;
    return !t || !a.includes(t);
  });
}
function meal(s, sl) {
  const list = M[sl].filter(tagsOut),
    d = diff('2026-01-01', s),
    off = (day(s).sw || {})[sl] || 0;
  if (!list.length) return null;
  const m = list[(((d + off) % list.length) + list.length) % list.length],
    { k, pro } = nutr(),
    aim = k * SL[sl][1];
  let it = m[1].map((x) => [...x]);
  const pf = clamp(pro / 100, 0.85, 1.5);
  if (sl !== 's')
    it.forEach((x) => {
      if (PRO.includes(x[0]) && x[0] !== 'trung') x[1] = Math.round((x[1] * pf) / 10) * 10;
    });
  const sum = () => it.reduce((a, [i, g]) => a + (I[i][1] * g) / 100, 0),
    z = it.find((x) => STAR.includes(x[0]));
  if (z && sl !== 's') {
    const base = z[1],
      g = z[1] + ((aim - sum()) / I[z[0]][1]) * 100;
    z[1] = Math.max(10, Math.round(clamp(g, base * 0.6, base * 2) / 5) * 5);
  }
  return {
    n: m[0],
    how: m[2],
    it,
    kcal: Math.round(sum() / 5) * 5,
    pro: Math.round(it.reduce((a, [i, g]) => a + (I[i][2] * g) / 100, 0)),
    many: list.length > 1,
  };
}
const amt = ([k, g]) =>
  k === 'gao'
    ? `cơm nấu từ ${g} g gạo (khoảng ${vn(Math.round((g / 60) * 2) / 2 || 0.5, 1)} bát)`
    : k === 'trung'
      ? `${g / 50} quả trứng gà`
      : k === 'dau0'
        ? `${g} g dầu ăn (${vn(g / 5, 1)} thìa cà phê)`
        : `${g} g ${I[k][0]}`;
const eaten = (s) => Object.values(day(s).ate || {}).reduce((a, b) => a + b, 0) + (day(s).ex || []).reduce((a, b) => a + b.k, 0);
function trend() {
  const t0 = add(today(), -28),
    w = weights().filter((x) => x[0] >= t0);
  if (w.length < 4 || diff(w[0][0], w[w.length - 1][0]) < 12) return null;
  const x = w.map((v) => diff(t0, v[0])),
    y = w.map((v) => v[1]),
    mx = x.reduce((a, b) => a + b) / x.length,
    my = y.reduce((a, b) => a + b) / y.length;
  return (x.reduce((a, v, i) => a + (v - mx) * (y[i] - my), 0) / x.reduce((a, v) => a + (v - mx) ** 2, 0)) * 7;
}
