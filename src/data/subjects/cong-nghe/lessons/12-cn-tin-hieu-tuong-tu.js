// Công nghệ 12 (Công nghiệp), chương 7: Tín hiệu tương tự, mạch khuếch đại và điều chế.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

// Vẽ bốn dạng sóng: tín hiệu âm tần, sóng mang, sóng AM và sóng FM (vẽ bằng 240 đoạn thẳng).
const wave = (f, y0) => {
  let d = "M";
  for (let i = 0; i <= 240; i += 1) {
    const t = i / 240;
    d += (i ? " " : "") + (80 + 230 * t).toFixed(1) + " " + (y0 - f(t)).toFixed(1);
  }
  return '<path d="' + d + '"/>';
};
const TAU = 2 * Math.PI;
const message = (t) => 14 * Math.sin(TAU * 1.5 * t);
const carrier = (t) => 14 * Math.sin(TAU * 16 * t);
const am = (t) => ((14 + 9 * Math.sin(TAU * 1.5 * t)) / 1.65) * Math.sin(TAU * 16 * t);
const fm = (t) => 14 * Math.sin(TAU * (16 * t - (8 / (TAU * 1.5)) * Math.cos(TAU * 1.5 * t)));
const MODULATION =
  r`<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.4">` +
  wave(message, 28) +
  wave(carrier, 85) +
  wave(am, 142) +
  wave(fm, 199) +
  r`</g>
<g fill="currentColor"><text x="2" y="24">Tín hiệu</text><text x="2" y="38">cần truyền</text><text x="2" y="89">Sóng mang</text>
<text x="2" y="146">Sóng AM</text><text x="2" y="203">Sóng FM</text></g>
</svg>`;

