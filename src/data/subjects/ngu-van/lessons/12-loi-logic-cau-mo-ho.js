// Lớp 12, chương 8: lỗi logic, lỗi câu mơ hồ và cách sửa. Định dạng bài học: src/data/README.md.
export default {
  title: "Lỗi logic, lỗi câu mơ hồ và cách sửa",
  goals: [
    "Nhận ra các lỗi logic thường gặp trong câu và đoạn văn.",
    "Nhận ra câu mơ hồ (hiểu được theo nhiều cách) và sửa cho rõ nghĩa.",
  ],
  blocks: [
    { type: "heading", text: "Lỗi logic" },
    {
      type: "text",
      text: "Câu đúng ngữ pháp vẫn có thể sai logic: các ý không hợp lí với nhau, hoặc không hợp với thực tế. Bài văn mắc lỗi logic sẽ mất sức thuyết phục dù câu chữ trôi chảy.",
    },
    {
      type: "list",
      items: [
        "Kết hợp các khái niệm không cùng loại. Sai: “Lớp em có nhiều bạn giỏi Toán, Văn và học sinh nữ.” (môn học đặt ngang với giới tính). Sửa: “Lớp em có nhiều bạn giỏi Toán, Văn; trong đó phần lớn là học sinh nữ.”",
        "Đặt khái niệm rộng ngang hàng khái niệm hẹp. Sai: “Em thích đọc truyện, tiểu thuyết và văn học.” (văn học bao gồm cả truyện, tiểu thuyết). Sửa: “Em thích đọc truyện ngắn và tiểu thuyết.”",
        "Quan hệ nhân quả sai. Sai: “Vì trời mưa nên bạn ấy học giỏi.” Nguyên nhân không dẫn đến kết quả.",
        "Mâu thuẫn trong câu. Sai: “Chắc chắn là có lẽ ngày mai trời mưa.” (“chắc chắn” và “có lẽ” trái nhau).",
        "Dùng từ nối sai quan hệ. Sai: “Bạn ấy rất chăm chỉ nhưng đạt điểm cao.” (chăm chỉ và điểm cao không đối lập). Sửa: “Bạn ấy rất chăm chỉ nên đạt điểm cao.”",
      ],
    },
    { type: "heading", text: "Câu mơ hồ" },
    {
      type: "key",
      title: "Câu mơ hồ là gì?",
      text: "Câu mơ hồ là câu có thể hiểu theo hai hay nhiều cách, do cách sắp xếp từ, dùng từ nhiều nghĩa, hoặc thiếu thành phần. Người viết nghĩ một đằng, người đọc hiểu một nẻo. Cách sửa: thêm từ, đổi trật tự từ, tách câu hoặc thay từ cho rõ.",
    },
    {
      type: "list",
      items: [
        "Do trật tự từ: “Mẹ mua cho em chiếc áo của chị Lan.” (áo vốn của chị Lan, hay mua ở cửa hàng chị Lan?).",
        "Do đại từ không rõ chỉ ai: “An gặp Bình khi anh ấy vừa đi học về.” (ai vừa đi học về?).",
        "Do phạm vi của từ: “Những học sinh và giáo viên trẻ tham gia hội thao.” (chỉ giáo viên trẻ, hay cả học sinh cũng “trẻ”?).",
      ],
    },
    {
      type: "example",
      q: "Câu “An gặp Bình khi anh ấy vừa đi học về.” mơ hồ ở đâu? Hãy sửa.",
      steps: [
        "Tìm từ gây mơ hồ: đại từ “anh ấy” có thể chỉ An hoặc chỉ Bình.",
        "Viết ra hai cách hiểu: (1) An vừa đi học về thì gặp Bình; (2) An gặp Bình lúc Bình vừa đi học về.",
        "Sửa theo cách 1: “Vừa đi học về, An gặp Bình.”",
        "Sửa theo cách 2: “An gặp Bình khi Bình vừa đi học về.” Thay đại từ bằng tên là cách đơn giản nhất.",
      ],
    },
    {
      type: "example",
      q: "Câu “Nhờ chăm chỉ nhưng bạn ấy vẫn không đạt giải.” sai ở đâu? Hãy sửa.",
      steps: [
        "“Nhờ” chỉ nguyên nhân dẫn đến kết quả tốt; “nhưng… vẫn” chỉ quan hệ trái ngược. Hai cặp từ không đi với nhau.",
        "Ý người viết: dù chăm chỉ, kết quả vẫn không như mong đợi. Đây là quan hệ nhượng bộ.",
        "Sửa: “Dù rất chăm chỉ nhưng bạn ấy vẫn không đạt giải.” hoặc “Tuy chăm chỉ, bạn ấy vẫn không đạt giải.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu nào mắc lỗi đặt khái niệm rộng ngang hàng khái niệm hẹp?",
      options: [
        "Em thích hoa hồng, hoa cúc và các loài hoa.",
        "Em thích hoa hồng và hoa cúc.",
        "Em thích hoa, nhất là hoa hồng.",
        "Trong các loài hoa, em thích hoa cúc nhất.",
      ],
      answer: 0,
      explain: "“Các loài hoa” bao gồm hoa hồng, hoa cúc, nên không thể liệt kê ngang hàng với chúng.",
    },
    {
      kind: "choice",
      q: "Câu “Tôi thấy bức tranh của họa sĩ ở phòng triển lãm.” mơ hồ vì sao?",
      options: [
        "Thiếu chủ ngữ",
        "Có thể hiểu “ở phòng triển lãm” là nơi tôi thấy, nơi treo tranh, hoặc nơi họa sĩ đang ở",
        "Dùng sai từ “thấy”",
        "Câu quá dài",
      ],
      answer: 1,
      explain: "Cụm “ở phòng triển lãm” có thể gắn với nhiều thành phần khác nhau trong câu, tạo nhiều cách hiểu.",
    },
    {
      kind: "tf",
      q: "Xét các câu sau.",
      statements: [
        { text: "“Bạn ấy rất chăm chỉ nhưng đạt điểm cao.” là câu đúng logic.", answer: false, explain: "“Nhưng” chỉ quan hệ trái ngược, mà chăm chỉ và điểm cao không trái ngược. Nên dùng “nên”." },
        { text: "“Chắc chắn là có lẽ ngày mai trời mưa.” chứa hai từ ngữ mâu thuẫn nhau.", answer: true, explain: "“Chắc chắn” khẳng định, “có lẽ” phỏng đoán; đặt cạnh nhau gây mâu thuẫn." },
        { text: "Thay đại từ bằng tên riêng là một cách sửa câu mơ hồ do đại từ.", answer: true, explain: "Gọi đúng tên người được nói tới làm mất cách hiểu thứ hai." },
        { text: "Câu đúng ngữ pháp thì chắc chắn không mắc lỗi logic.", answer: false, explain: "Một câu có thể đủ thành phần ngữ pháp mà vẫn sai logic về nghĩa." },
      ],
    },
    {
      kind: "choice",
      q: "Cách sửa nào đúng cho câu “Lớp em có nhiều bạn giỏi Toán, Văn và học sinh nữ.”?",
      options: [
        "Lớp em có nhiều bạn giỏi Toán, Văn và giỏi học sinh nữ.",
        "Lớp em có học sinh nữ, Toán và Văn.",
        "Lớp em có nhiều học sinh nữ, Toán, Văn.",
        "Lớp em có nhiều bạn giỏi Toán, Văn; trong đó phần lớn là học sinh nữ.",
      ],
      answer: 3,
      explain: "Tách thông tin về giới tính ra một vế riêng để không đặt nó ngang hàng với môn học.",
    },
  ],
};
