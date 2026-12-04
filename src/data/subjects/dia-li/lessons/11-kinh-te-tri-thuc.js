// Địa lí 11, chương 1: Nền kinh tế tri thức. Bảng số liệu trong bài là số liệu giả định.
export default {
  title: "Nền kinh tế tri thức",
  goals: [
    "Nêu được khái niệm nền kinh tế tri thức.",
    "Trình bày được các đặc điểm của nền kinh tế tri thức và so sánh với kinh tế nông nghiệp, kinh tế công nghiệp.",
    "Tính được tỉ lệ chi cho nghiên cứu và phát triển (R&D) so với GDP, tỉ trọng lao động tri thức.",
  ],
  blocks: [
    { type: "heading", text: "Khái niệm" },
    {
      type: "text",
      text: "Nền kinh tế tri thức là nền kinh tế mà trong đó việc tạo ra, truyền bá và sử dụng tri thức giữ vai trò quyết định đối với sự phát triển kinh tế, tạo ra của cải và nâng cao chất lượng cuộc sống.",
    },
    {
      type: "text",
      text: "Loài người đã đi qua kinh tế nông nghiệp (dựa vào đất đai, sức người), rồi kinh tế công nghiệp (dựa vào máy móc, nguyên liệu, vốn). Nay ở các nước phát triển, tri thức và công nghệ trở thành nguồn lực quan trọng nhất.",
    },
    {
      type: "table",
      table: {
        head: ["Đặc trưng", "Kinh tế nông nghiệp", "Kinh tế công nghiệp", "Kinh tế tri thức"],
        rows: [
          ["Ngành chiếm ưu thế", "Nông nghiệp", "Công nghiệp", "Dịch vụ, nhất là dịch vụ cần nhiều tri thức"],
          ["Lao động chủ yếu", "Nông dân", "Công nhân", "Lao động tri thức (công nhân tri thức)"],
          ["Công nghệ then chốt", "Cơ giới hoá đơn giản", "Cơ khí, điện", "Công nghệ cao, công nghệ thông tin và truyền thông"],
          ["Vai trò giáo dục", "Nhỏ", "Khá lớn", "Rất lớn"],
        ],
      },
    },
    { type: "heading", text: "Đặc điểm của nền kinh tế tri thức" },
    {
      type: "list",
      items: [
        "Tri thức, thông tin là tài nguyên quan trọng nhất; khác với khoáng sản, tri thức càng dùng càng nhiều thêm.",
        "Cơ cấu kinh tế: dịch vụ chiếm ưu thế, các ngành dùng nhiều tri thức (phần mềm, tài chính, thiết kế, y tế công nghệ cao) phát triển mạnh.",
        "Lao động tri thức chiếm tỉ lệ lớn; người lao động phải học suốt đời.",
        "Công nghệ thông tin và truyền thông giữ vai trò quyết định; chuyển đổi số diễn ra trong mọi ngành.",
        "Chi tiêu cho nghiên cứu và phát triển (R&D), cho giáo dục rất lớn. Đổi mới sáng tạo là động lực tăng trưởng.",
        "Sản phẩm có hàm lượng tri thức cao, giá trị chủ yếu do chất xám tạo ra.",
      ],
    },
    {
      type: "key",
      title: "Nhớ một câu",
      text: "Trong nền kinh tế tri thức, tri thức và công nghệ là nguồn lực quyết định; dịch vụ chiếm ưu thế; lao động tri thức chiếm đa số; giáo dục và R&D được đầu tư lớn; công nghệ thông tin giữ vai trò then chốt.",
    },
    { type: "heading", text: "Kinh tế tri thức trên thế giới và ở Việt Nam" },
    {
      type: "list",
      items: [
        "Các nước dẫn đầu: Hoa Kỳ, các nước Bắc Âu, Nhật Bản, Hàn Quốc, Xin-ga-po... Các nước này chi cho R&D với tỉ lệ so với GDP thuộc nhóm cao nhất thế giới.",
        "Việt Nam đang đẩy mạnh chuyển đổi số, phát triển khoa học, công nghệ và đổi mới sáng tạo, đào tạo nguồn nhân lực chất lượng cao để từng bước tiến tới kinh tế tri thức.",
      ],
    },
    {
      type: "example",
      q: "Năm 2023, một nước có GDP 540 tỉ USD và chi cho nghiên cứu và phát triển (R&D) 18,9 tỉ USD (số liệu giả định). Tính tỉ lệ chi R&D so với GDP và nhận xét.",
      steps: [
        "Tỉ lệ chi R&D = chi R&D : GDP × 100.",
        "18,9 : 540 = 0,035.",
        "0,035 × 100 = 3,5%.",
        "Tỉ lệ 3,5% GDP là mức cao, cho thấy nước này rất coi trọng tri thức và đổi mới sáng tạo, một dấu hiệu của nền kinh tế tri thức.",
      ],
    },
    {
      type: "example",
      q: "Một nước có 25 triệu lao động, trong đó 11,5 triệu người làm công việc cần nhiều tri thức (kĩ sư, lập trình viên, giáo viên, bác sĩ, nhà nghiên cứu...) (số liệu giả định). Tính tỉ trọng lao động tri thức.",
      steps: [
        "Tỉ trọng = lao động tri thức : tổng lao động × 100.",
        "11,5 : 25 × 100 = 46%.",
        "Gần một nửa lao động là lao động tri thức.",
        "Nếu tỉ trọng này tiếp tục tăng và vượt 50%, lao động tri thức sẽ chiếm đa số, đúng một đặc trưng của kinh tế tri thức.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Trong nền kinh tế tri thức, yếu tố giữ vai trò quyết định đối với sự phát triển là",
      options: ["đất đai và sức người", "tri thức và công nghệ", "máy móc và nguyên liệu", "khoáng sản và nguồn nước"],
      answer: 1,
      explain: "Đất đai là nguồn lực chính của kinh tế nông nghiệp, máy móc và nguyên liệu là của kinh tế công nghiệp. Kinh tế tri thức dựa vào tri thức và công nghệ.",
    },
    {
      kind: "choice",
      q: "Lực lượng lao động chiếm tỉ lệ lớn trong nền kinh tế tri thức là",
      options: ["nông dân", "thợ thủ công", "công nhân cơ khí", "lao động tri thức"],
      answer: 3,
      explain: "Kinh tế tri thức cần người lao động có trình độ cao, làm việc bằng chất xám: kĩ sư, lập trình viên, nhà nghiên cứu...",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về nền kinh tế tri thức.",
      statements: [
        { text: "Trong cơ cấu kinh tế, dịch vụ chiếm ưu thế.", answer: true, explain: "Các ngành dịch vụ dùng nhiều tri thức như phần mềm, tài chính, nghiên cứu phát triển mạnh nhất." },
        { text: "Giáo dục có vai trò nhỏ vì máy móc đã làm thay con người.", answer: false, explain: "Giáo dục có vai trò rất lớn vì nó tạo ra tri thức và lao động tri thức." },
        { text: "Công nghệ thông tin và truyền thông có vai trò quyết định.", answer: true, explain: "Công nghệ thông tin giúp tạo ra, lưu trữ và truyền bá tri thức nhanh chóng." },
        { text: "Tri thức giống khoáng sản: càng sử dụng càng cạn kiệt.", answer: false, explain: "Tri thức càng được chia sẻ và sử dụng thì càng sinh ra tri thức mới." },
      ],
    },
    {
      kind: "short",
      q: "Một nước có GDP 600 tỉ USD, trong đó ngành công nghệ thông tin và truyền thông đóng góp 51 tỉ USD (số liệu giả định). Tỉ trọng của ngành này trong GDP là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "8,5",
      steps: ["Tỉ trọng = 51 : 600 × 100.", "51 : 600 = 0,085.", "0,085 × 100 = 8,5.", "Đáp số: 8,5%."],
    },
    {
      kind: "short",
      q: "Chi cho R&D của một nước tăng từ 12 tỉ USD năm 2018 lên 15,6 tỉ USD năm 2023 (số liệu giả định). Chi cho R&D đã tăng thêm bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)",
      answer: "30",
      steps: ["Mức tăng = 15,6 − 12 = 3,6 tỉ USD.", "Tỉ lệ tăng = 3,6 : 12 × 100 = 30.", "Đáp số: tăng 30%."],
    },
  ],
};
