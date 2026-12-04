// Tin học 12, chủ đề 1 (chung): Trí tuệ nhân tạo trong khoa học và đời sống.
const r = String.raw;

export default {
  title: "Trí tuệ nhân tạo trong khoa học và đời sống",
  goals: [
    r`Kể được ứng dụng của AI trong một số lĩnh vực và lợi ích nó mang lại.`,
    r`Chỉ ra được những mặt trái cần cảnh giác khi AI phát triển.`,
    r`Biết dùng AI tạo sinh có trách nhiệm trong học tập.`,
  ],
  blocks: [
    { type: "heading", text: "AI đang làm gì quanh ta?" },
    {
      type: "table",
      table: {
        head: ["Lĩnh vực", "AI giúp việc gì"],
        rows: [
          ["Y tế", "Đọc ảnh X-quang, ảnh chụp cắt lớp để hỗ trợ bác sĩ phát hiện bệnh sớm; hỗ trợ tìm thuốc mới"],
          ["Giáo dục", "Gợi ý bài tập hợp với trình độ từng học sinh; chấm bài trắc nghiệm; luyện phát âm ngoại ngữ"],
          ["Giao thông", "Điều khiển đèn tín hiệu theo lượng xe; tìm đường tránh tắc; hỗ trợ lái xe, xe tự lái"],
          ["Nông nghiệp", "Nhận biết sâu bệnh qua ảnh chụp lá; tưới nước, bón phân theo số liệu cảm biến"],
          ["Tài chính", "Phát hiện giao dịch bất thường để chặn gian lận; hỗ trợ xét duyệt hồ sơ vay"],
          ["Sản xuất", "Rô bốt lắp ráp; camera kiểm tra sản phẩm lỗi; dự báo lúc máy sắp hỏng để bảo trì trước"],
          ["Điều khiển tự động, nhà thông minh", "Loa thông minh điều khiển thiết bị bằng giọng nói; điều hoà tự chỉnh theo thói quen của người dùng"],
        ],
      },
    },
    {
      type: "key",
      title: "Lợi ích chung",
      text: r`AI xử lí lượng dữ liệu rất lớn trong thời gian ngắn, làm được liên tục không mệt, thay con người ở việc lặp lại hoặc nguy hiểm, và giúp con người ra quyết định dựa trên dữ liệu. Nhờ đó năng suất tăng và nhiều dịch vụ đến được với nhiều người hơn.`,
    },
    {
      type: "text",
      text: r`Trong hầu hết ứng dụng trên, AI là người hỗ trợ chứ không thay hẳn con người. AI gợi ý một vùng nghi ngờ trên ảnh X-quang, còn kết luận bệnh là việc của bác sĩ.`,
    },
    { type: "heading", text: "Mặt trái cần cảnh giác" },
    {
      type: "table",
      table: {
        head: ["Vấn đề", "Vì sao xảy ra", "Ví dụ"],
        rows: [
          ["Thiên lệch", "AI học từ dữ liệu. Dữ liệu thiếu hoặc lệch thì kết quả cũng lệch", "Hệ thống nhận dạng giọng nói chỉ học giọng một vùng nên hay nghe sai giọng vùng khác"],
          ["Quyền riêng tư", "AI cần nhiều dữ liệu, trong đó có dữ liệu cá nhân", "Ứng dụng thu ảnh khuôn mặt, vị trí, lịch sử tìm kiếm của người dùng"],
          ["Tin giả, deepfake", "AI tạo được ảnh, video, giọng nói giả giống như thật", "Kẻ xấu giả giọng người thân gọi điện để lừa chuyển tiền"],
          ["Thay đổi việc làm", "Máy làm thay một số việc lặp lại", "Một số việc nhập liệu, trả lời khách theo mẫu giảm đi; việc mới xuất hiện và đòi hỏi kĩ năng mới"],
          ["Phụ thuộc", "Quen để AI làm hộ thì lười tự nghĩ", "Học sinh việc gì cũng hỏi AI nên không tự giải được bài"],
          ["Trách nhiệm khi AI sai", "Khó xác định ai chịu trách nhiệm: người làm ra, người vận hành hay người dùng", "Xe tự lái gây tai nạn"],
        ],
      },
    },
    {
      type: "key",
      title: "AI có thể sai",
      text: r`AI đưa ra kết quả dựa trên dữ liệu nó đã học, không phải vì nó "biết" sự thật. AI tạo sinh có thể viết ra câu trả lời nghe rất trôi chảy nhưng sai, kể cả bịa ra tên sách, số liệu, trích dẫn không có thật. Con người phải kiểm tra lại và chịu trách nhiệm về quyết định cuối cùng.`,
    },
    { type: "heading", text: "Dùng AI tạo sinh trong học tập" },
    {
      type: "text",
      text: r`AI tạo sinh là AI tạo ra nội dung mới (văn bản, hình ảnh, âm thanh, mã chương trình) theo yêu cầu người dùng gõ vào. Nó có thể là một bạn học tốt nếu dùng đúng cách.`,
    },
    {
      type: "list",
      items: [
        r`Nên: nhờ giải thích lại một khái niệm chưa hiểu, gợi ý dàn ý, tạo câu hỏi tự ôn tập, chỉ ra lỗi trong bài mình đã tự làm.`,
        r`Kiểm chứng: đối chiếu thông tin AI đưa ra với sách giáo khoa hoặc nguồn tin cậy trước khi dùng.`,
        r`Ghi nguồn: nói rõ phần nào trong bài có dùng AI hỗ trợ, theo quy định của thầy cô và nhà trường.`,
        r`Không nộp bài do AI làm như là bài của mình. Đó là thiếu trung thực, và bạn cũng không học được gì.`,
        r`Không đưa thông tin cá nhân của mình hay của người khác (số căn cước, mật khẩu, ảnh riêng tư) vào công cụ AI.`,
      ],
    },
    {
      type: "example",
      q: r`Lan phải viết bài thuyết trình về ô nhiễm nhựa. Lan nhờ một công cụ AI tạo sinh viết cả bài. Bài có câu "theo một nghiên cứu năm ngoái..." kèm một con số rất ấn tượng nhưng không nêu tên nghiên cứu. Lan nên làm gì?`,
      steps: [
        r`Nhận ra rủi ro: AI tạo sinh có thể bịa ra số liệu và nguồn. Một con số không rõ nguồn thì chưa dùng được.`,
        r`Kiểm chứng: tìm con số đó trong nguồn tin cậy (sách giáo khoa, trang của cơ quan nhà nước, tổ chức khoa học). Không tìm thấy thì bỏ con số đó đi.`,
        r`Tự làm phần chính: dùng bài của AI như một gợi ý về dàn ý, rồi tự viết bằng lời của mình với những thông tin đã kiểm chứng.`,
        r`Ghi nguồn: liệt kê tài liệu đã dùng và nói rõ đã dùng AI để gợi ý dàn ý, nếu thầy cô yêu cầu.`,
        r`Kết luận: Lan không nộp nguyên bài của AI. Lan kiểm chứng, tự viết lại và ghi rõ nguồn.`,
      ],
    },
    {
      type: "example",
      q: r`Một công ti dùng AI để lọc hồ sơ xin việc. AI được học từ hồ sơ của những người công ti đã tuyển trong nhiều năm, phần lớn là nam. Sau một thời gian, người ta thấy AI chấm hồ sơ của nữ thấp hơn dù năng lực tương đương. Vấn đề nằm ở đâu và nên xử lí thế nào?`,
      steps: [
        r`AI không được ai dặn phải ưu tiên nam. Nó tự rút ra quy luật từ dữ liệu đã học.`,
        r`Dữ liệu học phần lớn là hồ sơ nam, nên AI coi những đặc điểm hay gặp ở hồ sơ nam là dấu hiệu "tốt". Đây là thiên lệch do dữ liệu.`,
        r`Hậu quả: quyết định không công bằng với ứng viên nữ, lặp lại và có thể làm nặng thêm sự mất cân đối cũ.`,
        r`Cách xử lí: bổ sung dữ liệu cân đối hơn, kiểm tra kết quả của AI theo từng nhóm ứng viên, và để con người xem lại trước khi quyết định.`,
        r`Kết luận: lỗi nằm ở dữ liệu học bị lệch. Công ti vẫn phải chịu trách nhiệm về quyết định tuyển dụng, không đổ cho AI được.`,
      ],
    },
    {
      type: "list",
      items: [
        r`AI có mặt trong y tế, giáo dục, giao thông, nông nghiệp, tài chính, sản xuất, nhà thông minh.`,
        r`AI học từ dữ liệu: dữ liệu lệch thì kết quả lệch.`,
        r`Sáu điều cần cảnh giác: thiên lệch, quyền riêng tư, tin giả và deepfake, thay đổi việc làm, phụ thuộc, trách nhiệm khi AI sai.`,
        r`Dùng AI tạo sinh để học: kiểm chứng, ghi nguồn, tự làm phần chính.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một trang trại gắn camera trong vườn. Phần mềm xem ảnh chụp lá cây rồi báo cho chủ vườn khu nào có dấu hiệu sâu bệnh. Đây là ứng dụng AI trong lĩnh vực nào?`,
      options: [r`Tài chính`, r`Giao thông`, r`Nông nghiệp`, r`Giáo dục`],
      answer: 2,
      explain: r`AI nhận biết sâu bệnh qua ảnh để chăm sóc cây trồng là ứng dụng trong nông nghiệp.`,
    },
    {
      kind: "choice",
      q: r`Một ứng dụng chuyển giọng nói thành chữ được học chủ yếu từ giọng nói của người ở một vùng. Khi người vùng khác dùng, ứng dụng nghe sai nhiều hơn hẳn. Hiện tượng này là ví dụ của vấn đề nào?`,
      options: [r`Thiên lệch do dữ liệu học`, r`Deepfake`, r`Lộ thông tin cá nhân`, r`Phụ thuộc vào AI`],
      answer: 0,
      explain: r`AI học từ dữ liệu thiếu giọng của các vùng khác nên làm kém với những giọng đó. Đó là thiên lệch do dữ liệu. Deepfake là nội dung giả do AI tạo ra, không liên quan ở đây.`,
    },
    {
      kind: "tf",
      q: r`Nam nhận được một video qua tin nhắn. Trong video, một ca sĩ nổi tiếng kêu gọi mọi người chuyển tiền vào một tài khoản lạ để "nhận quà". Hình và tiếng trông rất giống thật.`,
      statements: [
        {
          text: r`Hình và tiếng giống thật là đủ để tin video này do chính ca sĩ đó quay.`,
          answer: false,
          explain: r`AI có thể tạo video và giọng nói giả rất giống người thật (deepfake). Giống thật không còn là bằng chứng.`,
        },
        {
          text: r`Nam nên kiểm tra trên kênh chính thức của ca sĩ hoặc báo chí trước khi tin.`,
          answer: true,
          explain: r`Kiểm chứng qua nguồn chính thức là cách làm đúng với mọi nội dung đáng ngờ, nhất là khi có liên quan đến tiền.`,
        },
        {
          text: r`Lời kêu gọi chuyển tiền vào tài khoản lạ là một dấu hiệu của lừa đảo.`,
          answer: true,
          explain: r`Yêu cầu chuyển tiền gấp, tài khoản lạ, hứa quà tặng là những dấu hiệu quen thuộc của lừa đảo qua mạng.`,
        },
        {
          text: r`Nam nên chuyển tiếp video vào nhóm lớp để các bạn cùng xem cho vui, vì mình không phải người làm ra nó.`,
          answer: false,
          explain: r`Chuyển tiếp là góp phần lan truyền tin giả và có thể làm bạn khác bị lừa. Người chia sẻ thông tin sai sự thật cũng có trách nhiệm. Nam nên không chia sẻ và báo cáo nội dung đó.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Cách dùng AI tạo sinh nào sau đây là có trách nhiệm trong học tập?`,
      options: [
        r`Nhờ AI viết bài văn rồi chép nguyên lại để nộp`,
        r`Chép số liệu AI đưa ra vào bài mà không cần xem nguồn, vì AI đã học rất nhiều dữ liệu`,
        r`Gõ họ tên, số căn cước và mật khẩu của mình vào để AI "nhớ giúp"`,
        r`Tự giải bài toán, sau đó nhờ AI giải thích chỗ mình làm sai và đối chiếu lại với sách`,
      ],
      answer: 3,
      explain: r`Tự làm trước, dùng AI để hiểu lỗi sai và kiểm tra lại với sách là cách học có trách nhiệm. Ba phương án kia lần lượt là thiếu trung thực, không kiểm chứng, và làm lộ thông tin cá nhân.`,
    },
    {
      kind: "choice",
      q: r`Bệnh viện dùng một phần mềm AI đọc ảnh X-quang phổi. Phần mềm báo một ảnh "không có dấu hiệu bất thường". Cách làm nào phù hợp?`,
      options: [
        r`Cho người bệnh về ngay, vì AI đọc ảnh không bao giờ sai`,
        r`Bác sĩ vẫn xem lại ảnh và là người đưa ra kết luận`,
        r`Bỏ phần mềm đi, vì AI không giúp được gì trong y tế`,
        r`Để phần mềm tự gửi kết luận cho người bệnh, không cần bác sĩ`,
      ],
      answer: 1,
      steps: [
        r`AI đưa ra kết quả dựa trên dữ liệu đã học nên vẫn có thể sai. Loại phương án nói AI không bao giờ sai.`,
        r`Trong y tế, AI là công cụ hỗ trợ: nó giúp bác sĩ xem nhanh hơn và ít bỏ sót hơn. Bỏ hẳn phần mềm là bỏ mất lợi ích đó.`,
        r`Kết luận bệnh ảnh hưởng đến sức khoẻ con người, nên phải có người chịu trách nhiệm: bác sĩ.`,
        r`Đáp án: bác sĩ vẫn xem lại ảnh và là người đưa ra kết luận.`,
      ],
    },
  ],
};
