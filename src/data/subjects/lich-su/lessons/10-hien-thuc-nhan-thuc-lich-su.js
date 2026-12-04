// Lịch sử 10: Hiện thực lịch sử và nhận thức lịch sử (lịch sử là gì, Sử học, sử liệu, phương pháp).
// Vai trò của tri thức lịch sử và cách thu thập, xử lí sử liệu nằm ở bài 10-tri-thuc-lich-su-cuoc-song.
export default {
  title: "Hiện thực lịch sử và nhận thức lịch sử",
  goals: [
    "Phân biệt được hiện thực lịch sử và nhận thức lịch sử, giải thích được vì sao nhận thức lịch sử có thể khác nhau.",
    "Nêu được đối tượng, chức năng và các nguyên tắc cơ bản của Sử học.",
    "Nhận biết được các loại sử liệu, phân biệt được sử liệu sơ cấp và sử liệu thứ cấp.",
    "Nêu được một số phương pháp cơ bản của Sử học.",
  ],
  blocks: [
    { type: "heading", text: "Lịch sử là gì?" },
    {
      type: "text",
      text: "Từ “lịch sử” thường được dùng với hai nghĩa. Nghĩa thứ nhất: mọi điều đã thật sự xảy ra trong quá khứ. Nghĩa thứ hai: những hiểu biết của con người về quá khứ ấy. Hai nghĩa này ứng với hai khái niệm: hiện thực lịch sử và nhận thức lịch sử.",
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Hiện thực lịch sử", "Nhận thức lịch sử"],
        rows: [
          ["Là gì?", "Toàn bộ những gì đã diễn ra trong quá khứ", "Hiểu biết của con người về quá khứ, được kể lại, viết lại, dựng lại"],
          ["Tính chất", "Khách quan, không phụ thuộc ý muốn của ai", "Mang dấu ấn chủ quan của người tìm hiểu"],
          ["Số lượng", "Chỉ có một", "Có thể có nhiều cách hiểu"],
          ["Thay đổi?", "Không thể thay đổi", "Có thể thay đổi theo thời gian"],
          ["Thứ tự", "Có trước", "Có sau"],
        ],
      },
    },
    {
      type: "text",
      text: "Ví dụ: ngày 2-9-1945, tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập. Đó là hiện thực lịch sử. Những bài viết, cuốn sách, bộ phim sau này kể lại và đánh giá sự kiện ấy là nhận thức lịch sử.",
    },
    {
      type: "text",
      text: "Vì sao cùng một sự kiện mà có nhiều cách hiểu? Vì mỗi người tìm hiểu có mục đích, quan điểm, phương pháp khác nhau và nắm trong tay những nguồn sử liệu khác nhau. Chẳng hạn, sử cũ thường chê trách nặng việc Hồ Quý Ly giành ngôi nhà Trần. Ngày nay, các nhà nghiên cứu ghi nhận thêm những mặt tiến bộ trong cải cách của ông.",
    },
    {
      type: "key",
      title: "Điểm cốt lõi",
      text: "Hiện thực lịch sử có trước, khách quan, duy nhất và không thể thay đổi. Nhận thức lịch sử có sau, vừa khách quan vừa chủ quan, đa dạng và có thể thay đổi. Nhận thức lịch sử càng sát với hiện thực lịch sử thì càng có giá trị.",
    },
    { type: "heading", text: "Sử học nghiên cứu gì, để làm gì?" },
    {
      type: "text",
      text: "Sử học là khoa học nghiên cứu về quá khứ của loài người. Đối tượng của Sử học rất rộng: quá khứ của một con người, một cộng đồng, một quốc gia, một khu vực hay cả nhân loại, trên mọi lĩnh vực như chính trị, kinh tế, văn hoá, xã hội, khoa học.",
    },
    {
      type: "list",
      items: [
        "Chức năng khoa học: khôi phục các sự kiện đã diễn ra một cách chính xác, khách quan; từ đó tìm ra bản chất và quy luật của quá trình lịch sử.",
        "Chức năng xã hội: phục vụ cuộc sống hiện tại, giáo dục con người và rút ra bài học kinh nghiệm từ quá khứ.",
      ],
    },
    {
      type: "key",
      title: "Nguyên tắc cơ bản của Sử học",
      text: "Khách quan, trung thực và tiến bộ. Khách quan là nguyên tắc quan trọng hàng đầu: nhà sử học phải dựa vào sử liệu đáng tin cậy để dựng lại quá khứ đúng như nó đã diễn ra, không thêm bớt theo ý thích. Trung thực là không xuyên tạc sự thật. Tiến bộ là hướng tới những giá trị tốt đẹp, nhân văn.",
    },
    { type: "heading", text: "Sử liệu: bằng chứng của quá khứ" },
    {
      type: "text",
      text: "Không ai quay lại quá khứ được. Người ta chỉ biết quá khứ qua những dấu vết nó để lại, gọi là sử liệu. Không có sử liệu thì không thể dựng lại lịch sử.",
    },
    {
      type: "table",
      table: {
        head: ["Loại sử liệu", "Ví dụ"],
        rows: [
          ["Thành văn (chữ viết)", "Bộ sử Đại Việt sử kí toàn thư, bia đá, sắc phong, báo chí, hồi kí"],
          ["Hiện vật", "Trống đồng Ngọc Lũ, cọc gỗ Bạch Đằng, thành luỹ, đồ gốm"],
          ["Truyền miệng", "Truyền thuyết Thánh Gióng, ca dao, lời kể của nhân chứng"],
          ["Hình ảnh, âm thanh", "Ảnh chụp, phim tư liệu, băng ghi âm"],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Sử liệu sơ cấp (sử liệu gốc): ra đời cùng thời với sự kiện, do người trong cuộc tạo ra. Ví dụ: bản thảo viết tay Lời kêu gọi toàn quốc kháng chiến (tháng 12-1946), ảnh chụp tại Điện Biên Phủ năm 1954.",
        "Sử liệu thứ cấp: ra đời sau sự kiện, được biên soạn dựa trên sử liệu sơ cấp. Ví dụ: một cuốn sách nghiên cứu về cuộc kháng chiến chống Pháp viết năm 2000.",
      ],
    },
    {
      type: "text",
      text: "Sử liệu sơ cấp thường đáng tin cậy hơn vì gần với sự kiện nhất. Nhưng sử liệu nào cũng có thể sai hoặc thiếu, nên nhà sử học luôn phải đối chiếu nhiều nguồn với nhau.",
    },
    { type: "heading", text: "Một số phương pháp của Sử học" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm"],
        rows: [
          ["Lịch sử", "Trình bày sự việc cụ thể, theo đúng trình tự nó đã diễn ra"],
          ["Lô-gích", "Khái quát từ các sự việc để tìm ra bản chất, quy luật"],
          ["Lịch đại", "Xem xét sự việc theo dòng thời gian trước - sau"],
          ["Đồng đại", "Xem xét các sự việc xảy ra cùng thời gian ở những nơi khác nhau"],
        ],
      },
    },
    {
      type: "text",
      text: "Ví dụ: kể lần lượt các triều đại Lý, Trần, Lê là cách nhìn lịch đại. Đặt Cách mạng tháng Tám ở Việt Nam bên cạnh việc In-đô-nê-xi-a và Lào tuyên bố độc lập cùng trong năm 1945 là cách nhìn đồng đại.",
    },
    {
      type: "example",
      q: "Nội dung nào sau đây thuộc về hiện thực lịch sử? A. Một bài báo năm 2020 đánh giá chiến thắng Điện Biên Phủ là chiến công lớn nhất của quân dân Việt Nam trong kháng chiến chống Pháp. B. Ngày 7-5-1954, chiến dịch Điện Biên Phủ kết thúc thắng lợi. C. Bộ phim truyện dựng lại trận đánh ở Điện Biên Phủ. D. Bài thuyết trình của học sinh về ý nghĩa chiến thắng Điện Biên Phủ.",
      steps: [
        "Câu hỏi yêu cầu tìm điều đã thật sự xảy ra trong quá khứ, không phải lời kể hay lời đánh giá về nó.",
        "Dấu hiệu của nhận thức lịch sử: có người kể lại, dựng lại, nhận xét (bài báo, bộ phim, bài thuyết trình).",
        "A, C, D đều là sản phẩm do con người đời sau tạo ra để nói về sự kiện, nên là nhận thức lịch sử.",
        "Chọn B: việc chiến dịch kết thúc thắng lợi ngày 7-5-1954 là sự việc đã diễn ra, tồn tại khách quan.",
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ nhanh",
      text: "Hiện thực lịch sử là điều đã xảy ra, chỉ có một và không đổi. Nhận thức lịch sử là hiểu biết của con người về điều đó, có thể khác nhau và thay đổi. Sử học nghiên cứu quá khứ loài người, có chức năng khoa học và chức năng xã hội, theo nguyên tắc khách quan, trung thực, tiến bộ. Muốn biết quá khứ phải dựa vào sử liệu. Sử liệu sơ cấp ra đời cùng thời với sự kiện, sử liệu thứ cấp ra đời sau.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hiện thực lịch sử là",
      options: [
        "những hiểu biết của con người về quá khứ",
        "toàn bộ những gì đã diễn ra trong quá khứ",
        "các cuốn sách viết về quá khứ",
        "những dự đoán của con người về tương lai",
      ],
      answer: 1,
      explain: "Hiện thực lịch sử là tất cả những gì đã xảy ra trong quá khứ, tồn tại khách quan. Hiểu biết của con người về quá khứ và sách sử là nhận thức lịch sử.",
    },
    {
      kind: "choice",
      q: "Điểm khác nhau cơ bản giữa nhận thức lịch sử và hiện thực lịch sử là nhận thức lịch sử",
      options: [
        "tồn tại hoàn toàn độc lập với con người",
        "luôn có trước hiện thực lịch sử",
        "chỉ có một và không bao giờ đổi",
        "có thể thay đổi theo thời gian",
      ],
      answer: 3,
      explain: "Nhận thức lịch sử phụ thuộc vào sử liệu, quan điểm và phương pháp của người tìm hiểu nên có thể thay đổi. Ba ý còn lại sai: nhận thức do con người tạo ra, có sau hiện thực và có thể có nhiều cách hiểu.",
    },
    {
      kind: "choice",
      q: "Trống đồng Ngọc Lũ thuộc loại sử liệu nào?",
      options: ["Sử liệu hiện vật", "Sử liệu thành văn", "Sử liệu truyền miệng", "Sử liệu thứ cấp"],
      answer: 0,
      explain: "Trống đồng là đồ vật do người xưa làm ra và còn lại đến nay, nên là sử liệu hiện vật. Nó ra đời cùng thời với cư dân Đông Sơn nên cũng là sử liệu sơ cấp, không phải thứ cấp.",
    },
    {
      kind: "choice",
      q: "Một nhà nghiên cứu muốn so sánh tình hình Việt Nam với các nước Đông Nam Á khác trong cùng năm 1945. Cách tiếp cận này là",
      options: ["lịch đại", "truyền miệng", "đồng đại", "thứ cấp"],
      answer: 2,
      explain: "Xem xét các sự việc xảy ra cùng thời gian ở những nơi khác nhau là cách tiếp cận đồng đại. Lịch đại là xem xét theo trình tự trước - sau. Truyền miệng và thứ cấp là tên loại sử liệu, không phải cách tiếp cận.",
    },
    {
      kind: "tf",
      q: "Đọc đoạn tư liệu sau: “Chiều ngày 2-9-1945, tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập trước đông đảo nhân dân. Sự kiện ấy chỉ diễn ra một lần và không ai thay đổi được. Về sau, người ta biết đến buổi lễ qua nhiều nguồn: bản Tuyên ngôn, ảnh chụp, phim tư liệu, bài báo ra trong những ngày đó và hồi kí của những người có mặt. Mỗi hồi kí kể lại theo trí nhớ và cảm xúc riêng nên có chi tiết khác nhau. Nhà sử học phải so sánh các nguồn với nhau rồi mới dựng lại buổi lễ sát với sự thật nhất.” (Tư liệu do StudyBuddy biên soạn)",
      statements: [
        {
          text: "Buổi lễ ngày 2-9-1945 diễn ra tại Quảng trường Ba Đình (Hà Nội).",
          answer: true,
          explain: "Tư liệu nêu rõ thời gian và địa điểm: chiều ngày 2-9-1945, tại Quảng trường Ba Đình (Hà Nội).",
        },
        {
          text: "Nếu sau này tìm thấy một cuốn hồi kí mới thì những gì đã diễn ra trong buổi lễ sẽ thay đổi theo.",
          answer: false,
          explain: "Buổi lễ là hiện thực lịch sử, đã xảy ra và không thể thay đổi. Hồi kí mới chỉ có thể làm thay đổi hiểu biết của chúng ta về buổi lễ.",
        },
        {
          text: "Hồi kí do người có mặt viết nên chính xác tuyệt đối, nhà sử học không cần đối chiếu với nguồn khác.",
          answer: false,
          explain: "Hồi kí viết theo trí nhớ và cảm xúc riêng nên có thể sai lệch. Tư liệu nói nhà sử học phải so sánh các nguồn với nhau.",
        },
        {
          text: "Việc các hồi kí kể khác nhau về cùng một buổi lễ cho thấy nhận thức lịch sử mang dấu ấn chủ quan của người ghi lại.",
          answer: true,
          explain: "Sự kiện chỉ có một nhưng mỗi người nhớ và kể theo cách riêng. Đó chính là tính chủ quan của nhận thức lịch sử.",
        },
      ],
    },
  ],
};
