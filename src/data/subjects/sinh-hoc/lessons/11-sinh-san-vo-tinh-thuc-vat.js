// Sinh học 11, chương 5 (Sinh sản ở sinh vật): Khái quát về sinh sản và sinh sản vô tính ở thực vật.
const r = String.raw;

const ssvtNhanGiong = `<svg viewBox="0 0 390 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle" font-weight="bold" font-size="12"><text x="62" y="16">Giâm cành</text><text x="194" y="16">Chiết cành</text><text x="326" y="16">Ghép cành</text></g>
<g stroke-width="0.8" stroke-dasharray="4 3" opacity="0.5"><line x1="128" y1="26" x2="128" y2="240"/><line x1="260" y1="26" x2="260" y2="240"/></g>
<g fill="none" stroke-width="1.2"><line x1="8" y1="160" x2="120" y2="160"/><line x1="268" y1="196" x2="384" y2="196"/><line x1="136" y1="196" x2="252" y2="196"/></g>
<g fill="none" stroke-width="3"><line x1="52" y1="186" x2="70" y2="66"/></g>
<g fill="none" stroke-width="1.3"><path d="M64 104 q-26 -14 -34 -2 q14 10 34 2 z"/><path d="M67 84 q24 -16 34 -4 q-14 12 -34 4 z"/></g>
<g fill="none" stroke-width="1"><path d="M52 186 l-10 12"/><path d="M52 186 l2 16"/><path d="M53 182 l12 10"/><path d="M54 176 l-12 4"/></g>
<g stroke="none" text-anchor="middle" font-size="10"><text x="62" y="218">đoạn cành cắm</text><text x="62" y="231">vào đất ẩm, ra rễ</text></g>
<g fill="none" stroke-width="4"><line x1="160" y1="196" x2="160" y2="40"/></g>
<g fill="none" stroke-width="2.4"><line x1="160" y1="130" x2="246" y2="64"/></g>
<g fill="none" stroke-width="1.3"><path d="M240 68 q6 -22 -4 -30 q-10 12 4 30 z"/><path d="M228 76 q20 -6 22 4 q-14 6 -22 -4 z"/></g>
<ellipse cx="200" cy="99" rx="15" ry="19" fill="currentColor" opacity="0.25" stroke-width="1.2"/>
<g stroke-width="0.8" fill="none"><line x1="212" y1="112" x2="226" y2="140"/></g>
<g stroke="none" text-anchor="middle" font-size="10"><text x="220" y="152">bầu đất bó</text><text x="220" y="164">quanh vết</text><text x="220" y="176">khoanh vỏ</text>
<text x="194" y="218">rễ mọc từ mép trên</text><text x="194" y="231">vết khoanh</text></g>
<g fill="none" stroke-width="4"><line x1="326" y1="196" x2="326" y2="112"/></g>
<g fill="none" stroke-width="2.6"><line x1="326" y1="118" x2="326" y2="52"/></g>
<g fill="none" stroke-width="1.3"><path d="M326 62 q-22 -8 -26 4 q12 8 26 -4 z"/><path d="M326 74 q22 -10 28 2 q-14 8 -28 -2 z"/></g>
<g stroke="none"><rect x="319" y="108" width="14" height="4"/><rect x="319" y="115" width="14" height="4"/><rect x="319" y="122" width="14" height="4"/></g>
<g stroke-width="0.8" fill="none"><line x1="316" y1="80" x2="300" y2="92"/><line x1="335" y1="117" x2="352" y2="117"/><line x1="320" y1="160" x2="304" y2="168"/></g>
<g stroke="none" font-size="10"><text x="270" y="104">cành ghép</text><text x="354" y="121">buộc</text><text x="272" y="180">gốc ghép</text></g>
<g stroke="none" text-anchor="middle" font-size="10"><text x="326" y="218">cành ghép mang</text><text x="326" y="231">đặc tính của quả</text></g>
</svg>`;

const ssvtNuoiCay = `<svg viewBox="0 0 390 162" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10" fill="currentColor" stroke="currentColor">
<defs><marker id="ssvt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.2"><rect x="4" y="64" width="80" height="62" rx="6"/><rect x="106" y="64" width="82" height="62" rx="6"/><rect x="210" y="64" width="80" height="62" rx="6"/><rect x="312" y="64" width="74" height="62" rx="6"/></g>
<g stroke-width="1.3" fill="none" marker-end="url(#ssvt-arrow)"><line x1="85" y1="95" x2="104" y2="95"/><line x1="189" y1="95" x2="208" y2="95"/><line x1="291" y1="95" x2="310" y2="95"/>
<path d="M130 62 C 130 30, 166 30, 166 60"/></g>
<g stroke="none" text-anchor="middle">
<text x="44" y="84">Mẫu mô nhỏ</text><text x="44" y="98">đỉnh sinh</text><text x="44" y="112">trưởng</text>
<text x="147" y="84">Cụm chồi</text><text x="147" y="98">môi trường</text><text x="147" y="112">nhiều cytokinin</text>
<text x="250" y="84">Cây con có rễ</text><text x="250" y="98">môi trường</text><text x="250" y="112">nhiều auxin</text>
<text x="349" y="84">Vườn ươm</text><text x="349" y="98">(huấn luyện</text><text x="349" y="112">cây con)</text>
<text x="148" y="22">cấy chuyển nhiều lần:</text><text x="148" y="34">số cụm chồi nhân lên</text>
<text x="195" y="152">Mọi cây con đều giống hệt nhau và giống cây mẹ lấy mẫu</text></g>
</svg>`;

