// Công nghệ 12 (Công nghiệp), chương 8: Mạch tổ hợp và mạch dãy.
// Mọi bảng chân lí và trạng thái trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const ALARM = r`<svg viewBox="0 0 310 100" xmlns="http://www.w3.org/2000/svg" font-size="13">
<g fill="none" stroke="currentColor" stroke-width="1.6">
<path d="M100 20Q120 20 140 40Q120 60 100 60Q110 40 100 20Z"/>
<path d="M200 50H220A20 20 0 0 1 220 90H200Z"/>
<path d="M20 30H104M20 50H104M140 40H170V60H200M20 80H200M240 70H290"/>
</g>
<g fill="currentColor"><text x="4" y="34">A</text><text x="4" y="54">B</text><text x="4" y="84">S</text><text x="294" y="74">Y</text>
<text x="108" y="14" font-size="11">OR</text><text x="206" y="44" font-size="11">AND</text></g>
</svg>`;

export default {
  title: "Mạch tổ hợp và mạch dãy",
  goals: [
    r`Phân biệt được mạch tổ hợp và mạch dãy.`,
    r`Lập được bảng chân lí của một mạch tổ hợp đơn giản ghép từ các cổng logic.`,
    r`Nêu được cách làm việc của flip-flop D, JK và của bộ đếm nhị phân.`,
  ],
  blocks: [
    { type: "heading", text: "Hai loại mạch số" },
    {
      type: "key",
      title: "Tổ hợp và dãy",
      text: r`Mạch tổ hợp: đầu ra chỉ phụ thuộc vào các đầu vào ở cùng thời điểm, mạch không nhớ gì. Mạch dãy: đầu ra phụ thuộc vào cả đầu vào hiện tại và trạng thái trước đó, tức là mạch có nhớ.`,
    },
    {
      type: "text",
      text: r`Ví dụ đời thường: cái chuông cửa giống mạch tổ hợp, bấm thì kêu, thả ra thì thôi. Đèn bàn có nút bấm (bấm một lần thì sáng, bấm lần nữa thì tắt) giống mạch dãy: cùng một lần bấm nhưng kết quả tuỳ đèn đang sáng hay tắt.`,
    },

    { type: "heading", text: "1. Mạch tổ hợp" },
    {
      type: "text",
      text: r`Mạch tổ hợp được ghép từ các cổng logic. Một số mạch tổ hợp hay gặp: mạch cộng nhị phân, mạch mã hoá và giải mã (ví dụ giải mã để hiện số trên đèn LED 7 đoạn), mạch so sánh hai số, mạch chọn kênh. Muốn biết mạch làm gì, ta lập bảng chân lí: tính đầu ra từng cổng, từ đầu vào đến đầu ra.`,
    },
    { type: "figure", svg: ALARM, caption: "Mạch báo động: Y = S · (A + B)." },
    {
      type: "example",
      q: r`Một mạch báo động trộm gồm công tắc bật chế độ báo động S, cảm biến cửa ra vào A và cảm biến cửa sổ B (bằng 1 khi cửa bị mở). Còi kêu (Y = 1) khi đã bật báo động và có ít nhất một cửa bị mở. Viết biểu thức và lập bảng chân lí.`,
      table: {
        head: ["S", "A", "B", "A + B", "Y"],
        rows: [
          ["0", "0", "0", "0", "0"],
          ["0", "0", "1", "1", "0"],
          ["0", "1", "0", "1", "0"],
          ["0", "1", "1", "1", "0"],
          ["1", "0", "0", "0", "0"],
          ["1", "0", "1", "1", "1"],
          ["1", "1", "0", "1", "1"],
          ["1", "1", "1", "1", "1"],
        ],
      },
      steps: [
        r`"Có ít nhất một cửa mở" là cổng OR: $A + B$.`,
        r`"Đã bật báo động VÀ có cửa mở" là cổng AND giữa S và kết quả trên: $Y = S \cdot (A + B)$.`,
        r`Ba đầu vào nên bảng có $2^3 = 8$ dòng. Tính cột $A + B$ trước, rồi nhân với S.`,
        r`Khi S = 0, Y luôn bằng 0. Khi S = 1, Y bằng đúng $A + B$.`,
        r`Kết luận: còi kêu ở 3 trường hợp: S = 1 và (A, B) là (0, 1), (1, 0) hoặc (1, 1).`,
      ],
    },

    { type: "heading", text: "2. Mạch dãy và flip-flop" },
    {
      type: "text",
      text: r`Phần tử nhớ cơ bản của mạch dãy là flip-flop (còn gọi là trigơ). Mỗi flip-flop nhớ được 1 bit, có đầu ra Q (và đầu ra đảo $\overline{Q}$). Phần lớn flip-flop chỉ thay đổi trạng thái khi có xung nhịp (clock, kí hiệu CLK), nhờ đó cả mạch làm việc đồng bộ theo nhịp.`,
    },
    {
      type: "list",
      items: [
        r`Flip-flop D: mỗi khi có xung nhịp, Q nhận đúng giá trị của đầu vào D và giữ nguyên giá trị đó cho đến xung nhịp sau. Giữa hai xung, D có thay đổi thì Q vẫn không đổi.`,
        r`Flip-flop JK: khi có xung nhịp, J = 0, K = 0 thì Q giữ nguyên; J = 0, K = 1 thì Q = 0 (xoá); J = 1, K = 0 thì Q = 1 (đặt); J = 1, K = 1 thì Q đảo trạng thái.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["J", "K", "Q sau xung nhịp"],
        rows: [
          ["0", "0", "Giữ nguyên"],
          ["0", "1", "0"],
          ["1", "0", "1"],
          ["1", "1", "Đảo trạng thái"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một flip-flop JK đang có Q = 0. Lần lượt đưa vào 5 xung nhịp, với (J, K) lần lượt là (1, 0), (0, 0), (1, 1), (0, 1), (1, 1). Tìm Q sau mỗi xung.`,
      steps: [
        r`Xung 1: J = 1, K = 0 là đặt, Q = 1.`,
        r`Xung 2: J = 0, K = 0 là giữ nguyên, Q vẫn bằng 1.`,
        r`Xung 3: J = 1, K = 1 là đảo, Q từ 1 thành 0.`,
        r`Xung 4: J = 0, K = 1 là xoá, Q = 0.`,
        r`Xung 5: J = 1, K = 1 là đảo, Q từ 0 thành 1.`,
        r`Kết luận: Q lần lượt là 1, 1, 0, 0, 1.`,
      ],
    },

    { type: "heading", text: "3. Bộ đếm" },
    {
      type: "text",
      text: r`Bộ đếm là mạch dãy đếm số xung nhịp đưa vào. Bộ đếm nhị phân dùng $n$ flip-flop thì có $2^n$ trạng thái, đếm từ 0 đến $2^n - 1$ rồi quay về 0. Ví dụ bộ đếm 2 bit đếm 00, 01, 10, 11, 00... Bộ đếm có trong đồng hồ số, máy đếm sản phẩm trên băng chuyền, bộ hẹn giờ. Mạch dãy còn dùng làm thanh ghi và bộ nhớ.`,
    },
    {
      type: "example",
      q: r`Bộ đếm nhị phân 3 bit đang ở trạng thái 000. Sau 10 xung nhịp, bộ đếm ở trạng thái nào?`,
      steps: [
        r`3 flip-flop nên có $2^3 = 8$ trạng thái, đếm từ 000 (0) đến 111 (7).`,
        r`Sau 8 xung, bộ đếm đi hết một vòng và quay về 000.`,
        r`Còn $10 - 8 = 2$ xung nữa: 000 lên 001, rồi lên 010.`,
        r`Kết luận: bộ đếm ở trạng thái 010 (số 2).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mạch nào sau đây là mạch dãy?`,
      options: [r`Mạch cộng hai số nhị phân.`, r`Bộ đếm nhị phân.`, r`Mạch giải mã cho đèn LED 7 đoạn.`, r`Một cổng XOR.`],
      answer: 1,
      explain: r`Bộ đếm phải nhớ đã đếm đến đâu để tăng lên, nên là mạch dãy (dùng flip-flop). Các mạch còn lại có đầu ra chỉ phụ thuộc đầu vào lúc đó, là mạch tổ hợp.`,
    },
    {
      kind: "choice",
      q: r`Với mạch báo động $Y = S \cdot (A + B)$, có bao nhiêu tổ hợp của S, A, B làm còi kêu (Y = 1)?`,
      options: [r`1.`, r`4.`, r`7.`, r`3.`],
      answer: 3,
      steps: [
        r`Y = 1 cần S = 1 và $A + B = 1$.`,
        r`$A + B = 1$ khi (A, B) là (0, 1), (1, 0) hoặc (1, 1): 3 trường hợp.`,
        r`Kết hợp với S = 1: có 3 tổ hợp làm còi kêu.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về mạch tổ hợp, mạch dãy và flip-flop.`,
      statements: [
        {
          text: r`Flip-flop JK đang có Q = 0, có xung nhịp với J = 1, K = 0 thì Q trở thành 1.`,
          answer: true,
          explain: r`J = 1, K = 0 là đặt: Q = 1 bất kể trạng thái trước.`,
        },
        {
          text: r`Flip-flop JK đang có Q = 1, có xung nhịp với J = 1, K = 1 thì Q vẫn bằng 1.`,
          answer: false,
          explain: r`J = K = 1 là đảo trạng thái: Q từ 1 chuyển thành 0.`,
        },
        {
          text: r`Ở flip-flop D, cứ D thay đổi là Q đổi theo ngay, không cần xung nhịp.`,
          answer: false,
          explain: r`Q chỉ nhận giá trị của D khi có xung nhịp; giữa hai xung, Q giữ nguyên dù D thay đổi.`,
        },
        {
          text: r`Mạch dãy có khả năng nhớ trạng thái trước đó, còn mạch tổ hợp thì không.`,
          answer: true,
          explain: r`Đây chính là điểm khác nhau cơ bản giữa hai loại mạch.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một bộ đếm nhị phân dùng 4 flip-flop có bao nhiêu trạng thái khác nhau?`,
      options: [r`16.`, r`4.`, r`8.`, r`15.`],
      answer: 0,
      steps: [
        r`Bộ đếm $n$ flip-flop có $2^n$ trạng thái.`,
        r`$2^4 = 16$ trạng thái, từ 0000 (0) đến 1111 (15).`,
        r`Số 15 là giá trị lớn nhất, còn số trạng thái là 16.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bộ đếm nhị phân 2 bit đang ở trạng thái 00. Sau 6 xung nhịp, bộ đếm ở trạng thái nào?`,
      options: [r`00.`, r`01.`, r`10.`, r`11.`],
      answer: 2,
      steps: [
        r`2 bit nên có $2^2 = 4$ trạng thái: 00, 01, 10, 11.`,
        r`Sau 4 xung, bộ đếm quay về 00. Còn $6 - 4 = 2$ xung.`,
        r`00 lên 01, rồi lên 10. Bộ đếm ở trạng thái 10.`,
      ],
    },
  ],
};
