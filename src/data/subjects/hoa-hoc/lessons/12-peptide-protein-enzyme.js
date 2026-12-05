// Hóa học 12, chương 3 (Hợp chất chứa nitrogen): bài Peptide, protein và enzyme.
const r = String.raw;

export default {
  title: "Peptide, protein và enzyme",
  goals: [
    r`Nhận ra liên kết peptide, đầu N, đầu C; viết và đọc được công thức peptide theo kí hiệu (Gly-Ala...).`,
    r`Viết được phản ứng thủy phân peptide, tính được phân tử khối và suy ra trình tự amino acid từ sản phẩm thủy phân.`,
    r`Nêu được tính chất của protein: tính tan, sự đông tụ, thủy phân, phản ứng màu với $\mathrm{HNO_3}$ đặc và phản ứng màu biuret.`,
    r`Nêu được vai trò xúc tác, tính chọn lọc và ứng dụng của enzyme.`,
  ],
  blocks: [
    { type: "heading", text: "Peptide và liên kết peptide" },
    {
      type: "text",
      text: r`Khi nhóm $\mathrm{COOH}$ của một $\alpha$-amino acid nối với nhóm $\mathrm{NH_2}$ của một $\alpha$-amino acid khác, một phân tử $\mathrm{H_2O}$ tách ra và hai đơn vị được nối bằng nhóm $\mathrm{-CO-NH-}$. Nhóm này gọi là liên kết peptide. Peptide là hợp chất gồm các đơn vị $\alpha$-amino acid nối với nhau bằng liên kết peptide.`,
    },
    {
      type: "key",
      title: "Đếm liên kết peptide",
      text: r`Peptide mạch hở tạo từ $n$ đơn vị $\alpha$-amino acid có $n - 1$ liên kết peptide. Dipeptide (2 đơn vị) có 1 liên kết, tripeptide (3 đơn vị) có 2 liên kết, tetrapeptide có 3 liên kết. Peptide có nhiều đơn vị gọi là polypeptide.`,
    },
    {
      type: "text",
      text: r`Hai đầu của mạch peptide khác nhau. Đầu còn nhóm $\mathrm{NH_2}$ tự do gọi là đầu N, luôn viết bên trái. Đầu còn nhóm $\mathrm{COOH}$ tự do gọi là đầu C, viết bên phải. Ví dụ Gly-Ala là $\mathrm{H_2N-CH_2-CO-NH-CH(CH_3)-COOH}$: glycine ở đầu N, alanine ở đầu C. Tên peptide ghép từ tên các đơn vị theo đúng thứ tự đó: Gly-Ala là glycylalanine.`,
    },
    {
      type: "key",
      title: "Đổi thứ tự là thành chất khác",
      text: r`Gly-Ala và Ala-Gly là hai chất khác nhau, vì đơn vị ở đầu N và đầu C đã đổi chỗ. Từ $n$ amino acid khác nhau, số peptide mạch hở chứa đủ $n$ đơn vị (mỗi loại một lần) là $n!$. Ví dụ từ Gly, Ala, Val có $3! = 6$ tripeptide.`,
    },
    {
      type: "key",
      title: "Phân tử khối của peptide",
      text: r`Tạo một liên kết peptide thì mất một phân tử nước, nên phân tử khối của peptide bằng tổng phân tử khối các amino acid trừ đi $18(n - 1)$. Ví dụ Gly-Ala-Val: $75 + 89 + 117 - 18 \cdot 2 = 245$.`,
    },
    { type: "heading", text: "Tính chất hóa học của peptide" },
    {
      type: "text",
      text: r`Liên kết peptide bị nước cắt đứt khi có acid, base hoặc enzyme làm xúc tác. Đây là phản ứng thủy phân, ngược với phản ứng tạo peptide.`,
    },
    {
      type: "list",
      items: [
        r`Thủy phân hoàn toàn: mọi liên kết peptide đều đứt, thu được các $\alpha$-amino acid. Ví dụ: $\mathrm{Gly\text{-}Ala + H_2O \to Gly + Ala}$.`,
        r`Thủy phân không hoàn toàn: chỉ một số liên kết đứt, thu được các peptide ngắn hơn. Các mảnh này giữ nguyên thứ tự amino acid của mạch ban đầu.`,
        r`Trong dung dịch NaOH, sản phẩm là muối sodium của amino acid: $\mathrm{Gly\text{-}Ala + 2NaOH \to H_2NCH_2COONa + CH_3CH(NH_2)COONa + H_2O}$. Trong dung dịch HCl, sản phẩm là muối chloride của amino acid.`,
      ],
    },
    {
      type: "key",
      title: "Phản ứng màu biuret",
      text: r`Peptide có từ hai liên kết peptide trở lên (từ tripeptide trở lên) tác dụng với $\mathrm{Cu(OH)_2}$ trong môi trường kiềm tạo dung dịch màu tím. Dipeptide chỉ có một liên kết peptide nên không có phản ứng này. Đây là cách phân biệt dipeptide với các peptide dài hơn.`,
    },
    {
      type: "example",
      q: r`Thủy phân hoàn toàn 1 mol pentapeptide mạch hở X thu được 2 mol Gly, 1 mol Ala, 1 mol Val và 1 mol Lys. Thủy phân không hoàn toàn X thu được hỗn hợp có các dipeptide Val-Gly, Ala-Gly, Gly-Lys và tripeptide Gly-Ala-Gly. Xác định trình tự amino acid và tính phân tử khối của X. Cho phân tử khối: Gly = 75; Ala = 89; Val = 117; Lys = 146.`,
      steps: [
        r`X có 5 đơn vị: 2 Gly, 1 Ala, 1 Val, 1 Lys. Các mảnh thủy phân giữ nguyên thứ tự trong X.`,
        r`Mảnh Gly-Ala-Gly dùng hết cả hai Gly và Ala. Vậy trong X có đoạn liền nhau Gly-Ala-Gly.`,
        r`Mảnh Val-Gly cho biết Val đứng ngay trước một Gly. Gly thứ hai của đoạn trên đã có Ala đứng trước, nên Val đứng trước Gly thứ nhất: Val-Gly-Ala-Gly.`,
        r`Mảnh Gly-Lys cho biết Lys đứng ngay sau một Gly. Sau Gly thứ nhất là Ala, nên Lys đứng sau Gly thứ hai.`,
        r`Trình tự của X: Val-Gly-Ala-Gly-Lys (Val ở đầu N, Lys ở đầu C). Kiểm tra lại: X chứa đủ các mảnh Val-Gly, Gly-Ala-Gly, Ala-Gly, Gly-Lys.`,
        r`X có 4 liên kết peptide: $M_{\mathrm{X}} = 117 + 75 + 89 + 75 + 146 - 18 \cdot 4 = 502 - 72 = 430$.`,
      ],
    },
    { type: "heading", text: "Protein" },
    {
      type: "text",
      text: r`Protein là những polypeptide có phân tử khối rất lớn, từ vài chục nghìn đến vài triệu. Phân tử protein gồm một hay nhiều chuỗi polypeptide. Protein đơn giản chỉ tạo từ các đơn vị $\alpha$-amino acid. Protein phức tạp có thêm thành phần không phải protein (ví dụ hemoglobin trong máu có chứa sắt). Protein là thành phần chính của cơ, da, tóc, lòng trắng trứng, sữa, tơ tằm.`,
    },
    {
      type: "list",
      items: [
        r`Tính tan: protein dạng sợi như keratin (tóc, móng), collagen (da, sụn), fibroin (tơ tằm) không tan trong nước. Protein dạng cầu như albumin (lòng trắng trứng), hemoglobin (máu) tan trong nước tạo dung dịch keo.`,
        r`Đông tụ: khi đun nóng hoặc thêm acid, base, protein tan bị đông lại và tách khỏi dung dịch. Ví dụ: lòng trắng trứng đông lại khi luộc, gạch cua nổi lên khi nấu riêu, sữa vón cục khi vắt chanh vào.`,
        r`Thủy phân: giống peptide, protein bị thủy phân nhờ acid, base hoặc enzyme thành các peptide ngắn dần, cuối cùng thành các $\alpha$-amino acid. Đây là cách cơ thể tiêu hóa chất đạm.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Thuốc thử", "Hiện tượng với dung dịch lòng trắng trứng", "Giải thích"],
        rows: [
          [r`$\mathrm{HNO_3}$ đặc`, "Kết tủa (chất rắn) màu vàng", r`Protein bị đông tụ bởi acid; các gốc amino acid có vòng benzene bị nitro hóa tạo sản phẩm màu vàng`],
          [r`$\mathrm{Cu(OH)_2}$ trong môi trường kiềm`, "Dung dịch màu tím", "Phản ứng màu biuret: protein có rất nhiều liên kết peptide"],
        ],
      },
    },
    {
      type: "key",
      title: "Đông tụ không phải là thủy phân",
      text: r`Khi đông tụ, mạch polypeptide không bị cắt: protein chỉ đổi hình dạng trong không gian và kết lại với nhau. Khi thủy phân, các liên kết peptide bị đứt và mạch ngắn dần. Trứng luộc chín vẫn là protein, chưa thành amino acid.`,
    },
    { type: "heading", text: "Enzyme" },
    {
      type: "text",
      text: r`Enzyme là chất xúc tác sinh học, hầu hết có bản chất là protein. Enzyme làm các phản ứng trong cơ thể sống xảy ra nhanh hơn rất nhiều lần ở ngay nhiệt độ cơ thể. Ví dụ: amylase trong nước bọt xúc tác thủy phân tinh bột; pepsin trong dạ dày xúc tác thủy phân protein; lipase xúc tác thủy phân chất béo.`,
    },
    {
      type: "key",
      title: "Hai đặc điểm của xúc tác enzyme",
      text: r`Một: tính chọn lọc cao. Mỗi enzyme chỉ xúc tác cho một phản ứng hoặc một loại phản ứng nhất định (amylase không thủy phân được protein). Hai: hiệu quả rất lớn nhưng chỉ trong điều kiện êm dịu. Vì là protein, enzyme bị mất hoạt tính khi nhiệt độ quá cao hoặc pH không phù hợp.`,
    },
    {
      type: "list",
      items: [
        r`Thực phẩm: làm bia, rượu, bánh mì, phô mai, nước mắm, nước tương đều nhờ enzyme của vi sinh vật hoặc của chính nguyên liệu.`,
        r`Đời sống: bột giặt sinh học có protease, lipase để làm sạch vết máu, sữa, dầu mỡ.`,
        r`Y học và công nghiệp: thuốc hỗ trợ tiêu hóa, sản xuất dược phẩm, xử lí chất thải.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Số liên kết peptide trong phân tử peptide mạch hở Gly-Ala-Val-Gly là`,
      options: ["1.", "2.", "3.", "4."],
      answer: 2,
      explain: r`Peptide mạch hở có $n$ đơn vị amino acid thì có $n - 1$ liên kết peptide. Ở đây có 4 đơn vị nên có 3 liên kết. Số 4 là số đơn vị amino acid, không phải số liên kết.`,
    },
    {
      kind: "choice",
      q: r`Hai ống nghiệm không nhãn đựng riêng dung dịch Gly-Ala và dung dịch Gly-Ala-Gly. Thuốc thử nào phân biệt được hai dung dịch này?`,
      options: [r`$\mathrm{Cu(OH)_2}$ trong môi trường kiềm`, "Dung dịch HCl", "Dung dịch NaCl", "Giấy quỳ tím"],
      answer: 0,
      explain: r`Gly-Ala-Gly là tripeptide, có hai liên kết peptide nên tạo dung dịch màu tím với $\mathrm{Cu(OH)_2}$ trong môi trường kiềm (phản ứng màu biuret). Gly-Ala là dipeptide nên không có phản ứng này. Cả hai đều phản ứng với HCl mà không có hiện tượng gì để quan sát, và đều không làm đổi màu quỳ tím.`,
    },
    {
      kind: "choice",
      q: r`Thủy phân hoàn toàn 1 mol tetrapeptide mạch hở X thu được 1 mol Gly, 2 mol Ala và 1 mol Val. Thủy phân không hoàn toàn X thu được hỗn hợp có các dipeptide Ala-Gly, Gly-Ala và Ala-Val. Trình tự amino acid trong X là`,
      options: ["Gly-Ala-Ala-Val.", "Ala-Gly-Ala-Val.", "Ala-Val-Gly-Ala.", "Val-Ala-Gly-Ala."],
      answer: 1,
      steps: [
        r`X chỉ có một Gly. Mảnh Ala-Gly cho biết trước Gly là Ala; mảnh Gly-Ala cho biết sau Gly là Ala.`,
        r`Vậy X có đoạn Ala-Gly-Ala, dùng hết Gly và cả hai Ala. Còn lại Val ở một trong hai đầu.`,
        r`Mảnh Ala-Val cho biết Val đứng ngay sau một Ala. Ala thứ nhất đã có Gly đứng sau, nên Val đứng sau Ala thứ hai.`,
        r`X là Ala-Gly-Ala-Val. (Val-Ala-Gly-Ala không tạo được mảnh Ala-Val.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Khi nấu canh riêu cua, người ta giã cua đồng, lọc lấy nước rồi đun nóng thì thấy các mảng "riêu cua" nổi lên. Ở phòng thí nghiệm, một học sinh lấy dung dịch lòng trắng trứng chia vào hai ống nghiệm: ống 1 thêm vài giọt $\mathrm{HNO_3}$ đặc; ống 2 thêm dung dịch NaOH và vài giọt dung dịch $\mathrm{CuSO_4}$ rồi lắc nhẹ.`,
      statements: [
        { text: r`Riêu cua nổi lên là do protein tan trong nước cua bị đông tụ khi đun nóng.`, answer: true, explain: r`Nước lọc cua chứa protein tan. Khi đun nóng, protein đông tụ, kết lại thành mảng và tách khỏi nước.` },
        { text: r`Ở ống 1 xuất hiện chất rắn màu vàng.`, answer: true, explain: r`Protein trong lòng trắng trứng bị đông tụ bởi acid và phản ứng với $\mathrm{HNO_3}$ đặc tạo sản phẩm màu vàng.` },
        { text: r`Trong quá trình tạo riêu cua, protein đã bị thủy phân hoàn toàn thành các $\alpha$-amino acid.`, answer: false, explain: r`Đông tụ không cắt mạch polypeptide. Riêu cua vẫn là protein. Thủy phân cần acid, base hoặc enzyme và xảy ra trong thời gian dài hơn nhiều.` },
        { text: r`Ở ống 2 thu được dung dịch màu xanh lam đặc trưng của phản ứng màu biuret.`, answer: false, explain: r`NaOH và $\mathrm{CuSO_4}$ tạo $\mathrm{Cu(OH)_2}$ trong môi trường kiềm. Protein phản ứng với $\mathrm{Cu(OH)_2}$ cho màu tím, không phải xanh lam.` },
      ],
    },
    {
      kind: "tf",
      q: r`Một loại bột giặt sinh học có chứa enzyme protease và lipase. Trên bao bì ghi: "Giặt bằng nước ấm khoảng 40 °C, không dùng nước sôi. Không dùng cho quần áo bằng lụa tơ tằm và len lông cừu."`,
      statements: [
        { text: r`Protease giúp làm sạch vết máu, vết sữa vì nó xúc tác thủy phân protein thành các mảnh nhỏ dễ tan trong nước.`, answer: true, explain: r`Vết máu, vết sữa chứa protein. Protease xúc tác cắt các liên kết peptide, tạo peptide ngắn và amino acid dễ bị nước cuốn trôi.` },
        { text: r`Giặt bằng nước sôi sẽ làm enzyme hoạt động mạnh hơn nên quần áo sạch hơn.`, answer: false, explain: r`Enzyme có bản chất protein. Ở nhiệt độ quá cao, enzyme bị biến đổi cấu trúc và mất hoạt tính xúc tác.` },
        { text: r`Lụa tơ tằm và len lông cừu có bản chất protein nên có thể bị protease làm hỏng.`, answer: true, explain: r`Tơ tằm (fibroin) và lông cừu (keratin) đều là protein, nên protease có thể xúc tác thủy phân chính sợi vải.` },
        { text: r`Protease trong bột giặt cũng xúc tác tốt cho phản ứng thủy phân chất béo trong vết dầu mỡ.`, answer: false, explain: r`Enzyme có tính chọn lọc cao: protease chỉ xúc tác thủy phân protein. Vết dầu mỡ là việc của lipase, vì thế bột giặt phải có cả hai loại enzyme.` },
      ],
    },
    {
      kind: "short",
      q: r`Thủy phân hoàn toàn 24,5 g tripeptide mạch hở Gly-Ala-Val bằng dung dịch NaOH vừa đủ, đun nóng. Cô cạn dung dịch sau phản ứng thu được bao nhiêu gam muối khan? Cho phân tử khối: Gly = 75; Ala = 89; Val = 117; NaOH = 40; $\mathrm{H_2O}$ = 18. Làm tròn kết quả đến hàng phần mười.`,
      answer: "34,7",
      steps: [
        r`Phân tử khối của Gly-Ala-Val: $M = 75 + 89 + 117 - 2 \cdot 18 = 245$ g/mol, nên số mol peptide là $24{,}5 : 245 = 0{,}1$ mol.`,
        r`1 mol Gly-Ala-Val phản ứng với 3 mol NaOH tạo 3 mol muối và 1 mol $\mathrm{H_2O}$. Chỉ có một phân tử nước, sinh ra từ nhóm $\mathrm{COOH}$ ở đầu C.`,
        r`$n_{\mathrm{NaOH}} = 0{,}3$ mol, tức 12 g; $n_{\mathrm{H_2O}} = 0{,}1$ mol, tức 1,8 g.`,
        r`Bảo toàn khối lượng: khối lượng muối là $24{,}5 + 12 - 1{,}8 = 34{,}7$ g.`,
      ],
    },
  ],
};
