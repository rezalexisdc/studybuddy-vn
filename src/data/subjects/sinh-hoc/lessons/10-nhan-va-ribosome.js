// Sinh học 10, chương 3 (Cấu trúc tế bào): Tế bào nhân thực, nhân, ribosome và tế bào chất.
const r = String.raw;

const ntCells = `<svg viewBox="0 0 400 232" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="100" y="16">Tế bào động vật</text><text x="302" y="16">Tế bào thực vật</text></g>
<g fill="none" stroke-width="1.3">
<ellipse cx="100" cy="125" rx="80" ry="72"/>
<circle cx="95" cy="120" r="22"/>
<ellipse cx="142" cy="90" rx="15" ry="7"/><path d="M130 90 l4 -4 l4 8 l4 -8 l4 8 l4 -4"/>
<circle cx="58" cy="166" r="7"/>
<rect x="132" y="156" width="14" height="5"/><rect x="137" y="151" width="5" height="14"/>
<rect x="220" y="50" width="165" height="150" stroke-width="3"/>
<rect x="227" y="57" width="151" height="136"/>
<rect x="258" y="95" width="108" height="82" rx="20"/>
<circle cx="248" cy="80" r="15"/>
<ellipse cx="312" cy="76" rx="11" ry="6"/><ellipse cx="350" cy="76" rx="11" ry="6"/><ellipse cx="240" cy="135" rx="6" ry="11"/><ellipse cx="240" cy="168" rx="6" ry="11"/><ellipse cx="300" cy="185" rx="11" ry="5"/>
<ellipse cx="350" cy="186" rx="9" ry="4.5"/>
<line x1="34" y1="50" x2="80" y2="104"/><line x1="166" y1="50" x2="148" y2="84"/><line x1="42" y1="210" x2="55" y2="172"/><line x1="152" y1="210" x2="141" y2="166"/>
<line x1="232" y1="44" x2="244" y2="66"/><line x1="330" y1="44" x2="315" y2="70"/><line x1="268" y1="210" x2="262" y2="200"/><line x1="358" y1="210" x2="352" y2="190"/>
</g>
<g stroke="none"><circle cx="95" cy="120" r="7"/><circle cx="248" cy="80" r="5"/></g>
<g stroke="none" text-anchor="middle">
<text x="30" y="44">Nhân</text><text x="170" y="44">Ti thể</text><text x="40" y="224">Lysosome</text><text x="155" y="224">Trung thể</text>
<text x="232" y="38">Nhân</text><text x="335" y="38">Lục lạp</text>
<text x="312" y="133">Không bào</text><text x="312" y="149">trung tâm</text>
<text x="262" y="224">Thành cellulose</text><text x="365" y="224">Ti thể</text>
</g>
</svg>`;

