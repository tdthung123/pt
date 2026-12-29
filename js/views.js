/* ---------- Giao diện ---------- */
const NAV = [
  ['hom-nay', 'Hôm nay'],
  ['tap', 'Tập'],
  ['an', 'Ăn'],
  ['tien-do', 'Tiến độ'],
  ['hoi-pt', 'Hỏi PT'],
];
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
  $('#nav').innerHTML = `<div class="w"><b class="logo">PT giảm cân</b>${NAV.map(([k, l]) => `<a href="#${k}" ${k === tab ? 'aria-current="page"' : ''}>${ico(k)}<span>${l}</span></a>`).join('')}<button class="ghost" data-a="edit">Hồ sơ</button></div>`;
  a.innerHTML = { 'hom-nay': vToday, tap: vTrain, an: vEat, 'tien-do': vProg, 'hoi-pt': vChat, 'ke-hoach': vPlan }[tab]();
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
const FS = ['Cơ thể', 'Sức khoẻ', 'Tập luyện', 'Ăn uống'];
let stepF = 0;
function vForm() {
  const f = draft || P || { wd: [0, 2, 4], pl: 'nha', lv: 'moi', pace: 250, job: 1.2, av: [], hc: [], eat: 'nau' },
    all = !!P,
    n = (id, l, ph) =>
      `<label class="f" for="${id}">${l}<input id="${id}" name="${id}" inputmode="decimal" autocomplete="off" placeholder="${ph}" value="${esc(f[id] ?? '')}"></label>`,
    fs = (i, html) => `<fieldset ${all || i === stepF ? '' : 'hidden'}><legend>${FS[i]}</legend>${html}</fieldset>`;
  const body = [
    `<div class="g3">${n('cm', 'Chiều cao (cm)', 'vd 165')}${n('kg', 'Cân nặng hiện tại (kg)', 'vd 72')}${n('age', 'Tuổi', 'vd 28')}</div>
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
      .join('')}</select></label>
<div class="g3">${n('goal', 'Cân nặng mục tiêu (kg)', 'để trống cũng được')}</div><p class="soft">Chưa biết nên đặt bao nhiêu? Cứ để trống, PT sẽ chọn một chặng đầu vừa sức cho bạn.</p>`,
    `<p class="soft">Chọn những gì đúng với bạn. Không có gì thì bấm tiếp.</p>${opt('hc', HC, f.hc, 'checkbox')}
<div id="okb" class="note warn" hidden><p>Bạn nên hỏi bác sĩ trước khi đổi cách ăn và tập. Trong lúc chờ, PT chỉ xếp đi bộ nhẹ và giữ mức ăn ổn định.</p><label class="row"><input type="checkbox" id="ok" name="ok" ${f.ok ? 'checked' : ''}><span style="flex:1">Bác sĩ đã đồng ý cho tôi tập và ăn theo kế hoạch</span></label></div>`,
    `<p class="soft">Bạn tập ở đâu? Ở nhà chỉ cần một cái ghế và hai chai nước.</p>${opt(
      'pl',
      [
        ['nha', 'Tập ở nhà'],
        ['gym', 'Tập ở phòng gym'],
      ],
      f.pl,
    )}<p class="soft">Kinh nghiệm</p>${opt(
      'lv',
      [
        ['moi', 'Chưa từng tập hoặc đã bỏ lâu'],
        ['quen', 'Đã tập đều vài tháng'],
      ],
      f.lv,
    )}<p class="soft">Ngày tập trong tuần. Người mới nên chọn 2 hoặc 3 ngày cách nhau.</p>${opt(
      'wd',
      WD.map((w, i) => [i, w]),
      f.wd,
      'checkbox',
    )}`,
    `<p class="soft">Bạn thường ăn thế nào?</p>${opt(
      'eat',
      [
        ['nau', 'Tự nấu hoặc ăn cơm nhà'],
        ['ca', 'Sáng trưa ăn ngoài, tối ăn nhà'],
        ['ngoai', 'Gần như luôn ăn ngoài'],
      ],
      f.eat || 'nau',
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
    )}<p class="soft">Tốc độ giảm. Người mới nên bắt đầu nhẹ nhàng.</p>${opt(
      'pace',
      [
        [250, 'Nhẹ nhàng, dễ duy trì'],
        [400, 'Vừa phải'],
        [550, 'Nhanh hơn, cần kỷ luật'],
      ],
      f.pace,
    )}`,
  ];
  return `<div class="blue hero"><div class="w"><div class="tx"><h1>${all ? 'Hồ sơ của bạn' : stepF ? 'Để PT hiểu bạn hơn' : 'Muốn giảm cân mà chưa biết bắt đầu từ đâu?'}</h1><p>${all ? 'Sửa thông tin, lịch tập và thực đơn sẽ tự tính lại. Nhật ký cũ vẫn giữ nguyên.' : stepF ? 'Câu trả lời giúp PT chọn đúng bài tập, món ăn và tránh những gì không hợp với bạn.' : 'Trả lời 4 nhóm câu hỏi ngắn. PT sẽ xếp cho bạn tập gì, ăn gì và học gì mỗi ngày, rồi tự điều chỉnh theo bạn.'}</p></div>${all || !stepF ? fig('squat', 1) : ''}</div></div>
<div class="w sec"><form id="pf" novalidate>${all ? '' : `<div class="stk" style="gap:8px"><p class="soft">Bước ${stepF + 1} trên ${FS.length}</p><div class="bar"><i style="width:${((stepF + 1) / FS.length) * 100}%"></i></div></div>`}
${body.map((h, i) => fs(i, h)).join('')}
<p class="err" id="ferr" role="alert"></p><div class="row">${!all && stepF ? '<button type="button" data-a="stepb">Quay lại</button>' : ''}<button class="pri">${all ? 'Lưu và tính lại' : stepF < FS.length - 1 ? 'Tiếp tục' : 'Tạo kế hoạch của tôi'}</button>${all ? '<button type="button" data-a="cancel">Huỷ</button>' : ''}</div>
<p class="soft">Web đưa ra hướng dẫn chung, không thay thế bác sĩ. Dữ liệu của bạn chỉ nằm trong trình duyệt này và không được gửi đi đâu.</p></form>${all || !stepF ? vData() : ''}</div>`;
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
    eat: g('eat'),
  };
}
function condOk() {
  const b = $('#okb');
  if (b) b.hidden = !HC.some((x) => x[2] && $('#hc-' + x[0]).checked);
}
function check(f, i) {
  if (i === 0) {
    if (!(f.cm >= 120 && f.cm <= 220)) return ['cm', 'Chiều cao cần từ 120 đến 220 cm.'];
    if (!(f.kg >= 30 && f.kg <= 250)) return ['kg', 'Cân nặng cần từ 30 đến 250 kg.'];
    if (!(f.age >= 13 && f.age <= 90)) return ['age', 'Tuổi cần từ 13 đến 90.'];
    if (!f.sex) return ['sex-nam', 'Hãy chọn giới tính để tính calo.'];
    if (!(f.goal >= 30 && f.goal <= f.kg))
      return ['goal', 'Cân nặng mục tiêu cần nhỏ hơn hoặc bằng cân nặng hiện tại, hoặc để trống.'];
    if (bmi(f.goal, f.cm) < 18.5 && f.goal < f.kg)
      return [
        'goal',
        `Mục tiêu này thấp hơn mức khoẻ mạnh. Với chiều cao của bạn, hãy đặt từ ${vn(Math.ceil(18.5 * (f.cm / 100) ** 2 * 10) / 10, 1)} kg trở lên.`,
      ];
  }
  if (i === 2 && (f.wd.length < 2 || f.wd.length > 5)) return ['wd-0', 'Hãy chọn từ 2 đến 5 ngày tập.'];
}
function submit() {
  const raw = readForm(),
    f = { ...raw };
  for (const k of ['cm', 'kg', 'goal', 'age']) f[k] = num(f[k]);
  // Đang sửa hồ sơ mà cân nặng đã xuống dưới mục tiêu cũ thì vẫn cho lưu mục tiêu cũ.
  const auto = !String(raw.goal).trim(),
    keep = P && f.goal === P.goal && f.goal > f.kg;
  if (auto) f.goal = suggest(f.kg, f.cm, f.age);
  const at = P ? [0, 1, 2, 3] : [stepF];
  for (const i of at) {
    const e = check(keep ? { ...f, goal: f.kg } : f, i);
    if (e) {
      $('#ferr').textContent = e[1];
      $('#' + e[0]).focus();
      return;
    }
  }
  if (!P && stepF < FS.length - 1) {
    draft = raw;
    stepF++;
    render();
    scrollTo(0, 0);
    return;
  }
  const old = P,
    t = today(),
    fresh = !old || (f.goal !== old.goal && curKg() <= old.goal);
  P = { ...f, start: old?.start || t, kg0: fresh ? f.kg : old.kg0, kadj: fresh ? 0 : old.kadj || 0 };
  if (!old || curKg() !== f.kg)
    setDay(t, (d) => {
      d.kg = f.kg;
    });
  save();
  draft = null;
  editing = false;
  stepF = 0;
  sel = t;
  tab = old ? 'hom-nay' : 'ke-hoach';
  history.replaceState(null, '', '#' + tab);
  render();
  scrollTo(0, 0);
}

