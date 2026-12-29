const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Các tệp js là script thường dùng chung phạm vi, nên gộp lại để chạy thử ngoài trình duyệt.
function app(profile = {}, days = {}) {
  const src = ['util', 'exercises', 'foods', 'store', 'plan', 'views', 'coach']
    .map((n) => fs.readFileSync(path.join(__dirname, '..', 'js', n + '.js'), 'utf8'))
    .join('\n');
  const none = () => {};
  const ctx = vm.createContext({
    matchMedia: () => ({ matches: true }),
    addEventListener: none,
    ResizeObserver: class {
      observe() {}
    },
    document: { body: {} },
    localStorage: { getItem: () => null, setItem: none },
  });
  const p = {
    cm: 170,
    kg: 80,
    goal: 70,
    age: 30,
    sex: 'nam',
    job: 1.2,
    pl: 'nha',
    lv: 'moi',
    pace: 400,
    wd: [0, 2, 4],
    av: [],
    hc: [],
    ok: false,
    start: '2026-01-05',
    kg0: 80,
    kadj: 0,
    ...profile,
  };
  return vm.runInContext(
    `${src};P=${JSON.stringify(p)};D=${JSON.stringify(days)};({nutr,session,meal,clean,reply,add,X,SL,suggest,weekly,HC,dtext,mins,bmi,P,D})`,
    ctx,
  );
}
const json = (v) => JSON.parse(JSON.stringify(v));

test('calo theo công thức Mifflin-St Jeor', () => {
  const n = app().nutr();
  assert.equal(Math.round(n.tdee), Math.round((800 + 1062.5 - 150 + 5) * 1.2));
  assert.ok(n.k < n.tdee);
});
test('không bao giờ xuống dưới ngưỡng an toàn', () => {
  assert.equal(app({ cm: 150, kg: 60, goal: 50, pace: 550, kadj: -900 }).nutr().k, 1500);
  assert.equal(app({ sex: 'nu', cm: 150, kg: 60, goal: 50, pace: 550, kadj: -900 }).nutr().k, 1200);
});
test('không cắt calo cho người cần thận trọng', () => {
  for (const p of [{ age: 16 }, { hc: ['bau'], ok: true }, { hc: ['ed'] }, { hc: ['tim'] }, { cm: 190, kg: 60, goal: 60 }]) {
    const n = app(p).nutr();
    assert.ok(n.h && n.def === 0, JSON.stringify(p));
  }
});
test('chưa có ý kiến bác sĩ thì chỉ đi bộ', () => {
  assert.deepEqual(
    json(
      app({ hc: ['tim'] })
        .session('2026-01-05')
        .ex.map((e) => e.id),
    ),
    ['easywalk'],
  );
});
test('lịch tập tránh động tác gây đau', () => {
  const bad = {
    goi: ['squat', 'lunge', 'legpress'],
    lung: ['hinge', 'row', 'lunge', 'seatrow'],
    vai: ['press', 'chest', 'pulldown', 'wall', 'kneepush', 'pushup', 'birddog'],
    bau: ['bridge', 'deadbug', 'plank', 'kneeplank', 'legpress'],
    nga: ['lunge', 'plank'],
  };
  for (const [h, list] of Object.entries(bad))
    for (const pl of ['nha', 'gym']) {
      const a = app({ hc: [h], pl, ok: true });
      for (let i = 0; i < 84; i++)
        for (const e of a.session(a.add('2026-01-05', i))?.ex || []) assert.ok(!list.includes(e.id), `${h} ${pl} ${e.id}`);
    }
});
test('thực đơn không chứa món đã kiêng', () => {
  const a = app({ av: ['hs', 'sua', 'trung'] });
  for (let i = 0; i < 60; i++)
    for (const s of Object.keys(a.SL)) {
      const m = a.meal(a.add('2026-01-05', i), s);
      if (m) for (const [k] of m.it) assert.ok(!['thu', 'ngu', 'hoi', 'tom', 'sua', 'sc', 'trung'].includes(k), m.n);
    }
});
test('tình huống nguy hiểm được trả lời trước', () => {
  const a = app();
  assert.match(a.reply('Tôi tập xong bị đau ngực và mệt'), /115/);
  assert.match(a.reply('Nhịn ăn 3 ngày để giảm bụng được không'), /không khuyên/);
  assert.equal(a.reply('xyz'), null);
});
test('mọi câu hỏi gợi ý đều có trả lời', () => {
  const a = app();
  for (const q of [
    'Hôm nay tôi mệt, có nên tập không?',
    'Tối đói quá thì ăn gì?',
    'Đi ăn cưới thì ăn sao cho đỡ dư?',
    'Tập xong bị đau cơ, làm sao?',
    'Cân nặng đứng yên thì làm gì?',
    'Hôm nay tập gì?',
  ])
    assert.ok(a.reply(q), q);
});
test('tệp sao lưu bị sửa không đưa được mã lạ vào', () => {
  const o = json(app().clean({ P: { cm: '<img>' }, D: { '2026-01-05': { kg: '<b>', st: 900 }, __x: { kg: 60 } }, chat: 'x' }));
  assert.deepEqual(o, { P: null, D: { '2026-01-05': { st: 900 } }, chat: [] });
});

