// Sinh học 10, chương 6 (Sinh học vi sinh vật): Tổng hợp và phân giải các chất ở vi sinh vật.
const r = String.raw;

const chFerment = `<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="ch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="150" y="8" width="100" height="30" rx="6"/><rect x="140" y="78" width="120" height="30" rx="6"/>
<rect x="5" y="150" width="122" height="48" rx="6"/><rect x="139" y="150" width="122" height="48" rx="6"/><rect x="273" y="150" width="122" height="48" rx="6"/></g>
<g stroke-width="1.4" marker-end="url(#ch-arrow)"><line x1="200" y1="39" x2="200" y2="75"/><line x1="170" y1="109" x2="80" y2="147"/><line x1="200" y1="109" x2="200" y2="147"/><line x1="230" y1="109" x2="320" y2="147"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="200" y="28">Glucose</text><text x="200" y="98">2 pyruvic acid</text>
<text x="66" y="170">2 lactic acid</text><text x="200" y="170">2 ethanol + 2 CO₂</text><text x="334" y="170">CO₂ + H₂O</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="66" y="188">vi khuẩn lactic</text><text x="200" y="188">nấm men</text><text x="334" y="188">30 - 32 ATP</text></g>
<g stroke="none" font-size="11"><text x="208" y="56">đường phân</text><text x="208" y="70">tạo 2 ATP</text>
<text x="20" y="128">lên men lactic</text><text x="206" y="134">lên men rượu</text><text x="306" y="118">có oxygen</text><text x="306" y="132">(hô hấp)</text></g>
</svg>`;

