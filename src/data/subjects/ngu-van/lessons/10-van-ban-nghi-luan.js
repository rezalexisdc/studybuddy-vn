// Ngữ văn 10, chương 6: văn bản nghị luận. Định dạng bài học: src/data/README.md.
export default {
  title: "Văn bản nghị luận: luận đề, luận điểm, lí lẽ, bằng chứng",
  goals: [
    "Xác định được luận đề, luận điểm, lí lẽ, bằng chứng trong một văn bản nghị luận.",
    "Chỉ ra mối quan hệ giữa các yếu tố ấy.",
    "Nhận biết mục đích và quan điểm của người viết.",
  ],
  blocks: [
    { type: "heading", text: "Bốn yếu tố của văn nghị luận" },
    {
      type: "list",
      items: [
        "Luận đề: vấn đề trung tâm được bàn trong toàn văn bản.",
        "Luận điểm: ý kiến thể hiện quan điểm của người viết, triển khai luận đề. Một văn bản thường có nhiều luận điểm.",
        "Lí lẽ: lời giải thích, phân tích làm rõ luận điểm.",
        "Bằng chứng: sự việc, số liệu, nhân vật, câu nói… có thật, dùng để chứng minh.",
      ],
    },
    {
      type: "key",
      title: "Hình dung như một cái cây",
      text: "Luận đề là gốc. Luận điểm là các cành lớn. Lí lẽ và bằng chứng là lá trên từng cành. Một luận điểm không có lí lẽ, bằng chứng là một cành trơ trụi; một bằng chứng không gắn với luận điểm nào là chiếc lá rơi.",
    },
    {
      type: "text",
      text: "Đọc đoạn văn sau (viết cho bài học này):\n“Đọc sách không chỉ để biết thêm. Trước hết, sách giúp ta sống thêm nhiều cuộc đời: đọc một cuốn tiểu thuyết về chiến tranh, ta hiểu nỗi đau mình chưa từng trải. Hơn nữa, đọc sách rèn sự kiên nhẫn: một cuốn sách dày bắt ta đi cùng nó hàng tuần lễ, điều mà những đoạn video vài chục giây không làm được. Bởi vậy, đọc sách là cách rẻ nhất để làm giàu tâm hồn.”",
    },
    {
      type: "example",
      q: "Chỉ ra luận đề, luận điểm, lí lẽ, bằng chứng của đoạn văn.",
      steps: [
        "Luận đề: ý nghĩa của việc đọc sách (câu mở “Đọc sách không chỉ để biết thêm” và câu kết).",
        "Luận điểm 1: sách giúp ta sống thêm nhiều cuộc đời. Bằng chứng: đọc tiểu thuyết về chiến tranh, hiểu nỗi đau mình chưa trải.",
        "Luận điểm 2: đọc sách rèn sự kiên nhẫn. Lí lẽ: cuốn sách dày bắt ta đi cùng nó hàng tuần, khác với video ngắn.",
        "Kết luận: đọc sách là cách rẻ nhất để làm giàu tâm hồn. Các từ nối “trước hết”, “hơn nữa”, “bởi vậy” cho thấy trình tự lập luận.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Yếu tố nào là ý kiến thể hiện quan điểm của người viết, triển khai vấn đề chính?",
      options: ["Bằng chứng", "Luận điểm", "Nhan đề", "Chú thích"],
      answer: 1,
      explain: "Luận điểm là các ý kiến triển khai luận đề.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đoạn văn bàn về đọc sách.",
      statements: [
        { text: "“Đọc một cuốn tiểu thuyết về chiến tranh, ta hiểu nỗi đau mình chưa từng trải” là bằng chứng cho luận điểm 1.", answer: true, explain: "Đó là ví dụ cụ thể minh hoạ việc “sống thêm nhiều cuộc đời”." },
        { text: "Các từ “trước hết”, “hơn nữa”, “bởi vậy” giúp sắp xếp lập luận.", answer: true, explain: "Chúng đánh dấu luận điểm thứ nhất, thứ hai và kết luận." },
        { text: "Đoạn văn không thể hiện quan điểm của người viết.", answer: false, explain: "Người viết khẳng định đọc sách là cách rẻ nhất để làm giàu tâm hồn." },
        { text: "Luận đề của đoạn văn là tác hại của video ngắn.", answer: false, explain: "Video ngắn chỉ được nhắc để so sánh; vấn đề chính là ý nghĩa của đọc sách." },
      ],
    },
    {
      kind: "choice",
      q: "Đâu là bằng chứng (không phải lí lẽ)?",
      options: [
        "Đọc sách giúp con người hiểu biết hơn.",
        "Đọc sách rèn sự kiên nhẫn.",
        "Năm ngoái thư viện trường tôi cho mượn gấp đôi số sách năm trước sau khi mở góc đọc ngoài sân.",
        "Vì vậy, chúng ta nên đọc sách mỗi ngày.",
      ],
      answer: 2,
      explain: "Đó là một sự việc cụ thể có thể kiểm chứng. Các câu còn lại là ý kiến, lí lẽ hay kết luận.",
    },
  ],
};
