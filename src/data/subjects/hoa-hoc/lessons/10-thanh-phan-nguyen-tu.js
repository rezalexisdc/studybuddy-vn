// Hóa học 10, chương 1: Thành phần của nguyên tử: proton, neutron, electron; kích thước và khối lượng nguyên tử; số khối.
const r = String.raw;

export default {
  title: "Thành phần của nguyên tử",
  goals: [
    r`Nêu được nguyên tử gồm hạt nhân (proton, neutron) và lớp vỏ electron, cùng điện tích và khối lượng của từng loại hạt.`,
    r`So sánh được kích thước và khối lượng của hạt nhân với của nguyên tử.`,
    r`Tính được số proton, neutron, electron và số khối từ các dữ kiện về số hạt.`,
  ],
  blocks: [
    { type: "heading", text: "Nguyên tử gồm những gì?" },
    {
      type: "text",
      text: r`Nguyên tử là hạt vô cùng nhỏ tạo nên các chất. Nguyên tử gồm hai phần: hạt nhân ở tâm và lớp vỏ gồm các electron chuyển động rất nhanh xung quanh hạt nhân. Hạt nhân chứa proton và neutron.`,
    },
    {
      type: "table",
      table: {
        head: ["Hạt", "Kí hiệu", "Điện tích tương đối", "Khối lượng (amu)", "Vị trí"],
        rows: [
          ["Proton", "p", r`$+1$`, r`$\approx 1$`, "Hạt nhân"],
          ["Neutron", "n", r`$0$`, r`$\approx 1$`, "Hạt nhân"],
          ["Electron", "e", r`$-1$`, r`$\approx 0{,}00055$`, "Lớp vỏ"],
        ],
      },
    },
    {
      type: "text",
      text: r`Điện tích của một electron là $-1{,}602 \cdot 10^{-19}$ C, của một proton là $+1{,}602 \cdot 10^{-19}$ C; để gọn ta viết là $-1$ và $+1$. Đơn vị khối lượng nguyên tử $1\ \mathrm{amu} \approx 1{,}6605 \cdot 10^{-27}$ kg.`,
    },
    {
      type: "key",
      title: "Nguyên tử trung hòa về điện",
      text: r`Trong nguyên tử, số proton bằng số electron. Số proton gọi là số hiệu nguyên tử $Z$, cũng chính là số đơn vị điện tích hạt nhân: $Z = \text{số } p = \text{số } e$. Số khối: $A = Z + N$, với $N$ là số neutron.`,
    },
    {
      type: "text",
      text: r`Kí hiệu nguyên tử ghi số khối ở trên, số hiệu nguyên tử ở dưới, bên trái kí hiệu nguyên tố. Ví dụ $^{23}_{11}\mathrm{Na}$: sodium có $Z = 11$, $A = 23$, nên có $11$ proton, $11$ electron và $23 - 11 = 12$ neutron.`,
    },
    {
      type: "text",
      text: r`Khi nguyên tử nhường hoặc nhận electron, nó trở thành ion. Số proton không đổi, chỉ số electron thay đổi. Ví dụ ion $\mathrm{Na^+}$ có $11$ proton và $10$ electron; ion $\mathrm{Cl^-}$ ($Z = 17$) có $17$ proton và $18$ electron.`,
    },
    { type: "heading", text: "Kích thước và khối lượng" },
    {
      type: "list",
      items: [
        r`Nguyên tử có đường kính khoảng $10^{-10}$ m (cỡ $0{,}1$ nm). Hạt nhân nhỏ hơn rất nhiều, đường kính khoảng $10^{-14}$ m, nhỏ hơn nguyên tử khoảng $10\,000$ lần.`,
        r`Vì thế nguyên tử có cấu tạo rỗng: phần lớn thể tích là khoảng không gian electron chuyển động.`,
        r`Electron rất nhẹ, khối lượng chỉ bằng khoảng $\dfrac{1}{1840}$ khối lượng proton. Khối lượng nguyên tử tập trung gần như hoàn toàn ở hạt nhân.`,
      ],
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 170" font-family="sans-serif" font-size="12"><circle cx="110" cy="85" r="70" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/><circle cx="110" cy="85" r="40" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/><circle cx="110" cy="85" r="7" fill="currentColor" fill-opacity="0.35" stroke="currentColor"/><g fill="currentColor"><circle cx="150" cy="85" r="4"/><circle cx="70" cy="85" r="4"/><circle cx="110" cy="15" r="4"/><circle cx="60" cy="135" r="4"/><circle cx="170" cy="120" r="4"/></g><g fill="currentColor"><text x="200" y="60">hạt nhân (p, n):</text><text x="200" y="76">rất nhỏ, rất nặng</text><text x="200" y="120">electron (e):</text><text x="200" y="136">rất nhẹ, ở lớp vỏ</text></g><path d="M118 82 L196 62 M174 120 L196 120" stroke="currentColor" stroke-width="1"/></svg>`,
      caption: "Mô hình nguyên tử (không theo tỉ lệ): hạt nhân thật ra nhỏ hơn nguyên tử khoảng 10 000 lần.",
    },
    {
      type: "example",
      q: r`Nguyên tử X có tổng số hạt proton, neutron, electron là $34$. Số hạt mang điện nhiều hơn số hạt không mang điện là $10$. Xác định số proton, số neutron, số khối của X và cho biết X là nguyên tố nào.`,
      steps: [
        r`Gọi số proton là $Z$ (bằng số electron), số neutron là $N$. Hạt mang điện là proton và electron: $2Z$ hạt.`,
        r`Tổng số hạt: $2Z + N = 34$.`,
        r`Hạt mang điện hơn hạt không mang điện $10$: $2Z - N = 10$.`,
        r`Cộng hai phương trình: $4Z = 44$, nên $Z = 11$ và $N = 34 - 22 = 12$.`,
        r`Số khối $A = 11 + 12 = 23$. Nguyên tố có $Z = 11$ là sodium (Na): $^{23}_{11}\mathrm{Na}$.`,
      ],
    },
    {
      type: "example",
      q: r`Nguyên tử $^{12}_{6}\mathrm{C}$ có khối lượng đúng bằng $12$ amu. Khối lượng một electron là $0{,}000549$ amu. Tổng khối lượng các electron chiếm bao nhiêu phần trăm khối lượng nguyên tử carbon này?`,
      steps: [
        r`Nguyên tử carbon có $Z = 6$ nên có $6$ electron.`,
        r`Khối lượng các electron: $6 \cdot 0{,}000549 \approx 0{,}00329$ amu.`,
        r`Phần trăm: $\dfrac{0{,}00329}{12} \cdot 100\% \approx 0{,}027\%$.`,
        r`Electron chỉ chiếm khoảng $0{,}027\%$ khối lượng, nên có thể coi khối lượng nguyên tử bằng khối lượng hạt nhân.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong nguyên tử, hạt mang điện tích dương là`,
      options: [r`electron.`, r`proton.`, r`neutron.`, r`proton và neutron.`],
      answer: 1,
      explain: r`Proton mang điện tích $+1$, electron mang điện tích $-1$, neutron không mang điện.`,
    },
    {
      kind: "choice",
      q: r`Nguyên tử potassium $^{39}_{19}\mathrm{K}$ có số neutron là`,
      options: [r`$19$.`, r`$39$.`, r`$58$.`, r`$20$.`],
      answer: 3,
      steps: [
        r`Từ kí hiệu: $A = 39$, $Z = 19$.`,
        r`$N = A - Z = 39 - 19 = 20$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét ion chloride $^{35}_{17}\mathrm{Cl^-}$.`,
      statements: [
        {
          text: r`Ion $\mathrm{Cl^-}$ có $18$ electron.`,
          answer: true,
          explain: r`Nguyên tử Cl có $17$ electron; ion $\mathrm{Cl^-}$ nhận thêm $1$ electron nên có $18$ electron.`,
        },
        {
          text: r`Hạt nhân của ion $\mathrm{Cl^-}$ có $17$ neutron.`,
          answer: false,
          explain: r`$N = A - Z = 35 - 17 = 18$ neutron. Khi tạo ion, hạt nhân không thay đổi.`,
        },
        {
          text: r`Khối lượng của ion $\mathrm{Cl^-}$ tập trung gần như hoàn toàn ở hạt nhân.`,
          answer: true,
          explain: r`Electron có khối lượng rất nhỏ (khoảng $\dfrac{1}{1840}$ khối lượng proton), nên khối lượng tập trung ở hạt nhân gồm proton và neutron.`,
        },
        {
          text: r`Electron có khối lượng xấp xỉ bằng khối lượng proton nhưng mang điện tích trái dấu.`,
          answer: false,
          explain: r`Electron mang điện tích trái dấu với proton nhưng nhẹ hơn proton khoảng $1840$ lần.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Nguyên tử Y có tổng số hạt proton, neutron, electron là $40$, trong đó số hạt không mang điện là $14$. Số khối của Y là bao nhiêu?`,
      answer: "27",
      steps: [
        r`Hạt không mang điện là neutron: $N = 14$.`,
        r`Tổng số hạt: $2Z + N = 40$, nên $2Z = 26$ và $Z = 13$.`,
        r`$A = Z + N = 13 + 14 = 27$ (Y là nhôm, $^{27}_{13}\mathrm{Al}$).`,
      ],
    },
    {
      kind: "short",
      q: r`Đường kính nguyên tử lớn hơn đường kính hạt nhân khoảng $10\,000$ lần. Nếu phóng to một nguyên tử sao cho hạt nhân to bằng quả bóng bàn đường kính $6$ cm thì đường kính nguyên tử khoảng bao nhiêu mét?`,
      answer: "600",
      steps: [
        r`Đường kính nguyên tử $= 10\,000 \cdot$ đường kính hạt nhân.`,
        r`$10\,000 \cdot 6$ cm $= 60\,000$ cm.`,
        r`Đổi ra mét: $60\,000$ cm $= 600$ m. Nguyên tử to như một sân vận động lớn mà hạt nhân chỉ bằng quả bóng bàn ở giữa.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ion $\mathrm{M^{2+}}$ có $18$ electron và hạt nhân nguyên tử M có $20$ neutron. Số khối của M là`,
      options: [r`$38$.`, r`$36$.`, r`$40$.`, r`$42$.`],
      answer: 2,
      steps: [
        r`$\mathrm{M \to M^{2+} + 2e}$: nguyên tử M có nhiều hơn ion $2$ electron, tức $18 + 2 = 20$ electron.`,
        r`Nguyên tử trung hòa nên $Z = 20$.`,
        r`$A = Z + N = 20 + 20 = 40$ (M là calcium).`,
      ],
    },
  ],
};
