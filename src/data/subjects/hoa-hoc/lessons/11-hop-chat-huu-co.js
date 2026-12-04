// Hóa học 11, chương 3: Hợp chất hữu cơ, đặc điểm chung, phân loại, nhóm chức và cách đọc phổ hồng ngoại (IR).
const r = String.raw;

const irSpectrum = `<svg viewBox="0 0 340 200" font-family="sans-serif" font-size="11"><g fill="none" stroke="currentColor" stroke-width="1.2"><line x1="40" y1="30" x2="40" y2="160"/><line x1="40" y1="160" x2="320" y2="160"/><line x1="40" y1="160" x2="40" y2="165"/><line x1="120" y1="160" x2="120" y2="165"/><line x1="200" y1="160" x2="200" y2="165"/><line x1="280" y1="160" x2="280" y2="165"/></g><path d="M40 40 L72 42 C80 60 86 118 92 120 C98 118 104 60 112 44 L118 44 L122 100 L126 44 L130 96 L134 44 L230 42 L236 70 L240 44 L270 44 L276 112 L282 46 L298 58 L304 44 L320 42" fill="none" stroke="currentColor" stroke-width="1.8"/><g fill="currentColor"><text x="40" y="178" text-anchor="middle">4000</text><text x="120" y="178" text-anchor="middle">3000</text><text x="200" y="178" text-anchor="middle">2000</text><text x="280" y="178" text-anchor="middle">1000</text><text x="180" y="196" text-anchor="middle">Số sóng (cm⁻¹)</text><text x="22" y="95" text-anchor="middle" transform="rotate(-90 22 95)">Độ truyền qua (%)</text><text x="92" y="138" text-anchor="middle" font-weight="bold">O–H</text><text x="92" y="151" text-anchor="middle">(rộng)</text><text x="140" y="112">C–H</text><text x="276" y="128" text-anchor="middle">C–O</text></g></svg>`;

