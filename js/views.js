/* ---------- Giao diện ---------- */
function render() {
  const a = $('#app'),
    y = scrollY;
  $('#nav').hidden = !P || editing || !!play;
  if (!P || editing) {
    a.innerHTML = vForm();
    condOk();
    return;
  }
  if (play) {
    a.innerHTML = vPlay();
    return;
  }
  for (const n of document.querySelectorAll('nav a'))
    n.getAttribute('href') === '#' + tab ? n.setAttribute('aria-current', 'page') : n.removeAttribute('aria-current');
  a.innerHTML = { 'hom-nay': vToday, tap: vTrain, an: vEat, 'tien-do': vProg, 'hoi-pt': vChat }[tab]();
  scrollTo(0, y);
  if (tab === 'tien-do') draw();
}
const opt = (n, o, v, t = 'radio') =>
  `<div class="chips">${o
    .map(
      ([k, l]) =>
        `<label><input type="${t}" id="${n}-${k}" name="${n}" value="${k}" ${
          []
            .concat(v ?? [])
            .map(String)
            .includes(String(k))
            ? 'checked'
            : ''
        }>${l}</label>`,
    )
    .join('')}</div>`;
function vForm() {
  const f = draft || P || { wd: [0, 2, 4], pl: 'nha', lv: 'moi', pace: 400, job: 1.2, av: [], hc: [] };
  const n = (id, l, ph, u) =>
    `<label class="f" for="${id}">${l}<input id="${id}" name="${id}" inputmode="decimal" autocomplete="off" placeholder="${ph}" value="${esc(f[id] ?? '')}"></label>`;
  return `<div class="blue hero"><div class="w"><div class="tx"><h1>${P ? 'Hồ sơ của bạn' : 'Bạn muốn giảm cân, để PT lo phần còn lại'}</h1><p>${P ? 'Sửa thông tin, lịch tập và thực đơn sẽ tự tính lại. Nhật ký cũ vẫn giữ nguyên.' : 'Trả lời vài câu dưới đây, mất khoảng 2 phút. Bạn sẽ có ngay lịch tập từng ngày, thực đơn món Việt và mục tiêu calo của riêng mình.'}</p></div>${fig('squat', 1)}</div></div>
<div class="w sec"><form id="pf" novalidate>
<fieldset><legend>Cơ thể</legend><div class="g3">${n('cm', 'Chiều cao (cm)', 'vd 165')}${n('kg', 'Cân nặng hiện tại (kg)', 'vd 72')}${n('goal', 'Mục tiêu (kg)', 'vd 64')}${n('age', 'Tuổi', 'vd 28')}</div>
<p class="soft">Giới tính sinh học, dùng cho công thức tính calo</p>${opt(
    'sex',
    [
      ['nam', 'Nam'],
      ['nu', 'Nữ'],
    ],
    f.sex,
  )}
<label class="f" for="job">Công việc hằng ngày<select id="job" name="job">${[
    [1.2, 'Ngồi nhiều, văn phòng hoặc học tập'],
    [1.375, 'Đi lại vừa phải'],
    [1.55, 'Đứng hoặc vận động nhiều'],
  ]
    .map(([k, l]) => `<option value="${k}" ${+f.job === k ? 'selected' : ''}>${l}</option>`)
    .join('')}</select></label></fieldset>
<fieldset><legend>Tập luyện</legend>${opt(
    'pl',
    [
      ['nha', 'Tập ở nhà'],
      ['gym', 'Tập ở phòng gym'],
    ],
    f.pl,
  )}${opt(
    'lv',
    [
      ['moi', 'Mới bắt đầu'],
      ['quen', 'Đã tập đều vài tháng'],
    ],
    f.lv,
  )}<p class="soft">Ngày tập trong tuần, chọn từ 2 đến 5 ngày</p>${opt(
    'wd',
    WD.map((w, i) => [i, w]),
    f.wd,
    'checkbox',
  )}</fieldset>
<fieldset><legend>Ăn uống</legend><p class="soft">Tốc độ giảm</p>${opt(
    'pace',
    [
      [250, 'Nhẹ nhàng, dễ duy trì'],
      [400, 'Vừa phải'],
      [550, 'Nhanh hơn, cần kỷ luật'],
    ],
    f.pace,
  )}<p class="soft">Bạn không ăn được hoặc bị dị ứng gì?</p>${opt(
    'av',
    [
      ['chay', 'Ăn chay'],
      ['heo', 'Thịt heo'],
      ['bo', 'Thịt bò'],
      ['hs', 'Hải sản'],
      ['trung', 'Trứng'],
      ['sua', 'Sữa'],
      ['dn', 'Đậu nành'],
      ['lac', 'Đậu phộng'],
    ],
    f.av,
    'checkbox',
  )}</fieldset>
<fieldset><legend>Sức khoẻ</legend><p class="soft">Chọn những gì đúng với bạn, bỏ trống nếu không có</p>${opt(
    'hc',
    [
      ['goi', 'Đau gối'],
      ['lung', 'Đau lưng'],
      ['vai', 'Đau vai'],
      ['tim', 'Tim mạch, huyết áp, hay đau ngực hoặc ngất'],
      ['td', 'Tiểu đường đang dùng thuốc'],
      ['bau', 'Mang thai hoặc mới sinh'],
      ['ed', 'Từng bị rối loạn ăn uống'],
    ],
    f.hc,
    'checkbox',
  )}
<div id="okb" class="chips" hidden><label><input type="checkbox" id="ok" name="ok" ${f.ok ? 'checked' : ''}>Bác sĩ đã đồng ý cho tôi tập và ăn theo kế hoạch</label></div></fieldset>
<p class="err" id="ferr" role="alert"></p><div class="row"><button class="pri">${P ? 'Lưu và tính lại' : 'Tạo kế hoạch của tôi'}</button>${P ? '<button type="button" data-a="cancel">Huỷ</button>' : ''}</div>
<p class="soft">Web đưa ra hướng dẫn chung cho người khoẻ mạnh, không thay thế bác sĩ. Dữ liệu của bạn chỉ nằm trong trình duyệt này và không được gửi đi đâu.</p></form>${vData()}</div>`;
}
function vData() {
  return `<div class="stk" style="margin-top:36px"><h2>Sao lưu dữ liệu</h2><p class="soft">${P ? 'Xoá dữ liệu trình duyệt hoặc đổi máy sẽ mất nhật ký. Thỉnh thoảng hãy tải một bản sao lưu về.' : 'Bạn đã dùng trang này ở máy khác? Hãy mở tệp sao lưu để tiếp tục.'}</p><div class="row">${P ? '<button data-a="backup">Tải bản sao lưu</button>' : ''}<label class="btn" for="rf">Mở tệp sao lưu<input id="rf" type="file" accept="application/json,.json" class="vh"></label>${P ? `<button class="txt err" data-a="wipe">${wipeAsk ? 'Bấm lần nữa để xoá hết' : 'Xoá toàn bộ dữ liệu'}</button>` : ''}</div></div>`;
}
function readForm() {
  const f = new FormData($('#pf')),
    g = (k) => f.get(k),
    o = {};
  for (const k of ['cm', 'kg', 'goal', 'age']) o[k] = g(k);
  return {
    ...o,
    sex: g('sex'),
    job: +g('job'),
    pl: g('pl'),
    lv: g('lv'),
    pace: +g('pace'),
    wd: f.getAll('wd').map(Number),
    av: f.getAll('av'),
    hc: f.getAll('hc'),
    ok: !!g('ok'),
  };
}
function condOk() {
  const b = $('#okb');
  if (b) b.hidden = !['tim', 'td', 'bau'].some((k) => $('#hc-' + k).checked);
}
function submit() {
  const f = readForm();
  for (const k of ['cm', 'kg', 'goal', 'age']) f[k] = num(f[k]);
  const e = !(f.cm >= 120 && f.cm <= 220)
    ? ['cm', 'Chiều cao cần từ 120 đến 220 cm.']
    : !(f.kg >= 30 && f.kg <= 250)
      ? ['kg', 'Cân nặng cần từ 30 đến 250 kg.']
      : !(f.age >= 13 && f.age <= 90)
        ? ['age', 'Tuổi cần từ 13 đến 90.']
        : !f.sex
          ? ['sex-nam', 'Hãy chọn giới tính để tính calo.']
          : !(f.goal >= 30 && f.goal <= f.kg)
            ? ['goal', 'Cân nặng mục tiêu cần nhỏ hơn hoặc bằng cân nặng hiện tại.']
            : bmi(f.goal, f.cm) < 18.5 && f.goal < f.kg
              ? [
                  'goal',
                  `Mục tiêu này thấp hơn mức khoẻ mạnh. Với chiều cao của bạn, hãy đặt từ ${vn(Math.ceil(18.5 * (f.cm / 100) ** 2 * 10) / 10, 1)} kg trở lên.`,
                ]
              : f.wd.length < 2 || f.wd.length > 5
                ? ['wd-0', 'Hãy chọn từ 2 đến 5 ngày tập.']
                : null;
  if (e) {
    $('#ferr').textContent = e[1];
    $('#' + e[0]).focus();
    return;
  }
  const old = P,
    t = today();
  P = { ...f, start: old?.start || t, kg0: old?.kg0 || f.kg, kadj: old?.kadj || 0 };
  if (!old || old.kg !== f.kg)
    setDay(t, (d) => {
      d.kg = f.kg;
    });
  save();
  draft = null;
  editing = false;
  tab = 'hom-nay';
  if (location.hash) history.replaceState(null, '', '#hom-nay');
  render();
  scrollTo(0, 0);
}

