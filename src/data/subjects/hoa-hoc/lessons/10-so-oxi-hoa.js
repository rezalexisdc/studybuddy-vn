// Hóa học 10, chương 4: Số oxi hóa, chất oxi hóa, chất khử, quá trình oxi hóa, quá trình khử và phản ứng oxi hóa – khử.
const r = String.raw;

export default {
  title: "Số oxi hóa và phản ứng oxi hóa – khử",
  goals: [
    r`Xác định được số oxi hóa của nguyên tử các nguyên tố trong đơn chất, hợp chất và ion.`,
    r`Nêu được khái niệm chất oxi hóa, chất khử, quá trình oxi hóa, quá trình khử và phản ứng oxi hóa – khử.`,
    r`Nhận ra được phản ứng oxi hóa – khử và chỉ ra chất oxi hóa, chất khử trong phản ứng.`,
  ],
  blocks: [
    { type: "heading", text: "Số oxi hóa là gì?" },
    {
      type: "text",
      text: r`Số oxi hóa là điện tích của nguyên tử một nguyên tố trong phân tử, nếu giả thiết rằng mọi liên kết đều là liên kết ion (cặp electron chung thuộc hẳn về nguyên tử có độ âm điện lớn hơn). Số oxi hóa viết ở phía trên kí hiệu nguyên tố, dấu viết trước số: $\overset{+1}{\mathrm{Na}}\overset{-1}{\mathrm{Cl}}$.`,
    },
    {
      type: "key",
      title: "Quy tắc xác định số oxi hóa",
      text: r`(1) Trong đơn chất, số oxi hóa của nguyên tử bằng $0$. (2) Trong hợp chất, H thường có số oxi hóa $+1$, O thường có $-2$; kim loại nhóm IA luôn là $+1$, nhóm IIA là $+2$, Al là $+3$. (3) Tổng số oxi hóa của các nguyên tử trong phân tử bằng $0$. (4) Trong ion, tổng số oxi hóa bằng điện tích của ion; với ion đơn nguyên tử, số oxi hóa bằng điện tích ion.`,
    },
    {
      type: "list",
      items: [
        r`Trường hợp đặc biệt: trong hydrogen peroxide $\mathrm{H_2O_2}$, O có số oxi hóa $-1$; trong hydride kim loại như $\mathrm{NaH}$, H có số oxi hóa $-1$.`,
        r`Một nguyên tố có thể có nhiều số oxi hóa: sulfur có $-2$ ($\mathrm{H_2S}$), $0$ ($\mathrm{S}$), $+4$ ($\mathrm{SO_2}$), $+6$ ($\mathrm{H_2SO_4}$).`,
      ],
    },
    {
      type: "example",
      q: r`Xác định số oxi hóa của Mn trong $\mathrm{KMnO_4}$, của N trong ion $\mathrm{NH_4^+}$ và của Cr trong $\mathrm{K_2Cr_2O_7}$.`,
      steps: [
        r`$\mathrm{KMnO_4}$: gọi số oxi hóa của Mn là $x$. $(+1) + x + 4 \cdot (-2) = 0$, nên $x = +7$.`,
        r`$\mathrm{NH_4^+}$: $y + 4 \cdot (+1) = +1$ (bằng điện tích ion), nên $y = -3$.`,
        r`$\mathrm{K_2Cr_2O_7}$: $2 \cdot (+1) + 2z + 7 \cdot (-2) = 0$, nên $2z = 12$ và $z = +6$.`,
        r`Đáp số: Mn $+7$; N $-3$; Cr $+6$.`,
      ],
    },
    { type: "heading", text: "Chất oxi hóa, chất khử" },
    {
      type: "key",
      title: "Nhớ nhanh: khử cho, O nhận",
      text: r`Chất khử là chất nhường electron (số oxi hóa tăng); quá trình nhường electron gọi là quá trình oxi hóa. Chất oxi hóa là chất nhận electron (số oxi hóa giảm); quá trình nhận electron gọi là quá trình khử. Phản ứng oxi hóa – khử là phản ứng có sự chuyển electron giữa các chất, tức là có sự thay đổi số oxi hóa của một số nguyên tố.`,
    },
    {
      type: "text",
      text: r`Ví dụ: $\mathrm{Zn + CuSO_4 \to ZnSO_4 + Cu}$. Zn từ $0$ lên $+2$: Zn là chất khử, quá trình oxi hóa $\mathrm{Zn \to Zn^{2+} + 2e}$. Cu từ $+2$ xuống $0$: $\mathrm{Cu^{2+}}$ là chất oxi hóa, quá trình khử $\mathrm{Cu^{2+} + 2e \to Cu}$. Chất khử bị oxi hóa, chất oxi hóa bị khử: hai quá trình luôn xảy ra đồng thời.`,
    },
    {
      type: "text",
      text: r`Phản ứng không có nguyên tố nào thay đổi số oxi hóa (như phản ứng trung hòa $\mathrm{NaOH + HCl \to NaCl + H_2O}$, phản ứng trao đổi tạo kết tủa) không phải phản ứng oxi hóa – khử. Phản ứng có đơn chất tham gia hoặc tạo thành thường là phản ứng oxi hóa – khử.`,
    },
    {
      type: "example",
      q: r`Trong lò cao xảy ra phản ứng $\mathrm{Fe_2O_3 + 3CO \xrightarrow{t^\circ} 2Fe + 3CO_2}$. Xác định chất oxi hóa, chất khử, viết quá trình oxi hóa và quá trình khử.`,
      steps: [
        r`Số oxi hóa: Fe trong $\mathrm{Fe_2O_3}$ là $+3$, trong Fe là $0$. C trong $\mathrm{CO}$ là $+2$, trong $\mathrm{CO_2}$ là $+4$. O luôn là $-2$.`,
        r`Fe giảm từ $+3$ xuống $0$: $\mathrm{Fe_2O_3}$ là chất oxi hóa. Quá trình khử: $\mathrm{\overset{+3}{Fe} + 3e \to \overset{0}{Fe}}$.`,
        r`C tăng từ $+2$ lên $+4$: $\mathrm{CO}$ là chất khử. Quá trình oxi hóa: $\mathrm{\overset{+2}{C} \to \overset{+4}{C} + 2e}$.`,
        r`Kiểm tra: $2$ nguyên tử Fe nhận $6$ electron, $3$ nguyên tử C nhường $6$ electron. Số electron nhường bằng số electron nhận.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Số oxi hóa của nitrogen trong nitric acid $\mathrm{HNO_3}$ là`,
      options: [r`$+3$.`, r`$-3$.`, r`$+4$.`, r`$+5$.`],
      answer: 3,
      steps: [
        r`Gọi số oxi hóa của N là $x$.`,
        r`$(+1) + x + 3 \cdot (-2) = 0$.`,
        r`$x = +5$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Phản ứng nào sau đây là phản ứng oxi hóa – khử?`,
      options: [
        r`$\mathrm{CaCO_3 \xrightarrow{t^\circ} CaO + CO_2}$.`,
        r`$\mathrm{2Na + Cl_2 \to 2NaCl}$.`,
        r`$\mathrm{NaOH + HCl \to NaCl + H_2O}$.`,
        r`$\mathrm{AgNO_3 + NaCl \to AgCl + NaNO_3}$.`,
      ],
      answer: 1,
      steps: [
        r`Tìm phản ứng có nguyên tố thay đổi số oxi hóa.`,
        r`$\mathrm{2Na + Cl_2 \to 2NaCl}$: Na từ $0$ lên $+1$, Cl từ $0$ xuống $-1$. Đây là phản ứng oxi hóa – khử.`,
        r`Ba phản ứng còn lại: Ca $+2$, C $+4$, O $-2$, Na $+1$, H $+1$, Cl $-1$, Ag $+1$, N $+5$ đều giữ nguyên số oxi hóa.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho phản ứng điều chế chlorine trong phòng thí nghiệm: $\mathrm{MnO_2 + 4HCl \xrightarrow{t^\circ} MnCl_2 + Cl_2 + 2H_2O}$.`,
      statements: [
        {
          text: r`Mn có số oxi hóa giảm từ $+4$ xuống $+2$.`,
          answer: true,
          explain: r`Trong $\mathrm{MnO_2}$: $x + 2 \cdot (-2) = 0$, $x = +4$. Trong $\mathrm{MnCl_2}$: $x + 2 \cdot (-1) = 0$, $x = +2$.`,
        },
        {
          text: r`$\mathrm{MnO_2}$ là chất khử.`,
          answer: false,
          explain: r`Mn nhận electron (số oxi hóa giảm) nên $\mathrm{MnO_2}$ là chất oxi hóa. Chất khử là HCl (Cl từ $-1$ lên $0$).`,
        },
        {
          text: r`Trong $4$ phân tử HCl tham gia phản ứng, chỉ có $2$ phân tử đóng vai trò chất khử.`,
          answer: true,
          steps: [
            r`Sản phẩm có $1$ phân tử $\mathrm{Cl_2}$ ($2$ nguyên tử Cl số oxi hóa $0$) và $1$ phân tử $\mathrm{MnCl_2}$ ($2$ nguyên tử Cl vẫn là $-1$).`,
            r`Chỉ $2$ nguyên tử Cl thay đổi số oxi hóa, ứng với $2$ phân tử HCl là chất khử.`,
            r`$2$ phân tử HCl còn lại chỉ đóng vai trò môi trường (tạo muối). Phát biểu đúng.`,
          ],
        },
        {
          text: r`Quá trình oxi hóa trong phản ứng là $\mathrm{Mn^{+4} + 2e \to Mn^{+2}}$.`,
          answer: false,
          explain: r`Quá trình nhận electron là quá trình khử. Quá trình oxi hóa là quá trình nhường electron: $\mathrm{2Cl^{-1} \to Cl_2 + 2e}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Xác định số oxi hóa của sulfur trong sodium thiosulfate $\mathrm{Na_2S_2O_3}$ (coi hai nguyên tử S có số oxi hóa như nhau).`,
      answer: "2",
      steps: [
        r`Gọi số oxi hóa của S là $x$.`,
        r`$2 \cdot (+1) + 2x + 3 \cdot (-2) = 0$.`,
        r`$2x = 4$, nên $x = +2$. Ghi đáp số: $2$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho các phản ứng: (1) $\mathrm{Fe + 2HCl \to FeCl_2 + H_2}$; (2) $\mathrm{FeO + 2HCl \to FeCl_2 + H_2O}$; (3) $\mathrm{2FeCl_2 + Cl_2 \to 2FeCl_3}$; (4) $\mathrm{FeCl_3 + 3NaOH \to Fe(OH)_3 + 3NaCl}$; (5) $\mathrm{4Fe(OH)_2 + O_2 + 2H_2O \to 4Fe(OH)_3}$. Có bao nhiêu phản ứng oxi hóa – khử?`,
      answer: "3",
      steps: [
        r`(1) Fe $0 \to +2$, H $+1 \to 0$: oxi hóa – khử.`,
        r`(2) Fe giữ $+2$: không phải. (4) Fe giữ $+3$: không phải.`,
        r`(3) Fe $+2 \to +3$, Cl $0 \to -1$: oxi hóa – khử. (5) Fe $+2 \to +3$, O $0 \to -2$: oxi hóa – khử.`,
        r`Có $3$ phản ứng: (1), (3), (5).`,
      ],
    },
  ],
};
