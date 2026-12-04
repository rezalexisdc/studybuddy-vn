// Lịch sử 10: Sử học với di sản, du lịch và các ngành nghề hiện đại (bảo tồn và phát huy giá trị di sản,
// phát triển du lịch, công nghiệp văn hoá). Quan hệ với các ngành khoa học nằm ở bài 10-su-hoc-lien-nganh.
export default {
  title: "Sử học với di sản, du lịch và các ngành nghề hiện đại",
  goals: [
    "Phân biệt được di sản văn hoá vật thể, phi vật thể, di sản thiên nhiên và di sản hỗn hợp qua ví dụ của Việt Nam.",
    "Giải thích được vai trò của Sử học đối với việc bảo tồn và phát huy giá trị di sản.",
    "Phân tích được mối quan hệ hai chiều giữa Sử học, di sản và du lịch.",
    "Nêu được vai trò của Sử học đối với các ngành công nghiệp văn hoá.",
  ],
  blocks: [
    { type: "heading", text: "Di sản là gì?" },
    {
      type: "text",
      text: "Di sản là những gì có giá trị do thiên nhiên tạo ra hoặc do các thế hệ trước để lại. Di sản văn hoá là sản phẩm của con người, có giá trị lịch sử, văn hoá, khoa học, được truyền từ đời này sang đời khác.",
    },
    {
      type: "table",
      table: {
        head: ["Loại di sản", "Là gì?", "Ví dụ ở Việt Nam (năm UNESCO ghi danh)"],
        rows: [
          ["Văn hoá vật thể", "Di tích, công trình, cổ vật: thứ nhìn thấy, chạm vào được", "Quần thể di tích Cố đô Huế (1993), Khu di tích Mỹ Sơn (1999), Thành nhà Hồ (2011)"],
          ["Văn hoá phi vật thể", "Lễ hội, âm nhạc, tín ngưỡng, nghề truyền thống: lưu giữ qua trí nhớ và thực hành", "Nhã nhạc cung đình Huế (2003), Không gian văn hoá cồng chiêng Tây Nguyên (2005), Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ (2012)"],
          ["Thiên nhiên", "Cảnh quan, địa chất, hệ sinh thái có giá trị nổi bật", "Vịnh Hạ Long (1994), Vườn quốc gia Phong Nha - Kẻ Bàng (2003)"],
          ["Hỗn hợp", "Vừa có giá trị thiên nhiên vừa có giá trị văn hoá", "Quần thể danh thắng Tràng An (2014)"],
        ],
      },
    },
    { type: "heading", text: "Sử học với việc bảo tồn di sản" },
    {
      type: "text",
      text: "Một ngôi đền cổ chỉ là gạch đá nếu không ai biết nó được xây khi nào, thờ ai, gắn với sự kiện gì. Chính Sử học trả lời những câu hỏi đó. Vì vậy mọi công việc về di sản đều phải bắt đầu từ nghiên cứu lịch sử.",
    },
    {
      type: "list",
      items: [
        "Xác định giá trị: Sử học cho biết nguồn gốc, niên đại, quá trình tồn tại và ý nghĩa của di sản. Đây là căn cứ để xếp hạng di tích và lập hồ sơ đề nghị UNESCO ghi danh.",
        "Làm cơ sở cho việc tu bổ: muốn sửa một di tích xuống cấp, phải biết ban đầu nó có hình dáng, vật liệu, kĩ thuật ra sao. Thiếu hiểu biết lịch sử thì dễ sửa sai, làm mất giá trị gốc.",
        "Đề xuất cách bảo vệ và phát huy: từ kết quả nghiên cứu, các nhà sử học góp ý cách giữ gìn di sản lâu dài và giới thiệu di sản đến cộng đồng.",
      ],
    },
    {
      type: "key",
      title: "Yêu cầu khi bảo tồn",
      text: "Bảo tồn di sản phải dựa trên cơ sở khoa học, giữ được tính nguyên trạng và những yếu tố gốc làm nên giá trị của di sản. Bảo tồn cũng phải gắn với phát triển bền vững: di sản được giữ gìn, đồng thời phục vụ đời sống của cộng đồng hôm nay.",
    },
    {
      type: "text",
      text: "Bảo tồn không có nghĩa là đóng cửa cất đi. Phát huy giá trị là đưa di sản đến với mọi người qua tham quan, giáo dục, lễ hội, sản phẩm văn hoá. Di sản có người biết, người yêu quý thì mới có người chung tay giữ gìn.",
    },
    { type: "heading", text: "Sử học, di sản và du lịch" },
    {
      type: "text",
      text: "Việt Nam có hàng nghìn năm lịch sử và rất nhiều di tích, lễ hội. Đó là nguồn tài nguyên quý để phát triển du lịch. Người ta đến Huế để thăm kinh thành, đến Điện Biên Phủ để thăm chiến trường xưa, đến Đền Hùng để dự Giỗ Tổ.",
    },
    {
      type: "table",
      table: {
        head: ["Chiều tác động", "Nội dung"],
        rows: [
          ["Sử học, di sản đối với du lịch", "Di tích, lễ hội là điểm đến hấp dẫn. Tri thức lịch sử là nội dung để xây dựng tuyến tham quan và bài thuyết minh chính xác, sinh động."],
          ["Du lịch đối với Sử học, di sản", "Quảng bá lịch sử, văn hoá đến đông đảo người dân và bạn bè quốc tế. Tạo nguồn thu để tu bổ di tích và tạo việc làm cho người dân địa phương."],
        ],
      },
    },
    {
      type: "key",
      title: "Mặt trái cần tránh",
      text: "Du lịch quá tải hoặc chạy theo lợi nhuận có thể làm di tích xuống cấp, bị sửa sai, lễ hội bị biến dạng. Phát triển du lịch phải đi cùng với bảo tồn. Làm hỏng di sản là làm mất chính thứ thu hút du khách.",
    },
    { type: "heading", text: "Sử học với các ngành nghề hiện đại" },
    {
      type: "text",
      text: "Công nghiệp văn hoá là những ngành tạo ra sản phẩm, dịch vụ từ sự sáng tạo và vốn văn hoá, như điện ảnh, xuất bản, nghệ thuật biểu diễn, thời trang, trò chơi điện tử, du lịch văn hoá. Lịch sử và di sản là kho chất liệu lớn của các ngành này.",
    },
    {
      type: "list",
      items: [
        "Sử học cung cấp đề tài và cảm hứng: nhân vật, sự kiện, trang phục, kiến trúc của các thời kì đi vào phim, sách, sân khấu, thiết kế.",
        "Sử học giúp sản phẩm chính xác: một bộ phim lịch sử cần cố vấn về bối cảnh, trang phục, lời ăn tiếng nói để không sai với thời đại.",
        "Ngược lại, phim ảnh, sách, trò chơi hay đưa lịch sử đến với công chúng, nhất là giới trẻ, và khơi gợi mong muốn tìm hiểu thêm.",
      ],
    },
    {
      type: "text",
      text: "Vì thế, người học tốt lịch sử có nhiều lựa chọn nghề nghiệp: nghiên cứu, giảng dạy, làm việc ở bảo tàng, khu di tích, cơ quan lưu trữ, hướng dẫn viên du lịch, biên tập sách báo, cố vấn nội dung cho phim và các sản phẩm văn hoá.",
    },
    {
      type: "example",
      q: "Một địa phương có ngôi chùa cổ đang xuống cấp. Có bốn ý kiến về cách xử lí. Ý kiến nào phù hợp với yêu cầu bảo tồn di sản? A. Dỡ bỏ chùa cũ, xây chùa mới thật to bằng bê tông để đón nhiều khách. B. Đóng cửa hẳn, không cho ai vào để chùa khỏi hư hại thêm. C. Nghiên cứu lịch sử, kiến trúc của chùa rồi tu bổ, giữ tối đa các yếu tố gốc và mở cửa đón khách có kiểm soát. D. Sơn sửa lại theo ý thích của nhà tài trợ cho đẹp mắt hơn.",
      steps: [
        "Câu hỏi kiểm tra yêu cầu bảo tồn: dựa trên cơ sở khoa học, giữ nguyên trạng, gắn với phát triển bền vững.",
        "A và D làm mất yếu tố gốc. Khi yếu tố gốc mất đi, ngôi chùa không còn là di tích cổ nữa.",
        "B giữ được hiện vật nhưng không phát huy giá trị, cộng đồng không được hưởng lợi và cũng không có nguồn lực để tu bổ.",
        "Chọn C: nghiên cứu trước khi tu bổ, giữ yếu tố gốc, vừa bảo tồn vừa phát huy giá trị.",
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ nhanh",
      text: "Di sản gồm di sản văn hoá (vật thể, phi vật thể), di sản thiên nhiên và di sản hỗn hợp. Sử học xác định giá trị của di sản và là cơ sở khoa học cho việc bảo tồn, tu bổ. Bảo tồn phải giữ tính nguyên trạng và gắn với phát triển bền vững. Lịch sử, di sản là tài nguyên của du lịch; du lịch quảng bá di sản và tạo nguồn lực để bảo tồn. Sử học còn là nguồn chất liệu và người cố vấn cho các ngành công nghiệp văn hoá.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nhã nhạc cung đình Huế thuộc loại di sản nào?",
      options: [
        "Di sản thiên nhiên",
        "Di sản văn hoá vật thể",
        "Di sản hỗn hợp",
        "Di sản văn hoá phi vật thể",
      ],
      answer: 3,
      explain: "Nhã nhạc là một loại hình âm nhạc, được lưu giữ qua việc trình diễn và truyền dạy nên là di sản văn hoá phi vật thể. Quần thể di tích Cố đô Huế (cung điện, lăng tẩm) mới là di sản vật thể.",
    },
    {
      kind: "choice",
      q: "Trong công tác bảo tồn di sản, Sử học có vai trò nào sau đây?",
      options: [
        "Trực tiếp cấp kinh phí cho việc tu bổ di tích",
        "Cung cấp hiểu biết về nguồn gốc, quá trình tồn tại và giá trị của di sản",
        "Quyết định giá vé tham quan của từng di tích",
        "Thay thế các di tích thật bằng mô hình",
      ],
      answer: 1,
      explain: "Sử học nghiên cứu để biết di sản có từ bao giờ, đã thay đổi ra sao, có giá trị gì. Đó là cơ sở khoa học cho việc xếp hạng và tu bổ. Kinh phí và giá vé là việc của cơ quan quản lí.",
    },
    {
      kind: "choice",
      q: "Yêu cầu nào sau đây phải được bảo đảm khi tu bổ một di tích lịch sử?",
      options: [
        "Làm mới toàn bộ để di tích trông hiện đại",
        "Mở rộng di tích càng lớn càng tốt",
        "Giữ được tính nguyên trạng và các yếu tố gốc",
        "Thay hết vật liệu cũ bằng vật liệu rẻ hơn",
      ],
      answer: 2,
      explain: "Giá trị của di tích nằm ở những yếu tố gốc còn lại từ quá khứ. Làm mới, mở rộng tuỳ tiện hay thay hết vật liệu đều làm mất giá trị ấy.",
    },
    {
      kind: "choice",
      q: "Một tỉnh muốn phát triển du lịch tại khu di tích chiến trường xưa. Cách làm nào thể hiện đúng mối quan hệ giữa Sử học, di sản và du lịch?",
      options: [
        "Nghiên cứu kĩ lịch sử khu di tích để thuyết minh chính xác, dùng một phần nguồn thu để tu bổ",
        "Tự đặt thêm những câu chuyện li kì không có thật để hút khách",
        "San phẳng di tích để xây khu vui chơi hiện đại",
        "Cấm hẳn khách tham quan để di tích không bị ảnh hưởng",
      ],
      answer: 0,
      explain: "Tri thức lịch sử làm nên nội dung của du lịch, còn nguồn thu từ du lịch quay lại nuôi việc bảo tồn. Bịa chuyện là trái nguyên tắc trung thực; phá di tích hay cấm khách đều không kết hợp được bảo tồn với phát huy giá trị.",
    },
    {
      kind: "tf",
      q: "Đọc đoạn tư liệu sau: “Trong các thế kỉ XVII - XVIII, Hội An là thương cảng sầm uất, nơi thuyền buôn nhiều nước ghé đến. Về sau cảng suy tàn, nhưng những dãy nhà gỗ, hội quán và Chùa Cầu vẫn còn khá nguyên vẹn. Các nhà nghiên cứu đã khảo sát, lập hồ sơ về lịch sử và giá trị của khu phố. Năm 1999, Đô thị cổ Hội An được UNESCO ghi vào danh mục Di sản văn hoá thế giới. Từ đó, khách du lịch đến ngày càng đông. Một phần tiền bán vé tham quan được dùng để tu bổ di tích và hỗ trợ người dân sửa nhà cổ. Việc tu sửa phải giữ đúng kiểu dáng và vật liệu truyền thống.” (Tư liệu do StudyBuddy biên soạn)",
      statements: [
        {
          text: "Đô thị cổ Hội An được UNESCO ghi vào danh mục Di sản văn hoá thế giới năm 1999.",
          answer: true,
          explain: "Tư liệu nêu rõ mốc năm 1999.",
        },
        {
          text: "Sau khi thương cảng suy tàn, hầu hết công trình cổ ở Hội An đã bị phá huỷ nên phải xây dựng lại từ đầu.",
          answer: false,
          explain: "Tư liệu cho biết nhà gỗ, hội quán và Chùa Cầu vẫn còn khá nguyên vẹn. Chính sự nguyên vẹn này làm nên giá trị của khu phố cổ.",
        },
        {
          text: "Việc khảo sát, lập hồ sơ về lịch sử khu phố cho thấy nghiên cứu Sử học là cơ sở để khẳng định giá trị của di sản.",
          answer: true,
          explain: "Phải biết rõ khu phố hình thành khi nào, giữ vai trò gì trong lịch sử thì mới chứng minh được giá trị của nó khi đề nghị ghi danh.",
        },
        {
          text: "Trường hợp Hội An cho thấy di sản và du lịch có quan hệ hai chiều: di sản thu hút du khách, còn du lịch tạo nguồn lực để bảo tồn di sản.",
          answer: true,
          explain: "Khách đến vì khu phố cổ; tiền vé tham quan lại được dùng để tu bổ di tích. Hai bên cùng nuôi dưỡng nhau khi được quản lí tốt.",
        },
      ],
    },
  ],
};
