/* ---------- Biểu tượng và hình món ăn, vẽ bằng SVG từ danh sách nguyên liệu ---------- */
const IC = {
  'hom-nay': '<path d="M4 11.5 12 4.500l8 7V20h-5.500v-5.500h-5V20H4z"/>',
  tap: '<path d="M3 9.500v5M6.5 7v10M17.5 7v10M21 9.500v5M6.5 12h11"/>',
  an: '<path d="M4 11h16a8 8 0 0 1-5 7.500V20H9v-1.500A8 8 0 0 1 4 11zM9 8c-1.5-2 1.5-2.5 0-4.500M14.5 8c-1.5-2 1.5-2.5 0-4.5"/>',
  'tien-do': '<path d="M4 4v16h16M7.5 15l4-4.5 3 2.500L20 7"/>',
  'hoi-pt': '<path d="M4 5h16v11h-8.500L7 20v-4H4zM8 9.500h8M8 12.500h5"/>',
  hoc: '<path d="M12 6.500C9.5 5 6.5 4.7 4 5.200v13c2.5-.5 5.5-.2 8 1.3 2.5-1.5 5.5-1.8 8-1.300v-13c-2.5-.5-5.5-.2-8 1.300zM12 6.500v13"/>',
  buoc: '<path d="M4 18.500h16v-3l-5.5-2L11 7.5 8.5 9 6 7.5 4 9zM12 11l2-1M13.5 13l2-1"/>',
  nguoi: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.5-4 3.5-6 7-6s6.5 2 7 6"/>',
  ok: '<path d="M5 12.500l4.5 4.500L19 7.5"/>',
};
const ico = (k) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
// Vòng tiến độ, v từ 0 đến 1.
const ring = (v, k) =>
  `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" class="r0"/>${v > 0 ? `<circle cx="32" cy="32" r="27" class="r1" pathLength="100" stroke-dasharray="${clamp(v * 100, 1, 100)} 100" transform="rotate(-90 32 32)"/>` : ''}<svg x="19" y="19" width="26" height="26" viewBox="0 0 24 24" class="ico">${IC[v >= 1 ? 'ok' : k]}</svg></svg>`;