export default {
  title: "Tổng hợp và phân giải các chất ở vi sinh vật",
  goals: [
    r`Trình bày được quá trình tổng hợp carbohydrate, protein, lipid, nucleic acid ở vi sinh vật và một số sản phẩm ứng dụng.`,
    r`Trình bày được quá trình phân giải protein, polysaccharide, lipid nhờ enzyme ngoại bào, và hai kiểu lên men lactic, lên men rượu.`,
    r`Giải thích được một số ứng dụng trong đời sống (sữa chua, dưa muối, nước mắm, rượu) và tính được lượng sản phẩm lên men.`,
  ],
  blocks: [
    { type: "heading", text: "Vi sinh vật tổng hợp các chất" },
    {
      type: "text",
      text: r`Vi sinh vật hấp thụ và chuyển hoá chất rất nhanh, nên chúng tổng hợp được lượng lớn chất hữu cơ trong thời gian ngắn. Đây là lí do người ta "nuôi" vi sinh vật để sản xuất thực phẩm, thuốc, enzyme.`,
    },
    {
      type: "table",
      table: {
        head: ["Chất được tổng hợp", "Cách tổng hợp", "Ví dụ ứng dụng"],
        rows: [
          ["Carbohydrate", "Quang hợp hoặc hoá tổng hợp tạo đường đơn; các đơn phân glucose nối với nhau thành polysaccharide", "Vi khuẩn tạo cellulose làm thạch dừa; vi tảo làm thức ăn giàu dinh dưỡng"],
          ["Protein", "Các amino acid nối với nhau bằng liên kết peptide theo khuôn mRNA", "Vi khuẩn sản xuất glutamic acid làm bột ngọt (mì chính); sinh khối nấm men làm thức ăn chăn nuôi"],
          ["Lipid", "Glycerol kết hợp với các acid béo", "Một số vi tảo giàu dầu dùng sản xuất nhiên liệu sinh học"],
          ["Nucleic acid", "Các nucleotide nối với nhau tạo DNA, RNA", "Cơ sở để vi sinh vật nhân lên nhanh"],
        ],
      },
    },
    { type: "heading", text: "Vi sinh vật phân giải các chất" },
    {
      type: "text",
      text: r`Các phân tử lớn như protein, tinh bột, cellulose không đi qua màng tế bào được. Vi sinh vật tiết enzyme ra môi trường (enzyme ngoại bào) để cắt chúng thành phân tử nhỏ rồi mới hấp thụ.`,
    },
    {
      type: "list",
      items: [
        r`Protein $\xrightarrow{\text{protease}}$ amino acid. Ứng dụng: làm nước mắm (phân giải protein cá), làm tương (phân giải protein đậu tương nhờ nấm mốc).`,
        r`Tinh bột $\xrightarrow{\text{amylase}}$ đường; cellulose $\xrightarrow{\text{cellulase}}$ glucose. Ứng dụng: làm rượu từ gạo (nấm mốc đường hoá tinh bột, nấm men lên men), ủ rác thải thực vật thành phân bón.`,
        r`Lipid $\xrightarrow{\text{lipase}}$ glycerol và acid béo. Ứng dụng: enzyme lipase cho vào bột giặt để tẩy vết dầu mỡ.`,
      ],
    },
    { type: "heading", text: "Phân giải đường: hô hấp và lên men" },
    {
      type: "text",
      text: r`Trong tế bào, glucose trước hết được phân giải thành pyruvic acid (đường phân), tạo 2 ATP. Có oxygen, nhiều vi sinh vật hô hấp hiếu khí, phân giải hoàn toàn thành $\mathrm{CO_2}$ và nước, thu nhiều ATP. Không có oxygen, một số vi sinh vật lên men: chất nhận electron cuối cùng là một chất hữu cơ, sản phẩm vẫn còn nhiều năng lượng.`,
    },
    {
      type: "figure",
      svg: chFerment,
      caption: r`Số phận của pyruvic acid. Lên men chỉ thu 2 ATP mỗi glucose (từ đường phân); hô hấp hiếu khí thu khoảng 30 - 32 ATP.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Lên men lactic", "Lên men rượu"],
        rows: [
          ["Vi sinh vật", "Vi khuẩn lactic", "Nấm men"],
          ["Phương trình (lên men đồng hình)", r`$\mathrm{C_6H_{12}O_6 \to 2C_3H_6O_3}$`, r`$\mathrm{C_6H_{12}O_6 \to 2C_2H_5OH + 2CO_2}$`],
          ["Ứng dụng", "Sữa chua, dưa muối, nem chua, ủ chua thức ăn gia súc", "Rượu, bia, làm nở bánh mì (nhờ khí CO₂)"],
        ],
      },
    },
    {
      type: "key",
      title: "Vì sao sữa chua vừa chua vừa đặc?",
      text: r`Vi khuẩn lactic lên men đường lactose trong sữa thành lactic acid. Acid làm pH giảm (sữa chua), và ở pH thấp protein sữa (casein) bị đông tụ (sữa đặc lại). pH thấp còn ức chế vi khuẩn gây thối, nên sữa chua để được lâu hơn sữa tươi.`,
    },
    {
      type: "example",
      q: r`Nấm men lên men hoàn toàn $360$ g glucose thành ethanol và $\mathrm{CO_2}$. Tính khối lượng ethanol và khối lượng $\mathrm{CO_2}$ tạo ra. (Cho $\mathrm{C = 12}$, $\mathrm{H = 1}$, $\mathrm{O = 16}$.)`,
      steps: [
        r`$M_{\mathrm{glucose}} = 180$ g/mol, nên $360$ g glucose là $2$ mol.`,
        r`Theo phương trình, 1 mol glucose cho 2 mol ethanol và 2 mol $\mathrm{CO_2}$: được $4$ mol ethanol, $4$ mol $\mathrm{CO_2}$.`,
        r`Ethanol: $4 \cdot 46 = 184$ g. $\mathrm{CO_2}$: $4 \cdot 44 = 176$ g.`,
        r`Kiểm tra: $184 + 176 = 360$ g, đúng bằng khối lượng glucose ban đầu.`,
      ],
    },
    {
      type: "example",
      q: r`Khi muối dưa cải, người ta nén chặt rau, đổ ngập nước muối khoảng $3\%$ và đậy kín. Giải thích từng thao tác.`,
      steps: [
        r`Vi khuẩn lactic có sẵn trên rau, lên men tốt khi không có oxygen.`,
        r`Nén chặt và đổ ngập nước: đuổi không khí ra, tạo điều kiện kị khí cho vi khuẩn lactic; nấm mốc và vi khuẩn hiếu khí gây thối không phát triển được.`,
        r`Nước muối kéo nước và đường từ rau ra làm "thức ăn" cho vi khuẩn lactic, đồng thời ức chế nhiều vi sinh vật gây hỏng; vi khuẩn lactic chịu được nồng độ muối này.`,
        r`Lactic acid tạo ra làm dưa chua và giữ dưa không bị thối. Để dưa quá lâu, pH tăng trở lại khi nấm men, nấm mốc trên mặt phát triển, dưa bị khú.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Lên men không cần oxygen nhưng vẫn là phân giải trong tế bào; đừng nhầm với phân giải ngoại bào nhờ enzyme tiết ra.`,
        r`Lên men chỉ tạo 2 ATP từ đường phân; giai đoạn biến pyruvic acid thành lactic acid hay ethanol không tạo thêm ATP.`,
        r`Lên men lactic đồng hình không tạo $\mathrm{CO_2}$; lên men rượu tạo $\mathrm{CO_2}$ (bọt khí trong bia, lỗ xốp trong bánh mì).`,
        r`Bánh mì không có vị rượu vì ethanol bay hơi khi nướng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Làm nước mắm từ cá và muối dựa chủ yếu vào hoạt động nào của vi sinh vật?`,
      options: [
        r`Lên men rượu tạo ethanol.`,
        r`Phân giải protein của cá thành amino acid nhờ protease.`,
        r`Tổng hợp polysaccharide từ glucose.`,
        r`Quang hợp tạo chất hữu cơ.`,
      ],
      answer: 1,
      explain: r`Protease (của vi sinh vật và của chính thịt cá) phân giải protein cá thành amino acid, tạo vị ngọt đạm của nước mắm. Muối ức chế vi sinh vật gây thối.`,
    },
    {
      kind: "choice",
      q: r`Sữa đặc lại khi làm sữa chua là do`,
      options: [
        r`vi khuẩn tổng hợp nhiều tinh bột.`,
        r`ethanol làm đông protein sữa.`,
        r`nước trong sữa bị vi khuẩn sử dụng hết.`,
        r`lactic acid làm giảm pH, protein sữa bị đông tụ.`,
      ],
      answer: 3,
      explain: r`Vi khuẩn lactic biến đường lactose thành lactic acid. pH giảm làm casein (protein sữa) đông tụ nên sữa đặc lại.`,
    },
    {
      kind: "choice",
      q: r`Thạch dừa (một món tráng miệng dai, trắng trong) được tạo ra nhờ vi khuẩn`,
      options: [
        r`phân giải cellulose trong nước dừa.`,
        r`lên men rượu đường trong nước dừa.`,
        r`tổng hợp cellulose từ đường trong nước dừa.`,
        r`tổng hợp protein từ amino acid trong nước dừa.`,
      ],
      answer: 2,
      explain: r`Một số vi khuẩn acetic dùng đường trong nước dừa để tổng hợp các sợi cellulose (một polysaccharide), đan thành tấm thạch nổi trên mặt nước dừa. Đây là ví dụ về tổng hợp carbohydrate ở vi sinh vật.`,
    },
    {
      kind: "tf",
      q: r`Bốn ống nghiệm được bịt miệng bằng bóng bay, sau 60 phút đo đường kính bóng: Ống 1 (dung dịch glucose + nấm men, $30\,^\circ\mathrm{C}$): 8 cm. Ống 2 (dung dịch glucose + nấm men đã đun sôi, $30\,^\circ\mathrm{C}$): bóng không phồng. Ống 3 (nước cất + nấm men, $30\,^\circ\mathrm{C}$): bóng gần như không phồng. Ống 4 (dung dịch glucose + nấm men, $5\,^\circ\mathrm{C}$): 2 cm.`,
      statements: [
        {
          text: r`Khí làm bóng phồng lên chủ yếu là oxygen.`,
          answer: false,
          explain: r`Nấm men lên men glucose tạo ethanol và $\mathrm{CO_2}$; khí làm phồng bóng là $\mathrm{CO_2}$.`,
        },
        {
          text: r`Ở ống 2, nhiệt độ cao khi đun sôi đã làm chết nấm men nên không có lên men.`,
          answer: true,
          explain: r`Đun sôi làm biến tính protein, enzyme và giết chết tế bào nấm men; không còn tế bào sống để lên men.`,
        },
        {
          text: r`Kết quả ống 3 cho thấy nấm men tạo khí mạnh mà không cần đường.`,
          answer: false,
          explain: r`Ống 3 không có đường và bóng gần như không phồng: nấm men cần đường làm nguyên liệu lên men.`,
        },
        {
          text: r`So sánh ống 1 và ống 4 cho thấy nhiệt độ thấp làm giảm tốc độ lên men.`,
          answer: true,
          explain: r`Hai ống chỉ khác nhiệt độ; ở $5\,^\circ\mathrm{C}$ bóng chỉ 2 cm so với 8 cm ở $30\,^\circ\mathrm{C}$. Nhiệt độ thấp làm enzyme hoạt động chậm (nấm men không chết).`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Nấm men lên men hoàn toàn $900$ g glucose thành ethanol và $\mathrm{CO_2}$. Khối lượng ethanol tạo ra là bao nhiêu gam? (Cho $\mathrm{C = 12}$, $\mathrm{H = 1}$, $\mathrm{O = 16}$.)`,
      answer: "460",
      steps: [
        r`$900$ g glucose ($M = 180$) là $900 : 180 = 5$ mol.`,
        r`$\mathrm{C_6H_{12}O_6 \to 2C_2H_5OH + 2CO_2}$: 5 mol glucose cho 10 mol ethanol.`,
        r`Khối lượng ethanol $= 10 \cdot 46 = 460$ g.`,
      ],
    },
    {
      kind: "short",
      q: r`Một tế bào nấm men phân giải 60 phân tử glucose. Nếu hô hấp hiếu khí cho 32 ATP mỗi glucose và lên men rượu cho 2 ATP mỗi glucose, thì hô hấp hiếu khí thu nhiều hơn lên men bao nhiêu phân tử ATP?`,
      answer: "1800",
      steps: [
        r`Hô hấp hiếu khí: $60 \cdot 32 = 1920$ ATP.`,
        r`Lên men: $60 \cdot 2 = 120$ ATP.`,
        r`Chênh lệch: $1920 - 120 = 1800$ ATP. Vì vậy khi có oxygen, nấm men sinh trưởng nhanh hơn nhiều.`,
      ],
    },
  ],
};
