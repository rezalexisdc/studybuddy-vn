// Sinh học 12, chương 1 (Di truyền phân tử): Mã di truyền và quá trình dịch mã.
const r = String.raw;

// Một chuỗi polypeptide đang dài ra từ ribosome ở hoành độ x, vẽ bằng nét gấp khúc cao h.
const chain = (x, h) => {
  const pts = [];
  for (let i = 0; i * 8 <= h; i += 1) pts.push(`${x + (i === 0 ? 0 : i % 2 ? 5 : -5)},${102 - i * 8}`);
  return `<polyline points="${pts.join(" ")}"/>`;
};

const polysome = `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="30" y1="120" x2="330" y2="120" stroke-width="2.5"/>
<g fill="none" stroke-width="1.5"><ellipse cx="80" cy="116" rx="20" ry="14"/><ellipse cx="150" cy="116" rx="20" ry="14"/><ellipse cx="220" cy="116" rx="20" ry="14"/><ellipse cx="290" cy="116" rx="20" ry="14"/></g>
<g fill="none" stroke-width="2">${chain(80, 16)}${chain(150, 32)}${chain(220, 56)}${chain(290, 72)}</g>
<g stroke="none">
<text x="10" y="124">5'</text><text x="338" y="124">3'</text>
<text x="80" y="146" text-anchor="middle">ribosome</text>
<text x="300" y="146" text-anchor="middle">mRNA</text>
<text x="272" y="22" text-anchor="end">chuỗi polypeptide dài dần</text>
<text x="190" y="146" text-anchor="middle">Chiều ribosome trượt</text>
</g>
<line x1="130" y1="158" x2="240" y2="158" stroke-width="1.5"/>
<polygon points="248,158 239,154 239,162" stroke="none"/>
</svg>`;

