// Công nghệ 12 (Công nghiệp), chương 6: Diode, transistor và mạch tích hợp IC.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const DIODE = r`<path d="M0 40H20M40 40H60M40 28V52"/><path d="M20 28L20 52L40 40Z"/>`;
const SYMBOLS = r`<svg viewBox="0 0 340 105" xmlns="http://www.w3.org/2000/svg" font-size="12" text-anchor="middle">
<g fill="none" stroke="currentColor" stroke-width="1.6">
<g transform="translate(5,0)">` + DIODE + r`</g>
<g transform="translate(80,0)">` + DIODE + r`<path d="M42 24l9-9M48 31l9-9M46 15h5v5M52 22h5v5"/></g>
<g transform="translate(155,0)"><path d="M0 40H20M40 40H60M34 24l6 4V52l6 4"/><path d="M20 28L20 52L40 40Z"/></g>
<g transform="translate(240,0)"><path d="M0 40H20M20 33L40 20V8M20 47L40 60V72"/><path d="M20 25V55" stroke-width="3"/></g>
<g transform="translate(295,0)"><path d="M0 40H20M20 33L40 20V8M20 47L40 60V72"/><path d="M20 25V55" stroke-width="3"/></g>
</g>
<g fill="currentColor"><polygon transform="translate(240,0)" points="36.0,57.4 27.1,56.4 31.5,49.7"/>
<polygon transform="translate(295,0)" points="24.0,49.6 32.9,50.6 28.5,57.3"/>
<text x="10" y="30">A</text><text x="60" y="30">K</text>
<text x="35" y="95">Diode</text><text x="110" y="95">LED</text><text x="185" y="95">Zener</text><text x="262" y="95">NPN</text><text x="317" y="95">PNP</text>
<text x="244" y="34">B</text><text x="287" y="12">C</text><text x="287" y="74">E</text></g>
</svg>`;

// Đồ thị điện áp: sóng sin vào, sau chỉnh lưu nửa chu kì và sau chỉnh lưu cầu (hai chu kì, biên độ 18).
const wave = (shape, y0) => {
  let d = "M";
  for (let i = 0; i <= 120; i += 1) {
    const v = 18 * Math.sin((4 * Math.PI * i) / 120);
    const y = shape === "half" ? Math.max(0, v) : shape === "full" ? Math.abs(v) : v;
    d += (i ? " " : "") + (70 + 2 * i).toFixed(1) + " " + (y0 - y).toFixed(1);
  }
  return '<path d="' + d + '"/>';
};
const RECTIFY =
  r`<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"><path d="M70 40H310M70 100H310M70 160H310"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.8">` +
  wave("sin", 40) +
  wave("half", 100) +
  wave("full", 160) +
  r`</g>
<g fill="currentColor"><text x="2" y="44">Vào (~)</text><text x="2" y="96">Nửa</text><text x="2" y="110">chu kì</text><text x="2" y="156">Chỉnh</text><text x="2" y="170">lưu cầu</text></g>
</svg>`;

