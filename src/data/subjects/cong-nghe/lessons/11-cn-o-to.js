// Công nghệ 11 (Công nghiệp), chương 7: Khái quát về ô tô.
const r = String.raw;

export default {
  title: "Khái quát về ô tô",
  goals: [
    r`Nêu được vai trò của ô tô và phân loại được ô tô theo công dụng, nguồn động lực và số cầu chủ động.`,
    r`Kể được các phần chính trong cấu tạo chung của ô tô và nhiệm vụ của chúng.`,
    r`Đọc được công thức bánh xe (như 4×2, 4×4, 6×4).`,
  ],
  blocks: [
    { type: "heading", text: "Vai trò của ô tô" },
    {
      type: "text",
      text: r`Ô tô là phương tiện tự chạy bằng động cơ của mình, thường có từ bốn bánh trở lên, chạy trên đường bộ. Ô tô chở người và hàng hoá đến tận nơi, nhanh và linh hoạt; nhiều loại ô tô chuyên dùng phục vụ cứu thương, cứu hoả, xây dựng, quốc phòng. Mặt trái: ô tô gây tai nạn giao thông, ùn tắc, tiếng ồn và khí thải.`,
    },

    { type: "heading", text: "Phân loại" },
    {
      type: "table",
      table: {
        head: ["Theo", "Các loại"],
        rows: [
          ["Công dụng", "Xe chở người (xe con, xe khách), xe chở hàng (xe tải), xe chuyên dùng (cứu thương, cứu hoả, xe trộn bê tông, xe cẩu...)"],
          ["Nguồn động lực", "Ô tô dùng động cơ đốt trong (xăng, diesel), ô tô điện (động cơ điện và pin), ô tô lai (hybrid: có cả động cơ đốt trong và động cơ điện)"],
          ["Số cầu chủ động", "Một cầu chủ động (cầu trước hoặc cầu sau), nhiều cầu chủ động (xe hai cầu, xe ba cầu)"],
        ],
      },
    },
    {
      type: "key",
      title: "Công thức bánh xe",
      text: r`Công thức $a \times b$: $a$ là tổng số bánh xe (tính theo vị trí, cặp bánh đôi tính là một), $b$ là số bánh xe chủ động, tức bánh nhận mô men từ động cơ để kéo xe. Ví dụ: $4 \times 2$ là xe 4 bánh, 2 bánh chủ động; $4 \times 4$ là xe 4 bánh, cả 4 bánh đều chủ động (xe hai cầu).`,
    },

    { type: "heading", text: "Cấu tạo chung" },
    {
      type: "table",
      table: {
        head: ["Phần", "Gồm", "Nhiệm vụ"],
        rows: [
          ["Động cơ", "Động cơ xăng, diesel hoặc động cơ điện", "Nguồn động lực, sinh ra công làm xe chạy"],
          ["Thân vỏ (khung vỏ)", "Khung xe, vỏ xe, buồng lái, thùng hàng", "Đỡ và lắp các bộ phận, chứa người và hàng"],
          ["Hệ thống truyền lực", "Li hợp, hộp số, truyền lực các đăng, truyền lực chính, vi sai, bán trục", "Truyền và biến đổi mô men từ động cơ tới bánh xe chủ động"],
          ["Hệ thống chuyển động", "Khung, cầu xe, hệ thống treo, bánh xe", "Đỡ xe, giúp xe lăn bánh êm"],
          ["Hệ thống lái", "Vô lăng, trục lái, cơ cấu lái, dẫn động lái", "Thay đổi hướng chuyển động của xe"],
          ["Hệ thống phanh", "Cơ cấu phanh và dẫn động phanh", "Giảm tốc độ, dừng xe, giữ xe đứng yên"],
          ["Hệ thống điện", "Ắc quy, máy phát, khởi động, chiếu sáng, tín hiệu, đồng hồ, điều khiển điện tử", "Cung cấp điện, chiếu sáng, báo hiệu, điều khiển"],
        ],
      },
    },
    {
      type: "text",
      text: r`Hệ thống truyền lực, chuyển động, lái và phanh thường được gọi chung là phần gầm ô tô. Ở ô tô con, động cơ thường đặt phía trước; nhiều xe con hiện nay dẫn động cầu trước, còn xe tải thường dẫn động cầu sau.`,
    },
    {
      type: "example",
      q: r`Một xe tải ben có 3 trục: trục trước có 2 bánh đơn dẫn hướng, hai trục sau mỗi trục có 2 cụm bánh đôi và cả hai trục sau đều nhận mô men từ động cơ. Viết công thức bánh xe và cho biết xe có mấy cầu chủ động.`,
      steps: [
        r`Đếm vị trí bánh: trục trước 2 vị trí, mỗi trục sau 2 vị trí (bánh đôi tính là một). Tổng: $2 + 2 + 2 = 6$.`,
        r`Bánh chủ động: hai trục sau, mỗi trục 2 vị trí: $2 + 2 = 4$.`,
        r`Công thức bánh xe: $6 \times 4$.`,
        r`Kết luận: xe có công thức $6 \times 4$, với 2 cầu chủ động (hai cầu sau); cầu trước là cầu dẫn hướng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ô tô có công thức bánh xe $4 \times 4$ nghĩa là`,
      options: [
        r`xe có 4 chỗ ngồi và 4 cửa.`,
        r`xe có 4 bánh, cả 4 bánh đều chủ động.`,
        r`xe có 4 xi lanh và 4 số.`,
        r`xe có 8 bánh.`,
      ],
      answer: 1,
      explain: r`Số đầu là tổng số bánh xe, số sau là số bánh chủ động. Xe $4 \times 4$ là xe hai cầu chủ động, đi đường xấu tốt hơn.`,
    },
    {
      kind: "choice",
      q: r`Hệ thống nào của ô tô có nhiệm vụ truyền và biến đổi mô men từ động cơ tới bánh xe chủ động?`,
      options: [r`Hệ thống lái.`, r`Hệ thống phanh.`, r`Hệ thống điện.`, r`Hệ thống truyền lực.`],
      answer: 3,
      explain: r`Hệ thống truyền lực (li hợp, hộp số, các đăng, truyền lực chính, vi sai, bán trục) nằm giữa động cơ và bánh xe chủ động.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về ô tô.`,
      statements: [
        {
          text: r`Ô tô hybrid có cả động cơ đốt trong và động cơ điện.`,
          answer: true,
          explain: r`Hybrid nghĩa là lai: kết hợp hai nguồn động lực để tiết kiệm nhiên liệu.`,
        },
        {
          text: r`Xe cứu hoả, xe trộn bê tông là ô tô chuyên dùng.`,
          answer: true,
          explain: r`Chúng được thiết kế cho một công việc đặc biệt, không chỉ để chở người hay hàng thông thường.`,
        },
        {
          text: r`Hệ thống lái có nhiệm vụ giảm tốc độ và dừng xe.`,
          answer: false,
          explain: r`Đó là nhiệm vụ của hệ thống phanh. Hệ thống lái thay đổi hướng chuyển động của xe.`,
        },
        {
          text: r`Xe có công thức bánh xe $4 \times 2$ có 4 bánh chủ động.`,
          answer: false,
          explain: r`Xe $4 \times 2$ có 4 bánh, chỉ 2 bánh chủ động (một cầu chủ động).`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bộ phận nào thuộc hệ thống chuyển động của ô tô?`,
      options: [r`Hệ thống treo và bánh xe.`, r`Hộp số.`, r`Vô lăng.`, r`Đèn pha.`],
      answer: 0,
      explain: r`Hệ thống chuyển động gồm khung, cầu, hệ thống treo và bánh xe. Hộp số thuộc truyền lực, vô lăng thuộc hệ thống lái, đèn pha thuộc hệ thống điện.`,
    },
    {
      kind: "choice",
      q: r`Điểm nào là mặt trái của ô tô đối với xã hội?`,
      options: [
        r`Chở hàng đến tận nơi.`,
        r`Phục vụ cứu thương, cứu hoả.`,
        r`Gây tai nạn giao thông, ùn tắc và ô nhiễm khí thải.`,
        r`Đi lại nhanh, linh hoạt.`,
      ],
      answer: 2,
      explain: r`Ba phương án còn lại là lợi ích của ô tô. Tai nạn, ùn tắc, khí thải là những vấn đề cần giải quyết bằng luật giao thông, quy hoạch và xe sạch hơn.`,
    },
  ],
};
