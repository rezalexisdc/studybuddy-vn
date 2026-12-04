// Lớp 12, chương 8: biện pháp nói mỉa và nghịch ngữ. Định dạng bài học: src/data/README.md.
export default {
  title: "Biện pháp nói mỉa và nghịch ngữ",
  goals: [
    "Nhận biết biện pháp nói mỉa và biện pháp nghịch ngữ.",
    "Nêu được tác dụng của hai biện pháp này trong văn bản.",
  ],
  blocks: [
    { type: "heading", text: "Nói mỉa" },
    {
      type: "key",
      title: "Định nghĩa",
      text: "Nói mỉa là cách nói ngược: bề ngoài khen, nhưng thật ra chê; hoặc dùng lời lẽ có vẻ trang trọng để nói về điều đáng cười. Người nghe phải hiểu ngược lại mới đúng ý người nói. Tác dụng: châm biếm, phê phán một cách kín đáo mà sâu cay, tạo tiếng cười.",
    },
    {
      type: "text",
      text: "Ví dụ, viết cho bài học này: Bạn đến muộn 30 phút, người chờ nói: “Ôi, bạn đúng giờ thật đấy!” Câu chữ là lời khen, nhưng hoàn cảnh cho thấy đó là lời trách.\nNói mỉa cần hoàn cảnh: cùng một câu “Giỏi quá!”, nói khi bạn đạt giải là khen, nói khi bạn làm vỡ cốc là mỉa.",
    },
    {
      type: "text",
      text: "Trong văn học, giọng mỉa mai là vũ khí quen thuộc của thơ văn trào phúng. Tú Xương tả cảnh trường thi:\n“Lôi thôi sĩ tử vai đeo lọ,\nẬm oẹ quan trường miệng thét loa.”\nCác từ “sĩ tử”, “quan trường” vốn trang trọng, nhưng đi với “lôi thôi”, “ậm oẹ” thì trở thành giễu cợt sự nhếch nhác của kì thi.",
    },
    { type: "heading", text: "Nghịch ngữ" },
    {
      type: "key",
      title: "Định nghĩa",
      text: "Nghịch ngữ là cách ghép những từ có nghĩa trái ngược nhau vào một cụm từ, ví dụ: “im lặng ồn ào”, “nỗi buồn đẹp”, “niềm vui đắng chát”. Thoạt nghe thì vô lí, nhưng ngẫm lại thấy đúng. Tác dụng: diễn tả những trạng thái phức tạp, mâu thuẫn trong lòng người hoặc trong đời sống; gây ấn tượng mạnh và buộc người đọc suy nghĩ.",
    },
    {
      type: "example",
      q: "Câu văn viết cho bài học này: “Căn phòng sau khi bạn ấy chuyển đi chìm trong một sự im lặng ồn ào.” Chỉ ra và nêu tác dụng của biện pháp tu từ.",
      steps: [
        "Tìm cụm từ lạ: “im lặng ồn ào”. “Im lặng” và “ồn ào” trái nghĩa nhau. Đây là nghịch ngữ.",
        "Hiểu nghĩa: căn phòng không có tiếng động (im lặng), nhưng trong lòng người ở lại vang lên đủ thứ: kỉ niệm, tiếng cười cũ, nỗi nhớ (ồn ào).",
        "Tác dụng: diễn tả sâu sắc nỗi trống vắng, nhớ nhung; gây ấn tượng hơn hẳn so với câu “căn phòng rất vắng”.",
      ],
    },
    {
      type: "example",
      q: "Phân biệt nói mỉa và nghịch ngữ qua hai câu viết cho bài học này: (1) “Anh ta hào phóng lắm, mời cả lớp ăn rồi bảo mỗi người tự trả tiền.” (2) “Đó là một chiến thắng cay đắng.”",
      steps: [
        "Câu 1: “hào phóng” là lời khen, nhưng hành động (bắt mọi người tự trả) cho thấy ngược lại. Người nói chê bằng lời khen: nói mỉa.",
        "Câu 2: “chiến thắng” (vui) ghép với “cay đắng” (buồn) trong một cụm từ: nghịch ngữ.",
        "Cách phân biệt nhanh: nói mỉa là cả câu nói ngược ý thật; nghịch ngữ là hai từ trái nghĩa đứng sát nhau trong một cụm.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Cụm từ nào là nghịch ngữ?",
      options: ["Ngôi nhà nhỏ xinh", "Cơn mưa rào mùa hạ", "Ánh sáng tối tăm", "Con đường dài thẳng tắp"],
      answer: 2,
      explain: "“Ánh sáng” và “tối tăm” trái nghĩa nhau nhưng được ghép trong một cụm: nghịch ngữ.",
    },
    {
      kind: "choice",
      q: "Bạn làm đổ hết nước ra bàn, một người nói: “Khéo tay ghê nhỉ!” Câu nói dùng biện pháp gì?",
      options: ["Nói mỉa", "Nghịch ngữ", "So sánh", "Hoán dụ"],
      answer: 0,
      explain: "Lời khen “khéo tay” nói trong hoàn cảnh vụng về: ý thật là chê. Đó là nói mỉa.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về nói mỉa và nghịch ngữ.",
      statements: [
        { text: "Để hiểu một câu nói mỉa, cần dựa vào hoàn cảnh nói.", answer: true, explain: "Cùng một câu, hoàn cảnh khác nhau có thể là khen thật hoặc mỉa." },
        { text: "Nghịch ngữ là ghép các từ đồng nghĩa để nhấn mạnh.", answer: false, explain: "Nghịch ngữ ghép những từ trái nghĩa, đối lập nhau." },
        { text: "Nói mỉa thường được dùng trong văn học trào phúng.", answer: true, explain: "Nói mỉa giúp châm biếm, phê phán kín đáo mà sâu cay." },
        { text: "Nghịch ngữ luôn là lỗi dùng từ cần sửa.", answer: false, explain: "Nghịch ngữ là biện pháp tu từ có chủ ý, diễn tả những trạng thái phức tạp, mâu thuẫn." },
      ],
    },
    {
      kind: "choice",
      q: "Tác dụng của nghịch ngữ “niềm vui đắng chát” trong câu “Ngày nhận giấy báo đỗ đại học cũng là ngày tôi rời xa mẹ, một niềm vui đắng chát.” là gì?",
      options: [
        "Cho biết món ăn có vị đắng",
        "Phê phán việc học đại học",
        "Làm câu văn sai logic",
        "Diễn tả tâm trạng lẫn lộn: vui vì đỗ đạt mà buồn vì phải xa mẹ",
      ],
      answer: 3,
      explain: "Hai cảm xúc trái ngược cùng tồn tại; nghịch ngữ gói chúng vào một cụm từ ngắn và ấn tượng.",
    },
  ],
};
