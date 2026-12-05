// Ngữ văn 10, chương 7: trích dẫn, chú thích và đánh dấu phần bị tỉnh lược. Định dạng bài học: src/data/README.md.
export default {
  title: "Trích dẫn, chú thích và đánh dấu phần bị tỉnh lược",
  goals: [
    "Trích dẫn đúng cách: trực tiếp (trong ngoặc kép) và gián tiếp (thuật lại ý).",
    "Ghi nguồn, chú thích rõ ràng; dùng dấu ba chấm trong ngoặc để đánh dấu phần lược bỏ.",
  ],
  blocks: [
    { type: "heading", text: "Hai cách trích dẫn" },
    {
      type: "list",
      items: [
        "Trích dẫn trực tiếp: dẫn nguyên văn, đặt trong dấu ngoặc kép, ghi rõ tác giả, tác phẩm. Ví dụ: Nguyễn Trãi viết: “Việc nhân nghĩa cốt ở yên dân”.",
        "Trích dẫn gián tiếp: thuật lại ý bằng lời của mình, không đặt trong ngoặc kép, vẫn nêu ai nói. Ví dụ: Nguyễn Trãi cho rằng nhân nghĩa trước hết là làm cho dân được yên ổn.",
      ],
    },
    {
      type: "key",
      title: "Đánh dấu phần bị tỉnh lược",
      text: "Khi bỏ bớt một phần trong câu, đoạn được trích, đặt dấu ba chấm trong ngoặc tròn hoặc vuông: (…) hoặc […]. Không được bỏ bớt làm sai ý tác giả.",
    },
    {
      type: "list",
      items: [
        "Chú thích: giải thích từ khó, ghi nguồn trích dẫn; đặt ở chân trang hoặc cuối văn bản, đánh số tương ứng.",
        "Ghi nguồn tài liệu thường gồm: tác giả, tên sách hoặc bài viết, nhà xuất bản hoặc nơi đăng, năm, trang.",
        "Trích dẫn đúng và ghi nguồn là tôn trọng quyền tác giả, giúp người đọc kiểm tra, và tránh đạo văn.",
      ],
    },
    {
      type: "example",
      q: "Trích đoạn mở đầu “Bình Ngô đại cáo” (bản dịch Bùi Kỷ) vào bài viết, nhưng chỉ giữ hai câu về nhân nghĩa và câu về văn hiến. Viết thế nào cho đúng?",
      steps: [
        "Đoạn gốc: “Việc nhân nghĩa cốt ở yên dân, / Quân điếu phạt trước lo trừ bạo; / Như nước Đại Việt ta từ trước, / Vốn xưng nền văn hiến đã lâu”.",
        "Muốn bỏ câu “Như nước Đại Việt ta từ trước,” thì đặt dấu (…) vào chỗ đó.",
        "Viết: Nguyễn Trãi khẳng định: “Việc nhân nghĩa cốt ở yên dân, / Quân điếu phạt trước lo trừ bạo; / (…) / Vốn xưng nền văn hiến đã lâu” (Bình Ngô đại cáo, Bùi Kỷ dịch).",
        "Kiểm tra: phần lược bỏ không làm sai ý tác giả; có ngoặc kép, có nguồn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu nào là trích dẫn gián tiếp?",
      options: [
        "Bác Hồ dạy: “Không có việc gì khó / Chỉ sợ lòng không bền”.",
        "Bác Hồ khuyên chúng ta rằng việc gì cũng làm được nếu lòng mình bền bỉ.",
        "“Không có việc gì khó” (Hồ Chí Minh).",
        "Câu nói “Chỉ sợ lòng không bền” rất nổi tiếng.",
      ],
      answer: 1,
      explain: "Câu thứ hai thuật lại ý bằng lời của người viết, không ngoặc kép: trích dẫn gián tiếp.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về trích dẫn, chú thích.",
      statements: [
        { text: "Trích dẫn trực tiếp phải giữ nguyên văn và đặt trong ngoặc kép.", answer: true, explain: "Đó là yêu cầu cơ bản của trích dẫn trực tiếp." },
        { text: "Dấu (…) dùng để đánh dấu phần đã lược bỏ trong đoạn trích.", answer: true, explain: "Người đọc biết có phần bị bỏ, không hiểu nhầm là nguyên văn liền mạch." },
        { text: "Được phép lược bớt để câu trích mang ý ngược với ý tác giả.", answer: false, explain: "Lược bỏ không được làm sai ý tác giả; đó là trích dẫn thiếu trung thực." },
        { text: "Chép ý của người khác vào bài mà không ghi nguồn là hành vi đạo văn.", answer: true, explain: "Phải ghi rõ nguồn khi dùng ý, lời của người khác." },
      ],
    },
    {
      kind: "choice",
      q: "Thông tin nào thường KHÔNG cần khi ghi nguồn một cuốn sách?",
      options: ["Tên tác giả", "Tên sách", "Năm xuất bản", "Màu bìa sách"],
      answer: 3,
      explain: "Ghi nguồn cần tác giả, tên sách, nhà xuất bản, năm, trang; màu bìa không cần.",
    },
  ],
};
