// Sinh học 12, chương 1 (Di truyền phân tử): Đột biến gene.
const r = String.raw;

export default {
  title: "Đột biến gene",
  goals: [
    r`Phân biệt được ba dạng đột biến điểm: thay thế, thêm, mất một cặp nucleotide.`,
    r`Giải thích được nguyên nhân, cơ chế phát sinh đột biến gene (base hiếm, 5-BU, tia tử ngoại).`,
    r`Xác định được hậu quả của một đột biến lên chuỗi polypeptide: đồng nghĩa, sai nghĩa, vô nghĩa, dịch khung.`,
    r`Tính được sự thay đổi số liên kết hydrogen, chiều dài và số nucleotide từng loại của gene sau đột biến.`,
  ],
  blocks: [
    { type: "heading", text: "Đột biến gene là gì?" },
    {
      type: "text",
      text: r`Đột biến gene là những biến đổi trong trình tự nucleotide của gene. Biến đổi này có thể liên quan đến một hoặc một số cặp nucleotide. Mỗi lần đột biến tạo ra một allele mới của gene.`,
    },
    {
      type: "key",
      title: "Đột biến điểm và thể đột biến",
      text: r`Đột biến điểm là đột biến gene chỉ liên quan đến một cặp nucleotide. Thể đột biến là cá thể mang đột biến đã biểu hiện ra kiểu hình. Một cá thể mang allele đột biến lặn ở trạng thái dị hợp ($Aa$) chưa phải là thể đột biến.`,
    },
    {
      type: "table",
      table: {
        head: ["Dạng đột biến điểm", "Số cặp nucleotide của gene", "Chiều dài gene", "Số liên kết hydrogen"],
        rows: [
          ["Thay thế một cặp", "Không đổi", "Không đổi", r`Tăng 1, giảm 1 hoặc không đổi`],
          ["Thêm một cặp", "Tăng 1", r`Tăng $0{,}34$ nm`, r`Tăng 2 (thêm A-T) hoặc tăng 3 (thêm G-C)`],
          ["Mất một cặp", "Giảm 1", r`Giảm $0{,}34$ nm`, r`Giảm 2 (mất A-T) hoặc giảm 3 (mất G-C)`],
        ],
      },
    },

    { type: "heading", text: "Nguyên nhân và cơ chế phát sinh" },
    {
      type: "text",
      text: r`Đột biến gene có thể tự phát sinh do sai sót ngẫu nhiên khi DNA tái bản, hoặc do các tác nhân gây đột biến từ môi trường. Tần số đột biến tự nhiên của mỗi gene rất thấp, nhưng tế bào có rất nhiều gene và quần thể có rất nhiều cá thể nên tổng số allele đột biến trong quần thể vẫn lớn.`,
    },
    {
      type: "list",
      items: [
        r`Base hiếm: các base nitrogen đôi khi tồn tại ở dạng hiếm, có vị trí liên kết hydrogen thay đổi nên bắt cặp sai khi tái bản. Ví dụ guanine dạng hiếm (G*) bắt cặp với T, làm cặp G-C bị thay bằng cặp A-T.`,
        r`Tác nhân hoá học: 5-bromouracil (5-BU) có cấu trúc giống thymine, có thể bắt cặp với A hoặc với G, gây thay thế cặp A-T bằng cặp G-C. Một số chất như acridine có thể làm thêm hoặc mất một cặp nucleotide.`,
        r`Tác nhân vật lí: tia tử ngoại (UV) làm hai thymine nằm cạnh nhau trên cùng một mạch liên kết với nhau, khiến DNA tái bản sai. Các tia phóng xạ cũng gây đột biến.`,
        r`Tác nhân sinh học: một số virus có thể gây đột biến gene.`,
      ],
    },
    {
      type: "text",
      text: r`Sai khác trên một mạch DNA lúc đầu mới là dạng tiền đột biến. Tế bào có các enzyme sửa chữa và phần lớn sai sót được sửa lại. Nếu không được sửa, qua lần tái bản tiếp theo sai khác được chép sang cả hai mạch và trở thành đột biến.`,
    },
    {
      type: "key",
      title: "Hai sơ đồ cần nhớ",
      text: r`Guanine dạng hiếm: G*-C $\to$ G*-T $\to$ A-T. Cần 2 lần tái bản để xuất hiện gene đột biến (thay G-C bằng A-T). Với 5-BU: A-T $\to$ A-5BU $\to$ G-5BU $\to$ G-C. Cần 3 lần tái bản để xuất hiện gene đột biến (thay A-T bằng G-C).`,
    },

    { type: "heading", text: "Hậu quả của đột biến điểm" },
    {
      type: "text",
      text: r`Gene đột biến được phiên mã thành mRNA có codon bị thay đổi, từ đó chuỗi polypeptide có thể thay đổi. Mức độ ảnh hưởng tuỳ vào dạng đột biến và vị trí xảy ra đột biến.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại", "Điều xảy ra trên mRNA", "Chuỗi polypeptide"],
        rows: [
          ["Đồng nghĩa (im lặng)", "Codon mới vẫn mã hoá amino acid cũ", "Không đổi"],
          ["Sai nghĩa", "Codon mới mã hoá amino acid khác", "Khác một amino acid"],
          ["Vô nghĩa", "Codon mã hoá amino acid thành codon kết thúc", "Ngắn lại, thường mất chức năng"],
          ["Dịch khung", "Thêm hoặc mất một cặp nucleotide làm lệch khung đọc", "Thay đổi nhiều amino acid tính từ điểm đột biến"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ba loại đầu thường do đột biến thay thế gây ra. Đột biến đồng nghĩa có được là nhờ mã di truyền có tính thoái hoá: nhiều codon cùng mã hoá một amino acid. Đột biến thêm hoặc mất một cặp nucleotide thường gây hậu quả nặng hơn vì mọi codon phía sau điểm đột biến đều bị đọc lệch.`,
    },
    {
      type: "text",
      text: r`Ví dụ về đột biến sai nghĩa: ở người, một đột biến thay thế một cặp nucleotide trong gene mã hoá chuỗi β của hemoglobin làm amino acid glutamic acid bị thay bằng valine, gây bệnh hồng cầu hình liềm.`,
    },
    {
      type: "example",
      q: r`Một đoạn mạch mã gốc ở đầu vùng mã hoá của một gene vi khuẩn có trình tự: $3'$-TAC CTT ATA ACC GGT ATT-$5'$. Các nucleotide được đánh số từ 1 đến 18 theo chiều $3' \to 5'$. Biết các codon: AUG (Met, mở đầu), GAA và GAG (Glu), UAU (Tyr), UGG (Trp), CCA (Pro), GAU (Asp), AUU (Ile), GGC (Gly), CAU (His), UAA (kết thúc). Xác định hậu quả của mỗi đột biến sau: (a) thay nucleotide số 6 (T) bằng C; (b) thay nucleotide số 9 (A) bằng T; (c) mất nucleotide số 5 (T). Mỗi thay đổi trên mạch mã gốc đều kèm thay đổi tương ứng trên mạch bổ sung.`,
      steps: [
        r`Viết mRNA bình thường (bổ sung và ngược chiều với mạch mã gốc): $5'$-AUG GAA UAU UGG CCA UAA-$3'$. Chuỗi polypeptide: Met - Glu - Tyr - Trp - Pro.`,
        r`(a) Bộ ba thứ hai trên mạch mã gốc từ CTT thành CTC, codon trên mRNA từ GAA thành GAG. Cả hai đều mã hoá Glu.`,
        r`Vậy (a) là đột biến đồng nghĩa: chuỗi polypeptide không đổi.`,
        r`(b) Bộ ba thứ ba trên mạch mã gốc từ ATA thành ATT, codon trên mRNA từ UAU (Tyr) thành UAA (kết thúc).`,
        r`Vậy (b) là đột biến vô nghĩa: dịch mã dừng sớm, chuỗi polypeptide chỉ còn Met - Glu.`,
        r`(c) Mất nucleotide số 5, mạch mã gốc thành $3'$-TAC CTA TAA CCG GTA TT-$5'$, mRNA thành $5'$-AUG GAU AUU GGC CAU AA-$3'$.`,
        r`Vậy (c) là đột biến dịch khung: chuỗi polypeptide thành Met - Asp - Ile - Gly - His..., khác hẳn từ amino acid thứ hai và codon kết thúc cũ không còn đúng khung đọc.`,
      ],
    },

    { type: "heading", text: "Tính số liên kết hydrogen và chiều dài" },
    {
      type: "text",
      text: r`Đề thi tốt nghiệp hay cho số liệu của gene trước đột biến rồi hỏi gene sau đột biến, hoặc ngược lại: cho sự thay đổi rồi hỏi dạng đột biến. Chỉ cần nhớ cặp A-T có 2 liên kết hydrogen, cặp G-C có 3 liên kết hydrogen, mỗi cặp nucleotide dài $0{,}34$ nm (bằng $3{,}4$ Å).`,
    },
    {
      type: "key",
      title: "Công thức",
      text: r`Gene có $N$ nucleotide thì $A = T$, $G = C$, $A + G = \dfrac{N}{2}$. Số liên kết hydrogen: $H = 2A + 3G$. Chiều dài: $L = \dfrac{N}{2} \cdot 0{,}34$ nm. Thay A-T bằng G-C: $H$ tăng 1. Thay G-C bằng A-T: $H$ giảm 1. Thay A-T bằng T-A hoặc G-C bằng C-G: $H$ không đổi.`,
    },
    {
      type: "example",
      q: r`Gene $B$ dài $442$ nm, có adenine chiếm $25\%$ tổng số nucleotide. Một đột biến điểm biến gene $B$ thành allele $b$. Allele $b$ dài bằng gene $B$ nhưng nhiều hơn gene $B$ một liên kết hydrogen. Tính số nucleotide từng loại của allele $b$. Biết mỗi cặp nucleotide dài $0{,}34$ nm.`,
      steps: [
        r`Số cặp nucleotide của gene $B$: $442 : 0{,}34 = 1300$ cặp, nên $N = 2600$.`,
        r`Gene $B$ có $A = T = 25\% \cdot 2600 = 650$ và $G = C = 1300 - 650 = 650$.`,
        r`Số liên kết hydrogen của gene $B$: $H = 2 \cdot 650 + 3 \cdot 650 = 3250$.`,
        r`Chiều dài không đổi nên đây là đột biến thay thế một cặp nucleotide.`,
        r`Số liên kết hydrogen tăng 1 nên một cặp A-T đã bị thay bằng một cặp G-C.`,
        r`Vậy allele $b$ có $A = T = 649$ và $G = C = 651$ (kiểm tra: $2 \cdot 649 + 3 \cdot 651 = 3251$).`,
      ],
    },

    { type: "heading", text: "Vai trò của đột biến gene" },
    {
      type: "list",
      items: [
        r`Đột biến gene có thể có hại, có lợi hoặc trung tính. Điều này tuỳ vào môi trường sống và tổ hợp gene mang đột biến: một allele có hại trong môi trường này có thể vô hại hoặc có lợi trong môi trường khác.`,
        r`Với tiến hoá: đột biến gene tạo ra các allele mới, là nguồn nguyên liệu sơ cấp cho chọn lọc tự nhiên.`,
        r`Với chọn giống: người ta chủ động dùng tác nhân vật lí, hoá học để gây đột biến, rồi chọn ra các thể đột biến có đặc điểm tốt để tạo giống cây trồng và chủng vi sinh vật mới.`,
        r`Với nghiên cứu: so sánh thể đột biến với dạng bình thường giúp tìm ra chức năng của gene.`,
        r`Đột biến ở tế bào sinh dục có thể truyền cho đời sau qua sinh sản hữu tính. Đột biến ở tế bào sinh dưỡng chỉ được truyền cho các tế bào con của tế bào đó trong cơ thể.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đột biến thay thế không làm đổi chiều dài gene. Nếu đề cho chiều dài không đổi, hãy nghĩ ngay đến thay thế.`,
        r`Không phải đột biến thay thế nào cũng làm đổi số liên kết hydrogen: thay A-T bằng T-A thì $H$ giữ nguyên.`,
        r`Không phải đột biến gene nào cũng làm đổi protein (đột biến đồng nghĩa), và không phải đột biến nào cũng có hại.`,
        r`Thêm hoặc mất đúng 3 cặp nucleotide liền nhau không làm lệch khung đọc: chuỗi polypeptide thường chỉ thêm hoặc mất một amino acid (có thể đổi thêm một amino acid ở chỗ đột biến). Đây không còn là đột biến điểm.`,
        r`Cơ thể mang gene đột biến chưa chắc là thể đột biến: allele đột biến lặn ở thể dị hợp không biểu hiện ra kiểu hình.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đột biến điểm nào sau đây không làm thay đổi số liên kết hydrogen của gene?`,
      options: [
        r`Thay một cặp A-T bằng một cặp G-C.`,
        r`Thay một cặp A-T bằng một cặp T-A.`,
        r`Mất một cặp A-T.`,
        r`Thêm một cặp G-C.`,
      ],
      answer: 1,
      explain: r`Cặp A-T và cặp T-A đều có 2 liên kết hydrogen nên tổng số liên kết không đổi. Thay A-T bằng G-C làm tăng 1, mất một cặp A-T làm giảm 2, thêm một cặp G-C làm tăng 3.`,
    },
    {
      kind: "choice",
      q: r`Hoá chất 5-bromouracil (5-BU) thường gây ra dạng đột biến gene nào sau đây?`,
      options: [
        r`Mất một cặp A-T.`,
        r`Thêm một cặp G-C.`,
        r`Thay một cặp G-C bằng một cặp C-G.`,
        r`Thay một cặp A-T bằng một cặp G-C.`,
      ],
      answer: 3,
      explain: r`5-BU giống thymine nên bắt cặp với A, nhưng ở lần tái bản sau nó có thể bắt cặp với G. Kết quả: A-T $\to$ A-5BU $\to$ G-5BU $\to$ G-C, tức là thay cặp A-T bằng cặp G-C.`,
    },
    {
      kind: "tf",
      q: r`Một đoạn mạch mã gốc ở đầu vùng mã hoá của một gene vi khuẩn có trình tự: $3'$-TAC GAA CCG TTT ACT-$5'$. Các nucleotide được đánh số từ 1 đến 15 theo chiều $3' \to 5'$; mỗi thay đổi trên mạch mã gốc đều kèm thay đổi tương ứng trên mạch bổ sung. Biết các codon: AUG (Met, mở đầu), CUU, CUC và UUG (Leu), GGC (Gly), GCA (Ala), AAA (Lys), AAU (Asn), UAA và UGA (kết thúc).`,
      statements: [
        {
          text: r`Đột biến thay nucleotide số 6 (A) bằng G không làm thay đổi chuỗi polypeptide.`,
          answer: true,
          steps: [
            r`mRNA bình thường: $5'$-AUG CUU GGC AAA UGA-$3'$, chuỗi polypeptide: Met - Leu - Gly - Lys.`,
            r`Bộ ba thứ hai trên mạch mã gốc từ GAA thành GAG, codon trên mRNA từ CUU thành CUC.`,
            r`CUU và CUC đều mã hoá Leu, nên đây là đột biến đồng nghĩa. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Đột biến mất nucleotide số 4 (G) chỉ làm thay đổi một amino acid của chuỗi polypeptide.`,
          answer: false,
          steps: [
            r`Sau khi mất nucleotide số 4, mạch mã gốc thành $3'$-TAC AAC CGT TTA CT-$5'$.`,
            r`mRNA mới: $5'$-AUG UUG GCA AAU GA-$3'$, đọc được Met - Leu - Ala - Asn...`,
            r`Khung đọc bị lệch: amino acid thứ ba và thứ tư đều đổi (Gly thành Ala, Lys thành Asn), codon kết thúc UGA cũng không còn đúng khung. Phát biểu sai.`,
          ],
        },
        {
          text: r`Đột biến thay cặp T-A ở vị trí số 10 bằng cặp A-T làm thay đổi số liên kết hydrogen của gene.`,
          answer: false,
          explain: r`Cặp T-A và cặp A-T đều có 2 liên kết hydrogen, nên số liên kết hydrogen của gene không đổi.`,
        },
        {
          text: r`Đột biến thay nucleotide số 10 (T) bằng A làm chuỗi polypeptide chỉ còn 3 amino acid (tính cả Met).`,
          answer: true,
          steps: [
            r`Bộ ba thứ tư trên mạch mã gốc từ TTT thành ATT.`,
            r`Codon trên mRNA từ AAA (Lys) thành UAA (kết thúc): đây là đột biến vô nghĩa.`,
            r`Dịch mã dừng ở codon thứ tư, chuỗi polypeptide chỉ còn Met - Leu - Gly, tức 3 amino acid. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một gene có $1200$ cặp nucleotide, trong đó guanine chiếm $35\%$ tổng số nucleotide. Gene bị đột biến mất một cặp A-T. Gene đột biến có bao nhiêu liên kết hydrogen?`,
      answer: "3238",
      steps: [
        r`Tổng số nucleotide: $N = 2 \cdot 1200 = 2400$.`,
        r`$G = C = 35\% \cdot 2400 = 840$; $A = T = 1200 - 840 = 360$.`,
        r`Số liên kết hydrogen ban đầu: $H = 2 \cdot 360 + 3 \cdot 840 = 3240$.`,
        r`Mất một cặp A-T làm giảm 2 liên kết: $3240 - 2 = 3238$.`,
      ],
    },
    {
      kind: "short",
      q: r`Gene $D$ có $1500$ cặp nucleotide và $3900$ liên kết hydrogen. Một đột biến điểm thay một cặp G-C bằng một cặp A-T, tạo ra allele $d$. Khi allele $d$ tái bản 2 lần liên tiếp, môi trường nội bào cần cung cấp bao nhiêu nucleotide loại adenine?`,
      answer: "1803",
      steps: [
        r`Gene $D$: $A + G = 1500$ và $2A + 3G = 3900$.`,
        r`Lấy phương trình sau trừ đi 2 lần phương trình đầu: $G = 3900 - 3000 = 900$, nên $A = 600$.`,
        r`Allele $d$ mất một cặp G-C, được thêm một cặp A-T: $A = T = 601$, $G = C = 899$.`,
        r`Sau 2 lần tái bản có $2^2 = 4$ phân tử, tương đương $4 - 1 = 3$ phân tử được tổng hợp mới từ nguyên liệu môi trường.`,
        r`Số adenine môi trường cung cấp: $601 \cdot 3 = 1803$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào sau đây về đột biến gene là đúng?`,
      options: [
        r`Mọi đột biến gene đều làm thay đổi trình tự amino acid của protein.`,
        r`Đột biến gene luôn có hại cho thể đột biến.`,
        r`Đột biến gene tạo ra allele mới, cung cấp nguyên liệu sơ cấp cho tiến hoá.`,
        r`Đột biến thay thế một cặp nucleotide luôn làm thay đổi chiều dài của gene.`,
      ],
      answer: 2,
      explain: r`Đột biến gene làm xuất hiện allele mới nên là nguồn nguyên liệu sơ cấp của tiến hoá. Đột biến đồng nghĩa không làm đổi protein; đột biến có thể có hại, có lợi hoặc trung tính; đột biến thay thế giữ nguyên số cặp nucleotide nên chiều dài gene không đổi.`,
    },
  ],
};