// Số ngẫu nhiên cố định theo tên món, để hình không đổi mỗi lần vẽ lại.
const seed = (t) => {
  let h = 7;
  for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return () => ((h = (h * 1103515245 + 12345) >>> 0) >>> 8) / 16777216;
};
// Mỗi loại: [cách vẽ, màu chính, màu phụ].
const LOOK = {
  gao: ['mound', '#fffdf6', '#e4dfcf'],
  lut: ['mound', '#c99a6b', '#9c6d43'],
  yen: ['mound', '#ecd6a8', '#c9a869'],
  dden: ['bean', '#3a2430', '#6b4a58'],
  bmi: ['loaf', '#dc9440', '#f7d28f'],
  khoai: ['disc', '#f0a53a', '#8f3b56'],
  bap: ['cob', '#f8d44c', '#dba520'],
  uc: ['slice', '#f1d3a4', '#c98f4c'],
  heo: ['slice', '#d99a72', '#a75f3e'],
  bo: ['slice', '#8e4632', '#5f2a1e'],
  trung: ['egg', '#fff', '#ffb81f'],
  thu: ['fish', '#b98a62', '#6f7f92'],
  ngu: ['fish', '#c4806b', '#7b4a40'],
  hoi: ['fish', '#ff9166', '#ffd0b5'],
  loc: ['fish', '#d8b48a', '#5b5348'],
  tom: ['shrimp', '#ff8455', '#ffc4a3'],
  muc: ['hoop', '#fff4ea', '#d9b9b0'],
  dau: ['cube', '#fff1c9', '#e0b25c'],
  lac: ['bean', '#d79a56', '#a86b2d'],
  raum: ['leaf', '#2f8f3c', '#7cc466'],
  cai: ['leaf', '#4fae3f', '#c4e8a0'],
  ngot: ['leaf', '#1f7a3a', '#5fb35a'],
  mong: ['leaf', '#3b9a4a', '#a3d98a'],
  bc: ['leaf', '#a9d47c', '#e6f5c8'],
  slo: ['tree', '#2f8a3e', '#9bcf6c'],
  bi: ['disc', '#d3ecbb', '#5fa04e'],
  muop: ['disc', '#dcefc0', '#4f9443'],
  bdo: ['cube', '#ff9f2e', '#d9741a'],
  ca: ['disc', '#f0503a', '#b9281b'],
  dl: ['disc', '#d6efb0', '#3f8f3a'],
  nam: ['shroom', '#e6cfae', '#a9835a'],
  crot: ['disc', '#ff8b2b', '#d9650f'],
  chuoi: ['disc', '#fff0b0', '#f0c53a'],
  oi: ['wedge', '#fff3e2', '#7cbf4e'],
  cam: ['wedge', '#ffb03a', '#f07f12'],
  du: ['wedge', '#ff8d4a', '#e86a2a'],
  buoi: ['wedge', '#ffd0c4', '#f2c84b'],
  dua: ['wedge', '#ffe06a', '#c99a1e'],
  hau: ['wedge', '#f4505a', '#2f8f45'],
  sc: ['cup', '#ffffff', '#dfe6f7'],
  sua: ['cup', '#ffffff', '#dfe6f7'],
  nanh: ['cup', '#f5e7c6', '#dcc794'],
};
const DRAW = {
  mound: (a, b, r) =>
    `<circle r="30" fill="${b}"/><circle cx="-2" cy="-3" r="26" fill="${a}"/>${Array.from({ length: 16 }, () => `<ellipse cx="${(r() * 40 - 22).toFixed(1)}" cy="${(r() * 38 - 22).toFixed(1)}" rx="3" ry="1.3" fill="${b}" transform="rotate(${Math.round(r() * 60 - 30)})"/>`).join('')}`,
  bean: (a, b, r) =>
    Array.from({ length: 12 }, (_, i) => {
      const t = i * 2.4,
        d = 6 * Math.sqrt(i);
      return `<ellipse cx="${(Math.cos(t) * d).toFixed(1)}" cy="${(Math.sin(t) * d).toFixed(1)}" rx="5" ry="3.8" fill="${a}" stroke="${b}" stroke-width="1.2" transform="rotate(${Math.round(r() * 90)} ${(Math.cos(t) * d).toFixed(1)} ${(Math.sin(t) * d).toFixed(1)})"/>`;
    }).join(''),
  loaf: (a, b) =>
    `<g transform="rotate(-24)"><rect x="-32" y="-14" width="64" height="28" rx="14" fill="#b86f22"/><rect x="-32" y="-16" width="64" height="27" rx="13.5" fill="${a}"/><path d="M-18-8l8 11M-4-9l8 12M10-9l8 11" stroke="${b}" stroke-width="5" stroke-linecap="round"/></g>`,
  disc: (a, b) =>
    [
      [-14, -9],
      [10, -13],
      [16, 8],
      [-7, 12],
      [1, -1],
    ]
      .map(
        ([x, y]) =>
          `<circle cx="${x}" cy="${y}" r="11.5" fill="${b}"/><circle cx="${x}" cy="${y}" r="9" fill="${a}"/><circle cx="${x}" cy="${y}" r="3.5" fill="${b}" opacity=".28"/>`,
      )
      .join(''),
  cob: (a, b) =>
    `<g transform="rotate(-20)"><rect x="-31" y="-12" width="62" height="25" rx="12.5" fill="${b}"/>${[0, 1, 2].map((y) => [0, 1, 2, 3, 4, 5, 6].map((x) => `<rect x="${-26 + x * 7.4}" y="${-10 + y * 7}" width="6.2" height="6" rx="2" fill="${a}"/>`).join('')).join('')}</g>`,
  slice: (a, b) =>
    [-15, -5, 5, 15]
      .map(
        (x, i) =>
          `<g transform="translate(${x} ${i % 2 ? 2 : -2}) rotate(16)"><rect x="-6" y="-19" width="13" height="38" rx="6" fill="${b}"/><rect x="-5" y="-19" width="9.5" height="35" rx="4.7" fill="${a}"/></g>`,
      )
      .join(''),
  egg: (a, b) =>
    [
      [-11, -7],
      [12, 7],
    ]
      .map(
        ([x, y]) =>
          `<ellipse cx="${x}" cy="${y + 1.5}" rx="14.5" ry="17" fill="#d9dced"/><ellipse cx="${x}" cy="${y}" rx="14" ry="16" fill="${a}"/><circle cx="${x}" cy="${y + 1}" r="7.5" fill="${b}"/><circle cx="${x - 2}" cy="${y - 1}" r="2.2" fill="#ffe08a"/>`,
      )
      .join(''),
  fish: (a, b) =>
    `<g transform="rotate(-18)"><path d="M-30 4C-26-16 8-20 28-8 34-2 32 12 22 15 0 21-22 18-30 4Z" fill="${b}"/><path d="M-28 1C-23-16 8-19 26-9 31-3 29 8 20 11 0 16-20 14-28 1Z" fill="${a}"/><path d="M-16-7q5 7 0 15M-3-11q6 10 0 21M11-11q6 9 0 19" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/></g>`,
  shrimp: (a, b) =>
    [
      [-12, -8, 0],
      [12, -5, 70],
      [-2, 12, 200],
    ]
      .map(
        ([x, y, t]) =>
          `<g transform="translate(${x} ${y}) rotate(${t})" fill="none" stroke-linecap="round"><path d="M9-6A11 11 0 1 0 7 9" stroke="${a}" stroke-width="9"/><path d="M1-10v5M-8-5l4 3M-9 5l5-2M-1 11v-5" stroke="${b}" stroke-width="2"/></g>`,
      )
      .join(''),
  hoop: (a, b) =>
    [
      [-13, -8],
      [9, -12],
      [13, 9],
      [-7, 12],
    ]
      .map(
        ([x, y]) =>
          `<circle cx="${x}" cy="${y + 1}" r="8.5" fill="none" stroke="${b}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="8.5" fill="none" stroke="${a}" stroke-width="5"/>`,
      )
      .join(''),
  cube: (a, b) =>
    [
      [-14, -12],
      [6, -15],
      [-4, 3],
      [15, 4],
    ]
      .map(
        ([x, y]) =>
          `<rect x="${x - 9}" y="${y - 7}" width="19" height="19" rx="4" fill="${b}"/><rect x="${x - 9}" y="${y - 9}" width="19" height="17" rx="4" fill="${a}"/>`,
      )
      .join(''),
  leaf: (a, b, r) =>
    Array.from({ length: 7 }, (_, i) => {
      const t = i * 51 + r() * 14;
      return `<g transform="rotate(${t.toFixed(0)})"><path d="M0 2C-11-6-9-22 0-27 9-22 11-6 0 2Z" fill="${a}" stroke="${b}" stroke-width="1"/><path d="M0 0V-21" stroke="${b}" stroke-width="2"/></g>`;
    }).join(''),
  tree: (a, b) =>
    [
      [-13, -6],
      [11, -10],
      [3, 12],
    ]
      .map(
        ([x, y]) =>
          `<g transform="translate(${x} ${y})"><path d="M-3 0h7l3 13h-12z" fill="${b}"/><circle cx="-7" cy="-2" r="8" fill="${a}"/><circle cx="7" cy="-2" r="8" fill="${a}"/><circle cy="-8" r="9" fill="${a}"/><circle cx="-3" cy="-9" r="3" fill="${b}" opacity=".6"/><circle cx="6" cy="-3" r="2.5" fill="${b}" opacity=".6"/></g>`,
      )
      .join(''),
  shroom: (a, b) =>
    [
      [-12, -5],
      [11, -8],
      [2, 13],
    ]
      .map(
        ([x, y]) =>
          `<g transform="translate(${x} ${y})"><rect x="-4" y="-2" width="8" height="13" rx="3" fill="#fff6e6"/><path d="M-12 1A12 11 0 0 1 12 1Q0 5-12 1Z" fill="${b}"/><path d="M-10-1A10 9 0 0 1 9-2Q0 1-10-1Z" fill="${a}"/></g>`,
      )
      .join(''),
  wedge: (a, b) =>
    [
      [-12, -4, -30],
      [10, -8, 20],
      [2, 13, 80],
    ]
      .map(
        ([x, y, t]) =>
          `<g transform="translate(${x} ${y}) rotate(${t})"><path d="M-15-4A15 15 0 0 0 15-4Z" fill="${b}"/><path d="M-11.5-4A11.5 11.5 0 0 0 11.5-4Z" fill="${a}"/></g>`,
      )
      .join(''),
  cup: (a, b) =>
    `<circle r="24" fill="#9db0e6"/><circle cy="-1.5" r="23" fill="#dbe4ff"/><circle cy="-1" r="18.5" fill="${b}"/><circle cy="1" r="17" fill="${a}"/>`,
};
const SPOT = {
  1: [[80, 80, 1.35]],
  2: [
    [58, 78, 1.08],
    [106, 84, 1.02],
  ],
  3: [
    [57, 66, 1],
    [106, 66, 0.98],
    [82, 110, 0.95],
  ],
  4: [
    [56, 62, 0.92],
    [106, 60, 0.92],
    [106, 106, 0.9],
    [58, 109, 0.86],
  ],
};
function dish(m) {
  const r = seed(m.n),
    all = m.it.map((x) => x[0]).filter((k) => LOOK[k]),
    cups = all.filter((k) => LOOK[k][0] === 'cup'),
    nood = all.find((k) => ['bun', 'pho', 'mien'].includes(k)) || m.it.map((x) => x[0]).find((k) => ['bun', 'pho', 'mien'].includes(k)),
    food = all.filter((k) => !cups.includes(k) || all.length === 1).slice(0, 4),
    dry = /trộn|gỏi|đậu phụ, rau sống|nướng/i.test(m.n),
    at = (k, [x, y, z]) => `<g transform="translate(${x} ${y}) scale(${z})">${DRAW[LOOK[k][0]](LOOK[k][1], LOOK[k][2], r)}</g>`,
    side = cups.length && all.length > 1;
  let inner = '';
  if (nood) {
    const c = nood === 'mien' ? '#e3dcc6' : nood === 'pho' ? '#fffaf0' : '#ffffff';
    inner = `<circle cx="80" cy="80" r="56" fill="${dry ? '#f7f3e6' : '#e9b45f'}"/><circle cx="80" cy="82" r="53" fill="${dry ? '#fffdf5' : '#f2c777'}"/><g fill="none" stroke="${c}" stroke-width="${nood === 'pho' ? 6 : 3.5}" stroke-linecap="round">${Array.from({ length: 11 }, (_, i) => `<path d="M${38 + i * 3} ${50 + i * 6.5}q${14 + r() * 8} ${-14 - r() * 8} ${30} 0t${34 - r() * 8} 0" ${dry ? 'style="stroke:#e9e2cc"' : ''}/>`).join('')}</g>`;
  }
  inner += food.map((k, i) => at(k, SPOT[food.length][i])).join('');
  return `<svg class="dish" viewBox="0 0 160 160" aria-hidden="true"><ellipse cx="83" cy="87" rx="73" ry="72" fill="#0002"/><circle cx="80" cy="80" r="72" fill="${nood ? '#c8391f' : '#cfd8f2'}"/><circle cx="80" cy="79" r="70" fill="${nood ? '#e6503a' : '#fff'}"/><circle cx="80" cy="80" r="59" fill="${nood ? '#fff' : '#eef2fc'}"/>${inner}${side ? `<g transform="translate(131 129) scale(1.050)">${DRAW.cup(LOOK[cups[0]][1], LOOK[cups[0]][2])}</g>` : ''}</svg>`;
}
