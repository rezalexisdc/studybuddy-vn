// Hóa học 11, chương 2: Ammonia (cấu tạo, tính chất, ứng dụng) và muối ammonium (nhận biết, nhiệt phân, phân đạm).
const r = String.raw;

export default {
  title: "Ammonia và muối ammonium",
  goals: [
    r`Mô tả được cấu tạo phân tử, tính chất vật lí của ammonia và giải thích được vì sao ammonia tan rất nhiều trong nước.`,
    r`Viết được phản ứng thể hiện tính base và tính khử của ammonia.`,
    r`Nhận biết được ion ammonium, viết được phản ứng nhiệt phân muối ammonium và biết cách dùng phân đạm ammonium.`,
  ],
  blocks: [
    { type: "heading", text: "Cấu tạo và tính chất vật lí của ammonia" },
    {
      type: "text",
      text: r`Trong phân tử $\mathrm{NH_3}$, nguyên tử N liên kết với 3 nguyên tử H bằng 3 liên kết cộng hóa trị phân cực. Phân tử có dạng chóp tam giác, N ở đỉnh và còn một cặp electron chưa liên kết. Phân tử $\mathrm{NH_3}$ phân cực.`,
    },
    {
      type: "list",
      items: [
        r`Ammonia là chất khí không màu, mùi khai và xốc, nhẹ hơn không khí ($M = 17$).`,
        r`Ammonia tan rất nhiều trong nước, vì phân tử phân cực và tạo được liên kết hydrogen với nước.`,
        r`Thí nghiệm thử tính tan: úp bình đầy $\mathrm{NH_3}$ vào chậu nước có phenolphthalein. Khí tan nhanh làm áp suất trong bình giảm mạnh, nước phun thành tia vào bình và chuyển màu hồng.`,
      ],
    },
    { type: "heading", text: "Tính chất hóa học của ammonia" },
    {
      type: "key",
      title: "Tính base yếu",
      text: r`Nhờ cặp electron chưa liên kết, $\mathrm{NH_3}$ nhận được proton nên là base yếu: $\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + OH^-}$. Dung dịch ammonia làm quỳ tím hóa xanh, làm phenolphthalein hóa hồng.`,
    },
    {
      type: "list",
      items: [
        r`Tác dụng với acid tạo muối ammonium: $\mathrm{NH_3 + HCl \to NH_4Cl}$. Hai khí $\mathrm{NH_3}$ và $\mathrm{HCl}$ gặp nhau tạo "khói trắng" là các hạt $\mathrm{NH_4Cl}$ rất nhỏ.`,
        r`Tạo kết tủa hydroxide với dung dịch một số muối: $\mathrm{AlCl_3 + 3NH_3 + 3H_2O \to Al(OH)_3 + 3NH_4Cl}$.`,
      ],
    },
    {
      type: "key",
      title: "Tính khử",
      text: r`N trong $\mathrm{NH_3}$ có số oxi hóa $-3$, thấp nhất, nên $\mathrm{NH_3}$ có tính khử. Đốt trong oxygen: $\mathrm{4NH_3 + 3O_2 \to 2N_2 + 6H_2O}$. Có xúc tác platinum, ở khoảng 850 – 900 °C: $\mathrm{4NH_3 + 5O_2 \to 4NO + 6H_2O}$. Phản ứng thứ hai là bước đầu tiên để sản xuất nitric acid.`,
    },
    {
      type: "text",
      text: r`Ammonia được dùng để sản xuất nitric acid, phân đạm (urea, muối ammonium). Ammonia lỏng bay hơi thu nhiều nhiệt nên được dùng làm chất làm lạnh trong các kho đông lạnh.`,
    },
    { type: "heading", text: "Muối ammonium" },
    {
      type: "text",
      text: r`Muối ammonium chứa ion $\mathrm{NH_4^+}$, ví dụ $\mathrm{NH_4Cl}$, $\mathrm{NH_4NO_3}$, $\mathrm{(NH_4)_2SO_4}$, $\mathrm{NH_4HCO_3}$. Chúng là chất rắn dạng tinh thể, đều dễ tan trong nước.`,
    },
    {
      type: "key",
      title: "Nhận biết ion ammonium",
      text: r`Cho muối ammonium tác dụng với dung dịch kiềm, đun nhẹ: $\mathrm{NH_4^+ + OH^- \to NH_3 + H_2O}$. Khí $\mathrm{NH_3}$ thoát ra có mùi khai và làm giấy quỳ tím ẩm hóa xanh.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{NH_4Cl \to NH_3 + HCl}$ khi đun nóng. Lên chỗ lạnh của ống nghiệm, hai khí lại kết hợp thành $\mathrm{NH_4Cl}$ bám trên thành ống.`,
        r`$\mathrm{NH_4HCO_3 \to NH_3 + CO_2 + H_2O}$ khi đun nóng. Muối này dùng làm bột nở cho bánh: khí thoát ra làm bánh xốp.`,
        r`$\mathrm{NH_4NO_3 \to N_2O + 2H_2O}$ khi đun nóng.`,
      ],
    },
    {
      type: "text",
      text: r`Muối ammonium là phân đạm phổ biến. Không bón phân đạm ammonium cùng với vôi, vì môi trường kiềm làm ion $\mathrm{NH_4^+}$ chuyển thành $\mathrm{NH_3}$ bay mất, cây mất đạm.`,
    },
    {
      type: "example",
      q: r`Tính phần trăm khối lượng nitrogen trong phân ammonium sulfate $\mathrm{(NH_4)_2SO_4}$ tinh khiết (làm tròn đến hàng phần trăm). Cho H = 1; N = 14; O = 16; S = 32.`,
      steps: [
        r`$M = 2 \cdot (14 + 4) + 32 + 4 \cdot 16 = 132$ g/mol.`,
        r`Mỗi phân tử có 2 nguyên tử N, khối lượng $2 \cdot 14 = 28$.`,
        r`$\%\mathrm{N} = \dfrac{28}{132} \cdot 100\% \approx 21{,}212\%$.`,
        r`Làm tròn: $\%\mathrm{N} \approx 21{,}21\%$.`,
      ],
    },
    {
      type: "example",
      q: r`Đun nóng 5,35 g $\mathrm{NH_4Cl}$ với dung dịch $\mathrm{NaOH}$ dư, phản ứng hoàn toàn. Tính thể tích khí $\mathrm{NH_3}$ thu được ở điều kiện chuẩn (làm tròn đến hàng phần trăm). Cho H = 1; N = 14; Cl = 35,5; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      steps: [
        r`Số mol $\mathrm{NH_4Cl}$: $5{,}35 : 53{,}5 = 0{,}1$ mol.`,
        r`$\mathrm{NH_4Cl + NaOH \to NaCl + NH_3 + H_2O}$, nên $n_{\mathrm{NH_3}} = 0{,}1$ mol.`,
        r`$V = 0{,}1 \cdot 24{,}79 = 2{,}479$ L.`,
        r`Làm tròn: $V \approx 2{,}48$ L.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Để nhận biết ion $\mathrm{NH_4^+}$ trong dung dịch, người ta cho dung dịch tác dụng với`,
      options: [
        r`dung dịch $\mathrm{HCl}$, thấy có khí không màu thoát ra.`,
        r`dung dịch $\mathrm{BaCl_2}$, thấy có kết tủa trắng.`,
        r`dung dịch $\mathrm{AgNO_3}$, thấy có kết tủa vàng.`,
        r`dung dịch $\mathrm{NaOH}$, đun nhẹ, thấy khí làm quỳ tím ẩm hóa xanh.`,
      ],
      answer: 3,
      explain: r`$\mathrm{NH_4^+ + OH^- \to NH_3 + H_2O}$ khi đun nhẹ. Khí $\mathrm{NH_3}$ có tính base nên làm quỳ tím ẩm hóa xanh.`,
    },
    {
      kind: "choice",
      q: r`Phản ứng nào sau đây thể hiện tính khử của ammonia?`,
      options: [
        r`$\mathrm{4NH_3 + 5O_2 \to 4NO + 6H_2O}$ (xúc tác Pt, nhiệt độ).`,
        r`$\mathrm{NH_3 + HCl \to NH_4Cl}$.`,
        r`$\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + OH^-}$.`,
        r`$\mathrm{AlCl_3 + 3NH_3 + 3H_2O \to Al(OH)_3 + 3NH_4Cl}$.`,
      ],
      answer: 0,
      explain: r`Trong phản ứng với oxygen, số oxi hóa của N tăng từ $-3$ lên $+2$, nên $\mathrm{NH_3}$ là chất khử. Ba phản ứng còn lại không đổi số oxi hóa, chúng thể hiện tính base của $\mathrm{NH_3}$.`,
    },
    {
      kind: "tf",
      q: r`Xét ba muối ammonium thường gặp: phân đạm $\mathrm{NH_4NO_3}$, phân đạm $\mathrm{(NH_4)_2SO_4}$ và bột nở $\mathrm{NH_4HCO_3}$. Cho H = 1; N = 14; O = 16.`,
      statements: [
        {
          text: r`Phần trăm khối lượng nitrogen trong $\mathrm{NH_4NO_3}$ tinh khiết là 35%.`,
          answer: true,
          steps: [
            r`$M_{\mathrm{NH_4NO_3}} = 14 + 4 + 14 + 3 \cdot 16 = 80$ g/mol.`,
            r`Có 2 nguyên tử N: $2 \cdot 14 = 28$.`,
            r`$\%\mathrm{N} = \dfrac{28}{80} \cdot 100\% = 35\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trộn phân $\mathrm{(NH_4)_2SO_4}$ với vôi bột trước khi bón giúp tăng hiệu quả của phân.`,
          answer: false,
          explain: r`Vôi tạo môi trường kiềm, ion $\mathrm{NH_4^+}$ gặp $\mathrm{OH^-}$ chuyển thành khí $\mathrm{NH_3}$ bay mất. Cây mất đạm, phân kém hiệu quả.`,
        },
        {
          text: r`Dung dịch $\mathrm{(NH_4)_2SO_4}$ có $\mathrm{pH} < 7$.`,
          answer: true,
          explain: r`Ion $\mathrm{NH_4^+}$ cho proton cho nước: $\mathrm{NH_4^+ + H_2O \rightleftharpoons NH_3 + H_3O^+}$, nên dung dịch có môi trường acid.`,
        },
        {
          text: r`Khi nướng bánh, $\mathrm{NH_4HCO_3}$ bị nhiệt phân và không để lại chất rắn nào.`,
          answer: true,
          explain: r`$\mathrm{NH_4HCO_3 \to NH_3 + CO_2 + H_2O}$: các sản phẩm đều là khí hoặc hơi, nên không còn chất rắn. Khí thoát ra làm bánh nở xốp.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Phần trăm khối lượng nitrogen trong urea $\mathrm{(NH_2)_2CO}$ tinh khiết là bao nhiêu? (Làm tròn kết quả đến hàng phần mười.) Cho H = 1; C = 12; N = 14; O = 16.`,
      answer: "46,7",
      steps: [
        r`$M = 2 \cdot (14 + 2) + 12 + 16 = 60$ g/mol.`,
        r`Có 2 nguyên tử N: $2 \cdot 14 = 28$.`,
        r`$\%\mathrm{N} = \dfrac{28}{60} \cdot 100\% \approx 46{,}67\%$.`,
        r`Làm tròn đến hàng phần mười: $46{,}7$.`,
      ],
    },
    {
      kind: "short",
      q: r`Đun nóng 13,2 g $\mathrm{(NH_4)_2SO_4}$ với dung dịch $\mathrm{NaOH}$ dư, phản ứng hoàn toàn. Thể tích khí $\mathrm{NH_3}$ thu được ở điều kiện chuẩn là bao nhiêu lít? (Làm tròn kết quả đến hàng phần trăm.) Cho H = 1; N = 14; O = 16; S = 32; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      answer: "4,96",
      steps: [
        r`$M_{\mathrm{(NH_4)_2SO_4}} = 132$ g/mol, số mol: $13{,}2 : 132 = 0{,}1$ mol.`,
        r`$\mathrm{(NH_4)_2SO_4 + 2NaOH \to Na_2SO_4 + 2NH_3 + 2H_2O}$.`,
        r`$n_{\mathrm{NH_3}} = 2 \cdot 0{,}1 = 0{,}2$ mol.`,
        r`$V = 0{,}2 \cdot 24{,}79 = 4{,}958$ L, làm tròn: $4{,}96$ L.`,
      ],
    },
  ],
};
