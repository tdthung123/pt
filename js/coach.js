/* PT trả lời theo bộ hướng dẫn có sẵn, chạy hoàn toàn trong trình duyệt. */
const ASK = [
  'Hôm nay tôi mệt, có nên tập không?',
  'Tối đói quá thì ăn gì?',
  'Đi ăn cưới thì ăn sao cho đỡ dư?',
  'Tập xong bị đau cơ, làm sao?',
  'Cân nặng đứng yên thì làm gì?',
  'Hôm nay tập gì?',
];
const plain = (t) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
// Thứ tự quan trọng: tình huống nguy hiểm luôn được xét trước.
const QA = [
  [
    /dau nguc|tuc nguc|kho tho|\bngat\b|choang|chong mat|tim dap (loan|nhanh bat thuong)/,
    () =>
      'Hãy dừng tập ngay, ngồi hoặc nằm nghỉ. Nếu đau ngực, khó thở hoặc choáng không dứt trong vài phút, gọi 115. Dù đã đỡ, bạn vẫn nên đi khám trước khi tập lại.',
  ],
  [
    /moc hong|non (ra|sau)|nhin an|nhin doi|thuoc giam can|tra giam can|bo an|tuyet thuc/,
    () =>
      'Mình không khuyên nhịn ăn, móc họng hay dùng thuốc, trà giảm cân. Chúng làm mất cơ, mất nước và có thể nguy hiểm. Nếu bạn thấy khó kiểm soát việc ăn hoặc lo lắng nhiều về cân nặng, hãy nói chuyện với bác sĩ hay người bạn tin tưởng.',
  ],
  [
    /mang thai|co thai|co bau|cho con bu|tieu duong|huyet ap|benh tim|uong thuoc|benh nen/,
    () =>
      'Trường hợp này cần bác sĩ xem trước khi đổi cách ăn hoặc tập. Bạn hãy chọn đúng mục Sức khoẻ trong Hồ sơ, web sẽ chuyển sang kế hoạch nhẹ nhàng trong lúc chờ.',
  ],
  [
    /dau (goi|lung|vai|khop|co tay|co chan|hong)|chan thuong|bong gan/,
    () =>
      'Đau khớp hoặc đau nhói thì bỏ động tác gây đau, đừng cố. Vào Hồ sơ, chọn đau gối, đau lưng hoặc đau vai, web sẽ đổi sang động tác khác. Nếu đau quá một tuần, sưng hoặc tê, hãy đi khám.',
  ],
  [
    /dau co|nhuc|e am|moi co/,
    () =>
      'Đau mỏi cơ sau 1 đến 2 ngày là bình thường khi mới tập, thường hết trong khoảng 3 ngày. Hãy đi bộ nhẹ, ngủ đủ, ăn đủ đạm. Vẫn tập được nếu chỉ hơi ê. Nếu đau nhiều thì nghỉ thêm một ngày.',
  ],
  [
    /\bmet\b|luoi|khong muon tap|thieu ngu|mat ngu|bi sot|dang sot|cam cum|\bom\b|benh/,
    () =>
      'Nếu đang sốt hoặc ốm thì nghỉ hẳn. Nếu chỉ mệt vì làm việc hay thiếu ngủ, hãy khởi động 5 phút rồi tự hỏi lại. Khá hơn thì tập một hiệp mỗi bài, vẫn mệt thì đi bộ nhẹ và ngủ sớm.',
  ],
  [
    /cuoi|tiec|nhau|lien hoan|sinh nhat|bia|ruou|nha hang|buffet/,
    () =>
      'Trước tiệc hãy ăn một bữa nhẹ có đạm, đừng để bụng đói. Vào tiệc ăn món luộc, hấp, gỏi trước, bỏ bớt da và nước sốt. Uống xen nước lọc, vì bia rượu cũng nhiều calo. Hôm sau quay lại bình thường, không cần nhịn bù.',
  ],
  [
    /dung yen|khong giam|chung lai|khong xuong|cham giam|tang can|tang lai/,
    () =>
      review()[0] +
      ' Bạn có thể xem biểu đồ ở mục Tiến độ. Hãy nhìn xu hướng vài tuần, vì cân nặng từng ngày thay đổi theo muối, nước và giấc ngủ.',
  ],
  [
    /tra sua|nuoc ngot|do ngot|banh keo|them ngot/,
    () =>
      'Không cần cấm hẳn. Bạn thử giảm còn 1 lần mỗi tuần, chọn cỡ nhỏ, ít đường, ít topping, và ghi vào mục Ăn. Ngày thường đổi sang sữa chua không đường với trái cây.',
  ],
  [
    /(?<!thay )\bdoi\b(?! (mon|lich|bai|sang|dong|chan))|an vat|them an|an khuya|an dem/,
    () =>
      noK()
        ? 'Đói là tín hiệu bình thường, bạn cứ ăn một phần nhẹ có đạm và trái cây. Nếu việc ăn uống làm bạn lo lắng, hãy nói chuyện với chuyên gia.'
        : `Uống một ly nước rồi chờ 10 phút. Vẫn đói thì ăn thật: ${(meal(today(), 's') || { n: 'trái cây hoặc sữa chua không đường' }).n.toLowerCase()} là đủ. Nếu tối nào cũng đói, hãy tăng rau và đạm ở bữa trưa. Hôm nay bạn đã ghi ${vn(eaten(today()))} trên ${vn(nutr().k)} kcal.`,
  ],
  [
    /hom nay tap|tap gi|bai tap nao|lich tap/,
    () => {
      const x = session(today());
      return x
        ? `Hôm nay là ${x.n.toLowerCase()}, khoảng ${mins(x)} phút: ${x.ex.map((e) => X[e.id].n + ' ' + dtext(e)).join('; ')}.`
        : `Hôm nay nghỉ tập. Bạn đi bộ thoải mái khoảng ${vn(steps(today()))} bước là được.`;
    },
  ],
  [
    /an gi|thuc don|mon gi|nau gi/,
    () =>
      'Thực đơn hôm nay: ' +
      Object.keys(SL)
        .map((k) => [SL[k][0], meal(today(), k)])
        .filter((x) => x[1])
        .map(([a, m]) => a.toLowerCase() + ' ' + m.n.toLowerCase())
        .join('; ') +
      '. Vào mục Ăn để xem khẩu phần và đổi món.',
  ],
  [
    /calo|kcal|an bao nhieu/,
    () =>
      noK()
        ? 'Với hồ sơ của bạn, web không đưa số calo. Hãy ăn đều bữa và hỏi chuyên gia dinh dưỡng.'
        : `Mức ăn hiện tại của bạn là khoảng ${vn(nutr().k)} kcal mỗi ngày. Con số này tính từ chiều cao, cân nặng, tuổi và mức vận động, nên sẽ đổi khi bạn cập nhật cân nặng.`,
  ],
  [
    /\bdam\b|protein|whey/,
    () =>
      `Mục tiêu của bạn khoảng ${nutr().pro} g đạm mỗi ngày. Chia đều các bữa với thịt nạc, cá, trứng, đậu phụ, sữa. Whey chỉ là cách bổ sung cho tiện, không bắt buộc.`,
  ],
  [
    /mo bung|bung mo|giam bung|\beo\b|sau mui/,
    () =>
      'Không thể chọn chỗ để giảm mỡ. Bụng sẽ nhỏ dần khi tổng lượng mỡ giảm nhờ ăn vừa đủ, tập toàn thân và đi bộ. Bài bụng giúp cơ khoẻ và dáng thẳng hơn.',
  ],
  [
    /bo com|cat tinh bot|tinh bot|an com|low ?carb|keto/,
    () =>
      'Không cần bỏ cơm. Giữ khoảng một bát mỗi bữa chính theo thực đơn, thêm rau và đạm. Bỏ hẳn tinh bột giảm cân nhanh lúc đầu chủ yếu là nước, và khó theo lâu.',
  ],
  [
    /may gio|gio nao|buoi sang|buoi toi|luc nao/,
    () => 'Giờ tốt nhất là giờ bạn đều được. Tập sau bữa chính khoảng 2 giờ. Nếu tập tối, nên xong trước khi ngủ ít nhất 1 giờ.',
  ],
  [
    /chay bo|cardio|di bo|buoc chan/,
    () =>
      `Mới bắt đầu thì đi bộ nhanh là đủ tốt và đỡ hại khớp. Mục tiêu hôm nay của bạn là ${vn(steps(today()))} bước. Khi đi 30 phút thấy dễ, bạn có thể xen 1 phút chạy chậm và 2 phút đi.`,
  ],
  [
    /nuoc|uong/,
    () =>
      'Uống khi khát và nhìn màu nước tiểu, vàng nhạt là ổn. Đa số người lớn cần khoảng 1,5 đến 2 lít mỗi ngày, trời nóng hoặc tập nhiều thì thêm.',
  ],
  [
    /bao lau|khi nao|may tuan|may thang/,
    () => {
      const n = nutr(),
        l = curKg() - P.goal;
      return n.def && l > 0
        ? `Còn ${vn(l, 1)} kg nữa. Theo mức ăn hiện tại, ước tính khoảng ${Math.ceil((l * 7700) / n.def / 7)} tuần. Thực tế thường chậm dần về sau.`
        : n.h || 'Bạn đang ở mức giữ cân.';
    },
  ],
  [
    /bo buoi|nghi tap|quen tap|ban qua|khong co thoi gian/,
    () =>
      'Lỡ một buổi thì tập buổi kế tiếp, không cần bù gấp đôi. Ngày quá bận, làm 10 phút: đứng lên ngồi xuống ghế, chống đẩy tường, nâng hông, mỗi bài một hiệp.',
  ],
];
function reply(t) {
  const q = plain(t),
    h = QA.find((x) => x[0].test(q));
  return h ? h[1]() : null;
}
function ask(t) {
  t = t.trim();
  if (!t) return;
  const r = reply(t);
  chatDraft = '';
  chat = [
    ...chat,
    { r: 'u', t },
    {
      r: 'a',
      t:
        r ||
        'Câu này nằm ngoài những gì mình được soạn sẵn. Bạn thử hỏi ngắn hơn, ví dụ "đau cơ", "đói buổi tối", "ăn tiệc". Bạn cũng có thể bấm "Chép câu hỏi cho AI" rồi dán vào ứng dụng AI bạn hay dùng.',
    },
  ].slice(-20);
  save();
  render();
  $('#cl')?.lastElementChild?.scrollIntoView({ block: 'nearest' });
}
function copyq() {
  const u = [...chat].reverse().find((m) => m.r === 'u'),
    q = $('#cq').value.trim() || u?.t;
  if (!q) return toast('Hãy nhập câu hỏi trước.');
  navigator.clipboard.writeText(ctx() + '\n\nCâu hỏi: ' + q).then(
    () => toast('Đã chép câu hỏi kèm hồ sơ tập của bạn.'),
    () => toast('Trình duyệt không cho chép.'),
  );
}
function vChat() {
  return `<div class="w sec stk" style="max-width:820px"><h1>Hỏi PT</h1><p>PT trả lời các câu hỏi thường gặp theo hướng dẫn soạn sẵn, dựa trên hồ sơ của bạn. Phần này không phải AI và không thay thế bác sĩ.</p>
<div class="chat" id="cl" aria-live="polite">${chat.map((m) => `<div class="msg ${m.r === 'u' ? 'me' : 'pt'}">${esc(m.t)}</div>`).join('')}</div><div class="row">${ASK.map((x) => `<button data-a="ask">${x}</button>`).join('')}</div>
<form id="cf" style="gap:10px"><label class="f" for="cq">Câu hỏi của bạn<textarea id="cq" rows="2" maxlength="1500">${esc(chatDraft)}</textarea></label><div class="row"><button class="pri">Gửi</button><button type="button" data-a="copyq">Chép câu hỏi cho AI</button>${chat.length ? '<button type="button" class="txt" data-a="clr">Xoá cuộc trò chuyện</button>' : ''}</div><p class="soft">Bản chép có tuổi, cân nặng và tình trạng sức khoẻ của bạn. Chỉ dán vào nơi bạn tin tưởng.</p></form>${
    learned(add(today(), 1))
      ? `<h2>Các bài đã học</h2><div>${lessons()
          .slice(0, learned(add(today(), 1)))
          .map(
            (l) =>
              `<details style="border-top:1px solid var(--line)"><summary>${l[0]}</summary><p style="padding-bottom:12px">${l[1]}</p></details>`,
          )
          .join('')}</div>`
      : ''
  }</div>`;
}
function ctx() {
  const s = today(),
    n = nutr(),
    x = session(s),
    hcn = Object.fromEntries(HC);
  return `Bạn là huấn luyện viên cá nhân (PT) giảm cân, trả lời bằng tiếng Việt đời thường, thân thiện, ngắn gọn (dưới 150 từ), cụ thể, làm được ngay. Không dùng markdown, không emoji. Không bao giờ khuyên nhịn ăn kéo dài, thuốc giảm cân, ăn dưới ${n.floor} kcal, hay giảm quá 1 kg mỗi tuần. Nếu có đau ngực, ngất, khó thở: bảo dừng tập và gọi 115. Nếu có dấu hiệu bệnh lý hoặc rối loạn ăn uống: nhẹ nhàng khuyên gặp bác sĩ, không đưa số calo.
Hồ sơ: ${P.sex}, ${P.age} tuổi, cao ${P.cm} cm, nặng ${curKg()} kg, mục tiêu ${P.goal} kg, tập ${P.pl === 'gym' ? 'phòng gym' : 'ở nhà'}, ${P.lv === 'moi' ? 'mới bắt đầu' : 'đã quen tập'}, sức khoẻ: ${(P.hc || []).map((k) => hcn[k]).join(', ') || 'không ghi gì'}${gated() ? ' (chưa có ý kiến bác sĩ, chỉ gợi ý đi bộ nhẹ)' : ''}, kiêng: ${(P.av || []).join(', ') || 'không'} (hs = hải sản, dn = đậu nành, lac = đậu phộng).
${n.h ? 'Lưu ý: ' + n.h + ' Không khuyên cắt calo.' : `Mục tiêu ${n.k} kcal, ${n.pro} g đạm mỗi ngày.`} Hôm nay ${WDL[wdi(s)]} ${dm(s)}, tuần ${week(s) + 1}. Buổi tập: ${x ? x.n + ' (' + x.ex.map((e) => X[e.id].n + ' ' + dtext(e)).join('; ') + ')' + (done(s) ? ', đã xong' : ', chưa xong') : 'ngày nghỉ'}. ${noK() ? '' : `Đã ăn ${eaten(s)} kcal.`} Thực đơn: ${Object.keys(
    SL,
  )
    .map((k) => SL[k][0] + ' ' + (meal(s, k)?.n || ''))
    .join('; ')}. Cân gần đây: ${weights()
    .slice(-6)
    .map((w) => dm(w[0]) + ' ' + w[1] + 'kg')
    .join(', ')}.`;
}
