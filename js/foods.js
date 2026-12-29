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
  loc: ['cá lóc', 97, 18.2, 'hs'],
  muc: ['mực tươi', 73, 16.3, 'hs'],
  lut: ['cơm gạo lứt', 345, 7.5],
  bap: ['bắp nếp luộc', 167, 4],
  dden: ['đậu đen khô', 325, 24.2],
  muop: ['mướp', 17, 0.9],
  ngot: ['rau ngót', 35, 5.3],
  mong: ['rau mồng tơi', 14, 2],
  dua: ['dứa', 38, 0.8],
  hau: ['dưa hấu', 16, 1.2],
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
const MEAT = ['uc', 'heo', 'bo', 'thu', 'ngu', 'hoi', 'tom', 'loc', 'muc'],
  STAR = ['gao', 'lut', 'bap', 'bun', 'pho', 'bmi', 'yen', 'khoai', 'mien'],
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
    [
      'Phở gà xé rau thơm',
      [['pho', 150], ['uc', 90], ['cai', 80]],
      'Luộc ức gà rồi xé, chan nước luộc đã nêm nhạt, thêm rau thơm.',
    ],
    [
      'Bắp nếp và trứng luộc',
      [['bap', 130], ['trung', 100], ['dl', 100]],
      'Luộc bắp và trứng chung một nồi khoảng 15 phút.',
    ],
    [
      'Bánh mì cá ngừ dưa chuột',
      [['bmi', 70], ['ngu', 90], ['dl', 100], ['ca', 50]],
      'Cá ngừ hấp chín, dằm với chanh và tiêu, kẹp cùng rau.',
    ],
    [
      'Cháo yến mạch thịt nạc',
      [['yen', 50], ['heo', 60], ['crot', 60], ['cai', 50]],
      'Nấu thịt băm với cà rốt cho chín kỹ, thêm yến mạch 3 phút cuối.',
    ],
    [
      'Sữa chua yến mạch dứa',
      [['yen', 45], ['sc', 200], ['dua', 120]],
      'Trộn sữa chua với yến mạch, để tủ lạnh qua đêm, thêm dứa khi ăn.',
    ],
    [
      'Bún mọc nấm',
      [['bun', 160], ['heo', 80], ['nam', 80], ['cai', 60]],
      'Viên thịt nạc băm, thả vào nước dùng nấm tới khi chín kỹ.',
    ],
    [
      'Khoai lang và sữa đậu nành',
      [['khoai', 200], ['nanh', 300], ['oi', 100]],
      'Hấp khoai, dùng sữa đậu nành ít đường hoặc không đường.',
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
    [
      'Cơm gạo lứt cá lóc kho, mồng tơi',
      [['lut', 65], ['loc', 140], ['mong', 200], ['dau0', 5]],
      'Kho cá nhạt với tiêu và gừng, mồng tơi nấu canh.',
    ],
    [
      'Cơm mực xào dứa cà chua',
      [['gao', 65], ['muc', 170], ['dua', 80], ['ca', 100], ['dl', 80], ['dau0', 7]],
      'Xào mực lửa lớn đến khi chín, thêm dứa và cà chua.',
    ],
    [
      'Cơm gà kho gừng, rau ngót',
      [['gao', 65], ['uc', 140], ['ngot', 150], ['dau0', 5]],
      'Kho gà với gừng và ít nước mắm, rau ngót nấu canh.',
    ],
    [
      'Bún cá lóc cà chua',
      [['bun', 180], ['loc', 140], ['ca', 120], ['cai', 100], ['dau0', 4]],
      'Nấu cá với cà chua và nghệ, thêm nhiều rau.',
    ],
    [
      'Cơm thịt nạc luộc, canh mướp',
      [['gao', 65], ['heo', 120], ['muop', 200], ['mong', 80], ['dau0', 4]],
      'Luộc thịt chín kỹ, dùng nước luộc nấu canh mướp.',
    ],
    [
      'Cơm tôm và bí đỏ xào',
      [['gao', 55], ['tom', 150], ['bdo', 200], ['dau0', 7]],
      'Áp chảo tôm, xào bí đỏ với tỏi tới khi mềm.',
    ],
    [
      'Cơm đậu đen, đậu phụ, cải luộc',
      [['gao', 40], ['dden', 30], ['dau', 170], ['cai', 200], ['dau0', 5]],
      'Ngâm đậu đen qua đêm, luộc mềm rồi nấu chung với gạo.',
    ],
    [
      'Bún bò rau củ',
      [['bun', 180], ['bo', 120], ['crot', 60], ['bc', 120], ['cai', 60]],
      'Nấu nước dùng với củ, cho thịt bò thái mỏng vào nấu chín.',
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
    [
      'Canh chua cá lóc, cơm',
      [['gao', 55], ['loc', 130], ['dua', 80], ['ca', 100], ['mong', 80], ['dau0', 3]],
      'Nấu cà chua và dứa trước, thả cá vào sau, nêm nhạt.',
    ],
    [
      'Cơm mực hấp gừng, súp lơ',
      [['gao', 55], ['muc', 180], ['slo', 200], ['dau0', 5]],
      'Hấp mực với gừng khoảng 7 phút, ăn kèm súp lơ luộc.',
    ],
    [
      'Cơm gà xào nấm cà rốt',
      [['gao', 50], ['uc', 130], ['nam', 120], ['crot', 80], ['dau0', 6]],
      'Xào gà chín trước, thêm nấm và cà rốt.',
    ],
    [
      'Phở bò nhiều rau',
      [['pho', 160], ['bo', 100], ['cai', 120], ['nam', 60]],
      'Nước dùng trong, vớt mỡ, thêm giá và rau thơm.',
    ],
    [
      'Miến mực rau cải',
      [['mien', 45], ['muc', 160], ['cai', 150], ['crot', 50], ['dau0', 4]],
      'Nấu mực với cà rốt, cho miến và rau vào cuối.',
    ],
    [
      'Cơm đậu phụ nhồi nấm, canh mướp',
      [['gao', 50], ['dau', 200], ['nam', 100], ['muop', 200], ['dau0', 5]],
      'Nhồi nấm băm vào đậu phụ rồi hấp, nấu canh mướp ăn kèm.',
    ],
    [
      'Khoai lang, ức gà, salad',
      [['khoai', 180], ['uc', 130], ['dl', 120], ['ca', 80], ['dau0', 5]],
      'Áp chảo gà, trộn salad với chanh và một thìa dầu.',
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
    [
      'Dưa hấu và sữa chua',
      [['hau', 250], ['sc', 100]],
      'Cắt sẵn dưa hấu để tủ lạnh cho tiện.',
    ],
    [
      'Dứa và sữa đậu nành',
      [['dua', 150], ['nanh', 200]],
      'Ăn dứa tươi, không chấm đường.',
    ],
    [
      'Nửa trái bắp nếp',
      [['bap', 85]],
      'Luộc, không phết bơ hay mỡ hành.',
    ],
    [
      'Dưa chuột và trứng luộc',
      [['dl', 200], ['trung', 50]],
      'Hợp những lúc thèm nhai.',
    ],
  ],
};
const SL = { b: ['Bữa sáng', 0.25], l: ['Bữa trưa', 0.35], d: ['Bữa tối', 0.3], s: ['Bữa phụ', 0.1] };
const OUT = [
  ['Cơm tấm bì chả, 1 phần', 600],
  ['Cơm sườn nướng, 1 phần', 411],
  ['Cơm thịt kho tàu, 1 phần', 650],
  ['Bánh mì chả lụa, 1 ổ', 400],
  ['Bánh bao, 1 cái', 328],
  ['Bún riêu, 1 tô', 490],
  ['Hủ tiếu mì, 1 tô', 410],
  ['Hủ tiếu xào, 1 phần', 646],
  ['Cháo lòng, 1 tô', 412],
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
// Bữa ăn ngoài quán: khẩu phần là phần nên ăn, không phải phần quán đưa ra.
const MO = {
  b: [
    [
      'Phở bò nạc',
      [
        ['pho', 150],
        ['bo', 80],
        ['dau0', 5],
      ],
      'Gọi thịt nạc, thêm giá và rau, xin ít nước béo, chừa lại nước dùng.',
    ],
    [
      'Bánh mì trứng',
      [
        ['bmi', 80],
        ['trung', 100],
        ['dl', 50],
        ['dau0', 8],
      ],
      'Dặn không bơ, không pa tê, thêm dưa leo và rau.',
    ],
    [
      'Khoai lang và trứng luộc',
      [
        ['khoai', 180],
        ['trung', 100],
      ],
      'Dễ mua ở hàng khoai hoặc cửa hàng tiện lợi.',
    ],
    [
      'Bún gà',
      [
        ['bun', 170],
        ['uc', 80],
        ['cai', 60],
        ['dau0', 4],
      ],
      'Bỏ da gà, xin thêm rau, chừa lại nước dùng.',
    ],
    [
      'Bánh mì đậu phụ',
      [
        ['bmi', 80],
        ['dau', 110],
        ['ca', 50],
        ['dau0', 8],
      ],
      'Dặn ít sốt, thêm rau.',
    ],
    [
      'Hủ tiếu thịt nạc',
      [['pho', 150], ['heo', 80], ['cai', 60], ['dau0', 5]],
      'Xin thịt nạc, bỏ tóp mỡ, thêm giá và rau.',
    ],
    [
      'Bắp nếp và sữa đậu nành',
      [['bap', 140], ['nanh', 300]],
      'Không phết mỡ hành, chọn sữa ít đường.',
    ],
    [
      'Miến gà buổi sáng',
      [['mien', 45], ['uc', 80], ['cai', 60], ['dau0', 4]],
      'Bỏ da gà, xin thêm rau, chừa lại nước dùng.',
    ],
  ],
  l: [
    [
      'Cơm gà luộc hoặc nướng',
      [
        ['gao', 65],
        ['uc', 120],
        ['raum', 150],
        ['dau0', 8],
      ],
      'Bỏ da, gọi hai phần rau, dặn không chan nước thịt.',
    ],
    [
      'Cơm cá kho và rau luộc',
      [
        ['gao', 65],
        ['thu', 100],
        ['bc', 150],
        ['dau0', 6],
      ],
      'Chọn khúc cá nạc, gạt bớt nước kho vì mặn.',
    ],
    [
      'Cơm thịt nạc và canh rau',
      [
        ['gao', 65],
        ['heo', 100],
        ['cai', 150],
        ['dau0', 10],
      ],
      'Chọn thịt nạc luộc hoặc kho, tránh thịt chiên xù và ba chỉ.',
    ],
    [
      'Cơm bò xào rau',
      [
        ['gao', 60],
        ['bo', 100],
        ['slo', 130],
        ['dau0', 12],
      ],
      'Xin ít dầu, gắp phần cái và để lại nước xào.',
    ],
    [
      'Cơm trứng và rau luộc',
      [
        ['gao', 65],
        ['trung', 100],
        ['raum', 180],
        ['dau0', 8],
      ],
      'Ưu tiên trứng luộc nếu quán có.',
    ],
    [
      'Cơm chay đậu phụ, rau luộc',
      [
        ['gao', 60],
        ['dau', 200],
        ['cai', 180],
        ['dau0', 8],
      ],
      'Chọn đậu kho hoặc sốt cà, bớt đồ chay chiên và chả giả mặn.',
    ],
    [
      'Bún cá',
      [['bun', 170], ['loc', 110], ['cai', 80], ['ca', 50], ['dau0', 6]],
      'Chọn cá hấp hoặc luộc thay cho cá chiên, thêm rau sống.',
    ],
    [
      'Cơm mực xào',
      [['gao', 60], ['muc', 130], ['cai', 120], ['dau0', 12]],
      'Dặn ít dầu, gọi thêm một phần canh rau.',
    ],
    [
      'Bún bò nạc, bỏ giò',
      [['bun', 170], ['bo', 90], ['bc', 80], ['dau0', 7]],
      'Xin thịt nạc, bỏ giò heo, chừa lại nước dùng.',
    ],
  ],
  d: [
    [
      'Bún thịt nạc nướng nhiều rau',
      [
        ['bun', 160],
        ['heo', 100],
        ['dl', 120],
        ['dau0', 7],
      ],
      'Bỏ chả giò và mỡ hành, chan ít nước mắm.',
    ],
    [
      'Phở gà bỏ da',
      [
        ['pho', 140],
        ['uc', 90],
        ['cai', 60],
        ['dau0', 5],
      ],
      'Thêm giá, bỏ quẩy, chừa lại nước dùng.',
    ],
    [
      'Miến gà',
      [
        ['mien', 50],
        ['uc', 100],
        ['cai', 80],
        ['dau0', 5],
      ],
      'Xin thêm rau, bỏ da gà.',
    ],
    [
      'Gỏi cuốn tôm, 4 cuốn',
      [
        ['bun', 130],
        ['tom', 130],
        ['cai', 80],
      ],
      'Chấm nước mắm chua ngọt thay cho tương đậu phộng.',
    ],
    [
      'Cơm cá và canh rau',
      [
        ['gao', 55],
        ['ngu', 120],
        ['cai', 180],
        ['dau0', 7],
      ],
      'Ăn canh và rau trước, cơm khoảng một bát vơi.',
    ],
    [
      'Bún đậu phụ, rau sống',
      [
        ['bun', 160],
        ['dau', 170],
        ['dl', 150],
        ['dau0', 10],
      ],
      'Xin đậu luộc hoặc chiên sơ, thật nhiều rau.',
    ],
    [
      'Cơm cá lóc kho và canh',
      [['gao', 55], ['loc', 120], ['mong', 150], ['dau0', 6]],
      'Gạt bớt nước kho, ăn canh trước.',
    ],
    [
      'Bún mực nhiều rau',
      [['bun', 160], ['muc', 130], ['cai', 100], ['ca', 50], ['dau0', 5]],
      'Chọn mực luộc hoặc hấp, thêm rau sống.',
    ],
    [
      'Phở bò nạc buổi tối',
      [['pho', 140], ['bo', 90], ['cai', 80], ['dau0', 5]],
      'Gọi thịt nạc, bỏ quẩy, thêm giá.',
    ],
  ],
};
