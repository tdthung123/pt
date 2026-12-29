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
/* ---------- Động tác bổ sung ---------- */
const two = (x, y, s = 1) => [
    [x, y, s],
    [x - 4, y, s],
  ],
  stand2 = [
    [113, 150, 1],
    [106, 150, 1],
  ],
  lie = { p: [112, 142], t: 180 },
  crook = [
    [154, 150, 1],
    [150, 150, 1],
  ];
Object.assign(X, {
  wallsit: {
    n: 'Ngồi tựa tường',
    m: 'Đùi, mông',
    s: 1,
    pr: 'wallb',
    c: ['Tựa cả lưng vào tường, trượt xuống như ngồi ghế', 'Gối thẳng hàng với cổ chân, mới tập thì ngồi cao hơn', 'Thở đều suốt thời gian giữ'],
    e: 'Nín thở hoặc chống tay lên đùi',
    a: { p: [72, 112], t: -90, L: [[104, 150, 1], [100, 150, 1]], A: [[96, 102, -1], [92, 102, -1]] },
    b: { p: [72, 118], t: -90, L: [[104, 150, 1], [100, 150, 1]], A: [[96, 107, -1], [92, 107, -1]] },
  },
  stepup: {
    n: 'Bước lên bậc',
    m: 'Đùi, mông',
    per: 'mỗi chân',
    pr: 'step',
    c: ['Dùng bậc thang thấp và chắc, vịn tay nếu cần', 'Đặt cả bàn chân lên bậc rồi đứng thẳng lên', 'Bước xuống chậm, có kiểm soát'],
    e: 'Lấy đà bằng chân dưới',
    a: { p: [100, 86], t: -80, L: [[128, 132, 1], [94, 150, 1]], A: [[96, 78, -1], [124, 72, -1]] },
    b: { p: [125, 67], t: -90, L: [[130, 132, 1], [122, 132, 1]], A: [[142, 52, -1], [112, 60, -1]] },
  },
  goblet: {
    n: 'Squat ôm tạ',
    m: 'Đùi, mông',
    w: 1,
    c: ['Ôm một quả tạ sát ngực', 'Hạ mông xuống giữa hai gót, ngực mở', 'Đẩy cả bàn chân để đứng lên'],
    e: 'Gối chụm vào trong hoặc nhấc gót',
    a: st({ A: two(128, 52, -1) }),
    b: st({ p: [88, 116], t: -66, A: two(126, 86, -1) }),
  },
  sbridge: {
    n: 'Nâng hông một chân',
    m: 'Mông, đùi sau',
    per: 'mỗi chân',
    c: ['Nằm ngửa, một chân co, một chân duỗi', 'Đẩy bằng gót chân co để nâng hông', 'Giữ hai bên hông ngang nhau'],
    e: 'Hông lệch sang một bên',
    a: { p: [112, 141], t: 180, L: [[154, 150, 1], [172, 122, 1]], A: [[108, 150, -1], [106, 150, -1]] },
    b: { p: [105, 119], t: 153, L: [[154, 150, 1], [166, 98, 1]], A: [[106, 150, -1], [104, 150, -1]] },
  },
  donkey: {
    n: 'Quỳ đá chân sau',
    m: 'Mông',
    per: 'mỗi bên',
    c: ['Quỳ bốn điểm, siết bụng, lưng phẳng', 'Đẩy một chân ra sau và lên ngang hông', 'Hạ chậm, không để gối chạm mạnh xuống sàn'],
    e: 'Võng lưng để đá cao hơn',
    a: { p: [90, 117], t: -5, L: [[58, 149, 1], [58, 149, 1]], A: [[137, 150, -1], [134, 150, -1]] },
    b: { p: [90, 117], t: -5, L: [[58, 149, 1], [28, 98, 1]], A: [[137, 150, -1], [134, 150, -1]] },
  },
  superman: {
    n: 'Nằm sấp nâng ngực',
    m: 'Lưng dưới',
    c: ['Nằm sấp, tay đưa ra trước, mắt nhìn xuống sàn', 'Nâng nhẹ ngực và tay lên khỏi sàn, dừng 2 giây', 'Hạ xuống thật chậm'],
    e: 'Ngửa cổ hoặc giật người lên',
    a: { p: [96, 143], t: -1, L: [[31, 147, 1], [31, 147, 1]], A: [[186, 146, -1], [184, 146, -1]] },
    b: { p: [96, 143], t: -17, L: [[31, 143, 1], [31, 143, 1]], A: [[182, 112, -1], [180, 114, -1]] },
  },
  dip: {
    n: 'Chống tay lên ghế',
    m: 'Tay sau, vai',
    pr: 'chair',
    c: ['Ghế chắc, tựa vào tường, tay bám mép ghế', 'Hạ mông sát mép ghế tới khi khuỷu tay gập vừa phải', 'Gối gập càng nhiều thì càng dễ'],
    e: 'Hạ quá sâu làm đau vai',
    a: { p: [116, 121], t: -92, L: two(158, 150), A: [[100, 119, 1], [98, 119, 1]] },
    b: { p: [116, 138], t: -92, L: two(158, 150), A: [[100, 119, 1], [98, 119, 1]] },
  },
  curl: {
    n: 'Cuốn tay trước',
    m: 'Tay trước',
    w: 1,
    c: ['Khuỷu tay ép sát thân', 'Cuốn tạ hoặc chai nước lên ngang vai, hạ chậm'],
    e: 'Đung đưa người lấy đà',
    a: st({ A: two(116, 81, -1) }),
    b: st({ A: two(126, 42, -1) }),
  },
  squatpress: {
    n: 'Ngồi đứng rồi đẩy tay',
    m: 'Toàn thân',
    w: 1,
    pr: 'chair',
    c: ['Giữ hai chai nước ngang vai, ngồi chạm nhẹ ghế', 'Đứng lên rồi đẩy tay qua đầu', 'Thở ra khi đẩy lên'],
    e: 'Làm quá nhanh làm mất thăng bằng',
    a: { p: [86, 117], t: -66, L: stand2, A: two(120, 68, -1) },
    b: st({ A: two(114, -4, -1) }),
  },
  crunch: {
    n: 'Gập bụng nhẹ',
    m: 'Bụng',
    c: ['Nằm ngửa co gối, tay trượt trên đùi', 'Nhấc vai khỏi sàn vài phân, thở ra', 'Hạ chậm, cằm cách ngực một nắm tay'],
    e: 'Kéo cổ hoặc bật cả lưng dậy',
    a: { ...lie, L: crook, A: two(108, 128, -1) },
    b: { p: [112, 142], t: 206, L: crook, A: two(114, 112, -1) },
  },
  climber: {
    n: 'Leo núi chậm',
    m: 'Bụng, tim phổi',
    s: 1,
    c: ['Chống tay thẳng, người như tấm ván', 'Kéo từng gối về ngực, đổi chân đều', 'Mệt thì chống tay lên ghế cho dễ hơn'],
    e: 'Mông nhổm cao',
    a: { p: [101, 121], t: -22, L: [[106, 146, 1], [40, 148, 1]], A: two(146, 150, -1) },
    b: { p: [101, 121], t: -22, L: [[40, 148, 1], [106, 146, 1]], A: two(146, 150, -1) },
  },
  boxing: {
    n: 'Đấm gió',
    m: 'Tim phổi, vai',
    s: 1,
    c: ['Chân trước chân sau, gối hơi chùng', 'Đấm thẳng luân phiên hai tay, xoay nhẹ hông', 'Nhịp vừa đủ để vẫn nói được câu ngắn'],
    e: 'Duỗi khoá mạnh khuỷu tay',
    a: { p: [106, 88], t: -84, L: [[126, 150, 1], [86, 150, 1]], A: [[153, 46, -1], [126, 40, -1]] },
    b: { p: [106, 88], t: -84, L: [[126, 150, 1], [86, 150, 1]], A: [[126, 40, -1], [153, 46, -1]] },
  },
  highknee: {
    n: 'Nâng cao gối',
    m: 'Tim phổi, bụng',
    s: 1,
    c: ['Nâng gối ngang hông, tiếp đất bằng nửa bàn chân trước', 'Không cần nhảy, chỉ cần nhịp đều'],
    e: 'Ngả người ra sau',
    a: st({ L: [[132, 108, 1], [106, 150, 1]], A: [[90, 68, -1], [132, 56, -1]] }),
    b: st({ L: [[108, 150, 1], [132, 108, 1]], A: [[132, 56, -1], [90, 68, -1]] }),
  },
  sitknee: {
    n: 'Ngồi ghế nâng gối',
    m: 'Bụng, đùi trước',
    per: 'mỗi bên',
    pr: 'chair',
    c: ['Ngồi thẳng ở nửa trước ghế, tay bám mép ghế', 'Nâng từng gối lên, dừng 1 giây rồi hạ'],
    e: 'Ngả lưng ra sau để nâng gối',
    a: seat(two(106, 118, 1)),
    b: seat(two(106, 118, 1), [[138, 130, 1], [130, 150, 1]]),
  },
  sitbox: {
    n: 'Ngồi ghế đấm gió',
    m: 'Tim phổi nhẹ',
    s: 1,
    pr: 'chair',
    c: ['Ngồi thẳng, bàn chân đặt chắc trên sàn', 'Đấm luân phiên hai tay ra trước, thở đều'],
    e: 'Rụt vai lên sát tai',
    a: seat([[140, 74, -1], [116, 72, -1]]),
    b: seat([[116, 72, -1], [140, 74, -1]]),
  },
  shoulderm: {
    n: 'Đẩy vai trên máy',
    m: 'Vai',
    w: 1,
    pr: 'chair',
    c: ['Lưng tựa ghế, tay cầm ngang tai', 'Đẩy lên chậm, không khoá mạnh khuỷu tay'],
    e: 'Ưỡn lưng khỏi ghế',
    a: seat(two(116, 58, -1)),
    b: seat(two(104, 27, -1)),
  },
  tricep: {
    n: 'Kéo cáp tay sau',
    m: 'Tay sau',
    w: 1,
    c: ['Khuỷu tay ép sát thân', 'Ấn tay cầm xuống tới khi tay duỗi, thả lên chậm'],
    e: 'Đẩy bằng vai thay vì tay',
    a: st({ t: -84, A: two(134, 54, -1) }),
    b: st({ t: -84, A: two(124, 82, -1) }),
  },
  legcurl: {
    n: 'Gập chân sau trên máy',
    m: 'Đùi sau',
    w: 1,
    pr: 'chair',
    c: ['Chỉnh đệm nằm ngay trên gót', 'Kéo gót về phía dưới ghế, thả ra chậm'],
    e: 'Nhấc mông khỏi ghế',
    a: seat(two(106, 116, 1), two(162, 128)),
    b: seat(two(106, 116, 1), two(118, 146)),
  },
  bike: {
    n: 'Đạp xe tại chỗ',
    m: 'Tim phổi',
    s: 1,
    pr: 'bike',
    c: ['Chỉnh yên ngang hông, gối còn hơi chùng khi đạp xuống', 'Đạp nhẹ 3 phút đầu rồi tăng dần'],
    e: 'Để yên quá thấp làm mỏi gối',
    a: { p: [92, 84], t: -62, L: [[128, 118, 1], [116, 140, 1]], A: two(150, 62, 1) },
    b: { p: [92, 84], t: -62, L: [[116, 140, 1], [128, 118, 1]], A: two(150, 62, 1) },
  },
  armswing: {
    n: 'Vung tay mở vai',
    m: 'Khởi động vai',
    s: 1,
    c: ['Đưa hai tay từ dưới lên cao rồi hạ xuống nhẹ nhàng', 'Chỉ đưa tới tầm thấy dễ chịu'],
    e: 'Vung mạnh lấy đà',
    a: st(),
    b: st({ A: two(122, -3, -1) }),
  },
  /* Giãn cơ: giữ yên, không nhún. */
  s_calf: {
    n: 'Giãn bắp chân với tường',
    m: 'Bắp chân',
    s: 1,
    per: 'mỗi bên',
    pr: 'wall',
    c: ['Hai tay chống tường, một chân lùi ra sau', 'Giữ gót chân sau chạm sàn, giữa chừng đổi bên'],
    e: 'Nhấc gót chân sau',
    a: { p: [106, 90], t: -74, L: [[122, 150, 1], [66, 146, 1]], A: two(149, 50, -1) },
    b: { p: [110, 91], t: -72, L: [[122, 150, 1], [66, 146, 1]], A: two(149, 50, -1) },
  },
  s_quad: {
    n: 'Kéo gót ra sau',
    m: 'Đùi trước',
    s: 1,
    per: 'mỗi bên',
    c: ['Vịn tường, nắm cổ chân kéo nhẹ về mông', 'Hai gối sát nhau, giữa chừng đổi bên'],
    e: 'Ưỡn lưng',
    a: st({ L: [[92, 88, 1], [108, 150, 1]], A: [[94, 78, 1], [140, 60, -1]] }),
    b: st({ L: [[92, 82, 1], [108, 150, 1]], A: [[94, 76, 1], [140, 60, -1]] }),
  },
  s_fold: {
    n: 'Gập người thả lỏng',
    m: 'Đùi sau, lưng',
    s: 1,
    c: ['Gối hơi chùng, thả người và tay xuống', 'Cúi tới mức căng nhẹ, thở chậm'],
    e: 'Nhún để chạm sàn',
    a: { p: [96, 88], t: 38, L: stand2, A: two(136, 144, -1) },
    b: { p: [96, 88], t: 46, L: stand2, A: two(132, 148, -1) },
  },
  s_chest: {
    n: 'Mở ngực',
    m: 'Ngực, vai trước',
    s: 1,
    c: ['Đan tay sau lưng, kéo vai ra sau', 'Ngực mở, thở sâu và chậm'],
    e: 'Đẩy cổ ra trước',
    a: st({ A: two(92, 76, 1) }),
    b: st({ t: -93, A: two(80, 68, 1) }),
  },
  s_child: {
    n: 'Tư thế em bé',
    m: 'Lưng, hông',
    s: 1,
    c: ['Quỳ, ngồi mông về gót, vươn tay ra trước', 'Trán thả gần sàn, thở vào lưng'],
    e: 'Cố ép mông xuống khi đau gối',
    a: { p: [72, 126], t: 12, L: two(62, 149), A: two(160, 149, -1) },
    b: { p: [70, 128], t: 13, L: two(62, 149), A: two(162, 149, -1) },
  },
  s_knee: {
    n: 'Nằm ôm gối',
    m: 'Lưng dưới, mông',
    s: 1,
    c: ['Nằm ngửa, ôm hai gối về phía ngực', 'Thả lỏng vai, thở chậm'],
    e: 'Nhấc đầu và vai lên',
    a: { ...lie, L: two(118, 104), A: two(94, 112, -1) },
    b: { ...lie, L: two(112, 102), A: two(90, 112, -1) },
  },
  s_breath: {
    n: 'Ngồi thở sâu',
    m: 'Hồi phục',
    s: 1,
    pr: 'chair',
    c: ['Ngồi thẳng, đặt tay lên bụng', 'Hít vào 4 nhịp, thở ra 6 nhịp'],
    e: 'Nhấc vai khi hít vào',
    a: seat(two(112, 98, -1)),
    b: seat(two(115, 97, -1)),
  },
});
// Nhóm cơ, dùng cho thư viện và khi đổi bài.
const GR = {
  chan: ['Chân', ['squat', 'wallsit', 'stepup', 'lunge', 'legpress', 'goblet', 'squatpress', 'calf']],
  mong: ['Mông', ['bridge', 'hinge', 'sbridge', 'donkey', 'legcurl']],
  nguc: ['Ngực', ['wall', 'kneepush', 'pushup', 'chest']],
  lung: ['Lưng', ['row', 'superman', 'seatrow', 'pulldown']],
  tay: ['Vai, tay', ['press', 'curl', 'dip', 'shoulderm', 'tricep']],
  bung: ['Bụng', ['sitknee', 'deadbug', 'birddog', 'crunch', 'kneeplank', 'plank', 'climber']],
  tim: ['Tim phổi', ['walk', 'boxing', 'highknee', 'sitbox', 'bike', 'balance']],
  gian: ['Giãn cơ', ['s_calf', 's_quad', 's_fold', 's_chest', 's_child', 's_knee', 's_breath']],
};
const groupOf = (id) => Object.keys(GR).find((g) => GR[g][1].includes(id)) || 'tim';
const GYM_ONLY = ['legpress', 'goblet', 'legcurl', 'chest', 'seatrow', 'pulldown', 'shoulderm', 'tricep', 'bike'];
const HARD = ['pushup', 'plank', 'sbridge', 'climber', 'squatpress', 'dip', 'lunge', 'highknee', 'superman'];
const FAST = { march: 260, walk: 260, easywalk: 380, highknee: 230, boxing: 200, sitbox: 260, bike: 240, climber: 320 };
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
      (x.w && id !== 'legpress' && id !== 'legcurl'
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
  wallb: '<path d="M-20-16H58V154H-20Z" fill="#fff" opacity=".22"/>',
  step: '<path d="M112 136H172V154H112Z" fill="#fff" opacity=".75"/>',
  bike: '<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".7"><path d="M80 88H104M92 90L100 128H142L150 66M142 66H158M84 150H168M100 128L92 150M142 128L160 150"/><circle cx="122" cy="129" r="12"/></g>',
  chair:
    '<path d="M58 78V150M58 125H102M100 125V150" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>',
  wall: '<path d="M153-16H240V154H153Z" fill="#fff" opacity=".22"/>',
  plate: '<path d="M42 82L84 146H110V152" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" opacity=".75"/>',
};
const FLOOR = '<path d="M-3000 154H3000V160H-3000Z" fill="#e6392b"/>';
const fig = (id, live) =>
  `<svg class="fig g-${groupOf(id)}" ${live ? `data-ex="${id}"` : ''} viewBox="0 -16 240 176" role="img" aria-label="Hình động tác ${esc(X[id].n)}">${FLOOR}${PROP[X[id].pr] || ''}<g opacity=".32">${body(id, 0)}</g><g class="mv">${body(id, 1)}</g></svg>`;
const still = matchMedia('(prefers-reduced-motion:reduce)');
function tick(ms) {
  if (!still.matches)
    for (const s of document.querySelectorAll('svg[data-ex]')) {
      const id = s.dataset.ex,
        g = s.querySelector('.mv');
      if (g) {
        s.querySelector('g').style.display = 'none';
        g.innerHTML = body(id, 0.5 - 0.5 * Math.cos(ms / (FAST[id] || (id.startsWith('s_') ? 1400 : 620))));
      }
    }
  requestAnimationFrame(tick);
}
