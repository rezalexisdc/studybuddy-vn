// Sinh học 11, chương 4 (Sinh trưởng và phát triển ở sinh vật): Phát triển ở thực vật có hoa.
const r = String.raw;

const ptTvPhotoperiod = `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke="none" font-size="11" text-anchor="middle"><text x="305" y="20">Cây</text><text x="305" y="34">ngày ngắn</text><text x="367" y="20">Cây</text><text x="367" y="34">ngày dài</text></g>
<g stroke="none"><text x="6" y="67">Ngày dài</text><text x="6" y="112">Ngày ngắn</text><text x="6" y="157">Ngắt đêm</text></g>
<g fill="none" stroke-width="1.2"><rect x="80" y="50" width="120" height="26"/><rect x="80" y="95" width="60" height="26"/><rect x="80" y="140" width="60" height="26"/><rect x="196.25" y="140" width="7.5" height="26"/></g>
<g stroke-width="1.2" opacity="0.85"><rect x="200" y="50" width="60" height="26"/><rect x="140" y="95" width="120" height="26"/><rect x="140" y="140" width="56.25" height="26"/><rect x="203.75" y="140" width="56.25" height="26"/></g>
<g stroke="none" font-size="10" text-anchor="middle"><text x="200" y="135">chớp sáng</text></g>
<g stroke="none" text-anchor="middle">
<text x="305" y="67">Không</text><text x="367" y="67">Ra hoa</text>
<text x="305" y="112">Ra hoa</text><text x="367" y="112">Không</text>
<text x="305" y="157">Không</text><text x="367" y="157">Ra hoa</text>
</g>
<g stroke-width="1"><line x1="80" y1="176" x2="260" y2="176"/><line x1="80" y1="176" x2="80" y2="181"/><line x1="125" y1="176" x2="125" y2="181"/><line x1="170" y1="176" x2="170" y2="181"/><line x1="215" y1="176" x2="215" y2="181"/><line x1="260" y1="176" x2="260" y2="181"/></g>
<g stroke="none" font-size="11" text-anchor="middle"><text x="80" y="194">0</text><text x="125" y="194">6</text><text x="170" y="194">12</text><text x="215" y="194">18</text><text x="260" y="194">24 giờ</text></g>
<rect x="80" y="207" width="16" height="12" fill="none" stroke-width="1.2"/><text x="102" y="217" stroke="none" font-size="11">sáng</text>
<rect x="150" y="207" width="16" height="12" stroke-width="1.2" opacity="0.85"/><text x="172" y="217" stroke="none" font-size="11">tối</text>
</svg>`;

