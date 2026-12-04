// Ngữ văn 10, chương 7: biện pháp chêm xen và liệt kê. Định dạng bài học: src/data/README.md.
export default {
  title: "Biện pháp chêm xen và liệt kê",
  goals: [
    "Nhận biết biện pháp chêm xen và biện pháp liệt kê.",
    "Nêu được tác dụng của chúng trong văn bản.",
  ],
  blocks: [
    { type: "heading", text: "Chêm xen" },
    {
      type: "text",
      text: "Chêm xen là chen vào câu một từ, cụm từ hay một câu nhỏ để bổ sung thông tin, giải thích hoặc bộc lộ cảm xúc. Phần chêm xen thường đặt giữa hai dấu ngoặc đơn, hai dấu gạch ngang hoặc hai dấu phẩy.",
    },
    {
      type: "list",
      items: [
        "Bổ sung thông tin: “Ông tôi (năm nay đã chín mươi tuổi) vẫn tự đi chợ mỗi sáng.”",
        "Bộc lộ cảm xúc, thái độ: “Cái nhà ấy – trời ơi, cái nhà! – dột từ nóc xuống chân tường.”",
        "Tạo giọng tâm tình, như người viết đang nói riêng với người đọc.",
      ],
    },
    { type: "heading", text: "Liệt kê" },
    {
      type: "text",
      text: "Liệt kê là sắp xếp nối tiếp nhiều từ, cụm từ cùng loại để diễn tả đầy đủ, nhiều mặt của sự việc hay tình cảm. Liệt kê có thể theo từng cặp hoặc không theo cặp; tăng tiến (mức độ tăng dần) hoặc không tăng tiến.",
    },
    {
      type: "key",
      title: "Tác dụng của liệt kê",
      text: "Diễn tả đầy đủ, cụ thể, nhiều mặt; nhấn mạnh (nhiều đến mức nào); tạo nhịp điệu dồn dập hoặc trải dài. Liệt kê tăng tiến còn làm cảm xúc dâng dần lên.",
    },
    {
      type: "example",
      q: "Chỉ ra biện pháp tu từ và nêu tác dụng: “Bà tôi – người cả đời chưa đi quá chợ huyện – thuộc tên từng con sông, từng ngọn núi, từng bến đò trên con đường bố tôi đã đi qua thời chiến.” (câu viết cho bài học này)",
      steps: [
        "Chêm xen: “người cả đời chưa đi quá chợ huyện”, đặt giữa hai dấu gạch ngang, bổ sung thông tin về bà.",
        "Liệt kê: “từng con sông, từng ngọn núi, từng bến đò”, kết hợp điệp từ “từng”.",
        "Tác dụng của chêm xen: làm nổi bật sự đối lập, bà chưa đi đâu xa mà lại thuộc những nơi rất xa.",
        "Tác dụng của liệt kê: cho thấy bà nhớ kĩ, nhớ đủ từng nơi; nhịp câu kéo dài như con đường. Cả câu bộc lộ tình thương, nỗi lo và sự dõi theo của người mẹ dành cho con.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Phần nào trong câu “Hà Nội – thủ đô ngàn năm văn hiến – đón khách bằng mùa thu dịu dàng” là phần chêm xen?",
      options: ["Hà Nội", "thủ đô ngàn năm văn hiến", "đón khách", "mùa thu dịu dàng"],
      answer: 1,
      explain: "Phần đặt giữa hai dấu gạch ngang, bổ sung thông tin về Hà Nội.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về chêm xen và liệt kê.",
      statements: [
        { text: "Phần chêm xen thường đặt trong ngoặc đơn hoặc giữa hai dấu gạch ngang.", answer: true, explain: "Dấu câu giúp tách phần chêm xen khỏi nòng cốt câu." },
        { text: "Bỏ phần chêm xen đi thì câu thường trở nên sai ngữ pháp.", answer: false, explain: "Câu vẫn đúng ngữ pháp, chỉ mất phần thông tin hay cảm xúc được bổ sung." },
        { text: "Liệt kê tăng tiến sắp xếp các ý theo mức độ tăng dần.", answer: true, explain: "Ví dụ: “Anh ấy buồn, đau, rồi tuyệt vọng.”" },
        { text: "Liệt kê chỉ dùng trong văn bản thông tin.", answer: false, explain: "Liệt kê dùng ở mọi loại văn bản, kể cả thơ và truyện." },
      ],
    },
    {
      kind: "choice",
      q: "Câu nào có liệt kê tăng tiến?",
      options: [
        "Trong vườn có cam, bưởi, ổi, nhãn.",
        "Em học toán, văn, tiếng Anh.",
        "Cậu ấy thích, rồi say mê, rồi sống chết với bóng đá.",
        "Mẹ mua rau, thịt, cá.",
      ],
      answer: 2,
      explain: "Thích → say mê → sống chết: mức độ tăng dần.",
    },
  ],
};
