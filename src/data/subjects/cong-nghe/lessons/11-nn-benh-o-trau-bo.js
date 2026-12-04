// Công nghệ 11 (Nông nghiệp), chương 4: Một số bệnh phổ biến ở trâu, bò.
const r = String.raw;

export default {
  title: "Một số bệnh phổ biến ở trâu, bò",
  goals: [
    r`Nêu được nguyên nhân, triệu chứng chính và biện pháp phòng, trị bệnh lở mồm long móng, bệnh tụ huyết trùng trâu bò.`,
    r`Nêu được nguyên nhân, đường lây và cách phòng, trị bệnh kí sinh trùng đường máu ở trâu, bò.`,
    r`Vận dụng được biện pháp phòng bệnh cho trâu, bò ở gia đình.`,
  ],
  blocks: [
    { type: "heading", text: "1. Bệnh lở mồm long móng" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: virus lở mồm long móng. Bệnh xảy ra ở các loài guốc chẵn như trâu, bò, lợn, dê, cừu.`,
        r`Lây lan: rất nhanh, qua tiếp xúc trực tiếp, qua nước bọt, dịch mụn nước, phân, sữa; qua không khí, dụng cụ, người, xe vận chuyển.`,
        r`Triệu chứng: sốt; mụn nước mọc ở niêm mạc miệng, lưỡi, lợi, kẽ móng chân, núm vú; mụn vỡ thành vết loét. Con vật chảy nhiều nước dãi, ăn khó, đi khập khiễng, có thể long móng. Năng suất sữa giảm mạnh; bê, nghé non có thể chết.`,
        r`Phòng, trị: không có thuốc đặc trị virus. Phòng bằng tiêm vaccine định kì; kiểm soát vận chuyển, mua bán gia súc. Khi bệnh: cách li, rửa vết loét bằng dung dịch sát trùng nhẹ, cho ăn thức ăn mềm, dùng thuốc chống nhiễm trùng kế phát theo chỉ định của thú y, báo cho cơ quan thú y.`,
      ],
    },

    { type: "heading", text: "2. Bệnh tụ huyết trùng trâu, bò" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: vi khuẩn Pasteurella multocida. Vi khuẩn có thể sẵn trong đường hô hấp của trâu bò khoẻ; bệnh phát khi con vật bị lạnh, làm việc quá sức, thời tiết thay đổi, nhất là mùa mưa.`,
        r`Triệu chứng: sốt cao đột ngột, bỏ ăn, ngừng nhai lại; vùng hầu, cổ có thể sưng nóng; khó thở, thở khò khè; niêm mạc đỏ sẫm. Trâu thường mắc nặng hơn bò. Bệnh tiến triển nhanh, có thể chết trong thời gian ngắn.`,
        r`Phòng, trị: tiêm vaccine tụ huyết trùng định kì; giữ chuồng ấm, không để trâu bò làm việc quá sức hoặc dầm mưa lâu. Điều trị bằng kháng sinh phù hợp khi phát hiện sớm, kết hợp trợ sức, theo chỉ định thú y.`,
      ],
    },

    { type: "heading", text: "3. Bệnh kí sinh trùng đường máu" },
    {
      type: "text",
      text: r`Đây là nhóm bệnh do kí sinh trùng đơn bào sống trong máu trâu bò. Chúng không lây trực tiếp từ con này sang con khác mà truyền qua côn trùng, ve hút máu.`,
    },
    {
      type: "table",
      table: {
        head: ["Bệnh", "Tác nhân", "Truyền qua", "Dấu hiệu chính"],
        rows: [
          ["Tiên mao trùng", "Trypanosoma (đơn bào hình roi)", "Ruồi, mòng hút máu", "Sốt từng đợt, gầy dần, thiếu máu, phù ở yếm, chân"],
          ["Lê dạng trùng", "Babesia (đơn bào kí sinh trong hồng cầu)", "Ve (bọ ve)", "Sốt cao, thiếu máu, niêm mạc vàng, nước tiểu có thể màu đỏ hoặc nâu"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Phòng: diệt ve, ruồi, mòng (vệ sinh chuồng, phát quang bụi rậm quanh chuồng, dùng thuốc diệt ve theo hướng dẫn); kiểm tra máu, điều trị con mang bệnh.`,
        r`Trị: dùng thuốc đặc hiệu diệt kí sinh trùng đường máu theo chỉ định của thú y, kết hợp bổ sung sắt, vitamin, thức ăn tốt để con vật hồi phục.`,
      ],
    },
    {
      type: "key",
      title: "So sánh nhanh",
      text: r`Lở mồm long móng: virus, lây rất nhanh, không có thuốc đặc trị, phòng bằng vaccine. Tụ huyết trùng: vi khuẩn, phát khi thời tiết thay đổi, trị được bằng kháng sinh nếu sớm. Kí sinh trùng đường máu: đơn bào truyền qua ve, ruồi mòng, trị bằng thuốc đặc hiệu, phòng bằng diệt vật truyền bệnh.`,
    },

    {
      type: "example",
      q: r`Đầu mùa mưa, một con trâu cày sau mấy ngày dầm mưa bỗng sốt cao, bỏ ăn, ngừng nhai lại, vùng hầu sưng, thở khò khè. Trâu chưa được tiêm phòng năm nay. Nghi bệnh gì và nên làm gì?`,
      steps: [
        r`Hoàn cảnh: mùa mưa, trâu làm việc nặng và bị lạnh là điều kiện thuận lợi cho bệnh tụ huyết trùng.`,
        r`Dấu hiệu: sốt cao đột ngột, sưng hầu, khó thở là các dấu hiệu điển hình của tụ huyết trùng.`,
        r`Nghi bệnh tụ huyết trùng. Bệnh tiến triển nhanh nên phải báo thú y ngay để điều trị bằng kháng sinh phù hợp càng sớm càng tốt.`,
        r`Cách li trâu ốm, giữ ấm, cho nghỉ làm, cho uống nước sạch.`,
        r`Phòng lâu dài: tiêm vaccine tụ huyết trùng định kì cho cả đàn trước mùa mưa, không để trâu làm quá sức, dầm mưa lâu.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bệnh lở mồm long móng ở trâu, bò do tác nhân nào gây ra?`,
      options: [r`Virus.`, r`Vi khuẩn.`, r`Ve.`, r`Nấm mốc.`],
      answer: 0,
      explain: r`Lở mồm long móng do virus gây ra, lây rất nhanh và không có thuốc đặc trị.`,
    },
    {
      kind: "choice",
      q: r`Bệnh lê dạng trùng ở bò truyền từ con bệnh sang con khoẻ chủ yếu qua`,
      options: [r`nước uống.`, r`không khí.`, r`ve hút máu.`, r`sữa.`],
      answer: 2,
      explain: r`Lê dạng trùng (Babesia) sống trong hồng cầu và được ve truyền khi hút máu. Vì vậy diệt ve là biện pháp phòng quan trọng.`,
    },
    {
      kind: "tf",
      q: r`Về các bệnh phổ biến ở trâu, bò:`,
      statements: [
        {
          text: r`Bò mắc lở mồm long móng có mụn nước ở miệng, chân, chảy nhiều nước dãi, đi khập khiễng.`,
          answer: true,
          explain: r`Đây là các dấu hiệu điển hình: mụn nước ở miệng, kẽ móng, vú; nước dãi nhiều; đau chân.`,
        },
        {
          text: r`Bệnh tụ huyết trùng trâu bò hay phát khi thời tiết thay đổi, con vật bị lạnh hoặc làm việc quá sức.`,
          answer: true,
          explain: r`Vi khuẩn có thể sẵn trong đường hô hấp; khi sức đề kháng giảm thì bệnh phát ra.`,
        },
        {
          text: r`Bệnh lở mồm long móng chữa khỏi nhanh bằng kháng sinh đặc trị.`,
          answer: false,
          explain: r`Bệnh do virus, không có thuốc đặc trị. Kháng sinh chỉ dùng để chống nhiễm trùng kế phát ở vết loét theo chỉ định thú y.`,
        },
        {
          text: r`Bệnh kí sinh trùng đường máu lây trực tiếp khi hai con bò đứng cạnh nhau.`,
          answer: false,
          explain: r`Kí sinh trùng đường máu truyền qua ve, ruồi, mòng hút máu chứ không lây trực tiếp do tiếp xúc.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Biện pháp phòng bệnh tiên mao trùng hiệu quả cho trâu, bò là`,
      options: [
        r`chỉ cho ăn thức ăn tinh.`,
        r`tiêm kháng sinh định kì hằng tuần.`,
        r`cho trâu bò dầm mưa để sạch lông.`,
        r`diệt ruồi, mòng; vệ sinh chuồng, phát quang bụi rậm quanh chuồng.`,
      ],
      answer: 3,
      explain: r`Tiên mao trùng truyền qua ruồi, mòng hút máu, nên cắt đường truyền bằng diệt côn trùng và vệ sinh môi trường là cách phòng hiệu quả.`,
    },
    {
      kind: "choice",
      q: r`Vì sao khi có dịch lở mồm long móng phải kiểm soát chặt việc vận chuyển, mua bán trâu bò?`,
      options: [
        r`Vì bệnh làm trâu bò tăng giá.`,
        r`Vì virus lây rất nhanh qua gia súc bệnh, người, xe và dụng cụ.`,
        r`Vì trâu bò bệnh không ăn được cỏ ở nơi mới.`,
        r`Vì bệnh chỉ lây khi trâu bò ở yên một chỗ.`,
      ],
      answer: 1,
      explain: r`Đưa gia súc bệnh hoặc mang mầm bệnh đi nơi khác làm dịch lan rộng sang vùng chưa có dịch.`,
    },
  ],
};