test('mọi tổ hợp tình trạng đều có buổi tập đủ bài và hợp lệ', () => {
  const hs = ['goi', 'lung', 'vai', 'bau', 'nga'];
  for (let m = 0; m < 32; m++)
    for (const pl of ['nha', 'gym'])
      for (const wd of [
        [0, 3],
        [0, 1, 2, 3, 4],
      ]) {
        const a = app({ hc: hs.filter((_, i) => m & (1 << i)), pl, wd, ok: true });
        for (let i = 0; i < 28; i++) {
          const x = a.session(a.add('2026-01-05', i));
          if (!x) continue;
          assert.ok(x.ex.length >= 2, `${m} ${pl}`);
          for (const e of x.ex) assert.ok(a.X[e.id] && (e.reps > 0 || e.sec > 0), e.id);
        }
      }
});
test('người lớn tuổi giảm nhẹ hơn và có bài thăng bằng', () => {
  const o = app({ age: 70, pace: 550 });
  assert.ok(o.nutr().def <= 256);
  assert.ok(o.session('2026-01-05').ex.some((e) => e.id === 'balance'));
});
test('bệnh nền cần bác sĩ đồng ý thì chưa mở kế hoạch', () => {
  for (const [k, , g] of app().HC) if (g) assert.equal(app({ hc: [k] }).session('2026-01-05').k, 'w', k);
});
test('ngày mệt tập nhẹ, ngày ốm nghỉ', () => {
  const full = app().session('2026-01-05'),
    low = app({}, { '2026-01-05': { rd: 'met' } }).session('2026-01-05');
  assert.ok(low.ex.length < full.ex.length && low.ex.every((e) => e.sets === 1));
  assert.equal(app({}, { '2026-01-05': { rd: 'dau' } }).session('2026-01-05'), null);
});
test('bỏ buổi thì độ khó không tăng', () => {
  const D = {};
  for (let i = 0; i < 60; i++)
    D['2026-' + (i < 31 ? '01-' + String(i + 1).padStart(2, '0') : '02-' + String(Math.min(28, i - 30)).padStart(2, '0'))] = {
      fb: 'vua',
    };
  const reps = (a) => a.session('2026-03-02').ex[0].reps;
  assert.ok(reps(app({ start: '2026-01-01' }, D)) > reps(app({ start: '2026-01-01' })));
});
test('mục tiêu gợi ý vừa sức và không thấp hơn mức khoẻ mạnh', () => {
  const { suggest, bmi } = app();
  assert.equal(suggest(100, 170, 30), 92);
  assert.equal(suggest(55, 170, 30), 55);
  for (let kg = 45; kg < 150; kg += 5) assert.ok(suggest(kg, 165, 30) === kg || bmi(suggest(kg, 165, 30), 165) > 22);
});
test('người ăn ngoài vẫn có món mỗi bữa', () => {
  const a = app({ eat: 'ngoai', av: ['hs', 'heo'] });
  for (let i = 0; i < 20; i++) for (const s of ['b', 'l', 'd']) assert.ok(a.meal(a.add('2026-01-05', i), s).away);
});
