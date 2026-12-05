// Công nghệ 10 (Nông nghiệp), chương 4: Khái niệm và vai trò của giống cây trồng.
const r = String.raw;

export default {
  title: "Khái niệm và vai trò của giống cây trồng",
  goals: [
    r`Nêu được khái niệm giống cây trồng và ba yêu cầu: khác biệt, đồng nhất, ổn định.`,
    r`Trình bày được vai trò của giống trong trồng trọt và tiêu chuẩn của hạt giống tốt.`,
    r`Tính được tỉ lệ nảy mầm và lượng hạt giống cần chuẩn bị.`,
  ],
  blocks: [
    { type: "heading", text: "Giống cây trồng là gì?" },
    {
      type: "text",
      text: r`Giống cây trồng là một quần thể cây trồng do con người chọn tạo ra, có các đặc điểm về hình thái, sinh lí, năng suất, chất lượng giống nhau và di truyền được cho đời sau. Ví dụ: giống lúa ST25, giống ngô lai, giống cà phê vối TR4 là những giống khác nhau của cùng một loài cây.`,
    },
    {
      type: "key",
      title: "Một giống phải đạt ba yêu cầu",
      text: r`Khác biệt: có ít nhất một đặc điểm phân biệt rõ với các giống đã có. Đồng nhất: các cây trong giống giống nhau về các đặc điểm chính. Ổn định: các đặc điểm đó được giữ nguyên qua các vụ trồng, các thế hệ nhân giống.`,
    },
    {
      type: "text",
      text: r`Phân biệt "loài" và "giống": lúa là một loài; trong loài lúa có hàng nghìn giống khác nhau về thời gian sinh trưởng, chất lượng gạo, khả năng chống chịu.`,
    },

    { type: "heading", text: "Vai trò của giống cây trồng" },
    {
      type: "list",
      items: [
        r`Tăng năng suất: giống tốt cho năng suất cao hơn trên cùng điều kiện chăm sóc.`,
        r`Tăng chất lượng sản phẩm: gạo thơm ngon, quả ngọt, nhiều chất dinh dưỡng, hợp thị hiếu người mua.`,
        r`Tăng khả năng chống chịu: chống chịu sâu bệnh, hạn, mặn, rét, ngập; giảm lượng thuốc bảo vệ thực vật phải dùng.`,
        r`Thay đổi cơ cấu mùa vụ: giống ngắn ngày giúp tăng số vụ trong năm, né được thời tiết xấu (bão, lũ, mặn).`,
        r`Mở rộng vùng trồng: giống chịu mặn, chịu hạn trồng được ở những vùng trước đây khó canh tác.`,
      ],
    },

    { type: "heading", text: "Hạt giống tốt và hệ thống sản xuất giống" },
    {
      type: "list",
      items: [
        r`Hạt giống tốt: đúng giống, độ thuần cao (ít lẫn giống khác); tỉ lệ nảy mầm cao; hạt mẩy, đều; sạch sâu bệnh, không lẫn hạt cỏ dại và tạp chất; độ ẩm thấp để bảo quản được.`,
        r`Hạt giống được sản xuất qua các cấp nối tiếp: hạt giống tác giả, rồi siêu nguyên chủng, rồi nguyên chủng, rồi hạt giống xác nhận (cấp đưa ra sản xuất đại trà). Cấp càng trước thì càng thuần, được sản xuất với số lượng càng nhỏ và kiểm soát càng chặt.`,
        r`Nên mua giống ở cơ sở có giấy phép, bao bì ghi rõ tên giống, cấp giống, tỉ lệ nảy mầm, hạn dùng.`,
      ],
    },
    {
      type: "key",
      title: "Hai phép tính hay gặp",
      text: r`Tỉ lệ nảy mầm (%) = số hạt nảy mầm : số hạt đem thử × 100. Số hạt cần gieo = số cây muốn có : tỉ lệ nảy mầm (viết dạng số thập phân).`,
    },
    {
      type: "example",
      q: r`Trước vụ, một hộ thử nảy mầm 4 mẫu, mỗi mẫu 100 hạt ngô. Số hạt nảy mầm lần lượt là 93, 90, 94, 91. Tính tỉ lệ nảy mầm của lô hạt.`,
      steps: [
        r`Tổng số hạt đem thử: $4 \times 100 = 400$ hạt.`,
        r`Tổng số hạt nảy mầm: $93 + 90 + 94 + 91 = 368$ hạt.`,
        r`Tỉ lệ nảy mầm: $368 : 400 \times 100 = 92\%$.`,
        r`Kết luận: lô hạt có tỉ lệ nảy mầm 92%.`,
      ],
    },
    {
      type: "example",
      q: r`Hộ đó muốn có 50 000 cây ngô trên 1 ha, gieo 1 hạt mỗi hốc. Một lô hạt khác chỉ có tỉ lệ nảy mầm 80%, khối lượng 1 000 hạt là 320 g. Cần bao nhiêu kg hạt của lô này?`,
      steps: [
        r`Số hạt cần gieo: $50\,000 : 0{,}8 = 62\,500$ hạt.`,
        r`Số "nghìn hạt": $62\,500 : 1\,000 = 62{,}5$.`,
        r`Khối lượng hạt: $62{,}5 \times 320 = 20\,000$ g.`,
        r`Đổi: $20\,000$ g $= 20$ kg.`,
        r`Kết luận: cần 20 kg hạt giống. Hạt nảy mầm kém thì phải gieo nhiều hơn, tốn tiền hơn, nên tỉ lệ nảy mầm là tiêu chuẩn quan trọng của hạt giống.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Yêu cầu "ổn định" của một giống cây trồng nghĩa là`,
      options: [
        r`giống có ít nhất một đặc điểm khác hẳn các giống đã có.`,
        r`các cây trong giống cao bằng nhau tuyệt đối.`,
        r`các đặc điểm của giống được giữ nguyên qua các vụ trồng, các thế hệ nhân giống.`,
        r`giống trồng được ở mọi vùng khí hậu.`,
      ],
      answer: 2,
      explain: r`Ổn định là giữ được đặc điểm qua các thế hệ. "Có đặc điểm khác hẳn" là yêu cầu khác biệt. Đồng nhất cũng không đòi hỏi các cây giống nhau tuyệt đối mà chỉ giống nhau về các đặc điểm chính.`,
    },
    {
      kind: "choice",
      q: r`Ở nhiều vùng ven biển, giống lúa ngắn ngày giúp thu hoạch trước khi nước mặn xâm nhập. Đây là vai trò nào của giống?`,
      options: [
        r`Tăng chất lượng gạo.`,
        r`Tăng khả năng chống chịu sâu bệnh.`,
        r`Giảm lượng nước tưới.`,
        r`Thay đổi cơ cấu mùa vụ, né thời tiết bất lợi.`,
      ],
      answer: 3,
      explain: r`Giống ngắn ngày rút ngắn thời gian cây ở ngoài đồng, giúp bố trí lại thời vụ để né mặn, né lũ hoặc tăng thêm vụ.`,
    },
    {
      kind: "choice",
      q: r`Thử nảy mầm 200 hạt lạc, có 170 hạt nảy mầm. Tỉ lệ nảy mầm là`,
      options: [r`85%.`, r`17%.`, r`30%.`, r`117,6%.`],
      answer: 0,
      steps: [r`Tỉ lệ nảy mầm = số hạt nảy mầm : số hạt đem thử × 100.`, r`$170 : 200 \times 100 = 85\%$.`, r`Vậy tỉ lệ nảy mầm là 85%.`],
    },
    {
      kind: "tf",
      q: r`Một nhà vườn mua hạt giống rau cải để gieo.`,
      statements: [
        {
          text: r`Hạt giống tốt cần sạch sâu bệnh và không lẫn hạt cỏ dại.`,
          answer: true,
          explain: r`Hạt mang mầm bệnh hoặc lẫn hạt cỏ sẽ đưa sâu bệnh, cỏ dại vào ruộng ngay từ đầu.`,
        },
        {
          text: r`Hạt giống xác nhận là cấp giống thường dùng để gieo trồng đại trà.`,
          answer: true,
          explain: r`Các cấp tác giả, siêu nguyên chủng, nguyên chủng dùng để nhân tiếp; cấp xác nhận đưa ra sản xuất.`,
        },
        {
          text: r`Muốn có 9 000 cây con từ lô hạt có tỉ lệ nảy mầm 90% thì cần khoảng 8 100 hạt.`,
          answer: false,
          steps: [r`Số hạt cần $= 9\,000 : 0{,}9 = 10\,000$ hạt.`, r`Con số 8 100 là do nhân nhầm $9\,000 \times 0{,}9$. Phát biểu sai.`],
        },
        {
          text: r`Cùng một loài cây chỉ có một giống duy nhất.`,
          answer: false,
          explain: r`Một loài có thể có rất nhiều giống, ví dụ loài lúa có hàng nghìn giống khác nhau.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thứ tự đúng của các cấp hạt giống trong hệ thống sản xuất giống là`,
      options: [
        r`nguyên chủng, siêu nguyên chủng, tác giả, xác nhận.`,
        r`tác giả, siêu nguyên chủng, nguyên chủng, xác nhận.`,
        r`xác nhận, nguyên chủng, siêu nguyên chủng, tác giả.`,
        r`siêu nguyên chủng, tác giả, xác nhận, nguyên chủng.`,
      ],
      answer: 1,
      explain: r`Hạt giống tác giả do tác giả giống tạo ra, được nhân thành siêu nguyên chủng, rồi nguyên chủng, cuối cùng là hạt giống xác nhận đưa ra sản xuất.`,
    },
  ],
};
