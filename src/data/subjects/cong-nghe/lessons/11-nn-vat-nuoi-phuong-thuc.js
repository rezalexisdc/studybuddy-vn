// Công nghệ 11 (Nông nghiệp), chương 1: Phân loại vật nuôi và phương thức chăn nuôi.
const r = String.raw;

export default {
  title: "Phân loại vật nuôi và phương thức chăn nuôi",
  goals: [
    r`Phân loại được vật nuôi theo nguồn gốc, theo đặc tính sinh vật học và theo mục đích sử dụng.`,
    r`So sánh được ba phương thức chăn nuôi: chăn thả, nuôi nhốt (công nghiệp) và bán chăn thả.`,
    r`Nêu được xu hướng phát triển của chăn nuôi ở Việt Nam.`,
  ],
  blocks: [
    { type: "heading", text: "1. Phân loại vật nuôi" },
    {
      type: "text",
      text: r`Có rất nhiều loài vật nuôi. Người ta xếp chúng thành nhóm theo nhiều cách khác nhau. Ba cách hay dùng nhất là theo nguồn gốc, theo đặc tính sinh vật học và theo mục đích sử dụng. Cùng một con vật có thể thuộc nhiều nhóm, tuỳ cách xếp.`,
    },
    {
      type: "table",
      table: {
        head: ["Cách phân loại", "Các nhóm", "Ví dụ"],
        rows: [
          ["Theo nguồn gốc", "Vật nuôi bản địa", "Lợn Móng Cái, lợn Ỉ, gà Ri, gà Đông Tảo, bò vàng Việt Nam"],
          ["Theo nguồn gốc", "Vật nuôi ngoại nhập", "Lợn Yorkshire, lợn Landrace, lợn Duroc, bò Holstein Friesian (bò HF)"],
          ["Theo đặc tính sinh vật học", "Gia súc (thú có vú, nuôi con bằng sữa)", "Lợn, trâu, bò, dê, cừu, thỏ, ngựa"],
          ["Theo đặc tính sinh vật học", "Gia cầm (chim, có lông vũ, đẻ trứng)", "Gà, vịt, ngan, ngỗng, chim cút, bồ câu"],
          ["Theo mục đích sử dụng", "Lấy thịt, trứng, sữa, sức kéo, lông, kiêm dụng...", "Bò sữa HF, gà đẻ trứng, lợn hướng nạc, bò kéo"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Vật nuôi bản địa: hình thành và được nuôi lâu đời ở Việt Nam. Thích nghi tốt với khí hậu, chịu kham khổ, ít bệnh, thịt thơm ngon, nhưng thường lớn chậm, năng suất thấp.`,
        r`Vật nuôi ngoại nhập: nhập từ nước ngoài. Năng suất cao (lớn nhanh, nhiều nạc, nhiều sữa, nhiều trứng) nhưng đòi hỏi thức ăn tốt, chuồng trại và chăm sóc tốt, kém chịu nóng ẩm hơn.`,
        r`Gia súc còn được chia nhỏ: gia súc nhai lại (trâu, bò, dê, cừu) ăn được nhiều cỏ, rơm nhờ dạ dày bốn túi; gia súc dạ dày đơn (lợn, thỏ...).`,
      ],
    },
    {
      type: "key",
      title: "Một con vật, nhiều cách gọi",
      text: r`Bò HF là vật nuôi ngoại nhập (theo nguồn gốc), là gia súc nhai lại (theo đặc tính sinh vật học) và là vật nuôi hướng sữa (theo mục đích). Khi làm bài, đọc kĩ đề đang hỏi theo cách phân loại nào.`,
    },

    { type: "heading", text: "2. Các phương thức chăn nuôi" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Chăn thả tự do", "Nuôi nhốt (công nghiệp)", "Bán chăn thả"],
        rows: [
          ["Cách nuôi", "Vật nuôi tự đi kiếm ăn ngoài vườn, đồng, đồi", "Nuôi hoàn toàn trong chuồng, ăn thức ăn do người cung cấp", "Có chuồng, có thêm sân, vườn để vận động và kiếm thêm thức ăn"],
          ["Đầu tư", "Thấp", "Cao (chuồng, máy móc, thức ăn công nghiệp)", "Trung bình"],
          ["Năng suất", "Thấp", "Cao", "Khá"],
          ["Ưu điểm", "Tốn ít công và vốn; sản phẩm thơm ngon", "Nuôi được số lượng lớn; dễ kiểm soát thức ăn, dịch bệnh", "Vật nuôi được vận động, sản phẩm chất lượng tốt"],
          ["Nhược điểm", "Khó kiểm soát dịch bệnh; dễ gây mất vệ sinh", "Chất thải tập trung, dễ ô nhiễm nếu không xử lí", "Cần nhiều diện tích đất"],
          ["Ví dụ", "Vịt chạy đồng, bò thả đồi", "Lợn, gà công nghiệp trong chuồng kín", "Gà thả vườn, gà đồi có chuồng ngủ"],
        ],
      },
    },
    {
      type: "key",
      title: "Xu hướng chăn nuôi ở Việt Nam",
      text: r`Giảm chăn thả tự do nhỏ lẻ, tăng chăn nuôi trang trại tập trung, an toàn sinh học, áp dụng công nghệ cao; gắn chăn nuôi với xử lí chất thải và liên kết theo chuỗi. Bán chăn thả vẫn phát triển cho các sản phẩm đặc sản như gà đồi.`,
    },

    {
      type: "example",
      q: r`Một gia đình ở vùng trung du có 1 ha đồi, vốn không nhiều, muốn nuôi 500 con gà Ri lấy thịt bán cho nhà hàng. Nên chọn phương thức nào? Vì sao?`,
      steps: [
        r`Xét điều kiện: có đất đồi rộng, vốn ít, giống gà Ri bản địa chịu kham khổ, thị trường cần thịt ngon.`,
        r`Nuôi nhốt công nghiệp: tốn vốn làm chuồng, máy móc; giống gà Ri lớn chậm nên không tận dụng hết lợi thế. Không hợp.`,
        r`Chăn thả tự do: rẻ nhưng khó quản lí 500 con, gà dễ mất, dễ mắc bệnh. Không hợp.`,
        r`Bán chăn thả: làm chuồng đơn giản cho gà ngủ, rào đồi cho gà vận động, bổ sung thức ăn. Thịt chắc, thơm, bán được giá.`,
        r`Kết luận: chọn phương thức bán chăn thả.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo nguồn gốc, nhóm nào sau đây gồm toàn vật nuôi bản địa?`,
      options: [
        r`Lợn Móng Cái, gà Ri, bò vàng Việt Nam.`,
        r`Lợn Yorkshire, gà Ri, bò HF.`,
        r`Lợn Landrace, lợn Duroc, bò HF.`,
        r`Lợn Móng Cái, lợn Duroc, gà Đông Tảo.`,
      ],
      answer: 0,
      explain: r`Lợn Yorkshire, Landrace, Duroc và bò HF là giống ngoại nhập. Chỉ phương án đầu gồm toàn giống bản địa.`,
    },
    {
      kind: "choice",
      q: r`Theo đặc tính sinh vật học, con vật nào sau đây là gia cầm?`,
      options: [r`Thỏ.`, r`Dê.`, r`Chim cút.`, r`Lợn.`],
      answer: 2,
      explain: r`Gia cầm là các loài chim được thuần hoá, có lông vũ, đẻ trứng. Thỏ, dê, lợn là thú có vú nên là gia súc.`,
    },
    {
      kind: "tf",
      q: r`So sánh các phương thức chăn nuôi:`,
      statements: [
        {
          text: r`Nuôi nhốt công nghiệp cho năng suất cao nhưng cần vốn đầu tư lớn.`,
          answer: true,
          explain: r`Chuồng trại, thiết bị và thức ăn công nghiệp đều tốn kém, bù lại vật nuôi lớn nhanh, nuôi được số lượng lớn.`,
        },
        {
          text: r`Chăn thả tự do là phương thức dễ kiểm soát dịch bệnh nhất.`,
          answer: false,
          explain: r`Vật nuôi đi lại tự do, tiếp xúc với vật nuôi khác và mầm bệnh ngoài môi trường nên rất khó kiểm soát dịch bệnh.`,
        },
        {
          text: r`Gà thả vườn có chuồng ngủ và được cho ăn thêm là ví dụ của bán chăn thả.`,
          answer: true,
          explain: r`Có chuồng, có sân vườn vận động và được bổ sung thức ăn là đặc điểm của bán chăn thả.`,
        },
        {
          text: r`Chăn nuôi công nghiệp không bao giờ gây ô nhiễm môi trường.`,
          answer: false,
          explain: r`Chất thải dồn về một chỗ với lượng lớn. Nếu không xử lí đúng thì ô nhiễm rất nặng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào đúng với vật nuôi ngoại nhập so với vật nuôi bản địa?`,
      options: [
        r`Chịu kham khổ tốt hơn, ăn được thức ăn kém chất lượng.`,
        r`Lớn chậm hơn nhưng thịt thơm hơn.`,
        r`Ít đòi hỏi về chuồng trại và chăm sóc.`,
        r`Năng suất cao hơn nhưng đòi hỏi thức ăn và chăm sóc tốt hơn.`,
      ],
      answer: 3,
      explain: r`Giống ngoại được chọn lọc để cho năng suất cao, đổi lại cần thức ăn đủ chất, chuồng tốt và kém thích nghi với nóng ẩm hơn giống bản địa.`,
    },
    {
      kind: "choice",
      q: r`Bò Holstein Friesian (HF) được xếp vào nhóm nào theo mục đích sử dụng?`,
      options: [r`Hướng thịt.`, r`Hướng sữa.`, r`Lấy sức kéo.`, r`Lấy lông.`],
      answer: 1,
      explain: r`Bò HF là giống bò chuyên sữa nổi tiếng, được nhập về Việt Nam để nuôi lấy sữa.`,
    },
  ],
};
