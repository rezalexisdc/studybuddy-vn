// Hóa học 11, chương 4: Hydrocarbon không no: alkene và alkyne (danh pháp, đồng phân hình học, phản ứng cộng, quy tắc Markovnikov, trùng hợp, oxi hóa, alk-1-yne với AgNO₃/NH₃).
const r = String.raw;

export default {
  title: "Hydrocarbon không no: alkene và alkyne",
  goals: [
    r`Viết được công thức chung, gọi tên alkene, alkyne đơn giản và nhận ra đồng phân hình học (cis – trans).`,
    r`Viết được phương trình phản ứng cộng $\mathrm{H_2}$, $\mathrm{Br_2}$, HX, $\mathrm{H_2O}$ và xác định sản phẩm chính theo quy tắc Markovnikov.`,
    r`Nêu được phản ứng trùng hợp, phản ứng với dung dịch $\mathrm{KMnO_4}$ và phản ứng của alk-1-yne với $\mathrm{AgNO_3}$ trong $\mathrm{NH_3}$.`,
  ],
  blocks: [
    { type: "heading", text: "Khái niệm và danh pháp" },
    {
      type: "list",
      items: [
        r`Alkene: hydrocarbon mạch hở có một liên kết đôi $\mathrm{C{=}C}$, công thức chung $\mathrm{C}_n\mathrm{H}_{2n}$ ($n \ge 2$). Ví dụ ethylene $\mathrm{CH_2{=}CH_2}$.`,
        r`Alkyne: hydrocarbon mạch hở có một liên kết ba $\mathrm{C{\equiv}C}$, công thức chung $\mathrm{C}_n\mathrm{H}_{2n-2}$ ($n \ge 2$). Ví dụ acetylene $\mathrm{CH{\equiv}CH}$.`,
      ],
    },
    {
      type: "key",
      title: "Gọi tên",
      text: r`Mạch chính là mạch dài nhất chứa liên kết bội, đánh số từ đầu gần liên kết bội. Tên = vị trí nhánh + tên nhánh + tên mạch chính bỏ "-ane" + số chỉ vị trí liên kết bội + "-ene" (hoặc "-yne").`,
    },
    {
      type: "table",
      table: {
        head: ["Công thức", "Tên thay thế", "Tên thường"],
        rows: [
          [r`$\mathrm{CH_2{=}CHCH_3}$`, "propene", "propylene"],
          [r`$\mathrm{CH_2{=}CHCH_2CH_3}$`, "but-1-ene", "–"],
          [r`$\mathrm{CH_3CH{=}CHCH_3}$`, "but-2-ene", "–"],
          [r`$\mathrm{CH_2{=}C(CH_3)CH_3}$`, "2-methylpropene", "isobutylene"],
          [r`$\mathrm{CH{\equiv}CCH_3}$`, "propyne", "methylacetylene"],
          [r`$\mathrm{CH{\equiv}CCH_2CH_3}$`, "but-1-yne", "–"],
        ],
      },
    },
    { type: "heading", text: "Đồng phân hình học" },
    {
      type: "text",
      text: r`Liên kết đôi không quay tự do được. Nếu mỗi carbon của liên kết đôi gắn với hai nhóm khác nhau thì có hai cách sắp xếp trong không gian. Dạng cis: hai nhóm lớn cùng phía; dạng trans: hai nhóm lớn khác phía. Ví dụ but-2-ene có cis-but-2-ene và trans-but-2-ene. But-1-ene không có đồng phân hình học vì $\mathrm{C^1}$ gắn hai nguyên tử H giống nhau.`,
    },
    {
      type: "key",
      title: "Điều kiện có đồng phân cis – trans",
      text: r`Alkene $\mathrm{abC{=}Cde}$ có đồng phân hình học khi $a \ne b$ và $d \ne e$.`,
    },
    { type: "heading", text: "Phản ứng cộng" },
    {
      type: "list",
      items: [
        r`Cộng hydrogen (xúc tác Ni, đun nóng): $\mathrm{CH_2{=}CH_2 + H_2 \xrightarrow{Ni,\ t^\circ} CH_3CH_3}$. Alkyne cộng 2 phân tử $\mathrm{H_2}$ thành alkane; dùng xúc tác $\mathrm{Pd/PbCO_3}$ thì dừng ở alkene.`,
        r`Cộng bromine: alkene, alkyne làm mất màu nước bromine. Đây là cách nhận biết liên kết bội: $\mathrm{CH_2{=}CH_2 + Br_2 \to BrCH_2CH_2Br}$.`,
        r`Cộng HX ($\mathrm{HCl}$, $\mathrm{HBr}$) và cộng nước (xúc tác acid, đun nóng): $\mathrm{CH_2{=}CH_2 + H_2O \xrightarrow{H^+,\ t^\circ} CH_3CH_2OH}$.`,
      ],
    },
    {
      type: "key",
      title: "Quy tắc Markovnikov",
      text: r`Khi cộng HX hoặc $\mathrm{H_2O}$ vào alkene không đối xứng, nguyên tử H ưu tiên gắn vào carbon của liên kết đôi có nhiều H hơn; nhóm X (hoặc OH) gắn vào carbon còn lại. Sản phẩm này là sản phẩm chính.`,
    },
    {
      type: "example",
      q: r`Viết sản phẩm chính và sản phẩm phụ khi cho propene $\mathrm{CH_2{=}CHCH_3}$ tác dụng với HBr.`,
      steps: [
        r`Hai carbon của liên kết đôi: $\mathrm{C^1}$ ($\mathrm{CH_2}$, có 2 H) và $\mathrm{C^2}$ ($\mathrm{CH}$, có 1 H).`,
        r`Theo Markovnikov, H gắn vào $\mathrm{C^1}$ (nhiều H hơn), Br gắn vào $\mathrm{C^2}$.`,
        r`Sản phẩm chính: 2-bromopropane $\mathrm{CH_3CHBrCH_3}$.`,
        r`Sản phẩm phụ: 1-bromopropane $\mathrm{BrCH_2CH_2CH_3}$.`,
      ],
    },
    { type: "heading", text: "Trùng hợp và oxi hóa" },
    {
      type: "list",
      items: [
        r`Trùng hợp: nhiều phân tử alkene nhỏ nối với nhau thành polymer. Ethylene tạo polyethylene (PE): $n\mathrm{CH_2{=}CH_2} \xrightarrow{t^\circ,\ p,\ xt} \mathrm{({-}CH_2{-}CH_2{-})}_n$. Propylene tạo polypropylene (PP).`,
        r`Alkene làm mất màu dung dịch $\mathrm{KMnO_4}$, tạo kết tủa nâu đen $\mathrm{MnO_2}$: $\mathrm{3CH_2{=}CH_2 + 2KMnO_4 + 4H_2O \to 3HOCH_2CH_2OH + 2MnO_2 + 2KOH}$.`,
        r`Đốt cháy alkene cho $n_\mathrm{CO_2} = n_\mathrm{H_2O}$.`,
      ],
    },
    { type: "heading", text: "Phản ứng riêng của alk-1-yne" },
    {
      type: "text",
      text: r`Nguyên tử H gắn với carbon mang liên kết ba (ở đầu mạch) có thể bị thay bằng nguyên tử bạc. Cho acetylene hoặc alk-1-yne vào dung dịch $\mathrm{AgNO_3}$ trong $\mathrm{NH_3}$, xuất hiện kết tủa màu vàng: $\mathrm{CH{\equiv}CH + 2AgNO_3 + 2NH_3 \to AgC{\equiv}CAg\downarrow + 2NH_4NO_3}$. Alkene và alkyne có liên kết ba ở giữa mạch (như but-2-yne) không có phản ứng này.`,
    },
    {
      type: "example",
      q: r`Dẫn 0,2 mol hỗn hợp propene và propyne qua lượng dư dung dịch $\mathrm{AgNO_3}$ trong $\mathrm{NH_3}$, thu được 7,35 g kết tủa. Tính phần trăm thể tích propyne trong hỗn hợp. Cho nguyên tử khối: H = 1; C = 12; Ag = 108.`,
      steps: [
        r`Chỉ propyne phản ứng: $\mathrm{CH_3C{\equiv}CH + AgNO_3 + NH_3 \to CH_3C{\equiv}CAg\downarrow + NH_4NO_3}$.`,
        r`Kết tủa $\mathrm{CH_3C{\equiv}CAg}$ có $M = 3 \cdot 12 + 3 + 108 = 147$. Số mol: $7{,}35 : 147 = 0{,}05$ mol.`,
        r`Số mol propyne bằng số mol kết tủa: 0,05 mol.`,
        r`Phần trăm thể tích bằng phần trăm số mol: $\dfrac{0{,}05}{0{,}2} \cdot 100\% = 25\%$.`,
      ],
    },
    {
      type: "text",
      text: r`Điều chế: ethylene, propylene lấy từ cracking dầu mỏ. Acetylene điều chế từ calcium carbide: $\mathrm{CaC_2 + 2H_2O \to C_2H_2\uparrow + Ca(OH)_2}$, hoặc từ methane ở nhiệt độ rất cao.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tên theo danh pháp thay thế của $\mathrm{CH_3CH{=}C(CH_3)CH_3}$ là`,
      options: ["3-methylbut-2-ene", "2-methylbut-3-ene", "2-methylbut-2-ene", "pent-2-ene"],
      answer: 2,
      explain: r`Mạch chính có 4 carbon chứa liên kết đôi. Đánh số từ đầu gần liên kết đôi: cả hai đầu đều cho liên kết đôi ở vị trí 2, nên chọn đầu cho nhánh số nhỏ hơn. Nhánh methyl ở carbon 2: 2-methylbut-2-ene.`,
    },
    {
      kind: "choice",
      q: r`Chất nào sau đây có đồng phân hình học?`,
      options: ["but-2-ene", "but-1-ene", "propene", "2-methylpropene"],
      answer: 0,
      explain: r`Trong but-2-ene $\mathrm{CH_3CH{=}CHCH_3}$, mỗi carbon của liên kết đôi gắn với H và $\mathrm{CH_3}$ (hai nhóm khác nhau). Ba chất còn lại đều có một carbon của liên kết đôi gắn hai nhóm giống nhau.`,
    },
    {
      kind: "choice",
      q: r`Chất nào sau đây tác dụng với dung dịch $\mathrm{AgNO_3}$ trong $\mathrm{NH_3}$ tạo kết tủa vàng?`,
      options: ["ethylene", "but-2-yne", "propene", "propyne"],
      answer: 3,
      explain: r`Chỉ alkyne có liên kết ba ở đầu mạch (còn H gắn vào carbon mang liên kết ba) mới tạo kết tủa. Propyne $\mathrm{CH_3C{\equiv}CH}$ thỏa mãn; but-2-yne có liên kết ba ở giữa mạch nên không phản ứng.`,
    },
    {
      kind: "tf",
      q: r`Xét các tính chất của propene $\mathrm{CH_2{=}CHCH_3}$. Cho nguyên tử khối: H = 1; C = 12; Br = 80.`,
      statements: [
        {
          text: r`Propene tác dụng với HBr cho sản phẩm chính là 1-bromopropane.`,
          answer: false,
          explain: r`Theo quy tắc Markovnikov, H gắn vào $\mathrm{CH_2}$, Br gắn vào carbon giữa. Sản phẩm chính là 2-bromopropane.`,
        },
        {
          text: r`Propene làm mất màu nước bromine.`,
          answer: true,
          explain: r`Liên kết đôi $\mathrm{C{=}C}$ cộng $\mathrm{Br_2}$ tạo 1,2-dibromopropane, nên màu nâu đỏ của bromine biến mất.`,
        },
        {
          text: r`Trùng hợp propene thu được polypropylene (PP).`,
          answer: true,
          explain: r`Các phân tử propene nối với nhau qua liên kết đôi tạo polymer $\mathrm{({-}CH_2{-}CH(CH_3){-})}_n$, đó là polypropylene.`,
        },
        {
          text: r`4,2 g propene làm mất màu tối đa 32 g $\mathrm{Br_2}$ trong dung dịch.`,
          answer: false,
          steps: [
            r`Số mol propene: $4{,}2 : 42 = 0{,}1$ mol.`,
            r`Propene có một liên kết đôi, cộng 1 phân tử $\mathrm{Br_2}$: $n_\mathrm{Br_2} = 0{,}1$ mol.`,
            r`$m_\mathrm{Br_2} = 0{,}1 \cdot 160 = 16$ g, không phải 32 g. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Dẫn 7,437 L (điều kiện chuẩn, 24,79 L/mol) hỗn hợp X gồm ethylene và acetylene qua lượng dư dung dịch $\mathrm{AgNO_3}$ trong $\mathrm{NH_3}$, thu được 24 g kết tủa. Phần trăm thể tích ethylene trong X là bao nhiêu? Làm tròn kết quả đến hàng phần mười. Cho nguyên tử khối: C = 12; Ag = 108.`,
      answer: "66,7",
      steps: [
        r`Số mol X: $7{,}437 : 24{,}79 = 0{,}3$ mol.`,
        r`Kết tủa là $\mathrm{AgC{\equiv}CAg}$, $M = 2 \cdot 12 + 2 \cdot 108 = 240$. Số mol: $24 : 240 = 0{,}1$ mol.`,
        r`Số mol acetylene bằng số mol kết tủa: 0,1 mol. Số mol ethylene: $0{,}3 - 0{,}1 = 0{,}2$ mol.`,
        r`Phần trăm thể tích ethylene: $\dfrac{0{,}2}{0{,}3} \cdot 100\% \approx 66{,}67\%$, làm tròn: 66,7.`,
      ],
    },
    {
      kind: "short",
      q: r`Có bao nhiêu alkene có công thức phân tử $\mathrm{C_5H_{10}}$, tính cả đồng phân hình học?`,
      answer: "6",
      steps: [
        r`Mạch thẳng: pent-1-ene $\mathrm{CH_2{=}CHCH_2CH_2CH_3}$ và pent-2-ene $\mathrm{CH_3CH{=}CHCH_2CH_3}$.`,
        r`Mạch nhánh: 2-methylbut-1-ene, 3-methylbut-1-ene, 2-methylbut-2-ene.`,
        r`Có 5 đồng phân cấu tạo. Xét từng chất: chỉ pent-2-ene có mỗi carbon của liên kết đôi gắn hai nhóm khác nhau, nên có thêm dạng cis và trans.`,
        r`Tổng: $5 + 1 = 6$ alkene.`,
      ],
    },
  ],
};
