// Vật lí 11, chương 3: Ghép tụ điện. Năng lượng và ứng dụng của tụ điện.
const r = String.raw;

export default {
  title: "Ghép tụ điện. Năng lượng và ứng dụng của tụ điện",
  goals: [
    r`Tính được điện dung tương đương của bộ tụ ghép nối tiếp và ghép song song.`,
    r`Tìm được điện tích, hiệu điện thế của từng tụ trong bộ.`,
    r`Tính được năng lượng của tụ điện $W = \dfrac{1}{2}QU = \dfrac{1}{2}CU^2 = \dfrac{Q^2}{2C}$.`,
    r`Nêu được vài ứng dụng của tụ điện: đèn flash, máy khử rung tim, lọc nguồn, màn hình cảm ứng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Đèn flash của máy ảnh lóe sáng chỉ trong khoảng một phần nghìn giây, nhưng rất chói. Pin nhỏ không thể cấp ngay một công suất lớn như vậy. Bí quyết: pin nạp từ từ cho một tụ điện, rồi tụ nhả hết năng lượng trong nháy mắt.`,
    },
    { type: "heading", text: "Ghép tụ điện nối tiếp" },
    {
      type: "text",
      text: r`Khi ghép nối tiếp, bản âm của tụ này nối với bản dương của tụ kia. Khi nạp điện, mọi tụ có cùng điện tích. Hiệu điện thế của cả bộ bằng tổng hiệu điện thế các tụ.`,
    },
    {
      type: "key",
      title: "Bộ tụ ghép nối tiếp",
      text: r`$Q = Q_1 = Q_2 = \ldots$; $U = U_1 + U_2 + \ldots$; $\dfrac{1}{C_b} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \ldots$ Điện dung của bộ nhỏ hơn điện dung của từng tụ. Hai tụ: $C_b = \dfrac{C_1C_2}{C_1 + C_2}$.`,
    },
    { type: "heading", text: "Ghép tụ điện song song" },
    {
      type: "text",
      text: r`Khi ghép song song, các bản dương nối chung với nhau, các bản âm nối chung với nhau. Mọi tụ có cùng hiệu điện thế. Điện tích của bộ bằng tổng điện tích các tụ.`,
    },
    {
      type: "key",
      title: "Bộ tụ ghép song song",
      text: r`$U = U_1 = U_2 = \ldots$; $Q = Q_1 + Q_2 + \ldots$; $C_b = C_1 + C_2 + \ldots$ Điện dung của bộ lớn hơn điện dung của từng tụ.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 300 232" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="30" cy="50" r="3"/><line x1="33" y1="50" x2="100" y2="50"/><line x1="100" y1="36" x2="100" y2="64" stroke="#38b6ff" stroke-width="3"/><line x1="108" y1="36" x2="108" y2="64" stroke="#38b6ff" stroke-width="3"/><line x1="108" y1="50" x2="180" y2="50"/><line x1="180" y1="36" x2="180" y2="64" stroke="#38b6ff" stroke-width="3"/><line x1="188" y1="36" x2="188" y2="64" stroke="#38b6ff" stroke-width="3"/><line x1="188" y1="50" x2="267" y2="50"/><circle cx="270" cy="50" r="3"/><circle cx="30" cy="160" r="3"/><line x1="33" y1="160" x2="80" y2="160"/><line x1="80" y1="125" x2="80" y2="195"/><line x1="80" y1="125" x2="146" y2="125"/><line x1="80" y1="195" x2="146" y2="195"/><line x1="146" y1="111" x2="146" y2="139" stroke="#38b6ff" stroke-width="3"/><line x1="154" y1="111" x2="154" y2="139" stroke="#38b6ff" stroke-width="3"/><line x1="146" y1="181" x2="146" y2="209" stroke="#38b6ff" stroke-width="3"/><line x1="154" y1="181" x2="154" y2="209" stroke="#38b6ff" stroke-width="3"/><line x1="154" y1="125" x2="220" y2="125"/><line x1="154" y1="195" x2="220" y2="195"/><line x1="220" y1="125" x2="220" y2="195"/><line x1="220" y1="160" x2="267" y2="160"/><circle cx="270" cy="160" r="3"/><g fill="currentColor" stroke="none"><text x="104" y="28" font-size="13" text-anchor="middle">C₁</text><text x="184" y="28" font-size="13" text-anchor="middle">C₂</text><text x="30" y="78" font-size="13" text-anchor="middle">A</text><text x="270" y="78" font-size="13" text-anchor="middle">B</text><text x="150" y="104" font-size="13" text-anchor="middle">C₁</text><text x="150" y="228" font-size="13" text-anchor="middle">C₂</text><text x="30" y="184" font-size="13" text-anchor="middle">A</text><text x="270" y="184" font-size="13" text-anchor="middle">B</text></g></svg>`,
      caption: r`Trên: hai tụ ghép nối tiếp, cùng điện tích. Dưới: hai tụ ghép song song, cùng hiệu điện thế.`,
    },
    {
      type: "example",
      q: r`Hai tụ $C_1 = 3\ \mu\mathrm{F}$ và $C_2 = 6\ \mu\mathrm{F}$ ghép nối tiếp rồi nối với nguồn $12\ \mathrm{V}$. Tính điện dung của bộ, điện tích và hiệu điện thế của từng tụ. Nếu ghép song song hai tụ này vào nguồn đó thì điện tích của bộ là bao nhiêu?`,
      steps: [
        r`Nối tiếp: $C_b = \dfrac{C_1C_2}{C_1 + C_2} = \dfrac{3 \cdot 6}{3 + 6} = 2\ \mu\mathrm{F}$.`,
        r`Điện tích mỗi tụ bằng điện tích của bộ: $Q = C_bU = 2 \cdot 12 = 24\ \mu\mathrm{C}$.`,
        r`$U_1 = \dfrac{Q}{C_1} = \dfrac{24}{3} = 8\ \mathrm{V}$, $U_2 = \dfrac{Q}{C_2} = \dfrac{24}{6} = 4\ \mathrm{V}$. Kiểm tra: $8 + 4 = 12\ \mathrm{V}$.`,
        r`Song song: $C_b = 3 + 6 = 9\ \mu\mathrm{F}$, $Q = 9 \cdot 12 = 108\ \mu\mathrm{C}$.`,
      ],
    },
    { type: "heading", text: "Năng lượng của tụ điện" },
    {
      type: "text",
      text: r`Muốn nạp điện cho tụ, nguồn phải thực hiện công để đưa điện tích từ bản này sang bản kia, chống lại lực đẩy của điện tích đã có trên bản. Công đó được dự trữ thành năng lượng điện trường giữa hai bản tụ. Khi tụ phóng điện, năng lượng này được giải phóng.`,
    },
    {
      type: "key",
      title: "Năng lượng của tụ điện",
      text: r`$W = \dfrac{1}{2}QU = \dfrac{1}{2}CU^2 = \dfrac{Q^2}{2C}$, với $W$ (J), $Q$ (C), $U$ (V), $C$ (F). Còn nối nguồn ($U$ không đổi) thì dùng $\dfrac{1}{2}CU^2$; đã ngắt nguồn ($Q$ không đổi) thì dùng $\dfrac{Q^2}{2C}$.`,
    },
    {
      type: "example",
      q: r`Tụ điện trong đèn flash có điện dung $220\ \mu\mathrm{F}$, được nạp đến hiệu điện thế $300\ \mathrm{V}$. Tính năng lượng của tụ. Nếu tụ phóng hết năng lượng trong $1\ \mathrm{ms}$ thì công suất trung bình là bao nhiêu?`,
      steps: [
        r`Đổi $C = 220\ \mu\mathrm{F} = 2{,}2 \cdot 10^{-4}\ \mathrm{F}$.`,
        r`$W = \dfrac{1}{2}CU^2 = \dfrac{1}{2} \cdot 2{,}2 \cdot 10^{-4} \cdot 300^2 = 9{,}9\ \mathrm{J}$.`,
        r`Công suất trung bình: $P = \dfrac{W}{t} = \dfrac{9{,}9}{10^{-3}}$.`,
        r`$P = 9\,900\ \mathrm{W} \approx 10\ \mathrm{kW}$, lớn hơn rất nhiều so với công suất pin có thể cấp.`,
      ],
    },
    { type: "heading", text: "Ứng dụng của tụ điện" },
    {
      type: "list",
      items: [
        r`Tích trữ rồi giải phóng năng lượng thật nhanh: đèn flash, máy khử rung tim (sốc điện cứu người ngừng tim).`,
        r`Lọc nguồn: trong bộ sạc, tụ điện nạp khi điện áp lên cao và nhả khi điện áp xuống thấp, làm điện áp ra phẳng hơn.`,
        r`Nguồn dự phòng tức thời: giữ cho mạch chạy thêm một lúc khi mất điện đột ngột (ví dụ để kịp lưu dữ liệu).`,
        r`Cảm biến: màn hình cảm ứng điện dung nhận biết ngón tay vì ngón tay làm thay đổi điện dung tại chỗ chạm; micro tụ điện biến dao động âm thanh thành tín hiệu điện.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Nối tiếp: cùng $Q$, $U$ cộng lại, $\dfrac{1}{C_b} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \ldots$ Song song: cùng $U$, $Q$ cộng lại, $C_b = C_1 + C_2 + \ldots$ Năng lượng tụ: $W = \dfrac{1}{2}QU = \dfrac{1}{2}CU^2 = \dfrac{Q^2}{2C}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nhầm công thức ghép tụ với ghép điện trở. Với tụ, song song thì cộng thẳng $C$, nối tiếp thì cộng nghịch đảo (ngược với điện trở).`,
        r`Lỗi hay gặp: quên hệ số $\dfrac{1}{2}$ trong công thức năng lượng.`,
        r`Lỗi hay gặp: chia đều hiệu điện thế cho các tụ nối tiếp. Tụ nào có điện dung nhỏ hơn thì chịu hiệu điện thế lớn hơn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hai tụ điện có điện dung $4\ \mu\mathrm{F}$ và $12\ \mu\mathrm{F}$ ghép nối tiếp. Điện dung của bộ tụ là`,
      options: [r`$16\ \mu\mathrm{F}$.`, r`$8\ \mu\mathrm{F}$.`, r`$48\ \mu\mathrm{F}$.`, r`$3\ \mu\mathrm{F}$.`],
      answer: 3,
      steps: [r`Nối tiếp: $C_b = \dfrac{C_1C_2}{C_1 + C_2} = \dfrac{4 \cdot 12}{4 + 12} = \dfrac{48}{16}$.`, r`$C_b = 3\ \mu\mathrm{F}$, nhỏ hơn cả hai tụ. ($16\ \mu\mathrm{F}$ là kết quả của ghép song song.)`],
    },
    {
      kind: "choice",
      q: r`Một tụ điện $10\ \mu\mathrm{F}$ được nạp đến hiệu điện thế $20\ \mathrm{V}$. Năng lượng của tụ là`,
      options: [r`$2 \cdot 10^{-3}\ \mathrm{J}$.`, r`$4 \cdot 10^{-3}\ \mathrm{J}$.`, r`$10^{-4}\ \mathrm{J}$.`, r`$2 \cdot 10^{-4}\ \mathrm{J}$.`],
      answer: 0,
      steps: [r`$C = 10^{-5}\ \mathrm{F}$.`, r`$W = \dfrac{1}{2}CU^2 = \dfrac{1}{2} \cdot 10^{-5} \cdot 20^2 = 2 \cdot 10^{-3}\ \mathrm{J}$.`],
    },
    {
      kind: "tf",
      q: r`Cho bộ tụ như hình: $C_1 = 2\ \mu\mathrm{F}$ ghép song song với $C_2 = 4\ \mu\mathrm{F}$, cụm này ghép nối tiếp với $C_3 = 3\ \mu\mathrm{F}$. Đặt vào $A$, $B$ hiệu điện thế $9\ \mathrm{V}$.`,
      figure: r`<svg viewBox="0 0 320 170" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="20" cy="85" r="3"/><line x1="23" y1="85" x2="60" y2="85"/><line x1="60" y1="45" x2="60" y2="125"/><line x1="60" y1="45" x2="116" y2="45"/><line x1="60" y1="125" x2="116" y2="125"/><line x1="116" y1="31" x2="116" y2="59" stroke="#38b6ff" stroke-width="3"/><line x1="124" y1="31" x2="124" y2="59" stroke="#38b6ff" stroke-width="3"/><line x1="116" y1="111" x2="116" y2="139" stroke="#38b6ff" stroke-width="3"/><line x1="124" y1="111" x2="124" y2="139" stroke="#38b6ff" stroke-width="3"/><line x1="124" y1="45" x2="170" y2="45"/><line x1="124" y1="125" x2="170" y2="125"/><line x1="170" y1="45" x2="170" y2="125"/><line x1="170" y1="85" x2="226" y2="85"/><line x1="226" y1="71" x2="226" y2="99" stroke="#38b6ff" stroke-width="3"/><line x1="234" y1="71" x2="234" y2="99" stroke="#38b6ff" stroke-width="3"/><line x1="234" y1="85" x2="297" y2="85"/><circle cx="300" cy="85" r="3"/><circle cx="170" cy="85" r="2.5" fill="currentColor"/><g fill="currentColor" stroke="none"><text x="120" y="24" font-size="13" text-anchor="middle">C₁</text><text x="120" y="158" font-size="13" text-anchor="middle">C₂</text><text x="230" y="64" font-size="13" text-anchor="middle">C₃</text><text x="20" y="108" font-size="13" text-anchor="middle">A</text><text x="300" y="108" font-size="13" text-anchor="middle">B</text><text x="186" y="104" font-size="13" text-anchor="middle">M</text></g></svg>`,
      statements: [
        {
          text: r`Điện dung của bộ tụ là $2\ \mu\mathrm{F}$.`,
          answer: true,
          steps: [r`$C_{12} = C_1 + C_2 = 2 + 4 = 6\ \mu\mathrm{F}$.`, r`$C_b = \dfrac{C_{12}C_3}{C_{12} + C_3} = \dfrac{6 \cdot 3}{6 + 3} = 2\ \mu\mathrm{F}$. Phát biểu đúng.`],
        },
        {
          text: r`Hiệu điện thế giữa hai bản tụ $C_3$ là $3\ \mathrm{V}$.`,
          answer: false,
          steps: [r`$Q = C_bU = 2 \cdot 9 = 18\ \mu\mathrm{C}$; $C_3$ nối tiếp nên $Q_3 = 18\ \mu\mathrm{C}$.`, r`$U_3 = \dfrac{Q_3}{C_3} = \dfrac{18}{3} = 6\ \mathrm{V}$, không phải $3\ \mathrm{V}$. Phát biểu sai.`],
        },
        {
          text: r`Điện tích của tụ $C_1$ là $9\ \mu\mathrm{C}$.`,
          answer: false,
          steps: [
            r`Cụm $C_{12}$ có $U_{AM} = 9 - 6 = 3\ \mathrm{V}$.`,
            r`$Q_1 = C_1U_{AM} = 2 \cdot 3 = 6\ \mu\mathrm{C}$ (và $Q_2 = 12\ \mu\mathrm{C}$). $9\ \mu\mathrm{C}$ là kết quả chia đều $18\ \mu\mathrm{C}$, sai vì hai tụ khác điện dung. Phát biểu sai.`,
          ],
        },
        {
          text: r`Năng lượng của cả bộ tụ là $81\ \mu\mathrm{J}$.`,
          answer: true,
          steps: [r`$W = \dfrac{1}{2}C_bU^2 = \dfrac{1}{2} \cdot 2 \cdot 10^{-6} \cdot 9^2 = 8{,}1 \cdot 10^{-5}\ \mathrm{J}$.`, r`$W = 81\ \mu\mathrm{J}$. Phát biểu đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Máy khử rung tim dùng một tụ điện $32\ \mu\mathrm{F}$ được nạp đến hiệu điện thế $5\,000\ \mathrm{V}$. Năng lượng tụ dự trữ là bao nhiêu jun?`,
      answer: "400",
      steps: [
        r`Đổi $C = 32\ \mu\mathrm{F} = 3{,}2 \cdot 10^{-5}\ \mathrm{F}$.`,
        r`$W = \dfrac{1}{2}CU^2 = \dfrac{1}{2} \cdot 3{,}2 \cdot 10^{-5} \cdot (5 \cdot 10^3)^2$.`,
        r`$W = 1{,}6 \cdot 10^{-5} \cdot 2{,}5 \cdot 10^7 = 400\ \mathrm{J}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một tụ điện phẳng $5\ \mu\mathrm{F}$ được nạp đến $40\ \mathrm{V}$ rồi ngắt khỏi nguồn. Sau đó kéo hai bản ra xa để điện dung giảm còn một nửa. Năng lượng của tụ lúc sau là bao nhiêu milijun (mJ)?`,
      answer: "8",
      steps: [
        r`Điện tích của tụ: $Q = CU = 5 \cdot 10^{-6} \cdot 40 = 2 \cdot 10^{-4}\ \mathrm{C}$. Ngắt nguồn nên $Q$ giữ nguyên.`,
        r`Điện dung lúc sau: $C' = 2{,}5 \cdot 10^{-6}\ \mathrm{F}$.`,
        r`$W' = \dfrac{Q^2}{2C'} = \dfrac{(2 \cdot 10^{-4})^2}{2 \cdot 2{,}5 \cdot 10^{-6}} = \dfrac{4 \cdot 10^{-8}}{5 \cdot 10^{-6}} = 8 \cdot 10^{-3}\ \mathrm{J}$.`,
        r`$W' = 8\ \mathrm{mJ}$, gấp đôi lúc đầu ($4\ \mathrm{mJ}$). Phần tăng thêm do công của lực kéo hai bản ra.`,
      ],
    },
  ],
};
