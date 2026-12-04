// Sinh học 10, chương 2 (Thành phần hoá học của tế bào): Protein.
const r = String.raw;

const ptBac = `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.5"><line x1="200" y1="6" x2="200" y2="254"/><line x1="6" y1="130" x2="394" y2="130"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="100" y="22">Bậc 1</text><text x="300" y="22">Bậc 2</text><text x="100" y="150">Bậc 3</text><text x="300" y="150">Bậc 4</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="100" y="118">trình tự amino acid</text><text x="300" y="118">xoắn α và gấp nếp β</text><text x="100" y="246">cuộn gập trong không gian</text><text x="300" y="246">nhiều chuỗi polypeptide</text></g>
<g stroke-width="1.2"><line x1="28" y1="70" x2="32" y2="70"/><line x1="44" y1="70" x2="48" y2="70"/><line x1="60" y1="70" x2="64" y2="70"/><line x1="76" y1="70" x2="80" y2="70"/><line x1="92" y1="70" x2="96" y2="70"/><line x1="108" y1="70" x2="112" y2="70"/><line x1="124" y1="70" x2="128" y2="70"/><line x1="140" y1="70" x2="144" y2="70"/><line x1="156" y1="70" x2="160" y2="70"/></g><g stroke-width="1.1" fill="currentColor"><circle cx="22" cy="70" r="6" fill-opacity="0.6"/><circle cx="38" cy="70" r="6" fill-opacity="0.15"/><circle cx="54" cy="70" r="6" fill-opacity="0.15"/><circle cx="70" cy="70" r="6" fill-opacity="0.6"/><circle cx="86" cy="70" r="6" fill-opacity="0.15"/><circle cx="102" cy="70" r="6" fill-opacity="0.15"/><circle cx="118" cy="70" r="6" fill-opacity="0.6"/><circle cx="134" cy="70" r="6" fill-opacity="0.15"/><circle cx="150" cy="70" r="6" fill-opacity="0.15"/><circle cx="166" cy="70" r="6" fill-opacity="0.6"/></g>
<g stroke="none" font-size="10" text-anchor="middle"><text x="22" y="54">đầu N</text><text x="166" y="54">đầu C</text></g>
<polyline fill="none" stroke-width="1.5" points="218.0,46.0 219.1,46.1 220.2,46.4 221.3,46.9 222.3,47.6 223.3,48.4 224.3,49.5 225.2,50.7 226.0,52.0 226.7,53.4 227.4,54.9 228.0,56.5 228.6,58.2 229.0,59.8 229.3,61.5 229.6,63.2 229.8,64.8 229.9,66.3 229.9,67.8 229.8,69.1 229.7,70.3 229.6,71.4 229.3,72.3 229.1,73.0 228.8,73.5 228.4,73.9 228.1,74.0 227.8,73.9 227.5,73.7 227.1,73.2 226.9,72.6 226.6,71.7 226.4,70.7 226.3,69.6 226.2,68.3 226.2,66.9 226.3,65.4 226.4,63.8 226.7,62.1 227.0,60.5 227.4,58.8 227.9,57.1 228.4,55.5 229.1,53.9 229.8,52.5 230.6,51.1 231.5,49.9 232.4,48.8 233.4,47.9 234.5,47.1 235.5,46.6 236.6,46.2 237.7,46.0 238.8,46.0 239.9,46.3 241.0,46.7 242.0,47.3 243.1,48.1 244.0,49.1 244.9,50.2 245.8,51.5 246.6,52.9 247.3,54.4 247.9,55.9 248.5,57.6 249.0,59.2 249.3,60.9 249.6,62.6 249.8,64.2 250.0,65.8 250.0,67.3 250.0,68.7 249.9,69.9 249.7,71.0 249.5,72.0 249.3,72.8 249.0,73.4 248.7,73.8 248.3,74.0 248.0,74.0 247.7,73.8 247.4,73.4 247.1,72.8 246.8,72.0 246.6,71.1 246.4,70.0 246.3,68.8 246.3,67.4 246.4,65.9 246.5,64.3 246.7,62.7 247.0,61.1 247.3,59.4 247.8,57.7 248.3,56.1 249.0,54.5 249.7,53.0 250.5,51.6 251.3,50.3 252.2,49.2 253.2,48.2 254.2,47.4 255.2,46.7 256.3,46.3 257.4,46.1 258.5,46.0 259.6,46.2 260.7,46.5 261.8,47.1 262.8,47.8 263.8,48.7 264.7,49.8 265.6,51.0 266.4,52.4 267.2,53.8 267.8,55.4 268.4,57.0 268.9,58.6 269.3,60.3 269.6,62.0 269.9,63.6 270.0,65.2 270.1,66.7 270.1,68.2 270.0,69.5 269.9,70.6 269.7,71.6 269.5,72.5 269.2,73.2 268.9,73.6 268.6,73.9 268.2,74.0 267.9,73.9 267.6,73.6 267.3,73.0 267.0,72.3 266.8,71.5 266.6,70.4 266.5,69.2 266.4,67.9 266.4,66.4 266.5,64.9 266.7,63.3 267.0,61.7 267.3,60.0 267.7,58.3 268.2,56.7 268.8,55.1 269.5,53.5 270.3,52.1 271.1,50.8 272.0,49.6 272.9,48.5 273.9,47.6 275.0,46.9 276.0,46.4 277.1,46.1 278.2,46.0 279.3,46.1 280.4,46.4 281.5,46.9 282.5,47.5 283.5,48.4 284.5,49.4 285.4,50.6 286.2,51.9 287.0,53.3 287.7,54.8 288.3,56.4 288.8,58.0 289.3,59.7 289.6,61.4 289.9,63.1 290.1,64.7 290.2,66.2 290.2,67.7 290.2,69.0 290.1,70.2 289.9,71.3 289.7,72.2 289.4,72.9 289.1,73.5 288.8,73.8 288.5,74.0 288.1,73.9 287.8,73.7 287.5,73.2 287.2,72.6 287.0,71.8 286.8,70.8 286.6,69.7 286.5,68.4 286.5,67.0 286.6,65.5 286.7,63.9 287.0,62.3 287.3,60.6 287.7,58.9 288.1,57.2 288.7,55.6"/>
<polyline fill="none" stroke-width="1.5" points="306,45 314,51 322,45 330,51 338,45 346,51 354,45 362,51 370,45 378,51 386,45"/>
<polyline fill="none" stroke-width="1.5" points="306,61 314,67 322,61 330,67 338,61 346,67 354,61 362,67 370,61 378,67 386,61"/>
<polyline fill="none" stroke-width="1.5" points="306,77 314,83 322,77 330,83 338,77 346,83 354,77 362,83 370,77 378,83 386,77"/>
<g stroke-width="0.8" stroke-dasharray="2 2"><line x1="322" y1="51" x2="322" y2="61"/><line x1="354" y1="51" x2="354" y2="61"/><line x1="338" y1="67" x2="338" y2="77"/><line x1="370" y1="67" x2="370" y2="77"/></g>
<g stroke="none" font-size="10" text-anchor="middle"><text x="254" y="96">xoắn α</text><text x="346" y="100">gấp nếp β</text></g>
<path d="M30 220 C 20 180, 70 170, 60 195 S 100 230, 110 200 S 70 165, 120 168 S 175 175, 160 200 S 120 225, 140 228 S 180 215, 175 190" fill="none" stroke-width="1.8"/>
<g stroke-width="1.3" fill="currentColor"><ellipse cx="272" cy="182" rx="26" ry="14" fill-opacity="0.5"/><ellipse cx="328" cy="182" rx="26" ry="14" fill-opacity="0.15"/><ellipse cx="272" cy="212" rx="26" ry="14" fill-opacity="0.15"/><ellipse cx="328" cy="212" rx="26" ry="14" fill-opacity="0.5"/></g>
</svg>`;

