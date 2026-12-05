// Công nghệ 10 (Công nghiệp), chương 1: Khoa học, kĩ thuật, công nghệ và đời sống.
const r = String.raw;

export default {
  title: "Khoa học, kĩ thuật, công nghệ và đời sống",
  goals: [
    r`Phân biệt được khoa học, kĩ thuật và công nghệ qua khái niệm và ví dụ.`,
    r`Giải thích được mối quan hệ giữa khoa học, kĩ thuật và công nghệ.`,
    r`Nêu được tác động tích cực và tiêu cực của công nghệ đến đời sống, xã hội và môi trường.`,
  ],
  blocks: [
    { type: "heading", text: "Ba khái niệm hay bị nhầm" },
    {
      type: "text",
      text: r`Trong đời sống, ba từ khoa học, kĩ thuật và công nghệ thường được nói liền nhau. Thật ra mỗi từ chỉ một loại hoạt động khác nhau. Cách dễ nhớ nhất là xem mỗi hoạt động trả lời câu hỏi gì.`,
    },
    {
      type: "table",
      table: {
        head: ["Khái niệm", "Là gì", "Trả lời câu hỏi", "Ví dụ"],
        rows: [
          [
            "Khoa học",
            "Hệ thống tri thức về các quy luật của tự nhiên, xã hội và tư duy",
            "Vì sao? Là gì?",
            "Định luật Joule – Lenz: dòng điện chạy qua dây dẫn làm dây dẫn nóng lên",
          ],
          [
            "Kĩ thuật",
            "Việc vận dụng các nguyên lí khoa học để thiết kế, chế tạo, vận hành, bảo dưỡng máy móc, thiết bị, công trình",
            "Làm thế nào để có một thiết bị chạy được?",
            "Thiết kế mâm nhiệt và bộ phận tự ngắt cho nồi cơm điện",
          ],
          [
            "Công nghệ",
            "Giải pháp, quy trình, bí quyết kĩ thuật, có hoặc không kèm công cụ, phương tiện, dùng để biến đổi nguồn lực thành sản phẩm",
            "Làm ra sản phẩm bằng cách nào, theo quy trình nào?",
            "Quy trình dập vỏ, lắp ráp, kiểm tra để sản xuất hàng loạt nồi cơm điện",
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Khoa học khám phá và giải thích thế giới. Kĩ thuật dùng hiểu biết khoa học để giải quyết một vấn đề thực tế. Công nghệ là cách biến nguồn lực (nguyên liệu, năng lượng, thông tin, sức lao động) thành sản phẩm.`,
    },

    { type: "heading", text: "Ba lĩnh vực gắn bó với nhau" },
    {
      type: "list",
      items: [
        r`Khoa học là nền tảng của kĩ thuật và công nghệ. Phải hiểu hiện tượng cảm ứng điện từ thì mới làm ra được máy phát điện, máy biến áp.`,
        r`Kĩ thuật và công nghệ lại tạo ra công cụ mới cho khoa học. Kính hiển vi, kính thiên văn, máy tính giúp các nhà khoa học quan sát và tính toán những điều trước đây không làm được.`,
        r`Kĩ thuật và công nghệ thúc đẩy nhau. Một công nghệ mới cần máy móc mới; một máy móc mới lại mở đường cho công nghệ mới. Ví dụ máy tính ra đời thì có công nghệ thiết kế bằng máy tính, và công nghệ này lại giúp thiết kế máy tính mạnh hơn.`,
      ],
    },

    { type: "heading", text: "Công nghệ và đời sống" },
    {
      type: "text",
      text: r`Công nghệ làm ra hầu hết đồ vật quanh ta: quần áo, điện thoại, nhà cửa, thuốc chữa bệnh. Nhưng công nghệ nào cũng có hai mặt. Người dùng và người làm công nghệ cần biết cả hai để dùng đúng cách.`,
    },
    {
      type: "table",
      table: {
        head: ["Đối tượng", "Tác động tích cực", "Tác động tiêu cực"],
        rows: [
          ["Con người", "Đời sống tiện nghi, sức khoẻ tốt hơn, học tập và liên lạc dễ dàng", "Lạm dụng thiết bị điện tử, ít vận động, tai nạn khi dùng sai cách"],
          ["Xã hội", "Năng suất lao động tăng, nhiều ngành nghề mới ra đời", "Một số việc làm cũ bị máy móc thay thế, người lao động phải học lại"],
          ["Môi trường", "Công nghệ xử lí rác, nước thải; năng lượng sạch", "Khí thải, rác thải điện tử, cạn kiệt tài nguyên nếu khai thác quá mức"],
        ],
      },
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Hãy chỉ ra phần khoa học, phần kĩ thuật và phần công nghệ gắn với chiếc bóng đèn LED dùng trong lớp học.`,
      steps: [
        r`Phần khoa học: hiểu biết vì sao một số chất bán dẫn phát ra ánh sáng khi có dòng điện chạy qua. Đây là kiến thức giải thích hiện tượng.`,
        r`Phần kĩ thuật: thiết kế chiếc đèn cụ thể, gồm chip LED, mạch nguồn, tấm tản nhiệt, vỏ đèn, sao cho đèn sáng đủ và không quá nóng.`,
        r`Phần công nghệ: quy trình sản xuất chip LED, gắn chip lên mạch, lắp vỏ và kiểm tra để làm ra hàng triệu chiếc đèn giống nhau.`,
        r`Kết luận: khoa học giải thích vì sao LED phát sáng, kĩ thuật biến hiểu biết đó thành một chiếc đèn dùng được, công nghệ làm ra chiếc đèn đó hàng loạt.`,
      ],
    },
    {
      type: "example",
      q: r`Một bạn nói: "Điện thoại thông minh chỉ có lợi, không có hại." Hãy nhận xét ý kiến này.`,
      steps: [
        r`Mặt tích cực: liên lạc nhanh, tra cứu kiến thức, học trực tuyến, thanh toán, chụp ảnh.`,
        r`Mặt tiêu cực với người dùng: dùng quá nhiều gây mỏi mắt, mất ngủ, ít vận động, sao nhãng việc học.`,
        r`Mặt tiêu cực với môi trường: điện thoại cũ vứt bừa bãi thành rác thải điện tử chứa kim loại nặng.`,
        r`Kết luận: ý kiến chưa đúng. Điện thoại có lợi hay hại tuỳ cách dùng; cần dùng điều độ và thu gom, tái chế điện thoại cũ đúng nơi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hoạt động nào sau đây là hoạt động khoa học?`,
      options: [
        r`Lắp ráp động cơ điện theo bản vẽ.`,
        r`Nghiên cứu để giải thích vì sao kim loại dẫn điện tốt.`,
        r`Vận hành dây chuyền đóng chai nước.`,
        r`Sửa chữa máy bơm nước bị hỏng.`,
      ],
      answer: 1,
      explain: r`Khoa học tìm hiểu và giải thích quy luật của tự nhiên. Giải thích vì sao kim loại dẫn điện là trả lời câu hỏi "vì sao". Lắp ráp, vận hành, sửa chữa máy là các hoạt động kĩ thuật hoặc thuộc một quy trình công nghệ.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng nhất về công nghệ?`,
      options: [
        r`Công nghệ là hệ thống tri thức về các quy luật của tự nhiên.`,
        r`Công nghệ chỉ gồm các máy móc hiện đại.`,
        r`Công nghệ là giải pháp, quy trình, bí quyết kĩ thuật để biến đổi nguồn lực thành sản phẩm.`,
        r`Công nghệ là việc học thuộc các định luật vật lí.`,
      ],
      answer: 2,
      explain: r`Công nghệ là cách làm ra sản phẩm, có thể kèm hoặc không kèm máy móc. Một quy trình ủ men làm tương không cần máy hiện đại vẫn là một công nghệ. Hệ thống tri thức về quy luật tự nhiên là khoa học.`,
    },
    {
      kind: "choice",
      q: r`Ví dụ nào cho thấy kĩ thuật và công nghệ giúp khoa học phát triển?`,
      options: [
        r`Nhờ có kính hiển vi, con người phát hiện ra vi khuẩn và tế bào.`,
        r`Hiểu hiện tượng cảm ứng điện từ, con người làm ra máy phát điện.`,
        r`Biết dòng điện gây ra tác dụng nhiệt, người ta làm ra bàn là.`,
        r`Biết ánh sáng truyền thẳng, người ta làm ra hộp đèn chiếu.`,
      ],
      answer: 0,
      explain: r`Kính hiển vi là sản phẩm kĩ thuật, công nghệ, nhờ nó khoa học mới quan sát được vi khuẩn, tế bào. Ba phương án còn lại đi theo chiều ngược lại: khoa học làm nền tảng để tạo ra thiết bị kĩ thuật.`,
    },
    {
      kind: "tf",
      q: r`Một nhà máy chuyển từ hàn thủ công sang dùng robot hàn trên dây chuyền sản xuất khung xe máy.`,
      statements: [
        {
          text: r`Robot hàn là một sản phẩm của kĩ thuật và công nghệ.`,
          answer: true,
          explain: r`Robot hàn được thiết kế, chế tạo dựa trên nhiều nguyên lí khoa học, và nó là một phần của quy trình công nghệ sản xuất khung xe.`,
        },
        {
          text: r`Năng suất và độ đồng đều của mối hàn thường tăng lên.`,
          answer: true,
          explain: r`Robot làm việc liên tục, lặp lại chính xác cùng một đường hàn nên năng suất cao và chất lượng đều.`,
        },
        {
          text: r`Việc thay đổi này không có bất kì tác động tiêu cực nào.`,
          answer: false,
          explain: r`Một số thợ hàn có thể mất việc hoặc phải học thêm để vận hành, bảo dưỡng robot. Công nghệ nào cũng có hai mặt.`,
        },
        {
          text: r`Sau khi có robot, nhà máy không còn cần người hiểu biết kĩ thuật nữa.`,
          answer: false,
          explain: r`Robot cần người lập trình, vận hành, kiểm tra và bảo dưỡng. Nhu cầu người lao động có trình độ kĩ thuật cao còn tăng lên.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào giúp giảm tác động tiêu cực của công nghệ đến môi trường?`,
      options: [
        r`Đốt pin và điện thoại cũ cùng rác sinh hoạt.`,
        r`Thay điện thoại mới mỗi khi có mẫu mới ra.`,
        r`Bật điều hoà ở nhiệt độ thấp nhất cả ngày.`,
        r`Mang pin, thiết bị điện tử hỏng đến điểm thu gom để tái chế.`,
      ],
      answer: 3,
      explain: r`Pin và thiết bị điện tử chứa kim loại nặng, cần được thu gom, tái chế đúng cách. Đốt chúng gây ô nhiễm không khí; thay máy liên tục làm tăng rác thải điện tử; bật điều hoà quá lạnh tốn nhiều điện.`,
    },
  ],
};
