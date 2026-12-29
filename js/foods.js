/* ---------- Món ăn: kcal và đạm trên 100 g ---------- */
const I = {
  gao: ['cơm', 344, 7.9],
  bun: ['bún tươi', 110, 1.7],
  pho: ['bánh phở', 143, 3.2],
  bmi: ['bánh mì', 249, 7.9],
  yen: ['yến mạch', 380, 13],
  khoai: ['khoai lang luộc', 119, 0.8],
  mien: ['miến dong khô', 332, 0.6],
  uc: ['ức gà bỏ da', 110, 23],
  heo: ['thịt heo nạc', 139, 19, 'heo'],
  bo: ['thịt bò nạc', 118, 21, 'bo'],
  trung: ['trứng gà', 166, 14.8, 'trung'],
  thu: ['cá thu', 166, 18.2, 'hs'],
  ngu: ['cá ngừ', 87, 21, 'hs'],
  hoi: ['cá hồi', 136, 22, 'hs'],
  tom: ['tôm', 82, 17.6, 'hs'],
  dau: ['đậu phụ', 95, 10.9, 'dn'],
  sua: ['sữa tươi không đường', 74, 3.9, 'sua'],
  sc: ['sữa chua không đường', 61, 3.3, 'sua'],
  nanh: ['sữa đậu nành ít đường', 40, 3.1, 'dn'],
  lac: ['đậu phộng rang', 573, 27.5, 'lac'],
  raum: ['rau muống', 25, 3],
  cai: ['cải xanh', 16, 1.7],
  slo: ['súp lơ xanh', 26, 3],
  bi: ['bí xanh', 12, 0.6],
  bdo: ['bí đỏ', 27, 0.3],
  bc: ['bắp cải', 29, 1.8],
  ca: ['cà chua', 20, 0.6],
  dl: ['dưa chuột', 16, 0.8],
  nam: ['nấm tươi', 35, 4],
  crot: ['cà rốt', 39, 1.5],
  dau0: ['dầu ăn', 900, 0],
  chuoi: ['chuối', 97, 1.5],
  oi: ['ổi', 38, 0.6],
  cam: ['cam', 38, 0.9],
  du: ['đu đủ chín', 35, 1],
  buoi: ['bưởi', 30, 0.2],
};
const MEAT = ['uc', 'heo', 'bo', 'thu', 'ngu', 'hoi', 'tom'],
  STAR = ['gao', 'bun', 'pho', 'bmi', 'yen', 'khoai', 'mien'],
  PRO = [...MEAT, 'dau', 'trung'];
