// Công nghệ 12 (Lâm nghiệp - Thuỷ sản), chương 9: Một số bệnh thuỷ sản phổ biến.
const r = String.raw;

export default {
  title: "Một số bệnh thuỷ sản phổ biến",
  goals: [
    r`Nhận biết được bốn bệnh thường gặp: lồi mắt ở cá rô phi, gan thận mủ ở cá tra, hoại tử thần kinh ở cá biển, đốm trắng ở tôm.`,
    r`Nêu được tác nhân gây bệnh và dấu hiệu đặc trưng của từng bệnh.`,
    r`Chọn được cách phòng, trị phù hợp với bệnh do vi khuẩn và bệnh do virus.`,
  ],
  blocks: [
    { type: "heading", text: "Hai nhóm tác nhân, hai cách xử lí" },
    {
      type: "text",
      text: r`Bốn bệnh trong bài chia làm hai nhóm. Hai bệnh do vi khuẩn (lồi mắt, gan thận mủ) và hai bệnh do virus (hoại tử thần kinh, đốm trắng). Biết bệnh thuộc nhóm nào là biết ngay hướng xử lí.`,
    },
    {
      type: "key",
      title: "Vi khuẩn thì có thuốc trị, virus thì không",
      text: r`Bệnh do vi khuẩn: có thể trị bằng kháng sinh được phép dùng, theo hướng dẫn của cán bộ thú y thuỷ sản. Bệnh do virus: chưa có thuốc đặc trị, kháng sinh không có tác dụng, nên phòng bệnh là cách duy nhất.`,
    },
    { type: "heading", text: "Bảng tóm tắt bốn bệnh" },
    {
      type: "table",
      table: {
        head: ["Bệnh", "Tác nhân", "Dấu hiệu đặc trưng"],
        rows: [
          ["Lồi mắt ở cá rô phi", "Liên cầu khuẩn Streptococcus", "Mắt lồi, đục; xuất huyết ở gốc vây, nắp mang; bơi xoay vòng, lờ đờ"],
          ["Gan thận mủ ở cá tra", "Vi khuẩn Edwardsiella ictaluri", "Mổ cá thấy gan, thận, lách có nhiều đốm trắng nhỏ như mủ"],
          ["Hoại tử thần kinh ở cá biển (VNN)", "Betanodavirus", "Cá bơi xoắn ốc, mất phương hướng; thân sẫm màu; cá con chết nhiều"],
          ["Đốm trắng ở tôm", "Virus đốm trắng (WSSV)", "Đốm trắng tròn dưới lớp vỏ đầu ngực; thân đỏ hồng; tôm dạt bờ, chết hàng loạt"],
        ],
      },
    },
    { type: "heading", text: "Bệnh lồi mắt ở cá rô phi" },
    {
      type: "text",
      text: r`Do liên cầu khuẩn Streptococcus gây ra, hay gặp vào mùa nóng khi nhiệt độ nước cao, ao nuôi dày và nước bẩn. Cá bệnh bỏ ăn, thân sẫm màu, mắt lồi và đục, xuất huyết ở gốc vây, bơi xoay vòng do vi khuẩn tấn công não. Phòng: giữ nước sạch, thả mật độ vừa phải, giảm cho ăn khi trời nắng nóng, tiêm vaccine cho cá giống nếu có. Trị: dùng kháng sinh trộn vào thức ăn theo hướng dẫn, kết hợp cải thiện nước.`,
    },
    { type: "heading", text: "Bệnh gan thận mủ ở cá tra" },
    {
      type: "text",
      text: r`Do vi khuẩn Edwardsiella ictaluri. Bệnh nặng nhất ở cá tra giống và cá nhỏ, hay xảy ra lúc giao mùa, mùa mưa lũ khi nước mát. Bên ngoài cá ít dấu hiệu rõ: bỏ ăn, bơi lờ đờ, có thể xuất huyết nhẹ. Dấu hiệu chắc chắn là khi mổ ra: gan, thận, lách (tì) có rất nhiều đốm trắng nhỏ. Phòng: giống khoẻ, cải tạo ao kĩ, quản lí nước, dùng vaccine. Trị: kháng sinh theo hướng dẫn; vớt cá chết ra khỏi ao.`,
    },
    { type: "heading", text: "Bệnh hoại tử thần kinh ở cá biển" },
    {
      type: "text",
      text: r`Tên viết tắt là VNN, do Betanodavirus gây ra trên cá mú, cá chẽm, cá giò. Virus phá não và mắt nên cá bơi xoắn ốc, quay tròn, không định hướng, thân sẫm màu, bỏ ăn. Giai đoạn cá bột, cá giống bị nặng nhất, có thể chết gần hết đàn. Virus lây từ cá bố mẹ sang con và lây qua nước. Không có thuốc trị. Phòng: chọn cá bố mẹ và cá giống đã xét nghiệm sạch virus, khử trùng trứng, bể ương, dụng cụ; dùng vaccine nếu có.`,
    },
    { type: "heading", text: "Bệnh đốm trắng ở tôm" },
    {
      type: "text",
      text: r`Do virus đốm trắng, viết tắt WSSV, gây ra trên tôm sú, tôm thẻ chân trắng. Đây là bệnh nguy hiểm nhất của nghề nuôi tôm. Tôm bỏ ăn đột ngột, dạt vào bờ, thân chuyển đỏ hồng, dưới vỏ đầu ngực có các đốm trắng tròn. Tôm chết rất nhanh, có thể gần hết ao chỉ sau vài ngày. Virus vào ao theo tôm giống, theo nước và theo cua, còng mang virus. Không có thuốc trị. Phòng: thả giống đã xét nghiệm âm tính với WSSV, xử lí nước kĩ, rào lưới ngăn cua còng, giữ môi trường ổn định.`,
    },
    {
      type: "key",
      title: "Khi ao tôm bị đốm trắng",
      text: r`Không xả nước, không vứt tôm bệnh ra kênh mương vì sẽ lây sang ao khác. Báo cho cán bộ thú y thuỷ sản, khử trùng nước trong ao trước khi thải, khử trùng dụng cụ.`,
    },
    {
      type: "example",
      q: r`Ao cá tra giống sau một đợt mưa lũ có cá bỏ ăn, bơi lờ đờ rồi chết rải rác. Người nuôi mổ vài con thì thấy gan và thận lấm tấm đốm trắng. Đây là bệnh gì, do đâu, xử lí thế nào?`,
      steps: [
        r`Dấu hiệu đặc trưng: đốm trắng trên gan, thận của cá tra. Đây là bệnh gan thận mủ.`,
        r`Tác nhân: vi khuẩn Edwardsiella ictaluri. Bệnh hay xảy ra ở cá giống, vào mùa mưa lũ, khớp với tình huống.`,
        r`Vì là bệnh do vi khuẩn nên có thể trị bằng kháng sinh được phép dùng, trộn vào thức ăn, đúng liều và đủ ngày.`,
        r`Đồng thời vớt cá chết, giảm lượng thức ăn, cải thiện chất lượng nước.`,
        r`Kết luận: bệnh gan thận mủ do vi khuẩn. Trị bằng kháng sinh theo hướng dẫn của cán bộ thú y, kết hợp xử lí môi trường.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tác nhân gây bệnh gan thận mủ ở cá tra là`,
      options: [r`virus đốm trắng (WSSV).`, r`Betanodavirus.`, r`liên cầu khuẩn Streptococcus.`, r`vi khuẩn Edwardsiella ictaluri.`],
      answer: 3,
      explain: r`Gan thận mủ do vi khuẩn Edwardsiella ictaluri. Streptococcus gây bệnh lồi mắt ở cá rô phi; hai virus còn lại gây bệnh đốm trắng ở tôm và hoại tử thần kinh ở cá biển.`,
    },
    {
      kind: "choice",
      q: r`Cá mú giống trong bể ương bơi xoắn ốc, quay tròn không định hướng, thân sẫm màu và chết nhiều. Nhiều khả năng cá mắc bệnh`,
      options: [r`hoại tử thần kinh.`, r`gan thận mủ.`, r`đốm trắng.`, r`lồi mắt.`],
      answer: 0,
      explain: r`Bơi xoắn ốc, mất phương hướng ở cá biển giai đoạn giống là dấu hiệu của bệnh hoại tử thần kinh do Betanodavirus. Gan thận mủ là bệnh của cá tra, đốm trắng là bệnh của tôm.`,
    },
    {
      kind: "choice",
      q: r`Bệnh lồi mắt ở cá rô phi thường bùng phát trong điều kiện nào?`,
      options: [
        r`Mùa đông, khi nhiệt độ nước xuống rất thấp trong nhiều ngày.`,
        r`Mùa nóng, nhiệt độ nước cao, nuôi mật độ dày.`,
        r`Khi ao mới cải tạo, nước trong.`,
        r`Khi thả cá thưa và cho ăn ít.`,
      ],
      answer: 1,
      explain: r`Liên cầu khuẩn phát triển mạnh khi nước nóng; nuôi dày, nước bẩn làm cá yếu nên bệnh dễ bùng phát. Ao sạch, thả thưa là điều kiện ít bệnh.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp nào quan trọng nhất để phòng bệnh đốm trắng ở tôm?`,
      options: [
        r`Trộn kháng sinh vào thức ăn suốt vụ nuôi.`,
        r`Thay nước ao hằng ngày bằng nước lấy trực tiếp từ kênh, không qua xử lí.`,
        r`Thả tôm giống đã xét nghiệm sạch virus và ngăn cua, còng vào ao.`,
        r`Tăng mật độ thả để bù số tôm hao hụt.`,
      ],
      answer: 2,
      explain: r`Virus đốm trắng vào ao theo tôm giống, nước và giáp xác mang virus, nên phải chặn các đường này. Kháng sinh không diệt được virus; nước chưa xử lí và nuôi dày làm nguy cơ tăng lên.`,
    },
    {
      kind: "tf",
      q: r`Ao tôm thẻ chân trắng của một hộ đang nuôi tháng thứ hai. Tôm bỏ ăn đột ngột, dạt vào bờ, thân đỏ hồng, dưới vỏ đầu ngực có nhiều đốm trắng tròn. Chỉ sau ba ngày tôm chết rất nhiều.`,
      statements: [
        { text: r`Các dấu hiệu trên phù hợp với bệnh đốm trắng do virus WSSV.`, answer: true, explain: r`Đốm trắng dưới vỏ đầu ngực, thân đỏ, dạt bờ, chết nhanh hàng loạt là dấu hiệu điển hình của bệnh đốm trắng.` },
        { text: r`Trộn kháng sinh liều cao vào thức ăn sẽ chữa khỏi bệnh này.`, answer: false, explain: r`Bệnh do virus, kháng sinh không có tác dụng. Chưa có thuốc đặc trị bệnh đốm trắng.` },
        { text: r`Hộ nuôi nên xả ngay nước ao ra kênh để cứu số tôm còn lại.`, answer: false, explain: r`Xả nước chưa khử trùng sẽ đưa virus ra kênh, lây sang các ao khác. Phải khử trùng nước trước khi thải.` },
        { text: r`Cua, còng bò vào ao có thể là nguồn mang virus gây bệnh.`, answer: true, explain: r`Nhiều loài giáp xác hoang dã mang virus đốm trắng, vì vậy cần rào lưới quanh ao.` },
      ],
    },
  ],
};