function vToday() {
  const s = today(),
    x = session(s),
    n = nutr(),
    d = day(s),
    e = eaten(s),
    nx = [1, 2, 3, 4, 5, 6, 7].map((i) => add(s, i)).find((k) => session(k)),
    k = curKg();
  return `<div class="blue hero"><div class="w"><div class="tx"><p>${WDL[wdi(s)]}, ${dm(s)}. Tuần ${week(s) + 1}</p><h1>${x ? (done(s) ? 'Bạn đã tập xong hôm nay' : `Hôm nay tập ${mins(x)} phút`) : 'Hôm nay nghỉ tập, đi bộ nhẹ'}</h1><p>${x ? `${x.n}: ${x.ex.map((e) => X[e.id].n.toLowerCase()).join(', ')}.` : `Cơ bắp cần ngày nghỉ để hồi phục. Buổi tập kế tiếp là ${WDL[wdi(nx)].toLowerCase()}, ${dm(nx)}.`}</p>${x ? `<div class="row"><button class="go" data-a="play">${done(s) ? 'Tập lại' : Object.keys(d.sets || {}).length ? 'Tập tiếp' : 'Bắt đầu tập'}</button><button class="ghost" data-a="tab" data-v="tap">Xem động tác</button></div>` : ''}</div>${fig(x ? x.ex[0].id : 'walk', 1)}</div></div>
<div class="w sec two"><div class="stk"><h2>Ăn hôm nay</h2>${n.h ? `<div class="note warn">${n.h}</div>` : ''}${noK() ? '' : `<div class="row sp"><span class="num">${vn(e)} kcal</span><span class="soft">trên ${vn(n.k)} kcal</span></div><div class="bar"><i style="width:${Math.min(100, (e / n.k) * 100)}%"></i></div><p class="soft">${e > n.k * 1.1 ? 'Hôm nay ăn dư một chút. Không cần nhịn bù, ngày mai quay lại nhịp cũ là được.' : `Mục tiêu đạm khoảng ${n.pro} g.`}</p>`}
<div>${Object.keys(SL)
    .map((k) => {
      const m = meal(s, k),
        on = (d.ate || {})[k] != null;
      return m
        ? `<label class="li" style="grid-template-columns:auto 1fr auto;gap:12px;align-items:center"><input type="checkbox" id="ate-${k}" data-c="ate" data-v="${k}" ${on ? 'checked' : ''}><span>${SL[k][0]}: <b>${m.n}</b></span><span class="soft">${noK() ? '' : vn(m.kcal) + ' kcal'}</span></label>`
        : '';
    })
    .join('')}</div><button class="txt" style="justify-self:start" data-a="tab" data-v="an">Xem cách nấu và đổi món</button></div>
<div class="stk"><h2>Ghi nhanh</h2><form id="qk" style="gap:14px"><div class="row" style="flex-wrap:nowrap;align-items:end"><label class="f" for="qkg" style="flex:1">Cân nặng sáng nay (kg)<input id="qkg" inputmode="decimal" autocomplete="off" placeholder="gần nhất ${vn(k, 1)}" value="${d.kg ? String(d.kg).replace('.', ',') : ''}"></label></div><label class="f" for="qst">Số bước chân, mục tiêu ${vn(steps(s))}<input id="qst" inputmode="numeric" autocomplete="off" placeholder="xem trên điện thoại" value="${d.st || ''}"></label><button class="pri" style="justify-self:start">Lưu</button></form>
${d.st ? `<div class="bar"><i style="width:${Math.min(100, (d.st / steps(s)) * 100)}%"></i></div><p class="soft">${d.st >= steps(s) ? 'Đủ bước cho hôm nay.' : `Còn ${vn(steps(s) - d.st)} bước, khoảng ${Math.ceil((steps(s) - d.st) / 100)} phút đi bộ.`}</p>` : ''}
<div class="note"><h3>Lời nhắc của PT</h3><p>${TIPS[diff('2026-01-01', s) % TIPS.length]}</p></div><button class="mset" data-a="edit">Sửa hồ sơ</button></div></div>`;
}
const TIPS = [
  'Ăn rau trước, đạm sau, cơm cuối cùng. Bạn sẽ no sớm hơn mà không cần nhịn.',
  'Cân vào buổi sáng, sau khi đi vệ sinh. Cân nặng dao động 1 kg trong ngày là bình thường, hãy nhìn xu hướng.',
  'Nước ngọt và trà sữa là chỗ dễ cắt nhất. Thử đổi sang nước lọc hoặc trà không đường.',
  'Lỡ một buổi thì tập buổi kế tiếp, không cần tập bù gấp đôi.',
  'Ngủ đủ 7 giờ giúp bạn đỡ thèm ăn vặt ngày hôm sau.',
  'Khó nhất là bắt đầu. Hãy tự hứa chỉ tập 5 phút, rồi quyết định có tập tiếp không.',
  'Đi ăn ngoài thì chọn món nước hoặc món luộc, xin thêm rau và để lại nước béo.',
  'Đi bộ 10 phút sau bữa ăn là cách cộng bước chân dễ nhất trong ngày.',
  'Dừng ăn khi no khoảng tám phần. Ăn chậm 15 đến 20 phút để kịp cảm thấy no.',
];

