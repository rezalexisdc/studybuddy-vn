// Công nghệ 11 (Nông nghiệp), chương 2: Khái niệm và vai trò của giống vật nuôi.
const r = String.raw;

export default {
  title: "Khái niệm và vai trò của giống vật nuôi",
  goals: [
    r`Trình bày được khái niệm giống vật nuôi.`,
    r`Nêu được các điều kiện để một nhóm vật nuôi được công nhận là một giống.`,
    r`Giải thích được vai trò của giống trong chăn nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "1. Giống vật nuôi là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Giống vật nuôi là một quần thể vật nuôi cùng loài, có chung nguồn gốc, được con người chọn lọc và tạo ra. Các con trong giống có đặc điểm ngoại hình, sinh lí, năng suất giống nhau và truyền được những đặc điểm đó cho đời sau một cách ổn định.`,
    },
    {
      type: "text",
      text: r`Cần phân biệt loài và giống. Lợn là một loài. Trong loài lợn có nhiều giống: Móng Cái, Ỉ, Yorkshire, Landrace, Duroc... Mỗi giống có đặc điểm riêng để nhận ra. Ví dụ lợn Móng Cái có đầu đen, lưng võng, giữa lưng và mông có mảng đen hình yên ngựa; lợn Yorkshire toàn thân trắng, tai đứng.`,
    },

    { type: "heading", text: "2. Điều kiện để được công nhận là giống" },
    {
      type: "list",
      items: [
        r`Có chung nguồn gốc: các con có cùng tổ tiên.`,
        r`Có đặc điểm ngoại hình và năng suất giống nhau, dễ phân biệt với giống khác.`,
        r`Có tính di truyền ổn định: đời con giữ được đặc điểm của đời bố mẹ.`,
        r`Đạt đủ số lượng cá thể và phân bố trên một địa bàn nhất định, để có thể nhân giống và sử dụng.`,
        r`Được cơ quan nhà nước có thẩm quyền công nhận là giống mới.`,
      ],
    },
    {
      type: "text",
      text: r`Trong một giống, người ta còn chia ra dòng. Dòng là nhóm vật nuôi trong giống, mang một đặc điểm nổi bật riêng (ví dụ dòng nhiều nạc, dòng đẻ nhiều con), thường bắt nguồn từ một con đực tốt.`,
    },

    { type: "heading", text: "3. Vai trò của giống trong chăn nuôi" },
    {
      type: "text",
      text: r`Năng suất và chất lượng sản phẩm chăn nuôi phụ thuộc vào giống và điều kiện nuôi (thức ăn, chuồng trại, chăm sóc, phòng bệnh). Giống quyết định giới hạn năng suất mà con vật có thể đạt. Thức ăn và chăm sóc quyết định con vật đạt được bao nhiêu phần của giới hạn đó.`,
    },
    {
      type: "key",
      title: "Giống quyết định năng suất và chất lượng",
      text: r`Trong cùng điều kiện nuôi, giống khác nhau cho năng suất và chất lượng sản phẩm khác nhau. Muốn chăn nuôi hiệu quả phải chọn giống tốt, đồng thời nuôi dưỡng, chăm sóc tốt để giống phát huy hết tiềm năng.`,
    },
    {
      type: "table",
      table: {
        head: ["Ví dụ so sánh", "Giống A", "Giống B"],
        rows: [
          ["Gà đẻ", "Gà Ri: đẻ ít trứng mỗi năm", "Gà chuyên trứng: đẻ nhiều trứng hơn hẳn"],
          ["Lợn thịt", "Lợn Ỉ: nhiều mỡ, ít nạc", "Lợn Landrace: nhiều nạc, lớn nhanh"],
          ["Bò sữa", "Bò vàng Việt Nam: ít sữa, chủ yếu nuôi con", "Bò HF: chuyên sữa, sản lượng sữa cao"],
        ],
      },
    },
    {
      type: "text",
      text: r`Giống tốt còn giúp giảm chi phí thức ăn cho mỗi kg sản phẩm, rút ngắn thời gian nuôi, tăng sức đề kháng, tạo sản phẩm đáp ứng thị hiếu (ví dụ thịt nạc). Vì thế công tác giống luôn được ưu tiên trong phát triển chăn nuôi.`,
    },

    {
      type: "example",
      q: r`Hai hộ cùng nuôi lợn thịt. Hộ A dùng giống lợn lai nhiều nạc nhưng cho ăn cơm thừa, rau, không đủ chất. Hộ B dùng cùng giống, cho ăn thức ăn hỗn hợp đủ chất. Hộ B lợn lớn nhanh hơn nhiều. Kết quả này nói gì về vai trò của giống?`,
      steps: [
        r`Hai hộ dùng cùng một giống, tức là có cùng giới hạn năng suất.`,
        r`Điểm khác nhau chỉ là thức ăn. Hộ A thiếu dinh dưỡng nên lợn không đạt được giới hạn đó.`,
        r`Vậy giống tốt là điều kiện cần, nhưng chưa đủ: phải có thức ăn và chăm sóc phù hợp thì giống mới phát huy được.`,
        r`Kết luận: giống quyết định giới hạn năng suất; nuôi dưỡng, chăm sóc quyết định mức đạt được trong giới hạn ấy.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về giống vật nuôi?`,
      options: [
        r`Mọi con lợn đều thuộc cùng một giống.`,
        r`Giống là quần thể vật nuôi cùng loài, chung nguồn gốc, có đặc điểm giống nhau và di truyền ổn định.`,
        r`Giống là tên gọi khác của loài.`,
        r`Một con vật năng suất cao đã đủ để gọi là một giống mới.`,
      ],
      answer: 1,
      explain: r`Lợn là một loài gồm nhiều giống. Giống là một quần thể, không phải một cá thể, và phải di truyền ổn định đặc điểm của mình.`,
    },
    {
      kind: "choice",
      q: r`Điều kiện nào sau đây KHÔNG bắt buộc để một nhóm vật nuôi được công nhận là giống?`,
      options: [
        r`Có chung nguồn gốc.`,
        r`Có tính di truyền ổn định.`,
        r`Có đủ số lượng cá thể.`,
        r`Có bộ lông màu trắng.`,
      ],
      answer: 3,
      explain: r`Màu lông chỉ là một đặc điểm ngoại hình riêng của từng giống. Giống có thể có lông đen, vàng, khoang... miễn là các con trong giống giống nhau.`,
    },
    {
      kind: "tf",
      q: r`Về vai trò của giống vật nuôi:`,
      statements: [
        {
          text: r`Trong cùng điều kiện nuôi, các giống khác nhau cho năng suất khác nhau.`,
          answer: true,
          explain: r`Mỗi giống có tiềm năng di truyền riêng nên năng suất khác nhau dù được nuôi như nhau.`,
        },
        {
          text: r`Có giống tốt thì không cần quan tâm đến thức ăn và chăm sóc.`,
          answer: false,
          explain: r`Giống tốt chỉ phát huy khi được nuôi dưỡng, chăm sóc tốt. Thiếu thức ăn thì giống tốt cũng cho năng suất thấp.`,
        },
        {
          text: r`Giống tốt có thể giúp giảm lượng thức ăn cần để tạo ra 1 kg sản phẩm.`,
          answer: true,
          explain: r`Giống lớn nhanh, chuyển hoá thức ăn tốt thì tốn ít thức ăn hơn cho mỗi kg tăng khối lượng.`,
        },
        {
          text: r`Dòng là một loài vật nuôi mới.`,
          answer: false,
          explain: r`Dòng là một nhóm nhỏ bên trong một giống, mang một đặc điểm nổi bật riêng, không phải là loài mới.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Giống lợn có đầu đen, lưng võng, giữa lưng và mông có mảng đen hình yên ngựa là`,
      options: [r`lợn Móng Cái.`, r`lợn Yorkshire.`, r`lợn Landrace.`, r`lợn Duroc.`],
      answer: 0,
      explain: r`Đây là đặc điểm nhận dạng của lợn Móng Cái, giống lợn bản địa. Yorkshire và Landrace có lông trắng, Duroc có lông màu nâu đỏ.`,
    },
  ],
};