export default {
  title: "Protein",
  goals: [
    r`Mô tả được cấu tạo của amino acid, sự hình thành liên kết peptide và bốn bậc cấu trúc của protein.`,
    r`Nêu được các chức năng của protein và giải thích được vì sao protein bị biến tính thì mất chức năng.`,
    r`Tính được số liên kết peptide, số phân tử nước giải phóng và số trình tự amino acid có thể có của một chuỗi polypeptide.`,
  ],
  blocks: [
    { type: "heading", text: "Amino acid: đơn phân của protein" },
    {
      type: "text",
      text: r`Protein là đại phân tử được cấu tạo theo nguyên tắc đa phân. Đơn phân là amino acid; protein ở sinh vật được tạo từ 20 loại amino acid. Mỗi amino acid có một nguyên tử carbon trung tâm gắn với bốn thành phần: nhóm amino ($-\mathrm{NH_2}$), nhóm carboxyl ($-\mathrm{COOH}$), một nguyên tử H và một gốc R. Các loại amino acid chỉ khác nhau ở gốc R.`,
    },
    {
      type: "text",
      text: r`Cơ thể người tự tổng hợp được nhiều loại amino acid, nhưng một số loại (gọi là amino acid thiết yếu) phải lấy từ thức ăn. Vì vậy cần ăn đa dạng: thịt, cá, trứng, sữa, đậu đỗ.`,
    },
    {
      type: "key",
      title: "Liên kết peptide",
      text: r`Nhóm carboxyl của amino acid này liên kết với nhóm amino của amino acid kế tiếp, giải phóng 1 phân tử nước, tạo liên kết peptide. Nhiều amino acid nối với nhau thành chuỗi polypeptide. Một chuỗi gồm $n$ amino acid có $n - 1$ liên kết peptide và khi hình thành giải phóng $n - 1$ phân tử $\mathrm{H_2O}$.`,
    },
    {
      type: "text",
      text: r`Với 20 loại amino acid, số cách sắp xếp trong một chuỗi $n$ amino acid là $20^n$, một con số khổng lồ. Protein khác nhau ở số lượng, thành phần và trình tự sắp xếp amino acid; đó là lí do protein vô cùng đa dạng.`,
    },
    {
      type: "example",
      q: r`Phân tử insulin ở người gồm hai chuỗi polypeptide: chuỗi A có 21 amino acid, chuỗi B có 30 amino acid. Tính số liên kết peptide và số phân tử nước giải phóng khi tổng hợp hai chuỗi này.`,
      steps: [
        r`Chuỗi A: $21 - 1 = 20$ liên kết peptide.`,
        r`Chuỗi B: $30 - 1 = 29$ liên kết peptide.`,
        r`Tổng: $20 + 29 = 49$ liên kết. Cách nhanh: tổng số amino acid trừ số chuỗi, $51 - 2 = 49$.`,
        r`Mỗi liên kết peptide giải phóng 1 phân tử nước, nên có $49$ phân tử nước. (Hai chuỗi nối với nhau bằng liên kết disulfide, không phải liên kết peptide.)`,
      ],
    },
    {
      type: "example",
      q: r`(a) Có bao nhiêu chuỗi 5 amino acid khác nhau có thể tạo từ 20 loại amino acid? (b) Có 3 amino acid khác nhau là glycine (Gly), alanine (Ala), serine (Ser), mỗi loại một phân tử. Nối cả ba thành một chuỗi thì được bao nhiêu chuỗi khác nhau?`,
      steps: [
        r`(a) Mỗi vị trí có 20 lựa chọn, 5 vị trí độc lập: $20^5 = 3\,200\,000$ chuỗi.`,
        r`(b) Vị trí đầu có 3 lựa chọn, vị trí thứ hai còn 2, vị trí cuối còn 1: $3 \cdot 2 \cdot 1 = 6$ chuỗi.`,
        r`Ví dụ Gly-Ala-Ser và Ser-Ala-Gly là hai chuỗi khác nhau dù cùng thành phần.`,
        r`Vậy (a) có $3\,200\,000$ chuỗi; (b) có $6$ chuỗi. Trình tự sắp xếp làm protein đa dạng.`,
      ],
    },
    { type: "heading", text: "Bốn bậc cấu trúc của protein" },
    {
      type: "figure",
      svg: ptBac,
      caption: r`Bậc 1 là trình tự amino acid. Chuỗi xoắn hoặc gấp nếp (bậc 2), cuộn gập thành khối ba chiều (bậc 3); nhiều chuỗi kết hợp với nhau tạo bậc 4.`,
    },
    {
      type: "table",
      table: {
        head: ["Bậc", "Đặc điểm", "Liên kết giữ cấu trúc"],
        rows: [
          ["Bậc 1", "Trình tự sắp xếp các amino acid trong chuỗi polypeptide", "Liên kết peptide"],
          ["Bậc 2", "Chuỗi xoắn lại (xoắn α) hoặc gấp lại (gấp nếp β)", "Liên kết hydrogen giữa các nhóm trên khung chuỗi"],
          ["Bậc 3", "Chuỗi bậc 2 tiếp tục cuộn gập tạo khối không gian ba chiều đặc trưng", "Tương tác giữa các gốc R: liên kết disulfide, liên kết hydrogen, liên kết ion, tương tác kị nước"],
          ["Bậc 4", "Hai hay nhiều chuỗi polypeptide kết hợp với nhau. Ví dụ hemoglobin gồm 4 chuỗi: 2 chuỗi α và 2 chuỗi β", "Các liên kết yếu giữa các chuỗi, đôi khi có liên kết disulfide"],
        ],
      },
    },
    {
      type: "key",
      title: "Cấu trúc quyết định chức năng",
      text: r`Trình tự amino acid (bậc 1) quyết định cách chuỗi cuộn gập, tức quyết định cấu trúc không gian; cấu trúc không gian quyết định chức năng. Chỉ thay một amino acid cũng có thể làm protein đổi hình dạng và hỏng chức năng.`,
    },
    {
      type: "text",
      text: r`Biến tính: nhiệt độ cao, pH quá acid hoặc quá base, một số hoá chất (cồn, kim loại nặng) phá vỡ các liên kết yếu giữ cấu trúc không gian. Protein duỗi ra, mất chức năng, dù liên kết peptide (bậc 1) vẫn còn. Ví dụ: luộc trứng làm lòng trắng đông lại; sốt quá cao kéo dài nguy hiểm vì nhiều enzyme bị biến tính.`,
    },
    { type: "heading", text: "Chức năng của protein" },
    {
      type: "table",
      table: {
        head: ["Chức năng", "Ví dụ"],
        rows: [
          ["Cấu trúc", "Collagen trong da, gân; keratin trong tóc, móng"],
          ["Xúc tác (enzyme)", "Amylase phân giải tinh bột; pepsin phân giải protein trong dạ dày"],
          ["Vận chuyển", "Hemoglobin vận chuyển oxygen; protein kênh trên màng"],
          ["Vận động", "Actin và myosin giúp cơ co"],
          ["Bảo vệ", "Kháng thể nhận diện và vô hiệu hoá vi khuẩn, virus"],
          ["Điều hoà (hormone)", "Insulin làm giảm glucose máu"],
          ["Thụ thể, dự trữ", "Thụ thể trên màng nhận tín hiệu; albumin trong lòng trắng trứng, casein trong sữa là protein dự trữ"],
        ],
      },
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Chuỗi $n$ amino acid có $n - 1$ liên kết peptide. Protein có $m$ chuỗi thì số liên kết peptide là (tổng số amino acid) $- m$.`,
        r`Liên kết peptide chỉ giữ cấu trúc bậc 1. Bậc 2 giữ bằng liên kết hydrogen; bậc 3 chủ yếu do tương tác giữa các gốc R.`,
        r`Biến tính không cắt liên kết peptide; thuỷ phân mới cắt liên kết peptide.`,
        r`Không phải protein nào cũng có bậc 4: bậc 4 chỉ có ở protein gồm từ hai chuỗi polypeptide trở lên.`,
        r`Hai chuỗi có cùng số lượng và thành phần amino acid vẫn có thể là hai protein khác nhau nếu trình tự khác nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Các amino acid trong chuỗi polypeptide nối với nhau bằng liên kết`,
      options: [r`glycoside.`, r`peptide.`, r`hydrogen.`, r`phosphodiester.`],
      answer: 1,
      explain: r`Nhóm carboxyl của amino acid này nối với nhóm amino của amino acid kế tiếp bằng liên kết peptide. Liên kết glycoside nối các đường đơn; phosphodiester nối các nucleotide.`,
    },
    {
      kind: "choice",
      q: r`Khi luộc trứng, lòng trắng chuyển từ dạng lỏng trong suốt sang rắn, màu trắng. Nguyên nhân là`,
      options: [
        r`các liên kết peptide bị cắt hết, protein bị phân giải thành amino acid.`,
        r`protein trong lòng trắng biến thành lipid.`,
        r`nước trong lòng trắng bay hơi hết.`,
        r`protein bị biến tính: nhiệt độ cao phá vỡ cấu trúc không gian của protein.`,
      ],
      answer: 3,
      explain: r`Nhiệt độ cao phá các liên kết yếu giữ cấu trúc không gian, protein duỗi ra và kết dính với nhau nên đông lại. Liên kết peptide vẫn còn, protein không bị phân giải thành amino acid.`,
    },
    {
      kind: "tf",
      q: r`Một chuỗi polypeptide gồm $150$ amino acid.`,
      statements: [
        {
          text: r`Chuỗi có $149$ liên kết peptide.`,
          answer: true,
          explain: r`Chuỗi $n$ amino acid có $n - 1 = 150 - 1 = 149$ liên kết peptide.`,
        },
        {
          text: r`Khi hình thành chuỗi này giải phóng $150$ phân tử nước.`,
          answer: false,
          explain: r`Mỗi liên kết peptide giải phóng 1 phân tử nước, nên có $149$ phân tử nước, không phải $150$.`,
        },
        {
          text: r`Với 20 loại amino acid, số chuỗi khác nhau gồm 2 amino acid là $40$.`,
          answer: false,
          explain: r`Mỗi vị trí có 20 lựa chọn: $20^2 = 400$ chuỗi, không phải $20 \cdot 2 = 40$.`,
        },
        {
          text: r`Nếu một amino acid trong chuỗi bị thay bằng amino acid khác, cấu trúc không gian và chức năng của protein có thể bị thay đổi.`,
          answer: true,
          explain: r`Trình tự amino acid quyết định cách chuỗi cuộn gập. Ví dụ ở bệnh hồng cầu hình liềm, chỉ thay một amino acid trong chuỗi β làm hemoglobin đổi tính chất.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Phân tử hemoglobin ở người trưởng thành gồm 2 chuỗi α, mỗi chuỗi 141 amino acid, và 2 chuỗi β, mỗi chuỗi 146 amino acid. Phân tử có tổng cộng bao nhiêu liên kết peptide?`,
      answer: "570",
      steps: [
        r`Tổng số amino acid: $2 \cdot 141 + 2 \cdot 146 = 282 + 292 = 574$.`,
        r`Có 4 chuỗi, mỗi chuỗi có số liên kết bằng số amino acid trừ 1.`,
        r`Số liên kết peptide: $574 - 4 = 570$.`,
        r`Đáp số: $570$.`,
      ],
    },
    {
      kind: "short",
      q: r`Từ 20 loại amino acid, có thể tạo được tối đa bao nhiêu chuỗi tripeptide (chuỗi 3 amino acid) khác nhau về trình tự?`,
      answer: "8000",
      steps: [
        r`Mỗi vị trí trong chuỗi có thể là 1 trong 20 loại amino acid.`,
        r`Ba vị trí: $20 \cdot 20 \cdot 20 = 20^3$.`,
        r`$20^3 = 8000$. Đáp số: $8000$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hemoglobin trong hồng cầu gắn oxygen ở phổi và nhả oxygen ở các mô. Đây là ví dụ về chức năng nào của protein?`,
      options: [r`Cấu trúc.`, r`Xúc tác.`, r`Vận chuyển.`, r`Bảo vệ.`],
      answer: 2,
      explain: r`Hemoglobin mang oxygen đi khắp cơ thể, đó là chức năng vận chuyển. Xúc tác là việc của enzyme; bảo vệ là việc của kháng thể; cấu trúc như collagen, keratin.`,
    },
  ],
};
