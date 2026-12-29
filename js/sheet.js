/* ---------- Bảng trượt: chi tiết động tác, đổi bài, cách làm món, chọn món ---------- */
let sheet = null;
const top_ = (h, sub = '') =>
  `<div class="row sp shd"><div><h2 id="sht">${h}</h2>${sub ? `<p class="soft">${sub}</p>` : ''}</div><button data-a="close">Đóng</button></div>`;
function openSheet(o) {
  sheet = o;
  const d = $('#sheet');
  d.innerHTML = { info: vInfo, alt: vAlt, dish: vDish, menu: vMenu }[o.t]();
  d.setAttribute('aria-labelledby', 'sht');
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  if (o.t === 'menu') drawMenu();
}
function closeSheet() {
  sheet = null;
  $('#sheet').close();
}
function vInfo() {
  const x = X[sheet.id],
    bad = banned().has(sheet.id);
  return `${top_(x.n, x.m)}<div class="stk shb"><div class="pic">${fig(sheet.id, 1)}</div>${bad ? '<div class="note warn">Động tác này chưa hợp với tình trạng bạn đã chọn trong Hồ sơ, nên PT không xếp vào lịch.</div>' : gated() ? '<div class="note warn">Bạn hãy hỏi bác sĩ trước khi tập động tác này.</div>' : ''}<ol>${x.c.map((c) => `<li>${c}</li>`).join('')}</ol><p><b>Tránh:</b> ${x.e.toLowerCase()}.</p></div>`;
}
function vAlt() {
  const x = X[sheet.id];
  return `${top_('Đổi bài', `Thay cho ${x.n.toLowerCase()}, chỉ áp dụng hôm nay.`)}<div class="stk shb"><div class="lib">${alts(today(), sheet.id)
    .map((k) => `<button class="card" data-a="useex" data-v="${k}">${fig(k, 1)}<b>${X[k].n}</b><span class="soft">${X[k].m}</span></button>`)
    .join('')}</div><p class="soft">Nếu bạn đổi vì đau khớp, hãy vào Hồ sơ đánh dấu chỗ đau để PT tránh từ các buổi sau. Đau nhói thì dừng tập.</p></div>`;
}
function vDish() {
  const { s, k } = sheet,
    m = meal(s, k);
  return `${top_(m.n, SL[k][0] + (noK() ? '' : `, khoảng ${vn(m.kcal)} kcal, ${m.pro} g đạm`))}<div class="stk shb"><div class="plate s-${k}">${dish(m)}</div><h3>${m.away ? 'Phần nên ăn' : 'Nguyên liệu cho 1 người'}</h3><ul class="ing">${m.it.map((x) => `<li>${amt(x)}</li>`).join('')}</ul><h3>${m.away ? 'Khi gọi món' : 'Cách làm'}</h3><p>${m.how}</p>${m.many ? `<div class="row"><button class="pri" data-a="menu" data-v="${s}|${k}|1">Đổi món khác</button></div>` : ''}</div>`;
}
const MF = {
  all: ['Tất cả', () => true],
  com: ['Cơm', (it) => it.some(([k]) => k === 'gao' || k === 'lut')],
  nuoc: ['Bún, phở, miến', (it) => it.some(([k]) => ['bun', 'pho', 'mien'].includes(k))],
  ca: ['Hải sản', (it) => it.some(([k]) => I[k][3] === 'hs')],
  chay: ['Không thịt cá', (it) => !it.some(([k]) => MEAT.includes(k))],
};
function vMenu() {
  const { k } = sheet,
    L = menu(k),
    f = Object.keys(MF).filter((x) => x === 'all' || (L.some((m) => MF[x][1](m[1])) && !L.every((m) => MF[x][1](m[1]))));
  return `${top_(`Chọn ${SL[k][0].toLowerCase()}`, `${L.length} món hợp với hồ sơ của bạn. Khẩu phần đã chỉnh theo mức ăn.`)}<div class="stk shb"><label class="f" for="mq">Tìm theo tên món hoặc nguyên liệu bạn đang có<input id="mq" type="search" autocomplete="off" placeholder="vd trứng, nấm, ức gà"></label>${f.length > 1 ? `<div class="scroll" id="mfs">${f.map((x) => `<button class="pill" data-a="mf" data-v="${x}">${MF[x][0]}</button>`).join('')}</div>` : ''}<div id="ml" aria-live="polite"></div></div>`;
}
function drawMenu() {
  const { s, k, q, f } = sheet,
    L = menu(k),
    words = plain(q).split(',').map((x) => x.trim()).filter(Boolean),
    cur = mod(base(s) + (day(s).sw?.[k] || 0), L.length),
    hit = L.map((m, i) => [m, i]).filter(([m]) => {
      const t = plain(m[0] + ' ' + m[1].map(([x]) => I[x][0]).join(' '));
      return MF[f][1](m[1]) && words.every((w) => t.includes(w));
    });
  for (const b of document.querySelectorAll('#mfs button')) b.setAttribute('aria-pressed', b.dataset.v === f);
  $('#ml').innerHTML = hit.length
    ? hit
        .map(([m, i]) => {
          const c = cook(m, k);
          return `<button class="mr pickm" data-a="pick" data-v="${i}" ${i === cur ? 'aria-current="true"' : ''}>${dish(c)}<span><b>${c.n}</b><span class="soft">${noK() ? c.it.map(([x]) => I[x][0]).join(', ') : `${vn(c.kcal)} kcal, ${c.pro} g đạm`}</span></span>${i === cur ? '<span class="soft">Đang chọn</span>' : ''}</button>`;
        })
        .join('')
    : '<p>Chưa có món nào khớp. Bạn thử bớt một nguyên liệu hoặc chọn Tất cả.</p>';
}
