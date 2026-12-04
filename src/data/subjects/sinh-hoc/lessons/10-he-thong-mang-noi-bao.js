// Sinh học 10, chương 3 (Cấu trúc tế bào): Lưới nội chất, bộ máy Golgi, lysosome và không bào.
const r = String.raw;

const nbPath = `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="nb-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3">
<rect x="20" y="66" width="90" height="12" rx="6"/><rect x="20" y="94" width="90" height="12" rx="6"/><rect x="20" y="122" width="90" height="12" rx="6"/>
<circle cx="134" cy="100" r="7"/>
<circle cx="265" cy="74" r="11"/><circle cx="265" cy="152" r="10"/>
<path d="M340 20 V63 A12 12 0 0 0 340 87 V180"/><path d="M346 20 V60 A15 15 0 0 0 346 90 V180"/>
</g>
<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M168 64 q18 36 0 72"/><path d="M180 62 q18 38 0 76"/><path d="M192 62 q18 38 0 76"/><path d="M204 64 q18 36 0 72"/></g>
<g stroke="none">
<circle cx="28" cy="63" r="2.2"/><circle cx="46" cy="63" r="2.2"/><circle cx="64" cy="63" r="2.2"/><circle cx="82" cy="63" r="2.2"/><circle cx="100" cy="63" r="2.2"/>
<circle cx="37" cy="81" r="2.2"/><circle cx="55" cy="81" r="2.2"/><circle cx="73" cy="81" r="2.2"/><circle cx="91" cy="81" r="2.2"/>
<circle cx="28" cy="91" r="2.2"/><circle cx="46" cy="91" r="2.2"/><circle cx="64" cy="91" r="2.2"/><circle cx="82" cy="91" r="2.2"/><circle cx="100" cy="91" r="2.2"/>
<circle cx="37" cy="109" r="2.2"/><circle cx="55" cy="109" r="2.2"/><circle cx="73" cy="109" r="2.2"/><circle cx="91" cy="109" r="2.2"/>
<circle cx="28" cy="119" r="2.2"/><circle cx="46" cy="119" r="2.2"/><circle cx="64" cy="119" r="2.2"/><circle cx="82" cy="119" r="2.2"/><circle cx="100" cy="119" r="2.2"/>
<circle cx="37" cy="137" r="2.2"/><circle cx="55" cy="137" r="2.2"/><circle cx="73" cy="137" r="2.2"/><circle cx="91" cy="137" r="2.2"/>
<circle cx="261" cy="71" r="2"/><circle cx="269" cy="77" r="2"/><circle cx="362" cy="70" r="2"/><circle cx="370" cy="80" r="2"/><circle cx="361" cy="90" r="2"/>
</g>
<g stroke-width="1.4" marker-end="url(#nb-arr)"><line x1="112" y1="100" x2="124" y2="100"/><line x1="143" y1="100" x2="162" y2="100"/>
<line x1="214" y1="80" x2="251" y2="76"/><line x1="214" y1="122" x2="253" y2="146"/><line x1="278" y1="74" x2="326" y2="74"/></g>
<g stroke="none" text-anchor="middle">
<text x="65" y="160">Lưới nội chất hạt</text><text x="130" y="44">Túi vận chuyển</text><text x="192" y="162">Bộ máy Golgi</text>
<text x="265" y="50">Túi tiết</text><text x="265" y="180">Lysosome</text><text x="343" y="200">Màng sinh chất</text>
<text x="372" y="40" font-size="11">Xuất bào</text>
</g>
</svg>`;

