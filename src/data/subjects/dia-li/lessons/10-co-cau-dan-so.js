// Địa lí 10, chương 8: Cơ cấu dân số. Số liệu tỉnh, nước trong bài là số liệu giả định.
const pyramids = `<svg viewBox="0 0 330 150" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="11" fill="currentColor">
<polygon points="15,120 95,120 55,25" fill="currentColor" fill-opacity="0.25" stroke="currentColor"/>
<polygon points="135,120 195,120 205,80 185,25 145,25 125,80" fill="currentColor" fill-opacity="0.25" stroke="currentColor"/>
<polygon points="240,120 310,120 305,60 285,25 265,25 245,60" fill="currentColor" fill-opacity="0.25" stroke="currentColor"/>
<text x="55" y="140" text-anchor="middle">Mở rộng</text>
<text x="165" y="140" text-anchor="middle">Thu hẹp</text>
<text x="275" y="140" text-anchor="middle">Ổn định</text>
<text x="165" y="14" text-anchor="middle">Ba kiểu tháp dân số (hình đơn giản hoá)</text>
</svg>`;

export default {
  title: "Cơ cấu dân số",
  goals: [
    "Phân biệt được cơ cấu sinh học (theo tuổi, theo giới) và cơ cấu xã hội (theo lao động, theo trình độ văn hoá).",
    "Tính được tỉ số giới tính, tỉ lệ nam (nữ), tỉ trọng các nhóm tuổi và tỉ số phụ thuộc.",
    "Đọc được ba kiểu tháp dân số và rút ra đặc điểm dân số.",
  ],
  blocks: [
    { type: "heading", text: "Cơ cấu sinh học" },
    {
      type: "text",
      text: "Cơ cấu dân số là sự phân chia tổng số dân thành các nhóm theo một tiêu chí nào đó. Cơ cấu sinh học gồm cơ cấu theo giới và cơ cấu theo tuổi.",
    },
    {
      type: "key",
      title: "Cơ cấu theo giới",
      text: "Tỉ số giới tính = số nam : số nữ × 100 (số nam trên 100 nữ). Tỉ lệ nam (%) = số nam : tổng số dân × 100. Cơ cấu theo giới thay đổi theo thời gian và khác nhau giữa các nước, do chiến tranh, chuyển cư, tuổi thọ của nam và nữ.",
    },
    {
      type: "list",
      items: [
        "Cơ cấu theo tuổi thường chia ba nhóm: dưới tuổi lao động (0 - 14 tuổi), trong tuổi lao động (15 - 64 tuổi) và trên tuổi lao động (từ 65 tuổi trở lên).",
        "Dân số trẻ: nhóm 0 - 14 tuổi chiếm tỉ trọng cao, nhóm người già thấp. Dân số già: nhóm người già chiếm tỉ trọng cao, nhóm trẻ em thấp.",
        "Ở nhiều nước phát triển, nữ sống thọ hơn nam nên ở nhóm người cao tuổi nữ nhiều hơn nam rõ rệt.",
      ],
    },
    {
      type: "key",
      title: "Tỉ số phụ thuộc",
      text: "Tỉ số phụ thuộc = (số dân 0 - 14 tuổi + số dân từ 65 tuổi trở lên) : số dân 15 - 64 tuổi × 100. Tỉ số này cho biết cứ 100 người trong tuổi lao động phải \"gánh\" bao nhiêu người phụ thuộc. Khi tỉ số dưới 50, ta nói nước đó đang có cơ cấu dân số vàng.",
    },
    { type: "heading", text: "Tháp dân số" },
    {
      type: "text",
      text: "Tháp dân số (tháp tuổi) thể hiện cơ cấu theo tuổi và giới. Trục đứng là các nhóm tuổi, bên trái thường là nam, bên phải là nữ. Có ba kiểu chính.",
    },
    { type: "figure", svg: pyramids, caption: "Đáy rộng đỉnh nhọn: mở rộng. Đáy hẹp, phình ở giữa: thu hẹp. Đáy và thân gần bằng nhau: ổn định." },
    {
      type: "list",
      items: [
        "Kiểu mở rộng: tỉ suất sinh cao, trẻ em đông, tuổi thọ trung bình thấp, dân số tăng nhanh.",
        "Kiểu thu hẹp: tỉ suất sinh giảm nhanh, nhóm trẻ ít đi, dân số đang chuyển sang già.",
        "Kiểu ổn định: tỉ suất sinh và tử đều thấp, tuổi thọ cao, dân số ít biến động.",
      ],
    },
    { type: "heading", text: "Cơ cấu xã hội" },
    {
      type: "list",
      items: [
        "Cơ cấu theo lao động: cho biết nguồn lao động và tỉ lệ lao động làm việc ở ba khu vực: nông - lâm - thuỷ sản; công nghiệp - xây dựng; dịch vụ. Nước đang phát triển thường có tỉ lệ lao động nông nghiệp cao, nước phát triển có tỉ lệ lao động dịch vụ cao.",
        "Cơ cấu theo trình độ văn hoá: phản ánh chất lượng dân số, thường đo bằng tỉ lệ người biết chữ (từ 15 tuổi trở lên) và số năm đi học trung bình.",
      ],
    },
    {
      type: "example",
      q: "Tỉnh B có 3 200 nghìn dân, gồm 1 584 nghìn nam và 1 616 nghìn nữ. Nhóm 0 - 14 tuổi có 768 nghìn người, nhóm 15 - 64 tuổi có 2 144 nghìn người, còn lại từ 65 tuổi trở lên (số liệu giả định). Tính tỉ số giới tính, tỉ trọng các nhóm tuổi và tỉ số phụ thuộc.",
      steps: [
        "Tỉ số giới tính: 1 584 : 1 616 × 100 ≈ 98,0 nam trên 100 nữ.",
        "Nhóm từ 65 tuổi trở lên: 3 200 − 768 − 2 144 = 288 nghìn người.",
        "Tỉ trọng: 768 : 3 200 × 100 = 24%; 2 144 : 3 200 × 100 = 67%; 288 : 3 200 × 100 = 9%.",
        "Tỉ số phụ thuộc: (768 + 288) : 2 144 × 100 = 1 056 : 2 144 × 100 ≈ 49,3.",
        "Tỉ số phụ thuộc dưới 50 nên tỉnh B đang ở thời kì cơ cấu dân số vàng.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Tháp dân số có đáy rộng, đỉnh nhọn, hai cạnh thoải cho biết điều gì?",
      options: [
        "Tỉ suất sinh thấp, tuổi thọ trung bình cao.",
        "Dân số đang già hoá nhanh.",
        "Số người trên tuổi lao động chiếm tỉ trọng cao.",
        "Tỉ suất sinh cao, dân số tăng nhanh.",
      ],
      answer: 3,
      explain: "Đáy rộng nghĩa là trẻ em rất đông, tức tỉ suất sinh cao. Đỉnh nhọn nghĩa là người già ít, tuổi thọ thấp. Đây là kiểu tháp mở rộng của dân số tăng nhanh.",
    },
    {
      kind: "short",
      q: "Một huyện có 742 nghìn nam và 758 nghìn nữ (số liệu giả định). Tỉ số giới tính của huyện là bao nhiêu nam trên 100 nữ? (Làm tròn đến một chữ số thập phân.)",
      answer: "97,9",
      steps: ["Tỉ số giới tính = số nam : số nữ × 100.", "742 : 758 × 100 ≈ 97,89.", "Làm tròn: 97,9."],
    },
    {
      kind: "short",
      q: "Một nước có nhóm 0 - 14 tuổi chiếm 22%, nhóm 15 - 64 tuổi chiếm 69%, nhóm từ 65 tuổi trở lên chiếm 9% dân số (số liệu giả định). Tỉ số phụ thuộc của nước này là bao nhiêu? (Làm tròn đến một chữ số thập phân.)",
      answer: "44,9",
      steps: [
        "Tỉ trọng nhóm phụ thuộc: 22 + 9 = 31%.",
        "Tỉ số phụ thuộc = 31 : 69 × 100 ≈ 44,93.",
        "Làm tròn: 44,9.",
      ],
    },
    {
      kind: "choice",
      q: "Cơ cấu dân số nào sau đây thuộc nhóm cơ cấu xã hội?",
      options: ["Cơ cấu theo tuổi.", "Cơ cấu theo lao động.", "Cơ cấu theo giới.", "Tháp dân số."],
      answer: 1,
      explain: "Cơ cấu theo tuổi và theo giới (thể hiện bằng tháp dân số) là cơ cấu sinh học. Cơ cấu theo lao động và theo trình độ văn hoá là cơ cấu xã hội.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về cơ cấu dân số.",
      statements: [
        {
          text: "Ở các nước có dân số già, nhóm 0 - 14 tuổi chiếm tỉ trọng cao.",
          answer: false,
          explain: "Dân số già có tỉ trọng người cao tuổi lớn và tỉ trọng trẻ em nhỏ, vì tỉ suất sinh thấp trong thời gian dài.",
        },
        {
          text: "Chiến tranh và chuyển cư có thể làm thay đổi cơ cấu dân số theo giới.",
          answer: true,
          explain: "Chiến tranh thường làm chết nhiều nam giới; lao động nam (hoặc nữ) chuyển đi làm ăn xa cũng làm lệch tỉ số giới tính ở nơi đi và nơi đến.",
        },
        {
          text: "Tỉ lệ người biết chữ là một chỉ tiêu của cơ cấu dân số theo trình độ văn hoá.",
          answer: true,
          explain: "Cơ cấu theo trình độ văn hoá thường đo bằng tỉ lệ người biết chữ từ 15 tuổi trở lên và số năm đi học trung bình.",
        },
        {
          text: "Một tỉnh có 510 nghìn nam và 490 nghìn nữ thì tỉ lệ nam là 104,1%.",
          answer: false,
          steps: [
            "Tỉ lệ nam = số nam : tổng số dân × 100 = 510 : 1 000 × 100 = 51%.",
            "Con số 104,1 là tỉ số giới tính (510 : 490 × 100 ≈ 104,1 nam trên 100 nữ), không phải tỉ lệ nam.",
            "Nhận định sai.",
          ],
        },
      ],
    },
  ],
};