export default {
  title: "Tế bào nhân thực: nhân, ribosome và tế bào chất",
  goals: [
    r`Nêu được đặc điểm chung của tế bào nhân thực và phân biệt được tế bào động vật với tế bào thực vật.`,
    r`Trình bày được cấu tạo, chức năng của nhân và của ribosome; nêu được thành phần của tế bào chất.`,
    r`Giải thích được các thí nghiệm chứng minh nhân điều khiển hoạt động sống của tế bào.`,
  ],
  blocks: [
    { type: "heading", text: "Đặc điểm chung của tế bào nhân thực" },
    {
      type: "list",
      items: [
        r`Kích thước lớn hơn tế bào nhân sơ nhiều, thường khoảng $10 - 100$ μm.`,
        r`Có nhân hoàn chỉnh: DNA nằm trong nhân, được màng nhân bao bọc.`,
        r`Tế bào chất có hệ thống nội màng chia thành nhiều xoang riêng, có nhiều bào quan có màng (ti thể, lục lạp, lưới nội chất, bộ máy Golgi...). Nhờ đó nhiều phản ứng khác nhau diễn ra cùng lúc mà không cản trở nhau.`,
        r`Có khung xương tế bào nâng đỡ và giữ các bào quan ở vị trí.`,
      ],
    },
    {
      type: "figure",
      svg: ntCells,
      caption: r`Hai kiểu tế bào nhân thực. Chỉ ghi tên các thành phần giúp phân biệt; cả hai đều có màng sinh chất, nhân, ribosome, ti thể, lưới nội chất, bộ máy Golgi.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Tế bào động vật", "Tế bào thực vật"],
        rows: [
          ["Thành tế bào", "Không có", "Có thành cellulose"],
          ["Lục lạp", "Không có", "Có (ở tế bào quang hợp)"],
          ["Không bào", "Nhỏ hoặc không có", "Thường có một không bào trung tâm lớn"],
          ["Trung thể", "Có", "Thực vật có hoa không có"],
          ["Chất dự trữ", "Glycogen, lipid", "Tinh bột, lipid"],
        ],
      },
    },
    { type: "heading", text: "Nhân tế bào" },
    {
      type: "list",
      items: [
        r`Màng nhân: màng kép, có nhiều lỗ nhân. Lỗ nhân cho mRNA, tiểu phần ribosome đi ra và protein đi vào nhân.`,
        r`Chất nhiễm sắc: DNA liên kết với protein histone. Khi tế bào phân chia, chất nhiễm sắc co xoắn lại thành nhiễm sắc thể.`,
        r`Nhân con (hạch nhân): nơi tổng hợp rRNA và lắp ráp các tiểu phần ribosome.`,
        r`Dịch nhân chứa các chất cần cho hoạt động của nhân.`,
      ],
    },
    {
      type: "key",
      title: "Chức năng của nhân",
      text: r`Nhân lưu giữ, bảo quản thông tin di truyền (DNA) và điều khiển mọi hoạt động sống của tế bào thông qua việc điều khiển tổng hợp protein. DNA được nhân đôi và phiên mã trong nhân.`,
    },
    {
      type: "example",
      q: r`Tảo lục đơn bào khổng lồ dài vài cm, gồm "mũ", cuống và gốc (gốc chứa nhân). Loài A có mũ tròn, loài B có mũ xẻ thuỳ. Người ta cắt bỏ mũ và gốc của loài A, rồi ghép cuống của A lên gốc của B. Mũ mới mọc ra có dạng gì? Thí nghiệm chứng minh điều gì?`,
      steps: [
        r`Cuống ghép là của A, nhưng nhân nằm trong gốc của B.`,
        r`Mũ được tạo từ protein, mà việc tổng hợp protein do DNA trong nhân quy định.`,
        r`Nên mũ mới mọc ra có dạng xẻ thuỳ, giống loài B.`,
        r`Kết luận: nhân quyết định các đặc điểm của tế bào, tức nhân điều khiển hoạt động sống.`,
      ],
    },
    { type: "heading", text: "Ribosome và tế bào chất" },
    {
      type: "text",
      text: r`Ribosome là bào quan không có màng, gồm rRNA và protein, cấu tạo từ hai tiểu phần lớn và bé. Ribosome là nơi tổng hợp protein. Ribosome tự do trong tế bào chất tổng hợp protein dùng trong tế bào; ribosome bám trên lưới nội chất hạt tổng hợp protein để tiết ra ngoài hoặc gắn vào màng. Ti thể và lục lạp cũng có ribosome riêng.`,
    },
    {
      type: "text",
      text: r`Tế bào chất nằm giữa màng sinh chất và nhân, gồm bào tương (dạng keo, chứa nước, ion, chất hữu cơ, enzyme), các bào quan và khung xương tế bào. Đây là nơi diễn ra nhiều phản ứng chuyển hoá, ví dụ đường phân.`,
    },
    {
      type: "example",
      q: r`Một tế bào hình cầu đường kính $20$ μm có nhân hình cầu đường kính $6$ μm. Nhân chiếm bao nhiêu phần trăm thể tích tế bào?`,
      steps: [
        r`Thể tích hình cầu tỉ lệ với lập phương đường kính: $V = \dfrac{\pi d^3}{6}$.`,
        r`Tỉ lệ thể tích: $\left(\dfrac{6}{20}\right)^3 = 0{,}3^3 = 0{,}027$.`,
        r`Vậy nhân chiếm khoảng $2{,}7\%$ thể tích tế bào.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Ribosome không có màng. Đừng xếp nó vào nhóm bào quan có màng.`,
        r`Nhân con tạo rRNA, không tạo protein. Protein được tổng hợp ở ribosome trong tế bào chất.`,
        r`Chất nhiễm sắc và nhiễm sắc thể là cùng một vật chất (DNA và histone) ở hai mức co xoắn khác nhau.`,
        r`Tế bào thực vật cũng có ti thể, không chỉ có lục lạp.`,
        r`Hồng cầu trưởng thành ở người không có nhân, nên không tự tổng hợp được protein mới và chỉ sống khoảng 120 ngày.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cấu trúc nào trong nhân là nơi tổng hợp rRNA và lắp ráp các tiểu phần ribosome?`,
      options: [r`Màng nhân.`, r`Nhân con.`, r`Lỗ nhân.`, r`Protein histone.`],
      answer: 1,
      explain: r`Nhân con (hạch nhân) chứa các gene mã hoá rRNA; tại đây rRNA được tổng hợp và kết hợp với protein thành tiểu phần ribosome, rồi đi ra tế bào chất qua lỗ nhân.`,
    },
    {
      kind: "choice",
      q: r`Quan sát một tế bào dưới kính hiển vi thấy có thành tế bào, lục lạp và một không bào lớn. Tế bào này nhiều khả năng là`,
      options: [r`tế bào vi khuẩn.`, r`tế bào gan người.`, r`tế bào lá cây.`, r`tế bào nấm men.`],
      answer: 2,
      explain: r`Lục lạp chỉ có ở tế bào quang hợp của thực vật và tảo. Vi khuẩn không có lục lạp và không bào lớn; tế bào gan không có thành; nấm men có thành nhưng không có lục lạp.`,
    },
    {
      kind: "tf",
      q: r`Một nhà nghiên cứu cắt một con trùng biến hình (amip) thành hai nửa: nửa X có nhân, nửa Y không có nhân. Nửa X tiếp tục sống, lớn lên và sinh sản. Nửa Y vẫn cử động vài ngày rồi chết. Nếu ghép một nhân mới vào nửa Y kịp thời thì nửa Y sống lại bình thường.`,
      statements: [
        {
          text: r`Thí nghiệm cho thấy nhân cần cho sự sống lâu dài và sinh sản của tế bào.`,
          answer: true,
          explain: r`Chỉ nửa có nhân sống lâu và sinh sản được; ghép nhân vào thì nửa Y được cứu. Đây là bằng chứng nhân điều khiển hoạt động sống.`,
        },
        {
          text: r`Nửa Y còn cử động được vài ngày chứng tỏ nhân không cần cho hoạt động của tế bào.`,
          answer: false,
          explain: r`Nửa Y chỉ dùng được protein, mRNA và ATP có sẵn. Khi chúng cạn, không có nhân để tạo mới, nên Y chết.`,
        },
        {
          text: r`Nửa Y chết vì không tổng hợp được protein mới khi protein cũ bị phân huỷ.`,
          answer: true,
          explain: r`Không có DNA trong nhân thì không có mRNA mới để ribosome tổng hợp protein, trong khi protein cũ luôn bị phân huỷ dần.`,
        },
        {
          text: r`Nửa Y chết ngay vì không còn ribosome.`,
          answer: false,
          explain: r`Ribosome nằm trong tế bào chất nên nửa Y vẫn có ribosome; Y không chết ngay mà còn sống vài ngày.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Tế bào tuyến tuỵ tiết nhiều enzyme tiêu hoá (bản chất là protein) ra ngoài. Loại ribosome nào trong tế bào này hoạt động mạnh nhất để tạo các enzyme đó?`,
      options: [
        r`Ribosome trong ti thể.`,
        r`Ribosome tự do trong bào tương.`,
        r`Ribosome trong nhân con.`,
        r`Ribosome bám trên lưới nội chất hạt.`,
      ],
      answer: 3,
      explain: r`Protein tiết ra ngoài được tổng hợp ở ribosome bám trên lưới nội chất hạt rồi đi qua bộ máy Golgi. Nhân con chỉ tạo tiểu phần ribosome, không tổng hợp protein.`,
    },
    {
      kind: "short",
      q: r`Một tế bào hình cầu đường kính $25$ μm có nhân hình cầu đường kính $5$ μm. Thể tích nhân chiếm bao nhiêu phần trăm thể tích tế bào? (Làm tròn đến hàng phần mười.)`,
      answer: "0,8",
      steps: [
        r`Thể tích hình cầu tỉ lệ với $d^3$.`,
        r`Tỉ lệ: $\left(\dfrac{5}{25}\right)^3 = 0{,}2^3 = 0{,}008$.`,
        r`$0{,}008 = 0{,}8\%$.`,
      ],
    },
  ],
};
