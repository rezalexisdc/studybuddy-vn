// Ngữ văn 10, chương 1: đọc thần thoại. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc thần thoại: không gian, thời gian, nhân vật",
  goals: [
    "Nêu được đặc điểm của thần thoại: không gian, thời gian, nhân vật, cốt truyện.",
    "Hiểu thần thoại là cách người xưa giải thích thế giới.",
    "Đọc hiểu được một truyện thần thoại lạ theo các đặc điểm ấy.",
  ],
  blocks: [
    { type: "heading", text: "Thần thoại là gì?" },
    {
      type: "text",
      text: "Thần thoại là những truyện kể dân gian ra đời từ rất sớm, khi con người chưa hiểu khoa học. Người xưa dùng thần thoại để giải thích trời đất, núi sông, mưa gió, nguồn gốc loài người và muôn loài. Ví dụ, thần thoại Việt Nam có truyện thần Trụ Trời đắp cột chống trời, tách trời khỏi đất; thần thoại Hi Lạp có Prô-mê-tê lấy trộm lửa của các thần đem cho loài người.",
    },
    {
      type: "list",
      items: [
        "Không gian: không gian vũ trụ rộng lớn, nguyên sơ (trời, đất, biển, núi), có khi chia thành nhiều cõi (cõi trời, cõi người, cõi nước).",
        "Thời gian: quá khứ xa xưa, không xác định: “thuở trời đất còn chưa phân”, “ngày xửa ngày xưa, khi chưa có muôn loài”.",
        "Nhân vật: các vị thần, có hình dáng và sức mạnh phi thường, làm ra hoặc sắp đặt thế giới. Thần mang nét tính cách gần với con người.",
        "Cốt truyện: đơn giản, thường xoay quanh một việc lớn: sáng tạo thế giới, chinh phục tự nhiên, mang lại điều tốt cho con người.",
        "Ý nghĩa: phản ánh cách hiểu thế giới, khát vọng chinh phục tự nhiên và niềm tin của người xưa.",
      ],
    },
    {
      type: "key",
      title: "Đọc thần thoại, hỏi ba câu",
      text: "1. Truyện giải thích hiện tượng gì? 2. Vị thần ấy có gì phi thường (hình dáng, sức mạnh, việc làm)? 3. Qua đó, người xưa nghĩ gì, mong gì?",
    },
    {
      type: "text",
      text: "Đọc truyện sau (viết cho bài học này):\n“Thuở trời đất còn tối tăm, có một bà thần khổng lồ tên là Nàng Gió. Mỗi bước chân bà đi qua để lại một dòng sông. Bà thổi một hơi, mây tan ra thành mưa, đất khô nứt bỗng mọc lên cây cỏ. Từ đó, cứ đến mùa bà đi qua, trời lại đổ mưa, người trồng lúa lại được mùa.”",
    },
    {
      type: "example",
      q: "Chỉ ra các đặc điểm của thần thoại trong truyện “Nàng Gió”.",
      steps: [
        "Thời gian: “thuở trời đất còn tối tăm”, quá khứ xa xưa, không xác định.",
        "Không gian: vũ trụ nguyên sơ, rộng lớn: trời, đất, mây, sông.",
        "Nhân vật: bà thần khổng lồ, sức mạnh phi thường: bước chân tạo sông, hơi thở làm mưa.",
        "Truyện giải thích: nguồn gốc sông ngòi, mưa và mùa mưa.",
        "Ý nghĩa: thể hiện cách hiểu tự nhiên và mong ước mưa thuận gió hoà, được mùa của cư dân trồng lúa.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Thời gian trong thần thoại thường là gì?",
      options: [
        "Quá khứ xa xưa, không xác định",
        "Một năm cụ thể trong lịch sử",
        "Thời hiện tại của người kể",
        "Tương lai xa",
      ],
      answer: 0,
      explain: "Thần thoại kể chuyện “thuở trời đất mới mở”, một thời xa xưa không ghi rõ năm tháng.",
    },
    {
      kind: "choice",
      q: "Mục đích chủ yếu của thần thoại là gì?",
      options: [
        "Ghi lại chiến công của một vị vua có thật",
        "Kể chuyện tình yêu đôi lứa",
        "Giải thích nguồn gốc thế giới, hiện tượng tự nhiên và thể hiện khát vọng của người xưa",
        "Phê phán thói hư tật xấu trong xã hội",
      ],
      answer: 2,
      explain: "Thần thoại ra đời khi con người còn chưa hiểu khoa học, dùng trí tưởng tượng để giải thích thế giới.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về thần thoại.",
      statements: [
        { text: "Nhân vật chính của thần thoại là các vị thần có sức mạnh phi thường.", answer: true, explain: "Thần làm ra, sắp đặt thế giới hoặc giúp con người chinh phục tự nhiên." },
        { text: "Không gian thần thoại thường là một căn phòng nhỏ, một ngôi làng cụ thể có tên trên bản đồ.", answer: false, explain: "Không gian thần thoại là vũ trụ rộng lớn, nguyên sơ, có khi chia thành nhiều cõi." },
        { text: "Truyện Prô-mê-tê lấy lửa cho loài người là một thần thoại Hi Lạp.", answer: true, explain: "Đây là một thần thoại Hi Lạp quen thuộc." },
        { text: "Các vị thần trong thần thoại hoàn toàn không có nét gì giống con người.", answer: false, explain: "Thần thường mang tính cách, tình cảm gần với con người (thương người, nóng giận, mưu trí…)." },
      ],
    },
    {
      kind: "choice",
      q: "Trong truyện “Nàng Gió” (viết cho bài học), chi tiết nào cho thấy sức mạnh phi thường của nhân vật?",
      options: [
        "Người trồng lúa được mùa",
        "Mỗi bước chân bà đi qua để lại một dòng sông",
        "Trời đất còn tối tăm",
        "Đất khô nứt",
      ],
      answer: 1,
      explain: "Bước chân tạo ra dòng sông là việc chỉ một vị thần khổng lồ mới làm được.",
    },
  ],
};