function vPlan() {
  const n = nutr(),
    k = curKg(),
    left = k - P.goal,
    first = [0, 1, 2, 3, 4, 5, 6].map((i) => add(today(), i)).find((s) => session(s)),
    x = first && session(first),
    wk = n.def && left > 0 ? Math.ceil((left * 7700) / n.def / 7) : 0,
    notes = [];
  if (gated())
    notes.push(
      'Hãy mang danh sách bài tập và thực đơn này đi hỏi bác sĩ. Khi bác sĩ đồng ý, vào Hồ sơ đánh dấu để mở kế hoạch đầy đủ.',
    );
  if (has('td'))
    notes.push(
      'Nếu bạn dùng thuốc hạ đường huyết hoặc insulin, ăn ít đi hoặc tập nhiều hơn có thể làm tụt đường huyết. Hãy hỏi bác sĩ về liều thuốc và luôn mang theo đồ ngọt.',
    );
  if (has('than'))
    notes.push('Bệnh thận cần lượng đạm riêng cho từng người. Hãy theo mức bác sĩ dặn, không theo thực đơn trên web.');
  if (P.age >= 65)
    notes.push(
      'Bạn từ 65 tuổi, PT chọn động tác chậm, có chỗ vịn, thêm bài thăng bằng và chỉ giảm cân nhẹ để giữ cơ. Nếu lâu rồi chưa tập, hãy hỏi bác sĩ trước.',
    );
  else if (bmi(k, P.cm) >= 35)
    notes.push(
      'PT chọn động tác ít dồn lực lên khớp và tăng chậm. Với mức cân nặng này, có bác sĩ đồng hành sẽ an toàn và hiệu quả hơn.',
    );
  else if (has('nga')) notes.push('PT chọn động tác có chỗ vịn và thêm bài thăng bằng. Hãy tập cạnh ghế chắc hoặc tường.');
  return `<div class="blue"><div class="w sec stk"><h1>Kế hoạch của bạn</h1><p style="max-width:60ch">${n.h || `Chặng đầu: từ ${vn(k, 1)} kg xuống ${vn(P.goal, 1)} kg${wk ? `, ước tính khoảng ${wk} tuần` : ''}. Đi chậm mà đều sẽ dễ giữ hơn giảm nhanh rồi tăng lại.`}</p><div class="row"><button class="go" data-a="tab" data-v="hom-nay">Xem việc hôm nay</button></div></div></div>
<div class="w sec two">${notes.map((t) => `<div class="note warn" style="grid-column:1/-1"><p>${t}</p></div>`).join('')}
<div class="stk"><h2>Tập</h2><p>${gated() ? `Đi bộ nhẹ vào ${P.wd.map((i) => WDL[i].toLowerCase()).join(', ')}, tới mức vẫn nói chuyện thoải mái.` : `${P.wd.length} buổi mỗi tuần: ${P.wd.map((i) => WDL[i].toLowerCase()).join(', ')}. ${x ? `Buổi đầu khoảng ${mins(x)} phút` : ''}, có hình và đồng hồ hướng dẫn từng bước.`}</p><p>${gated() ? 'Chuẩn bị giày đế bằng, nước uống và mang theo điện thoại.' : P.pl === 'gym' ? 'Chuẩn bị giày đế bằng, khăn và nước. Ngày đầu có thể nhờ nhân viên phòng tập chỉ cách chỉnh máy.' : 'Chuẩn bị một cái ghế chắc, hai chai nước đầy và một khoảng trống bằng tấm thảm.'}</p></div>
<div class="stk"><h2>Ăn</h2><p>${noK() ? 'Ăn đủ ba bữa và một bữa phụ, mỗi bữa có đạm, rau và tinh bột. Web không hiện số calo.' : `Khoảng ${vn(n.k)} kcal mỗi ngày. Web đã chọn sẵn món cho bạn, không thích thì đổi.`}</p><p>${P.eat === 'nau' || !P.eat ? 'Danh sách đi chợ 3 ngày nằm ở cuối mục Ăn.' : 'Mỗi món ăn ngoài đều có lời dặn khi gọi món.'}</p></div>
<div class="stk"><h2>Tuần đầu tiên</h2><ol style="padding-left:20px;display:grid;gap:8px"><li>Mỗi ngày mở web, đọc một bài học ngắn.</li><li>Tập đúng lịch, thà nhẹ mà đủ buổi.</li><li>Đánh dấu bữa đã ăn, không cần hoàn hảo.</li>${noK() ? '' : '<li>Cân 2 đến 3 buổi sáng trong tuần.</li>'}</ol></div>
<div class="stk"><h2>PT sẽ tự điều chỉnh</h2><p>Trước buổi tập, PT hỏi bạn thấy thế nào để giảm nhẹ nếu cần. Sau buổi tập, độ khó đổi theo phản hồi. ${noK() ? '' : 'Khoảng 2 tuần sau, mức ăn được xem lại theo cân nặng thật.'}</p><button style="justify-self:start" data-a="edit">Sửa hồ sơ</button></div></div>`;
}
// Bốn việc trong ngày: [mã, tên, tiến độ 0..1, ghi chú, chuyển tới mục].
function tasks(s) {
  const d = day(s),
    x = session(s),
    K = Object.keys(SL).filter((k) => meal(s, k)),
    n = K.filter((k) => (d.ate || {})[k] != null).length,
    L = lessons(),
    sets = x ? x.ex.reduce((a, e) => a + Math.min(e.sets, d.sets?.[e.id] || 0), 0) / x.ex.reduce((a, e) => a + e.sets, 0) : 0,
    out = [];
  if (learned(s) < L.length) out.push(['hoc', 'Bài học', d.ls ? 1 : 0, d.ls ? 'Đã xong' : '1 phút đọc', 'bai-hoc']);
  if (x) out.push(['tap', 'Buổi tập', done(s) ? 1 : Math.min(0.95, sets), done(s) ? 'Đã xong' : `${mins(x)} phút`, 'tap']);
  out.push(['an', 'Bữa ăn', K.length ? n / K.length : 0, `${n}/${K.length} bữa`, 'an']);
  out.push(['buoc', 'Đi bộ', Math.min(1, (d.st || 0) / steps(s)), d.st ? `${vn(d.st)} bước` : `${vn(steps(s))} bước`, 'ghi']);
  return out;
}
function vToday() {
  const s = today(),
    x = session(s),
    n = nutr(),
    d = day(s),
    e = eaten(s),
    nx = [1, 2, 3, 4, 5, 6, 7].map((i) => add(s, i)).find((k) => session(k)),
    k = curKg(),
    T = tasks(s),
    nd = T.filter((t) => t[2] >= 1).length,
    m0 = monday(s);
  return `<div class="blue hero"><div class="w"><div class="tx"><div class="row sp" style="justify-self:stretch"><p>${WDL[wdi(s)]}, ${dm(s)}. Tuần ${week(s) + 1}</p><button class="ghost mset" data-a="edit" aria-label="Hồ sơ">${ico('nguoi')}</button></div><h1>${x ? (done(s) ? 'Bạn đã tập xong hôm nay' : `Hôm nay tập ${mins(x)} phút`) : d.rd === 'dau' ? 'Hôm nay nghỉ để hồi phục' : 'Hôm nay nghỉ tập, đi bộ nhẹ'}</h1><p>${d.rd === 'dau' ? 'Uống đủ nước, ăn đủ bữa, ngủ sớm. Nếu đau nhiều, sốt cao hoặc không đỡ sau vài ngày, hãy đi khám.' : x ? `${x.n}: ${x.ex.map((e) => X[e.id].n.toLowerCase()).join(', ')}.` : `Cơ bắp cần ngày nghỉ để hồi phục.${nx ? ` Buổi tập kế tiếp là ${WDL[wdi(nx)].toLowerCase()}, ${dm(nx)}.` : ''}`}</p>${d.rd === 'dau' ? '<button class="ghost" data-a="rd" data-v="">Tôi thấy ổn hơn rồi</button>' : ''}${x ? `<div class="row"><button class="go big" data-a="play">${done(s) ? 'Tập lại' : Object.keys(d.sets || {}).length ? 'Tập tiếp' : 'Bắt đầu tập'}</button><button class="ghost" data-a="tab" data-v="tap">Xem động tác</button></div>` : ''}
<ol class="dots" aria-label="Các buổi tập tuần này">${WD.map((w, i) => {
    const q = add(m0, i),
      y = session(q);
    return `<li class="${done(q) ? 'dn' : y ? 'pl' : ''} ${q === s ? 'td' : ''}"><span class="vh">${done(q) ? 'Đã tập' : y ? 'Có buổi tập' : 'Nghỉ'} </span><i>${done(q) ? ico('ok') : ''}</i>${w}</li>`;
  }).join('')}</ol></div>${fig(x ? x.ex[0].id : 'walk', 1)}</div></div>
<div class="w sec"><div class="row sp"><h2>Việc hôm nay</h2><span class="soft">${nd === T.length ? 'Xong hết rồi, giỏi lắm' : `Xong ${nd} trên ${T.length}`}</span></div>
<div class="tasks">${T.map((t) => `<button data-a="to" data-v="${t[4]}" class="${t[2] >= 1 ? 'dn' : ''}">${ring(t[2], t[0])}<b>${t[1]}</b><span>${t[3]}</span></button>`).join('')}</div></div>
${vCoach(s)}<div class="w sec two"><div class="stk"><h2>Ăn hôm nay</h2>${n.h ? `<div class="note warn">${n.h}</div>` : ''}${noK() ? '' : `<div class="row sp"><span class="num">${vn(e)} kcal</span><span class="soft">trên ${vn(n.k)} kcal</span></div><div class="bar"><i style="width:${Math.min(100, (e / n.k) * 100)}%"></i></div><p class="soft">${e > n.k * 1.1 ? 'Hôm nay ăn dư một chút. Không cần nhịn bù, ngày mai quay lại nhịp cũ là được.' : `Mục tiêu đạm khoảng ${n.pro} g. Đánh dấu khi ăn xong mỗi bữa.`}</p>`}
<div>${Object.keys(SL)
    .map((k) => {
      const m = meal(s, k),
        on = (d.ate || {})[k] != null;
      return m
        ? `<label class="li mr ${on ? 'on' : ''}">${dish(m)}<span><span class="soft">${SL[k][0]}${noK() ? '' : `, ${vn(m.kcal)} kcal`}</span><b>${m.n}</b></span><input type="checkbox" id="ate-${k}" data-c="ate" data-v="${k}" ${on ? 'checked' : ''}></label>`
        : '';
    })
    .join('')}</div><button class="txt" style="justify-self:start" data-a="tab" data-v="an">Xem cách nấu và đổi món</button></div>
<div class="stk" id="ghi"><h2>Ghi nhanh</h2><form id="qk" class="panel" style="gap:14px">${noK() ? '' : `<label class="f" for="qkg">Cân nặng sáng nay (kg)<input id="qkg" inputmode="decimal" autocomplete="off" placeholder="gần nhất ${vn(k, 1)}" value="${d.kg ? String(d.kg).replace('.', ',') : ''}"></label>`}<label class="f" for="qst">Số bước chân, mục tiêu ${vn(steps(s))}<input id="qst" inputmode="numeric" autocomplete="off" placeholder="xem trên điện thoại" value="${d.st || ''}"></label><button class="pri" style="justify-self:start">Lưu</button>
${d.st ? `<div class="bar"><i style="width:${Math.min(100, (d.st / steps(s)) * 100)}%"></i></div><p class="soft">${d.st >= steps(s) ? 'Đủ bước cho hôm nay.' : `Còn ${vn(steps(s) - d.st)} bước, khoảng ${Math.ceil((steps(s) - d.st) / 100)} phút đi bộ.`}</p>` : ''}</form>
</div></div>`;
}
// Thẻ trò chuyện của PT: chào lại, nhìn lại tuần, bài học trong ngày.
function vCoach(s) {
  const L = lessons(),
    i = learned(s),
    l = L[i],
    ok = day(s).ls,
    last = Object.keys(D)
      .filter((k) => k < s && Object.keys(D[k]).length)
      .sort()
      .pop(),
    gap = last ? diff(last, s) : 0,
    w = wdi(s) < 2 && s > add(P.start, 5) ? weekly(add(monday(s), -7)) : null,
    out = [];
  if (gap >= 4)
    out.push(
      `<h2>Mừng bạn quay lại</h2><p>Bạn vắng ${gap} ngày, chuyện đó bình thường. Không cần tập bù hay nhịn bù. ${gap >= 14 ? 'PT đã cho các buổi tới nhẹ lại để cơ thể làm quen.' : 'Hôm nay chỉ cần làm một việc nhỏ: đi bộ 10 phút hoặc ăn thêm một phần rau.'}</p>`,
    );
  else if (w && w.n > 2)
    out.push(
      `<h2>Nhìn lại tuần trước</h2><p>Bạn tập ${w.did}/${w.plan} buổi${w.avg ? `, trung bình ${vn(w.avg)} bước mỗi ngày` : ''}. ${w.f}</p>`,
    );
  out.push(
    l
      ? `<p class="soft">Bài học ${i + 1} trên ${L.length}</p><h2>${l[0]}</h2><p>${l[1]}</p><p><b>Việc nhỏ hôm nay:</b> ${l[2]}</p>${ok ? '<p class="soft">Đã học xong. Bài tiếp theo mở vào ngày mai.</p>' : '<button class="pri" data-a="learn">Tôi hiểu rồi</button>'}`
      : `<h2>Lời nhắc của PT</h2><p>${TIPS[diff('2026-01-01', s) % TIPS.length]}</p>`,
  );
  return `<div class="tint" id="bai-hoc"><div class="w sec ${out.length > 1 ? 'two' : ''}">${out.map((h) => `<div class="stk" style="max-width:68ch;justify-items:start">${h}</div>`).join('')}</div></div>`;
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
          return `<div class="ex"><button class="pic" data-a="info" data-v="${e.id}" aria-label="Xem cách tập ${y.n}">${fig(e.id)}</button><h3>${y.n}</h3><p><b>${dtext(e)}</b></p><p class="soft">${y.m}. ${y.c[0]}.</p>${sel === t && !done(t) && alts(t, e.id).length ? `<button class="sm" data-a="alt" data-v="${e.id}">Đổi bài khác</button>` : ''}</div>`;
        })
        .join('')}</div>`
    : ''
}
${vLib()}
<div class="two" style="margin-top:12px"><div class="note"><h3>Độ khó tự tăng</h3><p>Sau mỗi buổi bạn cho biết dễ, vừa hay nặng. PT sẽ thêm số lần, thêm hiệp hoặc đổi sang động tác khó hơn. Nếu thấy nặng, buổi sau sẽ nhẹ lại.</p></div><div class="note"><h3>Dừng tập ngay khi</h3><p>Đau ngực, chóng mặt, khó thở bất thường hoặc đau nhói ở khớp. Đau ngực không dứt thì gọi 115.</p></div></div></div>`;
}

