// Vật lí 11, chương 3: Lực tương tác giữa các điện tích. Định luật Coulomb.
const r = String.raw;

export default {
  title: "Lực tương tác giữa các điện tích. Định luật Coulomb",
  goals: [
    r`Nêu được có hai loại điện tích, điện tích cùng dấu đẩy nhau, trái dấu hút nhau.`,
    r`Phát biểu được định luật Coulomb và viết được $F = k\dfrac{|q_1q_2|}{\varepsilon r^2}$.`,
    r`Tính được lực tương tác giữa hai điện tích điểm trong chân không và trong điện môi.`,
    r`Tìm được hợp lực do hai điện tích tác dụng lên một điện tích thứ ba nằm trên cùng đường thẳng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Chải tóc khô bằng lược nhựa rồi đưa lược lại gần mấy mẩu giấy vụn: giấy bay lên bám vào lược. Lược đã bị nhiễm điện và tác dụng lực lên giấy mà không cần chạm vào. Bài này cho em biết lực ấy lớn cỡ nào.`,
    },
    { type: "heading", text: "Điện tích và tương tác điện" },
    {
      type: "text",
      text: r`Có hai loại điện tích: điện tích dương và điện tích âm. Đơn vị điện tích là culông (C). Điện tích nhỏ nhất trong tự nhiên là điện tích nguyên tố $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$: proton mang điện tích $+e$, electron mang điện tích $-e$. Một vật thừa electron thì nhiễm điện âm, thiếu electron thì nhiễm điện dương.`,
    },
    {
      type: "text",
      text: r`Khi kích thước của vật mang điện rất nhỏ so với khoảng cách tới các vật khác, ta coi nó là một điện tích điểm. Các điện tích cùng dấu thì đẩy nhau, trái dấu thì hút nhau.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 170" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="110" cy="50" r="14"/><circle cx="210" cy="50" r="14"/><circle cx="110" cy="120" r="14"/><circle cx="210" cy="120" r="14"/><g stroke="#38b6ff" stroke-width="2.2"><line x1="96" y1="50" x2="60" y2="50"/><line x1="224" y1="50" x2="260" y2="50"/><line x1="124" y1="120" x2="150" y2="120"/><line x1="196" y1="120" x2="170" y2="120"/></g><g fill="#38b6ff" stroke="none"><path d="M52 50 l10 -4.500 v9 z"/><path d="M268 50 l-10 -4.500 v9 z"/><path d="M156 120 l-10 -4.500 v9 z"/><path d="M164 120 l10 -4.500 v9 z"/></g><g fill="currentColor" stroke="none"><text x="110" y="56" font-size="18" text-anchor="middle">+</text><text x="210" y="56" font-size="18" text-anchor="middle">+</text><text x="110" y="126" font-size="18" text-anchor="middle">+</text><text x="210" y="126" font-size="18" text-anchor="middle">−</text><text x="160" y="86" font-size="13" text-anchor="middle">cùng dấu: đẩy nhau</text><text x="160" y="160" font-size="13" text-anchor="middle">trái dấu: hút nhau</text></g></svg>`,
      caption: r`Lực mà hai điện tích tác dụng lên nhau nằm trên đường thẳng nối hai điện tích, cùng độ lớn, ngược chiều.`,
    },
    { type: "heading", text: "Định luật Coulomb" },
    {
      type: "key",
      title: "Định luật Coulomb",
      text: r`Lực hút hay đẩy giữa hai điện tích điểm đặt trong chân không có phương trùng với đường thẳng nối hai điện tích, có độ lớn tỉ lệ thuận với tích độ lớn hai điện tích và tỉ lệ nghịch với bình phương khoảng cách giữa chúng: $F = k\dfrac{|q_1q_2|}{r^2}$, với $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$, $q_1, q_2$ (C), $r$ (m), $F$ (N).`,
    },
    {
      type: "text",
      text: r`Khoảng cách tăng 2 lần thì lực giảm $2^2 = 4$ lần. Khoảng cách giảm 3 lần thì lực tăng 9 lần. Nhớ đổi $r$ ra mét trước khi thay số.`,
    },
    {
      type: "example",
      q: r`Hai điện tích điểm $q_1 = 2 \cdot 10^{-8}\ \mathrm{C}$ và $q_2 = -4{,}5 \cdot 10^{-8}\ \mathrm{C}$ đặt cách nhau $3\ \mathrm{cm}$ trong chân không. Hai điện tích hút hay đẩy nhau? Tính độ lớn lực tương tác giữa chúng. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$.`,
      steps: [
        r`$q_1 > 0$, $q_2 < 0$: hai điện tích trái dấu nên hút nhau.`,
        r`Đổi $r = 3\ \mathrm{cm} = 0{,}03\ \mathrm{m}$, nên $r^2 = 9 \cdot 10^{-4}\ \mathrm{m^2}$.`,
        r`$F = k\dfrac{|q_1q_2|}{r^2} = 9 \cdot 10^9 \cdot \dfrac{2 \cdot 10^{-8} \cdot 4{,}5 \cdot 10^{-8}}{9 \cdot 10^{-4}}$.`,
        r`$F = 9 \cdot 10^{-3}\ \mathrm{N}$.`,
      ],
    },
    { type: "heading", text: "Lực tương tác trong điện môi" },
    {
      type: "text",
      text: r`Điện môi là môi trường cách điện, ví dụ không khí, dầu, nước nguyên chất, thuỷ tinh. Đặt hai điện tích trong điện môi đồng tính thì lực tương tác giảm đi $\varepsilon$ lần so với trong chân không. Số $\varepsilon \geq 1$ gọi là hằng số điện môi. Chân không có $\varepsilon = 1$, không khí có $\varepsilon \approx 1$.`,
    },
    {
      type: "key",
      title: "Lực Coulomb trong điện môi",
      text: r`$F = k\dfrac{|q_1q_2|}{\varepsilon r^2}$. Hằng số điện môi $\varepsilon$ không có đơn vị, cho biết lực giảm bao nhiêu lần so với khi đặt trong chân không.`,
    },
    {
      type: "example",
      q: r`Ba điểm $A$, $M$, $B$ thẳng hàng, $M$ là trung điểm của $AB$, $AB = 10\ \mathrm{cm}$, tất cả đặt trong không khí. Tại $A$ đặt $q_1 = 8 \cdot 10^{-9}\ \mathrm{C}$, tại $B$ đặt $q_2 = -8 \cdot 10^{-9}\ \mathrm{C}$, tại $M$ đặt $q_0 = 10^{-9}\ \mathrm{C}$. Tìm hợp lực tác dụng lên $q_0$. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$.`,
      figure: r`<svg viewBox="0 0 320 110" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="55" x2="280" y2="55" stroke-dasharray="4 3" stroke-width="1"/><circle cx="40" cy="55" r="11"/><circle cx="160" cy="55" r="8"/><circle cx="280" cy="55" r="11"/><g stroke="#38b6ff" stroke-width="2.2"><line x1="168" y1="45" x2="218" y2="45"/><line x1="168" y1="65" x2="218" y2="65"/></g><g fill="#38b6ff" stroke="none"><path d="M226 45 l-10 -4.500 v9 z"/><path d="M226 65 l-10 -4.500 v9 z"/></g><g fill="currentColor" stroke="none"><text x="40" y="60" font-size="15" text-anchor="middle">+</text><text x="280" y="60" font-size="15" text-anchor="middle">−</text><text x="160" y="60" font-size="12" text-anchor="middle">+</text><text x="40" y="88" font-size="13" text-anchor="middle">A (q₁)</text><text x="160" y="92" font-size="13" text-anchor="middle">M (q₀)</text><text x="280" y="88" font-size="13" text-anchor="middle">B (q₂)</text><text x="232" y="40" font-size="13">F₁</text><text x="232" y="74" font-size="13">F₂</text></g></svg>`,
      steps: [
        r`$MA = MB = 5\ \mathrm{cm} = 0{,}05\ \mathrm{m}$. Hai lực có cùng độ lớn vì $|q_1| = |q_2|$.`,
        r`$F_1 = F_2 = k\dfrac{|q_1q_0|}{MA^2} = 9 \cdot 10^9 \cdot \dfrac{8 \cdot 10^{-9} \cdot 10^{-9}}{0{,}05^2} = 2{,}88 \cdot 10^{-5}\ \mathrm{N}$.`,
        r`$q_1$ và $q_0$ cùng dấu nên $q_1$ đẩy $q_0$ ra xa $A$, tức là hướng về $B$.`,
        r`$q_2$ và $q_0$ trái dấu nên $q_2$ hút $q_0$ về phía $B$. Hai lực cùng chiều.`,
        r`Hợp lực hướng từ $M$ về $B$, độ lớn $F = F_1 + F_2 = 5{,}76 \cdot 10^{-5}\ \mathrm{N}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Cùng dấu đẩy, trái dấu hút. Độ lớn: $F = k\dfrac{|q_1q_2|}{\varepsilon r^2}$ với $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$, $r$ tính bằng mét. Lực tỉ lệ nghịch với bình phương khoảng cách. Khi có nhiều điện tích, tìm từng lực rồi cộng các vectơ lực.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: để $r$ theo xentimét khi thay số. $3\ \mathrm{cm}$ phải đổi thành $0{,}03\ \mathrm{m}$.`,
        r`Lỗi hay gặp: quên bình phương khoảng cách, chia cho $r$ thay vì $r^2$.`,
        r`Lỗi hay gặp: cộng độ lớn các lực mà không xét chiều. Hai lực ngược chiều thì phải trừ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Giữ nguyên độ lớn hai điện tích điểm, tăng khoảng cách giữa chúng lên 2 lần thì độ lớn lực tương tác giữa chúng`,
      options: [r`tăng 2 lần.`, r`giảm 2 lần.`, r`giảm 4 lần.`, r`tăng 4 lần.`],
      answer: 2,
      explain: r`Lực Coulomb tỉ lệ nghịch với $r^2$. Khoảng cách tăng 2 lần thì $r^2$ tăng 4 lần, nên lực giảm 4 lần.`,
    },
    {
      kind: "choice",
      q: r`Hai điện tích điểm $q_1 = q_2 = 3 \cdot 10^{-7}\ \mathrm{C}$ đặt cách nhau $30\ \mathrm{cm}$ trong chân không. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$. Độ lớn lực tương tác giữa chúng là`,
      options: [r`$9 \cdot 10^{-3}\ \mathrm{N}$.`, r`$2{,}7 \cdot 10^{-3}\ \mathrm{N}$.`, r`$9 \cdot 10^{-7}\ \mathrm{N}$.`, r`$8{,}1 \cdot 10^{-4}\ \mathrm{N}$.`],
      answer: 0,
      steps: [
        r`Đổi $r = 30\ \mathrm{cm} = 0{,}3\ \mathrm{m}$, $r^2 = 0{,}09\ \mathrm{m^2}$.`,
        r`$|q_1q_2| = (3 \cdot 10^{-7})^2 = 9 \cdot 10^{-14}\ \mathrm{C^2}$.`,
        r`$F = 9 \cdot 10^9 \cdot \dfrac{9 \cdot 10^{-14}}{0{,}09} = 9 \cdot 10^{-3}\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Hai quả cầu kim loại nhỏ giống hệt nhau mang điện tích $q_1 = 2 \cdot 10^{-8}\ \mathrm{C}$ và $q_2 = -6 \cdot 10^{-8}\ \mathrm{C}$, đặt cách nhau $6\ \mathrm{cm}$. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$.`,
      statements: [
        { text: r`Hai quả cầu hút nhau.`, answer: true, explain: r`$q_1 > 0$, $q_2 < 0$: hai điện tích trái dấu nên hút nhau.` },
        {
          text: r`Nếu đặt trong chân không, lực tương tác giữa hai quả cầu có độ lớn $3 \cdot 10^{-3}\ \mathrm{N}$.`,
          answer: true,
          steps: [
            r`$r = 0{,}06\ \mathrm{m}$, $r^2 = 3{,}6 \cdot 10^{-3}\ \mathrm{m^2}$; $|q_1q_2| = 1{,}2 \cdot 10^{-15}\ \mathrm{C^2}$.`,
            r`$F = 9 \cdot 10^9 \cdot \dfrac{1{,}2 \cdot 10^{-15}}{3{,}6 \cdot 10^{-3}} = 3 \cdot 10^{-3}\ \mathrm{N}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu đặt trong dầu có hằng số điện môi $\varepsilon = 2$ (vẫn cách nhau $6\ \mathrm{cm}$), lực tương tác có độ lớn $6 \cdot 10^{-3}\ \mathrm{N}$.`,
          answer: false,
          steps: [r`Trong điện môi lực giảm $\varepsilon$ lần: $F' = \dfrac{F}{\varepsilon} = \dfrac{3 \cdot 10^{-3}}{2} = 1{,}5 \cdot 10^{-3}\ \mathrm{N}$.`, r`$6 \cdot 10^{-3}\ \mathrm{N}$ là kết quả nhân với $\varepsilon$ thay vì chia. Phát biểu sai.`],
        },
        {
          text: r`Cho hai quả cầu chạm nhau rồi đưa về vị trí cũ thì chúng vẫn hút nhau.`,
          answer: false,
          steps: [
            r`Hai quả cầu giống hệt nhau nên sau khi chạm, điện tích chia đều: $q' = \dfrac{q_1 + q_2}{2} = \dfrac{2 \cdot 10^{-8} - 6 \cdot 10^{-8}}{2} = -2 \cdot 10^{-8}\ \mathrm{C}$.`,
            r`Hai quả cầu mang điện tích cùng dấu nên đẩy nhau. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong nguyên tử hiđrô, electron cách hạt nhân (một proton) khoảng $5{,}3 \cdot 10^{-11}\ \mathrm{m}$. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$, $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$. Lực hút giữa electron và hạt nhân có độ lớn $x \cdot 10^{-8}\ \mathrm{N}$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "8,2",
      steps: [
        r`Hai hạt có điện tích $+e$ và $-e$, nên $|q_1q_2| = e^2 = (1{,}6 \cdot 10^{-19})^2 = 2{,}56 \cdot 10^{-38}\ \mathrm{C^2}$.`,
        r`$r^2 = (5{,}3 \cdot 10^{-11})^2 = 2{,}809 \cdot 10^{-21}\ \mathrm{m^2}$.`,
        r`$F = 9 \cdot 10^9 \cdot \dfrac{2{,}56 \cdot 10^{-38}}{2{,}809 \cdot 10^{-21}} \approx 8{,}2 \cdot 10^{-8}\ \mathrm{N}$.`,
        r`Vậy $x = 8{,}2$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hai điện tích điểm bằng nhau $q = 4 \cdot 10^{-8}\ \mathrm{C}$ đặt trong không khí đẩy nhau một lực $0{,}016\ \mathrm{N}$. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$. Khoảng cách giữa hai điện tích bằng bao nhiêu xentimét?`,
      answer: "3",
      steps: [
        r`Từ $F = k\dfrac{q^2}{r^2}$ suy ra $r^2 = \dfrac{kq^2}{F}$.`,
        r`$r^2 = \dfrac{9 \cdot 10^9 \cdot (4 \cdot 10^{-8})^2}{0{,}016} = \dfrac{1{,}44 \cdot 10^{-5}}{0{,}016} = 9 \cdot 10^{-4}\ \mathrm{m^2}$.`,
        r`$r = 0{,}03\ \mathrm{m} = 3\ \mathrm{cm}$.`,
      ],
    },
  ],
};
