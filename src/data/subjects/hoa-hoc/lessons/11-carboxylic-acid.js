// Hóa học 11, chương 6: Carboxylic acid (danh pháp, liên kết hydrogen và nhiệt độ sôi, tính acid, phản ứng ester hóa, điều chế acetic acid, ứng dụng).
const r = String.raw;

export default {
  title: "Carboxylic acid",
  goals: [
    r`Gọi tên được một số carboxylic acid đơn giản.`,
    r`Giải thích được vì sao carboxylic acid sôi cao hơn alcohol, aldehyde có phân tử khối gần bằng.`,
    r`Viết được phương trình phản ứng thể hiện tính acid và phản ứng ester hóa.`,
    r`Nêu được các cách điều chế acetic acid và ứng dụng của nó.`,
  ],
  blocks: [
    { type: "heading", text: "Khái niệm và danh pháp" },
    {
      type: "key",
      title: "Carboxylic acid",
      text: r`Carboxylic acid là hợp chất hữu cơ có nhóm carboxyl $\mathrm{-COOH}$ liên kết với gốc hydrocarbon hoặc H. Acid no, đơn chức, mạch hở có công thức chung $\mathrm{C}_n\mathrm{H}_{2n+1}\mathrm{COOH}$ ($n \ge 0$), hay $\mathrm{C}_m\mathrm{H}_{2m}\mathrm{O_2}$.`,
    },
    {
      type: "key",
      title: "Tên thay thế",
      text: r`Tên hydrocarbon mạch chính (tính cả carbon của nhóm $\mathrm{-COOH}$, đánh số 1) bỏ "e" + "oic acid".`,
    },
    {
      type: "table",
      table: {
        head: ["Công thức", "Tên thay thế", "Tên thường"],
        rows: [
          [r`$\mathrm{HCOOH}$`, "methanoic acid", "formic acid"],
          [r`$\mathrm{CH_3COOH}$`, "ethanoic acid", "acetic acid"],
          [r`$\mathrm{CH_3CH_2COOH}$`, "propanoic acid", "propionic acid"],
          [r`$\mathrm{CH_3CH_2CH_2COOH}$`, "butanoic acid", "butyric acid"],
          [r`$\mathrm{C_6H_5COOH}$`, "benzoic acid", "benzoic acid"],
        ],
      },
    },
    { type: "heading", text: "Liên kết hydrogen và nhiệt độ sôi" },
    {
      type: "text",
      text: r`Nhóm $\mathrm{-COOH}$ có cả nhóm $\mathrm{O{-}H}$ phân cực mạnh và nguyên tử O của nhóm $\mathrm{C{=}O}$. Hai phân tử acid tạo được hai liên kết hydrogen với nhau, bền hơn liên kết hydrogen giữa các phân tử alcohol. Vì vậy carboxylic acid sôi cao nhất trong các chất có phân tử khối gần bằng. Các acid nhỏ (từ $\mathrm{C_1}$ đến $\mathrm{C_4}$) tan vô hạn trong nước.`,
    },
    {
      type: "table",
      table: {
        head: ["Chất (cùng 2 carbon)", "Loại chất", "Nhiệt độ sôi"],
        rows: [
          [r`$\mathrm{CH_3CH_3}$`, "alkane", "−89 °C"],
          [r`$\mathrm{CH_3CHO}$`, "aldehyde", "20 °C"],
          [r`$\mathrm{CH_3CH_2OH}$`, "alcohol", "78 °C"],
          [r`$\mathrm{CH_3COOH}$`, "carboxylic acid", "118 °C"],
        ],
      },
    },
    { type: "heading", text: "Tính acid" },
    {
      type: "text",
      text: r`Carboxylic acid là acid yếu, phân li một phần trong nước: $\mathrm{CH_3COOH \rightleftharpoons CH_3COO^- + H^+}$. Chúng làm quỳ tím hóa đỏ và có đủ tính chất của một acid:`,
    },
    {
      type: "list",
      items: [
        r`Với kim loại đứng trước hydrogen: $\mathrm{2CH_3COOH + Mg \to (CH_3COO)_2Mg + H_2\uparrow}$.`,
        r`Với base, oxide base: $\mathrm{CH_3COOH + NaOH \to CH_3COONa + H_2O}$; $\mathrm{2CH_3COOH + CuO \to (CH_3COO)_2Cu + H_2O}$.`,
        r`Với muối carbonate, hydrogencarbonate (sủi bọt khí $\mathrm{CO_2}$): $\mathrm{2CH_3COOH + CaCO_3 \to (CH_3COO)_2Ca + CO_2\uparrow + H_2O}$; $\mathrm{CH_3COOH + NaHCO_3 \to CH_3COONa + CO_2\uparrow + H_2O}$.`,
      ],
    },
    {
      type: "key",
      title: "So sánh tính acid",
      text: r`Carboxylic acid mạnh hơn carbonic acid nên đẩy được $\mathrm{CO_2}$ ra khỏi muối carbonate. Phenol yếu hơn carbonic acid nên không làm được điều này. Thứ tự tính acid: ethanol < phenol < carbonic acid < acetic acid.`,
    },
    {
      type: "example",
      q: r`Trung hòa 7,4 g một carboxylic acid no, đơn chức, mạch hở X cần vừa đủ 100 mL dung dịch $\mathrm{NaOH}$ 1 M. Xác định X. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      steps: [
        r`$n_\mathrm{NaOH} = 0{,}1 \cdot 1 = 0{,}1$ mol.`,
        r`Acid đơn chức phản ứng theo tỉ lệ 1 : 1: $n_\mathrm{X} = 0{,}1$ mol.`,
        r`$M_\mathrm{X} = 7{,}4 : 0{,}1 = 74$.`,
        r`X có dạng $\mathrm{C}_n\mathrm{H}_{2n+1}\mathrm{COOH}$: $14n + 46 = 74$, $n = 2$. X là $\mathrm{CH_3CH_2COOH}$ (propanoic acid).`,
      ],
    },
    { type: "heading", text: "Phản ứng ester hóa" },
    {
      type: "text",
      text: r`Đun carboxylic acid với alcohol, có $\mathrm{H_2SO_4}$ đặc làm xúc tác, tạo ester và nước. Phản ứng thuận nghịch nên hiệu suất luôn nhỏ hơn 100%: $\mathrm{CH_3COOH + C_2H_5OH \rightleftharpoons CH_3COOC_2H_5 + H_2O}$.`,
    },
    { type: "heading", text: "Điều chế và ứng dụng của acetic acid" },
    {
      type: "list",
      items: [
        r`Lên men giấm: dung dịch ethanol loãng được vi khuẩn giấm chuyển thành acetic acid: $\mathrm{C_2H_5OH + O_2 \xrightarrow{enzyme} CH_3COOH + H_2O}$.`,
        r`Trong công nghiệp, phần lớn acetic acid được sản xuất từ methanol và carbon monoxide: $\mathrm{CH_3OH + CO \xrightarrow{t^\circ,\ xt} CH_3COOH}$.`,
        r`Oxi hóa butane: $\mathrm{2C_4H_{10} + 5O_2 \xrightarrow{t^\circ,\ xt} 4CH_3COOH + 2H_2O}$.`,
        r`Ứng dụng: giấm ăn (dung dịch acetic acid khoảng 2 – 5%), sản xuất tơ, chất dẻo, dược phẩm, ester làm dung môi và hương liệu.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tên theo danh pháp thay thế của $\mathrm{CH_3CH(CH_3)COOH}$ là`,
      options: ["butanoic acid", "2-methylpropanoic acid", "3-methylpropanoic acid", "2-methylbutanoic acid"],
      answer: 1,
      explain: r`Mạch chính gồm 3 carbon, tính cả carbon của nhóm $\mathrm{-COOH}$ (đánh số 1). Nhánh methyl ở carbon 2. Tên: 2-methylpropanoic acid.`,
    },
    {
      kind: "choice",
      q: r`Acetic acid không tác dụng với chất nào sau đây?`,
      options: ["Mg", r`$\mathrm{NaOH}$`, r`$\mathrm{CaCO_3}$`, "Cu"],
      answer: 3,
      explain: r`Đồng (Cu) đứng sau hydrogen trong dãy hoạt động hóa học nên không tác dụng với acid yếu như acetic acid. Mg tạo khí $\mathrm{H_2}$, $\mathrm{NaOH}$ bị trung hòa, $\mathrm{CaCO_3}$ tạo khí $\mathrm{CO_2}$.`,
    },
    {
      kind: "choice",
      q: r`Dãy nào xếp các chất theo chiều nhiệt độ sôi tăng dần?`,
      options: [
        r`$\mathrm{C_2H_5OH}$, $\mathrm{CH_3CHO}$, $\mathrm{CH_3COOH}$`,
        r`$\mathrm{CH_3COOH}$, $\mathrm{C_2H_5OH}$, $\mathrm{CH_3CHO}$`,
        r`$\mathrm{CH_3CHO}$, $\mathrm{C_2H_5OH}$, $\mathrm{CH_3COOH}$`,
        r`$\mathrm{CH_3CHO}$, $\mathrm{CH_3COOH}$, $\mathrm{C_2H_5OH}$`,
      ],
      answer: 2,
      explain: r`Acetaldehyde không tạo liên kết hydrogen giữa các phân tử nên sôi thấp nhất. Acetic acid tạo liên kết hydrogen bền hơn ethanol nên sôi cao nhất. Thực tế: khoảng 20 °C, 78 °C và 118 °C.`,
    },
    {
      kind: "tf",
      q: r`Giấm ăn là dung dịch acetic acid có nồng độ khoảng 2 – 5%.`,
      statements: [
        {
          text: r`Giấm ăn làm quỳ tím chuyển sang màu đỏ.`,
          answer: true,
          explain: r`Acetic acid phân li một phần tạo ion $\mathrm{H^+}$, đủ để làm quỳ tím hóa đỏ.`,
        },
        {
          text: r`Nhỏ giấm ăn lên đá vôi thấy có bọt khí thoát ra.`,
          answer: true,
          explain: r`Đá vôi chứa $\mathrm{CaCO_3}$: $\mathrm{2CH_3COOH + CaCO_3 \to (CH_3COO)_2Ca + CO_2 + H_2O}$. Khí $\mathrm{CO_2}$ tạo bọt.`,
        },
        {
          text: r`Acetic acid là acid mạnh, phân li hoàn toàn trong nước.`,
          answer: false,
          explain: r`Acetic acid là acid yếu, chỉ phân li một phần: $\mathrm{CH_3COOH \rightleftharpoons CH_3COO^- + H^+}$.`,
        },
        {
          text: r`Giấm ăn truyền thống được làm bằng cách cho dung dịch ethanol loãng lên men nhờ vi khuẩn giấm.`,
          answer: true,
          explain: r`Đây là phương pháp lên men giấm: $\mathrm{C_2H_5OH + O_2 \to CH_3COOH + H_2O}$, xúc tác là enzyme của vi khuẩn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho 12 g acetic acid tác dụng với lượng dư dung dịch $\mathrm{NaHCO_3}$. Tính thể tích khí $\mathrm{CO_2}$ thu được (lít, ở điều kiện chuẩn, 24,79 L/mol). Làm tròn kết quả đến hàng phần trăm. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "4,96",
      steps: [
        r`Số mol acetic acid: $12 : 60 = 0{,}2$ mol.`,
        r`$\mathrm{CH_3COOH + NaHCO_3 \to CH_3COONa + CO_2 + H_2O}$: $n_\mathrm{CO_2} = 0{,}2$ mol.`,
        r`$V = 0{,}2 \cdot 24{,}79 = 4{,}958$ L, làm tròn: 4,96.`,
      ],
    },
    {
      kind: "short",
      q: r`Đun 9 g acetic acid với lượng dư ethanol (xúc tác $\mathrm{H_2SO_4}$ đặc), hiệu suất phản ứng ester hóa là 60%. Tính khối lượng ethyl acetate thu được (gam). Làm tròn kết quả đến hàng phần trăm. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "7,92",
      steps: [
        r`Số mol acetic acid: $9 : 60 = 0{,}15$ mol. Ethanol dư nên tính theo acid.`,
        r`Với hiệu suất 60%, số mol ester: $0{,}15 \cdot 0{,}6 = 0{,}09$ mol.`,
        r`$M_\mathrm{CH_3COOC_2H_5} = 88$. Khối lượng: $0{,}09 \cdot 88 = 7{,}92$ g.`,
      ],
    },
  ],
};
