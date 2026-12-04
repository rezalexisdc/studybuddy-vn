// Hóa học 11, chương 1: Sự điện li, chất điện li mạnh và yếu, thuyết acid – base của Brønsted – Lowry.
const r = String.raw;

export default {
  title: "Sự điện li và thuyết acid – base của Brønsted – Lowry",
  goals: [
    r`Nêu được khái niệm sự điện li, chất điện li, chất không điện li.`,
    r`Phân biệt được chất điện li mạnh và chất điện li yếu, viết được phương trình điện li.`,
    r`Xác định được acid, base, cặp acid – base liên hợp và chất lưỡng tính theo thuyết Brønsted – Lowry.`,
  ],
  blocks: [
    { type: "heading", text: "Sự điện li" },
    {
      type: "text",
      text: r`Nước cất gần như không dẫn điện. Dung dịch muối ăn, dung dịch $\mathrm{HCl}$, dung dịch $\mathrm{NaOH}$ dẫn điện tốt. Còn dung dịch đường saccharose hay dung dịch ethanol thì không dẫn điện. Dung dịch dẫn điện được là vì trong đó có các ion chuyển động tự do.`,
    },
    {
      type: "key",
      title: "Sự điện li",
      text: r`Sự điện li là quá trình phân li các chất thành ion khi tan trong nước. Chất tan trong nước phân li ra ion gọi là chất điện li (acid, base, muối). Chất tan trong nước không phân li ra ion gọi là chất không điện li (saccharose, glucose, ethanol, glycerol).`,
    },
    { type: "heading", text: "Chất điện li mạnh và chất điện li yếu" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Chất điện li mạnh", "Chất điện li yếu"],
        rows: [
          ["Mức độ phân li", "Phân li hoàn toàn ra ion", "Chỉ một phần phân li ra ion"],
          ["Phương trình", r`Mũi tên một chiều $\to$`, r`Hai nửa mũi tên $\rightleftharpoons$`],
          [
            "Gồm",
            r`Acid mạnh ($\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HNO_3}$, $\mathrm{HClO_4}$...), base mạnh ($\mathrm{NaOH}$, $\mathrm{KOH}$, $\mathrm{Ba(OH)_2}$...), hầu hết các muối tan`,
            r`Acid yếu ($\mathrm{CH_3COOH}$, $\mathrm{HF}$, $\mathrm{H_2S}$...), base yếu ($\mathrm{NH_3}$...)`,
          ],
          ["Ví dụ", r`$\mathrm{NaCl \to Na^+ + Cl^-}$`, r`$\mathrm{CH_3COOH \rightleftharpoons CH_3COO^- + H^+}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở cùng nồng độ, dung dịch chất điện li mạnh có nhiều ion hơn nên dẫn điện tốt hơn dung dịch chất điện li yếu. Với chất điện li mạnh, nồng độ ion tính thẳng từ phương trình điện li.`,
    },
    {
      type: "example",
      q: r`Tính nồng độ mol của các ion trong dung dịch $\mathrm{Al_2(SO_4)_3}$ 0,1 M.`,
      steps: [
        r`$\mathrm{Al_2(SO_4)_3}$ là muối tan, chất điện li mạnh: $\mathrm{Al_2(SO_4)_3 \to 2Al^{3+} + 3SO_4^{2-}}$.`,
        r`1 mol muối tạo ra 2 mol $\mathrm{Al^{3+}}$ và 3 mol $\mathrm{SO_4^{2-}}$.`,
        r`$[\mathrm{Al^{3+}}] = 2 \cdot 0{,}1 = 0{,}2$ M.`,
        r`$[\mathrm{SO_4^{2-}}] = 3 \cdot 0{,}1 = 0{,}3$ M.`,
      ],
    },
    { type: "heading", text: "Thuyết acid – base của Brønsted – Lowry" },
    {
      type: "key",
      title: "Acid và base theo Brønsted – Lowry",
      text: r`Acid là chất cho proton ($\mathrm{H^+}$). Base là chất nhận proton. Phản ứng acid – base là phản ứng trao đổi proton giữa acid và base.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{HCl + H_2O \to H_3O^+ + Cl^-}$: $\mathrm{HCl}$ cho proton nên là acid, $\mathrm{H_2O}$ nhận proton nên là base.`,
        r`$\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + OH^-}$: $\mathrm{NH_3}$ nhận proton nên là base, $\mathrm{H_2O}$ cho proton nên là acid.`,
        r`Ion $\mathrm{H_3O^+}$ (ion hydronium) thường được viết gọn là $\mathrm{H^+}$.`,
      ],
    },
    {
      type: "key",
      title: "Cặp acid – base liên hợp",
      text: r`Khi một acid cho đi proton, phần còn lại có thể nhận lại proton, nên là một base. Hai chất chỉ khác nhau một $\mathrm{H^+}$ tạo thành cặp acid – base liên hợp, viết acid trước: $\mathrm{CH_3COOH/CH_3COO^-}$, $\mathrm{NH_4^+/NH_3}$, $\mathrm{H_3O^+/H_2O}$, $\mathrm{H_2O/OH^-}$.`,
    },
    {
      type: "text",
      text: r`Chất lưỡng tính là chất vừa có thể cho proton, vừa có thể nhận proton. Nước là chất lưỡng tính: trong phản ứng với $\mathrm{HCl}$ nó là base, với $\mathrm{NH_3}$ nó là acid. Ion $\mathrm{HCO_3^-}$ cũng lưỡng tính: $\mathrm{HCO_3^- + H_2O \rightleftharpoons CO_3^{2-} + H_3O^+}$ (cho proton) và $\mathrm{HCO_3^- + H_2O \rightleftharpoons H_2CO_3 + OH^-}$ (nhận proton).`,
    },
    {
      type: "example",
      q: r`Trong phản ứng $\mathrm{CH_3COOH + H_2O \rightleftharpoons CH_3COO^- + H_3O^+}$, chất nào là acid, chất nào là base? Chỉ ra hai cặp acid – base liên hợp.`,
      steps: [
        r`$\mathrm{CH_3COOH}$ mất một $\mathrm{H^+}$ thành $\mathrm{CH_3COO^-}$: nó cho proton nên là acid.`,
        r`$\mathrm{H_2O}$ nhận một $\mathrm{H^+}$ thành $\mathrm{H_3O^+}$: nó nhận proton nên là base.`,
        r`Cặp thứ nhất: $\mathrm{CH_3COOH/CH_3COO^-}$.`,
        r`Cặp thứ hai: $\mathrm{H_3O^+/H_2O}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chất nào sau đây là chất điện li yếu?`,
      options: [r`$\mathrm{NaCl}$.`, r`$\mathrm{HNO_3}$.`, r`$\mathrm{KOH}$.`, r`$\mathrm{CH_3COOH}$.`],
      answer: 3,
      explain: r`Acetic acid là acid yếu, trong nước chỉ một phần phân li: $\mathrm{CH_3COOH \rightleftharpoons CH_3COO^- + H^+}$. $\mathrm{NaCl}$ (muối tan), $\mathrm{HNO_3}$ (acid mạnh), $\mathrm{KOH}$ (base mạnh) đều là chất điện li mạnh.`,
    },
    {
      kind: "choice",
      q: r`Theo thuyết Brønsted – Lowry, ion nào sau đây là chất lưỡng tính?`,
      options: [r`$\mathrm{HCO_3^-}$.`, r`$\mathrm{NH_4^+}$.`, r`$\mathrm{Na^+}$.`, r`$\mathrm{Cl^-}$.`],
      answer: 0,
      explain: r`$\mathrm{HCO_3^-}$ vừa cho được proton (thành $\mathrm{CO_3^{2-}}$), vừa nhận được proton (thành $\mathrm{H_2CO_3}$), nên lưỡng tính. $\mathrm{NH_4^+}$ chỉ cho proton nên là acid. $\mathrm{Na^+}$ và $\mathrm{Cl^-}$ không cho, không nhận proton trong nước.`,
    },
    {
      kind: "tf",
      q: r`Xét các dung dịch và phản ứng sau trong nước: dung dịch $\mathrm{HCl}$ 0,01 M, dung dịch $\mathrm{CH_3COOH}$ 0,1 M, và phản ứng $\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + OH^-}$.`,
      statements: [
        {
          text: r`Trong phản ứng của $\mathrm{NH_3}$ với nước, $\mathrm{H_2O}$ đóng vai trò acid.`,
          answer: true,
          explain: r`$\mathrm{H_2O}$ cho một proton cho $\mathrm{NH_3}$ và trở thành $\mathrm{OH^-}$, nên $\mathrm{H_2O}$ là acid.`,
        },
        {
          text: r`$\mathrm{NH_4^+}$ là base liên hợp của $\mathrm{NH_3}$.`,
          answer: false,
          explain: r`$\mathrm{NH_4^+}$ có nhiều hơn $\mathrm{NH_3}$ một $\mathrm{H^+}$, nên $\mathrm{NH_4^+}$ là acid liên hợp của base $\mathrm{NH_3}$. Cặp liên hợp viết là $\mathrm{NH_4^+/NH_3}$.`,
        },
        {
          text: r`Trong dung dịch $\mathrm{HCl}$ 0,01 M, nồng độ ion $\mathrm{H^+}$ là 0,01 M.`,
          answer: true,
          steps: [
            r`$\mathrm{HCl}$ là acid mạnh, phân li hoàn toàn: $\mathrm{HCl \to H^+ + Cl^-}$.`,
            r`1 mol $\mathrm{HCl}$ cho 1 mol $\mathrm{H^+}$.`,
            r`$[\mathrm{H^+}] = 0{,}01$ M. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trong dung dịch $\mathrm{CH_3COOH}$ 0,1 M, nồng độ ion $\mathrm{H^+}$ là 0,1 M.`,
          answer: false,
          explain: r`$\mathrm{CH_3COOH}$ là chất điện li yếu, chỉ một phần nhỏ phân tử phân li. Vì vậy $[\mathrm{H^+}]$ nhỏ hơn nhiều so với 0,1 M.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Trộn 100 mL dung dịch $\mathrm{NaCl}$ 0,2 M với 100 mL dung dịch $\mathrm{CaCl_2}$ 0,1 M, thu được 200 mL dung dịch. Nồng độ mol của ion $\mathrm{Cl^-}$ trong dung dịch sau khi trộn là bao nhiêu M?`,
      answer: "0,2",
      steps: [
        r`Từ $\mathrm{NaCl \to Na^+ + Cl^-}$: $n_{\mathrm{Cl^-}} = 0{,}1 \cdot 0{,}2 = 0{,}02$ mol.`,
        r`Từ $\mathrm{CaCl_2 \to Ca^{2+} + 2Cl^-}$: $n_{\mathrm{Cl^-}} = 2 \cdot 0{,}1 \cdot 0{,}1 = 0{,}02$ mol.`,
        r`Tổng: $0{,}02 + 0{,}02 = 0{,}04$ mol $\mathrm{Cl^-}$.`,
        r`$[\mathrm{Cl^-}] = 0{,}04 : 0{,}2 = 0{,}2$ M.`,
      ],
    },
    {
      kind: "short",
      q: r`Hòa tan hoàn toàn 3,42 g $\mathrm{Al_2(SO_4)_3}$ vào nước, thu được 200 mL dung dịch. Nồng độ mol của ion $\mathrm{SO_4^{2-}}$ trong dung dịch là bao nhiêu M? Cho nguyên tử khối: O = 16; Al = 27; S = 32.`,
      answer: "0,15",
      steps: [
        r`Khối lượng mol: $M = 2 \cdot 27 + 3 \cdot (32 + 4 \cdot 16) = 342$ g/mol.`,
        r`Số mol muối: $3{,}42 : 342 = 0{,}01$ mol.`,
        r`$\mathrm{Al_2(SO_4)_3 \to 2Al^{3+} + 3SO_4^{2-}}$, nên $n_{\mathrm{SO_4^{2-}}} = 3 \cdot 0{,}01 = 0{,}03$ mol.`,
        r`$[\mathrm{SO_4^{2-}}] = 0{,}03 : 0{,}2 = 0{,}15$ M.`,
      ],
    },
  ],
};
