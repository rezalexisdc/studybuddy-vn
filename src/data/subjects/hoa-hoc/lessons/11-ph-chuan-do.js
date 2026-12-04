// Hóa học 11, chương 1: pH, chất chỉ thị, ý nghĩa của pH, chuẩn độ acid – base, môi trường của dung dịch muối.
const r = String.raw;

export default {
  title: "pH của dung dịch và chuẩn độ acid – base",
  goals: [
    r`Tính được pH của dung dịch acid mạnh, base mạnh theo công thức $\mathrm{pH} = -\lg[\mathrm{H^+}]$.`,
    r`Biết dùng chất chỉ thị để xác định môi trường của dung dịch.`,
    r`Hiểu cách chuẩn độ acid mạnh bằng base mạnh và tính được nồng độ acid.`,
    r`Giải thích được vì sao dung dịch $\mathrm{Na_2CO_3}$ có môi trường base, còn dung dịch $\mathrm{NH_4Cl}$, $\mathrm{Al_2(SO_4)_3}$ có môi trường acid.`,
  ],
  blocks: [
    { type: "heading", text: "Tích số ion của nước và pH" },
    {
      type: "text",
      text: r`Nước điện li rất yếu: $\mathrm{H_2O \rightleftharpoons H^+ + OH^-}$. Ở 25 °C, tích số ion của nước là $K_w = [\mathrm{H^+}] \cdot [\mathrm{OH^-}] = 10^{-14}$. Trong nước nguyên chất, $[\mathrm{H^+}] = [\mathrm{OH^-}] = 10^{-7}$ M.`,
    },
    {
      type: "key",
      title: "Công thức pH",
      text: r`$\mathrm{pH} = -\lg[\mathrm{H^+}]$. Nếu $[\mathrm{H^+}] = 10^{-a}$ M thì $\mathrm{pH} = a$. Ở 25 °C: $\mathrm{pH} < 7$ là môi trường acid, $\mathrm{pH} = 7$ là môi trường trung tính, $\mathrm{pH} > 7$ là môi trường base.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 110" font-family="sans-serif" font-size="12"><rect x="20" y="30" width="280" height="24" fill="none" stroke="currentColor" stroke-width="1.5"/><g stroke="currentColor"><line x1="40" y1="30" x2="40" y2="54"/><line x1="60" y1="30" x2="60" y2="54"/><line x1="80" y1="30" x2="80" y2="54"/><line x1="100" y1="30" x2="100" y2="54"/><line x1="120" y1="30" x2="120" y2="54"/><line x1="140" y1="30" x2="140" y2="54"/><line x1="160" y1="30" x2="160" y2="54"/><line x1="180" y1="30" x2="180" y2="54"/><line x1="200" y1="30" x2="200" y2="54"/><line x1="220" y1="30" x2="220" y2="54"/><line x1="240" y1="30" x2="240" y2="54"/><line x1="260" y1="30" x2="260" y2="54"/><line x1="280" y1="30" x2="280" y2="54"/></g><g fill="currentColor" text-anchor="middle"><text x="20" y="70">0</text><text x="160" y="70">7</text><text x="300" y="70">14</text><text x="160" y="22">trung tính</text><text x="80" y="92">môi trường acid</text><text x="240" y="92">môi trường base</text></g><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M150 85 L30 85"/><path d="M170 85 L290 85"/></g><path d="M24 85 L32 81 L32 89 Z" fill="currentColor"/><path d="M296 85 L288 81 L288 89 Z" fill="currentColor"/></svg>`,
      caption: "Thang pH ở 25 °C: càng về bên trái tính acid càng mạnh, càng về bên phải tính base càng mạnh.",
    },
    {
      type: "example",
      q: r`Tính pH của dung dịch $\mathrm{HCl}$ 0,01 M và của dung dịch $\mathrm{NaOH}$ 0,001 M ở 25 °C.`,
      steps: [
        r`$\mathrm{HCl}$ phân li hoàn toàn nên $[\mathrm{H^+}] = 0{,}01 = 10^{-2}$ M, suy ra $\mathrm{pH} = 2$.`,
        r`$\mathrm{NaOH}$ phân li hoàn toàn nên $[\mathrm{OH^-}] = 0{,}001 = 10^{-3}$ M.`,
        r`$[\mathrm{H^+}] = \dfrac{10^{-14}}{10^{-3}} = 10^{-11}$ M.`,
        r`Vậy dung dịch $\mathrm{HCl}$ có $\mathrm{pH} = 2$, dung dịch $\mathrm{NaOH}$ có $\mathrm{pH} = 11$.`,
      ],
    },
    { type: "heading", text: "Chất chỉ thị và ý nghĩa của pH" },
    {
      type: "list",
      items: [
        r`Quỳ tím: hóa đỏ trong môi trường acid, hóa xanh trong môi trường base.`,
        r`Phenolphthalein: không màu khi $\mathrm{pH} < 8{,}3$, chuyển sang màu hồng khi $\mathrm{pH} \ge 8{,}3$.`,
        r`Giấy chỉ thị vạn năng: đổi màu theo từng giá trị pH, so với bảng màu mẫu để đọc pH gần đúng.`,
        r`pH có ý nghĩa lớn trong đời sống: máu người có pH khoảng 7,35 – 7,45. Mỗi loại cây trồng hợp với đất có pH nhất định, đất chua thường được bón vôi để nâng pH.`,
      ],
    },
    { type: "heading", text: "Chuẩn độ acid – base" },
    {
      type: "text",
      text: r`Chuẩn độ là cách xác định nồng độ của một dung dịch bằng một dung dịch đã biết chính xác nồng độ. Ví dụ: lấy chính xác một thể tích dung dịch $\mathrm{HCl}$ vào bình tam giác, thêm vài giọt phenolphthalein. Cho dung dịch $\mathrm{NaOH}$ đã biết nồng độ từ burette nhỏ từng giọt xuống, vừa nhỏ vừa lắc. Dừng khi dung dịch chuyển sang màu hồng nhạt và giữ màu khoảng 30 giây, rồi đọc thể tích $\mathrm{NaOH}$ đã dùng.`,
    },
    {
      type: "key",
      title: "Điểm tương đương khi chuẩn độ HCl bằng NaOH",
      text: r`$\mathrm{HCl + NaOH \to NaCl + H_2O}$, nên tại điểm tương đương $n_{\mathrm{HCl}} = n_{\mathrm{NaOH}}$, tức $C_{\mathrm{HCl}} \cdot V_{\mathrm{HCl}} = C_{\mathrm{NaOH}} \cdot V_{\mathrm{NaOH}}$.`,
    },
    {
      type: "example",
      q: r`Chuẩn độ 10,0 mL dung dịch $\mathrm{HCl}$ bằng dung dịch $\mathrm{NaOH}$ 0,1 M, dùng phenolphthalein làm chất chỉ thị. Khi dung dịch vừa chuyển màu hồng, đã dùng hết 12,5 mL $\mathrm{NaOH}$. Tính nồng độ của dung dịch $\mathrm{HCl}$.`,
      steps: [
        r`Số mol $\mathrm{NaOH}$: $0{,}1 \cdot 0{,}0125 = 0{,}00125$ mol.`,
        r`Tại điểm tương đương $n_{\mathrm{HCl}} = n_{\mathrm{NaOH}} = 0{,}00125$ mol.`,
        r`$C_{\mathrm{HCl}} = 0{,}00125 : 0{,}010 = 0{,}125$ M.`,
      ],
    },
    { type: "heading", text: "Môi trường của dung dịch muối" },
    {
      type: "text",
      text: r`Một số ion của muối phản ứng với nước, cho hoặc nhận proton, làm dung dịch không còn trung tính.`,
    },
    {
      type: "list",
      items: [
        r`Dung dịch $\mathrm{Na_2CO_3}$ có môi trường base: $\mathrm{CO_3^{2-} + H_2O \rightleftharpoons HCO_3^- + OH^-}$. Vì vậy soda được dùng để tẩy dầu mỡ.`,
        r`Dung dịch $\mathrm{NH_4Cl}$ có môi trường acid: $\mathrm{NH_4^+ + H_2O \rightleftharpoons NH_3 + H_3O^+}$.`,
        r`Dung dịch muối của $\mathrm{Al^{3+}}$, $\mathrm{Fe^{3+}}$ như $\mathrm{Al_2(SO_4)_3}$, $\mathrm{FeCl_3}$ có môi trường acid.`,
        r`Dung dịch $\mathrm{NaCl}$, $\mathrm{KNO_3}$ có môi trường trung tính.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhỏ vài giọt phenolphthalein vào dung dịch $\mathrm{NaOH}$ loãng, dung dịch có màu`,
      options: [r`xanh.`, r`hồng.`, r`đỏ cam.`, r`không màu.`],
      answer: 1,
      explain: r`Dung dịch $\mathrm{NaOH}$ có môi trường base, pH lớn hơn 8,3, nên phenolphthalein chuyển sang màu hồng. Phenolphthalein không màu trong môi trường acid và trung tính.`,
    },
    {
      kind: "choice",
      q: r`Dung dịch nào sau đây có $\mathrm{pH} > 7$?`,
      options: [r`$\mathrm{NaCl}$.`, r`$\mathrm{NH_4Cl}$.`, r`$\mathrm{Al_2(SO_4)_3}$.`, r`$\mathrm{Na_2CO_3}$.`],
      answer: 3,
      explain: r`Ion $\mathrm{CO_3^{2-}}$ nhận proton của nước, tạo ra $\mathrm{OH^-}$: $\mathrm{CO_3^{2-} + H_2O \rightleftharpoons HCO_3^- + OH^-}$, nên dung dịch $\mathrm{Na_2CO_3}$ có pH lớn hơn 7. $\mathrm{NaCl}$ trung tính, còn $\mathrm{NH_4Cl}$ và $\mathrm{Al_2(SO_4)_3}$ có môi trường acid.`,
    },
    {
      kind: "tf",
      q: r`Ở 25 °C, có hai dung dịch acid: dung dịch X có $\mathrm{pH} = 3$, dung dịch Y có $\mathrm{pH} = 5$.`,
      statements: [
        {
          text: r`Trong dung dịch X, $[\mathrm{H^+}] = 10^{-3}$ M.`,
          answer: true,
          explain: r`$\mathrm{pH} = 3$ nghĩa là $[\mathrm{H^+}] = 10^{-3}$ M.`,
        },
        {
          text: r`Nồng độ $\mathrm{H^+}$ trong X lớn gấp 2 lần trong Y.`,
          answer: false,
          steps: [
            r`Trong X: $[\mathrm{H^+}] = 10^{-3}$ M. Trong Y: $[\mathrm{H^+}] = 10^{-5}$ M.`,
            r`Tỉ lệ: $10^{-3} : 10^{-5} = 10^2 = 100$.`,
            r`$[\mathrm{H^+}]$ trong X gấp 100 lần trong Y, không phải 2 lần. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nhỏ quỳ tím vào dung dịch Y, quỳ tím hóa đỏ.`,
          answer: true,
          explain: r`Y có $\mathrm{pH} = 5 < 7$, là môi trường acid, nên quỳ tím hóa đỏ.`,
        },
        {
          text: r`Khi chuẩn độ dung dịch X bằng dung dịch $\mathrm{NaOH}$ với chất chỉ thị phenolphthalein, ta dừng lại khi dung dịch chuyển từ màu hồng sang không màu.`,
          answer: false,
          explain: r`Lúc đầu dung dịch acid làm phenolphthalein không màu. Khi vừa dư một giọt $\mathrm{NaOH}$, dung dịch chuyển từ không màu sang hồng nhạt. Đó mới là lúc dừng chuẩn độ.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Trộn 100 mL dung dịch $\mathrm{HCl}$ 0,03 M với 100 mL dung dịch $\mathrm{NaOH}$ 0,01 M ở 25 °C, thu được 200 mL dung dịch. pH của dung dịch thu được là bao nhiêu?`,
      answer: "2",
      steps: [
        r`$n_{\mathrm{H^+}} = 0{,}1 \cdot 0{,}03 = 0{,}003$ mol; $n_{\mathrm{OH^-}} = 0{,}1 \cdot 0{,}01 = 0{,}001$ mol.`,
        r`$\mathrm{H^+ + OH^- \to H_2O}$: $\mathrm{H^+}$ dư $0{,}003 - 0{,}001 = 0{,}002$ mol.`,
        r`$[\mathrm{H^+}] = 0{,}002 : 0{,}2 = 0{,}01 = 10^{-2}$ M.`,
        r`$\mathrm{pH} = 2$.`,
      ],
    },
    {
      kind: "short",
      q: r`Để xác định nồng độ một dung dịch $\mathrm{HCl}$, bạn Lan lấy 20,0 mL dung dịch này, thêm phenolphthalein rồi chuẩn độ bằng dung dịch $\mathrm{NaOH}$ 0,1 M. Lượng $\mathrm{NaOH}$ đã dùng là 18,0 mL. Nồng độ của dung dịch $\mathrm{HCl}$ là bao nhiêu M?`,
      answer: "0,09",
      steps: [
        r`Số mol $\mathrm{NaOH}$: $0{,}1 \cdot 0{,}018 = 0{,}0018$ mol.`,
        r`$\mathrm{HCl + NaOH \to NaCl + H_2O}$, nên $n_{\mathrm{HCl}} = 0{,}0018$ mol.`,
        r`$C_{\mathrm{HCl}} = 0{,}0018 : 0{,}020 = 0{,}09$ M.`,
      ],
    },
  ],
};
