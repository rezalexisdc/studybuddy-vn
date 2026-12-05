// Công nghệ 10 (Công nghiệp), chương 1: Đánh giá công nghệ và đánh giá sản phẩm công nghệ.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Đánh giá công nghệ",
  goals: [
    r`Nêu được các tiêu chí cơ bản để đánh giá một công nghệ: hiệu quả, độ tin cậy, kinh tế, môi trường.`,
    r`Nêu được các tiêu chí đánh giá một sản phẩm công nghệ.`,
    r`Dùng bảng điểm có trọng số để so sánh và lựa chọn giữa các công nghệ, sản phẩm.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải đánh giá công nghệ?" },
    {
      type: "text",
      text: r`Cùng làm ra một loại sản phẩm thường có nhiều công nghệ khác nhau. Trước khi đầu tư, doanh nghiệp phải đánh giá để chọn công nghệ phù hợp. Người tiêu dùng cũng đánh giá sản phẩm để mua món hàng tốt và đáng tiền. Đánh giá công nghệ là xem xét, so sánh công nghệ theo những tiêu chí rõ ràng, không theo cảm tính.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Câu hỏi cần trả lời", "Ví dụ chỉ số"],
        rows: [
          ["Hiệu quả", "Công nghệ làm ra bao nhiêu sản phẩm, chất lượng thế nào?", "Năng suất, tỉ lệ sản phẩm đạt chuẩn, hiệu suất năng lượng"],
          ["Độ tin cậy", "Công nghệ có chạy ổn định, ít hỏng, kết quả lặp lại được không?", "Số lần hỏng trong một năm, thời gian dừng máy"],
          ["Kinh tế", "Tốn bao nhiêu tiền để đầu tư, vận hành, bảo dưỡng?", "Vốn đầu tư, chi phí điện, nguyên liệu, giá thành một sản phẩm"],
          ["Môi trường", "Công nghệ gây ô nhiễm, tiêu tốn tài nguyên đến đâu?", "Lượng khí thải, nước thải, chất thải rắn, tiếng ồn"],
        ],
      },
    },
    {
      type: "key",
      title: "Bốn tiêu chí đánh giá công nghệ",
      text: r`Hiệu quả, độ tin cậy, kinh tế, môi trường. Không có công nghệ nào tốt nhất về mọi mặt; phải cân nhắc tiêu chí nào quan trọng nhất với hoàn cảnh của mình.`,
    },

    { type: "heading", text: "Đánh giá sản phẩm công nghệ" },
    {
      type: "list",
      items: [
        r`Chức năng: sản phẩm làm được những gì, có đúng nhu cầu không.`,
        r`Cấu tạo, độ bền: vật liệu, độ chắc chắn, tuổi thọ.`,
        r`Tính thẩm mĩ: hình dáng, màu sắc, sự hài hoà.`,
        r`An toàn: an toàn điện, nhiệt, cơ khí cho người dùng.`,
        r`Kinh tế: giá mua, chi phí khi dùng (điện, nước, sửa chữa).`,
        r`Môi trường: tiết kiệm năng lượng, vật liệu tái chế được.`,
      ],
    },

    { type: "heading", text: "Dùng bảng điểm có trọng số" },
    {
      type: "text",
      text: r`Mỗi tiêu chí được chấm điểm (ví dụ thang 10) và gán một trọng số thể hiện mức quan trọng, tổng các trọng số bằng 100%. Điểm tổng = tổng của (điểm × trọng số). Phương án có điểm tổng cao hơn là phương án phù hợp hơn với các ưu tiên đã chọn.`,
    },
    {
      type: "example",
      q: r`Một xưởng cân nhắc hai công nghệ sơn khung xe. Bảng dưới đây cho điểm (thang 10) và trọng số mỗi tiêu chí. Xưởng nên chọn công nghệ nào?`,
      table: {
        head: ["Tiêu chí", "Trọng số", "Công nghệ A", "Công nghệ B"],
        rows: [
          ["Hiệu quả", "30%", "8", "9"],
          ["Độ tin cậy", "25%", "7", "8"],
          ["Kinh tế", "25%", "6", "5"],
          ["Môi trường", "20%", "9", "6"],
        ],
      },
      steps: [
        r`Kiểm tra trọng số: $30\% + 25\% + 25\% + 20\% = 100\%$.`,
        r`Công nghệ A: $8 \times 0{,}3 + 7 \times 0{,}25 + 6 \times 0{,}25 + 9 \times 0{,}2 = 2{,}4 + 1{,}75 + 1{,}5 + 1{,}8 = 7{,}45$.`,
        r`Công nghệ B: $9 \times 0{,}3 + 8 \times 0{,}25 + 5 \times 0{,}25 + 6 \times 0{,}2 = 2{,}7 + 2 + 1{,}25 + 1{,}2 = 7{,}15$.`,
        r`So sánh: $7{,}45 > 7{,}15$. B hiệu quả và tin cậy hơn, nhưng A rẻ hơn và sạch hơn hẳn.`,
        r`Kết luận: với các trọng số này, xưởng nên chọn công nghệ A.`,
      ],
    },
    {
      type: "text",
      text: r`Nếu đổi trọng số thì kết quả có thể đổi. Một nhà máy đặt hiệu quả lên hàng đầu sẽ cho tiêu chí đó trọng số lớn hơn. Vì vậy phải thống nhất trọng số trước khi chấm điểm.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chỉ số "số lần máy hỏng phải dừng sửa trong một năm" dùng để đánh giá tiêu chí nào của công nghệ?`,
      options: [r`Môi trường.`, r`Kinh tế.`, r`Độ tin cậy.`, r`Thẩm mĩ.`],
      answer: 2,
      explain: r`Độ tin cậy cho biết công nghệ có chạy ổn định, ít hỏng hay không. Số lần hỏng càng ít thì độ tin cậy càng cao.`,
    },
    {
      kind: "choice",
      q: r`Chấm một chiếc quạt bàn theo 5 tiêu chí có trọng số bằng nhau: chức năng 9, độ bền 8, thẩm mĩ 7, an toàn 10, giá cả 6 (thang 10). Điểm đánh giá chung của quạt là`,
      options: [r`8,0.`, r`7,5.`, r`8,5.`, r`40.`],
      answer: 0,
      steps: [
        r`Trọng số bằng nhau thì điểm chung là trung bình cộng.`,
        r`Tổng điểm: $9 + 8 + 7 + 10 + 6 = 40$.`,
        r`Trung bình: $40 : 5 = 8{,}0$. Con số 40 là tổng, chưa chia cho số tiêu chí.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một công nghệ được chấm: hiệu quả 6, độ tin cậy 8, kinh tế 9, môi trường 7 với trọng số lần lượt 40%, 20%, 20%, 20%. Điểm tổng là`,
      options: [r`7,5.`, r`7,0.`, r`7,6.`, r`7,2.`],
      answer: 3,
      steps: [
        r`$6 \times 0{,}4 = 2{,}4$.`,
        r`$8 \times 0{,}2 = 1{,}6$; $9 \times 0{,}2 = 1{,}8$; $7 \times 0{,}2 = 1{,}4$.`,
        r`Tổng: $2{,}4 + 1{,}6 + 1{,}8 + 1{,}4 = 7{,}2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Gia đình Lan chọn giữa nồi cơm điện X (giá 600 nghìn đồng, công suất 700 W, bảo hành 1 năm) và nồi Y (giá 900 nghìn đồng, công suất 500 W, bảo hành 2 năm, nấu được cháo, hấp).`,
      statements: [
        {
          text: r`Giá mua và tiền điện khi dùng đều thuộc tiêu chí kinh tế.`,
          answer: true,
          explain: r`Tiêu chí kinh tế tính cả chi phí ban đầu và chi phí trong lúc sử dụng.`,
        },
        {
          text: r`Nồi Y có nhiều chức năng hơn nồi X.`,
          answer: true,
          explain: r`Nồi Y nấu cơm, nấu cháo và hấp, còn nồi X chỉ được nêu là nấu cơm.`,
        },
        {
          text: r`Chỉ cần so sánh giá mua là biết nồi nào tốt hơn.`,
          answer: false,
          explain: r`Đánh giá sản phẩm phải xét nhiều tiêu chí: chức năng, độ bền, an toàn, chi phí khi dùng, môi trường. Nồi rẻ hơn chưa chắc phù hợp hơn.`,
        },
        {
          text: r`Thời gian bảo hành dài hơn cho thấy nồi X được nhà sản xuất tin tưởng về độ bền hơn nồi Y.`,
          answer: false,
          explain: r`Nồi Y mới là nồi được bảo hành lâu hơn (2 năm so với 1 năm).`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khi đánh giá một công nghệ theo tiêu chí môi trường, câu hỏi nào phù hợp nhất?`,
      options: [
        r`Công nghệ tạo ra bao nhiêu sản phẩm mỗi giờ?`,
        r`Công nghệ thải ra bao nhiêu khí thải, nước thải, chất thải rắn?`,
        r`Công nhân cần học bao lâu để vận hành được?`,
        r`Máy móc có màu sắc đẹp không?`,
      ],
      answer: 1,
      explain: r`Tiêu chí môi trường xét mức gây ô nhiễm và tiêu tốn tài nguyên. Năng suất thuộc tiêu chí hiệu quả.`,
    },
  ],
};
