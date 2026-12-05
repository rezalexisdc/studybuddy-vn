// Vật lí 11, chương 3: Tụ điện và điện dung.
const r = String.raw;

export default {
  title: "Tụ điện và điện dung",
  goals: [
    r`Mô tả được cấu tạo của tụ điện, nhận ra kí hiệu tụ điện trong sơ đồ mạch.`,
    r`Nêu được định nghĩa điện dung $C = \dfrac{Q}{U}$ và các đơn vị F, µF, nF, pF.`,
    r`Tính được điện tích, hiệu điện thế, điện dung của tụ điện; đọc được số ghi trên vỏ tụ.`,
    r`Nêu được điện dung của tụ phẳng phụ thuộc diện tích bản, khoảng cách giữa hai bản và điện môi.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Tháo vỏ một bộ sạc điện thoại, em sẽ thấy những "lon" nhỏ hình trụ có ghi kiểu "470 µF 16 V". Đó là tụ điện: linh kiện dùng để tích điện rồi nhả điện khi cần. Hầu như mạch điện tử nào cũng có tụ điện.`,
    },
    { type: "heading", text: "Tụ điện" },
    {
      type: "key",
      title: "Tụ điện",
      text: r`Tụ điện là một hệ gồm hai vật dẫn đặt gần nhau và ngăn cách nhau bằng một lớp cách điện (điện môi). Mỗi vật dẫn gọi là một bản của tụ điện. Tụ điện phẳng gồm hai bản kim loại phẳng đặt song song.`,
    },
    {
      type: "text",
      text: r`Nối hai bản với hai cực của nguồn điện, electron dồn về một bản và rời khỏi bản kia. Hai bản tích điện trái dấu, cùng độ lớn $Q$. Ta gọi $Q$ là điện tích của tụ điện. Ngắt nguồn ra, tụ vẫn giữ điện tích. Nối hai bản bằng một dây dẫn thì tụ phóng điện.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="130" y1="30" x2="130" y2="120" stroke-width="4"/><line x1="170" y1="30" x2="170" y2="120" stroke-width="4"/><g stroke="#38b6ff" stroke-width="1.6"><line x1="134" y1="50" x2="160" y2="50"/><line x1="134" y1="75" x2="160" y2="75"/><line x1="134" y1="100" x2="160" y2="100"/></g><g fill="#38b6ff" stroke="none"><path d="M166 50 l-8 -3.500 v7 z"/><path d="M166 75 l-8 -3.500 v7 z"/><path d="M166 100 l-8 -3.500 v7 z"/></g><polyline points="130,75 80,75 80,165 145,165"/><polyline points="170,75 220,75 220,165 155,165"/><line x1="145" y1="150" x2="145" y2="180"/><line x1="155" y1="157" x2="155" y2="173" stroke-width="3"/><g fill="currentColor" stroke="none"><text x="118" y="42" font-size="14" text-anchor="middle">+</text><text x="118" y="68" font-size="14" text-anchor="middle">+</text><text x="118" y="94" font-size="14" text-anchor="middle">+</text><text x="118" y="120" font-size="14" text-anchor="middle">+</text><text x="182" y="42" font-size="14" text-anchor="middle">−</text><text x="182" y="68" font-size="14" text-anchor="middle">−</text><text x="182" y="94" font-size="14" text-anchor="middle">−</text><text x="182" y="120" font-size="14" text-anchor="middle">−</text><text x="150" y="40" font-size="13" text-anchor="middle">E</text><text x="108" y="25" font-size="13" text-anchor="middle">+Q</text><text x="192" y="25" font-size="13" text-anchor="middle">−Q</text><text x="150" y="197" font-size="13" text-anchor="middle">nguồn U</text></g></svg>`,
      caption: r`Tụ điện phẳng nối với nguồn: bản nối với cực dương tích điện +Q, bản kia tích điện −Q. Giữa hai bản có điện trường gần như đều. Trong sơ đồ mạch, tụ điện được vẽ bằng hai vạch song song.`,
    },
    { type: "heading", text: "Điện dung" },
    {
      type: "text",
      text: r`Với cùng một tụ điện, đặt hiệu điện thế càng lớn thì tụ tích được điện tích càng lớn, và $Q$ tỉ lệ thuận với $U$. Tỉ số $\dfrac{Q}{U}$ không đổi với mỗi tụ, nhưng khác nhau giữa các tụ. Tỉ số đó cho biết tụ "chứa" điện giỏi đến đâu.`,
    },
    {
      type: "key",
      title: "Điện dung",
      text: r`Điện dung của tụ điện đặc trưng cho khả năng tích điện của tụ ở một hiệu điện thế nhất định: $C = \dfrac{Q}{U}$. Đơn vị là fara (F): $1\ \mathrm{F} = 1\ \mathrm{C/V}$. Fara rất lớn nên thường dùng $1\ \mu\mathrm{F} = 10^{-6}\ \mathrm{F}$, $1\ \mathrm{nF} = 10^{-9}\ \mathrm{F}$, $1\ \mathrm{pF} = 10^{-12}\ \mathrm{F}$.`,
    },
    {
      type: "text",
      text: r`Trên vỏ tụ thường ghi hai số: điện dung và hiệu điện thế giới hạn. Ví dụ "470 µF – 16 V". Nếu đặt hiệu điện thế lớn hơn giới hạn, lớp điện môi bị đánh thủng và tụ hỏng (có khi phồng hoặc nổ).`,
    },
    {
      type: "example",
      q: r`Một tụ điện ghi $470\ \mu\mathrm{F} - 16\ \mathrm{V}$. Tính điện tích của tụ khi nối tụ với nguồn $10\ \mathrm{V}$, và điện tích lớn nhất tụ có thể tích được.`,
      steps: [
        r`$C = 470\ \mu\mathrm{F} = 4{,}7 \cdot 10^{-4}\ \mathrm{F}$.`,
        r`Với $U = 10\ \mathrm{V}$: $Q = CU = 4{,}7 \cdot 10^{-4} \cdot 10 = 4{,}7 \cdot 10^{-3}\ \mathrm{C}$.`,
        r`Điện tích lớn nhất ứng với hiệu điện thế giới hạn $U_{max} = 16\ \mathrm{V}$: $Q_{max} = 4{,}7 \cdot 10^{-4} \cdot 16$.`,
        r`$Q_{max} \approx 7{,}52 \cdot 10^{-3}\ \mathrm{C}$.`,
      ],
    },
    { type: "heading", text: "Điện dung của tụ điện phẳng" },
    {
      type: "text",
      text: r`Điện dung chỉ phụ thuộc vào cấu tạo của tụ, không phụ thuộc vào $Q$ hay $U$. Với tụ phẳng: hai bản càng rộng, đặt càng gần nhau, điện môi giữa hai bản có $\varepsilon$ càng lớn thì điện dung càng lớn.`,
    },
    {
      type: "key",
      title: "Điện dung của tụ phẳng",
      text: r`$C = \dfrac{\varepsilon S}{4\pi k d}$, với $S$ ($\mathrm{m^2}$) là diện tích phần đối diện của mỗi bản, $d$ (m) là khoảng cách giữa hai bản, $\varepsilon$ là hằng số điện môi, $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$.`,
    },
    {
      type: "example",
      q: r`Tụ phẳng không khí ($\varepsilon = 1$) có hai bản hình vuông, diện tích mỗi bản $200\ \mathrm{cm^2}$, cách nhau $2\ \mathrm{mm}$. Tính điện dung của tụ. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$.`,
      steps: [
        r`Đổi $S = 200\ \mathrm{cm^2} = 0{,}02\ \mathrm{m^2}$, $d = 2\ \mathrm{mm} = 0{,}002\ \mathrm{m}$.`,
        r`$C = \dfrac{\varepsilon S}{4\pi k d} = \dfrac{1 \cdot 0{,}02}{4\pi \cdot 9 \cdot 10^9 \cdot 0{,}002}$.`,
        r`Mẫu số: $4\pi \cdot 9 \cdot 10^9 \cdot 0{,}002 \approx 2{,}26 \cdot 10^8$.`,
        r`$C \approx 8{,}8 \cdot 10^{-11}\ \mathrm{F} = 88\ \mathrm{pF}$. Tụ to cỡ bàn tay mà điện dung rất nhỏ; tụ thật phải cuộn những lá kim loại rất mỏng, sát nhau để có điện dung lớn.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Tụ điện: hai vật dẫn ngăn cách bởi điện môi, hai bản tích điện $+Q$ và $-Q$. Điện dung $C = \dfrac{Q}{U}$, đơn vị F; $1\ \mu\mathrm{F} = 10^{-6}\ \mathrm{F}$, $1\ \mathrm{nF} = 10^{-9}\ \mathrm{F}$, $1\ \mathrm{pF} = 10^{-12}\ \mathrm{F}$. $C$ chỉ phụ thuộc cấu tạo tụ. Vẫn nối nguồn thì $U$ không đổi; đã ngắt nguồn thì $Q$ không đổi.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ tăng $U$ thì $C$ tăng. $C$ không đổi, chỉ có $Q$ tăng theo $U$.`,
        r`Lỗi hay gặp: đổi sai tiền tố: $\mu\mathrm{F}$ là $10^{-6}$, nF là $10^{-9}$, pF là $10^{-12}$.`,
        r`Lỗi hay gặp: không phân biệt tụ còn nối nguồn ($U$ giữ nguyên) với tụ đã ngắt khỏi nguồn ($Q$ giữ nguyên).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Điện dung của tụ điện là đại lượng đặc trưng cho`,
      options: [
        r`khả năng sinh công của nguồn điện.`,
        r`độ mạnh yếu của điện trường giữa hai bản tụ.`,
        r`khả năng tích điện của tụ điện ở một hiệu điện thế nhất định.`,
        r`mức độ cách điện của lớp điện môi.`,
      ],
      answer: 2,
      explain: r`$C = \dfrac{Q}{U}$ cho biết với mỗi vôn hiệu điện thế, tụ tích được bao nhiêu culông. Vì vậy điện dung đặc trưng cho khả năng tích điện của tụ.`,
    },
    {
      kind: "choice",
      q: r`Một tụ điện có điện dung $20\ \mu\mathrm{F}$ được nối với nguồn có hiệu điện thế $12\ \mathrm{V}$. Điện tích của tụ là`,
      options: [r`$240\ \mathrm{C}$.`, r`$2{,}4 \cdot 10^{-4}\ \mathrm{C}$.`, r`$1{,}7 \cdot 10^{-6}\ \mathrm{C}$.`, r`$6 \cdot 10^5\ \mathrm{C}$.`],
      answer: 1,
      steps: [r`Đổi $C = 20\ \mu\mathrm{F} = 2 \cdot 10^{-5}\ \mathrm{F}$.`, r`$Q = CU = 2 \cdot 10^{-5} \cdot 12 = 2{,}4 \cdot 10^{-4}\ \mathrm{C}$.`],
    },
    {
      kind: "tf",
      q: r`Một tụ điện phẳng không khí có điện dung $50\ \mathrm{nF}$ được nối với nguồn có hiệu điện thế $10\ \mathrm{V}$.`,
      statements: [
        { text: r`Điện tích của tụ là $5 \cdot 10^{-7}\ \mathrm{C}$.`, answer: true, explain: r`$Q = CU = 50 \cdot 10^{-9} \cdot 10 = 5 \cdot 10^{-7}\ \mathrm{C}$.` },
        { text: r`Ngắt tụ khỏi nguồn rồi kéo hai bản ra xa nhau thì điện tích của tụ giảm.`, answer: false, explain: r`Tụ đã ngắt khỏi nguồn nên điện tích không có đường đi: $Q$ giữ nguyên. Điện dung giảm, nên $U = \dfrac{Q}{C}$ tăng.` },
        {
          text: r`Ngắt tụ khỏi nguồn rồi tăng khoảng cách hai bản lên gấp đôi thì hiệu điện thế giữa hai bản là $5\ \mathrm{V}$.`,
          answer: false,
          steps: [r`$C = \dfrac{\varepsilon S}{4\pi k d}$: $d$ tăng 2 lần thì $C$ giảm 2 lần, còn $25\ \mathrm{nF}$. $Q$ không đổi.`, r`$U' = \dfrac{Q}{C'} = \dfrac{5 \cdot 10^{-7}}{25 \cdot 10^{-9}} = 20\ \mathrm{V}$, không phải $5\ \mathrm{V}$. Phát biểu sai.`],
        },
        {
          text: r`Vẫn nối tụ với nguồn và tăng khoảng cách hai bản lên gấp đôi thì điện tích của tụ còn $2{,}5 \cdot 10^{-7}\ \mathrm{C}$.`,
          answer: true,
          steps: [r`Vẫn nối nguồn nên $U = 10\ \mathrm{V}$ giữ nguyên; $C$ giảm còn $25\ \mathrm{nF}$.`, r`$Q' = C'U = 25 \cdot 10^{-9} \cdot 10 = 2{,}5 \cdot 10^{-7}\ \mathrm{C}$. Phát biểu đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Đặt vào hai bản của một tụ điện hiệu điện thế $U$ thì tụ có điện tích $3{,}6 \cdot 10^{-5}\ \mathrm{C}$. Tăng hiệu điện thế thêm $4\ \mathrm{V}$ thì điện tích của tụ là $4{,}8 \cdot 10^{-5}\ \mathrm{C}$. Tìm $U$ (theo vôn).`,
      answer: "12",
      steps: [
        r`Điện dung không đổi nên $\Delta Q = C\Delta U$.`,
        r`$C = \dfrac{\Delta Q}{\Delta U} = \dfrac{4{,}8 \cdot 10^{-5} - 3{,}6 \cdot 10^{-5}}{4} = 3 \cdot 10^{-6}\ \mathrm{F}$.`,
        r`$U = \dfrac{Q}{C} = \dfrac{3{,}6 \cdot 10^{-5}}{3 \cdot 10^{-6}} = 12\ \mathrm{V}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một tụ điện $4{,}7\ \mathrm{nF}$ được nối với pin $9\ \mathrm{V}$. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$. Số electron đã dồn về bản âm của tụ là $x \cdot 10^{11}$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "2,6",
      steps: [
        r`$Q = CU = 4{,}7 \cdot 10^{-9} \cdot 9 = 4{,}23 \cdot 10^{-8}\ \mathrm{C}$.`,
        r`Số electron: $n = \dfrac{Q}{e} = \dfrac{4{,}23 \cdot 10^{-8}}{1{,}6 \cdot 10^{-19}} \approx 2{,}64 \cdot 10^{11}$.`,
        r`Làm tròn: $x = 2{,}6$.`,
      ],
    },
  ],
};
