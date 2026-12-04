// Công nghệ 12 (Công nghiệp), chương 6: Điện trở, tụ điện và cuộn cảm.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const SYMBOLS = r`<svg viewBox="0 0 330 150" xmlns="http://www.w3.org/2000/svg" font-size="12" text-anchor="middle">
<g fill="none" stroke="currentColor" stroke-width="1.6">
<path d="M10 40H35M85 40H105"/><rect x="35" y="32" width="50" height="16"/>
<path d="M120 40H156M164 40H200M156 24V56M164 24V56"/>
<path d="M215 40H232M300 40H320"/>
<path d="M232 40a8.5 8.5 0 0 1 17 0a8.5 8.5 0 0 1 17 0a8.5 8.5 0 0 1 17 0a8.5 8.5 0 0 1 17 0"/>
<path d="M60 105H95M235 105H270"/><rect x="95" y="92" width="140" height="26" rx="10"/>
<path d="M120 92V118M140 92V118M160 92V118M205 92V118" stroke-width="5"/>
</g>
<g fill="currentColor"><text x="60" y="75">Điện trở R</text><text x="160" y="75">Tụ điện C</text><text x="266" y="75">Cuộn cảm L</text>
<text x="120" y="138">1</text><text x="140" y="138">2</text><text x="160" y="138">3</text><text x="205" y="138">4</text></g>
</svg>`;

export default {
  title: "Điện trở, tụ điện và cuộn cảm",
  goals: [
    r`Nêu được công dụng, kí hiệu, đơn vị và số liệu kĩ thuật của điện trở, tụ điện, cuộn cảm.`,
    r`Đọc được giá trị điện trở theo vòng màu; tính được điện trở tương đương khi ghép nối tiếp, song song.`,
    r`Tính được dung kháng của tụ điện và cảm kháng của cuộn cảm.`,
  ],
  blocks: [
    { type: "heading", text: "Ba linh kiện thụ động" },
    {
      type: "text",
      text: r`Điện trở, tụ điện và cuộn cảm là ba linh kiện có mặt trong hầu hết mạch điện tử. Chúng được gọi là linh kiện thụ động vì không tự khuếch đại được tín hiệu.`,
    },
    { type: "figure", svg: SYMBOLS, caption: "Kí hiệu điện trở, tụ điện, cuộn cảm và một điện trở có 4 vòng màu (đánh số 1 đến 4)." },

    { type: "heading", text: "1. Điện trở" },
    {
      type: "text",
      text: r`Điện trở dùng để hạn chế hoặc điều chỉnh dòng điện và để phân chia điện áp trong mạch. Kí hiệu là R, đơn vị ôm ($\Omega$); $1\ \mathrm{k\Omega} = 1\,000\ \Omega$, $1\ \mathrm{M\Omega} = 1\,000\,000\ \Omega$. Ngoài điện trở cố định còn có biến trở (chỉnh được giá trị), quang điện trở (trị số giảm khi ánh sáng mạnh lên) và nhiệt điện trở (trị số thay đổi theo nhiệt độ).`,
    },
    {
      type: "list",
      items: [
        r`Trị số điện trở: cho biết mức cản trở dòng điện, ghi trên thân bằng số hoặc vòng màu.`,
        r`Công suất định mức: công suất lớn nhất điện trở chịu được lâu dài mà không bị nóng hỏng, tính bằng W. Công suất toả nhiệt là $P = I^2 R$; phải chọn điện trở có công suất định mức lớn hơn công suất này.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Màu", "Chữ số (vòng 1, 2)", "Hệ số nhân (vòng 3)"],
        rows: [
          ["Đen", "0", "$10^0 = 1$"],
          ["Nâu", "1", "$10^1$"],
          ["Đỏ", "2", "$10^2$"],
          ["Cam", "3", "$10^3$"],
          ["Vàng", "4", "$10^4$"],
          ["Lục", "5", "$10^5$"],
          ["Lam", "6", "$10^6$"],
          ["Tím", "7", "$10^7$"],
          ["Xám", "8", "$10^8$"],
          ["Trắng", "9", "$10^9$"],
        ],
      },
    },
    {
      type: "key",
      title: "Đọc điện trở 4 vòng màu",
      text: r`Đặt vòng sai số (thường là nhũ vàng hoặc nhũ bạc, nằm tách xa hơn) về bên phải. Vòng 1 và vòng 2 là hai chữ số, vòng 3 là số mũ của 10 (số chữ số 0 thêm vào), vòng 4 là sai số: nâu $\pm 1\%$, đỏ $\pm 2\%$, nhũ vàng $\pm 5\%$, nhũ bạc $\pm 10\%$. Thứ tự màu từ 0 đến 9: đen, nâu, đỏ, cam, vàng, lục, lam, tím, xám, trắng.`,
    },
    {
      type: "example",
      q: r`Một điện trở có 4 vòng màu theo thứ tự: vàng, tím, đỏ, nhũ vàng. Đọc trị số và cho biết trị số thật nằm trong khoảng nào.`,
      steps: [
        r`Vòng 1 vàng là 4, vòng 2 tím là 7: hai chữ số đầu là 47.`,
        r`Vòng 3 đỏ là 2: nhân với $10^2$, tức thêm hai chữ số 0. Trị số: $47 \times 100 = 4\,700\ \Omega = 4{,}7\ \mathrm{k\Omega}$.`,
        r`Vòng 4 nhũ vàng: sai số $\pm 5\%$. Độ lệch tối đa: $4\,700 \times 5\% = 235\ \Omega$.`,
        r`Trị số thật nằm trong khoảng từ $4\,700 - 235 = 4\,465\ \Omega$ đến $4\,700 + 235 = 4\,935\ \Omega$.`,
        r`Kết luận: $R = 4{,}7\ \mathrm{k\Omega} \pm 5\%$, tức từ 4 465 Ω đến 4 935 Ω.`,
      ],
    },
    {
      type: "key",
      title: "Ghép điện trở",
      text: r`Nối tiếp: $R = R_1 + R_2 + \dots$ (lớn hơn từng điện trở thành phần). Song song: $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$ (nhỏ hơn điện trở nhỏ nhất). Hai điện trở song song: $R = \dfrac{R_1 R_2}{R_1 + R_2}$.`,
    },

    { type: "heading", text: "2. Tụ điện" },
    {
      type: "text",
      text: r`Tụ điện gồm hai bản cực dẫn điện đặt cách nhau bởi một lớp cách điện. Tụ tích và phóng điện, cho dòng điện xoay chiều đi qua nhưng ngăn dòng điện một chiều. Tụ dùng để lọc nguồn, ghép tín hiệu giữa các tầng, tạo mạch dao động. Kí hiệu là C.`,
    },
    {
      type: "list",
      items: [
        r`Điện dung: khả năng tích điện của tụ, đơn vị fara (F). Thường dùng $1\ \mathrm{\mu F} = 10^{-6}$ F, $1$ nF $= 10^{-9}$ F, $1$ pF $= 10^{-12}$ F.`,
        r`Điện áp định mức: điện áp lớn nhất đặt vào tụ mà lớp cách điện không bị đánh thủng. Đặt quá điện áp này, tụ có thể hỏng hoặc nổ.`,
        r`Tụ hoá (tụ điện phân) có cực dương và cực âm, phải mắc đúng chiều.`,
      ],
    },
    {
      type: "key",
      title: "Dung kháng của tụ điện",
      text: r`$X_C = \dfrac{1}{2\pi f C}$, với $f$ là tần số (Hz), $C$ là điện dung (F), $X_C$ tính bằng $\Omega$. Tần số càng cao hoặc điện dung càng lớn thì dung kháng càng nhỏ, dòng xoay chiều qua tụ càng dễ.`,
    },

    { type: "heading", text: "3. Cuộn cảm" },
    {
      type: "text",
      text: r`Cuộn cảm là dây dẫn quấn thành nhiều vòng, có thể quấn trên lõi sắt hoặc lõi ferit, hoặc không có lõi (lõi không khí). Cuộn cảm cho dòng một chiều đi qua dễ dàng nhưng cản trở dòng xoay chiều. Nó được dùng trong mạch lọc, mạch dao động, mạch chặn tín hiệu cao tần. Kí hiệu là L, đại lượng đặc trưng là độ tự cảm, đơn vị henry (H); $1$ mH $= 10^{-3}$ H.`,
    },
    {
      type: "key",
      title: "Cảm kháng của cuộn cảm",
      text: r`$X_L = 2\pi f L$, với $L$ tính bằng H. Tần số càng cao hoặc độ tự cảm càng lớn thì cảm kháng càng lớn. Tụ điện và cuộn cảm ngược nhau: tụ "thích" tần số cao, cuộn cảm "thích" tần số thấp.`,
    },
    {
      type: "example",
      q: r`Một tụ điện $C = 10\ \mathrm{\mu F}$ và một cuộn cảm $L = 0{,}2$ H. Tính dung kháng của tụ ở tần số 50 Hz và 1 000 Hz, và cảm kháng của cuộn cảm ở 50 Hz. Lấy kết quả làm tròn đến một chữ số thập phân.`,
      steps: [
        r`Đổi đơn vị: $C = 10\ \mathrm{\mu F} = 10 \times 10^{-6} = 10^{-5}$ F.`,
        r`Ở 50 Hz: $X_C = \dfrac{1}{2\pi \times 50 \times 10^{-5}} \approx 318{,}3\ \Omega$.`,
        r`Ở 1 000 Hz: $X_C = \dfrac{1}{2\pi \times 1\,000 \times 10^{-5}} \approx 15{,}9\ \Omega$. Tần số tăng 20 lần thì dung kháng giảm 20 lần.`,
        r`Cuộn cảm ở 50 Hz: $X_L = 2\pi \times 50 \times 0{,}2 \approx 62{,}8\ \Omega$.`,
        r`Kết luận: $X_C \approx 318{,}3\ \Omega$ (50 Hz), $X_C \approx 15{,}9\ \Omega$ (1 000 Hz), $X_L \approx 62{,}8\ \Omega$ (50 Hz).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một điện trở có các vòng màu: nâu, đen, cam, nhũ vàng. Trị số của điện trở là`,
      options: [r`$1\ \mathrm{k\Omega} \pm 5\%$.`, r`$10\ \mathrm{k\Omega} \pm 5\%$.`, r`$103\ \Omega \pm 5\%$.`, r`$100\ \mathrm{k\Omega} \pm 5\%$.`],
      answer: 1,
      steps: [
        r`Nâu là 1, đen là 0: hai chữ số đầu là 10.`,
        r`Cam là 3: nhân với $10^3 = 1\,000$.`,
        r`$10 \times 1\,000 = 10\,000\ \Omega = 10\ \mathrm{k\Omega}$; nhũ vàng là $\pm 5\%$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hai điện trở $R_1 = 100\ \Omega$ và $R_2 = 150\ \Omega$ mắc song song. Điện trở tương đương là`,
      options: [r`$250\ \Omega$.`, r`$125\ \Omega$.`, r`$50\ \Omega$.`, r`$60\ \Omega$.`],
      answer: 3,
      steps: [
        r`Hai điện trở song song: $R = \dfrac{R_1 R_2}{R_1 + R_2}$.`,
        r`$R = \dfrac{100 \times 150}{100 + 150} = \dfrac{15\,000}{250}$.`,
        r`$R = 60\ \Omega$, nhỏ hơn cả hai điện trở thành phần. (250 Ω là khi mắc nối tiếp.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Một tụ điện $C = 100\ \mathrm{\mu F}$ và một cuộn cảm $L = 0{,}1$ H được dùng trong mạch điện xoay chiều tần số 50 Hz.`,
      statements: [
        {
          text: r`Dung kháng của tụ điện khoảng $31{,}8\ \Omega$.`,
          answer: true,
          steps: [
            r`$C = 100 \times 10^{-6} = 10^{-4}$ F.`,
            r`$X_C = \dfrac{1}{2\pi \times 50 \times 10^{-4}} \approx 31{,}8\ \Omega$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Cảm kháng của cuộn cảm khoảng $3{,}14\ \Omega$.`,
          answer: false,
          steps: [r`$X_L = 2\pi \times 50 \times 0{,}1 \approx 31{,}4\ \Omega$.`, r`Không phải 3,14 Ω. Phát biểu sai.`],
        },
        {
          text: r`Nếu tăng tần số lên 100 Hz thì dung kháng của tụ điện tăng gấp đôi.`,
          answer: false,
          explain: r`$X_C$ tỉ lệ nghịch với $f$: tần số tăng gấp đôi thì dung kháng giảm một nửa, còn khoảng $15{,}9\ \Omega$.`,
        },
        {
          text: r`Nếu nối tụ điện vào nguồn điện một chiều thì sau khi tụ tích đầy điện, không còn dòng điện chạy qua tụ.`,
          answer: true,
          explain: r`Giữa hai bản tụ là lớp cách điện, nên tụ ngăn dòng một chiều. Chỉ có dòng nạp ngắn lúc đầu.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một điện trở $100\ \Omega$ có dòng điện $0{,}1$ A chạy qua lâu dài. Nên chọn điện trở có công suất định mức nào trong các loại sau?`,
      options: [r`0,125 W.`, r`0,25 W.`, r`2 W.`, r`0,5 W.`],
      answer: 2,
      steps: [
        r`Công suất toả nhiệt: $P = I^2 R = 0{,}1^2 \times 100$.`,
        r`$P = 0{,}01 \times 100 = 1$ W.`,
        r`Công suất định mức phải lớn hơn 1 W. Trong các loại đã cho chỉ có 2 W thoả mãn.`,
      ],
    },
    {
      kind: "choice",
      q: r`Điện trở có ba vòng màu đầu là đỏ, đỏ, nâu. Trị số của nó là`,
      options: [r`$220\ \Omega$.`, r`$22\ \Omega$.`, r`$2{,}2\ \mathrm{k\Omega}$.`, r`$221\ \Omega$.`],
      answer: 0,
      steps: [
        r`Đỏ là 2, đỏ là 2: hai chữ số đầu là 22.`,
        r`Nâu là 1: nhân với $10^1 = 10$.`,
        r`$22 \times 10 = 220\ \Omega$.`,
      ],
    },
  ],
};
