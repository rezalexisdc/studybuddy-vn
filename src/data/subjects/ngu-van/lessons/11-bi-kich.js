// Lớp 11, chương 4: đọc bi kịch (xung đột, hành động, nhân vật). Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc bi kịch: xung đột, hành động, nhân vật",
  goals: [
    "Nắm các đặc điểm của bi kịch: xung đột bi kịch, nhân vật bi kịch, hành động kịch, kết thúc bi thảm.",
    "Đọc được một cảnh kịch: phân biệt lời thoại, độc thoại, bàng thoại và chỉ dẫn sân khấu.",
    "Chỉ ra xung đột của một cảnh và nêu ý nghĩa của nó.",
  ],
  blocks: [
    { type: "heading", text: "Bi kịch là gì?" },
    {
      type: "text",
      text: "Bi kịch là một thể loại kịch. Nhân vật chính thường là người có phẩm chất cao đẹp, có khát vọng lớn, nhưng khát vọng ấy va chạm với một hoàn cảnh không thể vượt qua, hoặc với chính sai lầm của nhân vật. Kết thúc thường là thất bại hay cái chết. Bi kịch khiến người xem xót thương, sợ hãi, rồi từ đó suy ngẫm, “thanh lọc” tâm hồn.",
    },
    {
      type: "text",
      text: "Một số bi kịch nổi tiếng: “Hamlet” của Shakespeare (Anh); ở Việt Nam có “Vũ Như Tô” của Nguyễn Huy Tưởng, kể về người kiến trúc sư tài năng muốn xây Cửu Trùng Đài, mà khát vọng nghệ thuật cao đẹp của ông lại đi ngược quyền lợi của nhân dân lầm than.",
    },
    {
      type: "key",
      title: "Bốn yếu tố cần nhìn ra",
      text: "Xung đột bi kịch: mâu thuẫn gay gắt, không thể hoà giải, thường giữa khát vọng của nhân vật và hiện thực.\nNhân vật bi kịch: người có tầm vóc, phẩm chất đáng quý nhưng mang “sai lầm” hoặc rơi vào lựa chọn khó khăn.\nHành động kịch: chuỗi hành động, lời nói đẩy xung đột lên cao trào rồi đến kết thúc.\nKết thúc bi thảm: thất bại, cái chết, nhưng thường để lại ý nghĩa lớn.",
    },
    { type: "heading", text: "Đọc văn bản kịch" },
    {
      type: "list",
      items: [
        "Lời thoại: đối thoại (nhân vật nói với nhau), độc thoại (nói một mình, bộc lộ nội tâm), bàng thoại (nói riêng với khán giả, các nhân vật khác coi như không nghe thấy).",
        "Chỉ dẫn sân khấu: chữ in nghiêng hoặc trong ngoặc, cho biết bối cảnh, hành động, cử chỉ, giọng nói. Đừng bỏ qua: nó thường tiết lộ tâm trạng nhân vật.",
        "Văn bản kịch thường chia thành hồi (màn), lớp (cảnh).",
      ],
    },
    {
      type: "text",
      text: "Đọc cảnh kịch sau, viết cho bài học này:\n(Xưởng gốm đêm khuya. Lò nung đỏ rực. Người thợ cả Lâm đứng trước chiếc bình men lam chưa nung.)\nVIÊN QUAN: Sáng mai phải có trăm chiếc bình dâng vua. Ông làm chậm thế này, cả xưởng sẽ bị trị tội.\nLÂM: Bẩm quan, trăm chiếc bình làm vội thì chỉ là trăm cục đất. Cho tôi một tháng, tôi làm một chiếc để đời.\nVIÊN QUAN: Vua không cần để đời. Vua cần đủ số. (Bỏ đi.)\nLÂM (một mình, vuốt thân bình): Mày đẹp thế này, mà tao phải đập mày đi để nặn trăm cái xấu xí sao?",
    },
    {
      type: "example",
      q: "Câu hỏi: “Xác định xung đột trong cảnh kịch và nêu ý nghĩa.”",
      steps: [
        "Tìm hai phía đối lập: Lâm muốn làm một chiếc bình hoàn hảo; viên quan (đại diện cho vua) chỉ cần đủ số, đúng hạn.",
        "Gọi tên xung đột: giữa khát vọng sáng tạo cái đẹp của người nghệ sĩ và đòi hỏi thực dụng của quyền lực.",
        "Vì sao là xung đột bi kịch: không thể hoà giải. Giữ cái đẹp thì cả xưởng bị trị tội; chiều theo quan thì phải huỷ cái đẹp.",
        "Ý nghĩa: cảnh kịch đặt câu hỏi về số phận người nghệ sĩ và cái đẹp trước quyền lực.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Lời cuối của Lâm là loại lời thoại nào? Tác dụng?”",
      steps: [
        "Chỉ dẫn sân khấu ghi “một mình”, viên quan đã bỏ đi: Lâm nói với chính mình, đó là độc thoại.",
        "Nội dung: một câu hỏi day dứt, Lâm gọi chiếc bình là “mày” như một người thân.",
        "Tác dụng: bộc lộ nội tâm giằng xé, tình yêu tha thiết với cái đẹp; đẩy xung đột lên cao, khiến khán giả xót thương nhân vật.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đặc điểm nào là của xung đột bi kịch?",
      options: [
        "Mâu thuẫn nhỏ, dễ dàng được giải quyết bằng một lời xin lỗi",
        "Mâu thuẫn gây cười giữa cái xấu và cái tốt",
        "Không có mâu thuẫn nào",
        "Mâu thuẫn gay gắt, không thể hoà giải, thường giữa khát vọng của nhân vật và hiện thực",
      ],
      answer: 3,
      explain: "Xung đột bi kịch không có lối thoát êm đẹp, vì vậy thường dẫn tới kết thúc bi thảm.",
    },
    {
      kind: "choice",
      q: "Lời nhân vật nói riêng với khán giả, các nhân vật khác trên sân khấu coi như không nghe thấy, gọi là gì?",
      options: ["Đối thoại", "Bàng thoại", "Độc thoại", "Chỉ dẫn sân khấu"],
      answer: 1,
      explain: "Bàng thoại là lời nói “bên cạnh”, hướng tới khán giả; độc thoại là nói một mình khi không có ai.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về cảnh kịch ở xưởng gốm.",
      statements: [
        { text: "Chỉ dẫn “(Bỏ đi.)” cho thấy thái độ lạnh lùng, không cần nghe của viên quan.", answer: true, explain: "Nói xong câu chốt rồi bỏ đi: viên quan không muốn đối thoại, áp đặt ý mình." },
        { text: "Lâm là nhân vật xấu vì không tuân lệnh vua.", answer: false, explain: "Lâm là người nghệ sĩ có khát vọng cao đẹp; bi kịch ở chỗ khát vọng ấy không được chấp nhận." },
        { text: "Câu “Vua không cần để đời. Vua cần đủ số.” làm xung đột thêm gay gắt.", answer: true, explain: "Câu nói gạt bỏ hẳn giá trị cái đẹp mà Lâm theo đuổi, đẩy hai phía ra xa nhau." },
        { text: "Chỉ dẫn sân khấu không quan trọng, đọc kịch có thể bỏ qua.", answer: false, explain: "Chỉ dẫn sân khấu cho biết bối cảnh, hành động, tâm trạng, nhiều khi là chìa khoá để hiểu cảnh." },
      ],
    },
    {
      kind: "choice",
      q: "Vì sao bi kịch thường có tác dụng “thanh lọc” tâm hồn người xem?",
      options: [
        "Vì nó làm người xem cười thoải mái",
        "Vì nó dạy cách làm giàu",
        "Vì chứng kiến số phận đáng thương của nhân vật cao đẹp, người xem xót thương, suy ngẫm và thấy rõ hơn điều đúng, điều sai",
        "Vì kết thúc luôn có hậu",
      ],
      answer: 2,
      explain: "Nỗi xót thương và sợ hãi trước bi kịch khiến người xem lắng lại, suy nghĩ về giá trị sống.",
    },
  ],
};
