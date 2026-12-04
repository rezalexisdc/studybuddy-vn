// Địa lí 10, chương 6: Đất và các nhân tố hình thành đất. Số liệu trong các bài tính là số liệu giả định.
export default {
  title: "Đất và các nhân tố hình thành đất",
  goals: [
    "Nêu được khái niệm đất, độ phì của đất và các thành phần chính của đất.",
    "Trình bày được vai trò của từng nhân tố hình thành đất: đá mẹ, khí hậu, sinh vật, địa hình, thời gian và con người.",
    "Giải thích được vì sao đất nhiệt đới ẩm thường có màu đỏ vàng và vì sao cần chống xói mòn đất.",
  ],
  blocks: [
    { type: "heading", text: "Đất là gì?" },
    {
      type: "text",
      text: "Đất là lớp vật chất tơi xốp ở bề mặt lục địa, đặc trưng bởi độ phì. Độ phì là khả năng cung cấp nước, chất dinh dưỡng, không khí và nhiệt cho cây sinh trưởng. Lớp đất trên bề mặt lục địa gọi là thổ nhưỡng quyển.",
    },
    {
      type: "list",
      items: [
        "Đất gồm bốn thành phần: chất khoáng (nhiều nhất, từ đá vỡ vụn ra), chất hữu cơ (ít nhưng rất quan trọng, tạo ra mùn), nước và không khí trong các khe hở.",
        "Đất tốt là đất có đủ mùn, tơi xốp, giữ được nước và thoáng khí.",
      ],
    },
    { type: "heading", text: "Sáu nhân tố hình thành đất" },
    {
      type: "table",
      table: {
        head: ["Nhân tố", "Vai trò"],
        rows: [
          ["Đá mẹ", "Cung cấp chất khoáng; quyết định thành phần khoáng, màu sắc và độ nặng nhẹ của đất. Đất trên đá ba-dan thường có màu đỏ nâu, nhiều chất dinh dưỡng."],
          ["Khí hậu", "Nhiệt và ẩm làm đá bị phá huỷ thành vụn; nước mưa hoà tan, rửa trôi hoặc tích tụ các chất trong đất."],
          ["Sinh vật", "Đóng vai trò chủ đạo: cây cung cấp xác hữu cơ, vi sinh vật phân giải xác thành mùn, động vật (giun, kiến) làm đất tơi xốp."],
          ["Địa hình", "Núi cao: nhiệt và ẩm đổi theo độ cao nên đất đổi theo vành đai. Sườn dốc: đất mỏng, dễ xói mòn. Nơi bằng phẳng: đất được bồi tụ, dày hơn."],
          ["Thời gian", "Đất hình thành rất chậm. Thời gian càng dài, đất càng phát triển đầy đủ các tầng."],
          ["Con người", "Bón phân, cày xới, làm ruộng bậc thang, trồng rừng làm đất tốt lên; phá rừng, canh tác sai cách làm đất xói mòn, bạc màu."],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: "Đá mẹ cho chất khoáng. Sinh vật cho chất hữu cơ và đóng vai trò chủ đạo. Khí hậu quyết định tốc độ phá huỷ đá và rửa trôi. Địa hình và thời gian ảnh hưởng gián tiếp. Con người có thể làm đất tốt lên hoặc xấu đi.",
    },
    {
      type: "example",
      q: "Vì sao ở vùng nhiệt đới ẩm như nước ta, đất phổ biến là đất fe-ra-lit có màu đỏ vàng?",
      steps: [
        "Khí hậu nóng và mưa nhiều nên đá bị phong hoá rất mạnh, tạo lớp đất dày.",
        "Nước mưa nhiều rửa trôi các chất dễ tan (can-xi, ka-li, ma-giê), làm đất chua.",
        "Các ô-xít sắt và ô-xít nhôm khó tan nên ở lại và tích tụ trong đất.",
        "Ô-xít sắt có màu đỏ, vàng, nên đất có màu đỏ vàng. Đây là ví dụ rõ về vai trò của khí hậu.",
      ],
    },
    {
      type: "example",
      q: "Ở một sườn đồi trọc, tầng đất mặt dày 30 cm. Do mất rừng, mỗi năm mưa cuốn trôi trung bình 1,5 cm đất. Sau bao nhiêu năm thì tầng đất mặt bị cuốn trôi hết?",
      steps: [
        "Thời gian = bề dày tầng đất : lượng đất mất mỗi năm.",
        "30 : 1,5 = 20 năm.",
        "Đáp số: 20 năm. Trong khi đó, để hình thành lại vài cm đất có thể cần hàng trăm năm, nên phải giữ rừng và chống xói mòn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nhân tố đóng vai trò chủ đạo trong sự hình thành đất là",
      options: ["sinh vật.", "đá mẹ.", "địa hình.", "thời gian."],
      answer: 0,
      explain: "Sinh vật cung cấp chất hữu cơ, vi sinh vật phân giải tạo mùn. Không có sinh vật thì chỉ có lớp đá vụn, chưa thành đất thật sự.",
    },
    {
      kind: "choice",
      q: "Nhân tố nào quyết định thành phần khoáng vật của đất?",
      options: ["Khí hậu.", "Đá mẹ.", "Con người.", "Thời gian."],
      answer: 1,
      explain: "Chất khoáng trong đất là các sản phẩm vỡ vụn từ đá mẹ, nên đá mẹ quyết định thành phần khoáng của đất.",
    },
    {
      kind: "short",
      q: "Tầng đất mặt ở một sườn dốc dày 24 cm. Mỗi năm mưa cuốn trôi trung bình 0,8 cm. Sau bao nhiêu năm tầng đất mặt bị cuốn trôi hết?",
      answer: "30",
      steps: ["Thời gian = 24 : 0,8.", "= 30 năm.", "Đáp số: 30."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về đất và các nhân tố hình thành đất.",
      statements: [
        {
          text: "Độ phì là đặc trưng quan trọng nhất phân biệt đất với lớp đá vụn.",
          answer: true,
          explain: "Đất khác đá vụn ở chỗ có độ phì, tức nuôi được cây nhờ có nước, dinh dưỡng, không khí.",
        },
        {
          text: "Ở sườn núi dốc, tầng đất thường dày hơn ở vùng đồng bằng.",
          answer: false,
          explain: "Sườn dốc bị nước cuốn trôi nhiều nên đất mỏng; đồng bằng được bồi tụ nên đất dày hơn.",
        },
        {
          text: "Làm ruộng bậc thang trên sườn đồi là một cách con người hạn chế xói mòn đất.",
          answer: true,
          explain: "Ruộng bậc thang làm giảm độ dốc, nước chảy chậm lại nên ít cuốn trôi đất.",
        },
        {
          text: "Đất fe-ra-lit đỏ vàng có màu như vậy chủ yếu do tích tụ nhiều mùn.",
          answer: false,
          explain: "Màu đỏ vàng do tích tụ ô-xít sắt và ô-xít nhôm. Đất nhiều mùn thường có màu sẫm, đen.",
        },
      ],
    },
  ],
};
