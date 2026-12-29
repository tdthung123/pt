/* ---------- Hình động tác: hông p, góc lưng t, đích bàn chân L, đích bàn tay A ---------- */
const st = (o = {}) => ({
  p: [110, 84],
  t: -90,
  L: [
    [113, 150, 1],
    [106, 150, 1],
  ],
  A: [
    [113, 82, -1],
    [107, 82, -1],
  ],
  ...o,
});
const seat = (
  A,
  L = [
    [136, 150, 1],
    [130, 150, 1],
  ],
) => ({ p: [100, 116], t: -94, L, A });
const kn = (x, y, t, sx) => ({
  p: [x, y],
  t,
  L: [
    [42, 133, 1],
    [42, 133, 1],
  ],
  A: [
    [sx, 150, -1],
    [sx, 150, -1],
  ],
});
const X = {
  march: {
    n: 'Đi bộ tại chỗ',
    m: 'Khởi động',
    c: ['Nhấc gối cao vừa sức, đánh tay tự nhiên', 'Giữ lưng thẳng, thở đều'],
    e: 'Dậm chân mạnh xuống sàn',
    a: st({
      L: [
        [128, 120, 1],
        [106, 150, 1],
      ],
      A: [
        [92, 72, -1],
        [132, 62, -1],
      ],
    }),
    b: st({
      L: [
        [108, 150, 1],
        [128, 120, 1],
      ],
      A: [
        [132, 62, -1],
        [92, 72, -1],
      ],
    }),
  },
  squat: {
    n: 'Đứng lên ngồi xuống ghế',
    m: 'Đùi, mông',
    c: [
      'Bàn chân rộng bằng vai, gót chạm sàn',
      'Đẩy mông ra sau như sắp ngồi, chạm nhẹ ghế rồi đứng lên',
      'Gối hướng theo mũi chân',
    ],
    e: 'Gối chụm vào trong hoặc nhấc gót',
    pr: 'chair',
    a: st(),
    b: st({
      p: [86, 117],
      t: -60,
      A: [
        [150, 78, -1],
        [146, 80, -1],
      ],
    }),
  },
  wall: {
    n: 'Chống đẩy với tường',
    m: 'Ngực, tay sau',
    c: ['Đứng cách tường một cánh tay, tay ngang ngực', 'Hạ ngực về phía tường, người thẳng như tấm ván', 'Đẩy ra và thở ra'],
    e: 'Võng lưng hoặc rụt cổ',
    pr: 'wall',
    a: {
      p: [97, 86],
      t: -75,
      L: [
        [80, 150, 1],
        [76, 150, 1],
      ],
      A: [
        [149, 50, -1],
        [149, 54, -1],
      ],
    },
    b: {
      p: [111, 92],
      t: -62,
      L: [
        [80, 150, 1],
        [76, 150, 1],
      ],
      A: [
        [149, 50, -1],
        [149, 54, -1],
      ],
    },
  },
  kneepush: {
    n: 'Chống đẩy quỳ gối',
    m: 'Ngực, tay sau',
    c: [
      'Gối trên thảm, tay rộng hơn vai một chút',
      'Siết bụng, giữ thẳng từ gối đến vai',
      'Hạ ngực chậm trong 2 giây rồi đẩy lên',
    ],
    e: 'Đẩy mông lên trước, vai lên sau',
    a: kn(100, 134, -28, 146),
    b: kn(102, 137, -7, 148),
  },
  pushup: {
    n: 'Chống đẩy',
    m: 'Ngực, tay sau, bụng',
    c: ['Người thẳng từ gót đến đầu', 'Khuỷu tay chếch khoảng 45 độ so với thân'],
    e: 'Võng thắt lưng',
    a: {
      p: [101, 123],
      t: -22,
      L: [
        [40, 148, 1],
        [40, 148, 1],
      ],
      A: [
        [146, 150, -1],
        [146, 150, -1],
      ],
    },
    b: {
      p: [105, 140],
      t: -5,
      L: [
        [40, 148, 1],
        [40, 148, 1],
      ],
      A: [
        [148, 150, -1],
        [148, 150, -1],
      ],
    },
  },
  bridge: {
    n: 'Nâng hông',
    m: 'Mông, đùi sau',
    c: ['Nằm ngửa, co gối, bàn chân sát sàn', 'Siết mông nâng hông đến khi vai, hông, gối thẳng hàng', 'Dừng 1 giây rồi hạ chậm'],
    e: 'Ưỡn thắt lưng để nâng cao hơn',
    a: {
      p: [112, 141],
      t: 180,
      L: [
        [154, 150, 1],
        [150, 150, 1],
      ],
      A: [
        [108, 150, -1],
        [106, 150, -1],
      ],
    },
    b: {
      p: [105, 119],
      t: 153,
      L: [
        [154, 150, 1],
        [150, 150, 1],
      ],
      A: [
        [106, 150, -1],
        [104, 150, -1],
      ],
    },
  },
  row: {
    n: 'Kéo chai nước gập người',
    m: 'Lưng, tay trước',
    w: 1,
    c: [
      'Gối hơi chùng, gập hông, lưng phẳng',
      'Kéo khuỷu tay về phía túi quần, ép hai bả vai',
      'Dùng hai chai nước hoặc ba lô nếu chưa có tạ',
    ],
    e: 'Giật người để lấy đà',
    a: {
      p: [92, 92],
      t: -28,
      L: [
        [110, 150, 1],
        [105, 150, 1],
      ],
      A: [
        [134, 113, -1],
        [130, 113, -1],
      ],
    },
    b: {
      p: [92, 92],
      t: -28,
      L: [
        [110, 150, 1],
        [105, 150, 1],
      ],
      A: [
        [112, 92, -1],
        [108, 92, -1],
      ],
    },
  },
  deadbug: {
    n: 'Bọ chết',
    m: 'Bụng sâu',
    per: 'mỗi bên',
    c: ['Nằm ngửa, ép thắt lưng xuống sàn', 'Duỗi tay và chân đối diện thật chậm', 'Thở ra khi duỗi'],
    e: 'Thắt lưng nhấc khỏi sàn',
    a: {
      p: [112, 142],
      t: 180,
      L: [
        [165, 118, 1],
        [162, 116, 1],
      ],
      A: [
        [68, 103, -1],
        [62, 103, -1],
      ],
    },
    b: {
      p: [112, 142],
      t: 180,
      L: [
        [177, 138, 1],
        [162, 116, 1],
      ],
      A: [
        [68, 103, -1],
        [26, 130, -1],
      ],
    },
  },
  birddog: {
    n: 'Duỗi tay chân đối diện',
    m: 'Lưng dưới, mông',
    per: 'mỗi bên',
    c: ['Quỳ bốn điểm, lưng phẳng', 'Duỗi tay phải và chân trái, giữ 2 giây, đổi bên'],
    e: 'Xoay hông sang một bên',
    a: {
      p: [90, 117],
      t: -5,
      L: [
        [58, 149, 1],
        [58, 149, 1],
      ],
      A: [
        [137, 150, -1],
        [134, 150, -1],
      ],
    },
    b: {
      p: [90, 117],
      t: -5,
      L: [
        [58, 149, 1],
        [26, 110, 1],
      ],
      A: [
        [178, 108, -1],
        [134, 150, -1],
      ],
    },
  },
  kneeplank: {
    n: 'Plank quỳ gối',
    m: 'Bụng',
    s: 1,
    c: ['Khuỷu tay ngay dưới vai', 'Siết bụng và mông, thở đều'],
    e: 'Nín thở hoặc võng lưng',
    a: {
      p: [100, 136],
      t: -14,
      L: [
        [42, 133, 1],
        [42, 133, 1],
      ],
      A: [
        [166, 148, -1],
        [166, 148, -1],
      ],
    },
    b: {
      p: [100, 134],
      t: -12,
      L: [
        [42, 133, 1],
        [42, 133, 1],
      ],
      A: [
        [166, 148, -1],
        [166, 148, -1],
      ],
    },
  },
  plank: {
    n: 'Plank',
    m: 'Bụng',
    s: 1,
    c: ['Khuỷu tay ngay dưới vai, người thành một đường thẳng', 'Dừng khi lưng bắt đầu võng'],
    e: 'Đẩy mông quá cao',
    a: {
      p: [104, 135],
      t: -12,
      L: [
        [40, 148, 1],
        [40, 148, 1],
      ],
      A: [
        [170, 148, -1],
        [170, 148, -1],
      ],
    },
    b: {
      p: [104, 133],
      t: -11,
      L: [
        [40, 148, 1],
        [40, 148, 1],
      ],
      A: [
        [170, 148, -1],
        [170, 148, -1],
      ],
    },
  },
  hinge: {
    n: 'Gập hông',
    m: 'Đùi sau, mông',
    w: 1,
    c: ['Đẩy hông ra sau, lưng phẳng, tạ hoặc chai nước đi sát chân', 'Dừng khi thấy căng đùi sau, siết mông đứng lên'],
    e: 'Cong lưng để với xuống thấp',
    a: st(),
    b: {
      p: [90, 88],
      t: -14,
      L: [
        [113, 150, 1],
        [106, 150, 1],
      ],
      A: [
        [132, 119, -1],
        [128, 119, -1],
      ],
    },
  },
  lunge: {
    n: 'Chùng chân bước lùi',
    m: 'Đùi, mông',
    per: 'mỗi chân',
    c: ['Bước một chân ra sau, hạ gối gần chạm sàn', 'Dồn lực vào gót chân trước để đứng lên', 'Vịn ghế nếu mất thăng bằng'],
    e: 'Gối trước đổ vào trong',
    a: st(),
    b: {
      p: [108, 111],
      t: -88,
      L: [
        [135, 150, 1],
        [70, 146, 1],
      ],
      A: [
        [112, 108, -1],
        [106, 108, -1],
      ],
    },
  },
  press: {
    n: 'Đẩy tạ qua đầu',
    m: 'Vai',
    w: 1,
    c: ['Tạ hoặc chai nước ngang vai, siết bụng', 'Đẩy thẳng lên, không khoá mạnh khuỷu tay'],
    e: 'Ngửa lưng ra sau',
    a: st({
      A: [
        [124, 34, -1],
        [118, 34, -1],
      ],
    }),
    b: st({
      A: [
        [114, -4, -1],
        [108, -4, -1],
      ],
    }),
  },
  calf: {
    n: 'Nhón gót',
    m: 'Bắp chân',
    c: ['Vịn tường, nhón cao rồi hạ chậm'],
    e: 'Nảy người lấy đà',
    a: st(),
    b: st({
      p: [110, 75],
      L: [
        [113, 141, 1],
        [106, 141, 1],
      ],
      A: [
        [113, 73, -1],
        [107, 73, -1],
      ],
    }),
  },
  legpress: {
    n: 'Đạp đùi trên máy',
    m: 'Đùi, mông',
    w: 1,
    pr: 'plate',
    c: ['Lưng và hông áp sát ghế suốt động tác', 'Hạ đến khi gối gập khoảng 90 độ, đẩy bằng cả bàn chân'],
    e: 'Khoá cứng gối khi duỗi',
    a: {
      p: [90, 132],
      t: -135,
      L: [
        [128, 98, 1],
        [126, 102, 1],
      ],
      A: [
        [84, 128, -1],
        [82, 128, -1],
      ],
    },
    b: {
      p: [90, 132],
      t: -135,
      L: [
        [145, 97, 1],
        [143, 101, 1],
      ],
      A: [
        [84, 128, -1],
        [82, 128, -1],
      ],
    },
  },
  chest: {
    n: 'Đẩy ngực trên máy',
    m: 'Ngực, tay sau',
    w: 1,
    pr: 'chair',
    c: ['Tay cầm ngang giữa ngực, vai hạ thấp', 'Đẩy ra 1 giây, về 2 giây'],
    e: 'Nhún vai',
    a: seat([
      [118, 76, -1],
      [114, 78, -1],
    ]),
    b: seat([
      [140, 72, -1],
      [136, 74, -1],
    ]),
  },
  pulldown: {
    n: 'Kéo xô',
    m: 'Lưng, tay trước',
    w: 1,
    pr: 'chair',
    c: ['Ngực mở, hơi ngả lưng', 'Kéo thanh xuống trên ngực bằng khuỷu tay, thả lên chậm'],
    e: 'Kéo sau gáy hoặc giật người',
    a: seat([
      [110, 27, -1],
      [104, 27, -1],
    ]),
    b: seat([
      [117, 64, -1],
      [112, 64, -1],
    ]),
  },
  seatrow: {
    n: 'Kéo cáp ngồi',
    m: 'Lưng giữa',
    w: 1,
    pr: 'chair',
    c: ['Lưng thẳng, kéo tay cầm về rốn', 'Ép bả vai 1 giây rồi thả chậm'],
    e: 'Ngả lưng ra sau quá nhiều',
    a: seat(
      [
        [139, 80, -1],
        [135, 82, -1],
      ],
      [
        [160, 140, 1],
        [157, 142, 1],
      ],
    ),
    b: seat(
      [
        [112, 92, -1],
        [108, 94, -1],
      ],
      [
        [160, 140, 1],
        [157, 142, 1],
      ],
    ),
  },
};
X.march.s = 1;
X.balance = {
  n: 'Đứng một chân vịn ghế',
  m: 'Thăng bằng',
  s: 1,
  per: 'mỗi bên',
  pr: 'chair',
  c: [
    'Đứng cạnh ghế chắc chắn hoặc bồn rửa, một tay vịn nhẹ',
    'Nhấc một chân lên khỏi sàn, mắt nhìn thẳng',
    'Hết giờ thì đổi chân',
  ],
  e: 'Đứng xa chỗ vịn',
  a: st({
    L: [
      [113, 150, 1],
      [106, 150, 1],
    ],
    A: [
      [72, 74, 1],
      [118, 80, -1],
    ],
  }),
  b: st({
    L: [
      [124, 130, 1],
      [106, 150, 1],
    ],
    A: [
      [72, 74, 1],
      [118, 80, -1],
    ],
  }),
};
X.walk = {
  ...X.march,
  n: 'Đi bộ nhanh',
  m: 'Tim phổi, đốt năng lượng',
  s: 1,
  c: ['Đi nhanh tới mức vẫn nói được câu ngắn nhưng không hát được', 'Ngoài trời, trên máy chạy bộ hoặc đi trong nhà đều được'],
  e: 'Đi quá nhanh ngay từ đầu',
};
X.easywalk = {
  ...X.walk,
  n: 'Đi bộ nhẹ',
  m: 'Vận động nhẹ',
  c: ['Đi thong thả, thở nhẹ, nói chuyện thoải mái như bình thường', 'Đi ở nơi bằng phẳng, tốt nhất có người đi cùng'],
  e: 'Đi nhanh tới mức hụt hơi',
};
const LADDER = { push: ['wall', 'kneepush', 'pushup'], core: ['kneeplank', 'plank'] };
const joint = (a, b, l1, l2, s) => {
  let dx = b[0] - a[0],
    dy = b[1] - a[1],
    d = Math.hypot(dx, dy) || 1,
    m = l1 + l2 - 0.4;
  if (d > m) {
    b = [a[0] + (dx / d) * m, a[1] + (dy / d) * m];
    dx = b[0] - a[0];
    dy = b[1] - a[1];
    d = m;
  }
  const h = Math.sqrt(Math.max(0, l1 * l1 - (d * d) / 4));
  return [a, [a[0] + dx / 2 + (dy / d) * h * s, a[1] + dy / 2 - (dx / d) * h * s], b];
};
const mix = (a, b, k) => (typeof a === 'number' ? a + (b - a) * k : a.map((v, i) => mix(v, b[i], k)));
function body(id, k) {
  let L;
  const x = X[id],
    a = x.a,
    b = x.b,
    p = mix(a.p, b.p, k),
    t = (mix(a.t, b.t, k) * Math.PI) / 180;
  L = mix(a.L, b.L, k);
  const A = mix(a.A, b.A, k);
  if (id === 'march' || id === 'walk' || id === 'easywalk')
    L = [mix(a.L[0], b.L[0], Math.min(1, 2 * k)), mix(a.L[1], b.L[1], Math.max(0, 2 * k - 1))];
  const u = [Math.cos(t), Math.sin(t)],
    s = [p[0] + u[0] * 46, p[1] + u[1] * 46],
    h = [s[0] + u[0] * 17 + (Math.abs(u[1]) > 0.5 ? 3 : 0), s[1] + u[1] * 17];
  const ln = (q, c, w) =>
    `<polyline points="${q.map((v) => v[0].toFixed(1) + ',' + v[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const leg = (l, f) => {
    const q = joint(p, l, 33, 33, l[2]),
      kx = [q[0][0] + (q[1][0] - q[0][0]) * 0.8, q[0][1] + (q[1][1] - q[0][1]) * 0.8],
      sh = [q[2][0] - q[1][0], q[2][1] - q[1][1]],
      flat = Math.abs(sh[0]) < Math.abs(sh[1]) * 1.6,
      ft = flat ? [q[2][0] + 9, q[2][1]] : [q[2][0] - (sh[1] > 0 ? -2 : 2), q[2][1] + (sh[0] < 0 ? 7 : -7)];
    return (
      ln(q, f ? '#c97f58' : '#f0ae86', 11) +
      ln([q[0], kx], f ? '#0a1238' : '#111d57', 14) +
      ln([q[2], ft], f ? '#c9cfe6' : '#fff', 8)
    );
  };
  const arm = (l, f) => {
    const q = joint(s, l, 22, 22, l[2]),
      z = q[2];
    return (
      ln(q, f ? '#c97f58' : '#f0ae86', 8) +
      ln([q[0], [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2]], f ? '#d8a800' : '#ffd02e', 11) +
      (x.w && id !== 'legpress'
        ? `<circle cx="${z[0].toFixed(1)}" cy="${z[1].toFixed(1)}" r="7" fill="${f ? '#7d1c14' : '#e6392b'}"/><circle cx="${z[0].toFixed(1)}" cy="${z[1].toFixed(1)}" r="2" fill="#fff"/>`
        : '')
    );
  };
  const f = L[0],
    plate =
      x.pr === 'plate'
        ? ln(
            [
              [f[0] + 3, f[1] - 26],
              [f[0] + 15, f[1] + 20],
            ],
            '#e6392b',
            7,
          )
        : '';
  return (
    plate +
    arm(A[1], 1) +
    leg(L[1], 1) +
    leg(L[0], 0) +
    ln([p, s], '#ffd02e', 20) +
    ln([s, h], '#e09c73', 9) +
    `<circle cx="${h[0].toFixed(1)}" cy="${h[1].toFixed(1)}" r="11.5" fill="#f0ae86"/><path d="M-11.500 0A11.500 11.500 0 0 1 11.500 0Q4-5-3-3Q-6 5-9 7Q-11.500 4-11.500 0Z" fill="#2a1a18" transform="translate(${h[0].toFixed(1)} ${h[1].toFixed(1)}) rotate(${((t * 180) / Math.PI + 90).toFixed(0)})"/>` +
    arm(A[0], 0)
  );
}
const PROP = {
  chair:
    '<path d="M58 78V150M58 125H102M100 125V150" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>',
  wall: '<path d="M153-16H240V154H153Z" fill="#fff" opacity=".22"/>',
  plate: '<path d="M42 82L84 146H110V152" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" opacity=".75"/>',
};
const FLOOR = '<path d="M-3000 154H3000V160H-3000Z" fill="#e6392b"/>';
const fig = (id, live) =>
  `<svg class="fig" ${live ? `data-ex="${id}"` : ''} viewBox="0 -16 240 176" role="img" aria-label="Hình động tác ${esc(X[id].n)}">${FLOOR}${PROP[X[id].pr] || ''}<g opacity=".32">${body(id, 0)}</g><g class="mv">${body(id, 1)}</g></svg>`;
const still = matchMedia('(prefers-reduced-motion:reduce)');
function tick(ms) {
  if (!still.matches)
    for (const s of document.querySelectorAll('svg[data-ex]')) {
      const id = s.dataset.ex,
        g = s.querySelector('.mv');
      if (g) {
        s.querySelector('g').style.display = 'none';
        g.innerHTML = body(id, 0.5 - 0.5 * Math.cos(ms / (id === 'march' || id === 'walk' || id === 'easywalk' ? 260 : 620)));
      }
    }
  requestAnimationFrame(tick);
}
