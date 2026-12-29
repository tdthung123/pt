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
const gated = () => HC.some((x) => x[2] && has(x[0])) && !P.ok;
// Người cần động tác vững và chậm hơn: lớn tuổi, dễ ngã hoặc BMI từ 35.
const gentle = () => P.age >= 65 || has('nga') || bmi(curKg(), P.cm) >= 35;
// Chặng đầu vừa tầm: khoảng 8% cân nặng, không thấp hơn mốc BMI 22,9.
function suggest(kg, cm, age) {
  const top = 22.9 * (cm / 100) ** 2;
  return age < 18 || kg <= top ? kg : Math.round(Math.max(top, kg * 0.92) * 2) / 2;
}
function hold0() {
  const b = bmi(curKg(), P.cm);
  if (P.age < 18) return 'Bạn dưới 18 tuổi nên web không cắt calo. Hãy tập đều, ăn đủ và hỏi bác sĩ nếu muốn giảm cân.';
  if (has('bau')) return 'Bạn đang mang thai hoặc mới sinh nên web không cắt calo. Hãy hỏi bác sĩ sản khoa về cân nặng phù hợp.';
  if (has('ed'))
    return 'Bạn từng bị rối loạn ăn uống nên web ẩn số calo và không cắt khẩu phần. Hãy đi cùng một chuyên gia dinh dưỡng hoặc tâm lý.';
  if (gated()) return 'Hãy hỏi bác sĩ trước. Trong lúc chờ, web giữ mức ăn ổn định và chỉ xếp đi bộ nhẹ.';
  if (b < 18.5) return 'Bạn đang thiếu cân so với chiều cao nên không nên giảm thêm. Web giữ mức ăn ổn định.';
  if (P.goal >= P.kg0)
    return 'Cân nặng của bạn không cần giảm thêm. Web giữ mức ăn ổn định và tập trung giúp bạn khoẻ, săn chắc hơn.';
  if (curKg() <= P.goal)
    return b >= 23
      ? 'Chúc mừng, bạn đã xong chặng này. Hãy giữ cân vài tuần, rồi vào Hồ sơ đặt mục tiêu cho chặng tiếp theo nếu muốn.'
      : 'Chúc mừng, bạn đã đạt mục tiêu. Web chuyển sang mức ăn giữ cân.';
  return '';
}
function nutr() {
  const w = curKg(),
    bmr = 10 * w + 6.25 * P.cm - 5 * P.age + (P.sex === 'nam' ? 5 : -161),
    tdee = bmr * +P.job,
    h = hold0(),
    floor = P.sex === 'nam' ? 1500 : 1200;
  let k = tdee;
  if (!h) k = Math.max(floor, tdee - Math.min(P.age >= 65 ? 250 : +P.pace, tdee * 0.22) + (P.kadj || 0));
  k = Math.round(k / 10) * 10;
  const ref = Math.min(w, 25 * (P.cm / 100) ** 2);
  return {
    tdee,
    k,
    floor,
    pro: Math.round((ref * (has('than') ? 0.8 : h ? 1.2 : 1.6)) / 5) * 5,
    h,
    def: h ? 0 : Math.max(0, tdee - k),
  };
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
const doneBefore = (s) =>
  Object.keys(D)
    .filter((k) => k < s && done(k))
    .sort();
// Tiến độ tính theo số buổi đã tập, nên bỏ buổi thì không bị tăng độ khó.
function level(s) {
  const t = today(),
    ref = s < t ? s : t,
    list = doneBefore(s),
    gap = list.length ? diff(list[list.length - 1], ref) : 0,
    ahead = s > t ? Math.floor(diff(t, s) / 7) : 0,
    lv =
      Math.floor(list.length / P.wd.length) + ahead + (P.lv === 'quen' ? 4 : 0) + adjTo(s) - (gap >= 28 ? 4 : gap >= 14 ? 2 : 0);
  return Math.max(0, gentle() ? Math.min(6, lv) : lv);
}
// Động tác cần tránh theo từng tình trạng.
const BAN = {
  goi: ['squat', 'lunge', 'legpress', 'wallsit', 'stepup', 'goblet', 'squatpress', 'donkey', 'legcurl', 'climber', 'highknee', 's_child', 's_quad'],
  lung: ['hinge', 'row', 'lunge', 'seatrow', 'superman', 'crunch', 'squatpress', 'goblet', 'donkey', 'climber', 'sbridge', 's_fold'],
  vai: ['press', 'push', 'wall', 'kneepush', 'pushup', 'chest', 'pulldown', 'core', 'kneeplank', 'plank', 'birddog', 'dip', 'squatpress', 'superman', 'climber', 'boxing', 'sitbox', 'shoulderm', 'donkey', 'armswing', 's_chest', 's_child'],
  bau: ['bridge', 'sbridge', 'deadbug', 'core', 'kneeplank', 'plank', 'legpress', 'lunge', 'superman', 'crunch', 'climber', 'squatpress', 'highknee', 'wallsit', 'stepup', 's_knee', 's_fold', 's_quad'],
  gentle: ['lunge', 'core', 'kneeplank', 'plank', 'pushup', 'birddog', 'wallsit', 'stepup', 'goblet', 'sbridge', 'donkey', 'superman', 'dip', 'squatpress', 'crunch', 'climber', 'boxing', 'highknee', 's_fold', 's_quad', 's_child'],
};
const banned = () => new Set(Object.keys(BAN).flatMap((k) => ((k === 'gentle' ? gentle() : has(k)) ? BAN[k] : [])));
// Các bộ bài toàn thân, xoay vòng để không nhàm. Hai tuần đầu chỉ dùng bộ A và B cho dễ nhớ.
const SETS = {
  nha: [
    ['squat', 'push', 'bridge', 'row', 'deadbug'],
    ['hinge', 'lunge', 'press', 'birddog', 'core'],
    ['wallsit', 'row', 'sbridge', 'dip', 'crunch'],
    ['squatpress', 'donkey', 'curl', 'superman', 'climber'],
  ],
  gym: [
    ['legpress', 'chest', 'pulldown', 'bridge', 'core'],
    ['hinge', 'seatrow', 'press', 'lunge', 'deadbug'],
    ['goblet', 'shoulderm', 'seatrow', 'legcurl', 'crunch'],
    ['stepup', 'chest', 'pulldown', 'tricep', 'curl'],
  ],
  gnha: ['squat', 'row', 'bridge', 'curl', 'sitknee'],
  ggym: ['legpress', 'seatrow', 'legcurl', 'curl', 'sitknee'],
};
function pickEx(L, min) {
  const no = banned();
  const out = [...new Set(L)].filter((x) => !no.has(x));
  for (const x of ['calf', 'deadbug', 'bridge', 'squat', 'birddog', 'curl', 'sitknee', 'sitbox', 'march'])
    if (out.length < min && !out.includes(x) && !no.has(x)) out.push(x);
  if (gentle()) out.push('balance');
  return out;
}
function session(s) {
  const x = plan0(s),
    rd = day(s).rd;
  if (!x || rd === 'dau') return null;
  if (rd !== 'met') return x;
  // Ngày mệt: mỗi bài một hiệp, bớt bài cuối, đi bộ ngắn lại.
  return {
    ...x,
    n: x.n + ', bản nhẹ',
    ex: (x.ex.length > 3 ? x.ex.slice(0, -1) : x.ex).map((e) => ({ ...e, sets: 1, ...(e.sec >= 600 ? { sec: 600 } : {}) })),
  };
}
// Áp dụng các bài người dùng đã đổi trong ngày, bỏ qua nếu hồ sơ mới không cho phép.
function plan0(s) {
  const x = plan1(s),
    xs = day(s).xs;
  if (!x || !xs || gated()) return x;
  const no = banned(),
    st = level(s),
    used = new Set(x.ex.map((e) => e.id));
  return {
    ...x,
    ex: x.ex.map((e) => {
      const to = xs[e.id];
      if (!to || no.has(to) || used.has(to)) return e;
      used.add(to);
      return { ...(e.sec >= 600 ? { ...e, id: to } : dose(to, st)), o: e.id };
    }),
  };
}
// Những bài cùng nhóm cơ có thể thay cho bài đang xếp.
function alts(s, id) {
  if (gated() || id === 'balance') return [];
  const x = session(s),
    e = x?.ex.find((v) => v.id === id),
    from = e?.o || id,
    here = new Set((x?.ex || []).map((v) => v.id)),
    no = banned(),
    easy = level(s) < 2;
  if (e?.sec >= 600) return ['walk', 'bike'].filter((k) => k !== id && (k !== 'bike' || P.pl === 'gym'));
  const g = groupOf(id),
    near = { nguc: ['tay'], tay: ['nguc'], lung: ['tay'], chan: ['mong'], mong: ['chan'], bung: [], tim: ['bung'] }[g] || [],
    ok = (k) =>
      k === from ||
      (!no.has(k) &&
        !here.has(k) &&
        k !== 'walk' &&
        k !== 'bike' &&
        k !== 'balance' &&
        (P.pl === 'gym' || !GYM_ONLY.includes(k)) &&
        (!(easy || gentle()) || !HARD.includes(k)));
  const a = GR[g][1].filter((k) => k !== id && ok(k)),
    b = near.flatMap((n) => GR[n][1]).filter((k) => k !== id && ok(k));
  return [...new Set([...(e?.o ? [e.o] : []), ...a, ...(a.length < 3 ? b : [])])].slice(0, 6);
}
const warm = () => (gated() ? [{ id: 'march', sec: 180, sets: 1, wu: 1 }] : [{ id: 'march', sec: 120, sets: 1, wu: 1 }, ...(banned().has('armswing') ? [] : [{ id: 'armswing', sec: 60, sets: 1, wu: 1 }])]);
// Giãn cơ cuối buổi, chọn tối đa 4 động tác hợp với hồ sơ.
const cool = () =>
  gated()
    ? []
    : GR.gian[1]
        .filter((k) => !banned().has(k))
        .slice(0, gentle() ? 3 : 4)
        .concat('s_breath')
        .filter((k, i, a) => a.indexOf(k) === i)
        .map((id) => ({ id, sec: X[id].per ? 60 : 30, sets: 1, cd: 1 }));
function plan1(s) {
  if (s < P.start) return null;
  const w = week(s),
    i = P.wd.indexOf(wdi(s)),
    walk = (m) => ({ id: 'walk', sec: m * 60, sets: 1 });
  if (i < 0) return null;
  if (gated()) return { n: 'Đi bộ nhẹ', k: 'w', ex: [{ id: 'easywalk', sec: 600, sets: 1 }] };
  const step = level(s),
    c = P.wd.length;
  if (c > 3 && i % 2)
    return {
      n: 'Tim phổi và bụng',
      k: 'c',
      ex: [
        walk(Math.min(35, (gentle() ? 15 : 20) + 5 * Math.floor(step / 3))),
        ...pickEx(
          step < 2 || !(w % 3) ? ['deadbug', 'birddog'] : gentle() ? ['sitbox', 'sitknee'] : w % 3 === 1 ? ['boxing', 'highknee', 'deadbug'] : ['crunch', 'superman'],
          2,
        ).map((id) => dose(id, step)),
      ],
    };
  const o = c > 3 ? i / 2 + w * Math.ceil(c / 2) : w * c + i,
    pool = gentle() ? [...SETS[P.pl].slice(0, 2), SETS['g' + P.pl]] : SETS[P.pl],
    B = o % (step < 2 ? 2 : pool.length);
  return { n: 'Toàn thân, buổi ' + 'ABCD'[B], k: 's', ex: pickEx(pool[B], 4).map((x) => dose(x, step)) };
}
function dose(id, step) {
  let s = step;
  if (LADDER[id]) {
    const l = LADDER[id],
      cut = id === 'push' ? [0, 4, 10] : [0, 6];
    let i = 0;
    while (i + 1 < l.length && step >= cut[i + 1] && !gentle() && !has('bau')) i++;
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
      : `${e.sets} hiệp × ${e.sec} giây${X[e.id].per ? ' ' + X[e.id].per : ''}`
    : `${e.sets} hiệp × ${e.reps} lần${X[e.id].per ? ' ' + X[e.id].per : ''}`;
const mins = (s) =>
  Math.round(
    (360 +
      s.ex.reduce(
        (a, e) =>
          a + e.sets * ((e.sec ? e.sec * (X[e.id].per ? 2 : 1) : e.reps * (X[e.id].per ? 7 : 4)) + (e.sec >= 600 ? 0 : 55)),
        0,
      )) /
      60,
  );
const steps = (s) =>
  Math.min(
    gentle() || gated() ? 6000 : 9000,
    (gentle() || gated() ? 3000 : 5000) + Math.floor(week(s) / 2) * 500 + (P.job > 1.3 ? 1000 : 0),
  );
const done = (s) => !!day(s).fb || !!day(s).ok;
function tagsOut(m) {
  return m[1].every(([k]) => {
    const t = I[k][3],
      a = P.av || [];
    if (a.includes('chay') && MEAT.includes(k)) return false;
    return !t || !a.includes(t);
  });
}
const isAway = (sl) => sl !== 's' && (P.eat === 'ngoai' || (P.eat === 'ca' && sl !== 'd'));
const menu = (sl) => (isAway(sl) ? MO : M)[sl].filter(tagsOut);
const base = (s) => diff('2026-01-01', s),
  mod = (a, n) => ((a % n) + n) % n;
function meal(s, sl) {
  const list = menu(sl);
  if (!list.length) return null;
  return { ...cook(list[mod(base(s) + ((day(s).sw || {})[sl] || 0), list.length)], sl), many: list.length > 1 };
}
// Chỉnh khẩu phần của một món cho khớp mức ăn của người dùng.
function cook(m, sl) {
  const away = isAway(sl),
    { k, pro } = nutr(),
    aim = k * SL[sl][1],
    it = m[1].map((x) => [...x]),
    pf = away ? 1 : clamp(pro / 100, 0.7, 1.5);
  if (sl !== 's')
    it.forEach((x) => {
      if (PRO.includes(x[0]) && x[0] !== 'trung') x[1] = Math.round((x[1] * pf) / 10) * 10;
    });
  const sum = () => it.reduce((a, [i, g]) => a + (I[i][1] * g) / 100, 0),
    z = it.find((x) => STAR.includes(x[0]));
  if (z && sl !== 's') {
    const base = z[1],
      g = z[1] + ((aim - sum()) / I[z[0]][1]) * 100;
    z[1] = Math.max(10, Math.round(clamp(g, base * 0.6, base * (away ? 1.6 : 2)) / 5) * 5);
  }
  return {
    n: m[0],
    how: m[2],
    away,
    it,
    kcal: Math.round(sum() / 5) * 5,
    pro: Math.round(it.reduce((a, [i, g]) => a + (I[i][2] * g) / 100, 0)),
  };
}
const amt = ([k, g]) =>
  k === 'gao' || k === 'lut'
    ? `cơm nấu từ ${g} g gạo${k === 'lut' ? ' lứt' : ''} (khoảng ${vn(Math.round((g / 60) * 2) / 2 || 0.5, 1)} bát)`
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

/* ---------- Bài học 14 ngày cho người mới. Số 1 ở cuối: ẩn với người từng rối loạn ăn uống. ---------- */
const LESSONS = [
  [
    'Vì sao cân nặng giảm',
    'Cân nặng giảm khi trong nhiều tuần bạn ăn ít hơn mức cơ thể dùng. Không có món ăn hay bài tập nào đốt mỡ thần kỳ. Ăn vừa đủ lo phần giảm cân, tập luyện giúp giữ cơ và khoẻ hơn.',
    'Xem mục Ăn để biết một ngày của bạn trông thế nào.',
    1,
  ],
  [
    'Chia đĩa ăn thật đơn giản',
    'Lấy một đĩa: nửa đĩa là rau, một phần tư là thịt, cá, trứng hoặc đậu, một phần tư là cơm hoặc bún. Cách này dùng được ở mọi nơi mà không cần cân đo.',
    'Thử chia đĩa như vậy ở bữa kế tiếp.',
  ],
  [
    'Đo khẩu phần bằng bàn tay',
    'Mỗi bữa chính: đạm bằng lòng bàn tay, cơm bằng một nắm tay, rau bằng hai nắm tay, dầu mỡ bằng một đốt ngón cái.',
    'So bữa trưa hôm nay với bàn tay của bạn.',
  ],
  [
    'Đồ uống có đường',
    'Nước ngọt, trà sữa, cà phê sữa có nhiều đường nhưng không làm bạn no. Đây thường là chỗ dễ thay đổi nhất.',
    'Đổi một ly có đường hôm nay sang nước lọc hoặc trà không đường.',
  ],
  [
    'Cân thế nào cho đúng',
    'Cân buổi sáng, sau khi đi vệ sinh, trước khi ăn, 2 đến 3 lần mỗi tuần. Số cân lên xuống khoảng 1 kg trong ngày là do nước và thức ăn. Hãy nhìn đường xu hướng.',
    'Chọn 2 buổi sáng cố định trong tuần để cân.',
    1,
  ],
  [
    'Tập đúng quan trọng hơn tập nhiều',
    'Làm chậm, thở đều, dừng khi còn sức làm thêm 2 đến 3 lần. Mỏi cơ là bình thường, đau nhói ở khớp thì không.',
    'Xem lại hình động tác của buổi tập tới.',
  ],
  [
    'Đạm giúp no lâu',
    'Thịt nạc, cá, trứng, đậu phụ, sữa giúp bạn no lâu và giữ cơ. Mỗi bữa nên có một phần.',
    'Thêm một phần đạm vào bữa sáng ngày mai.',
  ],
  [
    'Đi bộ là vũ khí âm thầm',
    'Đi bộ dễ làm, ít mệt và cộng dồn cả ngày. Chia nhỏ 10 phút sau mỗi bữa vẫn có ích.',
    'Đi bộ 10 phút sau bữa tối.',
  ],
  [
    'Ngủ để đỡ thèm ăn',
    'Thiếu ngủ làm bạn đói hơn và thèm đồ ngọt hơn. Người lớn nên ngủ ít nhất 7 giờ.',
    'Đặt giờ tắt màn hình trước khi ngủ 30 phút.',
  ],
  [
    'Đói thật hay buồn miệng',
    'Đói thật đến từ từ và món gì cũng ăn được. Buồn miệng đến nhanh và chỉ thèm một món. Đói thật thì cứ ăn.',
    'Lần tới muốn ăn vặt, chờ 10 phút rồi hỏi lại mình.',
  ],
  [
    'Ăn ngoài vẫn ổn',
    'Chọn món luộc, hấp, nướng, món nước. Thêm rau, bớt nước béo và nước sốt, bỏ da. Không cần món hoàn hảo, chỉ cần món tốt hơn.',
    'Chọn sẵn 2 quán gần bạn có món phù hợp.',
  ],
  [
    'Lỡ một bữa thì sao',
    'Một bữa ăn nhiều không làm hỏng cả tuần. Nhịn bù hay tập bù thường khiến bạn bỏ cuộc. Chỉ cần quay lại ở bữa kế tiếp.',
    'Tự nhắc: bữa kế tiếp là cơ hội mới.',
  ],
  [
    'Khi cân nặng đứng yên',
    'Đứng yên 1 đến 2 tuần là chuyện thường. Trước khi ăn ít hơn, hãy xem lại đồ uống, dầu mỡ, món ăn thêm và số bước chân.',
    'Mở mục Tiến độ để đọc nhận xét của PT.',
    1,
  ],
  [
    'Biến thành thói quen',
    'Gắn việc mới vào việc đã có: pha cà phê xong thì tập, ăn tối xong thì đi bộ. Mức vừa sức mà đều sẽ tốt hơn mức nặng rồi bỏ.',
    'Viết ra một câu: Sau khi ..., tôi sẽ ...',
  ],
];
const lessons = () => LESSONS.filter((x) => !(x[3] && noK()));
const learned = (s) => Object.keys(D).filter((k) => k < s && D[k].ls).length;

/* Nhìn lại một tuần và chọn đúng một việc để tập trung. */
function weekly(m) {
  const ds = [0, 1, 2, 3, 4, 5, 6].map((i) => add(m, i)).filter((s) => s >= P.start && s <= today()),
    plan = ds.filter((s) => session(s) || done(s)).length,
    did = ds.filter(done).length,
    kg = ds.filter((s) => D[s]?.kg).length,
    food = ds.filter((s) => D[s]?.ate || D[s]?.ex).length,
    st = ds.map((s) => D[s]?.st).filter(Boolean),
    avg = st.length ? Math.round(st.reduce((a, b) => a + b) / st.length) : 0;
  let f = 'Bạn đang làm rất đều. Tuần này giữ nguyên nhịp.';
  if (plan && did < plan / 2)
    f =
      P.wd.length > 2
        ? 'Tuần rồi khó sắp xếp buổi tập. Hãy vào Hồ sơ bớt một ngày tập, ít mà đều sẽ tốt hơn.'
        : 'Tuần này chỉ cần bắt đầu 5 phút mỗi buổi. Làm được 5 phút rồi hãy quyết định tập tiếp.';
  else if (food < 3 && !noK()) f = 'Tuần này hãy đánh dấu bữa ăn ít nhất 4 ngày, để PT biết bạn đang ăn thế nào.';
  else if (kg < 2 && !noK()) f = 'Tuần này hãy cân 2 buổi sáng, để PT đọc được xu hướng.';
  else if (!avg || avg < steps(today()) * 0.8) f = 'Tuần này thêm 10 phút đi bộ sau bữa tối và ghi lại số bước.';
  return { plan, did, kg, food, avg, f, n: ds.length };
}