function vTrain() {
  const m = monday(sel),
    x = session(sel),
    t = today();
  return `<div class="w sec stk"><div class="row sp"><h1>Lịch tập</h1><div class="row"><button data-a="wk" data-v="-7">Tuần trước</button><button data-a="wk" data-v="7">Tuần sau</button></div></div>
<div class="week">${WD.map((w, i) => {
    const s = add(m, i),
      y = session(s);
    return `<button data-a="sel" data-v="${s}" class="${s === sel ? 'on' : ''} ${done(s) ? 'dn' : ''}" aria-pressed="${s === sel}">${w}<b>${+s.slice(8)}</b><span>${y ? { s: 'Sức', c: 'Tim', w: 'Đi bộ' }[y.k] : 'Nghỉ'}</span></button>`;
  }).join('')}</div>
<div class="row sp"><div><h2>${x ? x.n : 'Ngày nghỉ'}</h2><p class="soft">${WDL[wdi(sel)]}, ${dm(sel)}, tuần ${week(sel) + 1}. ${x ? `Khoảng ${mins(x)} phút, gồm cả khởi động và nghỉ giữa hiệp.` : `Đi bộ thoải mái đủ ${vn(steps(sel))} bước.`}</p></div>${x && sel === t ? '<button class="go" data-a="play">Bắt đầu tập</button>' : x && sel < t && !done(sel) ? '<button data-a="mark">Đánh dấu đã tập</button>' : ''}</div>
${
  x
    ? `<div class="exs">${x.ex
        .map((e) => {
          const y = X[e.id];
          return `<div class="ex">${fig(e.id)}<h3>${y.n}</h3><p><b>${dtext(e)}</b></p><p class="soft">${y.m}. ${y.c[0]}.</p></div>`;
        })
        .join('')}</div>`
    : ''
}
<div class="two" style="margin-top:12px"><div class="note"><h3>Độ khó tự tăng</h3><p>Sau mỗi buổi bạn cho biết dễ, vừa hay nặng. PT sẽ thêm số lần, thêm hiệp hoặc đổi sang động tác khó hơn. Nếu thấy nặng, buổi sau sẽ nhẹ lại.</p></div><div class="note"><h3>Dừng tập ngay khi</h3><p>Đau ngực, chóng mặt, khó thở bất thường hoặc đau nhói ở khớp. Đau ngực không dứt thì gọi 115.</p></div></div></div>`;
}

