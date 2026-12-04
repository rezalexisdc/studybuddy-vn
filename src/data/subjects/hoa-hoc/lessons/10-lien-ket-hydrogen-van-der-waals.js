// Hóa học 10, chương 3: Liên kết hydrogen và tương tác van der Waals; ảnh hưởng đến nhiệt độ sôi, nhiệt độ nóng chảy, tính tan.
const r = String.raw;

const NHIET_DO_SOI = `<svg viewBox="0 0 320 200" font-family="sans-serif" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1"><path d="M50 15 V170 H300"/><path d="M46 45 H54 M46 95 H54 M46 145 H54" /><path d="M50 145 H300" stroke-dasharray="3 3"/></g><g fill="currentColor"><text x="42" y="49" text-anchor="end">100</text><text x="42" y="99" text-anchor="end">0</text><text x="42" y="149" text-anchor="end">−100</text><text x="14" y="95" transform="rotate(-90 14 95)" text-anchor="middle">t° sôi (°C)</text></g><g fill="currentColor"><circle cx="90" cy="45" r="4"/><circle cx="150" cy="125.5" r="4"/><circle cx="210" cy="116" r="4"/><circle cx="270" cy="96" r="4"/></g><path d="M150 125.5 L210 116 L270 96" stroke="currentColor" fill="none" stroke-width="1.5"/><path d="M90 45 L150 125.5" stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="4 3"/><g fill="currentColor" text-anchor="middle"><text x="90" y="188">H₂O</text><text x="150" y="188">H₂S</text><text x="210" y="188">H₂Se</text><text x="270" y="188">H₂Te</text><text x="110" y="38">100 °C</text></g></svg>`;

