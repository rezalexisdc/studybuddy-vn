// Công nghệ 12 (Công nghiệp), chương 7: Khuếch đại thuật toán.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const OPAMP = r`<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.6">
<path d="M150 30V110L220 70Z"/>
<path d="M30 50H65M95 50H150M220 70H300"/><rect x="65" y="42" width="30" height="16"/>
<path d="M120 50V15H170M200 15H260V70"/><rect x="170" y="7" width="30" height="16"/>
<path d="M150 90H125V125M113 125H137M117 130H133M121 135H129"/>
</g>
<g fill="currentColor"><circle cx="120" cy="50" r="2.5"/><circle cx="260" cy="70" r="2.5"/><circle cx="30" cy="50" r="2.5"/><circle cx="300" cy="70" r="2.5"/>
<text x="155" y="55" font-size="16">−</text><text x="155" y="95" font-size="16">+</text>
<text x="70" y="75">R</text><text x="78" y="78" font-size="9">1</text><text x="212" y="11">R</text><text x="220" y="14" font-size="9">ht</text>
<text x="10" y="40">U</text><text x="18" y="43" font-size="9">vào</text><text x="278" y="60">U</text><text x="286" y="63" font-size="9">ra</text></g>
</svg>`;

export default {
  title: "Khuếch đại thuật toán",
  goals: [
    r`Nêu được cấu tạo, kí hiệu và đặc điểm của bộ khuếch đại thuật toán (OA).`,
    r`Tính được hệ số khuếch đại và điện áp ra của mạch khuếch đại đảo, không đảo.`,
    r`Giải thích được cách làm việc của mạch so sánh dùng khuếch đại thuật toán.`,
  ],
  blocks: [
    { type: "heading", text: "Khuếch đại thuật toán là gì?" },
    {
      type: "text",
      text: r`Khuếch đại thuật toán (viết tắt OA, tiếng Anh là operational amplifier, op-amp) là một IC khuếch đại có hệ số khuếch đại rất lớn. Ban đầu nó được dùng để làm các phép toán (cộng, trừ, tích phân...) trong máy tính tương tự, nên có tên "thuật toán". Ngày nay OA được dùng rất rộng rãi: khuếch đại tín hiệu cảm biến, mạch so sánh, mạch lọc, mạch tạo dao động.`,
    },
    {
      type: "list",
      items: [
        r`Hai đầu vào: đầu vào đảo, kí hiệu dấu "−" (tín hiệu ra ngược pha với tín hiệu vào ở đây) và đầu vào không đảo, kí hiệu dấu "+" (tín hiệu ra cùng pha).`,
        r`Một đầu ra. OA được cấp nguồn đối xứng, ví dụ $+12$ V và $-12$ V. Điện áp ra không thể vượt quá điện áp nguồn: khi đó OA ở trạng thái bão hoà.`,
        r`OA lí tưởng: hệ số khuếch đại vô cùng lớn, điện trở vào vô cùng lớn (không lấy dòng từ nguồn tín hiệu), điện trở ra bằng 0.`,
      ],
    },
    {
      type: "text",
      text: r`Vì hệ số khuếch đại của OA quá lớn, người ta nối một điện trở hồi tiếp $R_{ht}$ từ đầu ra về đầu vào đảo. Khi đó hệ số khuếch đại của cả mạch chỉ phụ thuộc vào hai điện trở $R_{ht}$ và $R_1$, nên chọn trước được và rất ổn định.`,
    },

    { type: "heading", text: "1. Mạch khuếch đại đảo" },
    { type: "figure", svg: OPAMP, caption: "Mạch khuếch đại đảo: tín hiệu vào qua R1 đến đầu vào đảo, đầu vào không đảo nối đất." },
    {
      type: "key",
      title: "Khuếch đại đảo",
      text: r`$K = \dfrac{U_{\text{ra}}}{U_{\text{vào}}} = -\dfrac{R_{ht}}{R_1}$. Dấu trừ nghĩa là tín hiệu ra ngược pha với tín hiệu vào: vào dương thì ra âm. Độ lớn của K có thể lớn hơn, bằng hoặc nhỏ hơn 1 tuỳ cách chọn điện trở.`,
    },
    {
      type: "example",
      q: r`Mạch khuếch đại đảo có $R_1 = 10\ \mathrm{k\Omega}$, $R_{ht} = 100\ \mathrm{k\Omega}$, nguồn nuôi $\pm 12$ V. Điện áp vào $U_{\text{vào}} = 0{,}2$ V. Tính hệ số khuếch đại và điện áp ra.`,
      steps: [
        r`$K = -\dfrac{R_{ht}}{R_1} = -\dfrac{100}{10} = -10$.`,
        r`$U_{\text{ra}} = K \times U_{\text{vào}} = -10 \times 0{,}2 = -2$ V.`,
        r`Kiểm tra: $|-2| = 2$ V nhỏ hơn 12 V nên OA chưa bão hoà, kết quả dùng được.`,
        r`Kết luận: $K = -10$, $U_{\text{ra}} = -2$ V (ngược pha với điện áp vào, lớn gấp 10 lần).`,
      ],
    },

    { type: "heading", text: "2. Mạch khuếch đại không đảo" },
    {
      type: "text",
      text: r`Ở mạch không đảo, tín hiệu đưa thẳng vào đầu vào không đảo (+). Điện trở $R_1$ nối từ đầu vào đảo xuống đất, $R_{ht}$ vẫn nối từ đầu ra về đầu vào đảo.`,
    },
    {
      type: "key",
      title: "Khuếch đại không đảo",
      text: r`$K = 1 + \dfrac{R_{ht}}{R_1}$. K luôn dương và luôn lớn hơn hoặc bằng 1: tín hiệu ra cùng pha với tín hiệu vào.`,
    },
    {
      type: "example",
      q: r`Mạch khuếch đại không đảo có $R_1 = 2\ \mathrm{k\Omega}$, $R_{ht} = 18\ \mathrm{k\Omega}$, nguồn nuôi $\pm 12$ V. Điện áp vào $U_{\text{vào}} = 0{,}3$ V. Tính điện áp ra.`,
      steps: [
        r`$K = 1 + \dfrac{R_{ht}}{R_1} = 1 + \dfrac{18}{2} = 1 + 9 = 10$.`,
        r`$U_{\text{ra}} = K \times U_{\text{vào}} = 10 \times 0{,}3 = 3$ V.`,
        r`3 V nhỏ hơn 12 V nên OA chưa bão hoà.`,
        r`Kết luận: $U_{\text{ra}} = 3$ V, cùng pha với điện áp vào.`,
      ],
    },

    { type: "heading", text: "3. Mạch so sánh" },
    {
      type: "text",
      text: r`Khi không có điện trở hồi tiếp, hệ số khuếch đại của OA cực lớn. Chỉ cần điện áp ở hai đầu vào chênh nhau một chút là đầu ra đã bão hoà. Người ta dùng đặc điểm này để so sánh hai điện áp: một điện áp chuẩn $U_{ch}$ (đặt trước) và điện áp cần so sánh (thường lấy từ cảm biến).`,
    },
    {
      type: "key",
      title: "Mạch so sánh",
      text: r`Gọi $U_+$ là điện áp ở đầu vào không đảo, $U_-$ ở đầu vào đảo. Nếu $U_+ > U_-$ thì đầu ra gần bằng điện áp nguồn dương (bão hoà dương). Nếu $U_+ < U_-$ thì đầu ra gần bằng điện áp nguồn âm (bão hoà âm). Đầu ra chỉ có hai mức, như một công tắc tự động.`,
    },
    {
      type: "example",
      q: r`Một mạch báo nóng dùng OA làm mạch so sánh, nguồn nuôi $\pm 12$ V. Đầu vào đảo nối với điện áp chuẩn 2,5 V. Đầu vào không đảo nối với cảm biến nhiệt độ, nhiệt độ càng cao thì điện áp cảm biến càng lớn. Lúc này cảm biến cho 3 V. Đầu ra ở mức nào?`,
      steps: [
        r`$U_+ = 3$ V (cảm biến), $U_- = 2{,}5$ V (chuẩn).`,
        r`So sánh: $3 > 2{,}5$, tức $U_+ > U_-$.`,
        r`Đầu ra bão hoà dương, gần bằng $+12$ V (thực tế thấp hơn 12 V một chút).`,
        r`Kết luận: đầu ra ở mức cao, có thể dùng mức này để bật còi báo nóng. Khi cảm biến xuống dưới 2,5 V, đầu ra chuyển về gần $-12$ V và còi tắt.`,
      ],
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp 1: quên dấu trừ ở mạch đảo, hoặc lắp nhầm công thức của mạch đảo cho mạch không đảo (thiếu "1 +").`,
        r`Lỗi hay gặp 2: quên kiểm tra bão hoà. Nếu $K \times U_{\text{vào}}$ vượt quá điện áp nguồn thì điện áp ra chỉ xấp xỉ bằng điện áp nguồn.`,
        r`Lỗi hay gặp 3: để $R_1$ và $R_{ht}$ khác đơn vị (một cái tính bằng Ω, một cái bằng kΩ) khi chia.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mạch khuếch đại không đảo dùng OA có $R_1 = 4{,}7\ \mathrm{k\Omega}$ và $R_{ht} = 47\ \mathrm{k\Omega}$. Hệ số khuếch đại của mạch là`,
      options: [r`$-10$.`, r`$10$.`, r`$11$.`, r`$0{,}1$.`],
      answer: 2,
      steps: [
        r`Mạch không đảo: $K = 1 + \dfrac{R_{ht}}{R_1}$.`,
        r`$\dfrac{R_{ht}}{R_1} = \dfrac{47}{4{,}7} = 10$.`,
        r`$K = 1 + 10 = 11$. (Đáp án $-10$ là của mạch đảo.)`,
      ],
    },
    {
      kind: "choice",
      q: r`Mạch khuếch đại đảo có $R_1 = 5\ \mathrm{k\Omega}$, $R_{ht} = 50\ \mathrm{k\Omega}$, nguồn nuôi $\pm 12$ V. Điện áp vào là $-0{,}3$ V. Điện áp ra là`,
      options: [r`$3$ V.`, r`$-3$ V.`, r`$3{,}3$ V.`, r`$-0{,}03$ V.`],
      answer: 0,
      steps: [
        r`$K = -\dfrac{R_{ht}}{R_1} = -\dfrac{50}{5} = -10$.`,
        r`$U_{\text{ra}} = K \times U_{\text{vào}} = (-10) \times (-0{,}3) = 3$ V.`,
        r`3 V nhỏ hơn 12 V nên chưa bão hoà. Điện áp vào âm thì điện áp ra dương.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một mạch khuếch đại đảo dùng OA có $R_1 = 10\ \mathrm{k\Omega}$, $R_{ht} = 22\ \mathrm{k\Omega}$, nguồn nuôi $\pm 12$ V.`,
      statements: [
        {
          text: r`Hệ số khuếch đại của mạch là $K = -2{,}2$.`,
          answer: true,
          steps: [r`$K = -\dfrac{R_{ht}}{R_1} = -\dfrac{22}{10}$.`, r`$K = -2{,}2$. Phát biểu đúng.`],
        },
        {
          text: r`Với điện áp vào 0,5 V, điện áp ra là $-1{,}1$ V.`,
          answer: true,
          steps: [r`$U_{\text{ra}} = -2{,}2 \times 0{,}5 = -1{,}1$ V.`, r`Độ lớn 1,1 V nhỏ hơn 12 V, chưa bão hoà. Phát biểu đúng.`],
        },
        {
          text: r`Tín hiệu ra cùng pha với tín hiệu vào.`,
          answer: false,
          explain: r`Đây là mạch đảo, K âm: tín hiệu ra ngược pha với tín hiệu vào.`,
        },
        {
          text: r`Với điện áp vào 8 V, điện áp ra là $-17{,}6$ V.`,
          answer: false,
          steps: [
            r`Theo công thức: $-2{,}2 \times 8 = -17{,}6$ V.`,
            r`Nhưng điện áp ra không vượt được điện áp nguồn 12 V.`,
            r`OA bão hoà âm, điện áp ra chỉ gần bằng $-12$ V. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một OA nối thành mạch so sánh, nguồn nuôi $\pm 9$ V. Đầu vào không đảo nhận 1,8 V từ cảm biến, đầu vào đảo nối với điện áp chuẩn 2 V. Điện áp ra xấp xỉ bằng`,
      options: [r`$+9$ V.`, r`$0$ V.`, r`$-0{,}2$ V.`, r`$-9$ V.`],
      answer: 3,
      steps: [
        r`$U_+ = 1{,}8$ V, $U_- = 2$ V.`,
        r`$1{,}8 < 2$ nên $U_+ < U_-$.`,
        r`Đầu ra bão hoà âm, xấp xỉ $-9$ V.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong mạch khuếch đại đảo dùng OA, tín hiệu vào được đưa tới đâu?`,
      options: [
        r`Thẳng vào đầu vào không đảo (+).`,
        r`Qua điện trở $R_1$ vào đầu vào đảo (−).`,
        r`Vào đầu ra của OA.`,
        r`Vào cực nguồn âm của OA.`,
      ],
      answer: 1,
      explain: r`Mạch đảo: tín hiệu qua $R_1$ vào đầu vào đảo, đầu vào không đảo nối đất, $R_{ht}$ nối từ đầu ra về đầu vào đảo. Đưa thẳng vào đầu "+" là mạch không đảo.`,
    },
  ],
};