/* chế độ tập */
function plist() {
  const x = session(today());
  return [{ id: 'march', sec: 180, sets: 1, wu: 1 }, ...(x?.ex || [])];
}
function startPlay() {
  const L = plist(),
    S = day(today()).sets || {};
  let i = 0;
  if (Object.keys(S).length) {
    i = L.findIndex((e, j) => j && (S[e.id] || 0) < e.sets);
    if (i < 0) i = 0;
  }
  play = { i, end: 0, k: '' };
  render();
  scrollTo(0, 0);
}
function lastLoad(id) {
  for (const k of Object.keys(D).sort().reverse()) if (k < today() && D[k].ld?.[id]) return D[k].ld[id];
}
function vPlay() {
  const L = plist();
  if (play.i >= L.length)
    return `<div class="blue play"><div class="w">${fig('press', 1)}<div class="stk"><h1>Xong buổi tập</h1><p>Thả lỏng 3 phút: cúi người chạm mũi chân, kéo gót ra sau, dang tay mở ngực. Mỗi động tác giữ 30 giây.</p><h3>Buổi này với bạn thế nào?</h3><div class="row"><button class="go" data-a="fb" data-v="de">Dễ</button><button class="go" data-a="fb" data-v="vua">Vừa sức</button><button class="go" data-a="fb" data-v="nang">Nặng quá</button></div><button class="ghost" style="justify-self:start" data-a="prev">Quay lại</button></div></div></div>`;
  const e = L[play.i],
    x = X[e.id],
    d = day(today()),
    n = (d.sets || {})[e.id] || 0,
    ll = x.w && lastLoad(e.id);
  return `<div class="blue play"><div class="w">${fig(e.id, 1)}<div class="stk"><div class="row sp"><span>${e.wu ? 'Khởi động' : `Bài ${play.i} trên ${L.length - 1}`}</span><button class="ghost" data-a="quit">Thoát</button></div><h1>${x.n}</h1><p style="font-size:20px;font-weight:600">${e.wu ? '3 phút, tăng nhịp dần' : dtext(e)}</p>
<div class="row" id="ck" ${play.end ? '' : 'hidden'}><span class="clock" id="clk"></span><span id="ckl">${play.k === 'r' ? 'Nghỉ, thở sâu' : 'Đang tập'}</span><button class="ghost" data-a="skip">Bỏ qua</button></div>
${e.sec && !play.end && (e.wu || n < e.sets) ? `<button class="go" style="justify-self:start" data-a="timer">Bấm giờ ${e.sec >= 60 ? vn(e.sec / 60, 1) + ' phút' : e.sec + ' giây'}</button>` : ''}
${e.wu ? '' : `<div class="sets">${Array.from({ length: e.sets }, (_, i) => `<button data-a="set" data-v="${i + 1}" class="${i < n ? 'ok' : ''}" aria-label="Hiệp ${i + 1}" aria-pressed="${i < n}">${i < n ? '✓' : i + 1}</button>`).join('')}</div><p>${n < e.sets ? 'Chạm vào vòng tròn khi xong mỗi hiệp.' : 'Đủ hiệp rồi, sang bài kế tiếp.'}</p>`}
${x.w && !e.wu ? `<label class="f" for="ld">Mức tạ hôm nay (kg)<input id="ld" data-c="ld" data-v="${e.id}" inputmode="decimal" autocomplete="off" value="${d.ld?.[e.id] ?? ''}" placeholder="${ll ? 'lần trước ' + vn(ll, 1) : 'chọn nhẹ trước'}"></label><p>Chọn mức mà xong hiệp bạn vẫn còn sức làm thêm 2 đến 3 lần.</p>` : ''}
<ul>${x.c.map((c) => `<li>${c}</li>`).join('')}<li>Tránh: ${x.e.toLowerCase()}</li></ul>
<div class="row">${play.i ? '<button class="ghost" data-a="prev">Bài trước</button>' : ''}<button class="go" data-a="next">${play.i === L.length - 1 ? 'Kết thúc' : 'Bài tiếp theo'}</button></div></div></div></div>`;
}
function clock() {
  if (!play?.end) return;
  const r = Math.ceil((play.end - Date.now()) / 1000),
    c = $('#clk');
  if (r > 0) {
    if (c) c.textContent = Math.floor(r / 60) + ':' + pad(r % 60);
    return;
  }
  const k = play.k,
    e = plist()[play.i];
  play.end = 0;
  play.k = '';
  try {
    navigator.vibrate?.(300);
  } catch {}
  if (k === 'w' && !e.wu) addSet(e);
  else if (k === 'w') {
    play.i++;
    render();
  } else {
    toast('Hết giờ nghỉ, vào hiệp tiếp theo.');
    render();
  }
  clock();
}
function addSet(e, v) {
  const n = (day(today()).sets || {})[e.id] || 0,
    to = v ? (v === n ? n - 1 : v) : n + 1;
  setDay(today(), (d) => {
    d.sets = { ...d.sets, [e.id]: to };
  });
  if (to > n && to < e.sets) {
    play.end = Date.now() + 60e3;
    play.k = 'r';
  } else {
    play.end = 0;
    play.k = '';
  }
  render();
  clock();
}

