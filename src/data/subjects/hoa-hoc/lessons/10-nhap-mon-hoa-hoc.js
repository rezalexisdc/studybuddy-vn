// Hóa học 10, chương 1: Nhập môn hóa học: đối tượng nghiên cứu, vai trò của hóa học, phương pháp học tập và nghiên cứu.
const r = String.raw;

export default {
  title: "Nhập môn hóa học",
  goals: [
    r`Nêu được đối tượng nghiên cứu của hóa học và phân biệt được biến đổi vật lí với biến đổi hóa học.`,
    r`Nêu được vai trò của hóa học trong đời sống, sản xuất và bảo vệ môi trường.`,
    r`Trình bày được các bước của phương pháp nghiên cứu hóa học và cách học tốt môn Hóa.`,
  ],
  blocks: [
    { type: "heading", text: "Hóa học nghiên cứu cái gì?" },
    {
      type: "text",
      text: r`Mọi vật quanh ta đều được tạo nên từ chất: nước, muối ăn, không khí, nhựa, kim loại... Hóa học là ngành khoa học thuộc lĩnh vực khoa học tự nhiên, nghiên cứu về thành phần, cấu trúc, tính chất và sự biến đổi của chất, cùng với ứng dụng của chúng.`,
    },
    {
      type: "key",
      title: "Đối tượng nghiên cứu của hóa học",
      text: r`Hóa học nghiên cứu chất và sự biến đổi của chất. Chất được tạo nên từ nguyên tố hóa học, ở dạng đơn chất hoặc hợp chất. Sự biến đổi chất này thành chất khác gọi là phản ứng hóa học.`,
    },
    { type: "heading", text: "Biến đổi vật lí và biến đổi hóa học" },
    {
      type: "text",
      text: r`Một chất có thể thay đổi trạng thái, hình dạng, kích thước mà vẫn là chất đó: đó là biến đổi vật lí. Khi có chất mới sinh ra, ta có biến đổi hóa học (phản ứng hóa học). Dấu hiệu thường gặp của phản ứng hóa học: đổi màu, có khí thoát ra, có kết tủa, tỏa nhiệt hoặc phát sáng.`,
    },
    {
      type: "table",
      table: {
        head: ["Hiện tượng", "Có chất mới không?", "Loại biến đổi"],
        rows: [
          ["Nước đá tan thành nước lỏng", "Không, vẫn là nước", "Vật lí"],
          ["Hòa tan đường vào nước", "Không, cô cạn lại được đường", "Vật lí"],
          ["Đốt cháy cồn", r`Có: $\mathrm{CO_2}$ và $\mathrm{H_2O}$`, "Hóa học"],
          ["Đinh sắt để lâu ngoài không khí ẩm bị gỉ", "Có: gỉ sắt", "Hóa học"],
          ["Sữa để lâu bị chua", "Có: lactic acid", "Hóa học"],
        ],
      },
    },
    { type: "heading", text: "Các lĩnh vực của hóa học" },
    {
      type: "list",
      items: [
        r`Hóa học vô cơ: nghiên cứu các nguyên tố và hợp chất vô cơ (kim loại, phi kim, acid, base, muối...).`,
        r`Hóa học hữu cơ: nghiên cứu các hợp chất của carbon (trừ một số chất như $\mathrm{CO}$, $\mathrm{CO_2}$, muối carbonate...).`,
        r`Hóa học phân tích: xác định thành phần và hàm lượng các chất trong mẫu.`,
        r`Hóa lí: nghiên cứu các quy luật về năng lượng, tốc độ và cân bằng của phản ứng.`,
      ],
    },
    { type: "heading", text: "Vai trò của hóa học" },
    {
      type: "list",
      items: [
        r`Đời sống: sản xuất thuốc chữa bệnh, chất tẩy rửa, mĩ phẩm, bảo quản thực phẩm, xử lí nước sạch.`,
        r`Sản xuất: phân bón và thuốc bảo vệ thực vật cho nông nghiệp; kim loại, vật liệu xây dựng, nhựa, cao su, nhiên liệu cho công nghiệp.`,
        r`Môi trường và năng lượng: xử lí chất thải, khí thải; chế tạo pin, nhiên liệu sạch, vật liệu mới.`,
      ],
    },
    {
      type: "text",
      text: r`Hóa chất cũng có thể gây hại nếu dùng sai: ngộ độc, cháy nổ, ô nhiễm. Vì vậy cần hiểu tính chất của chất để sử dụng an toàn.`,
    },
    { type: "heading", text: "Phương pháp nghiên cứu và học tập môn Hóa" },
    {
      type: "key",
      title: "Các bước của phương pháp nghiên cứu hóa học",
      text: r`(1) Nêu giả thuyết khoa học; (2) thực hiện nghiên cứu: lí thuyết, thực nghiệm, mô hình hóa, ứng dụng tin học; (3) báo cáo kết quả: thảo luận, kết luận vấn đề.`,
    },
    {
      type: "list",
      items: [
        r`Học lí thuyết đi đôi với thí nghiệm: quan sát hiện tượng, ghi chép, giải thích bằng kiến thức đã học.`,
        r`Học theo quy luật: hiểu cấu tạo của chất thì suy ra được tính chất, thay vì học thuộc từng phản ứng.`,
        r`Liên hệ thực tế: giải thích các hiện tượng quanh mình bằng hóa học.`,
        r`Tuân thủ nội quy phòng thí nghiệm: đeo kính, găng tay, không nếm hay ngửi trực tiếp hóa chất.`,
      ],
    },
    {
      type: "example",
      q: r`Trong các hiện tượng sau, hiện tượng nào là biến đổi hóa học? (a) Cô cạn nước biển thu được muối ăn. (b) Nấu cơm bị khê, cơm cháy thành than màu đen. (c) Thanh sắt được dát mỏng thành tấm tôn. (d) Vôi sống cho vào nước, nước nóng lên và tạo thành vôi tôi.`,
      steps: [
        r`Câu hỏi cần đặt ra cho từng hiện tượng: có chất mới sinh ra không?`,
        r`(a) Nước bay hơi, muối ăn có sẵn trong nước biển tách ra: không có chất mới, là biến đổi vật lí.`,
        r`(b) Tinh bột trong cơm bị phân hủy thành than (carbon): có chất mới, là biến đổi hóa học.`,
        r`(c) Sắt chỉ thay đổi hình dạng: biến đổi vật lí.`,
        r`(d) $\mathrm{CaO + H_2O \to Ca(OH)_2}$, có tỏa nhiệt và tạo chất mới: biến đổi hóa học.`,
        r`Vậy (b) và (d) là biến đổi hóa học.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đối tượng nghiên cứu của hóa học là`,
      options: [
        r`chất và sự biến đổi của chất.`,
        r`sự chuyển động của các vật thể.`,
        r`cấu tạo và hoạt động của cơ thể sống.`,
        r`các hiện tượng thời tiết và khí hậu.`,
      ],
      answer: 0,
      explain: r`Hóa học nghiên cứu thành phần, cấu trúc, tính chất, sự biến đổi của chất và ứng dụng của chúng. Chuyển động của vật thể thuộc vật lí, cơ thể sống thuộc sinh học, thời tiết thuộc địa lí và khí tượng.`,
    },
    {
      kind: "choice",
      q: r`Hiện tượng nào sau đây là biến đổi hóa học?`,
      options: [
        r`Cồn để trong lọ không đậy nắp bị bay hơi.`,
        r`Làm lạnh nước thành nước đá.`,
        r`Bánh mì nướng quá lâu bị cháy đen.`,
        r`Nghiền đá vôi thành bột.`,
      ],
      answer: 2,
      explain: r`Bánh mì cháy đen là do các chất hữu cơ trong bánh bị phân hủy thành than: có chất mới sinh ra. Cồn bay hơi, nước đông đặc và nghiền đá vôi chỉ thay đổi trạng thái hoặc kích thước, không tạo chất mới.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về hóa học và phương pháp học tập môn Hóa.`,
      statements: [
        {
          text: r`Hóa học hữu cơ nghiên cứu các hợp chất của carbon (trừ một số hợp chất đơn giản như $\mathrm{CO}$, $\mathrm{CO_2}$, muối carbonate).`,
          answer: true,
          explain: r`Đây đúng là phạm vi của hóa học hữu cơ. Các hợp chất đơn giản của carbon như $\mathrm{CO}$, $\mathrm{CO_2}$, $\mathrm{CaCO_3}$ được xếp vào hóa học vô cơ.`,
        },
        {
          text: r`Khi làm thí nghiệm, có thể ngửi trực tiếp miệng ống nghiệm để nhận biết khí thoát ra.`,
          answer: false,
          explain: r`Không được ngửi trực tiếp vì nhiều khí độc (như $\mathrm{Cl_2}$, $\mathrm{SO_2}$, $\mathrm{NH_3}$). Nếu cần, chỉ phẩy nhẹ tay trên miệng ống để một lượng rất nhỏ khí bay tới mũi.`,
        },
        {
          text: r`Bước đầu tiên của phương pháp nghiên cứu hóa học là nêu giả thuyết khoa học.`,
          answer: true,
          explain: r`Các bước: nêu giả thuyết khoa học, thực hiện nghiên cứu (lí thuyết, thực nghiệm...), rồi báo cáo kết quả và kết luận.`,
        },
        {
          text: r`Hòa tan muối ăn vào nước là biến đổi hóa học vì muối "biến mất" trong nước.`,
          answer: false,
          explain: r`Muối chỉ phân tán vào nước, không tạo chất mới. Đun cạn nước lại thu được muối ăn. Đây là biến đổi vật lí.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho các hiện tượng: (1) sắt bị gỉ; (2) băng tan; (3) đốt than; (4) thủy tinh nóng chảy được thổi thành bình; (5) thức ăn bị ôi thiu; (6) pháo hoa nổ và phát sáng. Có bao nhiêu hiện tượng là biến đổi hóa học?`,
      answer: "4",
      steps: [
        r`(1) Sắt tác dụng với oxygen và hơi nước tạo gỉ sắt: có chất mới.`,
        r`(2) Băng tan chỉ đổi trạng thái; (4) thủy tinh chỉ đổi hình dạng: biến đổi vật lí.`,
        r`(3) Than cháy tạo $\mathrm{CO_2}$; (5) thức ăn ôi thiu do vi khuẩn phân hủy chất; (6) thuốc pháo cháy, tạo chất mới và phát sáng.`,
        r`Biến đổi hóa học: (1), (3), (5), (6). Có $4$ hiện tượng.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ứng dụng nào sau đây KHÔNG phải là vai trò của hóa học?`,
      options: [
        r`Sản xuất phân bón giúp tăng năng suất cây trồng.`,
        r`Tổng hợp thuốc chữa bệnh.`,
        r`Xử lí nước thải trước khi thải ra môi trường.`,
        r`Đo khoảng cách từ Trái Đất đến Mặt Trăng.`,
      ],
      answer: 3,
      explain: r`Phân bón, thuốc chữa bệnh và xử lí nước thải đều dựa vào các phản ứng hóa học. Đo khoảng cách giữa các thiên thể là việc của vật lí và thiên văn học.`,
    },
  ],
};
