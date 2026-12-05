// Công nghệ 10 (Công nghiệp), chương 3: Khái quát về thiết kế kĩ thuật.
const r = String.raw;

export default {
  title: "Khái quát về thiết kế kĩ thuật",
  goals: [
    r`Trình bày được khái niệm, mục đích của thiết kế kĩ thuật.`,
    r`Nêu được vai trò của thiết kế kĩ thuật đối với sản phẩm và công nghệ.`,
    r`Kể được một số ngành nghề liên quan đến thiết kế.`,
  ],
  blocks: [
    { type: "heading", text: "Thiết kế kĩ thuật là gì?" },
    {
      type: "text",
      text: r`Mọi đồ vật do con người làm ra, từ cái kẹp giấy đến chiếc máy bay, đều bắt đầu từ một bản thiết kế. Thiết kế kĩ thuật là quá trình sáng tạo có mục đích: tìm hiểu một nhu cầu hay một vấn đề, đề xuất giải pháp, rồi thể hiện giải pháp đó thành hồ sơ kĩ thuật (bản vẽ, thuyết minh, mô hình) để người khác chế tạo, xây dựng được.`,
    },
    {
      type: "key",
      title: "Thiết kế kĩ thuật",
      text: r`Là hoạt động sáng tạo nhằm tạo ra sản phẩm, công trình hay quy trình công nghệ mới, hoặc cải tiến cái đã có, để đáp ứng nhu cầu của con người. Kết quả của thiết kế là hồ sơ kĩ thuật, chưa phải sản phẩm thật.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Giải thích"],
        rows: [
          ["Có mục đích", "Luôn xuất phát từ một nhu cầu hay vấn đề cụ thể cần giải quyết"],
          ["Có tiêu chí và ràng buộc", "Sản phẩm phải đạt yêu cầu về chức năng, giá, kích thước, an toàn... trong giới hạn về tiền, thời gian, vật liệu"],
          ["Sáng tạo", "Thường có nhiều giải pháp; người thiết kế phải nghĩ ra và chọn giải pháp tốt nhất"],
          ["Lặp lại", "Làm thử, kiểm tra, sửa, rồi làm lại cho đến khi đạt yêu cầu"],
        ],
      },
    },

    { type: "heading", text: "Vai trò của thiết kế kĩ thuật" },
    {
      type: "list",
      items: [
        r`Phát triển sản phẩm: tạo ra sản phẩm mới, cải tiến sản phẩm cũ cho tốt hơn, rẻ hơn, an toàn hơn, đẹp hơn. Ví dụ quạt điện được thiết kế lại để chạy êm và tiết kiệm điện.`,
        r`Phát triển công nghệ: thiết kế ra máy móc, dây chuyền, quy trình mới, nhờ đó công nghệ sản xuất tiến bộ. Ví dụ thiết kế robot hàn giúp ra đời công nghệ hàn tự động.`,
        r`Quyết định phần lớn chất lượng và giá thành: những gì đã định trong bản thiết kế (vật liệu, kết cấu, cách lắp) rất khó và tốn kém để sửa khi đã sản xuất hàng loạt.`,
      ],
    },

    { type: "heading", text: "Một số nghề liên quan đến thiết kế" },
    {
      type: "table",
      table: {
        head: ["Nghề", "Thiết kế gì"],
        rows: [
          ["Kĩ sư thiết kế cơ khí", "Máy móc, chi tiết máy, khuôn mẫu, dụng cụ"],
          ["Kĩ sư thiết kế điện, điện tử", "Mạng điện, mạch điện tử, thiết bị điều khiển"],
          ["Kiến trúc sư", "Nhà ở, công trình công cộng, quy hoạch không gian"],
          ["Nhà thiết kế công nghiệp", "Hình dáng, màu sắc, cách dùng của đồ gia dụng, xe, thiết bị"],
          ["Kĩ sư xây dựng", "Kết cấu móng, cột, dầm, cầu, đường"],
        ],
      },
    },
    {
      type: "text",
      text: r`Người làm thiết kế cần trí tưởng tượng, óc sáng tạo, kiến thức khoa học và kĩ thuật, khả năng đọc và lập bản vẽ, dùng phần mềm CAD, và kĩ năng làm việc nhóm vì một sản phẩm thường do nhiều người cùng thiết kế.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Học sinh trong lớp thường để cặp sách dưới sàn, lối đi chật và cặp bị bẩn. Hãy chỉ ra đâu là nhu cầu, đâu có thể là sản phẩm thiết kế, và kết quả của việc thiết kế là gì.`,
      steps: [
        r`Nhu cầu (vấn đề): cần chỗ để cặp sách gọn, sạch, không chắn lối đi.`,
        r`Giải pháp có thể: móc treo cặp gắn bên cạnh bàn, ngăn chứa dưới mặt bàn, hoặc tủ để cặp cuối lớp.`,
        r`Tiêu chí: chịu được cặp nặng, không vướng chân, rẻ, dễ lắp vào bàn hiện có.`,
        r`Kết quả của thiết kế: bản vẽ và thuyết minh của giải pháp được chọn (ví dụ bản vẽ chiếc móc treo, vật liệu, kích thước, cách lắp), đủ để xưởng làm ra sản phẩm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kết quả trực tiếp của hoạt động thiết kế kĩ thuật là`,
      options: [
        r`sản phẩm đã bán ra thị trường.`,
        r`nguyên liệu thô.`,
        r`hồ sơ kĩ thuật: bản vẽ, thuyết minh, mô hình.`,
        r`lợi nhuận của nhà máy.`,
      ],
      answer: 2,
      explain: r`Thiết kế tạo ra hồ sơ kĩ thuật để chế tạo. Sản phẩm thật chỉ có sau khâu sản xuất.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây thể hiện vai trò phát triển công nghệ của thiết kế kĩ thuật?`,
      options: [
        r`Thiết kế một dây chuyền đóng gói tự động thay cho đóng gói bằng tay.`,
        r`Bán quạt điện với giá khuyến mãi.`,
        r`Quảng cáo sản phẩm trên mạng xã hội.`,
        r`Vận chuyển hàng đến kho.`,
      ],
      answer: 0,
      explain: r`Thiết kế dây chuyền mới làm thay đổi cách sản xuất, tức là phát triển công nghệ. Bán hàng, quảng cáo, vận chuyển không phải hoạt động thiết kế.`,
    },
    {
      kind: "choice",
      q: r`Vì sao nói thiết kế kĩ thuật là quá trình lặp lại?`,
      options: [
        r`Vì người thiết kế phải vẽ lại bản vẽ cho đẹp.`,
        r`Vì mỗi sản phẩm phải được thiết kế đúng hai lần.`,
        r`Vì thiết kế không bao giờ kết thúc.`,
        r`Vì phải thử nghiệm, phát hiện điểm chưa đạt rồi sửa và thử lại cho đến khi đạt yêu cầu.`,
      ],
      answer: 3,
      explain: r`Giải pháp đầu tiên hiếm khi hoàn hảo. Người thiết kế làm mẫu, thử, đánh giá, sửa rồi thử lại. Thiết kế kết thúc khi sản phẩm đạt các tiêu chí đã đặt ra.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh thiết kế chiếc giá đỡ điện thoại để học trực tuyến.`,
      statements: [
        {
          text: r`Nhu cầu giữ điện thoại ổn định ở góc nhìn phù hợp là điểm xuất phát của việc thiết kế.`,
          answer: true,
          explain: r`Thiết kế luôn bắt đầu từ một nhu cầu hay vấn đề cụ thể.`,
        },
        {
          text: r`Giới hạn tiền mua vật liệu là một ràng buộc mà nhóm phải tính đến.`,
          answer: true,
          explain: r`Kinh phí, thời gian, vật liệu sẵn có là các ràng buộc của thiết kế.`,
        },
        {
          text: r`Chỉ cần nghĩ ra một ý tưởng là đủ, không cần so sánh các phương án.`,
          answer: false,
          explain: r`Thiết kế là quá trình sáng tạo, nên tìm nhiều phương án rồi so sánh để chọn phương án tốt nhất.`,
        },
        {
          text: r`Khi bản vẽ giá đỡ hoàn thành, nhóm đã có sản phẩm để dùng ngay.`,
          answer: false,
          explain: r`Bản vẽ là kết quả của thiết kế; nhóm còn phải chế tạo, thử nghiệm mới có sản phẩm dùng được.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nghề nào chủ yếu thiết kế hình dáng, màu sắc và cách sử dụng của đồ gia dụng?`,
      options: [r`Kĩ sư xây dựng.`, r`Nhà thiết kế công nghiệp.`, r`Kĩ sư thiết kế điện.`, r`Thợ hàn.`],
      answer: 1,
      explain: r`Nhà thiết kế công nghiệp lo phần hình dáng, thẩm mĩ, sự tiện dụng của sản phẩm. Thợ hàn là người chế tạo, không phải người thiết kế.`,
    },
  ],
};