export default {
  title: "Mã di truyền và quá trình dịch mã",
  goals: [
    r`Nêu được các đặc điểm của mã di truyền, codon mở đầu và các codon kết thúc.`,
    r`Trình bày được các bước dịch mã, vai trò của mRNA, tRNA, ribosome và ý nghĩa của polyribosome.`,
    r`Từ trình tự mạch khuôn của gene, viết được mRNA và chuỗi amino acid tương ứng.`,
    r`Tính được số codon, số amino acid và số liên kết peptide của chuỗi polypeptide.`,
  ],
  blocks: [
    { type: "heading", text: "Mã di truyền" },
    {
      type: "text",
      text: r`Gene viết bằng 4 loại nucleotide, còn protein viết bằng 20 loại amino acid. Mã di truyền là quy tắc chuyển từ trình tự nucleotide sang trình tự amino acid. Nếu 1 nucleotide mã hoá 1 amino acid thì chỉ có 4 tổ hợp; 2 nucleotide cho $4^2 = 16$ tổ hợp, vẫn chưa đủ 20. Với 3 nucleotide có $4^3 = 64$ tổ hợp, thừa đủ. Thực nghiệm đã xác nhận mã di truyền là mã bộ ba.`,
    },
    {
      type: "key",
      title: "Codon",
      text: r`Mỗi bộ ba nucleotide liền nhau trên mRNA là một codon. Có 64 codon: 61 codon mã hoá amino acid và 3 codon kết thúc (UAA, UAG, UGA) không mã hoá amino acid nào. Codon AUG vừa là codon mở đầu, vừa mã hoá methionine (Met). Codon được đọc trên mRNA theo chiều $5' \to 3'$.`,
    },
    {
      type: "list",
      items: [
        r`Mã được đọc từ một điểm xác định, liên tục từng bộ ba, không chồng gối lên nhau.`,
        r`Tính đặc hiệu: một codon chỉ mã hoá một loại amino acid.`,
        r`Tính thoái hoá: nhiều codon khác nhau có thể cùng mã hoá một loại amino acid (trừ AUG mã hoá Met và UGG mã hoá Trp).`,
        r`Tính phổ biến: hầu hết các loài sinh vật dùng chung một bảng mã, trừ một vài ngoại lệ.`,
      ],
    },
    {
      type: "text",
      text: r`Đừng nhầm tính đặc hiệu với tính thoái hoá. Đi từ codon sang amino acid thì chỉ có một kết quả (đặc hiệu). Đi từ amino acid ngược về codon thì có thể có nhiều đáp án (thoái hoá). Nhờ tính thoái hoá, nhiều đột biến thay thế một cặp nucleotide không làm đổi amino acid.`,
    },
    {
      type: "table",
      table: {
        head: ["Codon trên mRNA", "Ý nghĩa"],
        rows: [
          ["AUG", "Met (codon mở đầu)"],
          ["UUU, UUC", "Phe"],
          ["GCU, GCA", "Ala"],
          ["ACC", "Thr"],
          ["CGA", "Arg"],
          ["AAA, AAG", "Lys"],
          ["GAA, GAG", "Glu"],
          ["UGG", "Trp"],
          ["UAA, UAG, UGA", "Kết thúc dịch mã"],
        ],
      },
    },
    {
      type: "text",
      text: r`Bảng trên là một phần của bảng mã di truyền, dùng cho các ví dụ trong bài. Khi thi, đề luôn cho sẵn nghĩa của các codon cần dùng; chỉ nên thuộc AUG và ba codon kết thúc.`,
    },

    { type: "heading", text: "Quá trình dịch mã" },
    {
      type: "key",
      title: "Dịch mã là gì?",
      text: r`Dịch mã là quá trình tổng hợp chuỗi polypeptide dựa trên trình tự codon của mRNA. Dịch mã diễn ra ở ribosome trong tế bào chất. mRNA là khuôn, tRNA mang amino acid đến, ribosome là nơi lắp ráp.`,
    },
    {
      type: "text",
      text: r`Trước khi lắp ráp, mỗi amino acid được gắn vào đúng loại tRNA của nó nhờ enzyme đặc hiệu và năng lượng ATP (hoạt hoá amino acid). Mỗi tRNA có một anticodon. Anticodon bắt cặp bổ sung và ngược chiều với codon: codon $5'$-AUG-$3'$ khớp với anticodon $3'$-UAC-$5'$.`,
    },
    {
      type: "list",
      items: [
        r`Khởi đầu: tiểu phần nhỏ của ribosome gắn vào mRNA và tìm đến codon mở đầu AUG. tRNA mang Met vào khớp anticodon với AUG. Tiểu phần lớn gắn vào, tạo ribosome hoàn chỉnh.`,
        r`Kéo dài: tRNA mang amino acid tiếp theo vào khớp với codon kế tiếp. Liên kết peptide hình thành giữa hai amino acid. Ribosome dịch đi một codon theo chiều $5' \to 3'$ của mRNA, tRNA đã trao amino acid rời ra. Cứ thế lặp lại, chuỗi polypeptide dài thêm từng amino acid.`,
        r`Kết thúc: khi ribosome gặp codon kết thúc (UAA, UAG hoặc UGA), không có tRNA nào mang amino acid vào. Chuỗi polypeptide được giải phóng, hai tiểu phần ribosome tách nhau và rời mRNA.`,
      ],
    },
    {
      type: "text",
      text: r`Sau dịch mã, amino acid mở đầu thường bị cắt khỏi chuỗi. Chuỗi polypeptide cuộn gấp lại, có thể được biến đổi thêm, rồi mới thành protein có chức năng.`,
    },
    {
      type: "figure",
      svg: polysome,
      caption: r`Polyribosome: nhiều ribosome cùng trượt trên một mRNA. Ribosome nào đi được xa hơn về phía đầu $3'$ thì mang chuỗi polypeptide dài hơn.`,
    },
    {
      type: "key",
      title: "Polyribosome (polysome)",
      text: r`Trên một phân tử mRNA thường có nhiều ribosome cùng dịch mã, cái trước cái sau. Mỗi ribosome tổng hợp một chuỗi polypeptide. Các chuỗi này giống hệt nhau vì dùng chung một khuôn. Nhờ vậy tế bào tạo được nhiều protein trong thời gian ngắn từ một mRNA.`,
    },
    {
      type: "example",
      q: r`Một đoạn mạch khuôn ở vùng mã hoá của một gene vi khuẩn có trình tự $3'$-TAC CGA AAA TGG GCT ATC-$5'$. Dùng bảng codon ở trên, hãy viết trình tự mRNA và trình tự amino acid của chuỗi polypeptide vừa được tổng hợp. tRNA mang Ala trong trường hợp này có anticodon như thế nào?`,
      steps: [
        r`Phiên mã: mRNA bổ sung và ngược chiều với mạch khuôn (A $\to$ U, T $\to$ A, G $\to$ C, C $\to$ G).`,
        r`mRNA: $5'$-AUG GCU UUU ACC CGA UAG-$3'$.`,
        r`Đọc từng codon theo chiều $5' \to 3'$: AUG là Met, GCU là Ala, UUU là Phe, ACC là Thr, CGA là Arg, UAG là codon kết thúc.`,
        r`Chuỗi polypeptide: Met - Ala - Phe - Thr - Arg, gồm 5 amino acid (6 codon nhưng codon kết thúc không mã hoá amino acid).`,
        r`Anticodon bổ sung với codon GCU: $3'$-CGA-$5'$. Về trình tự, nó giống bộ ba tương ứng trên mạch khuôn, vì cả hai đều bổ sung với codon.`,
      ],
    },

    { type: "heading", text: "Từ gene đến tính trạng" },
    {
      type: "text",
      text: r`Ghép các bài lại, ta có con đường truyền thông tin di truyền ở cấp độ phân tử: DNA $\to$ mRNA $\to$ chuỗi polypeptide $\to$ protein $\to$ tính trạng. Thông tin trong DNA được truyền cho thế hệ tế bào sau nhờ tái bản, và được biểu hiện thành tính trạng nhờ phiên mã và dịch mã. Ở một số virus có vật chất di truyền là RNA, thông tin còn đi từ RNA sang DNA nhờ phiên mã ngược.`,
    },
    {
      type: "table",
      table: {
        head: ["Phân tử", "Trình tự (ví dụ)", "Quan hệ"],
        rows: [
          ["Mạch khuôn của gene", r`$3'$-TAC AAA-$5'$`, "Khuôn để phiên mã"],
          ["mRNA (codon)", r`$5'$-AUG UUU-$3'$`, "Bổ sung với mạch khuôn"],
          ["tRNA (anticodon)", r`$3'$-UAC-$5'$ và $3'$-AAA-$5'$`, "Bổ sung với từng codon"],
          ["Chuỗi polypeptide", "Met - Phe", "Mỗi codon một amino acid"],
        ],
      },
    },

    { type: "heading", text: "Các phép đếm trong dịch mã" },
    {
      type: "text",
      text: r`Xét phần mRNA được dịch mã, tính từ codon mở đầu đến hết codon kết thúc, có $rN$ nucleotide. Ở vi khuẩn, phần này ứng với đoạn gene dài $rN$ cặp nucleotide.`,
    },
    {
      type: "key",
      title: "Công thức đếm",
      text: r`Số codon: $\dfrac{rN}{3}$. Số amino acid của chuỗi polypeptide vừa tổng hợp (cũng là số amino acid môi trường cung cấp cho một chuỗi): $\dfrac{rN}{3} - 1$, vì codon kết thúc không mã hoá amino acid. Số amino acid của chuỗi sau khi cắt amino acid mở đầu: $\dfrac{rN}{3} - 2$. Số liên kết peptide trong một chuỗi bằng số amino acid trừ 1. Nếu có $m$ phân tử mRNA, mỗi phân tử có $n$ ribosome trượt qua một lần, thì tạo ra $m \cdot n$ chuỗi polypeptide.`,
    },
    {
      type: "example",
      q: r`Vùng mã hoá của một gene vi khuẩn, tính từ bộ ba mở đầu đến hết bộ ba kết thúc, dài $3060$ Å. Gene phiên mã tạo ra 2 phân tử mRNA, mỗi phân tử có 5 ribosome trượt qua một lần. Mỗi chuỗi polypeptide vừa tổng hợp có bao nhiêu amino acid? Môi trường cung cấp tất cả bao nhiêu amino acid?`,
      steps: [
        r`Số cặp nucleotide của vùng này: $\dfrac{3060}{3{,}4} = 900$, nên phần mRNA được dịch mã có $900$ nucleotide.`,
        r`Số codon: $\dfrac{900}{3} = 300$, trong đó có 1 codon kết thúc.`,
        r`Mỗi chuỗi polypeptide vừa tổng hợp có $300 - 1 = 299$ amino acid.`,
        r`Số chuỗi polypeptide: $2 \cdot 5 = 10$.`,
        r`Số amino acid môi trường cung cấp: $10 \cdot 299 = 2990$.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Codon nằm trên mRNA, anticodon nằm trên tRNA, bộ ba mã gốc nằm trên mạch khuôn của gene. Đọc kĩ xem đề đang cho trình tự nào.`,
        r`Quên trừ codon kết thúc khi đếm amino acid. Và phải đọc xem đề hỏi chuỗi vừa tổng hợp (trừ 1) hay chuỗi hoàn chỉnh đã cắt amino acid mở đầu (trừ 2).`,
        r`Các ribosome trên cùng một mRNA tạo ra các chuỗi polypeptide giống nhau, không phải các đoạn khác nhau của một chuỗi.`,
        r`Mã thoái hoá không có nghĩa là một codon mã hoá nhiều amino acid. Một codon luôn chỉ ứng với một amino acid.`,
        r`Trong đề thi, phần này thường là câu đúng/sai cho một đoạn trình tự kèm vài codon (viết mRNA, đếm amino acid, xét hậu quả khi đổi một nucleotide) và câu trả lời ngắn về số amino acid.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhiều codon khác nhau cùng mã hoá cho một loại amino acid. Đây là đặc điểm nào của mã di truyền?`,
      options: [r`Tính đặc hiệu.`, r`Tính thoái hoá.`, r`Tính phổ biến.`, r`Tính liên tục.`],
      answer: 1,
      explain: r`Tính thoái hoá: một amino acid có thể được mã hoá bởi nhiều codon. Tính đặc hiệu là chiều ngược lại: một codon chỉ mã hoá một amino acid. Tính phổ biến: các loài dùng chung bảng mã.`,
    },
    {
      kind: "choice",
      q: r`Trên mRNA có codon $5'$-GCA-$3'$. Anticodon của tRNA khớp với codon này là`,
      options: [r`$3'$-GCA-$5'$.`, r`$3'$-CGT-$5'$.`, r`$5'$-CGU-$3'$.`, r`$3'$-CGU-$5'$.`],
      answer: 3,
      explain: r`Anticodon bổ sung và ngược chiều với codon: G khớp C, C khớp G, A khớp U. Vậy anticodon là $3'$-CGU-$5'$. Phương án $5'$-CGU-$3'$ sai chiều; phương án có T sai vì RNA không có T.`,
    },
    {
      kind: "choice",
      q: r`Trong tế bào, nhiều ribosome thường cùng trượt trên một phân tử mRNA (polyribosome). Ý nghĩa của hiện tượng này là`,
      options: [
        r`tạo được nhiều chuỗi polypeptide cùng loại trong thời gian ngắn.`,
        r`tạo ra nhiều loại chuỗi polypeptide khác nhau từ một mRNA.`,
        r`làm cho mỗi chuỗi polypeptide dài hơn bình thường.`,
        r`giúp mRNA được phiên mã nhanh hơn.`,
      ],
      answer: 0,
      explain: r`Các ribosome dùng chung một khuôn mRNA nên tạo ra các chuỗi polypeptide giống hệt nhau, độ dài như nhau. Nhiều ribosome cùng làm việc giúp tăng hiệu suất tổng hợp protein. Polyribosome thuộc về dịch mã, không liên quan đến tốc độ phiên mã.`,
    },
    {
      kind: "tf",
      q: r`Một đoạn mRNA của vi khuẩn có trình tự $5'$-AUG AAA GAG UGG AAG UAA-$3'$. Biết các codon: AUG (Met, mở đầu); AAA và AAG (Lys); GAA và GAG (Glu); UGG (Trp); UAA, UAG và UGA (kết thúc).`,
      statements: [
        {
          text: r`Đoạn mạch khuôn của gene đã phiên mã ra đoạn mRNA này là $3'$-TAC TTT CTC ACC TTC ATT-$5'$.`,
          answer: true,
          explain: r`Mạch khuôn bổ sung và ngược chiều với mRNA: AUG $\to$ TAC, AAA $\to$ TTT, GAG $\to$ CTC, UGG $\to$ ACC, AAG $\to$ TTC, UAA $\to$ ATT.`,
        },
        {
          text: r`Nếu nucleotide G cuối cùng của codon UGG bị thay bằng A thì chuỗi polypeptide được tổng hợp có 4 amino acid.`,
          answer: false,
          steps: [
            r`UGG đổi G cuối thành A sẽ là UGA, một codon kết thúc.`,
            r`Ribosome dừng ở codon thứ tư, chỉ dịch được 3 codon đầu.`,
            r`Chuỗi polypeptide chỉ có 3 amino acid: Met - Lys - Glu.`,
          ],
        },
        {
          text: r`Chuỗi polypeptide vừa được tổng hợp từ đoạn mRNA ban đầu có 5 amino acid, trong đó có 2 Lys.`,
          answer: true,
          explain: r`Đọc lần lượt: Met - Lys - Glu - Trp - Lys, rồi gặp UAA thì dừng. Có 5 amino acid, Lys xuất hiện 2 lần (AAA và AAG).`,
        },
        {
          text: r`tRNA mang Glu đến khớp với codon GAG có anticodon $3'$-CUC-$5'$.`,
          answer: true,
          explain: r`Anticodon bổ sung và ngược chiều với codon $5'$-GAG-$3'$: G khớp C, A khớp U, G khớp C, được $3'$-CUC-$5'$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở một vi khuẩn, một chuỗi polypeptide hoàn chỉnh (đã cắt bỏ amino acid mở đầu) có $248$ amino acid. Đoạn gene mã hoá chuỗi này, tính từ bộ ba mở đầu đến hết bộ ba kết thúc, dài bao nhiêu nm?`,
      answer: "255",
      steps: [
        r`Chuỗi vừa tổng hợp có thêm amino acid mở đầu: $248 + 1 = 249$ amino acid.`,
        r`Thêm 1 codon kết thúc: số codon là $249 + 1 = 250$.`,
        r`Số cặp nucleotide của đoạn gene: $250 \cdot 3 = 750$.`,
        r`Chiều dài: $750 \cdot 3{,}4 = 2550$ Å $= 255$ nm.`,
      ],
    },
    {
      kind: "short",
      q: r`Một phân tử mRNA có $1203$ nucleotide tính từ codon mở đầu đến hết codon kết thúc. Có 6 ribosome lần lượt trượt qua phân tử mRNA này, mỗi ribosome một lần. Tổng số liên kết peptide trong các chuỗi polypeptide vừa được tổng hợp là bao nhiêu?`,
      answer: "2394",
      steps: [
        r`Số codon: $\dfrac{1203}{3} = 401$.`,
        r`Mỗi chuỗi polypeptide có $401 - 1 = 400$ amino acid.`,
        r`Mỗi chuỗi có $400 - 1 = 399$ liên kết peptide.`,
        r`Sáu ribosome tạo 6 chuỗi: $6 \cdot 399 = 2394$ liên kết peptide.`,
      ],
    },
  ],
};
