// Công nghệ 12 (Nông nghiệp), chương 4: Các phương thức nuôi thuỷ sản.
const r = String.raw;

export default {
  title: "Các phương thức nuôi thuỷ sản",
  goals: [
    r`Phân biệt được các phương thức nuôi: quảng canh, quảng canh cải tiến, bán thâm canh, thâm canh và siêu thâm canh.`,
    r`So sánh được mật độ, thức ăn, mức đầu tư, năng suất và rủi ro của từng phương thức.`,
    r`Tính và so sánh được năng suất của các ao nuôi theo phương thức khác nhau.`,
  ],
  blocks: [
    { type: "heading", text: "Phương thức nuôi là gì?" },
    {
      type: "text",
      text: r`Phương thức nuôi cho biết người nuôi can thiệp vào ao nhiều hay ít: thả giống dày hay thưa, cho ăn thức ăn gì, có dùng máy móc để giữ nước sạch hay không. Can thiệp càng nhiều thì năng suất càng cao, nhưng chi phí, kĩ thuật cần có và rủi ro cũng tăng theo.`,
    },

    { type: "heading", text: "Năm mức từ thấp đến cao" },
    {
      type: "list",
      items: [
        r`Quảng canh: dựa gần như hoàn toàn vào tự nhiên. Giống chủ yếu theo nước triều vào ao hoặc thả rất thưa, thức ăn là thức ăn tự nhiên có sẵn trong nước, gần như không cho ăn thêm. Diện tích lớn, đầu tư rất ít, năng suất thấp.`,
        r`Quảng canh cải tiến: vẫn dựa nhiều vào tự nhiên nhưng thả thêm giống nhân tạo, có thể cho ăn bổ sung, có cải tạo ao và quản lí cống, bờ. Ví dụ các mô hình tôm - lúa, tôm - rừng ở đồng bằng sông Cửu Long.`,
        r`Bán thâm canh: thả giống nhân tạo với mật độ vừa phải. Vật nuôi ăn cả thức ăn tự nhiên lẫn thức ăn công nghiệp. Ao được cải tạo kĩ, có quạt nước hoặc sục khí khi cần.`,
        r`Thâm canh: thả giống dày, cho ăn hoàn toàn bằng thức ăn công nghiệp, dùng nhiều máy quạt nước, sục khí, theo dõi môi trường hằng ngày. Ao thường nhỏ hơn, năng suất cao.`,
        r`Siêu thâm canh: mật độ rất cao, nuôi trong ao nhỏ lót bạt, bể, có mái che hoặc nhà màng, xử lí nước tuần hoàn, hút chất thải liên tục, nhiều thiết bị tự động. Năng suất rất cao nhưng chi phí và rủi ro cũng rất lớn.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Quảng canh", "Bán thâm canh", "Thâm canh, siêu thâm canh"],
        rows: [
          ["Mật độ thả", "Rất thưa", "Vừa phải", "Dày đến rất dày"],
          ["Thức ăn", "Tự nhiên", "Tự nhiên và công nghiệp", "Hoàn toàn công nghiệp"],
          ["Máy móc, thiết bị", "Hầu như không có", "Có khi cần", "Nhiều, chạy liên tục"],
          ["Vốn và kĩ thuật", "Ít", "Trung bình", "Nhiều, kĩ thuật cao"],
          ["Năng suất", "Thấp", "Trung bình", "Cao đến rất cao"],
          ["Rủi ro dịch bệnh, ô nhiễm", "Thấp", "Trung bình", "Cao nếu quản lí kém"],
        ],
      },
    },
    {
      type: "key",
      title: "Cách nhận ra phương thức nuôi",
      text: r`Nhìn vào ba dấu hiệu: mật độ thả, nguồn thức ăn và mức dùng máy móc để quản lí nước. Ao thả thưa, không cho ăn là quảng canh. Ao thả dày, chỉ dùng thức ăn công nghiệp, quạt nước chạy suốt là thâm canh. Ở giữa là quảng canh cải tiến và bán thâm canh.`,
    },
    {
      type: "text",
      text: r`Không có phương thức nào tốt nhất cho mọi nơi. Hộ ít vốn, vùng có nhiều thức ăn tự nhiên hoặc cần giữ rừng ngập mặn thì hợp với quảng canh cải tiến. Doanh nghiệp có vốn, có kĩ thuật, có nguồn nước tốt thì có thể nuôi thâm canh, siêu thâm canh. Nuôi càng thâm canh thì càng phải xử lí nước thải, vì ao thải ra nhiều chất hữu cơ.`,
    },

    {
      type: "example",
      q: r`Hai hộ nuôi tôm. Hộ A nuôi quảng canh cải tiến trên ao 2 ha, cả vụ thu 1 tấn tôm. Hộ B nuôi thâm canh trên ao 5 000 m², cả vụ thu 8 tấn tôm. Tính năng suất (tấn/ha) của mỗi hộ. Năng suất của hộ B gấp mấy lần hộ A?`,
      steps: [
        r`Năng suất = sản lượng : diện tích. Đổi $5\,000$ m² $= 0{,}5$ ha.`,
        r`Hộ A: $1 : 2 = 0{,}5$ tấn/ha.`,
        r`Hộ B: $8 : 0{,}5 = 16$ tấn/ha.`,
        r`So sánh: $16 : 0{,}5 = 32$.`,
        r`Kết luận: năng suất của hộ B gấp 32 lần hộ A. Đổi lại, hộ B tốn nhiều tiền thức ăn, điện, thiết bị và gặp rủi ro lớn hơn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một ao nuôi tôm thả giống rất thưa, giống chủ yếu theo nước triều vào ao, không cho ăn thêm. Đây là phương thức nuôi`,
      options: [r`thâm canh.`, r`bán thâm canh.`, r`siêu thâm canh.`, r`quảng canh.`],
      answer: 3,
      explain: r`Dựa gần như hoàn toàn vào giống và thức ăn tự nhiên, không đầu tư thêm là đặc điểm của quảng canh.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào sau đây đúng với phương thức nuôi bán thâm canh?`,
      options: [
        r`Không thả giống, chỉ dựa vào giống tự nhiên.`,
        r`Thả giống mật độ vừa phải, dùng cả thức ăn tự nhiên và thức ăn công nghiệp.`,
        r`Nuôi trong nhà màng với mật độ rất cao, nước tuần hoàn.`,
        r`Cho ăn hoàn toàn bằng cá tạp, không cải tạo ao.`,
      ],
      answer: 1,
      explain: r`Bán thâm canh nằm giữa quảng canh và thâm canh: mật độ vừa, thức ăn tự nhiên kết hợp thức ăn công nghiệp. Nuôi trong nhà màng mật độ rất cao là siêu thâm canh.`,
    },
    {
      kind: "tf",
      q: r`Một công ti nuôi tôm thẻ chân trắng trong các ao nhỏ lót bạt, có nhà màng che, thả mật độ rất cao, cho ăn hoàn toàn thức ăn công nghiệp, nước được lọc và dùng lại.`,
      statements: [
        {
          text: r`Công ti này đang nuôi theo phương thức siêu thâm canh.`,
          answer: true,
          explain: r`Mật độ rất cao, ao nhỏ lót bạt, nhà màng, nước tuần hoàn là các dấu hiệu của siêu thâm canh.`,
        },
        {
          text: r`So với quảng canh, cách nuôi này cần ít vốn hơn.`,
          answer: false,
          explain: r`Siêu thâm canh tốn nhiều vốn nhất: bạt, nhà màng, máy móc, điện, thức ăn công nghiệp.`,
        },
        {
          text: r`Nếu mất điện kéo dài, tôm trong ao dễ chết hàng loạt vì thiếu oxygen.`,
          answer: true,
          explain: r`Mật độ rất cao nên tôm dùng hết oxygen rất nhanh. Ao siêu thâm canh phụ thuộc hoàn toàn vào máy sục khí, quạt nước.`,
        },
        {
          text: r`Nuôi siêu thâm canh không tạo ra nước thải nên không cần ao xử lí.`,
          answer: false,
          explain: r`Thức ăn thừa và phân tôm tạo nhiều chất thải hữu cơ. Nuôi càng thâm canh thì càng phải xử lí nước thải, bùn thải.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một ao nuôi cá rộng 4 000 m², cả vụ thu được 6 tấn cá. Năng suất của ao là`,
      options: [r`15 tấn/ha.`, r`1,5 tấn/ha.`, r`2,4 tấn/ha.`, r`150 tấn/ha.`],
      answer: 0,
      steps: [
        r`Đổi $4\,000$ m² $= 0{,}4$ ha.`,
        r`Năng suất $= 6 : 0{,}4 = 15$ tấn/ha.`,
        r`Vậy năng suất là 15 tấn/ha. Con số 1,5 là do đổi nhầm 4 000 m² thành 4 ha; 2,4 là do nhân thay vì chia; 150 là do đổi nhầm thành 0,04 ha.`,
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao một hộ ít vốn ở vùng rừng ngập mặn nên chọn mô hình tôm - rừng (quảng canh cải tiến) thay vì phá rừng làm ao thâm canh?`,
      options: [
        r`Vì tôm nuôi quảng canh cải tiến lớn nhanh hơn tôm nuôi thâm canh.`,
        r`Vì quảng canh cải tiến cho năng suất cao nhất.`,
        r`Vì vốn ít, rủi ro thấp, vẫn có thu nhập và giữ được rừng ngập mặn.`,
        r`Vì nuôi thâm canh bị cấm ở mọi nơi.`,
      ],
      answer: 2,
      explain: r`Mô hình tôm - rừng cần ít vốn, tận dụng thức ăn tự nhiên dưới tán rừng và không phải phá rừng. Năng suất thấp hơn thâm canh nhưng phù hợp với điều kiện của hộ.`,
    },
  ],
};
