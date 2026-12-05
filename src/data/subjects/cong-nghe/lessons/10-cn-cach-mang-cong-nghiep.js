// Công nghệ 10 (Công nghiệp), chương 1: Các cuộc cách mạng công nghiệp.
const r = String.raw;

export default {
  title: "Các cuộc cách mạng công nghiệp",
  goals: [
    r`Trình bày được thời gian, nội dung chính và công nghệ đặc trưng của bốn cuộc cách mạng công nghiệp.`,
    r`Nêu được tác động của các cuộc cách mạng công nghiệp đến sản xuất và đời sống.`,
    r`Nhận ra được cuộc cách mạng công nghiệp gắn với một phát minh hay một sản phẩm cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Cách mạng công nghiệp là gì?" },
    {
      type: "text",
      text: r`Cách mạng công nghiệp là bước nhảy vọt về công nghệ, làm thay đổi tận gốc cách con người sản xuất, kéo theo thay đổi lớn về kinh tế và xã hội. Từ thế kỉ XVIII đến nay, loài người đã đi qua ba cuộc cách mạng công nghiệp và đang ở trong cuộc thứ tư.`,
    },
    {
      type: "table",
      table: {
        head: ["Cuộc cách mạng", "Thời gian", "Nội dung chính", "Công nghệ đặc trưng"],
        rows: [
          ["Lần thứ nhất", "Nửa sau thế kỉ XVIII đến giữa thế kỉ XIX", "Cơ khí hoá: máy móc chạy bằng động cơ hơi nước thay cho lao động thủ công", "Máy hơi nước, máy dệt cơ khí, đầu máy xe lửa, tàu thuỷ chạy hơi nước"],
          ["Lần thứ hai", "Nửa sau thế kỉ XIX đến đầu thế kỉ XX", "Điện khí hoá: dùng điện năng và dây chuyền để sản xuất hàng loạt", "Máy phát điện, động cơ điện, động cơ đốt trong, dây chuyền lắp ráp"],
          ["Lần thứ ba", "Nửa sau thế kỉ XX (từ khoảng những năm 1960 – 1970)", "Tự động hoá sản xuất nhờ điện tử và máy tính", "Linh kiện bán dẫn, máy tính, PLC, robot công nghiệp, Internet"],
          ["Lần thứ tư", "Đầu thế kỉ XXI đến nay", "Kết nối thế giới thực với thế giới số, sản xuất thông minh", "Trí tuệ nhân tạo, Internet vạn vật, dữ liệu lớn, điện toán đám mây, in 3D, robot thông minh"],
        ],
      },
    },
    {
      type: "key",
      title: "Bốn từ khoá theo thứ tự",
      text: r`Lần 1: cơ khí hoá (hơi nước). Lần 2: điện khí hoá (điện, sản xuất hàng loạt). Lần 3: tự động hoá (điện tử, máy tính). Lần 4: thông minh hoá, số hoá (AI, IoT, dữ liệu lớn).`,
    },

    { type: "heading", text: "Mỗi cuộc cách mạng thay đổi điều gì?" },
    {
      type: "list",
      items: [
        r`Lần thứ nhất: máy hơi nước được cải tiến (tiêu biểu là của James Watt) cho nguồn động lực mạnh, không phụ thuộc sức người, sức gió, sức nước. Nhà máy ra đời thay cho xưởng thủ công; giao thông bằng tàu hoả, tàu thuỷ phát triển.`,
        r`Lần thứ hai: điện được truyền đi xa và chạy động cơ ở mọi nơi. Dây chuyền lắp ráp (ví dụ dây chuyền sản xuất ô tô đầu thế kỉ XX) giúp làm ra hàng loạt sản phẩm giống nhau với giá rẻ.`,
        r`Lần thứ ba: máy tính và thiết bị điện tử điều khiển máy móc. Nhiều công việc lặp lại được tự động hoá; robot công nghiệp, máy CNC xuất hiện trong nhà máy.`,
        r`Lần thứ tư: máy móc, thiết bị được kết nối, thu thập dữ liệu và tự phân tích bằng trí tuệ nhân tạo. Ra đời nhà máy thông minh, thành phố thông minh, thương mại điện tử.`,
      ],
    },
    {
      type: "text",
      text: r`Mỗi cuộc cách mạng làm năng suất lao động tăng vọt và đời sống thay đổi. Mặt trái là nhiều nghề cũ mất đi, ô nhiễm môi trường tăng ở các giai đoạn đầu, và khoảng cách giữa nước giàu, nước nghèo có thể lớn hơn nếu không bắt kịp. Ở cuộc cách mạng lần thứ tư, người lao động cần học suốt đời, nhất là các kĩ năng số.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Sắp xếp các sự kiện sau theo đúng thứ tự cuộc cách mạng công nghiệp: (a) robot công nghiệp được điều khiển bằng máy tính; (b) đầu máy xe lửa chạy hơi nước; (c) xe tự lái dùng trí tuệ nhân tạo; (d) dây chuyền lắp ráp chạy bằng động cơ điện.`,
      steps: [
        r`Đầu máy xe lửa chạy hơi nước gắn với máy hơi nước: lần thứ nhất.`,
        r`Dây chuyền lắp ráp chạy bằng động cơ điện gắn với điện khí hoá: lần thứ hai.`,
        r`Robot điều khiển bằng máy tính gắn với tự động hoá: lần thứ ba.`,
        r`Xe tự lái dùng trí tuệ nhân tạo: lần thứ tư.`,
        r`Thứ tự đúng: (b), (d), (a), (c).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cuộc cách mạng công nghiệp lần thứ nhất gắn liền với`,
      options: [
        r`việc dùng máy tính để điều khiển sản xuất.`,
        r`trí tuệ nhân tạo và dữ liệu lớn.`,
        r`điện năng và dây chuyền sản xuất hàng loạt.`,
        r`máy hơi nước và cơ khí hoá sản xuất.`,
      ],
      answer: 3,
      explain: r`Lần thứ nhất là cơ khí hoá với máy hơi nước. Điện khí hoá là lần thứ hai, máy tính và tự động hoá là lần thứ ba, AI và dữ liệu lớn là lần thứ tư.`,
    },
    {
      kind: "choice",
      q: r`Đặc trưng của cuộc cách mạng công nghiệp lần thứ ba là`,
      options: [
        r`tự động hoá sản xuất nhờ điện tử và máy tính.`,
        r`thay lao động thủ công bằng máy chạy hơi nước.`,
        r`kết nối máy móc với Internet và dùng trí tuệ nhân tạo.`,
        r`dùng sức kéo của động vật trong nông nghiệp.`,
      ],
      answer: 0,
      explain: r`Lần thứ ba diễn ra từ nửa sau thế kỉ XX, dựa trên linh kiện điện tử, máy tính để tự động hoá sản xuất.`,
    },
    {
      kind: "choice",
      q: r`Công nghệ nào sau đây tiêu biểu cho cuộc cách mạng công nghiệp lần thứ tư?`,
      options: [r`Động cơ hơi nước.`, r`Máy phát điện.`, r`Internet vạn vật (IoT).`, r`Máy dệt cơ khí.`],
      answer: 2,
      explain: r`IoT kết nối đồ vật với Internet, là nền tảng của sản xuất thông minh trong cách mạng lần thứ tư. Động cơ hơi nước và máy dệt cơ khí thuộc lần thứ nhất, máy phát điện thuộc lần thứ hai.`,
    },
    {
      kind: "tf",
      q: r`Một nhà máy may hiện đại dùng máy may điều khiển bằng máy tính, cảm biến đếm sản phẩm gửi dữ liệu về hệ thống, và phần mềm trí tuệ nhân tạo dự báo số đơn hàng tháng sau.`,
      statements: [
        {
          text: r`Việc dùng điện để chạy máy may là thành quả bắt đầu từ cuộc cách mạng công nghiệp lần thứ hai.`,
          answer: true,
          explain: r`Điện khí hoá là nội dung chính của cuộc cách mạng lần thứ hai.`,
        },
        {
          text: r`Máy may điều khiển bằng máy tính thể hiện tự động hoá của cuộc cách mạng lần thứ ba.`,
          answer: true,
          explain: r`Dùng máy tính, điện tử để điều khiển máy móc là đặc trưng của lần thứ ba.`,
        },
        {
          text: r`Cảm biến gửi dữ liệu về hệ thống và AI dự báo đơn hàng thuộc cuộc cách mạng lần thứ nhất.`,
          answer: false,
          explain: r`Kết nối dữ liệu và trí tuệ nhân tạo là đặc trưng của cách mạng lần thứ tư.`,
        },
        {
          text: r`Khi có cuộc cách mạng mới, mọi thành quả của các cuộc cách mạng trước đều bị bỏ đi.`,
          answer: false,
          explain: r`Các cuộc cách mạng nối tiếp và xây trên nền của nhau. Nhà máy hiện đại vẫn dùng máy cơ khí và điện, chỉ thêm điều khiển và kết nối.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Để thích ứng với cuộc cách mạng công nghiệp lần thứ tư, học sinh nên chú trọng điều gì nhất?`,
      options: [
        r`Chỉ học thuộc lí thuyết, không cần thực hành.`,
        r`Rèn kĩ năng số, ngoại ngữ, tư duy sáng tạo và thói quen tự học suốt đời.`,
        r`Tránh dùng máy tính và Internet.`,
        r`Chọn một nghề và không bao giờ cần học thêm.`,
      ],
      answer: 1,
      explain: r`Công nghệ thay đổi nhanh nên người lao động cần biết dùng công nghệ số, giao tiếp được với thế giới và liên tục học cái mới.`,
    },
  ],
};