function vEat() {
  const s = today(),
    n = nutr(),
    d = day(s),
    K = Object.keys(SL),
    ms = K.map((k) => meal(s, k));
  const tot = ms.reduce((a, m) => a + (m?.kcal || 0), 0),
    pr = ms.reduce((a, m) => a + (m?.pro || 0), 0),
    b = {};
  for (let i = 0; i < 3; i++) for (const k of K) for (const [x, g] of meal(add(s, i), k)?.it || []) b[x] = (b[x] || 0) + g;
  return `<div class="w sec stk"><h1>${noK() ? 'Ăn gì hôm nay' : `Hôm nay ăn khoảng ${vn(n.k)} kcal`}</h1><p>${n.h || `Cơ thể bạn tiêu khoảng ${vn(Math.round(n.tdee / 10) * 10)} kcal mỗi ngày. Ăn ít hơn khoảng ${vn(Math.round(n.def / 10) * 10)} kcal để giảm đều mà không kiệt sức.`}</p>${noK() ? '' : `<p class="soft">Thực đơn dưới đây có khoảng ${vn(tot)} kcal và ${pr} g đạm. Mục tiêu đạm là ${n.pro} g${pr < n.pro * 0.85 ? ', bạn có thể thêm một phần thịt nạc, cá, trứng hoặc đậu phụ và bớt cơm' : ''}.</p>`}
<div class="two" style="gap:0 40px">${K.map((k, i) => {
    const m = ms[i];
    return m
      ? `<div class="li"><div class="row sp"><h2>${SL[k][0]}</h2>${m.many ? `<button data-a="swap" data-v="${k}">Đổi món</button>` : ''}</div><h3>${m.n}${noK() ? '' : `, ${vn(m.kcal)} kcal`}</h3><p>${m.it.map(amt).join(', ')}.</p><p class="soft">${m.how}</p></div>`
      : `<div class="li"><h2>${SL[k][0]}</h2><p>Chưa có món hợp với phần bạn kiêng. Hãy hỏi PT để có gợi ý riêng.</p></div>`;
  }).join('')}</div>
<p class="soft">Khối lượng là phần ăn được, cân lúc còn sống (khoai cân lúc chín). Số liệu là ước tính, có thể lệch 10 đến 20%.</p></div>
${
  noK()
    ? ''
    : `<div style="background:var(--pan)"><div class="w sec two"><div class="stk"><h2>Ăn ngoài hoặc ăn thêm</h2><p class="soft">Chạm để cộng vào hôm nay. Số calo mỗi quán có thể khác.</p><div class="row">${OUT.map((o, i) => `<button data-a="out" data-v="${i}">${o[0]}: ${o[1]}</button>`).join('')}</div></div>
<div class="stk"><h2>Món khác</h2><form id="fx" style="gap:12px"><label class="f" for="fn">Tên món<input id="fn" maxlength="120" autocomplete="off" placeholder="vd cơm tấm sườn bì"></label><label class="f" for="fk">Calo<input id="fk" inputmode="numeric" autocomplete="off" placeholder="xem trên bao bì hoặc tra cứu"></label><div class="row"><button class="pri">Thêm</button></div><p class="soft" id="fm" role="status"></p></form>
${(d.ex || []).map((x, i) => `<div class="row sp"><span>${esc(x.n)}, ${vn(x.k)} kcal</span><button class="txt" data-a="rmx" data-v="${i}">Xoá</button></div>`).join('')}<p><b>Đã ăn hôm nay: ${vn(eaten(s))} trên ${vn(n.k)} kcal</b></p></div></div></div>`
}
<div class="w sec stk"><div class="row sp"><h2>Đi chợ cho 3 ngày</h2><button data-a="copy">Chép danh sách</button></div><p id="shop">${Object.entries(
    b,
  )
    .sort((a, c) => c[1] - a[1])
    .map(([k, g]) =>
      k === 'trung' ? `${g / 50} quả trứng gà` : k === 'gao' ? `${g} g gạo` : `${g} g ${I[k][0].replace(' luộc', '')}`,
    )
    .join(', ')}</p>
<p class="soft">Calo nguyên liệu tham khảo <a href="https://tamanhhospital.vn/bang-calo-thuc-pham/">bảng calo thực phẩm của BV Tâm Anh</a>, món ăn ngoài theo <a href="https://asiafitnesstoday.com/?p=6912">Asia Fitness Today</a> và <a href="https://vov.vn/doi-song/mot-bat-pho-bo-co-bao-nhieu-calo-an-the-nao-cho-lanh-manh-post1359828.vov">VOV</a>.</p></div>`;
}

