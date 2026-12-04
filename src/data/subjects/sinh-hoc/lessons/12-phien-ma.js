// Sinh học 12, chương 1 (Di truyền phân tử): RNA và quá trình phiên mã.
const r = String.raw;

// Một hàng trình tự trong hình: 4 bộ ba, mỗi chữ cái một ô, canh thẳng cột giữa các hàng.
const seqRow = (y, label, left, seq, right) =>
  `<text x="4" y="${y}">${label}</text><text x="104" y="${y}">${left}</text>` +
  seq
    .split("")
    .map((ch, i) => `<text x="${130 + Math.floor(i / 3) * 52 + (i % 3) * 14}" y="${y}" text-anchor="middle" font-size="14" font-weight="bold">${ch}</text>`)
    .join("") +
  `<text x="326" y="${y}">${right}</text>`;

const transcriptionFigure = `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="none">
${seqRow(26, "Mạch bổ sung", "5'", "ATGGTCCATAGC", "3'")}
${seqRow(56, "Mạch khuôn", "3'", "TACCAGGTATCG", "5'")}
<line x1="100" y1="36" x2="340" y2="36" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="222" y1="68" x2="222" y2="92" stroke="currentColor" stroke-width="1.5"/>
<polygon points="222,100 218,91 226,91"/>
<text x="232" y="86">phiên mã</text>
${seqRow(122, "mRNA", "5'", "AUGGUCCAUAGC", "3'")}
</svg>`;