export default {
  title: "Lưới nội chất, bộ máy Golgi, lysosome và không bào",
  goals: [
    r`Trình bày được cấu tạo và chức năng của lưới nội chất hạt, lưới nội chất trơn, bộ máy Golgi, lysosome, không bào.`,
    r`Mô tả được con đường tổng hợp và tiết một protein ra khỏi tế bào qua hệ thống nội màng.`,
    r`Đọc được số liệu thí nghiệm đánh dấu phóng xạ để suy ra đường đi của protein, và liên hệ được cấu trúc với chức năng của từng loại tế bào.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ thống nội màng" },
    {
      type: "text",
      text: r`Trong tế bào nhân thực, lưới nội chất, bộ máy Golgi, lysosome, không bào và các túi nhỏ (túi vận chuyển) tạo thành hệ thống nội màng. Các bào quan này đều có màng đơn và trao đổi màng, chất với nhau qua các túi. Màng nhân nối liền với lưới nội chất.`,
    },
    {
      type: "table",
      table: {
        head: ["Bào quan", "Cấu tạo", "Chức năng chính"],
        rows: [
          ["Lưới nội chất hạt", "Hệ thống túi dẹt nối với nhau, mặt ngoài có ribosome bám", "Tổng hợp protein tiết ra ngoài, protein màng, protein của lysosome"],
          ["Lưới nội chất trơn", "Hệ thống ống, không có ribosome", "Tổng hợp lipid (phospholipid, steroid), chuyển hoá đường, khử độc (tế bào gan), dự trữ ion calcium (tế bào cơ)"],
          ["Bộ máy Golgi", "Chồng túi dẹt xếp cạnh nhau, hơi cong", "Thu nhận, biến đổi (ví dụ gắn thêm carbohydrate), phân loại, đóng gói và chuyển các chất đi; ở thực vật còn tổng hợp polysaccharide cho thành tế bào"],
          ["Lysosome", "Túi màng đơn chứa nhiều enzyme thuỷ phân, bên trong có pH acid (khoảng 5)", "Phân giải thức ăn được thực bào, bào quan già hỏng, tế bào già; có chủ yếu ở tế bào động vật"],
          ["Không bào", "Túi màng đơn, chứa dịch", "Thực vật: không bào trung tâm chứa nước, ion, sắc tố, chất thải, tạo sức trương. Nguyên sinh vật: không bào tiêu hoá, không bào co bóp"],
        ],
      },
    },
    {
      type: "text",
      text: r`Peroxisome cũng là túi màng đơn, chứa enzyme oxi hoá và phân giải hydrogen peroxide ($\mathrm{H_2O_2}$), góp phần khử độc và phân giải acid béo.`,
    },
    { type: "heading", text: "Con đường tổng hợp và tiết protein" },
    {
      type: "figure",
      svg: nbPath,
      caption: r`Protein tiết: ribosome trên lưới nội chất hạt tổng hợp, túi vận chuyển đưa tới Golgi, Golgi đóng gói vào túi tiết, túi tiết hoà với màng sinh chất và đổ protein ra ngoài. Một số túi từ Golgi trở thành lysosome.`,
    },
    {
      type: "key",
      title: "Thứ tự cần nhớ",
      text: r`Ribosome trên lưới nội chất hạt $\to$ lưới nội chất hạt $\to$ túi vận chuyển $\to$ bộ máy Golgi $\to$ túi tiết $\to$ màng sinh chất (xuất bào). Tế bào tiết nhiều protein (tuyến tuỵ, tế bào tiết kháng thể) có lưới nội chất hạt và bộ máy Golgi rất phát triển.`,
    },
    {
      type: "example",
      q: r`Cho tế bào tuyến tuỵ nhận amino acid đánh dấu phóng xạ trong 3 phút, sau đó chuyển sang amino acid thường. Đo phần trăm phóng xạ ở từng vị trí theo thời gian (số liệu giả định):`,
      table: {
        head: ["Thời điểm", "Lưới nội chất hạt", "Bộ máy Golgi", "Túi tiết"],
        rows: [
          ["3 phút", "85%", "10%", "5%"],
          ["20 phút", "20%", "65%", "15%"],
          ["120 phút", "5%", "10%", "85%"],
        ],
      },
      steps: [
        r`Amino acid đánh dấu được gắn vào protein mới tổng hợp, nên phóng xạ đi theo protein.`,
        r`Sau 3 phút, phóng xạ tập trung ở lưới nội chất hạt: protein được tổng hợp tại đây (nhờ ribosome bám trên lưới).`,
        r`Sau 20 phút, phần lớn phóng xạ ở bộ máy Golgi: protein đã chuyển tới Golgi.`,
        r`Sau 120 phút, phóng xạ dồn vào túi tiết: protein đã được đóng gói chờ tiết.`,
        r`Kết luận: đường đi của protein tiết là lưới nội chất hạt $\to$ Golgi $\to$ túi tiết.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Lưới nội chất hạt tổng hợp protein; lưới nội chất trơn tổng hợp lipid và khử độc. Đừng đảo ngược.`,
        r`Bộ máy Golgi không tổng hợp protein mới; nó biến đổi, phân loại và đóng gói protein đã có.`,
        r`Enzyme của lysosome được tổng hợp ở lưới nội chất hạt, không phải trong lysosome.`,
        r`Enzyme lysosome hoạt động tốt ở pH khoảng 5; nếu rò ra bào tương (pH khoảng 7,2) chúng hoạt động rất yếu, giúp tế bào ít bị tổn hại.`,
        r`Không bào co bóp gặp ở nguyên sinh vật nước ngọt, dùng để thải bớt nước, không phải để tiêu hoá.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Người thường xuyên dùng một số loại thuốc hoặc uống nhiều rượu có tế bào gan với bào quan nào phát triển mạnh?`,
      options: [r`Lưới nội chất trơn.`, r`Lục lạp.`, r`Không bào co bóp.`, r`Nhân con.`],
      answer: 0,
      explain: r`Lưới nội chất trơn ở tế bào gan chứa enzyme khử độc thuốc và rượu. Khi phải khử độc nhiều, tế bào gan tăng lượng lưới nội chất trơn.`,
    },
    {
      kind: "choice",
      q: r`Enzyme trong lysosome hoạt động tốt nhất ở pH khoảng 5. Nếu một lysosome bị vỡ, phần enzyme rò ra bào tương (pH khoảng 7,2) gây hại rất ít. Giải thích hợp lí nhất là`,
      options: [
        r`bào tương không chứa chất nào enzyme có thể phân giải.`,
        r`enzyme lysosome bị ribosome phân huỷ ngay lập tức.`,
        r`enzyme lysosome bị bộ máy Golgi thu hồi lại.`,
        r`ở pH khoảng 7,2 các enzyme này hoạt động rất yếu.`,
      ],
      answer: 3,
      explain: r`Mỗi enzyme có pH tối ưu. Bào tương trung tính làm enzyme lysosome kém hoạt động, nên một ít enzyme rò ra không phân giải mạnh các thành phần tế bào. Bào tương chứa rất nhiều protein, lipid có thể bị phân giải nếu enzyme hoạt động mạnh.`,
    },
    {
      kind: "tf",
      q: r`Đặt trùng đế giày (sống ở nước ngọt) vào các dung dịch muối khác nhau, đếm số lần co bóp của không bào co bóp trong một phút (số liệu giả định): nước ngọt $0\%$: 12 lần; muối $0{,}5\%$: 6 lần; muối $1\%$: 2 lần.`,
      statements: [
        {
          text: r`Trong nước ngọt, nước liên tục thẩm thấu vào tế bào trùng đế giày.`,
          answer: true,
          explain: r`Dịch tế bào đậm đặc hơn nước ngọt, nên nước đi vào tế bào theo thẩm thấu.`,
        },
        {
          text: r`Không bào co bóp có chức năng tiêu hoá thức ăn.`,
          answer: false,
          explain: r`Không bào co bóp thải nước thừa ra ngoài. Tiêu hoá thức ăn là việc của không bào tiêu hoá (kết hợp với lysosome).`,
        },
        {
          text: r`Nồng độ muối bên ngoài càng cao thì không bào co bóp hoạt động càng mạnh.`,
          answer: false,
          explain: r`Số liệu cho thấy ngược lại: muối càng đậm, nước vào ít hơn, nên số lần co bóp giảm từ 12 xuống 2 lần mỗi phút.`,
        },
        {
          text: r`Nếu không bào co bóp ngừng hoạt động khi trùng ở nước ngọt, tế bào có thể trương lên và vỡ.`,
          answer: true,
          explain: r`Nước vẫn vào liên tục mà không được thải ra; trùng đế giày không có thành tế bào cứng để chống lại sức trương nên có thể vỡ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Tế bào nào sau đây có nhiều lysosome nhất?`,
      options: [r`Tế bào biểu bì lá.`, r`Bạch cầu thực bào vi khuẩn.`, r`Tế bào vi khuẩn lam.`, r`Hồng cầu trưởng thành ở người.`],
      answer: 1,
      explain: r`Bạch cầu nuốt vi khuẩn bằng thực bào rồi dùng enzyme của lysosome để phân giải chúng, nên có rất nhiều lysosome. Vi khuẩn không có lysosome; hồng cầu trưởng thành gần như không có bào quan.`,
    },
    {
      kind: "short",
      q: r`Sắp xếp các vị trí theo đúng thứ tự mà một phân tử enzyme tiêu hoá đi qua, từ khi vừa được tổng hợp xong đến khi ra khỏi tế bào tuyến tuỵ: 1. Bộ máy Golgi; 2. Túi tiết; 3. Lưới nội chất hạt; 4. Màng sinh chất. (Viết liền 4 chữ số, ví dụ 1234.)`,
      answer: "3124",
      steps: [
        r`Enzyme là protein tiết, được tổng hợp nhờ ribosome bám trên lưới nội chất hạt (3).`,
        r`Túi vận chuyển đưa protein tới bộ máy Golgi để biến đổi, đóng gói (1).`,
        r`Golgi đưa protein vào túi tiết (2).`,
        r`Túi tiết hoà với màng sinh chất và đổ enzyme ra ngoài (4). Thứ tự: 3124.`,
      ],
    },
  ],
};
