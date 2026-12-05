// Công nghệ 12 (Nông nghiệp), chương 3: Thực trạng trồng, chăm sóc, bảo vệ và khai thác rừng.
// Số liệu trong ví dụ và câu hỏi là của địa phương giả định; mọi phép tính đã được kiểm tra bằng script riêng.
const r = String.raw;

export default {
  title: "Thực trạng trồng, chăm sóc, bảo vệ và khai thác rừng",
  goals: [
    r`Mô tả được những nét chính về thực trạng trồng, chăm sóc, bảo vệ và khai thác rừng ở Việt Nam.`,
    r`Chỉ ra được kết quả đạt được, hạn chế còn tồn tại và hướng khắc phục.`,
    r`Đọc được bảng số liệu về rừng của một địa phương và tính được năng suất rừng trồng.`,
  ],
  blocks: [
    { type: "heading", text: "Nhìn lại một chặng đường" },
    {
      type: "text",
      text: r`Trong nửa sau thế kỉ XX, rừng nước ta bị mất rất nhiều do chiến tranh, khai thác quá mức và phá rừng lấy đất sản xuất. Từ những năm 1990, Nhà nước thực hiện nhiều chương trình lớn về trồng và bảo vệ rừng, như Chương trình 327 phủ xanh đất trống đồi núi trọc và Dự án trồng mới 5 triệu ha rừng. Nhờ đó diện tích rừng tăng trở lại; hiện nay tỉ lệ che phủ rừng của cả nước khoảng hơn 40%.`,
    },
    {
      type: "key",
      title: "Ý chính",
      text: r`Diện tích rừng đã tăng, chủ yếu nhờ rừng trồng. Nhưng chất lượng rừng tự nhiên còn thấp và rừng trồng chủ yếu là gỗ nhỏ, giá trị chưa cao. Thách thức hiện nay là nâng chất lượng chứ không chỉ tăng diện tích.`,
    },

    { type: "heading", text: "Thực trạng từng hoạt động" },
    {
      type: "table",
      table: {
        head: ["Hoạt động", "Kết quả đạt được", "Hạn chế còn tồn tại"],
        rows: [
          ["Trồng rừng", "Mỗi năm trồng được nhiều rừng mới; nhiều vùng đồi trọc đã được phủ xanh; đã có giống keo, bạch đàn năng suất cao, cây nuôi cấy mô", "Rừng trồng phần lớn là keo, bạch đàn trồng thuần loài, chu kì ngắn, gỗ nhỏ chủ yếu làm dăm, giấy; ở nhiều nơi giống chưa tốt, năng suất thấp"],
          ["Chăm sóc rừng", "Nhiều doanh nghiệp, hộ gia đình đã thâm canh: bón phân, tỉa cành, tỉa thưa để nuôi gỗ lớn", "Nhiều hộ thiếu vốn, chăm sóc sơ sài; rừng phòng hộ, rừng tự nhiên nghèo ít được nuôi dưỡng, làm giàu"],
          ["Bảo vệ rừng", "Rừng đã được giao cho chủ cụ thể; có chính sách khoán bảo vệ rừng, chi trả dịch vụ môi trường rừng; ứng dụng ảnh vệ tinh theo dõi mất rừng và cảnh báo cháy", "Vẫn còn cháy rừng, chặt phá, lấn chiếm đất rừng, săn bắt động vật hoang dã; lực lượng bảo vệ ở nhiều nơi còn mỏng"],
          ["Khai thác rừng", "Nhà nước đã dừng khai thác chính gỗ rừng tự nhiên; gỗ cho chế biến chủ yếu lấy từ rừng trồng và gỗ nhập khẩu hợp pháp; diện tích rừng có chứng chỉ quản lí bền vững tăng", "Còn khai thác trái phép; ở rừng trồng hay khai thác sớm khi cây còn nhỏ; nhiều nơi khai thác thủ công, lãng phí, gây xói mòn"],
        ],
      },
    },

    { type: "heading", text: "Hướng khắc phục" },
    {
      type: "list",
      items: [
        r`Trồng rừng gỗ lớn, kéo dài chu kì kinh doanh, dùng giống tốt; trồng hỗn giao, tăng cây bản địa ở rừng phòng hộ.`,
        r`Đầu tư chăm sóc, nuôi dưỡng, làm giàu rừng tự nhiên nghèo.`,
        r`Tăng cường bảo vệ: phòng cháy chữa cháy, kiểm soát nguồn gốc gỗ, xử lí nghiêm vi phạm, giúp người dân sống được bằng nghề rừng.`,
        r`Khai thác đúng kĩ thuật, trồng lại ngay sau khai thác, mở rộng chứng chỉ quản lí rừng bền vững.`,
      ],
    },

    { type: "heading", text: "Năng suất rừng trồng" },
    {
      type: "key",
      title: "Công thức",
      text: r`Trữ lượng gỗ là tổng thể tích gỗ của rừng, tính bằng m³ trên 1 ha. Năng suất bình quân năm (m³/ha/năm) = trữ lượng lúc khai thác (m³/ha) : tuổi rừng (năm). Năng suất này cho biết mỗi năm 1 ha rừng tạo ra bao nhiêu m³ gỗ.`,
    },
    {
      type: "example",
      q: r`Hai lô rừng keo cùng loại đất. Lô A dùng giống thường, chăm sóc sơ sài, khai thác lúc 6 tuổi được 72 m³/ha. Lô B dùng giống nuôi cấy mô, chăm sóc kĩ, khai thác lúc 6 tuổi được 120 m³/ha. So sánh năng suất bình quân năm của hai lô.`,
      steps: [
        r`Lô A: $72 : 6 = 12$ m³/ha/năm.`,
        r`Lô B: $120 : 6 = 20$ m³/ha/năm.`,
        r`Chênh lệch: $20 - 12 = 8$ m³/ha/năm; lô B gấp $20 : 12 \approx 1{,}67$ lần lô A.`,
        r`Kết luận: giống tốt và chăm sóc kĩ giúp năng suất tăng rõ rệt. Đây là lí do phải cải thiện giống và đầu tư chăm sóc rừng trồng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhận định nào đúng về thực trạng rừng nước ta hiện nay?`,
      options: [
        r`Diện tích rừng giảm liên tục từ những năm 1990 đến nay.`,
        r`Rừng trồng chủ yếu là cây gỗ lớn, chu kì dài.`,
        r`Gỗ cho chế biến chủ yếu được khai thác từ rừng tự nhiên.`,
        r`Diện tích rừng đã tăng trở lại nhưng chất lượng rừng còn nhiều hạn chế.`,
      ],
      answer: 3,
      explain: r`Nhờ các chương trình trồng rừng, diện tích rừng tăng trở lại. Tuy vậy rừng tự nhiên giàu còn ít, rừng trồng chủ yếu gỗ nhỏ chu kì ngắn. Khai thác chính gỗ rừng tự nhiên đã dừng.`,
    },
    {
      kind: "choice",
      q: r`Hạn chế lớn của rừng trồng keo, bạch đàn chu kì ngắn ở nhiều nơi là`,
      options: [
        r`gỗ nhỏ, chủ yếu làm dăm, giấy nên giá trị thấp.`,
        r`cây không sống được ở nước ta.`,
        r`không thể khai thác được.`,
        r`bị pháp luật cấm trồng.`,
      ],
      answer: 0,
      explain: r`Keo, bạch đàn mọc nhanh, hợp với nhiều vùng. Nhưng khai thác sớm thì gỗ nhỏ, chỉ bán làm dăm, giấy. Nuôi thành gỗ lớn thì bán được làm đồ gỗ với giá cao hơn.`,
    },
    {
      kind: "choice",
      q: r`Một lô rừng keo khai thác lúc 8 tuổi có trữ lượng 168 m³/ha. Năng suất bình quân năm của lô rừng là`,
      options: [r`1 344 m³/ha/năm.`, r`16 m³/ha/năm.`, r`21 m³/ha/năm.`, r`160 m³/ha/năm.`],
      answer: 2,
      steps: [
        r`Năng suất bình quân năm = trữ lượng : tuổi.`,
        r`$168 : 8 = 21$ m³/ha/năm.`,
        r`Vậy đáp án là 21 m³/ha/năm. Con số 1 344 là do nhân thay vì chia.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bảng sau ghi số liệu về rừng của tỉnh Z (tỉnh giả định), tổng diện tích tự nhiên 500 000 ha.`,
      table: {
        head: ["Năm", "Rừng tự nhiên (ha)", "Rừng trồng (ha)"],
        rows: [
          ["2015", "150 000", "40 000"],
          ["2025", "145 000", "70 000"],
        ],
      },
      statements: [
        {
          text: r`Tỉ lệ che phủ rừng năm 2015 là 38%.`,
          answer: true,
          steps: [
            r`Diện tích có rừng năm 2015: $150\,000 + 40\,000 = 190\,000$ ha.`,
            r`Tỉ lệ che phủ: $190\,000 : 500\,000 \times 100 = 38\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Tỉ lệ che phủ rừng năm 2025 là 45%.`,
          answer: false,
          steps: [
            r`Diện tích có rừng năm 2025: $145\,000 + 70\,000 = 215\,000$ ha.`,
            r`Tỉ lệ che phủ: $215\,000 : 500\,000 \times 100 = 43\%$, không phải 45%. Phát biểu sai.`,
          ],
        },
        {
          text: r`Tổng diện tích rừng tăng là nhờ rừng trồng, còn rừng tự nhiên giảm.`,
          answer: true,
          steps: [
            r`Rừng trồng tăng: $70\,000 - 40\,000 = 30\,000$ ha.`,
            r`Rừng tự nhiên giảm: $150\,000 - 145\,000 = 5\,000$ ha.`,
            r`Tổng tăng $30\,000 - 5\,000 = 25\,000$ ha, hoàn toàn nhờ rừng trồng. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Vì tổng diện tích rừng tăng nên tỉnh không cần quan tâm đến việc rừng tự nhiên giảm.`,
          answer: false,
          explain: r`Rừng trồng thuần loài không thay được rừng tự nhiên về đa dạng sinh học và khả năng phòng hộ. Rừng tự nhiên giảm là dấu hiệu phải tăng cường bảo vệ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Hướng nào giúp nâng giá trị rừng trồng sản xuất?`,
      options: [
        r`Khai thác rừng keo khi cây mới 2 - 3 tuổi.`,
        r`Trồng rừng gỗ lớn bằng giống tốt, chăm sóc, tỉa thưa và kéo dài chu kì.`,
        r`Không chăm sóc để giảm chi phí.`,
        r`Chặt rừng tự nhiên để mở rộng rừng trồng.`,
      ],
      answer: 1,
      explain: r`Gỗ lớn bán được giá cao hơn nhiều so với gỗ dăm. Giống tốt và chăm sóc kĩ làm tăng năng suất. Chặt rừng tự nhiên để trồng rừng là vi phạm và làm mất đa dạng sinh học.`,
    },
  ],
};