function review() {
  const n = nutr(),
    t = trend(),
    k = curKg();
  if (n.h) return [n.h];
  if (t == null) return ['Hãy cân ít nhất 2 lần mỗi tuần. Sau khoảng 2 tuần, PT sẽ đọc xu hướng và chỉnh mức ăn cho bạn.'];
  const a = vn(Math.abs(t), 1);
  if (t < -Math.max(0.9, k * 0.011))
    return [`Bạn đang giảm khoảng ${a} kg mỗi tuần, hơi nhanh. Nên ăn thêm để giữ cơ và đỡ mệt.`, 100, 'Ăn thêm 100 kcal'];
  if (t > -0.15)
    return n.k - 100 >= n.floor
      ? [
          `Cân nặng gần như đứng yên trong 4 tuần qua. Trước tiên hãy kiểm tra dầu ăn, đồ uống và món ăn thêm đã ghi đủ chưa. Nếu đủ rồi, có thể giảm nhẹ mức ăn.`,
          -100,
          'Giảm 100 kcal',
        ]
      : ['Cân nặng gần như đứng yên, nhưng mức ăn đã ở ngưỡng thấp an toàn. Hãy tăng đi bộ thay vì ăn ít hơn.'];
  return [`Bạn đang giảm khoảng ${a} kg mỗi tuần. Tốc độ này ổn, cứ giữ nguyên.`];
}
function vProg() {
  const w = weights(),
    k = curKg(),
    n = nutr(),
    b = bmi(k, P.cm),
    m = monday(today()),
    ds = WD.map((_, i) => add(m, i)),
    pl = ds.filter((s) => session(s)).length,
    dn = ds.filter(done).length,
    lost = P.kg0 - k,
    left = k - P.goal,
    r = review(),
    wk = n.def ? Math.ceil((left * 7700) / n.def / 7) : 0;
  return `<div class="w sec stk"><h1>${lost > 0.05 ? `Bạn đã giảm ${vn(lost, 1)} kg` : 'Theo dõi cân nặng'}</h1><p>${left > 0 ? `Hiện tại ${vn(k, 1)} kg, còn ${vn(left, 1)} kg tới mục tiêu ${vn(P.goal, 1)} kg.${wk ? ` Theo mức ăn này, ước tính khoảng ${wk} tuần, thực tế thường chậm dần về sau.` : ''}` : `Hiện tại ${vn(k, 1)} kg.`}</p>
<div class="cw" id="cw"><svg id="ch" role="img" aria-label="Biểu đồ cân nặng theo ngày"></svg><div class="tip" id="tip" hidden></div></div>
<div class="two"><div class="stk"><h2>Nhận xét của PT</h2><p>${r[0]}</p>${r[1] ? `<button class="pri" style="justify-self:start" data-a="kadj" data-v="${r[1]}">${r[2]}</button>` : ''}<p class="soft">Mức giảm an toàn thường là khoảng 0,5 đến 1 kg mỗi tuần, theo <a href="https://www.cdc.gov/healthy-weight-growth/losing-weight">CDC</a>.</p></div>
<div class="stk"><h2>Tuần này</h2><p><span class="num">${dn}/${pl}</span> buổi tập đã xong</p><div class="bar"><i style="width:${pl ? Math.min(100, (dn / pl) * 100) : 0}%"></i></div><p>BMI ${vn(b, 1)}. <span class="soft">Với người châu Á, từ 18,5 đến dưới 23 là mức khoẻ mạnh.</span></p></div></div>
<h2>Ghi cân nặng</h2><form id="wf" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));align-items:end;gap:12px;max-width:560px"><label class="f" for="wd8">Ngày<input id="wd8" type="date" max="${today()}" value="${today()}"></label><label class="f" for="wkg">Cân nặng (kg)<input id="wkg" inputmode="decimal" autocomplete="off" placeholder="vd ${vn(k, 1)}"></label><button class="pri">Lưu</button></form>
<details><summary>Các lần cân (${w.length})</summary>${w
    .slice()
    .reverse()
    .map(
      ([s, g]) =>
        `<div class="row sp" style="border-top:1px solid var(--line)"><span>${dm(s)}/${s.slice(0, 4)}: <b>${vn(g, 1)} kg</b></span><button class="txt" data-a="rmw" data-v="${s}">Xoá</button></div>`,
    )
    .join('')}</details></div>`;
}
let pts = [];
function draw() {
  const s = $('#ch');
  if (!s || !s.clientWidth) return;
  const w = weights(),
    W = s.clientWidth,
    H = 260,
    L = 44,
    R = 58,
    T = 22,
    B = 30;
  if (!w.length) {
    s.innerHTML = '';
    return;
  }
  const ys = [...w.map((x) => x[1]), P.goal],
    lo = Math.floor(Math.min(...ys) - 1),
    hi = Math.ceil(Math.max(...ys) + 1),
    d0 = w[0][0],
    sp = Math.max(14, diff(d0, w[w.length - 1][0])),
    x = (d) => L + (diff(d0, d) / sp) * (W - L - R),
    y = (v) => T + ((hi - v) / (hi - lo)) * (H - T - B),
    q = Math.max(1, Math.ceil((hi - lo) / 5));
  pts = w.map((v) => [x(v[0]), y(v[1]), v]);
  let g = '';
  for (let v = lo; v <= hi; v += q)
    g += `<path d="M${L} ${y(v)}H${W - R}" stroke="var(--line)"/><text x="${L - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
  const e = pts[pts.length - 1];
  for (const i of [0, sp])
    g += `<text x="${i ? W - R : L}" y="${H - 8}" text-anchor="${i ? 'end' : 'start'}">${dm(add(d0, i))}</text>`;
  s.innerHTML = `<g fill="var(--soft)" font-size="13">${g}</g><path d="M${L} ${y(P.goal)}H${W - R}" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/><text x="${W - R}" y="${y(P.goal) - 7}" text-anchor="end" font-size="13" fill="var(--ink)">Mục tiêu</text><path id="xh" stroke="var(--soft)" visibility="hidden"/><polyline points="${pts.map((p) => p[0] + ',' + p[1]).join(' ')}" fill="none" stroke="var(--link)" stroke-width="2" stroke-linejoin="round"/>${pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--link)" stroke="var(--bg)" stroke-width="2"/>`).join('')}<text x="${e[0] + 9}" y="${e[1] + 5}" font-size="15" font-weight="600" fill="var(--ink)">${vn(e[2][1], 1)}</text>`;
}
const ro = new ResizeObserver(() => {
  if (tab === 'tien-do' && P && !play && !editing) draw();
});
ro.observe(document.body);
addEventListener('pointermove', (ev) => {
  const t = $('#tip');
  if (!t) return;
  const s = ev.target.closest?.('#cw');
  if (!s || !pts.length) {
    t.hidden = true;
    $('#xh')?.setAttribute('visibility', 'hidden');
    return;
  }
  const r = s.getBoundingClientRect(),
    mx = ev.clientX - r.left,
    p = pts.reduce((a, b) => (Math.abs(b[0] - mx) < Math.abs(a[0] - mx) ? b : a));
  t.hidden = false;
  t.textContent = `${dm(p[2][0])}: ${vn(p[2][1], 1)} kg`;
  t.style.left = clamp(p[0], 56, r.width - 56) + 'px';
  t.style.top = Math.max(44, p[1]) + 'px';
  const h = $('#xh');
  h.setAttribute('d', `M${p[0]} 22V230`);
  h.setAttribute('visibility', 'visible');
});
