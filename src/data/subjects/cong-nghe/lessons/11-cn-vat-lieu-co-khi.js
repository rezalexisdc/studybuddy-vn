// Công nghệ 11 (Công nghiệp), chương 2: Tổng quan về vật liệu cơ khí.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Tổng quan về vật liệu cơ khí",
  goals: [
    r`Nêu được khái niệm vật liệu cơ khí và cách phân loại vật liệu cơ khí.`,
    r`Giải thích được các tính chất cơ học: độ bền, độ cứng, độ dẻo, độ dai.`,
    r`Tính được giới hạn bền và độ giãn dài tương đối từ số liệu thử kéo đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Vật liệu cơ khí là gì?" },
    {
      type: "text",
      text: r`Vật liệu cơ khí là những vật liệu dùng để chế tạo chi tiết máy, dụng cụ, kết cấu. Chọn đúng vật liệu thì chi tiết bền, nhẹ, rẻ và dễ gia công. Chọn sai thì chi tiết nhanh mòn, gãy hoặc quá đắt.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Ví dụ"],
        rows: [
          ["Kim loại đen (sắt và hợp kim của sắt)", "Gang, thép"],
          ["Kim loại màu và hợp kim của chúng", "Nhôm, đồng, kẽm, thiếc, đồng thau, hợp kim nhôm"],
          ["Vật liệu phi kim loại", "Chất dẻo (polymer), cao su, gốm, thuỷ tinh, gỗ"],
          ["Vật liệu composite", "Nhựa cốt sợi thuỷ tinh, nhựa cốt sợi carbon, bê tông cốt thép"],
          ["Vật liệu mới", "Vật liệu nano, vật liệu thông minh"],
        ],
      },
    },

    { type: "heading", text: "Bốn nhóm tính chất" },
    {
      type: "list",
      items: [
        r`Tính chất cơ học: vật liệu chống lại lực bên ngoài ra sao (bền, cứng, dẻo, dai).`,
        r`Tính chất vật lí: khối lượng riêng, nhiệt độ nóng chảy, khả năng dẫn điện, dẫn nhiệt, từ tính.`,
        r`Tính chất hoá học: khả năng chống ăn mòn, chống oxi hoá trong không khí, nước, axit, muối.`,
        r`Tính chất công nghệ: dễ hay khó đúc, rèn, hàn, cắt gọt.`,
      ],
    },

    { type: "heading", text: "Tính chất cơ học" },
    {
      type: "table",
      table: {
        head: ["Tính chất", "Ý nghĩa", "Cách đánh giá thường gặp"],
        rows: [
          ["Độ bền", "Khả năng chống lại biến dạng dẻo hoặc phá huỷ khi chịu lực", r`Giới hạn bền $\sigma_b$ (N/mm²)`],
          ["Độ cứng", "Khả năng chống lại biến dạng dẻo ở lớp bề mặt khi có vật cứng hơn ấn vào", "Đơn vị độ cứng Brinell (HB), Rockwell (HRC), Vickers (HV)"],
          ["Độ dẻo", "Khả năng biến dạng dẻo (bị kéo dài, uốn cong) mà không bị đứt, gãy", r`Độ giãn dài tương đối $\delta$ (%)`],
          ["Độ dai", "Khả năng chịu va đập, hấp thụ năng lượng mà không bị vỡ", "Thử va đập"],
        ],
      },
    },
    {
      type: "key",
      title: "Hai công thức của phép thử kéo",
      text: r`Kéo một mẫu vật liệu đến khi đứt. Giới hạn bền: $\sigma_b = \dfrac{F_{max}}{A}$, với $F_{max}$ là lực lớn nhất (N), $A$ là diện tích tiết diện ban đầu (mm²), kết quả tính bằng N/mm². Độ giãn dài tương đối: $\delta = \dfrac{L_1 - L_0}{L_0} \times 100\%$, với $L_0$ là chiều dài ban đầu, $L_1$ là chiều dài sau khi đứt.`,
    },
    {
      type: "text",
      text: r`$\sigma_b$ càng lớn thì vật liệu càng bền. $\delta$ càng lớn thì vật liệu càng dẻo. Vật liệu giòn như gang hay thuỷ tinh có $\delta$ rất nhỏ: gần như không giãn ra trước khi gãy. Cứng chưa chắc đã dai: thuỷ tinh rất cứng nhưng va mạnh là vỡ.`,
    },
    {
      type: "example",
      q: r`Một mẫu thép hình trụ có tiết diện $A = 50$ mm², dài $L_0 = 100$ mm. Khi thử kéo, lực lớn nhất trước khi đứt là $F_{max} = 21\,000$ N. Ghép hai nửa mẫu lại, đo được chiều dài $L_1 = 124$ mm. Tính giới hạn bền và độ giãn dài tương đối.`,
      steps: [
        r`Giới hạn bền: $\sigma_b = \dfrac{F_{max}}{A} = \dfrac{21\,000}{50}$.`,
        r`$\sigma_b = 420$ N/mm².`,
        r`Phần dài thêm: $L_1 - L_0 = 124 - 100 = 24$ mm.`,
        r`Độ giãn dài tương đối: $\delta = \dfrac{24}{100} \times 100\% = 24\%$.`,
        r`Kết luận: $\sigma_b = 420$ N/mm², $\delta = 24\%$. Mẫu thép này vừa khá bền vừa khá dẻo.`,
      ],
    },
    {
      type: "example",
      q: r`Cần chọn vật liệu cho ba thứ: mũi khoan, dây điện trong nhà, búa đóng đinh. Tính chất nào quan trọng nhất với mỗi thứ?`,
      steps: [
        r`Mũi khoan phải xuyên vào vật liệu khác mà không bị mòn: cần độ cứng cao.`,
        r`Dây điện cần dẫn điện tốt (tính chất vật lí) và đủ dẻo để uốn theo tường mà không đứt.`,
        r`Đầu búa chịu va đập liên tục: cần độ dai và độ cứng ở mặt đầu búa để không vỡ, không bẹp.`,
        r`Kết luận: mũi khoan cần cứng, dây điện cần dẫn điện tốt và dẻo, búa cần dai và cứng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khả năng chống lại biến dạng dẻo ở lớp bề mặt khi có vật cứng hơn ấn vào gọi là`,
      options: [r`độ bền.`, r`độ dẻo.`, r`độ cứng.`, r`độ dai.`],
      answer: 2,
      explain: r`Đó là định nghĩa độ cứng, đo bằng HB, HRC hoặc HV. Độ bền nói về cả chi tiết chống biến dạng, phá huỷ; độ dẻo là khả năng biến dạng mà không đứt; độ dai là khả năng chịu va đập.`,
    },
    {
      kind: "choice",
      q: r`Một mẫu vật liệu có tiết diện 20 mm², bị đứt khi lực kéo đạt 7 000 N. Giới hạn bền của vật liệu là`,
      options: [r`350 N/mm².`, r`140 000 N/mm².`, r`35 N/mm².`, r`0,35 N/mm².`],
      answer: 0,
      steps: [
        r`$\sigma_b = \dfrac{F_{max}}{A} = \dfrac{7\,000}{20}$.`,
        r`$\sigma_b = 350$ N/mm². Con số 140 000 là do nhân thay vì chia.`,
      ],
    },
    {
      kind: "choice",
      q: r`Mẫu thử dài 80 mm, sau khi kéo đứt dài 92 mm. Độ giãn dài tương đối là`,
      options: [r`12%.`, r`13%.`, r`87%.`, r`15%.`],
      answer: 3,
      steps: [
        r`Phần dài thêm: $92 - 80 = 12$ mm.`,
        r`$\delta = \dfrac{12}{80} \times 100\% = 15\%$.`,
        r`Đáp án 15%. Con số 12% là lấy phần dài thêm (mm) coi như phần trăm, quên chia cho 80.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nhận định về tính chất của vật liệu cơ khí.`,
      statements: [
        {
          text: r`Khả năng dẫn điện, dẫn nhiệt thuộc tính chất vật lí của vật liệu.`,
          answer: true,
          explain: r`Tính chất vật lí gồm khối lượng riêng, nhiệt độ nóng chảy, dẫn điện, dẫn nhiệt, từ tính.`,
        },
        {
          text: r`Vật liệu càng cứng thì chắc chắn càng chịu va đập tốt.`,
          answer: false,
          explain: r`Nhiều vật liệu rất cứng nhưng giòn, như thuỷ tinh, gốm, gang trắng. Chịu va đập là độ dai, không phải độ cứng.`,
        },
        {
          text: r`Khả năng chống gỉ trong không khí ẩm thuộc tính chất hoá học.`,
          answer: true,
          explain: r`Gỉ là phản ứng hoá học của kim loại với oxygen và hơi nước, nên chống gỉ là tính chất hoá học.`,
        },
        {
          text: r`Độ giãn dài tương đối càng nhỏ thì vật liệu càng dẻo.`,
          answer: false,
          explain: r`Ngược lại: $\delta$ càng lớn thì vật liệu càng dẻo. Vật liệu giòn có $\delta$ rất nhỏ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Tính chất "dễ hàn, dễ cắt gọt" của một loại thép thuộc nhóm tính chất nào?`,
      options: [r`Tính chất cơ học.`, r`Tính chất công nghệ.`, r`Tính chất hoá học.`, r`Tính chất vật lí.`],
      answer: 1,
      explain: r`Tính chất công nghệ cho biết vật liệu dễ hay khó gia công bằng các phương pháp đúc, rèn, hàn, cắt gọt.`,
    },
  ],
};