export default {
  title: "Tín hiệu tương tự, mạch khuếch đại và điều chế",
  goals: [
    r`Phân biệt được tín hiệu tương tự và tín hiệu số.`,
    r`Nêu được chức năng của mạch khuếch đại; tính được hệ số khuếch đại điện áp.`,
    r`Giải thích được vì sao phải điều chế; phân biệt được điều chế biên độ (AM) và điều chế tần số (FM).`,
  ],
  blocks: [
    { type: "heading", text: "1. Tín hiệu tương tự" },
    {
      type: "text",
      text: r`Tín hiệu là một đại lượng vật lí (thường là điện áp hoặc dòng điện) mang thông tin. Khi bạn nói vào micro, micro đổi sóng âm thành một điện áp lên xuống giống hệt tiếng nói. Điện áp đó là một tín hiệu tương tự.`,
    },
    {
      type: "key",
      title: "Tương tự và số",
      text: r`Tín hiệu tương tự (analog) biến thiên liên tục theo thời gian và có thể nhận vô số giá trị trong một khoảng. Ví dụ: điện áp ra của micro, của cảm biến nhiệt độ. Tín hiệu số (digital) chỉ nhận một số mức rời rạc, thường là hai mức 0 và 1. Ví dụ: dữ liệu trong máy tính, điện thoại.`,
    },
    {
      type: "text",
      text: r`Mạch điện tử xử lí tín hiệu tương tự gọi là mạch điện tử tương tự: mạch khuếch đại, mạch lọc, mạch điều chế, mạch tạo dao động, mạch nguồn.`,
    },

    { type: "heading", text: "2. Mạch khuếch đại" },
    {
      type: "text",
      text: r`Tín hiệu từ micro hay từ ăng ten rất yếu, chỉ vài phần nghìn vôn, không đủ làm loa kêu. Mạch khuếch đại làm tăng biên độ của tín hiệu (điện áp, dòng điện hoặc công suất) mà vẫn giữ nguyên dạng của nó. Phần năng lượng tăng thêm lấy từ nguồn điện một chiều cấp cho mạch, chứ mạch không tự sinh ra năng lượng. Linh kiện khuếch đại thường là transistor hoặc IC khuếch đại thuật toán.`,
    },
    {
      type: "key",
      title: "Hệ số khuếch đại điện áp",
      text: r`$K = \dfrac{U_{\text{ra}}}{U_{\text{vào}}}$. K cho biết điện áp ra lớn gấp bao nhiêu lần điện áp vào. Hai điện áp phải đổi về cùng đơn vị trước khi chia ($1$ V $= 1\,000$ mV). Khi ghép hai tầng khuếch đại nối tiếp nhau, hệ số khuếch đại chung bằng tích: $K = K_1 \times K_2$.`,
    },
    {
      type: "example",
      q: r`Một micro cho tín hiệu có biên độ 20 mV. Sau mạch khuếch đại, tín hiệu có biên độ 2 V. Tính hệ số khuếch đại điện áp của mạch.`,
      steps: [
        r`Đổi về cùng đơn vị: $U_{\text{vào}} = 20$ mV $= 0{,}02$ V.`,
        r`$K = \dfrac{U_{\text{ra}}}{U_{\text{vào}}} = \dfrac{2}{0{,}02}$.`,
        r`$K = 100$: điện áp ra lớn gấp 100 lần điện áp vào.`,
      ],
    },
    {
      type: "example",
      q: r`Một máy tăng âm có hai tầng khuếch đại ghép nối tiếp: tầng đầu có $K_1 = 10$, tầng sau có $K_2 = 20$. Tín hiệu vào có biên độ 5 mV. Tính biên độ tín hiệu ra.`,
      steps: [
        r`Hệ số khuếch đại chung: $K = K_1 \times K_2 = 10 \times 20 = 200$.`,
        r`Điện áp ra: $U_{\text{ra}} = K \times U_{\text{vào}} = 200 \times 5 = 1\,000$ mV.`,
        r`Đổi đơn vị: $1\,000$ mV $= 1$ V.`,
        r`Kết luận: tín hiệu ra có biên độ 1 V.`,
      ],
    },

    { type: "heading", text: "3. Điều chế và giải điều chế" },
    {
      type: "text",
      text: r`Tín hiệu âm thanh có tần số thấp (âm tần), không thể phát thẳng đi xa bằng sóng vô tuyến: ăng ten sẽ phải rất lớn và các đài sẽ lẫn vào nhau. Vì vậy người ta dùng một sóng có tần số cao (sóng mang, cao tần) để "chở" tín hiệu. Điều chế là làm cho một đặc điểm của sóng mang thay đổi theo tín hiệu cần truyền. Mỗi đài dùng một tần số sóng mang riêng nên máy thu chọn được đài muốn nghe.`,
    },
    {
      type: "list",
      items: [
        r`Điều chế biên độ (AM): biên độ sóng mang thay đổi theo tín hiệu cần truyền, tần số sóng mang giữ nguyên.`,
        r`Điều chế tần số (FM): tần số sóng mang thay đổi theo tín hiệu cần truyền (tín hiệu lớn thì sóng mau hơn, nhỏ thì thưa hơn), biên độ giữ nguyên.`,
        r`FM ít bị nhiễu hơn nên âm thanh trong hơn; đài AM ở sóng trung, sóng ngắn có thể nghe được ở khoảng cách rất xa.`,
        r`Giải điều chế (tách sóng): ở máy thu, mạch tách lấy lại tín hiệu ban đầu từ sóng đã điều chế, rồi khuếch đại để đưa ra loa.`,
      ],
    },
    { type: "figure", svg: MODULATION, caption: "Cùng một tín hiệu được truyền bằng sóng AM (biên độ đổi) và sóng FM (tần số đổi)." },
    {
      type: "example",
      q: r`Trên màn hình máy hiện sóng, một sóng cao tần có các đỉnh cao thấp khác nhau, nhưng khoảng cách giữa các đỉnh thì đều nhau. Đây là sóng gì? Đường bao các đỉnh cho biết điều gì?`,
      steps: [
        r`Khoảng cách giữa các đỉnh đều nhau nghĩa là tần số không đổi.`,
        r`Độ cao các đỉnh thay đổi nghĩa là biên độ thay đổi.`,
        r`Biên độ thay đổi, tần số giữ nguyên: đó là sóng điều chế biên độ (AM).`,
        r`Đường nối các đỉnh (đường bao) có dạng giống tín hiệu cần truyền. Mạch tách sóng ở máy thu lấy lại chính đường bao này.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tín hiệu nào sau đây là tín hiệu tương tự?`,
      options: [
        r`Dãy bit 0 và 1 lưu trong thẻ nhớ.`,
        r`Tín hiệu bật hoặc tắt của một công tắc.`,
        r`Mã vạch trên bao bì.`,
        r`Điện áp ra của micro khi có người hát.`,
      ],
      answer: 3,
      explain: r`Điện áp của micro lên xuống liên tục theo sóng âm, nhận vô số giá trị: đó là tín hiệu tương tự. Các tín hiệu còn lại chỉ có hai mức nên là tín hiệu số.`,
    },
    {
      kind: "choice",
      q: r`Một mạch khuếch đại có hệ số khuếch đại điện áp $K = 40$. Tín hiệu vào có biên độ 50 mV. Biên độ tín hiệu ra là`,
      options: [r`2 V.`, r`90 mV.`, r`1,25 mV.`, r`20 V.`],
      answer: 0,
      steps: [
        r`$U_{\text{ra}} = K \times U_{\text{vào}} = 40 \times 50$ mV.`,
        r`$U_{\text{ra}} = 2\,000$ mV.`,
        r`Đổi đơn vị: $2\,000$ mV $= 2$ V.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về điều chế tín hiệu.`,
      statements: [
        {
          text: r`Trong điều chế biên độ (AM), tần số của sóng mang thay đổi theo tín hiệu cần truyền.`,
          answer: false,
          explain: r`Trong AM, biên độ sóng mang thay đổi, tần số giữ nguyên. Tần số thay đổi là điều chế tần số (FM).`,
        },
        {
          text: r`Trong điều chế tần số (FM), biên độ của sóng mang giữ không đổi.`,
          answer: true,
          explain: r`FM chỉ làm tần số sóng mang thay đổi theo tín hiệu; biên độ giữ nguyên.`,
        },
        {
          text: r`Sóng mang có tần số thấp hơn tần số của tín hiệu âm thanh cần truyền.`,
          answer: false,
          explain: r`Sóng mang là sóng cao tần, có tần số cao hơn rất nhiều so với tín hiệu âm tần.`,
        },
        {
          text: r`Máy thu thanh phải có mạch giải điều chế (tách sóng) để lấy lại tín hiệu âm thanh.`,
          answer: true,
          explain: r`Loa không phát được trực tiếp sóng cao tần; mạch tách sóng lấy lại tín hiệu âm tần rồi mới khuếch đại ra loa.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Tín hiệu vào một mạch khuếch đại có biên độ 15 mV, tín hiệu ra có biên độ 3 V. Hệ số khuếch đại điện áp là`,
      options: [r`45.`, r`0,005.`, r`200.`, r`2 000.`],
      answer: 2,
      steps: [
        r`Đổi đơn vị: $U_{\text{vào}} = 15$ mV $= 0{,}015$ V.`,
        r`$K = \dfrac{U_{\text{ra}}}{U_{\text{vào}}} = \dfrac{3}{0{,}015}$.`,
        r`$K = 200$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao phải điều chế tín hiệu âm thanh trước khi phát đi bằng sóng vô tuyến?`,
      options: [
        r`Để âm thanh to hơn khi nghe.`,
        r`Vì tín hiệu âm tần không phát đi xa trực tiếp được; phải nhờ sóng mang cao tần chở đi, mỗi đài một tần số riêng.`,
        r`Để đổi tín hiệu âm thanh thành tín hiệu số.`,
        r`Để giảm điện năng tiêu thụ của máy thu.`,
      ],
      answer: 1,
      explain: r`Sóng cao tần bức xạ ra không gian và đi xa được với ăng ten có kích thước hợp lí. Mỗi đài một tần số sóng mang nên máy thu chọn được đúng đài, không lẫn.`,
    },
  ],
};