const M = {
  b: [
    [
      'Yến mạch sữa chuối',
      [
        ['yen', 45],
        ['sua', 200],
        ['chuoi', 100],
      ],
      'Nấu yến mạch với sữa 3 phút, thêm chuối cắt lát.',
    ],
    [
      'Bánh mì trứng ốp la',
      [
        ['bmi', 70],
        ['trung', 100],
        ['dl', 100],
        ['dau0', 3],
      ],
      'Ốp trứng bằng chảo chống dính, ăn kèm dưa chuột.',
    ],
    [
      'Phở bò tự nấu ít béo',
      [
        ['pho', 150],
        ['bo', 90],
        ['cai', 80],
      ],
      'Dùng nước dùng trong, vớt mỡ, thêm nhiều rau.',
    ],
    [
      'Khoai lang, trứng luộc',
      [
        ['khoai', 180],
        ['trung', 100],
        ['oi', 150],
      ],
      'Luộc khoai và trứng từ tối hôm trước cho nhanh.',
    ],
    [
      'Bún gà rau thơm',
      [
        ['bun', 160],
        ['uc', 100],
        ['cai', 80],
      ],
      'Luộc gà, dùng luôn nước luộc làm nước dùng.',
    ],
    [
      'Yến mạch sữa đậu nành',
      [
        ['yen', 50],
        ['nanh', 250],
        ['chuoi', 100],
      ],
      'Ngâm yến mạch qua đêm trong tủ lạnh.',
    ],
    [
      'Bánh mì đậu phụ áp chảo',
      [
        ['bmi', 70],
        ['dau', 130],
        ['ca', 100],
        ['dau0', 3],
      ],
      'Áp chảo đậu phụ vàng hai mặt, kẹp cùng cà chua.',
    ],
  ],
  l: [
    [
      'Cơm ức gà áp chảo, súp lơ',
      [
        ['gao', 65],
        ['uc', 140],
        ['slo', 200],
        ['dau0', 8],
      ],
      'Ướp gà với tỏi, tiêu, nước mắm 15 phút rồi áp chảo.',
    ],
    [
      'Cơm cá thu sốt cà, rau muống',
      [
        ['gao', 65],
        ['thu', 120],
        ['ca', 100],
        ['raum', 200],
        ['dau0', 5],
      ],
      'Áp chảo cá, rim với cà chua. Rau muống luộc.',
    ],
    [
      'Cơm thịt heo nạc rim, canh bí',
      [
        ['gao', 65],
        ['heo', 120],
        ['bi', 200],
        ['cai', 100],
        ['dau0', 5],
      ],
      'Rim nhạt với hành tiêu, ăn canh trước khi ăn cơm.',
    ],
    [
      'Cơm bò xào nấm, bắp cải',
      [
        ['gao', 65],
        ['bo', 130],
        ['nam', 100],
        ['bc', 150],
        ['dau0', 8],
      ],
      'Xào bò lửa lớn thật nhanh, thêm nấm và bắp cải.',
    ],
    [
      'Cơm tôm rang, canh cải',
      [
        ['gao', 65],
        ['tom', 160],
        ['cai', 200],
        ['dau0', 8],
      ],
      'Rang tôm với hành, hạn chế thêm đường.',
    ],
    [
      'Cơm đậu phụ sốt cà, súp lơ',
      [
        ['gao', 60],
        ['dau', 220],
        ['ca', 150],
        ['slo', 200],
        ['dau0', 6],
      ],
      'Áp chảo đậu phụ, sốt cà chua với hành.',
    ],
    [
      'Cơm đậu phụ kho nấm, rau muống',
      [
        ['gao', 60],
        ['dau', 220],
        ['nam', 150],
        ['raum', 200],
        ['dau0', 5],
      ],
      'Kho nhạt với tiêu, thêm nấm cho đậm vị.',
    ],
  ],
  d: [
    [
      'Cơm cá hồi, salad dưa chuột',
      [
        ['gao', 50],
        ['hoi', 120],
        ['dl', 200],
        ['ca', 100],
        ['dau0', 5],
      ],
      'Áp chảo cá mặt da trước, vắt chanh khi ăn.',
    ],
    [
      'Miến gà nấm',
      [
        ['mien', 45],
        ['uc', 130],
        ['nam', 100],
        ['cai', 150],
      ],
      'Nấu gà xé với nấm, cho miến vào cuối.',
    ],
    [
      'Gỏi gà bắp cải, cơm',
      [
        ['gao', 50],
        ['uc', 140],
        ['bc', 200],
        ['crot', 60],
        ['lac', 8],
      ],
      'Trộn chanh, nước mắm, tỏi, ớt. Rắc ít đậu phộng.',
    ],
    [
      'Bún bò trộn rau',
      [
        ['bun', 170],
        ['bo', 120],
        ['dl', 150],
        ['cai', 100],
        ['dau0', 5],
      ],
      'Xào bò nhanh, trộn với bún và thật nhiều rau.',
    ],
    [
      'Cơm trứng chiên cà chua, canh cải',
      [
        ['gao', 50],
        ['trung', 150],
        ['ca', 150],
        ['cai', 150],
        ['dau0', 4],
      ],
      'Dùng chảo chống dính để bớt dầu.',
    ],
    [
      'Cơm cá ngừ áp chảo, rau muống',
      [
        ['gao', 55],
        ['ngu', 150],
        ['raum', 200],
        ['dau0', 7],
      ],
      'Áp chảo mỗi mặt khoảng 3 phút, rau muống luộc.',
    ],
    [
      'Canh đậu phụ nấm, cơm',
      [
        ['gao', 55],
        ['dau', 230],
        ['nam', 150],
        ['cai', 150],
        ['dau0', 4],
      ],
      'Nấu canh nhạt với gừng, ăn kèm cơm.',
    ],
    [
      'Bún đậu phụ, rau sống',
      [
        ['bun', 180],
        ['dau', 200],
        ['dl', 150],
        ['cai', 80],
        ['dau0', 6],
      ],
      'Áp chảo đậu phụ thay vì chiên ngập dầu.',
    ],
  ],
  s: [
    [
      'Sữa chua và đu đủ',
      [
        ['sc', 100],
        ['du', 150],
      ],
      'Chọn loại không đường.',
    ],
    [
      'Ổi và trứng luộc',
      [
        ['oi', 200],
        ['trung', 50],
      ],
      'Mang theo đi làm rất tiện.',
    ],
    [
      'Chuối và sữa đậu nành',
      [
        ['chuoi', 90],
        ['nanh', 150],
      ],
      'Hợp ăn trước khi tập 1 giờ.',
    ],
    [
      'Bưởi và ít đậu phộng',
      [
        ['buoi', 200],
        ['lac', 12],
      ],
      'Đong đậu phộng, đừng ăn thẳng từ gói.',
    ],
    [
      'Sữa tươi và cam',
      [
        ['sua', 180],
        ['cam', 150],
      ],
      'Ăn cả múi cam thay vì ép nước.',
    ],
    ['Khoai lang nhỏ', [['khoai', 110]], 'Luộc hoặc hấp, không chiên.'],
  ],
};
const SL = { b: ['Bữa sáng', 0.25], l: ['Bữa trưa', 0.35], d: ['Bữa tối', 0.3], s: ['Bữa phụ', 0.1] };
const OUT = [
  ['Phở bò, 1 tô', 400],
  ['Phở gà, 1 tô', 475],
  ['Bún bò Huế, 1 tô', 465],
  ['Bún chả giò nem nướng, 1 tô', 500],
  ['Bánh xèo, 1 cái', 430],
  ['Gỏi cuốn gà, 1 cuốn', 190],
  ['Chả giò, 1 cuốn', 160],
  ['Gỏi đu đủ gà, 1 đĩa', 260],
  ['Coca, 1 lon 330 ml', 139],
  ['Bánh mì không, 1 ổ 80 g', 200],
];