export default {
  title: "Diode, transistor và mạch tích hợp IC",
  goals: [
    r`Nêu được cấu tạo, kí hiệu và công dụng của diode, LED, diode Zener.`,
    r`Phân biệt được chỉnh lưu nửa chu kì và chỉnh lưu cầu.`,
    r`Nêu được cấu tạo, kí hiệu, công dụng của transistor và mạch tích hợp (IC); tính được dòng điện trong transistor.`,
  ],
  blocks: [
    { type: "heading", text: "Linh kiện bán dẫn" },
    {
      type: "text",
      text: r`Diode, transistor và IC được làm từ chất bán dẫn (thường là silicon). Khác với điện trở, tụ điện, cuộn cảm, chúng có thể chỉnh lưu, khuếch đại, đóng ngắt tín hiệu. Đây là những "viên gạch" của mọi thiết bị điện tử hiện đại.`,
    },
    { type: "figure", svg: SYMBOLS, caption: "Kí hiệu diode (anode A, cathode K), LED, diode Zener, transistor NPN và PNP (bazơ B, colectơ C, emitơ E)." },

    { type: "heading", text: "1. Diode" },
    {
      type: "text",
      text: r`Diode gồm hai lớp bán dẫn P và N ghép lại (tiếp giáp P-N), có hai cực: anode (A) ở phía P và cathode (K) ở phía N. Trên thân diode, vạch sơn chỉ phía cathode.`,
    },
    {
      type: "key",
      title: "Diode dẫn điện một chiều",
      text: r`Diode cho dòng điện đi qua khi điện thế anode cao hơn cathode (phân cực thuận), dòng đi từ A sang K theo chiều mũi tên kí hiệu. Khi đặt ngược chiều, diode gần như không cho dòng đi qua. Diode silicon bắt đầu dẫn khi điện áp thuận khoảng 0,6 đến 0,7 V.`,
    },
    {
      type: "list",
      items: [
        r`Diode chỉnh lưu: đổi dòng điện xoay chiều thành dòng điện một chiều.`,
        r`Diode phát quang (LED): phát ánh sáng khi có dòng điện thuận đi qua. LED dùng làm đèn báo, đèn chiếu sáng, màn hình. Luôn mắc LED nối tiếp với một điện trở hạn dòng.`,
        r`Diode ổn áp (Zener): mắc ngược chiều vào mạch, giữ cho điện áp trên hai đầu gần như không đổi dù điện áp nguồn thay đổi. Dùng trong mạch ổn áp.`,
      ],
    },
    {
      type: "text",
      text: r`Chỉnh lưu nửa chu kì dùng một diode: chỉ cho nửa chu kì dương đi qua, nửa kia bị chặn, nên điện áp ra đứt quãng. Chỉnh lưu cầu dùng bốn diode: cả hai nửa chu kì đều cho dòng chạy cùng một chiều qua tải, điện áp ra liên tục hơn và gợn sóng có tần số gấp đôi tần số nguồn (lưới 50 Hz cho gợn 100 Hz). Sau chỉnh lưu, người ta thêm tụ lọc để điện áp phẳng hơn.`,
    },
    { type: "figure", svg: RECTIFY, caption: "Điện áp xoay chiều vào, sau chỉnh lưu nửa chu kì và sau chỉnh lưu cầu." },
    {
      type: "example",
      q: r`Cần thắp một LED đỏ từ nguồn 5 V. LED cần điện áp thuận 2 V và dòng điện 20 mA. Tính điện trở hạn dòng mắc nối tiếp với LED.`,
      steps: [
        r`Điện áp còn lại đặt trên điện trở: $U_R = 5 - 2 = 3$ V.`,
        r`Đổi dòng điện: $20$ mA $= 0{,}02$ A. Điện trở và LED nối tiếp nên có cùng dòng này.`,
        r`Theo định luật Ôm: $R = \dfrac{U_R}{I} = \dfrac{3}{0{,}02} = 150\ \Omega$.`,
        r`Kết luận: dùng điện trở $150\ \Omega$. Nếu không có điện trở, dòng qua LED quá lớn và LED cháy.`,
      ],
    },

    { type: "heading", text: "2. Transistor" },
    {
      type: "text",
      text: r`Transistor lưỡng cực (BJT) gồm ba lớp bán dẫn ghép lại, có hai loại: PNP và NPN. Ba cực là bazơ (B), colectơ (C) và emitơ (E). Trong kí hiệu, mũi tên nằm ở cực E và chỉ chiều dòng điện: transistor NPN có mũi tên hướng ra ngoài, PNP có mũi tên hướng vào trong.`,
    },
    {
      type: "key",
      title: "Dòng điện trong transistor",
      text: r`Một dòng nhỏ vào cực bazơ $I_B$ điều khiển một dòng lớn hơn nhiều qua colectơ $I_C$: $I_C = \beta I_B$, với $\beta$ là hệ số khuếch đại dòng điện (thường vài chục đến vài trăm). Dòng ở emitơ bằng tổng hai dòng kia: $I_E = I_B + I_C$.`,
    },
    {
      type: "list",
      items: [
        r`Khuếch đại: tín hiệu nhỏ đưa vào bazơ cho ra tín hiệu lớn hơn ở colectơ (mạch khuếch đại âm thanh, micro, radio).`,
        r`Khoá điện tử: khi không có dòng bazơ, transistor ngắt (như công tắc mở); khi có đủ dòng bazơ, transistor dẫn mạnh (như công tắc đóng). Dùng để bật tắt đèn, rơ le, motor bằng tín hiệu nhỏ.`,
      ],
    },
    {
      type: "example",
      q: r`Một transistor NPN có hệ số khuếch đại dòng $\beta = 100$. Dòng bazơ là $I_B = 0{,}05$ mA. Tính dòng colectơ và dòng emitơ.`,
      steps: [
        r`Dòng colectơ: $I_C = \beta I_B = 100 \times 0{,}05 = 5$ mA.`,
        r`Dòng emitơ: $I_E = I_B + I_C = 0{,}05 + 5 = 5{,}05$ mA.`,
        r`Nhận xét: dòng bazơ chỉ 0,05 mA mà điều khiển được dòng 5 mA, lớn gấp 100 lần.`,
        r`Kết luận: $I_C = 5$ mA, $I_E = 5{,}05$ mA.`,
      ],
    },

    { type: "heading", text: "3. Mạch tích hợp (IC)" },
    {
      type: "text",
      text: r`Mạch tích hợp (IC, integrated circuit) là một mạch điện tử hoàn chỉnh gồm nhiều linh kiện (transistor, diode, điện trở, tụ điện) được chế tạo chung trên một miếng bán dẫn nhỏ, rồi đóng trong vỏ có các chân ra. Một IC có thể chứa từ vài linh kiện đến hàng tỉ transistor.`,
    },
    {
      type: "list",
      items: [
        r`Có hai nhóm chính: IC tương tự (khuếch đại thuật toán, ổn áp, khuếch đại âm thanh) và IC số (cổng logic, bộ nhớ, vi điều khiển, vi xử lí).`,
        r`Ưu điểm: nhỏ gọn, nhẹ, ít tốn điện, hoạt động tin cậy, giá thành rẻ khi sản xuất hàng loạt.`,
        r`Với IC có hai hàng chân, chân số 1 nằm cạnh vết khuyết hoặc dấu chấm trên vỏ; nhìn từ trên xuống, các chân đánh số tiếp theo ngược chiều kim đồng hồ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Diode cho dòng điện đi qua khi nào?`,
      options: [
        r`Khi điện thế cathode cao hơn anode.`,
        r`Khi hai cực có điện thế bằng nhau.`,
        r`Khi điện thế anode cao hơn cathode (phân cực thuận).`,
        r`Bất kể chiều điện áp như thế nào.`,
      ],
      answer: 2,
      explain: r`Diode chỉ dẫn điện theo một chiều: từ anode sang cathode, khi anode có điện thế cao hơn cathode.`,
    },
    {
      kind: "choice",
      q: r`Mạch chỉnh lưu cầu một pha dùng bao nhiêu diode?`,
      options: [r`4 diode.`, r`1 diode.`, r`2 diode.`, r`3 diode.`],
      answer: 0,
      explain: r`Chỉnh lưu cầu dùng bốn diode xếp thành hình cầu, nhờ đó cả hai nửa chu kì đều cho dòng qua tải theo cùng một chiều. Chỉnh lưu nửa chu kì chỉ dùng một diode.`,
    },
    {
      kind: "tf",
      q: r`Một transistor có dòng bazơ $I_B = 0{,}04$ mA và dòng colectơ $I_C = 6$ mA.`,
      statements: [
        {
          text: r`Hệ số khuếch đại dòng điện của transistor là $\beta = 150$.`,
          answer: true,
          steps: [r`$\beta = \dfrac{I_C}{I_B} = \dfrac{6}{0{,}04}$.`, r`$\beta = 150$. Phát biểu đúng.`],
        },
        {
          text: r`Dòng emitơ là $I_E = I_C - I_B = 5{,}96$ mA.`,
          answer: false,
          steps: [r`Dòng emitơ bằng tổng hai dòng: $I_E = I_B + I_C$.`, r`$I_E = 0{,}04 + 6 = 6{,}04$ mA. Phát biểu sai.`],
        },
        {
          text: r`Trong kí hiệu transistor PNP, mũi tên ở cực E hướng ra ngoài.`,
          answer: false,
          explain: r`Mũi tên hướng ra ngoài là transistor NPN. Transistor PNP có mũi tên ở cực E hướng vào trong.`,
        },
        {
          text: r`Khi dùng làm khoá điện tử, nếu không có dòng bazơ thì transistor ngắt, giống công tắc đang mở.`,
          answer: true,
          explain: r`Không có dòng bazơ thì dòng colectơ gần như bằng 0: transistor ngắt mạch.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một LED cần điện áp thuận 2 V và dòng điện 10 mA, được thắp từ nguồn pin 9 V. Điện trở hạn dòng cần mắc nối tiếp là`,
      options: [r`$900\ \Omega$.`, r`$700\ \Omega$.`, r`$200\ \Omega$.`, r`$0{,}7\ \Omega$.`],
      answer: 1,
      steps: [
        r`Điện áp trên điện trở: $U_R = 9 - 2 = 7$ V.`,
        r`Dòng điện: $10$ mA $= 0{,}01$ A.`,
        r`$R = \dfrac{7}{0{,}01} = 700\ \Omega$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Diode Zener thường được dùng để làm gì?`,
      options: [r`Phát ra ánh sáng.`, r`Khuếch đại tín hiệu âm thanh.`, r`Tích điện như tụ điện.`, r`Ổn định điện áp.`],
      answer: 3,
      explain: r`Diode Zener được mắc ngược chiều để giữ điện áp trên nó gần như không đổi, dùng trong mạch ổn áp. Phát sáng là việc của LED, khuếch đại là việc của transistor.`,
    },
  ],
};