export default {
  title: "Khái quát về sinh sản và sinh sản vô tính ở thực vật",
  goals: [
    r`Phân biệt được sinh sản vô tính và sinh sản hữu tính, nêu được cơ sở tế bào học của sinh sản vô tính.`,
    r`Kể được các hình thức sinh sản vô tính ở thực vật và giải thích được cách làm của giâm, chiết, ghép, nuôi cấy mô.`,
    r`Tính được số cây con tạo ra bằng nuôi cấy mô và chọn được cách nhân giống phù hợp với mục đích.`,
  ],
  blocks: [
    { type: "heading", text: "Sinh sản là gì?" },
    {
      type: "text",
      text: r`Sinh sản là quá trình tạo ra những cá thể mới, đảm bảo cho loài tồn tại và phát triển liên tục. Sinh vật có hai kiểu sinh sản chính: sinh sản vô tính và sinh sản hữu tính.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Sinh sản vô tính", "Sinh sản hữu tính"],
        rows: [
          ["Giao tử", "Không có sự kết hợp giao tử đực và cái", "Có kết hợp giao tử đực và cái (thụ tinh)"],
          ["Cơ sở tế bào học", "Nguyên phân", "Giảm phân, thụ tinh và nguyên phân"],
          ["Đời con", "Giống nhau và giống cơ thể mẹ về di truyền", "Đa dạng, mang vật chất di truyền của cả bố và mẹ"],
          ["Ưu thế", "Nhanh, nhiều cá thể, chỉ cần một cá thể", "Đời con thích nghi tốt hơn khi môi trường thay đổi"],
        ],
      },
    },
    {
      type: "key",
      title: "Sinh sản vô tính",
      text: r`Là hình thức sinh sản không có sự kết hợp giữa giao tử đực và giao tử cái. Cá thể con được tạo ra từ một phần cơ thể mẹ nhờ nguyên phân, nên mang bộ gene giống hệt cơ thể mẹ.`,
    },
    { type: "heading", text: "Các hình thức sinh sản vô tính ở thực vật" },
    {
      type: "list",
      items: [
        r`Sinh sản bằng bào tử: cây trưởng thành tạo bào tử, bào tử nảy mầm thành cây mới. Gặp ở rêu, dương xỉ.`,
        r`Sinh sản sinh dưỡng tự nhiên: cây mới mọc ra từ cơ quan sinh dưỡng (rễ, thân, lá) của cây mẹ. Ví dụ: thân bò của rau má, thân rễ của cỏ tranh, thân củ của khoai tây, rễ củ của khoai lang, lá của cây thuốc bỏng (lá bỏng).`,
        r`Nhân giống vô tính do con người thực hiện: giâm cành, chiết cành, ghép, nuôi cấy mô tế bào.`,
      ],
    },
    {
      type: "figure",
      svg: ssvtNhanGiong,
      caption: r`Ba cách nhân giống sinh dưỡng thường dùng trong nông nghiệp.`,
    },
    {
      type: "table",
      table: {
        head: ["Cách làm", "Thực hiện", "Lưu ý"],
        rows: [
          ["Giâm cành", "Cắt đoạn cành có mắt, cắm vào đất ẩm cho ra rễ", "Có thể nhúng gốc cành vào dung dịch auxin để ra rễ nhanh hơn. Dùng cho sắn, mía, rau muống, hoa hồng."],
          ["Chiết cành", "Khoanh bỏ một vòng vỏ, bó bầu đất ẩm quanh vết khoanh; khi cành ra rễ thì cắt rời đem trồng", "Rễ mọc ở mép trên vết khoanh vì chất hữu cơ từ lá đi xuống qua mạch rây bị chặn lại ở đó. Dùng cho cam, bưởi, nhãn."],
          ["Ghép", "Gắn cành ghép (hoặc mắt ghép) lên gốc ghép, buộc chặt", "Cắt bớt lá cành ghép để giảm thoát hơi nước; buộc chặt để mạch dẫn hai phần nhanh nối liền. Gốc ghép lấy rễ khoẻ, cành ghép cho quả tốt."],
        ],
      },
    },
    {
      type: "text",
      text: r`Cây con tạo ra bằng giâm, chiết, ghép giữ nguyên các đặc tính tốt của cây mẹ, cho thu hoạch sớm hơn cây trồng từ hạt. Với cây ghép, quả mang đặc tính của cành ghép, còn bộ rễ là của gốc ghép.`,
    },
    { type: "heading", text: "Nuôi cấy mô tế bào" },
    {
      type: "text",
      text: r`Mỗi tế bào thực vật chứa đầy đủ thông tin di truyền của cả cơ thể và có khả năng phát triển thành cây hoàn chỉnh trong điều kiện thích hợp. Đó là tính toàn năng của tế bào, cơ sở của nuôi cấy mô.`,
    },
    {
      type: "figure",
      svg: ssvtNuoiCay,
      caption: r`Quy trình nuôi cấy mô. Tỉ lệ cytokinin/auxin cao kích thích tạo chồi; tỉ lệ auxin/cytokinin cao kích thích ra rễ.`,
    },
    {
      type: "key",
      title: "Ưu điểm của nuôi cấy mô",
      text: r`Tạo được số lượng cây con rất lớn trong thời gian ngắn, cây con đồng đều, giữ nguyên đặc tính của cây mẹ, và có thể tạo cây sạch bệnh (lấy mẫu từ đỉnh sinh trưởng, ít virus). Dùng cho chuối, hoa lan, khoai tây, mía...`,
    },
    {
      type: "example",
      q: r`Từ một mẫu mô chuối, người ta nuôi cấy tạo cụm chồi. Mỗi lần cấy chuyển, mỗi cụm chồi được tách thành 4 cụm mới. Sau 5 lần cấy chuyển, toàn bộ cụm chồi được chuyển sang môi trường ra rễ; tỉ lệ cụm ra rễ là $75\%$, mỗi cụm ra rễ cho một cây con. Tính số cây con thu được.`,
      steps: [
        r`Ban đầu có 1 cụm. Mỗi lần cấy chuyển số cụm nhân 4.`,
        r`Sau 5 lần: $1 \cdot 4^5 = 1024$ cụm chồi.`,
        r`Số cụm ra rễ: $1024 \cdot 0{,}75 = 768$.`,
        r`Vậy thu được 768 cây con, tất cả có kiểu gene giống cây chuối mẹ.`,
      ],
    },
    {
      type: "example",
      q: r`Một nhà vườn có giống bưởi quả rất ngon nhưng rễ yếu, dễ thối rễ. Một giống bưởi khác quả chua nhưng rễ rất khoẻ. Nên nhân giống thế nào để có cây cho quả ngon mà rễ khoẻ?`,
      steps: [
        r`Muốn giữ chất lượng quả: phải nhân giống vô tính từ cây quả ngon, không gieo hạt (cây từ hạt có thể khác cây mẹ).`,
        r`Giâm hoặc chiết vẫn giữ nguyên bộ rễ yếu của giống quả ngon.`,
        r`Ghép cho phép kết hợp hai cây: bộ rễ là của gốc ghép, quả là của cành ghép.`,
        r`Vậy nên ghép: lấy cây bưởi chua rễ khoẻ làm gốc ghép, cành của giống bưởi ngon làm cành ghép.`,
      ],
    },
    { type: "heading", text: "Ưu và nhược điểm của sinh sản vô tính" },
    {
      type: "list",
      items: [
        r`Ưu: chỉ cần một cá thể mẹ; tạo nhiều cá thể nhanh; giữ nguyên đặc tính tốt của giống; có lợi khi môi trường ổn định.`,
        r`Nhược: các cá thể con giống hệt nhau về di truyền nên kém đa dạng. Khi môi trường thay đổi hoặc có dịch bệnh, cả quần thể có thể bị hại cùng lúc.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Khoai tây sinh sản bằng thân củ, khoai lang bằng rễ củ. Củ khoai tây có mắt (chồi) vì là thân.`,
        r`Cây ghép không "trộn" gene của gốc và cành: quả hoàn toàn mang đặc tính của cành ghép.`,
        r`Bào tử ở rêu, dương xỉ không phải giao tử: bào tử tự nảy mầm thành cây mà không cần kết hợp với tế bào khác.`,
        r`Nuôi cấy mô không tạo ra giống mới; mọi cây con giống hệt cây mẹ (trừ khi có đột biến).`,
        r`Ở cành chiết, rễ mọc ở mép trên của vết khoanh, không phải mép dưới.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cơ sở tế bào học của sinh sản vô tính là`,
      options: [r`giảm phân và thụ tinh.`, r`nguyên phân.`, r`thụ tinh kép.`, r`giảm phân.`],
      answer: 1,
      explain: r`Trong sinh sản vô tính, cá thể con được tạo ra từ tế bào của cơ thể mẹ bằng nguyên phân, nên có bộ gene giống mẹ. Giảm phân và thụ tinh là cơ sở của sinh sản hữu tính.`,
    },
    {
      kind: "choice",
      q: r`Cây nào sau đây có thể mọc thành cây mới từ lá của cây mẹ trong tự nhiên?`,
      options: [r`Khoai tây.`, r`Rau má.`, r`Thuốc bỏng (lá bỏng).`, r`Gừng.`],
      answer: 2,
      explain: r`Mép lá cây thuốc bỏng có các mầm nhỏ, khi lá chạm đất ẩm sẽ mọc thành cây mới. Khoai tây sinh sản bằng thân củ, rau má bằng thân bò, gừng bằng thân rễ.`,
    },
    {
      kind: "choice",
      q: r`Khi chiết cành, rễ mọc ra chủ yếu ở mép trên của vết khoanh vỏ vì`,
      options: [
        r`mép trên nhận được nhiều nước từ rễ đi lên qua mạch gỗ hơn.`,
        r`mép trên tiếp xúc với không khí nhiều hơn mép dưới.`,
        r`mạch gỗ ở mép trên đã bị cắt đứt.`,
        r`chất hữu cơ và auxin từ lá đi xuống qua mạch rây bị chặn lại và tích tụ ở mép trên.`,
      ],
      answer: 3,
      explain: r`Khoanh vỏ là cắt bỏ mạch rây (nằm ở vỏ), còn mạch gỗ vẫn nguyên. Chất hữu cơ và auxin từ lá đi xuống không qua được vết khoanh nên dồn lại ở mép trên, kích thích tế bào phân chia và hình thành rễ.`,
    },
    {
      kind: "tf",
      q: r`Để tìm nồng độ auxin tổng hợp tốt nhất cho giâm cành một giống hoa hồng, người ta ngâm gốc 5 lô cành (mỗi lô 100 cành giống nhau) vào dung dịch auxin ở các nồng độ khác nhau rồi giâm trong cùng điều kiện. Sau 3 tuần, kết quả như bảng.`,
      table: {
        head: ["Nồng độ auxin (mg/L)", "0", "50", "100", "200", "500"],
        rows: [["Số cành ra rễ", "22", "47", "83", "61", "9"]],
      },
      statements: [
        {
          text: r`Auxin ở mọi nồng độ trong thí nghiệm đều làm tăng tỉ lệ cành ra rễ so với lô không xử lí.`,
          answer: false,
          explain: r`Ở $500$ mg/L chỉ 9 cành ra rễ, ít hơn lô không xử lí (22 cành). Nồng độ quá cao lại ức chế ra rễ.`,
        },
        {
          text: r`Trong các nồng độ đã thử, $100$ mg/L cho tỉ lệ ra rễ cao nhất ($83\%$).`,
          answer: true,
          explain: r`83 trên 100 cành là cao nhất trong bảng. Nồng độ tối ưu thật có thể nằm quanh 100 mg/L, cần thử thêm các mức gần đó.`,
        },
        {
          text: r`Lô 0 mg/L vẫn có cành ra rễ, chứng tỏ cành không cần auxin để ra rễ.`,
          answer: false,
          explain: r`Cành vẫn có auxin nội sinh do chồi và lá non tự tổng hợp, nên một số cành ra rễ được. Kết quả này không chứng minh rễ hình thành mà không cần auxin.`,
        },
        {
          text: r`Lô 0 mg/L là lô đối chứng, giúp biết tác dụng thật của auxin bổ sung.`,
          answer: true,
          explain: r`Lô đối chứng giống các lô khác ở mọi điều kiện, chỉ không có auxin bổ sung. So với nó mới biết auxin làm tăng hay giảm tỉ lệ ra rễ.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Từ một mẫu mô lan, mỗi lần cấy chuyển mỗi cụm chồi được tách thành 5 cụm mới. Sau 4 lần cấy chuyển, tất cả cụm chồi được chuyển sang môi trường ra rễ, tỉ lệ ra rễ là $80\%$ (mỗi cụm ra rễ cho một cây). Đưa ra vườn ươm, $90\%$ số cây sống. Tính số cây lan sống ở vườn ươm.`,
      answer: "450",
      steps: [
        r`Sau 4 lần cấy chuyển: $5^4 = 625$ cụm chồi.`,
        r`Số cây ra rễ: $625 \cdot 0{,}8 = 500$.`,
        r`Số cây sống ở vườn ươm: $500 \cdot 0{,}9 = 450$.`,
        r`Đáp số: 450 cây.`,
      ],
    },
  ],
};
