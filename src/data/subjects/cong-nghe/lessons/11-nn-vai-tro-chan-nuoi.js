// Công nghệ 11 (Nông nghiệp), chương 1: Vai trò và triển vọng của chăn nuôi.
const r = String.raw;

export default {
  title: "Vai trò và triển vọng của chăn nuôi",
  goals: [
    r`Nêu được vai trò của chăn nuôi đối với đời sống con người và nền kinh tế.`,
    r`Nêu được triển vọng của chăn nuôi trong bối cảnh cách mạng công nghiệp 4.0.`,
    r`Nêu được một số yêu cầu cơ bản với người lao động trong ngành chăn nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "Chăn nuôi là gì?" },
    {
      type: "text",
      text: r`Chăn nuôi là ngành nuôi các loài động vật đã được con người thuần hoá, gọi là vật nuôi, để lấy sản phẩm hoặc sức lao động. Lợn, gà, vịt, trâu, bò, dê là những vật nuôi quen thuộc ở Việt Nam. Chăn nuôi cùng với trồng trọt là hai ngành chính của nông nghiệp.`,
    },

    { type: "heading", text: "1. Vai trò của chăn nuôi" },
    {
      type: "table",
      table: {
        head: ["Vai trò", "Ví dụ"],
        rows: [
          ["Cung cấp thực phẩm", "Thịt, trứng, sữa: nguồn protein, chất béo, khoáng và vitamin chính trong bữa ăn"],
          ["Cung cấp nguyên liệu", "Da, lông, sừng cho công nghiệp nhẹ; sữa, thịt cho công nghiệp chế biến thực phẩm"],
          ["Cung cấp sức kéo", "Trâu, bò kéo cày, kéo xe ở vùng núi và vùng chưa có máy móc"],
          ["Cung cấp phân bón", "Phân chuồng ủ hoai bón cho cây trồng, cải tạo đất"],
          ["Xuất khẩu, thu nhập", "Thịt lợn, thịt gà, trứng, mật ong... đem lại ngoại tệ và việc làm cho nông dân"],
          ["Phục vụ đời sống khác", "Chó giữ nhà, ngựa đua, vật nuôi làm cảnh; nguyên liệu cho ngành dược, nghiên cứu y học"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chăn nuôi và trồng trọt hỗ trợ nhau. Trồng trọt cho chăn nuôi thức ăn (ngô, cám, rơm, cỏ). Chăn nuôi trả lại cho trồng trọt phân bón và sức kéo. Mô hình kết hợp như VAC (vườn, ao, chuồng) tận dụng chất thải của khâu này làm đầu vào cho khâu khác.`,
    },
    {
      type: "key",
      title: "Nhớ nhanh vai trò của chăn nuôi",
      text: r`Chăn nuôi cung cấp thực phẩm, nguyên liệu, sức kéo, phân bón; tạo việc làm, thu nhập và hàng xuất khẩu. Trong đó vai trò quan trọng nhất là cung cấp thực phẩm giàu protein cho con người.`,
    },

    { type: "heading", text: "2. Triển vọng của chăn nuôi" },
    {
      type: "text",
      text: r`Dân số tăng và đời sống khá lên làm nhu cầu thịt, trứng, sữa sạch ngày càng lớn. Chăn nuôi đang chuyển từ nhỏ lẻ trong nông hộ sang trang trại tập trung, quy mô lớn, áp dụng khoa học công nghệ.`,
    },
    {
      type: "list",
      items: [
        r`Chăn nuôi thông minh: dùng cảm biến, internet kết nối vạn vật (IoT), phần mềm để theo dõi nhiệt độ, độ ẩm chuồng, lượng ăn, sức khoẻ của từng con và tự động điều chỉnh.`,
        r`Tự động hoá: hệ thống cho ăn, cho uống, làm mát, thu trứng, vắt sữa tự động; giảm công lao động, tăng năng suất.`,
        r`Công nghệ sinh học: tạo giống năng suất cao, vaccine thế hệ mới, chẩn đoán bệnh nhanh.`,
        r`Chăn nuôi an toàn sinh học, theo VietGAP, chăn nuôi hữu cơ: sản phẩm sạch, truy xuất được nguồn gốc, dễ xuất khẩu.`,
        r`Liên kết theo chuỗi từ con giống, thức ăn, chăn nuôi đến giết mổ, chế biến, phân phối.`,
        r`Xử lí chất thải thành năng lượng (biogas) và phân bón, hướng tới chăn nuôi tuần hoàn, ít phát thải.`,
      ],
    },
    {
      type: "key",
      title: "Cách mạng công nghiệp 4.0 trong chăn nuôi",
      text: r`Là đưa công nghệ số (cảm biến, IoT, dữ liệu lớn, trí tuệ nhân tạo) và tự động hoá vào chuồng trại. Người nuôi xem và điều khiển chuồng qua điện thoại, máy tính; mỗi con vật có thể được gắn chip hoặc thẻ tai điện tử để theo dõi riêng.`,
    },

    { type: "heading", text: "3. Người lao động trong ngành chăn nuôi" },
    {
      type: "list",
      items: [
        r`Có sức khoẻ, chăm chỉ, chịu khó, yêu quý vật nuôi.`,
        r`Có kiến thức, kĩ năng về giống, thức ăn, chuồng trại, phòng trị bệnh; biết dùng máy móc, thiết bị hiện đại.`,
        r`Có trách nhiệm với an toàn thực phẩm, an toàn sinh học và bảo vệ môi trường.`,
        r`Một số nghề: kĩ sư chăn nuôi, bác sĩ thú y, kĩ thuật viên thụ tinh nhân tạo, công nhân trang trại, nhà nghiên cứu giống vật nuôi.`,
      ],
    },

    {
      type: "example",
      q: r`Một trang trại nuôi 2 000 con lợn thịt muốn chuyển sang mô hình chăn nuôi thông minh. Hãy gợi ý ba việc có thể làm và nêu lợi ích của từng việc.`,
      steps: [
        r`Xác định vấn đề: trang trại lớn, nhiều con, khó theo dõi bằng mắt; chuồng nóng thì lợn ăn kém, chậm lớn, dễ bệnh.`,
        r`Việc 1: lắp cảm biến nhiệt độ, độ ẩm, khí ammonia nối với quạt và tấm làm mát. Lợi ích: chuồng luôn ở mức phù hợp mà không cần người trực.`,
        r`Việc 2: dùng máng ăn, máng uống tự động có ghi lượng ăn. Lợi ích: tiết kiệm công, biết sớm con nào bỏ ăn để kiểm tra bệnh.`,
        r`Việc 3: dùng phần mềm ghi chép đàn (nhập đàn, tiêm phòng, xuất chuồng). Lợi ích: quản lí chặt, truy xuất được nguồn gốc khi bán.`,
        r`Kết luận: cảm biến điều khiển môi trường, cho ăn tự động và quản lí bằng phần mềm giúp giảm công, tăng năng suất và chủ động phòng bệnh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vai trò quan trọng nhất của chăn nuôi đối với đời sống con người là`,
      options: [
        r`cung cấp sức kéo cho trồng trọt.`,
        r`cung cấp phân bón cho cây trồng.`,
        r`cung cấp thực phẩm giàu protein như thịt, trứng, sữa.`,
        r`cung cấp vật nuôi làm cảnh.`,
      ],
      answer: 2,
      explain: r`Sức kéo, phân bón, vật cảnh đều là vai trò của chăn nuôi, nhưng vai trò hàng đầu là cung cấp thực phẩm giàu protein cho con người.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây là ứng dụng của công nghệ 4.0 trong chăn nuôi?`,
      options: [
        r`Dùng cảm biến và điện thoại để theo dõi, điều khiển nhiệt độ chuồng từ xa.`,
        r`Thả gà ra vườn tự kiếm ăn.`,
        r`Dùng trâu kéo cày.`,
        r`Cho lợn ăn thức ăn thừa nấu chín.`,
      ],
      answer: 0,
      explain: r`Cảm biến và kết nối internet để giám sát, điều khiển từ xa là đặc trưng của chăn nuôi thông minh, công nghệ 4.0. Các cách còn lại là chăn nuôi truyền thống.`,
    },
    {
      kind: "tf",
      q: r`Nói về triển vọng của chăn nuôi ở Việt Nam:`,
      statements: [
        {
          text: r`Chăn nuôi đang chuyển dần từ nhỏ lẻ trong nông hộ sang trang trại tập trung, quy mô lớn.`,
          answer: true,
          explain: r`Đây là xu hướng chung: quy mô lớn dễ áp dụng công nghệ, kiểm soát dịch bệnh và chất lượng sản phẩm.`,
        },
        {
          text: r`Khi áp dụng tự động hoá thì không còn cần người lao động có kiến thức chăn nuôi.`,
          answer: false,
          explain: r`Máy móc chỉ làm thay việc tay chân. Vẫn cần người hiểu kĩ thuật để vận hành, đọc số liệu và xử lí khi vật nuôi có vấn đề.`,
        },
        {
          text: r`Chất thải chăn nuôi có thể được xử lí thành khí sinh học và phân bón.`,
          answer: true,
          explain: r`Hầm biogas tạo khí đốt; phân ủ hoai thành phân bón hữu cơ. Đây là hướng chăn nuôi tuần hoàn.`,
        },
        {
          text: r`Sản phẩm chăn nuôi có truy xuất nguồn gốc thì khó xuất khẩu hơn.`,
          answer: false,
          explain: r`Ngược lại, nhiều thị trường đòi hỏi truy xuất nguồn gốc. Có hồ sơ rõ ràng thì dễ xuất khẩu hơn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Mô hình VAC thể hiện mối quan hệ nào giữa chăn nuôi và trồng trọt?`,
      options: [
        r`Chăn nuôi và trồng trọt cạnh tranh đất đai với nhau.`,
        r`Chăn nuôi chỉ cần trồng trọt cung cấp thức ăn, không trả lại gì.`,
        r`Trồng trọt không liên quan đến chăn nuôi.`,
        r`Chất thải của khâu này làm đầu vào cho khâu khác, hai ngành hỗ trợ nhau.`,
      ],
      answer: 3,
      explain: r`Trong VAC, phụ phẩm vườn nuôi vật nuôi, phân chuồng bón vườn và nuôi cá, bùn ao bón lại cho vườn. Các khâu hỗ trợ nhau.`,
    },
    {
      kind: "choice",
      q: r`Yêu cầu nào sau đây KHÔNG phải là yêu cầu cơ bản với người lao động trong ngành chăn nuôi?`,
      options: [
        r`Có sức khoẻ, chịu khó, yêu quý vật nuôi.`,
        r`Phải có trang trại riêng trên 1 000 con.`,
        r`Có kiến thức về giống, thức ăn, phòng trị bệnh.`,
        r`Có ý thức bảo vệ môi trường và an toàn thực phẩm.`,
      ],
      answer: 1,
      explain: r`Người lao động có thể làm thuê ở trang trại, công ti, trạm thú y. Sở hữu trang trại không phải là yêu cầu của nghề.`,
    },
  ],
};