export default {
  title: "Hợp chất hữu cơ, nhóm chức và phổ hồng ngoại",
  goals: [
    r`Nhận ra hợp chất hữu cơ và nêu được đặc điểm chung của chúng.`,
    r`Phân loại được hợp chất hữu cơ thành hydrocarbon và dẫn xuất, nhận ra các nhóm chức thường gặp.`,
    r`Đọc được phổ hồng ngoại (IR) đơn giản để nhận ra nhóm $\mathrm{O{-}H}$, $\mathrm{C{=}O}$, $\mathrm{N{-}H}$.`,
  ],
  blocks: [
    { type: "heading", text: "Hợp chất hữu cơ là gì?" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Hợp chất hữu cơ là hợp chất của carbon, trừ một số hợp chất đơn giản như $\mathrm{CO}$, $\mathrm{CO_2}$, muối carbonate, muối cyanide, carbide kim loại (ví dụ $\mathrm{CaC_2}$, $\mathrm{Al_4C_3}$). Các chất này được xếp vào hợp chất vô cơ.`,
    },
    {
      type: "text",
      text: r`Ngoài carbon, phân tử hữu cơ thường có hydrogen, hay gặp thêm oxygen, nitrogen, đôi khi có halogen, sulfur, phosphorus.`,
    },
    { type: "heading", text: "Đặc điểm chung" },
    {
      type: "list",
      items: [
        r`Liên kết trong phân tử chủ yếu là liên kết cộng hóa trị.`,
        r`Nhiệt độ nóng chảy, nhiệt độ sôi thường thấp; nhiều chất dễ bay hơi.`,
        r`Phần lớn không tan hoặc ít tan trong nước, tan tốt trong dung môi hữu cơ.`,
        r`Đa số dễ cháy và kém bền với nhiệt.`,
        r`Phản ứng thường xảy ra chậm, theo nhiều hướng khác nhau, nên tạo ra hỗn hợp sản phẩm.`,
      ],
    },
    { type: "heading", text: "Phân loại và nhóm chức" },
    {
      type: "text",
      text: r`Hydrocarbon chỉ chứa C và H, ví dụ methane $\mathrm{CH_4}$, ethylene $\mathrm{CH_2{=}CH_2}$, benzene $\mathrm{C_6H_6}$. Dẫn xuất của hydrocarbon có thêm nguyên tố khác, ví dụ ethanol $\mathrm{C_2H_5OH}$, acetic acid $\mathrm{CH_3COOH}$.`,
    },
    {
      type: "key",
      title: "Nhóm chức",
      text: r`Nhóm chức là nguyên tử hoặc nhóm nguyên tử gây ra những tính chất hóa học đặc trưng của hợp chất hữu cơ. Các chất có cùng nhóm chức có tính chất hóa học giống nhau.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại hợp chất", "Nhóm chức", "Ví dụ"],
        rows: [
          ["Dẫn xuất halogen", r`$\mathrm{-X}$ (X là halogen)`, r`$\mathrm{C_2H_5Cl}$`],
          ["Alcohol", r`$\mathrm{-OH}$ gắn vào gốc no`, r`$\mathrm{C_2H_5OH}$`],
          ["Ether", r`$\mathrm{-O-}$`, r`$\mathrm{CH_3OCH_3}$`],
          ["Aldehyde", r`$\mathrm{-CHO}$`, r`$\mathrm{CH_3CHO}$`],
          ["Ketone", r`$\mathrm{>C{=}O}$ nối với hai gốc carbon`, r`$\mathrm{CH_3COCH_3}$`],
          ["Carboxylic acid", r`$\mathrm{-COOH}$`, r`$\mathrm{CH_3COOH}$`],
          ["Ester", r`$\mathrm{-COO-}$`, r`$\mathrm{CH_3COOC_2H_5}$`],
          ["Amine", r`$\mathrm{-NH_2}$, $\mathrm{-NH-}$, $\mathrm{-N<}$`, r`$\mathrm{CH_3NH_2}$`],
        ],
      },
    },
    { type: "heading", text: "Phổ hồng ngoại (IR)" },
    {
      type: "text",
      text: r`Chiếu tia hồng ngoại qua mẫu chất, mỗi loại liên kết hấp thụ ở một vùng số sóng riêng. Trên phổ, mỗi lần hấp thụ hiện thành một "peak" chúc xuống. Nhìn vị trí các peak, ta biết phân tử có nhóm chức nào.`,
    },
    {
      type: "table",
      table: {
        head: ["Liên kết", "Có trong", r`Số sóng ($\mathrm{cm^{-1}}$)`, "Hình dạng"],
        rows: [
          [r`$\mathrm{O{-}H}$`, "alcohol, phenol", "3650 – 3200", "rộng"],
          [r`$\mathrm{O{-}H}$`, "carboxylic acid", "3300 – 2500", "rất rộng"],
          [r`$\mathrm{N{-}H}$`, "amine", "3500 – 3300", "hẹp hơn O–H"],
          [r`$\mathrm{C{=}O}$`, "aldehyde, ketone, acid, ester", "1780 – 1650", "mạnh, nhọn"],
        ],
      },
    },
    {
      type: "figure",
      svg: irSpectrum,
      caption: "Phổ IR (vẽ đơn giản) của ethanol: có vân O–H rộng khoảng 3350 cm⁻¹, không có vân C=O ở 1780 – 1650 cm⁻¹.",
    },
    {
      type: "key",
      title: "Cách đọc nhanh",
      text: r`Tìm hai vùng: khoảng 3600 – 2500 $\mathrm{cm^{-1}}$ (có $\mathrm{O{-}H}$ hay $\mathrm{N{-}H}$ không) và khoảng 1780 – 1650 $\mathrm{cm^{-1}}$ (có $\mathrm{C{=}O}$ không). Có cả $\mathrm{C{=}O}$ và một vân $\mathrm{O{-}H}$ rất rộng thì thường là carboxylic acid.`,
    },
    {
      type: "example",
      q: r`Ba chất X, Y, Z là ethanol $\mathrm{C_2H_5OH}$, acetaldehyde $\mathrm{CH_3CHO}$ và acetic acid $\mathrm{CH_3COOH}$ (không theo thứ tự). Phổ IR của X chỉ có vân mạnh ở khoảng 1730 $\mathrm{cm^{-1}}$ (ngoài các vân C–H). Phổ của Y có vân rộng ở 3350 $\mathrm{cm^{-1}}$, không có vân ở 1700 $\mathrm{cm^{-1}}$. Phổ của Z có vân rất rộng từ 3300 đến 2500 $\mathrm{cm^{-1}}$ và vân mạnh ở 1710 $\mathrm{cm^{-1}}$. Xác định X, Y, Z.`,
      steps: [
        r`Vân mạnh ở khoảng 1700 $\mathrm{cm^{-1}}$ là của liên kết $\mathrm{C{=}O}$. Vân rộng ở vùng trên 3000 $\mathrm{cm^{-1}}$ là của $\mathrm{O{-}H}$.`,
        r`X có $\mathrm{C{=}O}$ nhưng không có $\mathrm{O{-}H}$: X là acetaldehyde.`,
        r`Y có $\mathrm{O{-}H}$ nhưng không có $\mathrm{C{=}O}$: Y là ethanol.`,
        r`Z có cả $\mathrm{C{=}O}$ và $\mathrm{O{-}H}$ rất rộng của nhóm $\mathrm{-COOH}$: Z là acetic acid.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chất nào sau đây là hợp chất hữu cơ?`,
      options: [r`$\mathrm{Na_2CO_3}$`, r`$\mathrm{CO_2}$`, r`$\mathrm{C_6H_{12}O_6}$`, r`$\mathrm{CaC_2}$`],
      answer: 2,
      explain: r`Glucose $\mathrm{C_6H_{12}O_6}$ là hợp chất hữu cơ. Muối carbonate, $\mathrm{CO_2}$ và carbide kim loại tuy chứa carbon nhưng được xếp vào hợp chất vô cơ.`,
    },
    {
      kind: "choice",
      q: r`Phổ IR của một chất có vân hấp thụ mạnh ở 1715 $\mathrm{cm^{-1}}$ và không có vân nào trong vùng 3650 – 2500 $\mathrm{cm^{-1}}$ ngoài vân C–H gần 2950 $\mathrm{cm^{-1}}$. Chất đó có thể là`,
      options: [
        r`acetone $\mathrm{CH_3COCH_3}$`,
        r`propan-1-ol $\mathrm{CH_3CH_2CH_2OH}$`,
        r`propanoic acid $\mathrm{CH_3CH_2COOH}$`,
        r`propylamine $\mathrm{CH_3CH_2CH_2NH_2}$`,
      ],
      answer: 0,
      explain: r`Vân ở 1715 $\mathrm{cm^{-1}}$ cho biết có $\mathrm{C{=}O}$, loại propan-1-ol và propylamine. Không có vân $\mathrm{O{-}H}$ nên không phải carboxylic acid. Vậy chất đó là acetone.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào sau đây không phải là đặc điểm chung của đa số hợp chất hữu cơ?`,
      options: [
        "Liên kết trong phân tử chủ yếu là liên kết cộng hóa trị.",
        "Dễ cháy, kém bền với nhiệt.",
        "Phản ứng thường chậm và tạo hỗn hợp sản phẩm.",
        "Tan tốt trong nước, nhiệt độ nóng chảy cao.",
      ],
      answer: 3,
      explain: r`Đa số hợp chất hữu cơ ít tan trong nước và có nhiệt độ nóng chảy thấp. Ba ý còn lại đều đúng với hợp chất hữu cơ.`,
    },
    {
      kind: "tf",
      q: r`Cho các chất: $\mathrm{CH_3CH_2Br}$, $\mathrm{CH_3CH_2NH_2}$, $\mathrm{HCOOCH_3}$, $\mathrm{CH_3CH_2CHO}$.`,
      statements: [
        {
          text: r`$\mathrm{CH_3CH_2Br}$ là dẫn xuất halogen của hydrocarbon.`,
          answer: true,
          explain: r`Phân tử có nhóm $\mathrm{-Br}$ thay cho một nguyên tử H của ethane, nên là dẫn xuất halogen.`,
        },
        {
          text: r`$\mathrm{HCOOCH_3}$ có nhóm chức carboxyl $\mathrm{-COOH}$.`,
          answer: false,
          explain: r`$\mathrm{HCOOCH_3}$ (methyl formate) có nhóm $\mathrm{-COO-}$ nối với gốc $\mathrm{CH_3}$, đó là nhóm chức ester, không phải $\mathrm{-COOH}$.`,
        },
        {
          text: r`Phổ IR của $\mathrm{CH_3CH_2NH_2}$ có vân hấp thụ trong vùng 3500 – 3300 $\mathrm{cm^{-1}}$.`,
          answer: true,
          explain: r`Ethylamine có liên kết $\mathrm{N{-}H}$, hấp thụ trong vùng 3500 – 3300 $\mathrm{cm^{-1}}$.`,
        },
        {
          text: r`Phổ IR của $\mathrm{CH_3CH_2CHO}$ không có vân hấp thụ trong vùng 1780 – 1650 $\mathrm{cm^{-1}}$.`,
          answer: false,
          explain: r`Propanal là aldehyde, có liên kết $\mathrm{C{=}O}$, nên có vân hấp thụ mạnh trong vùng 1780 – 1650 $\mathrm{cm^{-1}}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho các chất: $\mathrm{CH_4}$, $\mathrm{CO}$, $\mathrm{C_2H_5OH}$, $\mathrm{CaCO_3}$, $\mathrm{CH_3COOH}$, $\mathrm{Al_4C_3}$, $\mathrm{C_6H_{12}O_6}$, $\mathrm{CO_2}$, $\mathrm{CH_3NH_2}$. Có bao nhiêu chất là hợp chất hữu cơ?`,
      answer: "5",
      steps: [
        r`Loại các hợp chất của carbon được xếp vào vô cơ: $\mathrm{CO}$, $\mathrm{CO_2}$, $\mathrm{CaCO_3}$ (muối carbonate), $\mathrm{Al_4C_3}$ (carbide kim loại).`,
        r`Còn lại: $\mathrm{CH_4}$, $\mathrm{C_2H_5OH}$, $\mathrm{CH_3COOH}$, $\mathrm{C_6H_{12}O_6}$, $\mathrm{CH_3NH_2}$.`,
        r`Vậy có 5 hợp chất hữu cơ.`,
      ],
    },
  ],
};
