// Hóa học 12, chương 2 (Carbohydrate): saccharose và maltose.
const r = String.raw;

export default {
  title: "Saccharose và maltose",
  goals: [
    r`Mô tả được cấu tạo của saccharose và maltose: gốc monosaccharide nào, nối với nhau bằng liên kết glycoside nào.`,
    r`Giải thích được vì sao maltose mở vòng được còn saccharose thì không.`,
    r`Viết được phương trình hòa tan $\mathrm{Cu(OH)_2}$ và phản ứng thủy phân của saccharose, maltose.`,
    r`Nêu được trạng thái tự nhiên, ứng dụng và các bước chính khi sản xuất đường từ cây mía.`,
  ],
  blocks: [
    { type: "heading", text: "Hai disaccharide quen thuộc" },
    {
      type: "text",
      text: r`Saccharose và maltose là hai disaccharide, cùng công thức phân tử $\mathrm{C_{12}H_{22}O_{11}}$ nên là đồng phân của nhau. Mỗi phân tử gồm hai gốc monosaccharide nối với nhau qua một nguyên tử oxygen. Liên kết C–O–C nối hai gốc đó gọi là liên kết glycoside.`,
    },
    {
      type: "list",
      items: [
        r`Saccharose là đường ăn hằng ngày (đường kính, đường cát, đường phèn). Nó có nhiều trong cây mía, củ cải đường và hoa thốt nốt. Saccharose là chất rắn kết tinh, không màu, vị ngọt, dễ tan trong nước.`,
        r`Maltose còn gọi là đường mạch nha. Nó có trong hạt ngũ cốc nảy mầm (lúa mạch, thóc nếp nảy mầm) và được tạo ra khi thủy phân tinh bột nhờ enzyme. Maltose kém ngọt hơn saccharose.`,
      ],
    },
    { type: "heading", text: "Cấu tạo" },
    {
      type: "text",
      text: r`Saccharose gồm một gốc α-glucose và một gốc β-fructose. Carbon số 1 của gốc glucose nối với carbon số 2 của gốc fructose qua nguyên tử oxygen. Liên kết này gọi là liên kết α-1,2-glycoside.`,
    },
    {
      type: "text",
      text: r`Điểm quan trọng: carbon số 1 của glucose và carbon số 2 của fructose chính là hai carbon mang nhóm –OH hemiacetal (ở fructose còn gọi là –OH hemiketal). Cả hai nhóm –OH này đã được dùng để tạo liên kết glycoside. Saccharose không còn nhóm nào để mở vòng.`,
    },
    {
      type: "text",
      text: r`Maltose gồm hai gốc α-glucose. Carbon số 1 của gốc thứ nhất nối với carbon số 4 của gốc thứ hai qua nguyên tử oxygen: liên kết α-1,4-glycoside. Gốc glucose thứ hai vẫn còn nguyên nhóm –OH hemiacetal ở carbon số 1 của nó, nên gốc này mở vòng được và tạo lại nhóm –CHO.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Saccharose", "Maltose"],
        rows: [
          ["Gốc tạo thành", "1 gốc α-glucose và 1 gốc β-fructose", "2 gốc α-glucose"],
          ["Liên kết", "α-1,2-glycoside", "α-1,4-glycoside"],
          ["Nhóm –OH hemiacetal", "Không còn", "Còn một nhóm"],
          ["Mở vòng tạo nhóm –CHO", "Không", "Có"],
          ["Sản phẩm thủy phân", "Glucose và fructose", "Chỉ có glucose"],
        ],
      },
    },
    {
      type: "key",
      title: "Vì sao saccharose không có tính khử?",
      text: r`Saccharose không còn nhóm –OH hemiacetal nên không mở vòng được, không có nhóm –CHO. Vì vậy saccharose không tráng bạc, không tạo kết tủa đỏ gạch với $\mathrm{Cu(OH)_2/OH^-}$ khi đun nóng và không làm mất màu nước bromine. Maltose còn nhóm –OH hemiacetal nên mở vòng được và có các phản ứng của nhóm –CHO như glucose.`,
    },
    { type: "heading", text: "Tính chất hóa học" },
    {
      type: "text",
      text: r`Phản ứng với $\mathrm{Cu(OH)_2}$: cả saccharose và maltose đều có nhiều nhóm –OH liền kề nên có tính chất của polyalcohol. Ở nhiệt độ thường, dung dịch của chúng hòa tan $\mathrm{Cu(OH)_2}$ tạo dung dịch màu xanh lam:`,
    },
    { type: "text", text: r`$\mathrm{2C_{12}H_{22}O_{11} + Cu(OH)_2 \to (C_{12}H_{21}O_{11})_2Cu + 2H_2O}$` },
    {
      type: "text",
      text: r`Phản ứng thủy phân: khi đun nóng với dung dịch acid loãng (hoặc nhờ enzyme), liên kết glycoside bị cắt, mỗi phân tử disaccharide cộng một phân tử nước tạo hai phân tử monosaccharide.`,
    },
    {
      type: "list",
      items: [
        r`Saccharose: $\mathrm{C_{12}H_{22}O_{11} + H_2O \xrightarrow{H^+,\,t^\circ} C_6H_{12}O_6\,(glucose) + C_6H_{12}O_6\,(fructose)}$`,
        r`Maltose: $\mathrm{C_{12}H_{22}O_{11} + H_2O \xrightarrow{H^+,\,t^\circ} 2C_6H_{12}O_6\,(glucose)}$`,
      ],
    },
    {
      type: "key",
      title: "Sau khi thủy phân thì tráng bạc được",
      text: r`Saccharose không tráng bạc, nhưng dung dịch sau khi thủy phân saccharose chứa glucose và fructose nên tráng bạc được. Nhớ trung hòa acid trước khi thêm thuốc thử Tollens. Cứ 1 mol saccharose bị thủy phân tạo 2 mol monosaccharide, ứng với 4 mol Ag.`,
    },
    {
      type: "text",
      text: r`Trong cơ thể người, saccharose và maltose cũng bị thủy phân nhờ enzyme ở ruột non thành monosaccharide rồi mới được hấp thụ vào máu.`,
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`Saccharose là chất tạo ngọt phổ biến nhất trong đời sống: nấu ăn, làm bánh kẹo, nước giải khát, sữa đặc. Nó còn dùng để pha chế thuốc trong công nghiệp dược phẩm.`,
        r`Thủy phân saccharose thu được hỗn hợp glucose và fructose, dùng để tráng gương, tráng ruột phích.`,
        r`Maltose dùng để sản xuất bánh kẹo (kẹo mạch nha) và là chất trung gian khi sản xuất bia từ lúa mạch.`,
      ],
    },
    { type: "heading", text: "Sản xuất đường từ cây mía (sơ lược)" },
    {
      type: "list",
      items: [
        r`Ép: cây mía được rửa sạch, cắt nhỏ rồi ép (có phun thêm nước nóng) để lấy nước mía. Bã mía dùng làm nhiên liệu đốt lò.`,
        r`Làm sạch: thêm vôi sữa để trung hòa acid và làm kết tủa tạp chất, rồi lọc bỏ. Lượng vôi dư được loại bằng cách sục khí $\mathrm{CO_2}$ để tạo kết tủa $\mathrm{CaCO_3}$.`,
        r`Tẩy màu: sục khí $\mathrm{SO_2}$ (hoặc dùng than hoạt tính) để nước đường mất màu vàng nâu.`,
        r`Cô đặc và kết tinh: đun dưới áp suất thấp cho nước bay hơi, saccharose kết tinh. Li tâm để tách tinh thể đường khỏi phần nước còn lại gọi là rỉ đường.`,
        r`Rỉ đường còn chứa đường, được lên men để sản xuất ethanol.`,
      ],
    },
    {
      type: "key",
      title: "Bản chất của quá trình",
      text: r`Sản xuất đường mía chủ yếu là tách và tinh chế saccharose có sẵn trong cây mía. Saccharose không được tổng hợp ra trong nhà máy.`,
    },
    {
      type: "example",
      q: r`Có hai ống nghiệm không dán nhãn, một ống chứa dung dịch saccharose, một ống chứa dung dịch maltose. Chỉ dùng thuốc thử Tollens, làm thế nào để nhận ra từng dung dịch?`,
      steps: [
        r`So sánh cấu tạo: maltose còn nhóm –OH hemiacetal nên mở vòng được, tạo nhóm –CHO. Saccharose thì không.`,
        r`Lấy mỗi dung dịch một ít cho vào thuốc thử Tollens, ngâm ống nghiệm trong nước nóng.`,
        r`Ống có lớp bạc sáng bám trên thành là ống chứa maltose.`,
        r`Ống không có hiện tượng gì là ống chứa saccharose.`,
        r`Lưu ý: không dùng được $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường, vì cả hai đều tạo dung dịch xanh lam.`,
      ],
    },
    {
      type: "example",
      q: r`Thủy phân 171 g saccharose trong môi trường acid với hiệu suất 80%. Tính khối lượng glucose thu được. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      steps: [
        r`$M$ của saccharose $\mathrm{C_{12}H_{22}O_{11}}$: $12 \cdot 12 + 22 + 11 \cdot 16 = 342$ g/mol.`,
        r`Số mol saccharose: $171 : 342 = 0{,}5$ mol.`,
        r`Số mol saccharose bị thủy phân: $0{,}5 \cdot 80\% = 0{,}4$ mol.`,
        r`Cứ 1 mol saccharose tạo 1 mol glucose (và 1 mol fructose), nên có 0,4 mol glucose.`,
        r`Khối lượng glucose: $0{,}4 \cdot 180 = 72$ g.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Saccharose không tham gia phản ứng tráng bạc. Nguyên nhân là`,
      options: [
        r`phân tử saccharose không có nhóm –OH nào.`,
        r`phân tử saccharose không còn nhóm –OH hemiacetal nên không mở vòng được.`,
        r`saccharose không tan trong thuốc thử Tollens.`,
        r`phân tử saccharose chỉ gồm các gốc fructose.`,
      ],
      answer: 1,
      explain: r`Hai nhóm –OH hemiacetal (ở carbon số 1 của gốc glucose và carbon số 2 của gốc fructose) đã dùng để tạo liên kết α-1,2-glycoside. Không mở vòng được thì không có nhóm –CHO, nên không tráng bạc. Saccharose vẫn có nhiều nhóm –OH và tan tốt trong nước.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào sau đây về maltose là đúng?`,
      options: [
        r`Maltose gồm một gốc α-glucose và một gốc β-fructose.`,
        r`Hai gốc trong phân tử maltose nối với nhau bằng liên kết α-1,2-glycoside.`,
        r`Maltose không hòa tan được $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường.`,
        r`Thủy phân hoàn toàn maltose chỉ thu được glucose.`,
      ],
      answer: 3,
      explain: r`Maltose gồm hai gốc α-glucose nối với nhau bằng liên kết α-1,4-glycoside, nên thủy phân chỉ cho glucose. Mô tả ở hai phương án đầu là của saccharose. Maltose có nhiều nhóm –OH liền kề nên hòa tan được $\mathrm{Cu(OH)_2}$.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh làm thí nghiệm theo ba bước. Bước 1: cho 2 mL dung dịch saccharose 5% và 1 mL dung dịch $\mathrm{H_2SO_4}$ loãng vào ống nghiệm, đun nóng nhẹ khoảng 5 phút. Bước 2: để nguội, thêm từ từ $\mathrm{NaHCO_3}$ rắn đến khi hết sủi bọt khí. Bước 3: rót dung dịch thu được vào ống nghiệm chứa thuốc thử Tollens, ngâm trong cốc nước nóng.`,
      statements: [
        {
          text: r`Nếu bỏ qua bước 1 và bước 2, cho ngay dung dịch saccharose vào thuốc thử Tollens rồi ngâm nước nóng thì vẫn thu được lớp bạc.`,
          answer: false,
          explain: r`Saccharose không còn nhóm –OH hemiacetal, không mở vòng được nên không có phản ứng tráng bạc.`,
        },
        {
          text: r`Ở bước 1, $\mathrm{H_2SO_4}$ là chất xúc tác cho phản ứng thủy phân saccharose.`,
          answer: true,
          explain: r`Saccharose bị thủy phân khi đun nóng với acid loãng. Acid chỉ làm xúc tác, không bị tiêu hao trong phản ứng.`,
        },
        {
          text: r`Bước 2 nhằm loại bỏ acid, vì thuốc thử Tollens chỉ dùng được trong môi trường kiềm.`,
          answer: true,
          explain: r`$\mathrm{NaHCO_3}$ phản ứng với $\mathrm{H_2SO_4}$ tạo khí $\mathrm{CO_2}$. Nếu còn acid, acid sẽ phản ứng với ammonia và phá hủy thuốc thử Tollens.`,
        },
        {
          text: r`Ở bước 3, chỉ có glucose tạo ra bạc, còn fructose thì không.`,
          answer: false,
          explain: r`Thuốc thử Tollens có môi trường kiềm. Trong môi trường kiềm fructose chuyển hóa thành glucose nên cũng tạo bạc.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Thủy phân 68,4 g saccharose trong môi trường acid với hiệu suất 75%. Trung hòa acid rồi cho toàn bộ dung dịch thu được tác dụng với lượng dư thuốc thử Tollens, đun nóng nhẹ, các phản ứng tráng bạc xảy ra hoàn toàn. Tính khối lượng Ag thu được, theo gam (làm tròn đến hàng phần mười). Cho nguyên tử khối: H = 1; C = 12; O = 16; Ag = 108.`,
      answer: "64,8",
      steps: [
        r`Số mol saccharose: $68{,}4 : 342 = 0{,}2$ mol. Số mol bị thủy phân: $0{,}2 \cdot 75\% = 0{,}15$ mol.`,
        r`Tạo ra 0,15 mol glucose và 0,15 mol fructose, tổng là 0,3 mol monosaccharide.`,
        r`Cả glucose và fructose đều tráng bạc theo tỉ lệ 1 mol tạo 2 mol Ag. Saccharose còn dư không phản ứng.`,
        r`Số mol Ag: $0{,}3 \cdot 2 = 0{,}6$ mol.`,
        r`Khối lượng Ag: $0{,}6 \cdot 108 = 64{,}8$ g. Đáp số: 64,8.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nhà máy đường ép 250 tấn mía cây mỗi ngày. Mía cây chứa 12% saccharose về khối lượng. Qua các công đoạn ép, làm sạch và kết tinh, nhà máy thu hồi được 85% lượng saccharose có trong mía dưới dạng đường thành phẩm. Tính khối lượng saccharose trong đường thành phẩm mỗi ngày, theo tấn (làm tròn đến hàng phần mười).`,
      answer: "25,5",
      steps: [
        r`Khối lượng saccharose có trong mía: $250 \cdot 12\% = 30$ tấn.`,
        r`Nhà máy thu hồi được 85%: $30 \cdot 85\% = 25{,}5$ tấn.`,
        r`Đáp số: 25,5.`,
      ],
    },
  ],
};
