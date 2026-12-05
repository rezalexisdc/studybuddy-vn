// Lịch sử 10: Tri thức lịch sử và cuộc sống (vai trò của tri thức lịch sử, học lịch sử suốt đời,
// thu thập và xử lí sử liệu). Khái niệm và các loại sử liệu đã học ở bài 10-hien-thuc-nhan-thuc-lich-su.
export default {
  title: "Tri thức lịch sử và cuộc sống",
  goals: [
    "Giải thích được vai trò và ý nghĩa của tri thức lịch sử đối với mỗi người và xã hội.",
    "Giải thích được vì sao cần học tập, khám phá lịch sử suốt đời.",
    "Nêu được các bước thu thập, xử lí thông tin và sử liệu khi tìm hiểu một vấn đề lịch sử.",
    "Biết vận dụng kiến thức lịch sử để hiểu những vấn đề của cuộc sống hôm nay.",
  ],
  blocks: [
    { type: "heading", text: "Tri thức lịch sử giúp ta điều gì?" },
    {
      type: "text",
      text: "Tri thức lịch sử là những hiểu biết về quá khứ mà con người tích luỹ được qua học tập, nghiên cứu và trải nghiệm. Nó không chỉ nằm trong sách vở mà có mặt trong đời sống hằng ngày: tên đường phố, ngày lễ, phong tục, câu chuyện ông bà kể.",
    },
    {
      type: "list",
      items: [
        "Hiểu về cội nguồn: biết mình là ai, gia đình, quê hương, dân tộc mình từ đâu mà có. Ngày Giỗ Tổ Hùng Vương (mồng 10 tháng 3 âm lịch) là dịp cả nước cùng nhớ về nguồn cội.",
        "Hiểu hiện tại: mọi việc hôm nay đều có gốc rễ từ hôm qua. Muốn hiểu vì sao Việt Nam có 54 dân tộc cùng chung sống hay vì sao đất nước tiến hành Đổi mới, phải nhìn lại lịch sử.",
        "Hình thành ý thức và bản sắc: lịch sử nuôi dưỡng lòng yêu nước, niềm tự hào, sự trân trọng những giá trị cha ông để lại và thái độ tôn trọng các dân tộc khác.",
        "Rút ra bài học kinh nghiệm: thành công và thất bại của người đi trước giúp người đi sau quyết định đúng hơn và định hướng cho tương lai.",
      ],
    },
    {
      type: "key",
      title: "Một câu nên nhớ",
      text: "Năm 1942, trong tác phẩm “Lịch sử nước ta”, Hồ Chí Minh mở đầu bằng hai câu thơ: “Dân ta phải biết sử ta, Cho tường gốc tích nước nhà Việt Nam”. Hai câu thơ nói gọn vai trò của tri thức lịch sử: người dân phải hiểu lịch sử dân tộc thì mới hiểu rõ nguồn gốc của đất nước mình.",
    },
    { type: "heading", text: "Bài học từ quá khứ" },
    {
      type: "text",
      text: "Lịch sử không lặp lại y nguyên, nhưng những bài học của nó vẫn dùng được. Dưới đây là vài ví dụ từ lịch sử Việt Nam.",
    },
    {
      type: "table",
      table: {
        head: ["Sự kiện", "Bài học rút ra"],
        rows: [
          ["Ba lần kháng chiến chống quân Mông - Nguyên thắng lợi (thế kỉ XIII)", "Trên dưới đồng lòng, cả nước góp sức thì thắng được kẻ thù mạnh hơn nhiều"],
          ["Cuộc kháng chiến chống quân Minh của nhà Hồ thất bại (1407)", "Không được lòng dân thì dù thành cao, súng tốt vẫn không giữ được nước"],
          ["Công cuộc Đổi mới (từ tháng 12-1986)", "Dám nhìn thẳng vào sự thật, thay đổi khi cách làm cũ không còn phù hợp"],
        ],
      },
    },
    {
      type: "text",
      text: "Trước lúc mất (năm 1300), Trần Hưng Đạo dặn vua Trần phải “khoan thư sức dân để làm kế sâu rễ bền gốc”. Bài học “lấy dân làm gốc” ấy được đúc kết từ thực tế chống giặc và đến nay vẫn còn nguyên giá trị.",
    },
    { type: "heading", text: "Vì sao phải học lịch sử suốt đời?" },
    {
      type: "list",
      items: [
        "Kho tri thức lịch sử rất rộng. Những gì học ở trường chỉ là một phần nhỏ.",
        "Hiểu biết về quá khứ luôn được bổ sung: có sử liệu mới, phương pháp mới thì nhận thức lịch sử cũng thay đổi.",
        "Cuộc sống luôn đặt ra vấn đề mới. Muốn hiểu và giải quyết chúng, ta phải quay lại tìm nguyên nhân trong lịch sử.",
        "Biết lịch sử, văn hoá giúp mỗi người hội nhập với thế giới mà không đánh mất bản sắc của mình.",
      ],
    },
    {
      type: "text",
      text: "Học lịch sử không chỉ qua sách giáo khoa. Em có thể học khi tham quan bảo tàng, di tích, khi xem phim tư liệu, đọc sách, nghe người lớn tuổi kể chuyện, hay khi tự tìm hiểu lịch sử của chính gia đình và ngôi trường mình.",
    },
    { type: "heading", text: "Thu thập và xử lí sử liệu" },
    {
      type: "text",
      text: "Muốn tìm hiểu một vấn đề lịch sử, không thể chỉ đọc một nguồn rồi tin ngay. Cần làm lần lượt theo các bước sau.",
    },
    {
      type: "table",
      table: {
        head: ["Bước", "Việc cần làm"],
        rows: [
          ["1. Lập thư mục", "Liệt kê những nguồn cần tìm: sách, báo, hiện vật, nhân chứng, trang web đáng tin cậy"],
          ["2. Sưu tầm", "Tìm đọc, ghi chép, chụp ảnh, ghi âm; luôn ghi rõ nguồn gốc của từng thông tin"],
          ["3. Chọn lọc, phân loại", "Giữ lại thông tin liên quan đến vấn đề, xếp thành từng nhóm"],
          ["4. Xác minh, đánh giá", "Kiểm tra nguồn gốc, thời gian, tác giả; đối chiếu các nguồn để xem thông tin nào đáng tin"],
        ],
      },
    },
    {
      type: "key",
      title: "Đừng bỏ bước xác minh",
      text: "Thông tin về lịch sử trên mạng xã hội có rất nhiều nhưng không phải lúc nào cũng đúng. Trước khi tin hoặc chia sẻ, hãy hỏi: ai viết, viết khi nào, dựa vào đâu, các nguồn đáng tin cậy khác có nói giống vậy không.",
    },
    {
      type: "example",
      q: "Lớp em được giao tìm hiểu lịch sử ngôi trường. Một bạn tìm thấy trên mạng xã hội một bài viết không ghi tên tác giả, nói trường thành lập năm 1950. Sổ truyền thống của trường và lời kể của các thầy cô lớn tuổi lại cho biết trường thành lập năm 1962. Lớp em nên làm gì trước tiên? A. Chọn năm 1950 vì bài trên mạng có nhiều lượt thích. B. Chọn năm có vẻ lâu đời hơn để trường thêm tự hào. C. Xác minh nguồn gốc bài viết và đối chiếu với quyết định thành lập trường hoặc hồ sơ lưu trữ. D. Bỏ thông tin về năm thành lập ra khỏi bài.",
      steps: [
        "Tình huống: hai nguồn mâu thuẫn nhau. Đây là lúc cần đến bước xác minh, đánh giá sử liệu.",
        "Bài trên mạng không có tác giả, không rõ dựa vào đâu nên độ tin cậy thấp. Số lượt thích không nói lên thông tin đúng hay sai, loại A.",
        "Chọn thông tin vì thích hay vì tự hào là trái với nguyên tắc khách quan, loại B. Né tránh thì không giải quyết được vấn đề, loại D.",
        "Chọn C: tìm sử liệu gốc (quyết định thành lập, hồ sơ lưu trữ) và đối chiếu các nguồn rồi mới kết luận.",
      ],
    },
    { type: "heading", text: "Đưa lịch sử vào cuộc sống" },
    {
      type: "text",
      text: "Học lịch sử để dùng, không phải để thuộc lòng. Khi đọc một tin thời sự về biển đảo, về quan hệ giữa các nước hay về một lễ hội ở quê, hãy thử tự hỏi: chuyện này bắt đầu từ đâu, trước đây người ta đã xử lí thế nào. Đó là lúc em đang kết nối kiến thức lịch sử với cuộc sống.",
    },
    {
      type: "key",
      title: "Ghi nhớ nhanh",
      text: "Tri thức lịch sử giúp con người hiểu cội nguồn, hiểu hiện tại, hình thành bản sắc và rút ra bài học cho tương lai. Tri thức ấy rất rộng và luôn được bổ sung nên cần học suốt đời, bằng nhiều cách. Khi tìm hiểu lịch sử: lập thư mục, sưu tầm, chọn lọc và phân loại, rồi xác minh và đánh giá sử liệu. Học lịch sử là để vận dụng vào cuộc sống hôm nay.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hai câu thơ “Dân ta phải biết sử ta, Cho tường gốc tích nước nhà Việt Nam” của Hồ Chí Minh nhấn mạnh điều gì?",
      options: [
        "Chỉ những người nghiên cứu mới cần biết lịch sử",
        "Lịch sử thế giới quan trọng hơn lịch sử dân tộc",
        "Người Việt Nam cần hiểu lịch sử dân tộc để biết rõ nguồn cội đất nước",
        "Học lịch sử chủ yếu là để thi cử",
      ],
      answer: 2,
      explain: "“Dân ta phải biết sử ta” là lời kêu gọi mọi người dân hiểu lịch sử nước mình; “cho tường gốc tích” nghĩa là để biết rõ nguồn gốc. Hai câu thơ nói với toàn dân, không riêng nhà nghiên cứu.",
    },
    {
      kind: "choice",
      q: "Lí do nào sau đây giải thích đúng vì sao cần học tập lịch sử suốt đời?",
      options: [
        "Tri thức lịch sử rất rộng và luôn được bổ sung, điều chỉnh",
        "Hiện thực lịch sử thay đổi liên tục theo thời gian",
        "Những gì học ở trường đều không còn chính xác",
        "Chỉ có học lịch sử mới tìm được việc làm",
      ],
      answer: 0,
      explain: "Kho tri thức lịch sử rất lớn, lại luôn có sử liệu và nhận thức mới nên phải học liên tục. Hiện thực lịch sử thì không thay đổi; thứ thay đổi là hiểu biết của con người về nó.",
    },
    {
      kind: "choice",
      q: "Khi tìm hiểu một vấn đề lịch sử, bước làm nào giúp xác định thông tin thu được có đáng tin cậy hay không?",
      options: ["Lập thư mục", "Sưu tầm sử liệu", "Phân loại sử liệu", "Xác minh, đánh giá sử liệu"],
      answer: 3,
      explain: "Xác minh, đánh giá là bước kiểm tra nguồn gốc, tác giả, thời gian và đối chiếu các nguồn để biết thông tin đúng hay sai. Lập thư mục, sưu tầm và phân loại mới chỉ là tìm và sắp xếp tư liệu.",
    },
    {
      kind: "choice",
      q: "Thất bại của nhà Hồ trong cuộc kháng chiến chống quân Minh (1407) để lại bài học nào cho việc giữ nước?",
      options: [
        "Không nên xây thành luỹ kiên cố",
        "Phải dựa vào sức dân, được lòng dân",
        "Chỉ nên đánh giặc trên sông, biển",
        "Phải nhờ quân đội nước ngoài giúp sức",
      ],
      answer: 1,
      explain: "Nhà Hồ có thành luỹ và vũ khí tốt nhưng không được nhân dân ủng hộ nên thất bại nhanh chóng. Bài học là phải dựa vào dân, không phải là từ bỏ thành luỹ hay trông vào bên ngoài.",
    },
    {
      kind: "tf",
      q: "Đọc đoạn tư liệu sau: “Nhóm của Minh muốn tìm hiểu lịch sử ngôi đình làng. Các bạn lập danh sách những nguồn cần tìm, rồi chép lại văn bia, chụp ảnh sắc phong và ghi âm lời kể của các cụ cao tuổi. Trên mạng, nhóm thấy một bài viết không ghi tác giả nói đình dựng từ thời Lý. Văn bia trong đình lại ghi đình dựng vào thế kỉ XVIII. Nhóm xếp tư liệu thành từng loại, so sánh các nguồn với nhau và hỏi thêm cán bộ bảo tàng tỉnh. Cuối cùng, nhóm chọn theo văn bia và ghi rõ nguồn của từng thông tin trong bài thuyết trình.” (Tư liệu do StudyBuddy biên soạn)",
      statements: [
        {
          text: "Nhóm của Minh đã ghi âm lời kể của các cụ cao tuổi trong làng.",
          answer: true,
          explain: "Tư liệu nêu rõ nhóm chép văn bia, chụp ảnh sắc phong và ghi âm lời kể của các cụ cao tuổi.",
        },
        {
          text: "Việc so sánh văn bia với bài viết trên mạng và hỏi thêm cán bộ bảo tàng thuộc bước xác minh, đánh giá sử liệu.",
          answer: true,
          explain: "Đối chiếu các nguồn và hỏi người có chuyên môn là cách kiểm tra độ tin cậy của thông tin, tức là xác minh, đánh giá sử liệu.",
        },
        {
          text: "Nhóm nên tin bài viết trên mạng hơn văn bia vì thông tin trên mạng được đăng gần đây hơn.",
          answer: false,
          explain: "Thông tin đăng sau không có nghĩa là đúng hơn. Bài viết không rõ tác giả, không rõ căn cứ, còn văn bia là sử liệu có từ lâu, gắn liền với ngôi đình nên đáng tin hơn.",
        },
        {
          text: "Cách làm của nhóm cho thấy khi các nguồn mâu thuẫn nhau thì nên chọn thông tin làm cho ngôi đình có vẻ lâu đời hơn.",
          answer: false,
          explain: "Nhóm đã chọn theo nguồn đáng tin cậy hơn (văn bia, thế kỉ XVIII) chứ không chọn mốc lâu đời hơn (thời Lý). Tìm hiểu lịch sử phải khách quan, dựa vào chứng cứ.",
        },
      ],
    },
  ],
};
