// GDKTPL 12, Tăng trưởng và phát triển kinh tế: Tăng trưởng và phát triển kinh tế.
const r = String.raw;

export default {
  title: "Tăng trưởng và phát triển kinh tế",
  goals: [
    r`Nêu được khái niệm tăng trưởng kinh tế, phát triển kinh tế và các chỉ tiêu đo từng khái niệm.`,
    r`Tính được tốc độ tăng trưởng, GDP bình quân đầu người, GNI từ số liệu cho sẵn.`,
    r`Phân biệt được tăng trưởng kinh tế với phát triển kinh tế và phát triển bền vững.`,
    r`Giải thích được vai trò của tăng trưởng và phát triển kinh tế.`,
  ],
  blocks: [
    { type: "heading", text: "Tăng trưởng kinh tế" },
    {
      type: "key",
      title: "Tăng trưởng kinh tế",
      text: r`Tăng trưởng kinh tế là sự tăng lên về quy mô sản lượng của nền kinh tế trong một thời kì nhất định (thường là một năm) so với thời kì gốc. Nó trả lời câu hỏi: nền kinh tế làm ra nhiều hơn trước bao nhiêu?`,
    },
    { type: "text", text: r`Tăng trưởng kinh tế được đo bằng bốn chỉ tiêu.` },
    {
      type: "table",
      table: {
        head: ["Chỉ tiêu", "Đo cái gì", "Cho biết"],
        rows: [
          [r`GDP (tổng sản phẩm quốc nội)`, r`Giá trị hàng hoá, dịch vụ cuối cùng làm ra trong lãnh thổ một nước, trong một thời kì`, r`Quy mô nền kinh tế tính theo lãnh thổ`],
          [r`GNI (tổng thu nhập quốc dân)`, r`Tổng thu nhập do công dân một nước tạo ra, ở trong nước và ở nước ngoài, trong một thời kì`, r`Thu nhập tính theo quốc tịch`],
          [r`GDP bình quân đầu người`, r`GDP chia cho dân số trung bình`, r`Mỗi người dân làm ra bình quân bao nhiêu`],
          [r`GNI bình quân đầu người`, r`GNI chia cho dân số trung bình`, r`Mức thu nhập bình quân, dùng để xếp nhóm nước thu nhập thấp, trung bình, cao`],
        ],
      },
    },
    {
      type: "key",
      title: "Ba công thức cần nhớ",
      text: r`Tốc độ tăng trưởng: $g = \dfrac{GDP_1 - GDP_0}{GDP_0} \times 100\%$, với $GDP_1$ là GDP năm nay, $GDP_0$ là GDP năm trước (tính theo giá so sánh). GDP bình quân đầu người = GDP chia cho dân số trung bình. GNI = GDP + thu nhập từ nước ngoài chuyển về − thu nhập trả cho nước ngoài.`,
    },
    {
      type: "example",
      q: r`Quốc gia X có GDP (giá so sánh) năm 2024 là 400 tỉ USD, năm 2025 là 426 tỉ USD. Dân số trung bình năm 2025 là 50 triệu người. Tính tốc độ tăng trưởng năm 2025 và GDP bình quân đầu người năm 2025.`,
      steps: [
        r`Phần GDP tăng thêm: $426 - 400 = 26$ (tỉ USD).`,
        r`Tốc độ tăng trưởng: $\dfrac{26}{400} \times 100\% = 6{,}5\%$. Nhớ chia cho GDP năm trước, không chia cho GDP năm nay.`,
        r`GDP bình quân đầu người: 426 tỉ USD chia cho 50 triệu người, tức $\dfrac{426\,000}{50} = 8\,520$ USD/người.`,
        r`Kết luận: năm 2025 quốc gia X tăng trưởng 6,5%, GDP bình quân đầu người là 8 520 USD.`,
      ],
    },
    { type: "heading", text: "Phát triển kinh tế" },
    {
      type: "key",
      title: "Phát triển kinh tế = ba nội dung",
      text: r`Phát triển kinh tế là sự tăng tiến về mọi mặt của nền kinh tế, gồm: (1) tăng trưởng kinh tế, (2) chuyển dịch cơ cấu kinh tế theo hướng tiến bộ, (3) tiến bộ xã hội. Thiếu một trong ba thì chưa gọi là phát triển kinh tế.`,
    },
    {
      type: "list",
      items: [
        r`Chuyển dịch cơ cấu kinh tế theo hướng tiến bộ: tỉ trọng công nghiệp và dịch vụ trong GDP tăng, tỉ trọng nông nghiệp giảm; lao động chuyển dần sang các ngành có năng suất cao hơn.`,
        r`Tiến bộ xã hội: đời sống người dân tốt lên, thể hiện ở chỉ số phát triển con người, mức độ bình đẳng về thu nhập và tỉ lệ nghèo.`,
      ],
    },
    { type: "text", text: r`Ba chỉ tiêu về tiến bộ xã hội hay gặp trong đề thi:` },
    {
      type: "table",
      table: {
        head: ["Chỉ tiêu", "Ý nghĩa", "Cách đọc"],
        rows: [
          [r`HDI (chỉ số phát triển con người)`, r`Tổng hợp ba mặt: sức khoẻ (tuổi thọ), giáo dục (số năm đi học), thu nhập (GNI bình quân đầu người)`, r`Từ 0 đến 1. Càng gần 1, con người càng phát triển`],
          [r`Hệ số Gini`, r`Mức độ bất bình đẳng trong phân phối thu nhập`, r`Từ 0 đến 1. Càng gần 0 càng bình đẳng, càng gần 1 càng bất bình đẳng`],
          [r`Tỉ lệ nghèo đa chiều`, r`Tỉ lệ hộ vừa thiếu thu nhập, vừa thiếu các dịch vụ xã hội cơ bản (y tế, giáo dục, nhà ở, nước sạch, thông tin, việc làm)`, r`Càng giảm càng tốt`],
        ],
      },
    },
    { type: "heading", text: "Vai trò" },
    {
      type: "list",
      items: [
        r`Tăng trưởng kinh tế tạo ra của cải để nâng mức sống, tạo việc làm, giảm nghèo; tăng thu ngân sách để chi cho giáo dục, y tế, quốc phòng, an ninh; giúp đất nước tránh tụt hậu.`,
        r`Phát triển kinh tế làm cho thành quả tăng trưởng đến được với người dân: cơ cấu kinh tế hiện đại hơn, con người được học hành, chăm sóc sức khoẻ, xã hội công bằng và ổn định hơn.`,
      ],
    },
    { type: "heading", text: "Tăng trưởng, phát triển và phát triển bền vững" },
    {
      type: "text",
      text: r`Tăng trưởng kinh tế là điều kiện cần, là nội dung đầu tiên của phát triển kinh tế, nhưng chưa đủ. Một nước có thể tăng trưởng nhanh mà cơ cấu kinh tế vẫn lạc hậu, khoảng cách giàu nghèo rộng ra. Khi đó có tăng trưởng nhưng chưa có phát triển.`,
    },
    {
      type: "key",
      title: "Phát triển bền vững",
      text: r`Phát triển bền vững là phát triển đáp ứng nhu cầu của thế hệ hiện tại mà không làm hại khả năng đáp ứng nhu cầu của các thế hệ sau. Nó kết hợp hài hoà ba mặt: tăng trưởng kinh tế, tiến bộ và công bằng xã hội, bảo vệ môi trường.`,
    },
    {
      type: "text",
      text: r`Tăng trưởng và phát triển kinh tế tạo nguồn lực để giải quyết các vấn đề xã hội và môi trường. Ngược lại, xã hội ổn định và môi trường được giữ gìn thì tăng trưởng mới kéo dài được.`,
    },
    {
      type: "example",
      q: r`Tỉnh H tăng trưởng trên 9% mỗi năm nhờ khai thác khoáng sản thô để bán. Sau 5 năm, khai khoáng vẫn chiếm phần lớn nền kinh tế của tỉnh, nhiều con sông bị ô nhiễm nặng, tỉ lệ nghèo đa chiều gần như không giảm. Nhận xét về tăng trưởng và phát triển của tỉnh H.`,
      steps: [
        r`Về sản lượng: kinh tế tỉnh tăng trên 9% mỗi năm, nên tỉnh H có tăng trưởng kinh tế, mức tăng cao.`,
        r`Về cơ cấu: tỉnh vẫn dựa vào khai thác tài nguyên thô, cơ cấu kinh tế chưa chuyển dịch theo hướng tiến bộ.`,
        r`Về xã hội: tỉ lệ nghèo đa chiều gần như không giảm, người dân chưa được hưởng thành quả tăng trưởng.`,
        r`Về môi trường: sông ô nhiễm, tài nguyên cạn dần, thế hệ sau chịu thiệt.`,
        r`Kết luận: tỉnh H có tăng trưởng kinh tế nhưng chưa đạt phát triển kinh tế, càng chưa phải phát triển bền vững.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`GDP tính theo lãnh thổ (ai làm ra trong nước cũng tính). GNI tính theo quốc tịch (công dân nước đó làm ra, ở đâu cũng tính).`,
        r`Tăng trưởng chỉ nói về lượng. Phát triển nói cả lượng và chất.`,
        r`Gini tăng là xấu đi (bất bình đẳng hơn). HDI tăng là tốt lên.`,
        r`GDP lớn chưa chắc dân giàu: phải xem GDP hoặc GNI bình quân đầu người.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chỉ số phát triển con người (HDI) được tổng hợp từ ba mặt nào?`,
      options: [
        r`Sức khoẻ, giáo dục, thu nhập.`,
        r`Xuất khẩu, nhập khẩu, đầu tư.`,
        r`Nông nghiệp, công nghiệp, dịch vụ.`,
        r`Kinh tế, quốc phòng, an ninh.`,
      ],
      answer: 0,
      explain: r`HDI đo sự phát triển của con người qua ba mặt: sức khoẻ (tuổi thọ), giáo dục (số năm đi học) và thu nhập (GNI bình quân đầu người). Ba phương án còn lại là các hoạt động hay các ngành của nền kinh tế, không phải thành phần của HDI.`,
    },
    {
      kind: "choice",
      q: r`GDP (giá so sánh) của quốc gia Y năm 2024 là 250 tỉ USD, năm 2025 là 265 tỉ USD. Tốc độ tăng trưởng kinh tế của Y năm 2025 là bao nhiêu?`,
      options: [r`5,7%.`, r`15%.`, r`6%.`, r`6,5%.`],
      answer: 2,
      steps: [
        r`GDP tăng thêm: $265 - 250 = 15$ (tỉ USD).`,
        r`Chia cho GDP năm trước (năm 2024): $\dfrac{15}{250} = 0{,}06$.`,
        r`Đổi ra phần trăm: 6%. Nếu chia nhầm cho 265 sẽ ra khoảng 5,7%; còn 15 là số tỉ USD tăng thêm, không phải số phần trăm.`,
        r`Vậy tốc độ tăng trưởng năm 2025 là 6%.`,
      ],
    },
    {
      kind: "choice",
      q: r`Năm 2025, GDP của quốc gia K là 500 tỉ USD. Công dân và doanh nghiệp của K nhận 30 tỉ USD thu nhập từ nước ngoài chuyển về. Thu nhập mà K phải trả cho người nước ngoài và doanh nghiệp nước ngoài là 45 tỉ USD. GNI của K năm 2025 là bao nhiêu?`,
      options: [r`515 tỉ USD.`, r`575 tỉ USD.`, r`455 tỉ USD.`, r`485 tỉ USD.`],
      answer: 3,
      steps: [
        r`GNI tính theo quốc tịch: lấy GDP, cộng thu nhập công dân nước đó nhận từ nước ngoài, trừ thu nhập trả cho nước ngoài.`,
        r`Thay số: $500 + 30 - 45$.`,
        r`Kết quả: 485 tỉ USD.`,
        r`GNI của K nhỏ hơn GDP vì phần trả ra nước ngoài (45) lớn hơn phần nhận về (30).`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Trong giai đoạn 2020-2025, GDP của quốc gia M tăng bình quân 7% mỗi năm. Tỉ trọng nông nghiệp trong GDP giảm từ 20% xuống 14%, tỉ trọng công nghiệp và dịch vụ tăng tương ứng. HDI tăng từ 0,70 lên 0,74. Tỉ lệ nghèo đa chiều giảm từ 9% xuống 5%. Hệ số Gini tăng từ 0,36 lên 0,41. Chất lượng không khí ở các thành phố lớn xấu đi rõ rệt.`,
      statements: [
        {
          text: r`Trong giai đoạn này, quốc gia M có tăng trưởng kinh tế.`,
          answer: true,
          explain: r`GDP tăng bình quân 7% mỗi năm, tức sản lượng của nền kinh tế tăng lên. Đó chính là tăng trưởng kinh tế.`,
        },
        {
          text: r`Cơ cấu kinh tế của M chuyển dịch theo hướng tiến bộ.`,
          answer: true,
          explain: r`Tỉ trọng nông nghiệp giảm (20% xuống 14%), tỉ trọng công nghiệp và dịch vụ tăng. Đây là hướng chuyển dịch tiến bộ.`,
        },
        {
          text: r`Hệ số Gini tăng từ 0,36 lên 0,41 cho thấy thu nhập ở M được phân phối bình đẳng hơn.`,
          answer: false,
          explain: r`Gini càng gần 1 thì càng bất bình đẳng. Gini tăng nghĩa là khoảng cách thu nhập rộng ra, không phải bình đẳng hơn.`,
        },
        {
          text: r`Chỉ cần GDP tăng 7% mỗi năm là đủ để kết luận M đã phát triển bền vững.`,
          answer: false,
          steps: [
            r`Phát triển bền vững đòi hỏi hài hoà ba mặt: kinh tế, xã hội, môi trường.`,
            r`Ở M, kinh tế tăng tốt nhưng bất bình đẳng thu nhập tăng (Gini tăng) và không khí ô nhiễm hơn.`,
            r`Vậy chỉ dựa vào GDP thì chưa thể kết luận M phát triển bền vững. Nhận định sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Hai quốc gia P và Q có cùng tốc độ tăng trưởng GDP 6% mỗi năm trong 10 năm. Ở P, tỉ trọng công nghiệp và dịch vụ tăng dần, HDI tăng, tỉ lệ nghèo đa chiều giảm mạnh. Ở Q, cơ cấu kinh tế gần như không đổi, HDI và tỉ lệ nghèo đa chiều không cải thiện. Nhận định nào đúng?`,
      options: [
        r`Cả hai nước đều chỉ có tăng trưởng, chưa nước nào có phát triển kinh tế.`,
        r`P có phát triển kinh tế; Q mới chỉ có tăng trưởng kinh tế.`,
        r`Q phát triển kinh tế tốt hơn P vì giữ được cơ cấu kinh tế ổn định.`,
        r`Hai nước phát triển kinh tế như nhau vì tốc độ tăng GDP bằng nhau.`,
      ],
      answer: 1,
      steps: [
        r`Cả P và Q đều tăng GDP 6% mỗi năm, nên cả hai đều có tăng trưởng kinh tế.`,
        r`Phát triển kinh tế cần thêm hai nội dung: cơ cấu kinh tế chuyển dịch theo hướng tiến bộ và tiến bộ xã hội.`,
        r`P có cả hai (công nghiệp, dịch vụ tăng tỉ trọng; HDI tăng; nghèo giảm). Q không có nội dung nào.`,
        r`Vậy P có phát triển kinh tế, Q mới chỉ có tăng trưởng kinh tế.`,
      ],
    },
  ],
};
