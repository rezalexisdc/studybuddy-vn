// Sinh học 10, chương 3 (Cấu trúc tế bào): Tế bào nhân sơ.
const r = String.raw;

const nsCell = `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3">
<rect x="70" y="60" width="250" height="120" rx="60" stroke-dasharray="5 4"/>
<rect x="84" y="74" width="222" height="92" rx="46" stroke-width="3"/>
<rect x="94" y="84" width="202" height="72" rx="36"/>
<path d="M150 118 q8 -18 18 -4 q10 14 20 -2 q10 -16 20 2 q8 14 -6 18 q-14 4 -26 -4 q-12 -8 -26 -10"/>
<circle cx="255" cy="104" r="9"/>
<path d="M320 120 q9 -12 18 0 t18 0 t18 0 t18 0"/>
<line x1="180" y1="60" x2="176" y2="44"/><line x1="205" y1="60" x2="205" y2="44"/><line x1="230" y1="60" x2="234" y2="44"/>
<line x1="95" y1="72" x2="55" y2="40"/><line x1="70" y1="210" x2="107" y2="160"/><line x1="160" y1="228" x2="160" y2="156"/>
<line x1="245" y1="210" x2="195" y2="132"/><line x1="335" y1="228" x2="263" y2="143"/><line x1="335" y1="66" x2="262" y2="99"/>
</g>
<g stroke="none"><circle cx="120" cy="110" r="2.6"/><circle cx="128" cy="138" r="2.6"/><circle cx="222" cy="140" r="2.6"/><circle cx="263" cy="143" r="2.6"/><circle cx="270" cy="125" r="2.6"/><circle cx="235" cy="98" r="2.6"/><circle cx="140" cy="96" r="2.6"/></g>
<g stroke="none" text-anchor="middle">
<text x="40" y="32">Vỏ nhầy</text><text x="205" y="32">Lông (pili)</text><text x="358" y="58">Plasmid</text><text x="370" y="100">Roi</text>
<text x="55" y="224">Thành tế bào</text><text x="160" y="242">Màng sinh chất</text><text x="255" y="224">Vùng nhân (DNA)</text><text x="350" y="242">Ribosome</text>
</g>
</svg>`;

