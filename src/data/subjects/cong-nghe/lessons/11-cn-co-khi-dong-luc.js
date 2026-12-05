// Công nghệ 11 (Công nghiệp), chương 5: Khái quát về cơ khí động lực.
const r = String.raw;

const CHAIN = r`<svg viewBox="0 0 340 110" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="6" y="20" width="90" height="46" rx="6"/><rect x="124" y="20" width="92" height="46" rx="6"/><rect x="244" y="20" width="90" height="46" rx="6"/>
<path d="M96 43H120M216 43H240M114 38L120 43L114 48M234 38L240 43L234 48"/>
<rect x="100" y="82" width="140" height="22" rx="6" stroke-dasharray="4 3"/>
<path d="M140 82V70M200 82V70"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="51" y="40">Nguồn</text><text x="51" y="56">động lực</text>
<text x="170" y="40">Hệ thống</text><text x="170" y="56">truyền động</text>
<text x="289" y="40">Máy</text><text x="289" y="56">công tác</text>
<text x="170" y="97">Hệ thống điều khiển</text>
</g>
</svg>`;

export default {
  title: "Khái quát về cơ khí động lực",
  goals: [
    r`Nêu được cơ khí động lực là gì và vai trò của nó.`,
    r`Kể được các loại máy, phương tiện thuộc cơ khí động lực.`,
    r`Chỉ ra được nguồn động lực, hệ thống truyền động và máy công tác của một máy cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Cơ khí động lực là gì?" },
    {
      type: "text",
      text: r`Cơ khí động lực là lĩnh vực nghiên cứu, thiết kế, chế tạo, sử dụng và bảo dưỡng các máy móc, phương tiện có nguồn động lực (động cơ) để tự di chuyển hoặc làm việc. Đó là ô tô, xe máy, tàu hoả, tàu thuỷ, máy bay, máy kéo, máy gặt, máy xây dựng...`,
    },
    {
      type: "list",
      items: [
        r`Giao thông vận tải: chở người và hàng hoá trên đường bộ, đường sắt, đường thuỷ, đường hàng không.`,
        r`Nông nghiệp: máy kéo, máy cày, máy gặt đập liên hợp giúp làm đất, thu hoạch nhanh, đỡ sức người.`,
        r`Xây dựng, khai thác mỏ: máy xúc, máy ủi, xe lu, cần cẩu.`,
        r`Quốc phòng, du lịch, thể thao: tàu chiến, xe đua, du thuyền...`,
      ],
    },

    { type: "heading", text: "Cấu tạo chung của máy động lực" },
    { type: "figure", svg: CHAIN, caption: "Sơ đồ chung: năng lượng đi từ nguồn động lực qua hệ thống truyền động tới máy công tác; hệ thống điều khiển điều khiển cả ba phần." },
    {
      type: "key",
      title: "Ba phần chính",
      text: r`Nguồn động lực: sinh ra công cơ học (động cơ đốt trong, động cơ điện, động cơ phản lực...). Hệ thống truyền động: truyền và biến đổi chuyển động, mô men từ nguồn động lực tới máy công tác (li hợp, hộp số, xích, trục, bánh răng...). Máy công tác: bộ phận trực tiếp làm việc theo mục đích của máy (bánh xe, chân vịt, cánh quạt, lưỡi cày, gầu xúc...).`,
    },
    {
      type: "table",
      table: {
        head: ["Máy, phương tiện", "Nguồn động lực", "Truyền động", "Máy công tác"],
        rows: [
          ["Xe máy", "Động cơ xăng", "Li hợp, hộp số, xích", "Bánh xe sau"],
          ["Ô tô tải", "Động cơ diesel", "Li hợp, hộp số, các đăng, cầu xe", "Bánh xe chủ động"],
          ["Tàu thuỷ", "Động cơ diesel", "Hộp số, trục chân vịt", "Chân vịt"],
          ["Máy bay cánh quạt", "Động cơ", "Hộp giảm tốc", "Cánh quạt"],
          ["Máy kéo làm đất", "Động cơ diesel", "Hộp số, trục trích công suất", "Bánh xe, lưỡi cày hoặc dao phay đất"],
        ],
      },
    },
    {
      type: "text",
      text: r`Máy bay phản lực là trường hợp đặc biệt: động cơ phản lực phụt luồng khí nóng ra phía sau, tạo lực đẩy trực tiếp lên máy bay, không cần chân vịt hay cánh quạt. Xe điện thì nguồn động lực là động cơ điện lấy năng lượng từ pin.`,
    },
    {
      type: "example",
      q: r`Một chiếc máy bơm nước chạy dầu dùng ở đồng ruộng gồm: động cơ diesel nhỏ, dây curoa, bơm ly tâm. Hãy chỉ ra ba phần chính của máy và cho biết năng lượng biến đổi thế nào.`,
      steps: [
        r`Nguồn động lực: động cơ diesel, đốt nhiên liệu để sinh công, làm trục động cơ quay.`,
        r`Hệ thống truyền động: dây curoa truyền chuyển động quay từ trục động cơ sang trục bơm.`,
        r`Máy công tác: bơm ly tâm, cánh bơm quay đẩy nước lên ruộng.`,
        r`Năng lượng: nhiệt năng của nhiên liệu cháy → cơ năng ở trục động cơ → truyền qua curoa → cơ năng của dòng nước được bơm lên.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong một chiếc tàu thuỷ, bộ phận nào là máy công tác?`,
      options: [r`Động cơ diesel.`, r`Hộp số.`, r`Trục chân vịt.`, r`Chân vịt.`],
      answer: 3,
      explain: r`Chân vịt quay đẩy nước ra sau, trực tiếp làm tàu chạy, nên là máy công tác. Động cơ là nguồn động lực; hộp số và trục chân vịt là truyền động.`,
    },
    {
      kind: "choice",
      q: r`Nhiệm vụ của hệ thống truyền động trong máy động lực là`,
      options: [
        r`đốt nhiên liệu để sinh công.`,
        r`truyền và biến đổi chuyển động, mô men từ nguồn động lực tới máy công tác.`,
        r`trực tiếp kéo, chở hàng hoá.`,
        r`chứa nhiên liệu.`,
      ],
      answer: 1,
      explain: r`Hệ thống truyền động nằm giữa nguồn động lực và máy công tác: nó truyền chuyển động và thay đổi tốc độ, mô men cho phù hợp với việc cần làm.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về cơ khí động lực.`,
      statements: [
        {
          text: r`Máy gặt đập liên hợp là một máy thuộc lĩnh vực cơ khí động lực.`,
          answer: true,
          explain: r`Máy gặt đập có động cơ riêng để tự di chuyển và làm việc, nên thuộc cơ khí động lực.`,
        },
        {
          text: r`Ở xe máy, xích truyền chuyển động từ hộp số tới bánh xe sau là một phần của hệ thống truyền động.`,
          answer: true,
          explain: r`Xích truyền chuyển động và mô men tới bánh sau, nằm giữa động cơ và máy công tác.`,
        },
        {
          text: r`Máy bay phản lực cần chân vịt để tạo lực đẩy.`,
          answer: false,
          explain: r`Động cơ phản lực phụt khí nóng ra sau, tạo lực đẩy trực tiếp; không có chân vịt.`,
        },
        {
          text: r`Nguồn động lực của mọi phương tiện đều là động cơ đốt trong.`,
          answer: false,
          explain: r`Nguồn động lực còn có thể là động cơ điện (xe điện, tàu điện), động cơ phản lực, tua bin...`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ở một chiếc máy xúc, gầu xúc là`,
      options: [r`máy công tác.`, r`nguồn động lực.`, r`hệ thống truyền động.`, r`hệ thống nhiên liệu.`],
      answer: 0,
      explain: r`Gầu xúc trực tiếp đào và xúc đất, làm đúng công việc của máy, nên là máy công tác.`,
    },
  ],
};
