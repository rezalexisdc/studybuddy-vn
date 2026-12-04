// Hóa học 11, chương 5: Alcohol (phân loại, danh pháp, liên kết hydrogen, phản ứng với Na, tách nước, oxi hóa bằng CuO, polyalcohol với Cu(OH)₂, điều chế ethanol).
const r = String.raw;

export default {
  title: "Alcohol",
  goals: [
    r`Phân loại alcohol theo bậc và theo số nhóm $\mathrm{-OH}$; gọi tên alcohol đơn giản.`,
    r`Giải thích được vì sao alcohol sôi cao và tan tốt trong nước nhờ liên kết hydrogen.`,
    r`Viết được phương trình phản ứng của alcohol với sodium, phản ứng tách nước, phản ứng oxi hóa bằng $\mathrm{CuO}$ và phản ứng của polyalcohol với $\mathrm{Cu(OH)_2}$.`,
  ],
  blocks: [
    { type: "heading", text: "Khái niệm và phân loại" },
    {
      type: "key",
      title: "Alcohol",
      text: r`Alcohol là hợp chất hữu cơ có nhóm hydroxy $\mathrm{-OH}$ liên kết trực tiếp với nguyên tử carbon no. Alcohol no, đơn chức, mạch hở có công thức chung $\mathrm{C}_n\mathrm{H}_{2n+1}\mathrm{OH}$ ($n \ge 1$).`,
    },
    {
      type: "list",
      items: [
        r`Theo bậc: bậc của alcohol là bậc của carbon mang nhóm $\mathrm{-OH}$. Ví dụ $\mathrm{CH_3CH_2OH}$ bậc I, $\mathrm{CH_3CH(OH)CH_3}$ bậc II, $\mathrm{(CH_3)_3COH}$ bậc III.`,
        r`Theo số nhóm $\mathrm{-OH}$: alcohol đơn chức (một nhóm) và polyalcohol (nhiều nhóm), ví dụ ethylene glycol $\mathrm{HOCH_2CH_2OH}$, glycerol $\mathrm{HOCH_2CH(OH)CH_2OH}$.`,
      ],
    },
    {
      type: "key",
      title: "Tên thay thế",
      text: r`Tên = tên hydrocarbon mạch chính bỏ chữ "e" cuối + số chỉ vị trí nhóm $\mathrm{-OH}$ + "ol". Mạch chính là mạch dài nhất chứa carbon mang $\mathrm{-OH}$, đánh số từ đầu gần nhóm $\mathrm{-OH}$. Ví dụ: propan-1-ol, propan-2-ol, 2-methylpropan-2-ol, ethane-1,2-diol, propane-1,2,3-triol (glycerol).`,
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "text",
      text: r`Nhóm $\mathrm{-OH}$ giúp các phân tử alcohol tạo liên kết hydrogen với nhau và với nước. Vì vậy alcohol sôi cao hơn nhiều so với hydrocarbon hoặc ether có phân tử khối gần bằng. Ví dụ ethanol (M = 46) sôi ở 78 °C, còn dimethyl ether (M = 46) sôi ở khoảng −24 °C. Methanol, ethanol, propanol tan vô hạn trong nước; gốc hydrocarbon càng lớn, độ tan càng giảm.`,
    },
    { type: "heading", text: "Tính chất hóa học" },
    {
      type: "list",
      items: [
        r`Tác dụng với sodium, giải phóng khí hydrogen: $\mathrm{2C_2H_5OH + 2Na \to 2C_2H_5ONa + H_2\uparrow}$. Luôn có $n_\mathrm{H_2} = \frac{1}{2}n_\mathrm{OH}$.`,
        r`Tách nước tạo alkene ($\mathrm{H_2SO_4}$ đặc, khoảng 170 °C): $\mathrm{C_2H_5OH \to CH_2{=}CH_2 + H_2O}$. Alkene chính theo quy tắc Zaitsev.`,
        r`Tách nước giữa hai phân tử tạo ether ($\mathrm{H_2SO_4}$ đặc, khoảng 140 °C): $\mathrm{2C_2H_5OH \to C_2H_5OC_2H_5 + H_2O}$.`,
        r`Thế nhóm $\mathrm{-OH}$ bằng halogen khi đun với HX: $\mathrm{C_2H_5OH + HBr \to C_2H_5Br + H_2O}$.`,
        r`Cháy với ngọn lửa xanh, tỏa nhiều nhiệt: $\mathrm{C_2H_5OH + 3O_2 \to 2CO_2 + 3H_2O}$.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Bậc alcohol", r`Đun với $\mathrm{CuO}$`, "Ví dụ"],
        rows: [
          ["Bậc I", "tạo aldehyde", r`$\mathrm{CH_3CH_2OH + CuO \to CH_3CHO + Cu + H_2O}$`],
          ["Bậc II", "tạo ketone", r`$\mathrm{CH_3CH(OH)CH_3 + CuO \to CH_3COCH_3 + Cu + H_2O}$`],
          ["Bậc III", "không phản ứng", r`$\mathrm{(CH_3)_3COH}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Khi phản ứng xảy ra, chất rắn màu đen ($\mathrm{CuO}$) chuyển thành màu đỏ (Cu). Khối lượng chất rắn giảm đúng bằng khối lượng nguyên tử O đã chuyển vào sản phẩm.`,
    },
    {
      type: "key",
      title: "Nhận biết polyalcohol",
      text: r`Polyalcohol có ít nhất hai nhóm $\mathrm{-OH}$ ở hai carbon cạnh nhau (như ethylene glycol, glycerol) hòa tan $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường, tạo dung dịch màu xanh lam đậm. Alcohol đơn chức không có phản ứng này.`,
    },
    {
      type: "example",
      q: r`Cho 6 g một alcohol no, đơn chức, mạch hở X tác dụng với sodium dư, thu được 1,2395 L khí $\mathrm{H_2}$ (điều kiện chuẩn, 24,79 L/mol). Tìm công thức phân tử của X. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      steps: [
        r`Số mol $\mathrm{H_2}$: $1{,}2395 : 24{,}79 = 0{,}05$ mol.`,
        r`$\mathrm{2ROH + 2Na \to 2RONa + H_2}$, nên $n_\mathrm{X} = 2 \cdot 0{,}05 = 0{,}1$ mol.`,
        r`$M_\mathrm{X} = 6 : 0{,}1 = 60$.`,
        r`X có dạng $\mathrm{C}_n\mathrm{H}_{2n+1}\mathrm{OH}$: $14n + 18 = 60$, nên $n = 3$. X là $\mathrm{C_3H_7OH}$ ($\mathrm{C_3H_8O}$).`,
      ],
    },
    { type: "heading", text: "Điều chế và ứng dụng của ethanol" },
    {
      type: "list",
      items: [
        r`Hydrate hóa ethylene (xúc tác acid): $\mathrm{CH_2{=}CH_2 + H_2O \to CH_3CH_2OH}$.`,
        r`Lên men tinh bột, đường: $\mathrm{C_6H_{12}O_6 \xrightarrow{enzyme} 2C_2H_5OH + 2CO_2}$.`,
        r`Ethanol dùng làm dung môi, nhiên liệu (xăng E5, E10), sát khuẩn, sản xuất đồ uống. Độ cồn là số mL ethanol nguyên chất có trong 100 mL dung dịch.`,
        r`Rượu bia gây hại cho gan, thần kinh; methanol rất độc, uống phải có thể gây mù hoặc tử vong.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tên theo danh pháp thay thế của $\mathrm{(CH_3)_2CHCH_2OH}$ là`,
      options: ["butan-1-ol", "2-methylpropan-2-ol", "2-methylpropan-1-ol", "2-methylbutan-1-ol"],
      answer: 2,
      explain: r`Mạch chính dài nhất chứa carbon mang $\mathrm{-OH}$ có 3 carbon (propane). Đánh số từ carbon mang $\mathrm{-OH}$: nhóm $\mathrm{-OH}$ ở carbon 1, nhánh methyl ở carbon 2. Tên: 2-methylpropan-1-ol.`,
    },
    {
      kind: "choice",
      q: r`Chất nào sau đây hòa tan $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường tạo dung dịch màu xanh lam?`,
      options: ["ethanol", "glycerol", "propan-1-ol", "dimethyl ether"],
      answer: 1,
      explain: r`Glycerol có ba nhóm $\mathrm{-OH}$ ở ba carbon liền nhau nên hòa tan được $\mathrm{Cu(OH)_2}$. Ethanol, propan-1-ol chỉ có một nhóm $\mathrm{-OH}$; dimethyl ether không có nhóm $\mathrm{-OH}$.`,
    },
    {
      kind: "choice",
      q: r`Đun nóng propan-2-ol với $\mathrm{CuO}$. Sản phẩm hữu cơ thu được là`,
      options: ["propanal", "propene", "propanoic acid", "acetone"],
      answer: 3,
      explain: r`Propan-2-ol là alcohol bậc II, bị $\mathrm{CuO}$ oxi hóa thành ketone: $\mathrm{CH_3CH(OH)CH_3 + CuO \to CH_3COCH_3 + Cu + H_2O}$. $\mathrm{CH_3COCH_3}$ là acetone (propanone).`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về ethanol và các alcohol khác. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      statements: [
        {
          text: r`Ethanol sôi cao hơn dimethyl ether chủ yếu vì các phân tử ethanol tạo được liên kết hydrogen với nhau.`,
          answer: true,
          explain: r`Hai chất cùng phân tử khối 46. Ethanol có nhóm $\mathrm{-OH}$ nên tạo liên kết hydrogen; dimethyl ether không có H gắn với O nên không tạo được.`,
        },
        {
          text: r`Đun ethanol với $\mathrm{H_2SO_4}$ đặc ở khoảng 170 °C, sản phẩm hữu cơ chủ yếu là diethyl ether.`,
          answer: false,
          explain: r`Ở khoảng 170 °C, ethanol tách nước tạo ethylene. Diethyl ether tạo thành chủ yếu ở khoảng 140 °C.`,
        },
        {
          text: r`2-methylpropan-2-ol bị $\mathrm{CuO}$ oxi hóa thành ketone khi đun nóng.`,
          answer: false,
          explain: r`2-methylpropan-2-ol là alcohol bậc III, carbon mang $\mathrm{-OH}$ không còn nguyên tử H nên không bị $\mathrm{CuO}$ oxi hóa.`,
        },
        {
          text: r`Cho 4,6 g ethanol tác dụng với sodium dư, thu được 1,2395 L khí $\mathrm{H_2}$ (điều kiện chuẩn, 24,79 L/mol).`,
          answer: true,
          steps: [
            r`Số mol ethanol: $4{,}6 : 46 = 0{,}1$ mol.`,
            r`$n_\mathrm{H_2} = \frac{1}{2} \cdot 0{,}1 = 0{,}05$ mol.`,
            r`$V = 0{,}05 \cdot 24{,}79 = 1{,}2395$ L. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một chai rượu vang dung tích 500 mL có độ cồn 12°. Tính khối lượng ethanol nguyên chất có trong chai (gam). Biết khối lượng riêng của ethanol là 0,8 g/mL.`,
      answer: "48",
      steps: [
        r`Độ cồn 12° nghĩa là 100 mL rượu có 12 mL ethanol.`,
        r`Thể tích ethanol trong 500 mL: $500 \cdot \dfrac{12}{100} = 60$ mL.`,
        r`Khối lượng ethanol: $60 \cdot 0{,}8 = 48$ g.`,
      ],
    },
    {
      kind: "short",
      q: r`Có bao nhiêu alcohol có công thức phân tử $\mathrm{C_4H_{10}O}$ khi đun nóng với $\mathrm{CuO}$ tạo ra aldehyde?`,
      answer: "2",
      steps: [
        r`Các alcohol $\mathrm{C_4H_{10}O}$: butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol.`,
        r`Chỉ alcohol bậc I bị $\mathrm{CuO}$ oxi hóa thành aldehyde.`,
        r`Bậc I: butan-1-ol $\mathrm{CH_3CH_2CH_2CH_2OH}$ và 2-methylpropan-1-ol $\mathrm{(CH_3)_2CHCH_2OH}$.`,
        r`Vậy có 2 alcohol.`,
      ],
    },
  ],
};