export default {
  title: "Tế bào nhân sơ",
  goals: [
    r`Nêu được đặc điểm chung của tế bào nhân sơ và giải thích được lợi ích của kích thước nhỏ.`,
    r`Trình bày được cấu tạo và chức năng các thành phần của tế bào vi khuẩn: thành tế bào, màng sinh chất, tế bào chất, vùng nhân, plasmid, roi, lông, vỏ nhầy.`,
    r`Phân biệt được vi khuẩn Gram dương và Gram âm, tính được tỉ lệ diện tích bề mặt trên thể tích của tế bào.`,
  ],
  blocks: [
    { type: "heading", text: "Đặc điểm chung" },
    {
      type: "text",
      text: r`Tế bào nhân sơ (vi khuẩn, vi khuẩn cổ) là tế bào chưa có nhân hoàn chỉnh: vật chất di truyền nằm trong vùng nhân, không có màng nhân bao bọc. Tế bào chất không có hệ thống nội màng và không có bào quan có màng; bào quan duy nhất là ribosome. Kích thước rất nhỏ, thường khoảng $1 - 5$ μm, chỉ bằng khoảng một phần mười tế bào nhân thực.`,
    },
    {
      type: "key",
      title: "Vì sao nhỏ lại có lợi?",
      text: r`Tế bào càng nhỏ thì tỉ lệ diện tích bề mặt trên thể tích ($S/V$) càng lớn. Với tế bào hình cầu bán kính $R$: $S/V = \dfrac{4\pi R^2}{\frac{4}{3}\pi R^3} = \dfrac{3}{R}$. $S/V$ lớn giúp trao đổi chất với môi trường nhanh, chất khuếch tán đến mọi nơi trong tế bào nhanh, nên vi khuẩn sinh trưởng và sinh sản rất nhanh.`,
    },
    {
      type: "example",
      q: r`So sánh tỉ lệ $S/V$ của một vi khuẩn hình cầu đường kính $2$ μm với một tế bào nhân thực hình cầu đường kính $20$ μm.`,
      steps: [
        r`Vi khuẩn: $R = 1$ μm, nên $S/V = \dfrac{3}{1} = 3$ (đơn vị $\mu\mathrm{m}^{-1}$).`,
        r`Tế bào nhân thực: $R = 10$ μm, nên $S/V = \dfrac{3}{10} = 0{,}3$.`,
        r`Tỉ số: $\dfrac{3}{0{,}3} = 10$.`,
        r`Vậy $S/V$ của vi khuẩn lớn gấp $10$ lần: mỗi đơn vị thể tích của vi khuẩn có diện tích trao đổi chất gấp 10 lần.`,
      ],
    },
    { type: "heading", text: "Cấu tạo tế bào vi khuẩn" },
    {
      type: "figure",
      svg: nsCell,
      caption: r`Sơ đồ một tế bào vi khuẩn hình que. Vỏ nhầy, lông, roi và plasmid không có ở mọi vi khuẩn.`,
    },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Cấu tạo", "Chức năng"],
        rows: [
          ["Thành tế bào", "Peptidoglycan (carbohydrate liên kết với peptide ngắn)", "Giữ hình dạng, bảo vệ tế bào, chống vỡ khi hút nước"],
          ["Màng sinh chất", "Lớp kép phospholipid và protein", "Kiểm soát chất ra vào; nơi diễn ra một số phản ứng chuyển hoá (hô hấp, quang hợp ở vi khuẩn lam)"],
          ["Tế bào chất", "Bào tương, ribosome, hạt dự trữ", "Nơi diễn ra phần lớn phản ứng chuyển hoá; ribosome tổng hợp protein"],
          ["Vùng nhân", "Một phân tử DNA kép, dạng vòng", "Mang thông tin di truyền chính, điều khiển hoạt động sống"],
          ["Plasmid", "DNA kép, vòng, nhỏ, nằm ngoài vùng nhân", "Mang gene phụ, ví dụ gene kháng kháng sinh; không bắt buộc phải có"],
          ["Vỏ nhầy", "Lớp polysaccharide ngoài thành", "Bảo vệ, giúp bám vào bề mặt; giúp vi khuẩn gây bệnh tránh bạch cầu"],
          ["Roi, lông", "Sợi protein", "Roi giúp di chuyển; lông giúp bám vào tế bào chủ, lông giới tính tham gia tiếp hợp"],
        ],
      },
    },
    { type: "heading", text: "Gram dương và Gram âm" },
    {
      type: "text",
      text: r`Nhuộm Gram dựa vào cấu tạo thành tế bào. Vi khuẩn Gram dương có lớp peptidoglycan dày, giữ thuốc nhuộm tím nên bắt màu tím. Vi khuẩn Gram âm có lớp peptidoglycan mỏng và thêm một lớp màng ngoài, bị rửa mất màu tím rồi bắt màu đỏ (hồng) của thuốc nhuộm bổ sung. Biết loại Gram giúp chọn kháng sinh phù hợp, vì nhiều kháng sinh tác động lên quá trình tạo thành tế bào.`,
    },
    {
      type: "example",
      q: r`Nhuộm Gram hai mẫu vi khuẩn X và Y: X bắt màu tím, Y bắt màu hồng. Penicillin ngăn vi khuẩn tạo liên kết trong lớp peptidoglycan. Dự đoán loại nào bị penicillin tác động mạnh hơn và giải thích.`,
      steps: [
        r`X bắt màu tím nên là Gram dương, peptidoglycan dày và lộ ra ngoài.`,
        r`Y bắt màu hồng nên là Gram âm, peptidoglycan mỏng và được lớp màng ngoài che, cản thuốc đi vào.`,
        r`Penicillin tác động lên quá trình tạo peptidoglycan; thành yếu đi thì tế bào hút nước và vỡ.`,
        r`Vậy X (Gram dương) thường bị penicillin tác động mạnh hơn Y.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Nhân sơ không phải là "không có nhân": vẫn có vùng nhân chứa DNA, chỉ là không có màng nhân.`,
        r`Tế bào nhân sơ vẫn có ribosome (nhỏ hơn ribosome trong tế bào chất của tế bào nhân thực), nhưng không có ti thể, lục lạp, lưới nội chất hay bộ máy Golgi.`,
        r`Thành tế bào vi khuẩn là peptidoglycan, không phải cellulose (thực vật) hay chitin (nấm).`,
        r`Plasmid không bắt buộc: thiếu plasmid vi khuẩn vẫn sống bình thường.`,
        r`Tỉ lệ $S/V$ giảm khi tế bào lớn lên, vì $S$ tăng theo $R^2$ còn $V$ tăng theo $R^3$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở tế bào vi khuẩn, vật chất di truyền chủ yếu nằm ở`,
      options: [r`nhân có màng kép bao bọc.`, r`ti thể.`, r`vùng nhân, không có màng bao bọc.`, r`vỏ nhầy.`],
      answer: 2,
      explain: r`Tế bào nhân sơ chưa có màng nhân. Phân tử DNA vòng nằm ở vùng nhân, ngay trong tế bào chất. Vi khuẩn không có ti thể.`,
    },
    {
      kind: "choice",
      q: r`Khi nhuộm Gram, vi khuẩn Gram dương bắt màu tím chủ yếu vì`,
      options: [
        r`thành tế bào có lớp peptidoglycan dày.`,
        r`có thêm lớp màng ngoài bên ngoài thành tế bào.`,
        r`có nhiều plasmid trong tế bào chất.`,
        r`có vỏ nhầy dày bao quanh tế bào.`,
      ],
      answer: 0,
      explain: r`Lớp peptidoglycan dày giữ lại thuốc nhuộm tím khi rửa. Lớp màng ngoài là đặc điểm của vi khuẩn Gram âm.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh đặt hai khối thạch hình lập phương có pha chất chỉ thị màu hồng (mất màu khi gặp acid) vào dung dịch acid loãng: khối A cạnh $1$ cm, khối B cạnh $3$ cm. Sau 5 phút, khối A mất màu hoàn toàn, khối B vẫn còn lõi hồng ở giữa. Xét các nhận định sau.`,
      statements: [
        {
          text: r`Tỉ lệ $S/V$ của khối A gấp 3 lần khối B.`,
          answer: true,
          steps: [
            r`Hình lập phương cạnh $a$: $S = 6a^2$, $V = a^3$, nên $S/V = 6/a$.`,
            r`Khối A: $6/1 = 6$; khối B: $6/3 = 2$.`,
            r`$6 : 2 = 3$. Nhận định đúng.`,
          ],
        },
        {
          text: r`Thí nghiệm mô phỏng việc vật càng lớn thì chất khuếch tán đến trung tâm càng chậm.`,
          answer: true,
          explain: r`Acid phải đi qua quãng đường dài hơn để tới lõi khối B, và mỗi đơn vị thể tích của B có ít bề mặt tiếp xúc hơn, nên lõi B vẫn hồng.`,
        },
        {
          text: r`Kết quả cho thấy tế bào lớn trao đổi chất với môi trường hiệu quả hơn tế bào nhỏ.`,
          answer: false,
          explain: r`Ngược lại: vật nhỏ (S/V lớn) được acid thấm hết nhanh hơn. Tế bào nhỏ trao đổi chất hiệu quả hơn, đó là lợi thế của tế bào nhân sơ.`,
        },
        {
          text: r`Nếu tăng cạnh khối B lên 6 cm thì tỉ lệ $S/V$ tăng gấp đôi.`,
          answer: false,
          explain: r`Cạnh $6$ cm cho $S/V = 6/6 = 1$, tức giảm còn một nửa so với khối $3$ cm, không tăng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một chủng vi khuẩn mất plasmid nhưng vẫn sinh trưởng bình thường trên môi trường không có kháng sinh, còn trên môi trường có ampicillin thì chết. Giải thích hợp lí nhất là`,
      options: [
        r`plasmid chứa gene cần cho hô hấp của vi khuẩn.`,
        r`plasmid là nơi tổng hợp protein của vi khuẩn.`,
        r`mất plasmid làm vi khuẩn mất thành tế bào.`,
        r`plasmid mang gene kháng ampicillin, không cần cho các hoạt động sống cơ bản.`,
      ],
      answer: 3,
      explain: r`Plasmid mang gene phụ như gene kháng kháng sinh. Không có kháng sinh thì gene đó không cần, nên vi khuẩn vẫn sống; có ampicillin thì vi khuẩn không còn khả năng kháng và chết.`,
    },
    {
      kind: "short",
      q: r`Một vi khuẩn hình cầu có đường kính $1{,}5$ μm. Tính tỉ lệ diện tích bề mặt trên thể tích $S/V$ của nó (đơn vị $\mu\mathrm{m}^{-1}$).`,
      answer: "4",
      steps: [
        r`Bán kính $R = 1{,}5 : 2 = 0{,}75$ μm.`,
        r`Với hình cầu: $S/V = \dfrac{3}{R}$.`,
        r`$S/V = \dfrac{3}{0{,}75} = 4$.`,
      ],
    },
  ],
};