export default {
  title: "RNA và quá trình phiên mã",
  goals: [
    r`Phân biệt được ba loại RNA (mRNA, tRNA, rRNA) về cấu trúc và chức năng.`,
    r`Trình bày được các bước phiên mã và viết được trình tự mRNA từ mạch khuôn của gene.`,
    r`Nêu được điểm khác nhau về phiên mã giữa sinh vật nhân sơ và nhân thực, và khái niệm phiên mã ngược.`,
    r`Tính được số nucleotide từng loại của mRNA và của gene từ các số liệu cho trước.`,
  ],
  blocks: [
    { type: "heading", text: "RNA và ba loại RNA" },
    {
      type: "text",
      text: r`RNA cũng là chuỗi polynucleotide như DNA, nhưng có ba điểm khác: đường là ribose (không phải deoxyribose), base U (uracil) thay cho T, và phân tử thường chỉ có một mạch. RNA ngắn hơn DNA rất nhiều vì nó chỉ là bản sao của một đoạn DNA.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại RNA", "Đặc điểm cấu trúc", "Chức năng"],
        rows: [
          ["mRNA (RNA thông tin)", "Mạch đơn, dạng thẳng; mang các bộ ba mã hoá (codon)", "Làm khuôn cho dịch mã: mang thông tin về trình tự amino acid từ gene đến ribosome"],
          ["tRNA (RNA vận chuyển)", "Mạch đơn tự gấp lại, có đoạn bắt cặp bổ sung; có bộ ba đối mã (anticodon) và đầu gắn amino acid", "Mang amino acid đến ribosome và đặt đúng vị trí theo codon trên mRNA"],
          ["rRNA (RNA ribosome)", "Mạch đơn, có nhiều đoạn bắt cặp bổ sung", "Cùng với protein cấu tạo nên ribosome, nơi tổng hợp chuỗi polypeptide"],
        ],
      },
    },
    {
      type: "text",
      text: r`Cả ba loại RNA đều được tạo ra bằng phiên mã từ các gene trên DNA. Chỉ mRNA được dịch mã thành chuỗi polypeptide; tRNA và rRNA là sản phẩm cuối cùng của gene tương ứng.`,
    },

    { type: "heading", text: "Quá trình phiên mã" },
    {
      type: "key",
      title: "Phiên mã là gì?",
      text: r`Phiên mã là quá trình tổng hợp RNA dựa trên mạch khuôn của gene. Thông tin di truyền được chép từ DNA sang RNA theo nguyên tắc bổ sung: A của mạch khuôn bắt cặp với U, T với A, G với C, C với G.`,
    },
    {
      type: "list",
      items: [
        r`Khởi đầu: enzyme RNA polymerase bám vào vùng điều hoà của gene, làm hai mạch DNA tách nhau ở một đoạn ngắn, để lộ mạch khuôn có chiều $3' \to 5'$.`,
        r`Kéo dài: RNA polymerase trượt dọc mạch khuôn theo chiều $3' \to 5'$, lắp các nucleotide tự do của môi trường theo nguyên tắc bổ sung. Mạch RNA dài dần theo chiều $5' \to 3'$. Đoạn DNA đã phiên mã xong đóng xoắn lại ngay.`,
        r`Kết thúc: khi gặp tín hiệu kết thúc ở cuối gene, RNA polymerase rời khỏi DNA và phân tử RNA được giải phóng.`,
      ],
    },
    {
      type: "figure",
      svg: transcriptionFigure,
      caption: r`mRNA bổ sung và ngược chiều với mạch khuôn. Vì thế trình tự mRNA giống hệt mạch bổ sung của gene, chỉ khác là U thay cho T.`,
    },
    {
      type: "text",
      text: r`So với tái bản DNA, phiên mã khác ở mấy điểm: chỉ một đoạn DNA (một gene) được dùng, chỉ một trong hai mạch làm khuôn, enzyme chính là RNA polymerase, và sản phẩm là RNA mạch đơn. Một gene có thể được phiên mã rất nhiều lần, tạo ra nhiều phân tử RNA giống nhau.`,
    },
    {
      type: "example",
      q: r`Một đoạn mạch khuôn của gene có trình tự $3'$-TAC GGA TTC ACG-$5'$. Viết trình tự đoạn mRNA được phiên mã từ đoạn này và cho biết đoạn mRNA đó có bao nhiêu nucleotide mỗi loại.`,
      steps: [
        r`Mạch khuôn có chiều $3' \to 5'$ nên mRNA được viết theo chiều $5' \to 3'$, lần lượt từ trái sang phải.`,
        r`Thay từng nucleotide theo nguyên tắc bổ sung: A $\to$ U, T $\to$ A, G $\to$ C, C $\to$ G.`,
        r`TAC $\to$ AUG; GGA $\to$ CCU; TTC $\to$ AAG; ACG $\to$ UGC.`,
        r`Đoạn mRNA: $5'$-AUG CCU AAG UGC-$3'$.`,
        r`Đếm: A có 3, U có 3, G có 3, C có 3 (tổng 12 nucleotide, bằng số nucleotide của đoạn mạch khuôn).`,
      ],
    },

    { type: "heading", text: "Phiên mã ở sinh vật nhân sơ và nhân thực" },
    {
      type: "text",
      text: r`Ở sinh vật nhân sơ, DNA nằm ngay trong tế bào chất và gene không phân mảnh. mRNA vừa tạo ra được dùng ngay làm khuôn dịch mã; ribosome có thể bám vào mRNA khi phiên mã còn chưa xong.`,
    },
    {
      type: "text",
      text: r`Ở sinh vật nhân thực, phiên mã diễn ra trong nhân và gene thường phân mảnh. Sản phẩm đầu tiên là tiền mRNA, mang cả exon lẫn intron. Tiền mRNA phải được hoàn thiện rồi mới ra tế bào chất:`,
    },
    {
      type: "list",
      items: [
        r`Gắn một "mũ" nucleotide đặc biệt vào đầu $5'$.`,
        r`Gắn một đuôi gồm nhiều nucleotide loại A (đuôi poly A) vào đầu $3'$.`,
        r`Cắt bỏ các intron và nối các exon lại với nhau.`,
      ],
    },
    {
      type: "text",
      text: r`Kết quả là mRNA trưởng thành, đi qua lỗ màng nhân ra tế bào chất để làm khuôn dịch mã. Mũ và đuôi giúp bảo vệ mRNA và giúp ribosome nhận ra mRNA.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Sinh vật nhân sơ", "Sinh vật nhân thực"],
        rows: [
          ["Nơi phiên mã", "Tế bào chất (vùng nhân)", "Trong nhân (gene ở ti thể, lục lạp thì phiên mã tại đó)"],
          ["mRNA sau phiên mã", "Dùng ngay để dịch mã", "Tiền mRNA phải gắn mũ, gắn đuôi poly A, cắt intron, nối exon"],
          ["Phiên mã và dịch mã", "Có thể diễn ra cùng lúc", "Tách nhau: phiên mã trong nhân, dịch mã ở tế bào chất"],
        ],
      },
    },
    {
      type: "key",
      title: "Phiên mã ngược",
      text: r`Phiên mã ngược là quá trình tổng hợp DNA dựa trên khuôn RNA, nhờ enzyme phiên mã ngược. Quá trình này gặp ở một số virus có vật chất di truyền là RNA, ví dụ HIV. Người ta dùng enzyme phiên mã ngược để tạo DNA từ mRNA trưởng thành (gọi là cDNA), dùng trong công nghệ gene và trong xét nghiệm phát hiện virus RNA.`,
    },

    { type: "heading", text: "Các phép đếm với mRNA" },
    {
      type: "text",
      text: r`Trong các bài tính ở mức thi tốt nghiệp, đề thường xét một gene của vi khuẩn hoặc một đoạn DNA được phiên mã toàn bộ. Khi đó mRNA dài đúng bằng một mạch của đoạn DNA. Gọi $N$ là số nucleotide của đoạn DNA, $rN$ là số nucleotide của mRNA, và $rA$, $rU$, $rG$, $rC$ là số nucleotide từng loại của mRNA.`,
    },
    {
      type: "key",
      title: "Công thức đếm",
      text: r`$rN = \dfrac{N}{2}$. Mỗi loại nucleotide của mRNA bằng loại bổ sung trên mạch khuôn: $rA = T_{kh}$, $rU = A_{kh}$, $rG = C_{kh}$, $rC = G_{kh}$. Suy ra với đoạn DNA mạch kép: $A = T = rA + rU$ và $G = C = rG + rC$. Nếu gene phiên mã $k$ lần thì tạo ra $k$ phân tử RNA và môi trường cung cấp $k \cdot rN$ nucleotide.`,
    },
    {
      type: "example",
      q: r`Một đoạn DNA mạch kép của vi khuẩn dài $4080$ Å được phiên mã toàn bộ thành một phân tử mRNA có tỉ lệ A : U : G : C $= 1 : 2 : 3 : 4$. Tính số liên kết hydrogen của đoạn DNA. Nếu đoạn DNA này phiên mã 5 lần thì môi trường cung cấp bao nhiêu nucleotide loại U?`,
      steps: [
        r`Số cặp nucleotide của đoạn DNA: $\dfrac{4080}{3{,}4} = 1200$. Vậy mRNA có $rN = 1200$ nucleotide.`,
        r`Tổng số phần: $1 + 2 + 3 + 4 = 10$, mỗi phần là $120$. Vậy $rA = 120$, $rU = 240$, $rG = 360$, $rC = 480$.`,
        r`Đoạn DNA có $A = T = rA + rU = 360$ và $G = C = rG + rC = 840$.`,
        r`Số liên kết hydrogen: $H = 2A + 3G = 2 \cdot 360 + 3 \cdot 840 = 3240$.`,
        r`Mỗi lần phiên mã cần $240$ U, nên 5 lần cần $5 \cdot 240 = 1200$ nucleotide loại U.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Mạch khuôn là mạch $3' \to 5'$. Nếu đề cho mạch bổ sung ($5' \to 3'$) thì mRNA chính là mạch đó với U thay cho T, không cần lấy bổ sung nữa.`,
        r`Trong RNA không có T. Thấy T trong một trình tự "mRNA" là biết ngay phương án đó sai.`,
        r`$A = T$, $G = C$ chỉ đúng cho DNA mạch kép. Trong mRNA mạch đơn, $rA$ không cần bằng $rU$.`,
        r`Phiên mã không làm thay đổi gene: sau khi RNA polymerase đi qua, hai mạch DNA đóng xoắn lại như cũ.`,
        r`Trong đề thi, phần này thường gặp ở câu đúng/sai cho một đoạn trình tự (viết mRNA, đếm nucleotide) và câu trả lời ngắn về số nucleotide môi trường cung cấp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Loại RNA nào sau đây có bộ ba đối mã (anticodon) và làm nhiệm vụ mang amino acid đến ribosome?`,
      options: [r`mRNA.`, r`rRNA.`, r`tRNA.`, r`Tiền mRNA.`],
      answer: 2,
      explain: r`tRNA có anticodon để khớp với codon trên mRNA và có đầu gắn amino acid. mRNA là khuôn dịch mã, rRNA cùng protein cấu tạo nên ribosome.`,
    },
    {
      kind: "choice",
      q: r`Một đoạn mạch khuôn của gene có trình tự $3'$-ATG CCA GTT-$5'$. Đoạn mRNA được phiên mã từ đoạn này là`,
      options: [r`$5'$-UAC GGU CAA-$3'$.`, r`$5'$-TAC GGT CAA-$3'$.`, r`$5'$-AUG CCA GUU-$3'$.`, r`$5'$-AAC UGG CAU-$3'$.`],
      answer: 0,
      steps: [
        r`mRNA bổ sung với mạch khuôn: A $\to$ U, T $\to$ A, G $\to$ C, C $\to$ G.`,
        r`ATG $\to$ UAC; CCA $\to$ GGU; GTT $\to$ CAA.`,
        r`mRNA là $5'$-UAC GGU CAA-$3'$. Phương án có T là trình tự DNA, không phải RNA.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về phiên mã.`,
      statements: [
        {
          text: r`Trong một lần phiên mã của một gene, cả hai mạch của gene đều được dùng làm khuôn để tạo ra hai phân tử mRNA.`,
          answer: false,
          explain: r`Mỗi gene chỉ có một mạch được dùng làm khuôn (mạch $3' \to 5'$). Mỗi lần phiên mã tạo ra một phân tử RNA.`,
        },
        {
          text: r`RNA polymerase trượt trên mạch khuôn theo chiều $3' \to 5'$, còn mạch RNA được kéo dài theo chiều $5' \to 3'$.`,
          answer: true,
          explain: r`Mạch RNA mới bổ sung và ngược chiều với mạch khuôn, nucleotide mới luôn được gắn vào đầu $3'$ của mạch RNA.`,
        },
        {
          text: r`Ở sinh vật nhân thực, các intron bị cắt khỏi tiền mRNA và các exon được nối lại với nhau trước khi mRNA rời khỏi nhân.`,
          answer: true,
          explain: r`Đây là một bước hoàn thiện tiền mRNA thành mRNA trưởng thành, diễn ra trong nhân, cùng với việc gắn mũ ở đầu $5'$ và đuôi poly A ở đầu $3'$.`,
        },
        {
          text: r`Phiên mã ngược là quá trình tổng hợp RNA dựa trên khuôn là chuỗi polypeptide.`,
          answer: false,
          explain: r`Phiên mã ngược là tổng hợp DNA dựa trên khuôn RNA nhờ enzyme phiên mã ngược. Thông tin không truyền ngược từ protein về nucleic acid.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một phân tử mRNA của vi khuẩn có $900$ nucleotide, trong đó A chiếm $15\%$, U chiếm $25\%$, G chiếm $20\%$ và C chiếm $40\%$. Xét đoạn DNA mạch kép đã được phiên mã toàn bộ để tạo ra phân tử mRNA này.`,
      statements: [
        {
          text: r`Mạch khuôn của đoạn DNA có $135$ nucleotide loại T.`,
          answer: true,
          explain: r`$rA = 15\% \cdot 900 = 135$. Mỗi A của mRNA bắt cặp với một T trên mạch khuôn, nên mạch khuôn có $135$ T.`,
        },
        {
          text: r`Đoạn DNA có $360$ nucleotide loại A.`,
          answer: true,
          steps: [
            r`$rA = 135$; $rU = 25\% \cdot 900 = 225$.`,
            r`Mạch khuôn có $T = 135$ và $A = 225$; mạch bổ sung có $A = 135$.`,
            r`Cả đoạn DNA: $A = rA + rU = 135 + 225 = 360$.`,
          ],
        },
        {
          text: r`Đoạn DNA có $2160$ liên kết hydrogen.`,
          answer: false,
          steps: [
            r`$rG = 20\% \cdot 900 = 180$; $rC = 40\% \cdot 900 = 360$, nên $G = rG + rC = 540$.`,
            r`$H = 2A + 3G = 2 \cdot 360 + 3 \cdot 540 = 720 + 1620$.`,
            r`$H = 2340$, không phải $2160$ (con số $2160$ là do tính nhầm $3A + 2G$).`,
          ],
        },
        {
          text: r`Nếu đoạn DNA này được phiên mã 6 lần thì môi trường cung cấp $1350$ nucleotide loại U.`,
          answer: true,
          explain: r`Mỗi phân tử mRNA có $rU = 225$. Sáu lần phiên mã tạo 6 phân tử mRNA, cần $6 \cdot 225 = 1350$ nucleotide loại U.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một đoạn DNA mạch kép của vi khuẩn dài $510$ nm được phiên mã toàn bộ, liên tiếp 3 lần. Môi trường đã cung cấp tổng cộng bao nhiêu nucleotide cho 3 lần phiên mã này?`,
      answer: "4500",
      steps: [
        r`Đổi đơn vị: $510$ nm $= 5100$ Å.`,
        r`Số cặp nucleotide của đoạn DNA: $\dfrac{5100}{3{,}4} = 1500$.`,
        r`Mỗi phân tử mRNA dài bằng một mạch: $rN = 1500$ nucleotide.`,
        r`Ba lần phiên mã cần $3 \cdot 1500 = 4500$ nucleotide.`,
      ],
    },
    {
      kind: "short",
      q: r`Một đoạn DNA mạch kép của vi khuẩn có $3000$ nucleotide và $3900$ liên kết hydrogen, được phiên mã toàn bộ thành một phân tử mRNA. Phân tử mRNA này có $250$ nucleotide loại U. Hỏi nó có bao nhiêu nucleotide loại A?`,
      answer: "350",
      steps: [
        r`Với đoạn DNA: $G = H - N = 3900 - 3000 = 900$.`,
        r`$A = \dfrac{3000}{2} - 900 = 600$.`,
        r`Số A của đoạn DNA bằng tổng số A và U của mRNA: $rA + rU = 600$.`,
        r`$rA = 600 - 250 = 350$.`,
      ],
    },
  ],
};