export default {
  title: "Phát triển ở thực vật có hoa",
  goals: [
    r`Mô tả được vòng đời của cây có hoa và các nhân tố chi phối sự ra hoa: tuổi cây, nhiệt độ thấp, quang chu kì, hormone.`,
    r`Phân biệt được cây ngày ngắn, cây ngày dài, cây trung tính; giải thích được vai trò của độ dài đêm và phytochrome.`,
    r`Phân tích được thí nghiệm về quang chu kì và nêu được ứng dụng điều khiển ra hoa trong sản xuất.`,
  ],
  blocks: [
    { type: "heading", text: "Vòng đời của cây có hoa" },
    {
      type: "text",
      text: r`Vòng đời của cây có hoa bắt đầu từ hạt: hạt nảy mầm thành cây con, cây con lớn lên thành cây trưởng thành (giai đoạn sinh dưỡng). Khi đủ điều kiện, cây chuyển sang ra hoa, thụ phấn, thụ tinh, tạo quả và hạt (giai đoạn sinh sản). Hạt mới lại bắt đầu một vòng đời mới.`,
    },
    {
      type: "text",
      text: r`Thời điểm chuyển từ sinh dưỡng sang ra hoa rất quan trọng: ra hoa đúng lúc giúp cây tạo hạt trong mùa thuận lợi. Sự ra hoa chịu ảnh hưởng của cả nhân tố bên trong và bên ngoài.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhân tố", "Ảnh hưởng đến sự ra hoa"],
        rows: [
          ["Tuổi cây", "Cây phải đạt một độ tuổi nhất định (thường tính bằng số lá thật) mới ra hoa"],
          ["Nhiệt độ thấp (xuân hoá)", "Một số cây chỉ ra hoa sau khi trải qua một thời gian lạnh, ví dụ lúa mì mùa đông, bắp cải"],
          ["Quang chu kì", "Tương quan độ dài ngày và đêm quyết định sự ra hoa của nhiều loài"],
          ["Hormone", "Lá cảm nhận điều kiện ra hoa và tạo hormone ra hoa (florigen), chất này di chuyển đến đỉnh chồi làm mô phân sinh tạo hoa"],
        ],
      },
    },
    { type: "heading", text: "Quang chu kì" },
    {
      type: "key",
      title: "Ba nhóm cây theo quang chu kì",
      text: r`Cây ngày ngắn ra hoa khi đêm dài hơn một độ dài tới hạn (ví dụ: cúc, đậu tương, thuốc lá, nhiều giống lúa mùa). Cây ngày dài ra hoa khi đêm ngắn hơn độ dài tới hạn (ví dụ: lúa mì, củ cải đường, rau diếp, thanh long). Cây trung tính ra hoa không phụ thuộc độ dài ngày (ví dụ: cà chua, dưa chuột, hướng dương).`,
    },
    {
      type: "text",
      text: r`Thí nghiệm cho thấy cây thực sự "đo" độ dài của đêm liên tục, không phải độ dài ngày. Nếu đêm dài bị ngắt quãng bởi một lần chớp sáng ngắn, đêm bị cắt thành hai đêm ngắn: cây ngày ngắn không ra hoa nữa, còn cây ngày dài lại ra hoa. Ngược lại, ngắt quãng ban ngày bằng một khoảng tối ngắn hầu như không ảnh hưởng.`,
    },
    {
      type: "figure",
      svg: ptTvPhotoperiod,
      caption: r`Ba chế độ chiếu sáng trong chu kì 24 giờ với cây có độ dài đêm tới hạn khoảng 12 giờ. Chớp sáng giữa đêm cắt đêm dài 16 giờ thành hai đêm ngắn chưa đến 8 giờ.`,
    },
    { type: "heading", text: "Phytochrome: sắc tố cảm nhận ánh sáng" },
    {
      type: "list",
      items: [
        r`Phytochrome là sắc tố protein ở lá, tồn tại ở hai dạng chuyển hoá qua lại: $P_r$ (hấp thụ ánh sáng đỏ, khoảng 660 nm) và $P_{fr}$ (hấp thụ ánh sáng đỏ xa, khoảng 730 nm).`,
        r`Ánh sáng đỏ chuyển $P_r$ thành $P_{fr}$. Ánh sáng đỏ xa chuyển $P_{fr}$ về $P_r$. Trong tối, $P_{fr}$ chậm chạp chuyển dần về $P_r$.`,
        r`$P_{fr}$ là dạng hoạt động. Ban ngày $P_{fr}$ tích luỹ; đêm càng dài thì $P_{fr}$ còn lại càng ít. Lượng $P_{fr}$ cao kích thích cây ngày dài ra hoa và ức chế cây ngày ngắn ra hoa.`,
        r`Phytochrome còn điều khiển nảy mầm của một số hạt (như hạt xà lách cần ánh sáng đỏ mới nảy mầm), sự mở lá, sự vươn dài thân.`,
      ],
    },
    {
      type: "key",
      title: "Lần chiếu cuối cùng quyết định",
      text: r`Khi chiếu xen kẽ ánh sáng đỏ (Đ) và đỏ xa (ĐX) giữa đêm, kết quả phụ thuộc vào lần chiếu cuối: kết thúc bằng Đ thì phytochrome ở dạng $P_{fr}$, giống như đêm bị ngắt; kết thúc bằng ĐX thì phytochrome về dạng $P_r$, như đêm không bị ngắt.`,
    },
    {
      type: "example",
      q: r`Trồng một loài cây X trong các buồng chiếu sáng có độ dài ngày khác nhau (chu kì 24 giờ), không ngắt đêm. Kết quả: ngày 10 giờ: ra hoa; ngày 12 giờ: ra hoa; ngày 13 giờ: ra hoa; ngày 14 giờ: không ra hoa; ngày 16 giờ: không ra hoa. Cây X thuộc nhóm nào? Độ dài đêm tới hạn nằm trong khoảng nào?`,
      steps: [
        r`Cây ra hoa khi ngày ngắn (13 giờ trở xuống) và không ra hoa khi ngày dài (14 giờ trở lên): X là cây ngày ngắn.`,
        r`Đổi sang độ dài đêm: ngày 13 giờ ứng với đêm $24 - 13 = 11$ giờ (ra hoa); ngày 14 giờ ứng với đêm $24 - 14 = 10$ giờ (không ra hoa).`,
        r`Cây ngày ngắn cần đêm dài hơn độ dài tới hạn, nên đêm tới hạn nằm giữa 10 và 11 giờ.`,
        r`Vậy X là cây ngày ngắn, độ dài đêm tới hạn trong khoảng 10 - 11 giờ.`,
      ],
    },
    {
      type: "example",
      q: r`Cây X ở trên được trồng với ngày 10 giờ, đêm 14 giờ. Giữa đêm, người ta chiếu các chớp sáng ngắn theo thứ tự: lô A: Đ; lô B: Đ rồi ĐX; lô C: Đ, ĐX, Đ; lô D: không chiếu. Lô nào ra hoa?`,
      steps: [
        r`Lô D: đêm 14 giờ liên tục, dài hơn đêm tới hạn, cây ngày ngắn ra hoa.`,
        r`Lô A: chiếu Đ, phytochrome chuyển sang $P_{fr}$, đêm coi như bị cắt đôi (mỗi nửa 7 giờ): không ra hoa.`,
        r`Lô B: lần cuối là ĐX, $P_{fr}$ về $P_r$, đêm coi như không bị ngắt: ra hoa.`,
        r`Lô C: lần cuối là Đ, giống lô A: không ra hoa.`,
        r`Vậy lô B và lô D ra hoa; lô A và lô C không ra hoa.`,
      ],
    },
    { type: "heading", text: "Ứng dụng điều khiển ra hoa" },
    {
      type: "list",
      items: [
        r`Hoa cúc là cây ngày ngắn, tự nhiên ra hoa vào mùa thu. Người trồng thắp đèn vào ban đêm để cắt đêm dài, giữ cây chưa ra hoa, cây có thêm thời gian lớn; ngừng thắp đèn đúng lúc để cúc nở vào dịp Tết.`,
        r`Thanh long là cây ngày dài. Vào mùa đêm dài, nông dân thắp đèn ban đêm để thanh long ra hoa trái vụ.`,
        r`Xử lí lạnh hạt hoặc cây con (xuân hoá) để cây cần lạnh ra hoa đúng mong muốn.`,
        r`Chọn giống phù hợp quang chu kì của vùng và mùa vụ; dùng giống trung tính khi muốn gieo trồng nhiều vụ trong năm.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Tên gọi theo ngày nhưng cây thực ra đo độ dài đêm. Cây ngày ngắn đúng hơn là "cây đêm dài".`,
        r`Cây ngày ngắn không nhất thiết cần ngày dưới 12 giờ: nó cần đêm dài hơn đêm tới hạn của chính loài đó.`,
        r`Bộ phận cảm nhận quang chu kì là lá, không phải đỉnh chồi. Đỉnh chồi chỉ nhận tín hiệu (florigen) từ lá.`,
        r`$P_{fr}$ (dạng hấp thụ đỏ xa) mới là dạng hoạt động, được tạo ra khi chiếu ánh sáng đỏ.`,
        r`Ngắt đêm có tác dụng; ngắt ngày bằng một khoảng tối ngắn thì hầu như không.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dạng phytochrome có hoạt tính sinh học, được tạo ra khi lá được chiếu ánh sáng đỏ, là`,
      options: [r`$P_r$, hấp thụ ánh sáng đỏ.`, r`$P_{fr}$, hấp thụ ánh sáng đỏ xa.`, r`$P_r$, hấp thụ ánh sáng đỏ xa.`, r`$P_{fr}$, hấp thụ ánh sáng xanh tím.`],
      answer: 1,
      explain: r`Ánh sáng đỏ chuyển $P_r$ thành $P_{fr}$. $P_{fr}$ hấp thụ ánh sáng đỏ xa (khoảng 730 nm) và là dạng hoạt động.`,
    },
    {
      kind: "choice",
      q: r`Người trồng hoa cúc ở Đà Lạt thắp đèn vào ban đêm trong nhiều tuần trước Tết nhằm mục đích chính là`,
      options: [
        r`cung cấp thêm năng lượng để cây quang hợp ban đêm.`,
        r`sưởi ấm cho cây vì đêm Đà Lạt lạnh.`,
        r`cắt đêm dài để cây chưa ra hoa, chờ đến thời điểm mong muốn.`,
        r`kích thích cây ra hoa sớm vì cúc là cây ngày dài.`,
      ],
      answer: 2,
      explain: r`Cúc là cây ngày ngắn, cần đêm dài liên tục mới ra hoa. Ánh đèn cắt đêm dài thành hai đêm ngắn, nên cây tiếp tục sinh trưởng mà chưa ra hoa. Khi ngừng thắp đèn, cây ra hoa đúng dịp Tết.`,
    },
    {
      kind: "tf",
      q: r`Một loài cây Y có độ dài đêm tới hạn là 10 giờ. Trồng cây Y trong 4 chế độ (chu kì 24 giờ): (1) ngày 16 giờ, đêm 8 giờ; (2) ngày 8 giờ, đêm 16 giờ; (3) ngày 8 giờ, đêm 16 giờ có chớp sáng đỏ ở giờ thứ 8 của đêm; (4) giống (3) nhưng ngay sau chớp đỏ là chớp đỏ xa. Chỉ có chế độ (1) và (3) cho cây ra hoa.`,
      statements: [
        {
          text: r`Cây Y là cây ngày dài.`,
          answer: true,
          explain: r`Cây ra hoa ở đêm ngắn 8 giờ (chế độ 1) và không ra hoa ở đêm dài 16 giờ liên tục (chế độ 2): đó là cây ngày dài.`,
        },
        {
          text: r`Ở chế độ (3), cây ra hoa vì tổng thời gian chiếu sáng đã tăng lên trên 14 giờ.`,
          answer: false,
          explain: r`Chớp sáng rất ngắn, tổng thời gian chiếu sáng hầu như vẫn là 8 giờ. Cây ra hoa vì đêm 16 giờ bị cắt thành hai đêm 8 giờ, ngắn hơn đêm tới hạn 10 giờ.`,
        },
        {
          text: r`Ở chế độ (4), ánh sáng đỏ xa đưa phytochrome về dạng $P_r$, nên đêm coi như không bị ngắt và cây không ra hoa.`,
          answer: true,
          explain: r`Lần chiếu cuối là đỏ xa, $P_{fr}$ chuyển về $P_r$, tác dụng của chớp đỏ bị xoá, giống chế độ (2).`,
        },
        {
          text: r`Nếu trồng với ngày 15 giờ, đêm 9 giờ thì cây Y không ra hoa.`,
          answer: false,
          explain: r`Đêm 9 giờ ngắn hơn đêm tới hạn 10 giờ, nên cây ngày dài Y ra hoa.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một loài cây ngày dài có độ dài đêm tới hạn là 10,5 giờ. Trong chu kì 24 giờ không ngắt đêm, độ dài ngày phải lớn hơn bao nhiêu giờ thì cây mới ra hoa?`,
      answer: "13,5",
      steps: [
        r`Cây ngày dài ra hoa khi đêm ngắn hơn đêm tới hạn: đêm $< 10{,}5$ giờ.`,
        r`Độ dài ngày $= 24 -$ độ dài đêm.`,
        r`Đêm $< 10{,}5$ giờ tương ứng với ngày $> 24 - 10{,}5 = 13{,}5$ giờ.`,
      ],
    },
    {
      kind: "choice",
      q: r`Lúa mì mùa đông gieo vào mùa xuân (không trải qua mùa lạnh) thì không ra hoa hoặc ra hoa rất muộn. Hiện tượng cây cần một thời gian nhiệt độ thấp mới ra hoa gọi là`,
      options: [r`xuân hoá.`, r`quang chu kì.`, r`ưu thế ngọn.`, r`ngủ nghỉ.`],
      answer: 0,
      explain: r`Xuân hoá là hiện tượng ra hoa phụ thuộc vào việc cây trải qua một thời gian nhiệt độ thấp. Quang chu kì liên quan đến độ dài ngày đêm, không phải nhiệt độ.`,
    },
  ],
};
