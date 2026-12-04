// Hóa học 11, chương 4: Arene (benzene và đồng đẳng, styrene): cấu tạo, danh pháp, phản ứng thế, quy tắc thế, phản ứng cộng, oxi hóa.
const r = String.raw;

const positions = `<svg viewBox="0 0 320 185" font-family="sans-serif" font-size="12"><g fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="110,50 153.3,75 153.3,125 110,150 66.7,125 66.7,75"/><circle cx="110" cy="100" r="30"/><line x1="110" y1="50" x2="110" y2="30"/></g><g fill="currentColor"><text x="110" y="22" text-anchor="middle">CH₃ (vị trí 1)</text><text x="162" y="72">2: ortho</text><text x="58" y="72" text-anchor="end">6: ortho</text><text x="162" y="134">3: meta</text><text x="58" y="134" text-anchor="end">5: meta</text><text x="110" y="170" text-anchor="middle">4: para</text><text x="222" y="92">Nhóm alkyl:</text><text x="222" y="108">thế vào ortho</text><text x="222" y="124">và para</text></g></svg>`;

export default {
  title: "Arene (hydrocarbon thơm)",
  goals: [
    r`Mô tả được cấu tạo phân tử benzene, gọi tên một số arene đơn giản: toluene, xylene, styrene.`,
    r`Viết được phương trình phản ứng thế (halogen hóa, nitro hóa), phản ứng cộng và phản ứng oxi hóa của arene.`,
    r`Vận dụng được quy tắc thế vào vòng benzene khi vòng đã có nhóm alkyl.`,
  ],
  blocks: [
    { type: "heading", text: "Cấu tạo và danh pháp" },
    {
      type: "text",
      text: r`Benzene $\mathrm{C_6H_6}$ có 6 nguyên tử carbon tạo thành vòng sáu cạnh đều, phẳng. Vòng thường được vẽ với ba liên kết đôi xen kẽ, nhưng thực ra 6 liên kết C–C trong vòng dài bằng nhau. Vì vậy benzene bền hơn nhiều so với alkene: dễ thế, khó cộng, khó bị oxi hóa.`,
    },
    {
      type: "key",
      title: "Dãy đồng đẳng của benzene",
      text: r`Công thức chung: $\mathrm{C}_n\mathrm{H}_{2n-6}$ ($n \ge 6$). Ví dụ: toluene (methylbenzene) $\mathrm{C_6H_5CH_3}$, ethylbenzene $\mathrm{C_6H_5CH_2CH_3}$, các xylene (dimethylbenzene) $\mathrm{C_6H_4(CH_3)_2}$.`,
    },
    {
      type: "text",
      text: r`Khi vòng có hai nhóm thế, vị trí của chúng gọi là ortho (1,2), meta (1,3) hoặc para (1,4). Ví dụ 1,4-dimethylbenzene còn gọi là p-xylene. Styrene (vinylbenzene) $\mathrm{C_6H_5CH{=}CH_2}$ và naphthalene $\mathrm{C_{10}H_8}$ (băng phiến) cũng là arene nhưng không thuộc dãy đồng đẳng của benzene.`,
    },
    {
      type: "example",
      q: r`Viết và gọi tên các arene có công thức phân tử $\mathrm{C_8H_{10}}$.`,
      steps: [
        r`Vòng benzene đã có 6 carbon, phần còn lại 2 carbon nằm ở nhóm thế.`,
        r`Một nhóm ethyl: ethylbenzene $\mathrm{C_6H_5CH_2CH_3}$.`,
        r`Hai nhóm methyl ở vị trí 1,2; 1,3; 1,4: o-xylene, m-xylene, p-xylene.`,
        r`Vậy có 4 arene $\mathrm{C_8H_{10}}$.`,
      ],
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "text",
      text: r`Benzene, toluene, xylene là chất lỏng, không màu, có mùi đặc trưng, không tan trong nước, nhẹ hơn nước, hòa tan tốt nhiều chất hữu cơ. Benzene rất độc, hít lâu ngày có thể gây ung thư.`,
    },
    { type: "heading", text: "Phản ứng thế" },
    {
      type: "list",
      items: [
        r`Halogen hóa (xúc tác $\mathrm{FeBr_3}$ hoặc bột sắt, đun nóng): $\mathrm{C_6H_6 + Br_2 \xrightarrow{FeBr_3,\ t^\circ} C_6H_5Br + HBr}$.`,
        r`Nitro hóa (hỗn hợp $\mathrm{HNO_3}$ đặc và $\mathrm{H_2SO_4}$ đặc): $\mathrm{C_6H_6 + HNO_3 \xrightarrow{H_2SO_4} C_6H_5NO_2 + H_2O}$. Nitrobenzene là chất lỏng màu vàng nhạt.`,
      ],
    },
    {
      type: "figure",
      svg: positions,
      caption: "Các vị trí trên vòng benzene so với nhóm thế ở vị trí 1.",
    },
    {
      type: "key",
      title: "Quy tắc thế vào vòng benzene",
      text: r`Vòng có sẵn nhóm alkyl (như $\mathrm{-CH_3}$) phản ứng thế dễ hơn benzene, nhóm mới ưu tiên vào vị trí ortho và para. Vòng có sẵn nhóm $\mathrm{-NO_2}$ phản ứng khó hơn, nhóm mới ưu tiên vào vị trí meta.`,
    },
    {
      type: "text",
      text: r`Ví dụ toluene tác dụng với $\mathrm{HNO_3}$ (tỉ lệ 1 : 1) tạo hỗn hợp 2-nitrotoluene và 4-nitrotoluene. Với $\mathrm{HNO_3}$ dư (xúc tác $\mathrm{H_2SO_4}$ đặc), toluene tạo 2,4,6-trinitrotoluene (TNT), một chất nổ: $\mathrm{C_6H_5CH_3 + 3HNO_3 \xrightarrow{H_2SO_4} C_6H_2(NO_2)_3CH_3 + 3H_2O}$.`,
    },
    { type: "heading", text: "Phản ứng cộng và phản ứng oxi hóa" },
    {
      type: "list",
      items: [
        r`Cộng hydrogen (Ni, đun nóng, áp suất): $\mathrm{C_6H_6 + 3H_2 \xrightarrow{Ni,\ t^\circ} C_6H_{12}}$ (cyclohexane).`,
        r`Cộng chlorine (chiếu sáng): $\mathrm{C_6H_6 + 3Cl_2 \xrightarrow{as} C_6H_6Cl_6}$ (hexachlorocyclohexane).`,
        r`Benzene không làm mất màu dung dịch $\mathrm{KMnO_4}$. Toluene làm mất màu dung dịch $\mathrm{KMnO_4}$ khi đun nóng, nhóm $\mathrm{-CH_3}$ bị oxi hóa: $\mathrm{C_6H_5CH_3 + 2KMnO_4 \xrightarrow{t^\circ} C_6H_5COOK + 2MnO_2 + KOH + H_2O}$. Acid hóa muối thu được benzoic acid $\mathrm{C_6H_5COOH}$.`,
        r`Styrene có liên kết đôi ở nhánh nên giống alkene: làm mất màu nước bromine và dung dịch $\mathrm{KMnO_4}$ ngay ở nhiệt độ thường, trùng hợp tạo polystyrene (PS).`,
      ],
    },
    {
      type: "example",
      q: r`Nitro hóa 15,6 g benzene bằng hỗn hợp $\mathrm{HNO_3}$ đặc và $\mathrm{H_2SO_4}$ đặc, hiệu suất 80%. Tính khối lượng nitrobenzene thu được. Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16.`,
      steps: [
        r`Số mol benzene: $15{,}6 : 78 = 0{,}2$ mol.`,
        r`$\mathrm{C_6H_6} \to \mathrm{C_6H_5NO_2}$ theo tỉ lệ 1 : 1. Với hiệu suất 80%, số mol nitrobenzene: $0{,}2 \cdot 0{,}8 = 0{,}16$ mol.`,
        r`Nitrobenzene có $M = 123$. Khối lượng: $0{,}16 \cdot 123 = 19{,}68$ g.`,
      ],
    },
    {
      type: "text",
      text: r`Ứng dụng: benzene, toluene là nguyên liệu sản xuất phẩm nhuộm, dược phẩm, chất dẻo; toluene, xylene dùng làm dung môi; styrene dùng sản xuất polystyrene làm hộp xốp, đồ nhựa.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chất nào sau đây làm mất màu nước bromine ở nhiệt độ thường?`,
      options: ["benzene", "styrene", "toluene", "hexane"],
      answer: 1,
      explain: r`Styrene có liên kết đôi $\mathrm{C{=}C}$ ở nhánh vinyl, cộng bromine như alkene. Benzene, toluene và hexane không làm mất màu nước bromine.`,
    },
    {
      kind: "choice",
      q: r`Cho toluene tác dụng với $\mathrm{HNO_3}$ đặc (tỉ lệ mol 1 : 1, xúc tác $\mathrm{H_2SO_4}$ đặc). Sản phẩm hữu cơ chủ yếu là`,
      options: [
        "nitrobenzene",
        "3-nitrotoluene",
        "benzoic acid",
        "hỗn hợp 2-nitrotoluene và 4-nitrotoluene",
      ],
      answer: 3,
      explain: r`Nhóm $\mathrm{-CH_3}$ định hướng nhóm thế mới vào vị trí ortho (2) và para (4), nên thu được chủ yếu 2-nitrotoluene và 4-nitrotoluene.`,
    },
    {
      kind: "choice",
      q: r`Có bao nhiêu arene có công thức phân tử $\mathrm{C_9H_{12}}$?`,
      options: ["8", "6", "7", "9"],
      answer: 0,
      steps: [
        r`Vòng benzene có 6 carbon, nhóm thế có tổng 3 carbon.`,
        r`Một nhóm thế 3 carbon: propylbenzene, isopropylbenzene (2 chất).`,
        r`Một nhóm ethyl và một nhóm methyl ở vị trí ortho, meta, para (3 chất).`,
        r`Ba nhóm methyl ở vị trí 1,2,3; 1,2,4; 1,3,5 (3 chất).`,
        r`Tổng cộng: $2 + 3 + 3 = 8$ arene.`,
      ],
    },
    {
      kind: "tf",
      q: r`So sánh tính chất của benzene và toluene.`,
      statements: [
        {
          text: r`Toluene là đồng đẳng của benzene.`,
          answer: true,
          explain: r`Toluene $\mathrm{C_7H_8}$ hơn benzene $\mathrm{C_6H_6}$ một nhóm $\mathrm{CH_2}$ và có cùng kiểu vòng benzene.`,
        },
        {
          text: r`Toluene tham gia phản ứng nitro hóa dễ hơn benzene.`,
          answer: true,
          explain: r`Nhóm alkyl gắn vào vòng làm vòng phản ứng thế dễ hơn.`,
        },
        {
          text: r`Benzene làm mất màu dung dịch $\mathrm{KMnO_4}$ ở nhiệt độ thường.`,
          answer: false,
          explain: r`Vòng benzene rất bền, không bị $\mathrm{KMnO_4}$ oxi hóa kể cả khi đun nóng.`,
        },
        {
          text: r`Đun toluene với dung dịch $\mathrm{KMnO_4}$, rồi acid hóa sản phẩm, thu được phenol.`,
          answer: false,
          explain: r`Nhóm $\mathrm{-CH_3}$ bị oxi hóa thành nhóm $\mathrm{-COOK}$; acid hóa thu được benzoic acid $\mathrm{C_6H_5COOH}$, không phải phenol.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho 9,2 g toluene tác dụng với lượng dư $\mathrm{HNO_3}$ đặc (xúc tác $\mathrm{H_2SO_4}$ đặc) tạo TNT (2,4,6-trinitrotoluene), hiệu suất 80%. Tính khối lượng TNT thu được (gam). Làm tròn kết quả đến hàng phần mười. Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16.`,
      answer: "18,2",
      steps: [
        r`Số mol toluene: $9{,}2 : 92 = 0{,}1$ mol.`,
        r`Mỗi mol toluene tạo 1 mol TNT $\mathrm{C_7H_5N_3O_6}$. Với hiệu suất 80%: $0{,}1 \cdot 0{,}8 = 0{,}08$ mol.`,
        r`$M_\mathrm{TNT} = 7 \cdot 12 + 5 + 3 \cdot 14 + 6 \cdot 16 = 227$.`,
        r`Khối lượng TNT: $0{,}08 \cdot 227 = 18{,}16$ g, làm tròn: 18,2.`,
      ],
    },
    {
      kind: "short",
      q: r`Hydrogen hóa 7,8 g benzene (xúc tác Ni, đun nóng) với hiệu suất 75%. Tính khối lượng cyclohexane thu được (gam). Làm tròn kết quả đến hàng phần mười. Cho nguyên tử khối: H = 1; C = 12.`,
      answer: "6,3",
      steps: [
        r`Số mol benzene: $7{,}8 : 78 = 0{,}1$ mol.`,
        r`$\mathrm{C_6H_6 + 3H_2 \to C_6H_{12}}$, tỉ lệ 1 : 1. Với hiệu suất 75%: $0{,}1 \cdot 0{,}75 = 0{,}075$ mol cyclohexane.`,
        r`$M_\mathrm{C_6H_{12}} = 84$. Khối lượng: $0{,}075 \cdot 84 = 6{,}3$ g.`,
      ],
    },
  ],
};
