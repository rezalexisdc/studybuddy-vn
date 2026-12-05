// Lớp 11, chương 1: Truyện Kiều của Nguyễn Du, nội dung và nghệ thuật. Định dạng bài học: src/data/README.md.
export default {
  title: "Truyện Kiều: nội dung và nghệ thuật",
  goals: [
    "Nắm nguồn gốc, bố cục và tóm tắt được cốt truyện Truyện Kiều.",
    "Hiểu giá trị hiện thực và giá trị nhân đạo của tác phẩm.",
    "Nhận ra và phân tích được các thủ pháp nghệ thuật chính: ước lệ tượng trưng, tả cảnh ngụ tình, ngôn ngữ nhân vật.",
  ],
  blocks: [
    { type: "heading", text: "Nguồn gốc và bố cục" },
    {
      type: "text",
      text: "Truyện Kiều, tên chữ là “Đoạn trường tân thanh”, là truyện thơ Nôm gồm 3254 câu lục bát. Nguyễn Du dựa vào cốt truyện “Kim Vân Kiều truyện” của Thanh Tâm Tài Nhân (Trung Quốc), nhưng sáng tạo lại gần như hoàn toàn: chuyển từ văn xuôi sang thơ, bớt kể sự việc, đi sâu vào nội tâm nhân vật. Nhờ vậy Truyện Kiều trở thành kiệt tác của văn học Việt Nam.",
    },
    {
      type: "list",
      items: [
        "Phần 1, gặp gỡ và đính ước: Thuý Kiều tài sắc vẹn toàn, gặp Kim Trọng, hai người thề nguyền.",
        "Phần 2, gia biến và lưu lạc: gia đình bị vu oan, Kiều bán mình chuộc cha, trao duyên cho em là Thuý Vân, rồi trải qua mười lăm năm lưu lạc, bị lừa vào lầu xanh, gặp Thúc Sinh, Từ Hải, cuối cùng trầm mình ở sông Tiền Đường.",
        "Phần 3, đoàn tụ: Kiều được sư Giác Duyên cứu, gặp lại gia đình và Kim Trọng; hai người chọn giữ tình bạn thay cho duyên vợ chồng.",
      ],
    },
    {
      type: "key",
      title: "Hai giá trị lớn",
      text: "Giá trị hiện thực: bức tranh một xã hội bất công, nơi đồng tiền và bọn quan lại, buôn người chà đạp lên số phận con người, nhất là người phụ nữ.\nGiá trị nhân đạo: thương cảm sâu sắc với nỗi đau của Kiều; tố cáo các thế lực tàn bạo; trân trọng vẻ đẹp, tài năng, khát vọng tình yêu, tự do, công lí của con người.",
    },
    { type: "heading", text: "Nghệ thuật" },
    {
      type: "list",
      items: [
        "Bút pháp ước lệ tượng trưng: lấy vẻ đẹp thiên nhiên (trăng, hoa, mây, tuyết, ngọc) làm chuẩn để tả người, gợi hơn là tả tỉ mỉ.",
        "Tả cảnh ngụ tình: cảnh được nhìn qua tâm trạng nhân vật, cảnh nói hộ lòng người.",
        "Miêu tả nội tâm: nhiều đoạn độc thoại nội tâm, nhân vật tự nói với mình.",
        "Ngôn ngữ: kết hợp từ Hán Việt, điển cố trang trọng với lời ăn tiếng nói và thành ngữ dân gian; thể lục bát đạt tới độ điêu luyện.",
      ],
    },
    {
      type: "text",
      text: "Nguyễn Du tả chị em Thuý Kiều:\n“Vân xem trang trọng khác vời,\nKhuôn trăng đầy đặn, nét ngài nở nang.\nHoa cười ngọc thốt đoan trang,\nMây thua nước tóc, tuyết nhường màu da.\nKiều càng sắc sảo mặn mà,\nSo bề tài sắc lại là phần hơn.\nLàn thu thuỷ, nét xuân sơn,\nHoa ghen thua thắm, liễu hờn kém xanh.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Vẻ đẹp của Thuý Vân và Thuý Kiều dự báo điều gì về số phận mỗi người?”",
      steps: [
        "Tìm cách thiên nhiên “phản ứng” trước vẻ đẹp Thuý Vân: mây “thua”, tuyết “nhường”. Thiên nhiên chịu lép mà vẫn êm thuận.",
        "Với Thuý Kiều: hoa “ghen”, liễu “hờn”. Thiên nhiên không chịu thua mà đố kị.",
        "Suy ra: vẻ đẹp hài hoà của Vân báo trước một cuộc đời êm ả; vẻ đẹp vượt chuẩn của Kiều khiến tạo hoá ghen ghét, báo trước số phận nhiều sóng gió.",
        "Gắn với nghệ thuật: bút pháp ước lệ tượng trưng (lấy thiên nhiên làm chuẩn) và nghệ thuật đòn bẩy (tả Vân trước để làm nổi Kiều).",
      ],
    },
    {
      type: "text",
      text: "Kiều ở lầu Ngưng Bích (trích):\n“Buồn trông cửa bể chiều hôm,\nThuyền ai thấp thoáng cánh buồm xa xa?\nBuồn trông ngọn nước mới sa,\nHoa trôi man mác biết là về đâu?\nBuồn trông nội cỏ rầu rầu,\nChân mây mặt đất một màu xanh xanh.\nBuồn trông gió cuốn mặt duềnh,\nẦm ầm tiếng sóng kêu quanh ghế ngồi.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Phân tích nghệ thuật tả cảnh ngụ tình trong tám câu thơ trên.”",
      steps: [
        "Điệp ngữ “Buồn trông” mở đầu bốn cặp câu: nỗi buồn trải dài, lặp đi lặp lại như những đợt sóng lòng.",
        "Mỗi cảnh gợi một nỗi niềm: cánh buồm xa (nhớ nhà, mong trở về); hoa trôi (thân phận trôi nổi); nội cỏ một màu (bế tắc, vô vọng); sóng ầm ầm (sợ hãi trước tai hoạ sắp tới).",
        "Cảnh đi từ xa đến gần, từ màu nhạt đến màu đậm, từ tĩnh đến động: nỗi buồn tăng dần, đến tột cùng là sóng như kêu “quanh ghế ngồi”.",
        "Kết luận: cảnh được nhìn qua tâm trạng Kiều, mỗi nét cảnh là một nét tâm trạng. Đó là tả cảnh ngụ tình đặc sắc của Nguyễn Du.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Truyện Kiều có bao nhiêu câu và viết bằng thể thơ nào?",
      options: ["3254 câu, song thất lục bát", "3254 câu, lục bát", "2354 câu, lục bát", "3254 câu, thất ngôn bát cú"],
      answer: 1,
      explain: "Truyện Kiều gồm 3254 câu thơ lục bát.",
    },
    {
      kind: "choice",
      q: "Nguyễn Du dựa vào cốt truyện của tác phẩm nào để viết Truyện Kiều?",
      options: [
        "Truyền kì mạn lục của Nguyễn Dữ",
        "Lục Vân Tiên của Nguyễn Đình Chiểu",
        "Tam quốc diễn nghĩa của La Quán Trung",
        "Kim Vân Kiều truyện của Thanh Tâm Tài Nhân",
      ],
      answer: 3,
      explain: "Nguyễn Du dựa vào cốt truyện “Kim Vân Kiều truyện” của Thanh Tâm Tài Nhân (Trung Quốc) nhưng sáng tạo lại cả về nội dung lẫn nghệ thuật.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về nghệ thuật Truyện Kiều.",
      statements: [
        { text: "Câu “Mây thua nước tóc, tuyết nhường màu da” dùng bút pháp ước lệ tượng trưng.", answer: true, explain: "Lấy mây, tuyết làm chuẩn để gợi vẻ đẹp mái tóc, làn da: ước lệ tượng trưng." },
        { text: "Trong đoạn Kiều ở lầu Ngưng Bích, cảnh vật chỉ được tả cho đẹp, không liên quan tâm trạng Kiều.", answer: false, explain: "Đó là tả cảnh ngụ tình: mỗi cảnh là một nỗi niềm của Kiều." },
        { text: "Tả Thuý Vân trước rồi mới tả Thuý Kiều là cách dùng nhân vật này làm nổi bật nhân vật kia.", answer: true, explain: "Nghệ thuật đòn bẩy: Vân đã đẹp, Kiều “càng” đẹp hơn và “lại là phần hơn”." },
        { text: "Ngôn ngữ Truyện Kiều chỉ dùng từ Hán Việt, không có thành ngữ dân gian.", answer: false, explain: "Nguyễn Du kết hợp từ Hán Việt, điển cố với lời ăn tiếng nói, thành ngữ dân gian." },
      ],
    },
    {
      kind: "choice",
      q: "Điệp ngữ “Buồn trông” trong đoạn Kiều ở lầu Ngưng Bích có tác dụng chính là gì?",
      options: [
        "Nhấn mạnh nỗi buồn triền miên, dâng lên từng đợt trong lòng Kiều",
        "Cho thấy Kiều đang ngắm cảnh để giải trí",
        "Liệt kê các địa danh Kiều đã đi qua",
        "Làm câu thơ đủ số chữ",
      ],
      answer: 0,
      explain: "Lặp “Buồn trông” ở đầu bốn cặp câu tạo nhịp điệu như sóng lòng, nhấn mạnh nỗi buồn kéo dài và tăng dần.",
    },
    {
      kind: "choice",
      q: "Giá trị hiện thực của Truyện Kiều thể hiện rõ nhất ở đâu?",
      options: [
        "Tả vẻ đẹp thiên nhiên mùa xuân",
        "Ca ngợi tình chị em",
        "Phơi bày xã hội bất công, nơi đồng tiền và bọn quan lại, buôn người chà đạp số phận con người",
        "Kể lại lịch sử triều Nguyễn",
      ],
      answer: 2,
      explain: "Giá trị hiện thực là bức tranh xã hội tàn bạo mà Kiều phải chịu: bị vu oan, bị bán, bị lừa, bị chà đạp.",
    },
  ],
};
