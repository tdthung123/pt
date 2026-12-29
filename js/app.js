/* ---------- Sự kiện ---------- */
const go = (v) => {
  tab = v;
  if (location.hash !== '#' + v) location.hash = v;
  render();
  scrollTo(0, 0);
};
const okKg = (v) => v >= 30 && v <= 250;
const ACT = {
  tab: (v) => go(v),
  edit() {
    editing = true;
    draft = { ...P, kg: curKg() };
    render();
    scrollTo(0, 0);
  },
  cancel() {
    editing = false;
    draft = null;
    render();
  },
  play: startPlay,
  stepb() {
    draft = readForm();
    stepF--;
    render();
    scrollTo(0, 0);
  },
  learn() {
    setDay(today(), (d) => {
      d.ls = 1;
    });
    render();
  },
  rd(v) {
    setDay(today(), (d) => {
      if (v) d.rd = v;
      else delete d.rd;
    });
    if (v === 'dau' || !v) {
      play = null;
      go('hom-nay');
    } else if (play) startPlay();
    else render();
  },
  quit() {
    play = null;
    render();
  },
  next() {
    play.i++;
    play.end = 0;
    render();
    scrollTo(0, 0);
  },
  prev() {
    play.i--;
    play.end = 0;
    render();
    scrollTo(0, 0);
  },
  skip() {
    play.end = 0;
    play.k = '';
    render();
  },
  timer() {
    play.end = Date.now() + plist()[play.i].sec * 1e3;
    play.k = 'w';
    render();
    clock();
  },
  set(v) {
    addSet(plist()[play.i], +v);
  },
  fb(v) {
    setDay(today(), (d) => {
      d.fb = v;
    });
    play = null;
    go('hom-nay');
    toast(
      v === 'nang'
        ? 'Đã ghi lại. Buổi sau PT sẽ cho nhẹ hơn.'
        : v === 'de'
          ? 'Tốt lắm. Buổi sau PT sẽ tăng nhẹ.'
          : 'Đã lưu buổi tập. Giữ nhịp này nhé.',
    );
  },
  wk(v) {
    sel = add(sel, +v);
    if (week(sel) === 0 && sel < P.start) sel = P.start;
    render();
  },
  sel(v) {
    sel = v;
    render();
  },
  mark() {
    setDay(sel, (d) => {
      d.ok = 1;
    });
    render();
  },
  swap(v) {
    setDay(today(), (d) => {
      d.sw = { ...d.sw, [v]: (d.sw?.[v] || 0) + 1 };
    });
    if (day(today()).ate?.[v] != null)
      setDay(today(), (d) => {
        d.ate[v] = meal(today(), v).kcal;
      });
    render();
  },
  out(v) {
    addFood(...OUT[v]);
  },
  backup,
  copyq,
  wipe() {
    if (!wipeAsk) {
      draft = readForm();
      wipeAsk = true;
      render();
      setTimeout(() => {
        if (wipeAsk) {
          wipeAsk = false;
          if (editing) {
            draft = readForm();
            render();
          }
        }
      }, 5000);
      return;
    }
    wipeAsk = false;
    localStorage.removeItem(LS);
    P = null;
    D = {};
    chat = [];
    draft = null;
    editing = false;
    stepF = 0;
    render();
    scrollTo(0, 0);
  },
  rmx(v) {
    setDay(today(), (d) => {
      d.ex.splice(+v, 1);
    });
    render();
  },
  copy() {
    navigator.clipboard.writeText($('#shop').textContent.split(', ').join('\n')).then(
      () => toast('Đã chép danh sách đi chợ.'),
      () => toast('Không chép được, bạn bôi đen để chép nhé.'),
    );
  },
  kadj(v) {
    P = { ...P, kadj: (P.kadj || 0) + +v };
    save();
    toast(`Mức ăn mới: ${vn(nutr().k)} kcal mỗi ngày.`);
    render();
  },
  rmw(v) {
    setDay(v, (d) => {
      delete d.kg;
    });
    render();
  },
  ask(_, b) {
    ask(b.textContent);
  },
  clr() {
    chat = [];
    save();
    render();
  },
};
let wipeAsk = false;
function addFood(n, k) {
  setDay(today(), (d) => {
    d.ex = [...(d.ex || []), { n, k }];
  });
  render();
  toast(`Đã thêm ${n}.`);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (b) ACT[b.dataset.a](b.dataset.v, b);
});
document.addEventListener('change', (e) => {
  const t = e.target,
    c = t.dataset.c;
  if (c === 'ate') {
    const m = meal(today(), t.dataset.v);
    setDay(today(), (d) => {
      d.ate = { ...d.ate };
      if (t.checked) d.ate[t.dataset.v] = m.kcal;
      else delete d.ate[t.dataset.v];
    });
    render();
  }
  if (c === 'ld') {
    const v = num(t.value);
    setDay(today(), (d) => {
      d.ld = { ...d.ld };
      if (v > 0 && v < 500) d.ld[t.dataset.v] = v;
      else delete d.ld[t.dataset.v];
    });
  }
  if (t.id === 'rf' && t.files[0]) restore(t.files[0]);
  if (t.name === 'hc') condOk();
});
document.addEventListener('input', (e) => {
  if (e.target.closest('#pf')) draft = readForm();
  if (e.target.id === 'cq') chatDraft = e.target.value;
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = e.target.id;
  if (id === 'pf') submit();
  if (id === 'cf') ask($('#cq').value);
  if (id === 'qk') {
    const a = $('#qkg')?.value.trim() || '',
      k = num(a),
      r = $('#qst').value.replace(/\D/g, '');
    if (a && !okKg(k)) return toast('Cân nặng cần từ 30 đến 250 kg.');
    if (+r > 100000) return toast('Số bước chưa hợp lý, bạn xem lại nhé.');
    setDay(today(), (d) => {
      if (a) d.kg = k;
      else if ($('#qkg')) delete d.kg;
      if (r) d.st = +r;
      else delete d.st;
    });
    render();
    toast('Đã lưu.');
  }
  if (id === 'wf') {
    const s = $('#wd8').value || today(),
      k = num($('#wkg').value);
    if (!okKg(k)) return toast('Cân nặng cần từ 30 đến 250 kg.');
    if (s > today()) return toast('Chưa thể ghi cho ngày sắp tới.');
    setDay(s, (d) => {
      d.kg = k;
    });
    render();
    toast('Đã lưu cân nặng.');
  }
  if (id === 'fx') {
    const n = $('#fn').value.trim(),
      k = Math.round(num($('#fk').value));
    if (!n || !(k >= 0 && k < 6000)) {
      $('#fm').textContent = 'Hãy nhập tên món và số calo.';
      return;
    }
    addFood(n, k);
  }
});
const TABS = ['ke-hoach', 'hom-nay', 'tap', 'an', 'tien-do', 'hoi-pt'],
  route = () => {
    const h = location.hash.slice(1);
    if (TABS.includes(h) && h !== tab) {
      tab = h;
      if (play) return;
      render();
      scrollTo(0, 0);
    }
  };
addEventListener('hashchange', route);
let cur = today();
setInterval(() => {
  clock();
  if (cur !== today() && !play && !typing()) {
    cur = today();
    sel = cur;
    render();
  }
}, 250);
// Mở trang ở hai thẻ thì thẻ này cập nhật theo thẻ kia.
addEventListener('storage', (e) => {
  if (e.key === LS && !editing) {
    load();
    if (!P) play = null;
    if (!play && !typing()) render();
  }
});
load();
route();
render();
requestAnimationFrame(tick);
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol))
  navigator.serviceWorker.register('sw.js').catch(() => {});