export default {
  title: "Liên kết hydrogen và tương tác van der Waals",
  goals: [
    r`Nêu được điều kiện hình thành liên kết hydrogen và nhận ra các chất có liên kết hydrogen giữa các phân tử.`,
    r`Nêu được khái niệm tương tác van der Waals và xu hướng của nó theo kích thước, khối lượng phân tử.`,
    r`Giải thích được ảnh hưởng của liên kết hydrogen và tương tác van der Waals đến nhiệt độ sôi, nhiệt độ nóng chảy và tính tan.`,
  ],
  blocks: [
    { type: "heading", text: "Lực hút giữa các phân tử" },
    {
      type: "text",
      text: r`Liên kết ion và liên kết cộng hóa trị giữ các nguyên tử trong một chất. Ngoài ra, giữa các phân tử còn có lực hút yếu hơn nhiều. Các lực này quyết định chất ở thể khí, lỏng hay rắn và sôi ở nhiệt độ nào. Muốn một chất lỏng sôi, phải tách các phân tử ra xa nhau, tức là thắng lực hút giữa chúng.`,
    },
    { type: "heading", text: "Liên kết hydrogen" },
    {
      type: "key",
      title: "Liên kết hydrogen",
      text: r`Liên kết hydrogen là tương tác giữa nguyên tử H (đã liên kết với một nguyên tử có độ âm điện lớn là F, O hoặc N) với một nguyên tử F, O, N khác còn cặp electron chưa liên kết. Kí hiệu bằng ba dấu chấm, ví dụ $\mathrm{O{-}H \cdots O}$.`,
    },
    {
      type: "text",
      text: r`Trong liên kết $\mathrm{O{-}H}$, cặp electron lệch mạnh về O, nên nguyên tử H mang một phần điện tích dương khá lớn và bị hút bởi cặp electron chưa liên kết của nguyên tử O ở phân tử bên cạnh. Liên kết hydrogen có trong $\mathrm{H_2O}$, $\mathrm{HF}$, $\mathrm{NH_3}$, alcohol, carboxylic acid... Phân tử $\mathrm{CH_4}$, $\mathrm{H_2S}$, $\mathrm{HCl}$ hầu như không tạo liên kết hydrogen.`,
    },
    {
      type: "list",
      items: [
        r`Nhiệt độ sôi tăng cao: nước sôi ở $100\,^\circ\mathrm{C}$, cao hơn hẳn $\mathrm{H_2S}$ (khoảng $-60\,^\circ\mathrm{C}$) dù phân tử nhẹ hơn.`,
        r`Tính tan tăng: ethanol, ammonia tan rất tốt trong nước vì tạo được liên kết hydrogen với nước.`,
        r`Nước đá nhẹ hơn nước lỏng: trong nước đá, liên kết hydrogen giữ các phân tử thành mạng có nhiều khoảng trống, nên nước đá nổi lên trên mặt nước.`,
      ],
    },
    {
      type: "figure",
      svg: NHIET_DO_SOI,
      caption: "Nhiệt độ sôi gần đúng của hydride nhóm VIA. Nước sôi cao bất thường nhờ liên kết hydrogen.",
    },
    { type: "heading", text: "Tương tác van der Waals" },
    {
      type: "text",
      text: r`Tương tác van der Waals là lực hút tĩnh điện yếu giữa các phân tử, xuất hiện do các electron chuyển động làm phân tử có lúc phân cực tạm thời (lưỡng cực tạm thời), hoặc do phân tử vốn đã phân cực. Tương tác này có giữa mọi phân tử, kể cả phân tử không phân cực như $\mathrm{I_2}$, $\mathrm{CH_4}$ hay nguyên tử khí hiếm.`,
    },
    {
      type: "key",
      title: "Xu hướng của tương tác van der Waals",
      text: r`Với các chất có cấu tạo tương tự, khối lượng và kích thước phân tử càng lớn thì tương tác van der Waals càng mạnh, nhiệt độ sôi và nhiệt độ nóng chảy càng cao. Ví dụ ở điều kiện thường: $\mathrm{F_2}$, $\mathrm{Cl_2}$ là chất khí, $\mathrm{Br_2}$ là chất lỏng, $\mathrm{I_2}$ là chất rắn.`,
    },
    {
      type: "text",
      text: r`Liên kết hydrogen mạnh hơn tương tác van der Waals nhưng yếu hơn nhiều so với liên kết cộng hóa trị hay liên kết ion. Khi nước sôi, chỉ các liên kết hydrogen giữa các phân tử bị phá vỡ; liên kết $\mathrm{O{-}H}$ trong phân tử vẫn giữ nguyên.`,
    },
    {
      type: "example",
      q: r`Sắp xếp các chất $\mathrm{HF}$, $\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$ theo chiều nhiệt độ sôi tăng dần và giải thích.`,
      steps: [
        r`$\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$ có cấu tạo tương tự, không tạo liên kết hydrogen đáng kể. Lực hút giữa các phân tử chủ yếu là van der Waals.`,
        r`Khối lượng phân tử tăng từ $\mathrm{HCl}$ ($36{,}5$) đến $\mathrm{HBr}$ ($81$) và $\mathrm{HI}$ ($128$), tương tác van der Waals mạnh dần: nhiệt độ sôi $\mathrm{HCl < HBr < HI}$.`,
        r`$\mathrm{HF}$ nhẹ nhất nhưng F có độ âm điện rất lớn, nên giữa các phân tử HF có liên kết hydrogen $\mathrm{F{-}H \cdots F}$, mạnh hơn hẳn van der Waals.`,
        r`Vì thế HF sôi cao nhất (khoảng $20\,^\circ\mathrm{C}$, các chất còn lại đều sôi dưới $-30\,^\circ\mathrm{C}$).`,
        r`Thứ tự nhiệt độ sôi tăng dần: $\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$, $\mathrm{HF}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: r`Cho các chất: $\mathrm{H_2O}$, $\mathrm{CH_4}$, $\mathrm{NH_3}$, $\mathrm{HCl}$, $\mathrm{C_2H_5OH}$, $\mathrm{H_2S}$, $\mathrm{HF}$, $\mathrm{CO_2}$. Có bao nhiêu chất tạo được liên kết hydrogen giữa các phân tử của chính nó?`,
      answer: "4",
      steps: [
        r`Điều kiện: trong phân tử có nguyên tử H liên kết trực tiếp với F, O hoặc N.`,
        r`$\mathrm{H_2O}$ ($\mathrm{O{-}H}$), $\mathrm{NH_3}$ ($\mathrm{N{-}H}$), $\mathrm{C_2H_5OH}$ (nhóm $\mathrm{O{-}H}$), $\mathrm{HF}$ ($\mathrm{F{-}H}$): thỏa mãn.`,
        r`$\mathrm{CH_4}$ (H gắn với C), $\mathrm{HCl}$, $\mathrm{H_2S}$: H không gắn với F, O, N. $\mathrm{CO_2}$ không có H.`,
        r`Có $4$ chất.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ở điều kiện thường, iodine $\mathrm{I_2}$ là chất rắn còn chlorine $\mathrm{Cl_2}$ là chất khí. Nguyên nhân chính là`,
      options: [
        r`giữa các phân tử $\mathrm{I_2}$ có liên kết hydrogen.`,
        r`liên kết cộng hóa trị $\mathrm{I{-}I}$ bền hơn liên kết $\mathrm{Cl{-}Cl}$.`,
        r`phân tử $\mathrm{I_2}$ lớn và nặng hơn nên tương tác van der Waals giữa các phân tử mạnh hơn.`,
        r`$\mathrm{I_2}$ là hợp chất ion.`,
      ],
      answer: 2,
      explain: r`$\mathrm{I_2}$ và $\mathrm{Cl_2}$ đều là phân tử không phân cực, không có liên kết hydrogen. Phân tử $\mathrm{I_2}$ ($M = 254$) lớn và nặng hơn nhiều so với $\mathrm{Cl_2}$ ($M = 71$), có nhiều electron dễ bị phân cực tạm thời, nên tương tác van der Waals mạnh hơn. Trạng thái của chất phụ thuộc vào lực giữa các phân tử, không phải độ bền liên kết trong phân tử (thật ra liên kết $\mathrm{I{-}I}$ còn kém bền hơn $\mathrm{Cl{-}Cl}$).`,
    },
    {
      kind: "tf",
      q: r`Xét các hiện tượng liên quan đến nước.`,
      statements: [
        {
          text: r`Nước đá nổi trên mặt nước vì khối lượng riêng của nước đá nhỏ hơn của nước lỏng.`,
          answer: true,
          explain: r`Trong nước đá, mỗi phân tử nước liên kết hydrogen với $4$ phân tử xung quanh tạo mạng tinh thể rỗng. Thể tích lớn hơn nên khối lượng riêng nhỏ hơn nước lỏng.`,
        },
        {
          text: r`Khi đun sôi nước, các liên kết cộng hóa trị $\mathrm{O{-}H}$ trong phân tử nước bị phá vỡ.`,
          answer: false,
          explain: r`Khi sôi, chỉ các liên kết hydrogen giữa các phân tử bị phá vỡ. Hơi nước vẫn gồm các phân tử $\mathrm{H_2O}$ nguyên vẹn.`,
        },
        {
          text: r`Ethanol tan vô hạn trong nước vì tạo được liên kết hydrogen với các phân tử nước.`,
          answer: true,
          explain: r`Nhóm $\mathrm{{-}OH}$ của ethanol tạo liên kết hydrogen với phân tử nước, nên ethanol và nước trộn lẫn với nhau theo mọi tỉ lệ.`,
        },
        {
          text: r`Methane $\mathrm{CH_4}$ tan tốt trong nước vì phân tử có $4$ nguyên tử hydrogen.`,
          answer: false,
          explain: r`Nguyên tử H trong $\mathrm{CH_4}$ liên kết với C (độ âm điện nhỏ) nên không tạo được liên kết hydrogen với nước. Methane là chất không phân cực, rất ít tan trong nước.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khí hiếm nào sau đây có nhiệt độ sôi cao nhất?`,
      options: [r`Helium.`, r`Neon.`, r`Argon.`, r`Xenon.`],
      answer: 3,
      steps: [
        r`Khí hiếm tồn tại ở dạng nguyên tử riêng lẻ, lực hút giữa chúng chỉ là tương tác van der Waals.`,
        r`Nguyên tử càng lớn, càng nhiều electron thì tương tác van der Waals càng mạnh.`,
        r`Trong bốn khí, xenon có nguyên tử lớn nhất nên sôi ở nhiệt độ cao nhất.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chất nào sau đây có nhiệt độ sôi cao nhất?`,
      options: [r`$\mathrm{CH_3{-}O{-}CH_3}$ ($M = 46$).`, r`$\mathrm{C_2H_5OH}$ ($M = 46$).`, r`$\mathrm{C_3H_8}$ ($M = 44$).`, r`$\mathrm{CH_3Cl}$ ($M = 50{,}5$).`],
      answer: 1,
      steps: [
        r`Ba chất có khối lượng phân tử gần nhau nên tương tác van der Waals tương đương.`,
        r`Chỉ ethanol có nhóm $\mathrm{{-}OH}$ (H gắn với O) nên tạo liên kết hydrogen giữa các phân tử.`,
        r`Trong dimethyl ether $\mathrm{CH_3{-}O{-}CH_3}$, H gắn với C nên không tạo liên kết hydrogen giữa các phân tử.`,
        r`Vậy ethanol có nhiệt độ sôi cao nhất (khoảng $78\,^\circ\mathrm{C}$).`,
      ],
    },
  ],
};