// Thư viện động tác, lọc theo nhóm cơ.
let lib = 'chan';
function vLib() {
  const no = banned(),
    ids = GR[lib][1].filter((k) => P.pl === 'gym' || !GYM_ONLY.includes(k)),
    n = Object.values(GR).flatMap((g) => g[1]).filter((k) => P.pl === 'gym' || !GYM_ONLY.includes(k)).length;
  return `<div class="stk" style="margin-top:28px"><h2>Thư viện ${n} động tác</h2><p class="soft">Chạm vào hình để xem động tác chuyển động và lời dặn của PT.</p><div class="scroll" role="group" aria-label="Lọc theo nhóm cơ">${Object.entries(
    GR,
  )
    .map(([k, g]) => `<button data-a="lib" data-v="${k}" class="pill" aria-pressed="${k === lib}">${g[0]}</button>`)
    .join('')}</div><div class="lib">${ids
    .map((k) => {
      const bad = no.has(k) || (gated() && k !== 'walk');
      return `<button class="card" data-a="info" data-v="${k}">${fig(k)}<b>${X[k].n}</b><span class="soft">${bad ? 'Chưa hợp với hồ sơ của bạn' : X[k].m}</span></button>`;
    })
    .join('')}</div></div>`;
}

/* chế độ tập */
function plist() {
  const x = session(today());
  return [...warm(), ...(x?.ex || []), ...cool()];
}
function startPlay() {
  const L = plist(),
    S = day(today()).sets || {};
  let i = 0;
  if (Object.keys(S).length) {
    i = L.findIndex((e) => !e.wu && !e.cd && (S[e.id] || 0) < e.sets);
    if (i < 0) i = done(today()) ? 0 : Math.max(0, L.findIndex((e) => e.cd));
  }
  play = { i, end: 0, k: '' };
  render();
  scrollTo(0, 0);
}
function lastLoad(id) {
  for (const k of Object.keys(D).sort().reverse()) if (k < today() && D[k].ld?.[id]) return D[k].ld[id];
}
function vReady() {
  return `<div class="blue play"><div class="w">${fig('march', 1)}<div class="stk"><h1>Hôm nay bạn thấy thế nào?</h1><p>Trả lời thật để PT chỉnh buổi tập cho đúng sức.</p><div class="stk" style="justify-items:start"><button class="go" data-a="rd" data-v="tot">Khoẻ, tập bình thường</button><button class="go" data-a="rd" data-v="met">Hơi mệt hoặc thiếu ngủ, tập bản nhẹ</button><button class="go" data-a="rd" data-v="dau">Đang ốm, sốt hoặc đau nhói, nghỉ hôm nay</button></div><p>Nếu bạn đang đau ngực, khó thở hoặc choáng váng, đừng tập. Không đỡ trong vài phút thì gọi 115.</p><button class="ghost" style="justify-self:start" data-a="quit">Để sau</button></div></div></div>`;
}
function vPlay() {
  if (!day(today()).rd) return vReady();
  const L = plist();
  if (play.i >= L.length)
    return `<div class="blue play"><div class="w">${fig('press', 1)}<div class="stk"><h1>Xong buổi tập</h1><p>Bạn vừa hoàn thành ${L.filter((e) => !e.wu && !e.cd).length} bài tập. Uống vài ngụm nước và nghỉ một chút nhé.</p><h3>Buổi này với bạn thế nào?</h3><div class="row"><button class="go" data-a="fb" data-v="de">Dễ</button><button class="go" data-a="fb" data-v="vua">Vừa sức</button><button class="go" data-a="fb" data-v="nang">Nặng quá</button></div><button class="ghost" style="justify-self:start" data-a="prev">Quay lại</button></div></div></div>`;
  const e = L[play.i],
    x = X[e.id],
    d = day(today()),
    n = (d.sets || {})[e.id] || 0,
    ll = x.w && lastLoad(e.id),
    free = e.wu || e.cd,
    nw = warm().length,
    nm = L.filter((e) => !e.wu && !e.cd).length;
  return `<div class="blue play"><div class="w">${fig(e.id, 1)}<div class="stk"><div class="segs" aria-hidden="true">${L.map((_, i) => `<i class="${i < play.i ? 'dn' : i === play.i ? 'on' : ''}"></i>`).join('')}</div><div class="row sp"><span>${e.wu ? 'Khởi động' : e.cd ? 'Giãn cơ cuối buổi' : `Bài ${play.i - nw + 1} trên ${nm}`}</span><button class="ghost" data-a="quit">Thoát</button></div><h1>${x.n}</h1><p style="font-size:20px;font-weight:600">${free ? (e.per || (e.cd && x.per) ? '30 giây mỗi bên' : e.sec >= 60 ? `${e.sec / 60} phút, nhẹ nhàng` : e.sec + ' giây') : dtext(e)}</p>
<div class="row" id="ck" ${play.end ? '' : 'hidden'}><span class="clock" id="clk"></span><span id="ckl">${play.k === 'r' ? 'Nghỉ, thở sâu' : e.cd ? 'Giữ yên, thở chậm' : 'Đang tập'}</span><button class="ghost" data-a="skip">Bỏ qua</button></div>
${e.sec && !play.end && (free || n < e.sets) ? `<button class="go" style="justify-self:start" data-a="timer">Bấm giờ ${e.sec >= 60 ? vn(e.sec / 60, 1) + ' phút' : e.sec + ' giây'}</button>` : ''}
${free ? '' : `<div class="sets">${Array.from({ length: e.sets }, (_, i) => `<button data-a="set" data-v="${i + 1}" class="${i < n ? 'ok' : ''}" aria-label="Hiệp ${i + 1}" aria-pressed="${i < n}">${i < n ? '✓' : i + 1}</button>`).join('')}</div><p>${n < e.sets ? 'Chạm vào vòng tròn khi xong mỗi hiệp.' : 'Đủ hiệp rồi, sang bài kế tiếp.'}</p>`}
${x.w && !free ? `<label class="f" for="ld">Mức tạ hôm nay (kg)<input id="ld" data-c="ld" data-v="${e.id}" inputmode="decimal" autocomplete="off" value="${d.ld?.[e.id] ?? ''}" placeholder="${ll ? 'lần trước ' + vn(ll, 1) : 'chọn nhẹ trước'}"></label><p>Chọn mức mà xong hiệp bạn vẫn còn sức làm thêm 2 đến 3 lần.</p>` : ''}
<ul>${x.c.map((c) => `<li>${c}</li>`).join('')}<li>Tránh: ${x.e.toLowerCase()}</li></ul>
<div class="row">${play.i ? '<button class="ghost" data-a="prev">Bài trước</button>' : ''}<button class="go" data-a="next">${play.i === L.length - 1 ? 'Kết thúc' : 'Bài tiếp theo'}</button>${!free && !n && alts(today(), e.id).length ? `<button class="ghost" data-a="alt" data-v="${e.id}">Bài này không hợp, đổi bài</button>` : ''}</div></div></div></div>`;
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
  if (k === 'w' && !e.wu && !e.cd) addSet(e);
  else if (k === 'w') {
    play.i++;
    // Khởi động và giãn cơ chạy nối tiếp, không phải bấm giờ từng bài.
    const nx = plist()[play.i];
    if (nx && (nx.wu || nx.cd)) {
      play.end = Date.now() + nx.sec * 1e3;
      play.k = 'w';
    }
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

let eatDay = null;
function vEat() {
  const t = today(),
    s = eatDay && eatDay >= t ? eatDay : t,
    now = s === t,
    n = nutr(),
    d = day(t),
    K = Object.keys(SL),
    ms = K.map((k) => meal(s, k));
  const tot = ms.reduce((a, m) => a + (m?.kcal || 0), 0),
    pr = ms.reduce((a, m) => a + (m?.pro || 0), 0),
    b = {};
  for (let i = 0; i < 3; i++)
    for (const k of K) for (const [x, g] of ((m) => (m && !m.away ? m.it : []))(meal(add(t, i), k))) b[x] = (b[x] || 0) + g;
  return `<div class="w sec stk"><h1>${noK() ? 'Ăn gì cho hợp' : `Mỗi ngày ăn khoảng ${vn(n.k)} kcal`}</h1><p>${n.h || `Cơ thể bạn tiêu khoảng ${vn(Math.round(n.tdee / 10) * 10)} kcal mỗi ngày. Ăn ít hơn khoảng ${vn(Math.round(n.def / 10) * 10)} kcal để giảm đều mà không kiệt sức.`}</p>
<div class="scroll" role="group" aria-label="Chọn ngày">${[0, 1, 2, 3, 4, 5, 6]
    .map((i) => {
      const q = add(t, i);
      return `<button class="pill" data-a="eday" data-v="${q}" aria-pressed="${q === s}">${i ? (i === 1 ? 'Ngày mai' : `${WD[wdi(q)]} ${dm(q)}`) : 'Hôm nay'}</button>`;
    })
    .join('')}</div>
<div class="dishes">${K.map((k, i) => {
    const m = ms[i];
    return m
      ? `<div class="meal s-${k}"><button class="pic" data-a="menu" data-v="${s}|${k}|0" aria-label="Xem cách làm ${m.n}">${dish(m)}</button><div class="stk"><span class="soft">${SL[k][0]}${noK() ? '' : `, ${vn(m.kcal)} kcal, ${m.pro} g đạm`}</span><h3>${m.n}</h3><p class="soft">${(m.away ? 'Phần nên ăn: ' : '') + m.it.map(amt).join(', ')}.</p><div class="row"><button class="sm" data-a="menu" data-v="${s}|${k}|0">Cách làm</button>${m.many ? `<button class="sm" data-a="menu" data-v="${s}|${k}|1">Đổi món</button>` : ''}</div></div></div>`
      : `<div class="meal"><div class="stk"><h3>${SL[k][0]}</h3><p>Chưa có món hợp với phần bạn kiêng. Hãy hỏi PT để có gợi ý riêng.</p></div></div>`;
  }).join('')}</div>
${noK() ? '' : `<p class="soft">Cả ngày có khoảng ${vn(tot)} kcal và ${pr} g đạm. Mục tiêu đạm là ${n.pro} g${pr < n.pro * 0.85 ? ', bạn có thể thêm một phần thịt nạc, cá, trứng hoặc đậu phụ và bớt cơm' : ''}.</p>`}
<p class="soft">Khối lượng là phần ăn được, cân lúc còn sống (khoai cân lúc chín). Số liệu là ước tính, có thể lệch 10 đến 20%.</p></div>
${
  noK() || !now
    ? ''
    : `<div class="tint"><div class="w sec two"><div class="stk"><h2>Ăn ngoài hoặc ăn thêm</h2><p class="soft">Chạm để cộng vào hôm nay. Số calo mỗi quán có thể khác.</p><div class="outs">${OUT.map((o, i) => `<button data-a="out" data-v="${i}"><b>${o[0]}</b><span>+${o[1]} kcal</span></button>`).join('')}</div></div>
<div class="stk"><h2>Món khác</h2><form id="fx" style="gap:12px"><label class="f" for="fn">Tên món<input id="fn" maxlength="120" autocomplete="off" placeholder="vd cơm tấm sườn bì"></label><label class="f" for="fk">Calo<input id="fk" inputmode="numeric" autocomplete="off" placeholder="xem trên bao bì hoặc tra cứu"></label><div class="row"><button class="pri">Thêm</button></div><p class="soft" id="fm" role="status"></p></form>
${(d.ex || []).map((x, i) => `<div class="row sp"><span>${esc(x.n)}, ${vn(x.k)} kcal</span><button class="txt" data-a="rmx" data-v="${i}">Xoá</button></div>`).join('')}<p><b>Đã ăn hôm nay: ${vn(eaten(t))} trên ${vn(n.k)} kcal</b></p></div></div></div>`
}
<div class="w sec stk"><div class="row sp"><h2>${P.eat === 'ngoai' ? 'Đồ ăn phụ mua sẵn cho 3 ngày' : 'Đi chợ cho 3 ngày'}</h2><button data-a="copy">Chép danh sách</button></div><ul id="shop">${Object.entries(b)
    .sort((a, c) => c[1] - a[1])
    .map(
      ([k, g]) =>
        `<li>${k === 'trung' ? `${g / 50} quả trứng gà` : k === 'gao' || k === 'lut' ? `${g} g gạo${k === 'lut' ? ' lứt' : ''}` : `${g} g ${I[k][0].replace(' luộc', '')}`}</li>`,
    )
    .join('')}</ul>
<p class="soft">Calo nguyên liệu tham khảo <a href="https://tamanhhospital.vn/bang-calo-thuc-pham/">bảng calo thực phẩm của BV Tâm Anh</a>, món ăn ngoài theo <a href="https://nhathuoclongchau.com.vn/bai-viet/bang-calo-thuc-pham-thong-dung-cho-nguoi-giam-can.html">Long Châu</a>, <a href="https://asiafitnesstoday.com/?p=6912">Asia Fitness Today</a> và <a href="https://vov.vn/doi-song/mot-bat-pho-bo-co-bao-nhieu-calo-an-the-nao-cho-lanh-manh-post1359828.vov">VOV</a>.</p></div>`;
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
  if (noK()) {
    const w = weekly(monday(today()));
    return `<div class="w sec stk"><h1>Tuần này của bạn</h1>${w.plan ? `<p><span class="num">${w.did}/${w.plan}</span> buổi tập đã xong</p>` : ''}<p>Web không theo dõi cân nặng và calo cho bạn. Thay vào đó hãy để ý giấc ngủ, sức bền và tâm trạng. Nếu chuyện ăn uống hoặc cân nặng làm bạn căng thẳng, hãy nói với chuyên gia hoặc người bạn tin tưởng.</p></div>`;
  }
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
  return `<div class="blue"><div class="w sec stk"><h1>${lost > 0.05 ? `Bạn đã giảm ${vn(lost, 1)} kg` : 'Theo dõi cân nặng'}</h1><p>${left > 0 ? `Hiện tại ${vn(k, 1)} kg, còn ${vn(left, 1)} kg tới mục tiêu ${vn(P.goal, 1)} kg.${wk ? ` Theo mức ăn này, ước tính khoảng ${wk} tuần, thực tế thường chậm dần về sau.` : ''}` : `Hiện tại ${vn(k, 1)} kg.`}</p>${P.kg0 > P.goal ? `<div class="road"><div class="bar"><i style="width:${clamp((lost / (P.kg0 - P.goal)) * 100, 0, 100)}%"></i></div><div class="row sp"><span>${vn(P.kg0, 1)} kg lúc bắt đầu</span><span>${vn(P.goal, 1)} kg mục tiêu</span></div></div>` : ''}</div></div><div class="w sec stk">
<div class="cw" id="cw"><svg id="ch" role="img" aria-label="Biểu đồ cân nặng theo ngày"></svg><div class="tip" id="tip" hidden></div></div>
<div class="two"><div class="stk"><h2>Nhận xét của PT</h2><p>${r[0]}</p>${r[1] ? `<button class="pri" style="justify-self:start" data-a="kadj" data-v="${r[1]}">${r[2]}</button>` : ''}<p class="soft">Mức giảm an toàn thường là khoảng 0,5 đến 1 kg mỗi tuần, theo <a href="https://www.cdc.gov/healthy-weight-growth/losing-weight">CDC</a>.</p></div>
<div class="stk"><h2>Tuần này</h2><p><span class="num">${dn}/${pl}</span> buổi tập đã xong</p><div class="bar"><i style="width:${pl ? Math.min(100, (dn / pl) * 100) : 0}%"></i></div><p>BMI ${vn(b, 1)}. <span class="soft">Với người châu Á, từ 18,5 đến dưới 23 là mức khoẻ mạnh.</span></p><p><b>Tập trung tuần này:</b> ${weekly(add(m, -7)).n > 2 ? weekly(add(m, -7)).f : 'Làm quen với lịch tập và đọc bài học mỗi ngày.'}</p><button style="justify-self:start" data-a="tab" data-v="ke-hoach">Xem lại kế hoạch</button></div></div>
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
