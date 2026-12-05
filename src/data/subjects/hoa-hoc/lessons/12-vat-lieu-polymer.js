// Hóa học 12, chương 4: Vật liệu polymer (chất dẻo, composite, tơ, cao su, keo dán).
const r = String.raw;

export default {
  title: "Vật liệu polymer: chất dẻo, tơ, cao su, keo dán, composite",
  goals: [
    r`Nêu được khái niệm, thành phần và ứng dụng của chất dẻo, vật liệu composite, tơ, cao su, keo dán.`,
    r`Phân loại được tơ và cao su; viết được monomer của các polymer dùng làm tơ, cao su.`,
    r`Giải thích được tác hại của rác thải nhựa và nêu được cách hạn chế.`,
    r`Giải được bài tính về vật liệu polymer trong bối cảnh thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Chất dẻo" },
    {
      type: "text",
      text: r`Tính dẻo là khả năng bị biến dạng khi chịu nhiệt hoặc áp lực và giữ nguyên hình dạng đó khi thôi tác dụng. Chất dẻo là vật liệu polymer có tính dẻo. Nhờ vậy người ta ép, đúc, thổi chất dẻo thành chai, hộp, ống, màng mỏng.`,
    },
    {
      type: "key",
      title: "Thành phần của chất dẻo",
      text: r`Thành phần chính là polymer. Ngoài ra còn có các chất phụ gia: chất hóa dẻo (làm mềm, dễ gia công), chất độn (tăng độ bền, giảm giá thành), chất tạo màu, chất ổn định. Vì vậy cùng là PVC nhưng ống nước thì cứng, còn áo mưa thì mềm: áo mưa có nhiều chất hóa dẻo hơn.`,
    },
    {
      type: "table",
      table: {
        head: ["Kí hiệu tái chế", "Chất dẻo", "Vật dụng thường gặp"],
        rows: [
          ["Số 1 (PET)", "Poly(ethylene terephthalate)", "Chai nước suối, chai nước ngọt"],
          ["Số 2 (HDPE)", "Polyethylene mật độ cao", "Can nhựa, chai sữa, chai dầu gội"],
          ["Số 3 (PVC)", "Poly(vinyl chloride)", "Ống nước, vỏ dây điện, áo mưa"],
          ["Số 4 (LDPE)", "Polyethylene mật độ thấp", "Túi nylon, màng bọc thực phẩm"],
          ["Số 5 (PP)", "Polypropylene", "Hộp đựng thực phẩm, ống hút, cốc nhựa"],
          ["Số 6 (PS)", "Polystyrene", "Hộp xốp, thìa dĩa dùng một lần"],
          ["Số 7", "Các loại nhựa khác", "Tùy sản phẩm"],
        ],
      },
    },
    {
      type: "text",
      text: r`Hai chất dẻo khác cũng hay gặp: poly(methyl methacrylate) trong suốt, khó vỡ nên dùng làm thủy tinh hữu cơ; poly(phenol formaldehyde) cách điện, chịu nhiệt nên dùng làm vỏ công tắc, ổ cắm điện.`,
    },
    { type: "heading", text: "Rác thải nhựa" },
    {
      type: "text",
      text: r`Mạch polymer của PE, PP, PVC, PS rất bền, vi sinh vật gần như không phân cắt được. Vì thế túi nylon, chai nhựa tồn tại hàng trăm năm trong đất và nước. Chúng vỡ dần thành hạt vi nhựa, đi vào chuỗi thức ăn. Đốt rác nhựa cũng không ổn: nhựa cháy sinh ra khói bụi và khí độc. Riêng PVC chứa chlorine nên khi cháy tạo khí hydrogen chloride $\mathrm{HCl}$ và các chất độc khác.`,
    },
    {
      type: "key",
      title: "Cách hạn chế: 3R và polymer phân hủy sinh học",
      text: r`Giảm thiểu (Reduce): dùng ít đồ nhựa dùng một lần. Tái sử dụng (Reuse): dùng lại chai, hộp, túi nhiều lần. Tái chế (Recycle): phân loại theo kí hiệu, nấu chảy nhựa nhiệt dẻo để làm sản phẩm mới. Ngoài ra, thay nhựa khó phân hủy bằng polymer phân hủy sinh học (ví dụ poly(lactic acid) làm từ tinh bột ngô, sắn), loại này bị vi sinh vật phân hủy trong thời gian ngắn hơn nhiều.`,
    },
    { type: "heading", text: "Vật liệu composite" },
    {
      type: "key",
      title: "Vật liệu nền và vật liệu cốt",
      text: r`Composite là vật liệu được tổ hợp từ hai hay nhiều vật liệu khác nhau, tạo ra vật liệu mới có tính chất vượt trội so với từng vật liệu ban đầu. Vật liệu cốt (dạng sợi như sợi thủy tinh, sợi carbon, hoặc dạng hạt, bột) chịu lực, tạo độ bền, độ cứng. Vật liệu nền (thường là polymer nhiệt dẻo hoặc nhiệt rắn) bao quanh, gắn kết các phần cốt thành một khối.`,
    },
    {
      type: "text",
      text: r`Có thể hình dung như bê tông cốt thép: thép chịu lực, bê tông giữ thép đúng chỗ. Composite cốt sợi thủy tinh nhẹ, bền, không gỉ nên dùng làm vỏ thuyền, bồn chứa nước. Composite cốt sợi carbon rất nhẹ và cứng, dùng làm khung xe đạp đua, vợt cầu lông, chi tiết máy bay.`,
    },
    { type: "heading", text: "Tơ" },
    {
      type: "text",
      text: r`Tơ là vật liệu polymer hình sợi dài, mảnh, có độ bền nhất định. Polymer làm tơ có mạch không phân nhánh, các mạch xếp song song nên kéo được thành sợi.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại tơ", "Ví dụ", "Bản chất"],
        rows: [
          ["Tơ tự nhiên", "Bông", "Cellulose"],
          ["Tơ tự nhiên", "Len, tơ tằm", "Protein"],
          ["Tơ bán tổng hợp", "Tơ visco, tơ cellulose acetate", "Chế biến hóa học từ cellulose"],
          ["Tơ tổng hợp", "Nylon-6,6, capron", "Polyamide, mạch có nhóm amide"],
          ["Tơ tổng hợp", "Nitron (olon)", r`Polyacrylonitrile, trùng hợp từ $\mathrm{CH_2=CH-CN}$`],
        ],
      },
    },
    {
      type: "key",
      title: "Cách dùng tơ cho bền",
      text: r`Len, tơ tằm (protein) và nylon-6,6, capron (polyamide) đều có nhóm $\mathrm{-CO-NH-}$ trong mạch. Nhóm này bị thủy phân trong môi trường acid, kiềm, nhất là khi nóng. Vì vậy không giặt các loại vải này bằng xà phòng có độ kiềm cao hay nước quá nóng. Tơ nitron không có nhóm này, bền và giữ nhiệt tốt, thường dùng dệt áo ấm.`,
    },
    { type: "heading", text: "Cao su" },
    {
      type: "text",
      text: r`Cao su là vật liệu polymer có tính đàn hồi: bị kéo, nén thì biến dạng, thôi tác dụng thì trở lại hình dạng cũ. Cao su thiên nhiên lấy từ mủ cây cao su, là polyisoprene $\mathrm{(-CH_2-C(CH_3)=CH-CH_2-)}_n$ mà các mắt xích đều có cấu hình cis. Mạch dạng cis cuộn lại như lò xo, nên kéo thì duỗi ra, thả thì co về.`,
    },
    {
      type: "table",
      table: {
        head: ["Cao su tổng hợp", "Monomer", "Đặc điểm"],
        rows: [
          ["Cao su buna", r`$\mathrm{CH_2=CH-CH=CH_2}$`, "Đàn hồi, kém cao su thiên nhiên một chút"],
          ["Cao su buna-S", r`Buta-1,3-diene và styrene $\mathrm{C_6H_5-CH=CH_2}$`, "Bền cơ học, dùng làm lốp xe"],
          ["Cao su buna-N", r`Buta-1,3-diene và acrylonitrile $\mathrm{CH_2=CH-CN}$`, "Chịu dầu mỡ tốt"],
          ["Cao su chloroprene", r`$\mathrm{CH_2=CCl-CH=CH_2}$`, "Bền với dầu mỡ, khó cháy hơn"],
        ],
      },
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 150" font-family="sans-serif" font-size="13"><path d="M15 35 C55 15 95 55 135 35 S215 15 305 35" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M15 115 C55 95 95 135 135 115 S215 95 305 115" fill="none" stroke="currentColor" stroke-width="2.5"/><g stroke="currentColor" stroke-width="1.5"><line x1="75" y1="36" x2="75" y2="60"/><line x1="75" y1="90" x2="75" y2="113"/><line x1="235" y1="27" x2="235" y2="60"/><line x1="235" y1="90" x2="235" y2="105"/></g><g fill="currentColor" text-anchor="middle"><text x="75" y="72">S</text><text x="75" y="88">S</text><text x="235" y="72">S</text><text x="235" y="88">S</text><text x="155" y="20">mạch cao su</text><text x="155" y="143">mạch cao su</text><text x="155" y="80">cầu nối –S–S–</text></g></svg>`,
      caption: "Cao su lưu hóa: các cầu nối disulfide gắn những mạch polymer lại với nhau.",
    },
    {
      type: "key",
      title: "Lưu hóa cao su",
      text: r`Cao su thô dễ chảy dính khi nóng và giòn khi lạnh. Lưu hóa là đun nóng cao su với sulfur. Các cầu nối $\mathrm{-S-S-}$ gắn những mạch polymer thành mạng không gian (phản ứng tăng mạch). Các mạch không trượt lên nhau được nữa, nên cao su lưu hóa đàn hồi tốt hơn, bền hơn, chịu nhiệt hơn và khó tan trong dung môi hơn cao su thô.`,
    },
    { type: "heading", text: "Keo dán" },
    {
      type: "text",
      text: r`Keo dán là vật liệu có khả năng kết dính bề mặt hai vật liệu rắn với nhau mà không làm thay đổi bản chất của chúng.`,
    },
    {
      type: "list",
      items: [
        r`Nhựa vá săm: dung dịch cao su trong dung môi hữu cơ. Dung môi bay hơi, lớp cao su còn lại dính chặt miếng vá vào săm.`,
        r`Keo epoxy: gồm hai thành phần để riêng, một là hợp chất có nhóm epoxy ở hai đầu mạch, hai là chất đóng rắn (thường là amine). Khi trộn, chúng phản ứng tạo polymer mạng không gian rất bền. Dùng dán kim loại, gỗ, thủy tinh, chất dẻo.`,
        r`Keo poly(urea-formaldehyde): tạo từ urea $\mathrm{(NH_2)_2CO}$ và formaldehyde $\mathrm{HCHO}$. Dùng dán gỗ, sản xuất ván ép. Nhược điểm: có thể thoát ra formaldehyde, một chất độc.`,
      ],
    },
    {
      type: "example",
      q: r`Đốt cháy hoàn toàn 1 kg rác nhựa PVC (coi như chỉ gồm polymer). Giả sử toàn bộ chlorine chuyển thành khí $\mathrm{HCl}$. Tính thể tích khí $\mathrm{HCl}$ sinh ra ở điều kiện chuẩn. Cho nguyên tử khối: H = 1; C = 12; Cl = 35,5.`,
      steps: [
        r`Mắt xích PVC là $\mathrm{C_2H_3Cl}$, có $M = 62{,}5$ g/mol và chứa 1 nguyên tử Cl.`,
        r`Số mol mắt xích trong 1 kg PVC: $1000 : 62{,}5 = 16$ mol.`,
        r`Mỗi mắt xích cho 1 phân tử $\mathrm{HCl}$, nên có 16 mol $\mathrm{HCl}$.`,
        r`Thể tích ở điều kiện chuẩn: $16 \cdot 24{,}79 = 396{,}64$ L.`,
        r`Vậy đốt 1 kg PVC sinh ra khoảng 397 lít khí $\mathrm{HCl}$. Đây là lí do không được tự đốt rác nhựa.`,
      ],
    },
    {
      type: "example",
      q: r`Một mẫu cao su buna-N chứa 8,70% nitrogen về khối lượng. Tìm tỉ lệ số mắt xích buta-1,3-diene : acrylonitrile trong mẫu. Cho nguyên tử khối: H = 1; C = 12; N = 14.`,
      steps: [
        r`Mắt xích buta-1,3-diene $\mathrm{C_4H_6}$ có $M = 54$; mắt xích acrylonitrile $\mathrm{C_3H_3N}$ có $M = 53$ và chứa 1 nguyên tử N.`,
        r`Gọi tỉ lệ mắt xích là $x : 1$. Xét đoạn mạch có $x$ mắt xích $\mathrm{C_4H_6}$ và 1 mắt xích $\mathrm{C_3H_3N}$: khối lượng là $54x + 53$, trong đó N chiếm 14.`,
        r`Ta có $\dfrac{14}{54x + 53} = 0{,}0870$, suy ra $54x + 53 \approx 160{,}9$.`,
        r`Giải ra $x \approx 2$.`,
        r`Vậy tỉ lệ mắt xích buta-1,3-diene : acrylonitrile là $2 : 1$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tơ nào sau đây thuộc loại tơ bán tổng hợp?`,
      options: [r`Tơ tằm`, r`Tơ nitron`, r`Tơ nylon-6,6`, r`Tơ visco`],
      answer: 3,
      explain: r`Tơ visco được chế biến hóa học từ cellulose, một polymer thiên nhiên, nên là tơ bán tổng hợp. Tơ tằm là tơ tự nhiên; nitron và nylon-6,6 là tơ tổng hợp, làm hoàn toàn từ monomer.`,
    },
    {
      kind: "choice",
      q: r`Dưới đáy một chai nước suối có in hình tam giác mũi tên với số 1 ở giữa. Chai này được làm từ chất dẻo nào?`,
      options: [r`Poly(ethylene terephthalate)`, r`Poly(vinyl chloride)`, r`Polypropylene`, r`Polystyrene`],
      answer: 0,
      explain: r`Kí hiệu tái chế số 1 là PET, tức poly(ethylene terephthalate), loại nhựa trong, nhẹ, thường làm chai nước. PVC là số 3, PP là số 5, PS là số 6.`,
    },
    {
      kind: "choice",
      q: r`Vỏ một chiếc thuyền kayak được làm từ nhựa polyester gia cường bằng sợi thủy tinh. Trong vật liệu composite này, sợi thủy tinh đóng vai trò gì?`,
      options: [
        r`Vật liệu nền, gắn kết các thành phần thành một khối.`,
        r`Chất hóa dẻo, làm cho nhựa mềm và dễ uốn hơn.`,
        r`Vật liệu cốt, làm tăng độ bền và độ cứng.`,
        r`Chất xúc tác, làm nhựa đóng rắn nhanh hơn.`,
      ],
      answer: 2,
      explain: r`Trong composite, phần dạng sợi là vật liệu cốt: nó chịu lực, tạo độ bền và độ cứng. Nhựa polyester mới là vật liệu nền, bao quanh và gắn các sợi lại với nhau.`,
    },
    {
      kind: "tf",
      q: r`Một lò đốt rác tiếp nhận 500 kg rác thải nhựa, trong đó PVC chiếm 25% khối lượng, còn lại là PE và PP. Giả sử khi cháy, toàn bộ chlorine trong PVC chuyển thành khí $\mathrm{HCl}$. Cho nguyên tử khối: H = 1; C = 12; Cl = 35,5.`,
      statements: [
        {
          text: r`Giống như PE và PP, PVC cháy hoàn toàn chỉ tạo ra $\mathrm{CO_2}$ và $\mathrm{H_2O}$.`,
          answer: false,
          explain: r`PE và PP chỉ chứa C và H. PVC có mắt xích $\mathrm{C_2H_3Cl}$, chứa chlorine, nên khi cháy còn sinh ra khí $\mathrm{HCl}$ độc và có tính acid.`,
        },
        {
          text: r`Lượng PVC trong mẻ rác trên khi cháy sinh ra 73 kg $\mathrm{HCl}$.`,
          answer: true,
          steps: [
            r`Khối lượng PVC: $500 \cdot 25\% = 125$ kg.`,
            r`Số mol mắt xích $\mathrm{C_2H_3Cl}$: $125 : 62{,}5 = 2$ kmol, ứng với 2 kmol $\mathrm{HCl}$.`,
            r`Khối lượng $\mathrm{HCl}$: $2 \cdot 36{,}5 = 73$ kg. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Có thể dẫn khí thải qua sữa vôi $\mathrm{Ca(OH)_2}$ để giữ lại $\mathrm{HCl}$.`,
          answer: true,
          explain: r`$\mathrm{HCl}$ là acid, bị base hấp thụ: $\mathrm{Ca(OH)_2 + 2HCl \to CaCl_2 + 2H_2O}$. Sữa vôi rẻ nên hay được dùng để xử lí khí thải có tính acid.`,
        },
        {
          text: r`Trên sản phẩm làm từ PVC thường in kí hiệu tái chế số 1.`,
          answer: false,
          explain: r`Số 1 là PET. PVC mang kí hiệu số 3.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Tủ quần áo của một gia đình có: áo lụa dệt từ tơ tằm, áo khoác gió bằng vải nylon-6,6 và áo len dệt từ tơ nitron.`,
      statements: [
        {
          text: r`Tơ tằm và nylon-6,6 đều có nhóm $\mathrm{-CO-NH-}$ trong mạch polymer.`,
          answer: true,
          explain: r`Tơ tằm là protein, các gốc amino acid nối với nhau bằng liên kết peptide $\mathrm{-CO-NH-}$. Nylon-6,6 là polyamide, mạch cũng có nhóm amide $\mathrm{-CO-NH-}$.`,
        },
        {
          text: r`Tơ nitron được điều chế bằng phản ứng trùng ngưng.`,
          answer: false,
          explain: r`Tơ nitron là polyacrylonitrile, tạo ra bằng phản ứng trùng hợp acrylonitrile $\mathrm{CH_2=CH-CN}$ (monomer có liên kết đôi, không tách ra phân tử nhỏ).`,
        },
        {
          text: r`Không nên giặt áo lụa tơ tằm bằng xà phòng có độ kiềm cao.`,
          answer: true,
          explain: r`Liên kết peptide trong tơ tằm bị thủy phân trong môi trường kiềm, làm sợi tơ mục, nhanh hỏng.`,
        },
        {
          text: r`Tơ tằm là tơ bán tổng hợp vì do con người nuôi tằm để lấy tơ.`,
          answer: false,
          explain: r`Tơ tằm có sẵn trong tự nhiên (do con tằm nhả ra) và được dùng mà không qua chế biến hóa học, nên là tơ tự nhiên. Tơ bán tổng hợp phải qua chế biến hóa học từ polymer thiên nhiên, như tơ visco.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cao su buna có thể được sản xuất từ ethanol sinh học theo sơ đồ: $\mathrm{2C_2H_5OH \xrightarrow{xt,\ t^\circ} CH_2=CH-CH=CH_2 + 2H_2O + H_2}$, sau đó trùng hợp buta-1,3-diene. Từ 920 kg ethanol, với hiệu suất cả quá trình là 75%, thu được bao nhiêu kg cao su buna? Cho nguyên tử khối: H = 1; C = 12; O = 16. Làm tròn kết quả đến hàng đơn vị.`,
      answer: "405",
      steps: [
        r`Số mol ethanol ($M = 46$): $920 : 46 = 20$ kmol.`,
        r`Theo phương trình, 2 mol ethanol tạo 1 mol buta-1,3-diene: $20 : 2 = 10$ kmol $\mathrm{C_4H_6}$.`,
        r`Trùng hợp không tách ra chất nào, nên khối lượng cao su theo lí thuyết bằng khối lượng $\mathrm{C_4H_6}$: $10 \cdot 54 = 540$ kg.`,
        r`Với hiệu suất 75%: $540 \cdot 75\% = 405$ kg.`,
        r`Đáp số: 405.`,
      ],
    },
  ],
};
