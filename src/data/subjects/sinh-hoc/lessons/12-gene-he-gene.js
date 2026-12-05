// Sinh học 12, chương 1 (Di truyền phân tử): Gene và hệ gene.
const r = String.raw;

const geneStructure = `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g stroke="none"><text x="26" y="16">Mạch khuôn của một gene</text><text x="8" y="44">3'</text><text x="340" y="44">5'</text></g>
<g fill="none" stroke-width="1.5"><rect x="26" y="26" width="84" height="28"/><rect x="110" y="26" width="140" height="28"/><rect x="250" y="26" width="84" height="28"/></g>
<rect x="110" y="26" width="140" height="28" stroke="none" opacity="0.18"/>
<g stroke="none" text-anchor="middle"><text x="68" y="44">Vùng điều hoà</text><text x="180" y="44">Vùng mã hoá</text><text x="292" y="44">Vùng kết thúc</text></g>
<g stroke="none"><text x="26" y="88">Vùng mã hoá ở sinh vật nhân sơ: liên tục</text></g>
<rect x="60" y="96" width="240" height="24" stroke="none" opacity="0.18"/>
<rect x="60" y="96" width="240" height="24" fill="none" stroke-width="1.5"/>
<g stroke="none"><text x="26" y="152">Vùng mã hoá ở sinh vật nhân thực: phân mảnh</text></g>
<g stroke="none" opacity="0.18"><rect x="60" y="160" width="56" height="24"/><rect x="166" y="160" width="48" height="24"/><rect x="262" y="160" width="38" height="24"/></g>
<g fill="none" stroke-width="1.5"><rect x="60" y="160" width="56" height="24"/><rect x="116" y="160" width="50" height="24"/><rect x="166" y="160" width="48" height="24"/><rect x="214" y="160" width="48" height="24"/><rect x="262" y="160" width="38" height="24"/></g>
<g stroke="none" text-anchor="middle"><text x="88" y="176">exon</text><text x="141" y="176">intron</text><text x="190" y="176">exon</text><text x="238" y="176">intron</text><text x="281" y="176">exon</text></g>
</svg>`;

export default {
  title: "Gene và hệ gene",
  goals: [
    r`Nêu được khái niệm gene, ba vùng cấu trúc của một gene và việc của từng vùng.`,
    r`Phân biệt được gene không phân mảnh (sinh vật nhân sơ) với gene phân mảnh có exon và intron (sinh vật nhân thực).`,
    r`Nêu được khái niệm hệ gene và một số ứng dụng của việc giải trình tự hệ gene.`,
  ],
  blocks: [
    { type: "heading", text: "Gene là gì?" },
    {
      type: "text",
      text: r`Một phân tử DNA rất dài, nhưng tế bào không dùng cả phân tử một lúc. Thông tin được chia thành từng đơn vị, mỗi đơn vị chỉ dẫn tế bào làm ra một sản phẩm. Mỗi đơn vị như vậy là một gene.`,
    },
    {
      type: "key",
      title: "Khái niệm gene",
      text: r`Gene là một đoạn của phân tử DNA mang thông tin quy định một sản phẩm xác định. Sản phẩm đó là một chuỗi polypeptide hoặc một phân tử RNA (ví dụ tRNA, rRNA).`,
    },
    {
      type: "text",
      text: r`Như vậy gene không phải là cả phân tử DNA: một phân tử DNA chứa rất nhiều gene, xen giữa là các đoạn không phải gene. Cũng không phải gene nào cũng tạo ra protein: gene quy định tRNA và rRNA chỉ được phiên mã, sản phẩm cuối cùng của chúng là RNA.`,
    },

    { type: "heading", text: "Cấu trúc của một gene" },
    {
      type: "text",
      text: r`Một gene mã hoá protein gồm ba vùng nối tiếp nhau. Vị trí của các vùng được tính theo mạch khuôn (còn gọi là mạch mã gốc), tức là mạch có chiều $3' \to 5'$ được dùng làm khuôn khi phiên mã.`,
    },
    { type: "figure", svg: geneStructure, caption: r`Ba vùng của một gene (tính trên mạch khuôn) và hai kiểu vùng mã hoá. Hình vẽ không theo tỉ lệ thật.` },
    {
      type: "table",
      table: {
        head: ["Vùng", "Vị trí trên mạch khuôn", "Việc của vùng này"],
        rows: [
          ["Vùng điều hoà", r`Đầu $3'$`, "Có trình tự để RNA polymerase nhận biết và bám vào, khởi đầu phiên mã. Có thêm các trình tự giúp điều hoà lượng sản phẩm của gene."],
          ["Vùng mã hoá", "Ở giữa", "Mang thông tin quy định trình tự amino acid của chuỗi polypeptide (hoặc trình tự nucleotide của RNA)."],
          ["Vùng kết thúc", r`Đầu $5'$`, "Mang tín hiệu kết thúc phiên mã."],
        ],
      },
    },
    {
      type: "text",
      text: r`Hãy để ý: vùng điều hoà và vùng kết thúc không quy định amino acid nào, nhưng thiếu chúng thì gene không hoạt động đúng. Không có vùng điều hoà, RNA polymerase không biết bắt đầu phiên mã ở đâu. Không có vùng kết thúc, enzyme không biết dừng ở đâu.`,
    },

    { type: "heading", text: "Gene phân mảnh và gene không phân mảnh" },
    {
      type: "text",
      text: r`Ở sinh vật nhân sơ, vùng mã hoá của gene thường liên tục: mọi nucleotide trong vùng này đều tham gia quy định amino acid. Gene như vậy gọi là gene không phân mảnh.`,
    },
    {
      type: "text",
      text: r`Ở sinh vật nhân thực, phần lớn gene có vùng mã hoá không liên tục: các đoạn mã hoá amino acid (exon) nằm xen kẽ với các đoạn không mã hoá amino acid (intron). Gene như vậy gọi là gene phân mảnh. Khi phiên mã, cả exon và intron đều được chép sang RNA; sau đó các intron bị cắt bỏ và các exon được nối lại thành mRNA trưởng thành (xem bài "RNA và quá trình phiên mã").`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Gene của sinh vật nhân sơ", "Gene của sinh vật nhân thực (phần lớn)"],
        rows: [
          ["Vùng mã hoá", "Liên tục", "Không liên tục: exon xen kẽ intron"],
          ["Tên gọi", "Gene không phân mảnh", "Gene phân mảnh"],
          ["RNA sau phiên mã", "Dùng ngay làm khuôn dịch mã", "Phải cắt intron, nối exon rồi mới dùng"],
        ],
      },
    },
    {
      type: "key",
      title: "Các cách phân loại gene",
      text: r`Theo cấu trúc vùng mã hoá: gene không phân mảnh và gene phân mảnh. Theo chức năng của sản phẩm: gene cấu trúc (sản phẩm tham gia cấu tạo hoặc thực hiện chức năng của tế bào, ví dụ enzyme, protein cấu trúc) và gene điều hoà (sản phẩm kiểm soát hoạt động của gene khác).`,
    },
    {
      type: "example",
      q: r`Một nhóm nghiên cứu tách nguyên vẹn một gene mã hoá protein từ DNA trong nhân tế bào người rồi chuyển vào vi khuẩn E. coli. Vi khuẩn phiên mã được gene này nhưng không tạo ra protein giống của người. Vì sao? Nên làm thế nào?`,
      steps: [
        r`Gene trong nhân tế bào người là gene phân mảnh: vùng mã hoá có cả exon và intron.`,
        r`Khi phiên mã, RNA tạo ra mang cả trình tự của intron.`,
        r`Ở tế bào người, intron bị cắt bỏ trước khi dịch mã. Vi khuẩn có gene không phân mảnh nên không có bộ máy cắt intron như vậy.`,
        r`Ribosome của vi khuẩn dịch mã cả phần intron, nên chuỗi polypeptide có trình tự amino acid sai (hoặc dừng sớm).`,
        r`Cách khắc phục: lấy mRNA trưởng thành của gene đó (đã cắt hết intron), phiên mã ngược thành DNA rồi mới chuyển vào vi khuẩn. Bản DNA này chỉ còn các exon.`,
      ],
    },

    { type: "heading", text: "Hệ gene" },
    {
      type: "key",
      title: "Khái niệm hệ gene",
      text: r`Hệ gene là toàn bộ vật chất di truyền (DNA) trong tế bào của một sinh vật. Hệ gene gồm cả các gene và các đoạn DNA không phải gene.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Sinh vật nhân sơ", "Sinh vật nhân thực"],
        rows: [
          ["DNA của hệ gene nằm ở đâu", "Vùng nhân (thường là một DNA vòng), có thể thêm plasmid", "Trong nhân (trên các nhiễm sắc thể), ngoài ra còn ở ti thể và lục lạp"],
          ["Kích thước", "Nhỏ", "Thường lớn hơn nhiều"],
          ["Phần mã hoá protein", "Chiếm phần lớn hệ gene", "Thường chỉ chiếm một phần nhỏ"],
          ["Intron", "Hầu như không có", "Có ở phần lớn gene"],
        ],
      },
    },
    {
      type: "text",
      text: r`Hệ gene trong nhân của người (tính trên bộ nhiễm sắc thể đơn bội) có khoảng $3{,}2$ tỉ cặp nucleotide với khoảng hai mươi nghìn gene mã hoá protein. Các đoạn trực tiếp mã hoá protein chỉ chiếm một phần rất nhỏ; phần còn lại gồm intron, trình tự điều hoà, trình tự lặp lại và nhiều đoạn chưa rõ chức năng.`,
    },
    {
      type: "example",
      q: r`Dựa vào số liệu làm tròn trong bảng, hãy so sánh mật độ gene (số gene mã hoá protein trên một triệu cặp nucleotide) của vi khuẩn E. coli và của người. Rút ra nhận xét.`,
      table: {
        head: ["Loài", "Kích thước hệ gene (triệu cặp nucleotide)", "Số gene mã hoá protein"],
        rows: [
          ["Vi khuẩn E. coli", r`$4{,}6$`, r`$4300$`],
          ["Người", r`$3200$`, r`$20\,000$`],
        ],
      },
      steps: [
        r`Mật độ gene của E. coli: $\dfrac{4300}{4{,}6} \approx 935$ gene trên một triệu cặp nucleotide.`,
        r`Mật độ gene của người: $\dfrac{20\,000}{3200} = 6{,}25$ gene trên một triệu cặp nucleotide.`,
        r`Tỉ số: $\dfrac{935}{6{,}25} \approx 150$. Gene trong hệ gene của E. coli nằm dày hơn khoảng 150 lần.`,
        r`Hệ gene của người lớn gấp khoảng 700 lần ($\frac{3200}{4{,}6} \approx 696$) nhưng số gene chỉ nhiều gấp chưa đến 5 lần.`,
        r`Nhận xét: kích thước hệ gene không tỉ lệ với số gene. Ở người, phần lớn DNA không mã hoá protein.`,
      ],
    },

    { type: "heading", text: "Giải trình tự hệ gene và ứng dụng" },
    {
      type: "text",
      text: r`Giải trình tự hệ gene là xác định thứ tự các nucleotide A, T, G, C trên toàn bộ DNA của một sinh vật. Dự án Hệ gene người hoàn thành năm 2003 đã mở đường cho rất nhiều ứng dụng. Ngày nay việc giải trình tự nhanh và rẻ hơn trước rất nhiều.`,
    },
    {
      type: "list",
      items: [
        r`Y học: tìm gene liên quan đến bệnh di truyền và ung thư, chẩn đoán sớm, chọn thuốc phù hợp với từng người, là cơ sở cho liệu pháp gene.`,
        r`Nghiên cứu tiến hoá: so sánh trình tự hệ gene của các loài để xác định quan hệ họ hàng. Hai loài càng gần nhau thì trình tự càng giống nhau.`,
        r`Pháp y: xác định danh tính và quan hệ huyết thống dựa trên sự khác nhau về trình tự DNA giữa các cá thể.`,
        r`Nông nghiệp: tìm gene quy định tính trạng quý (năng suất, chống chịu sâu bệnh, chịu hạn, chịu mặn) để chọn, tạo giống.`,
        r`Theo dõi dịch bệnh: giải trình tự hệ gene của virus, vi khuẩn để phát hiện biến chủng mới và nguồn lây.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Intron không mã hoá amino acid nhưng vẫn được phiên mã. Intron chỉ bị cắt bỏ khỏi RNA sau khi phiên mã, không bị cắt khỏi gene.`,
        r`Vùng kết thúc của gene mang tín hiệu kết thúc phiên mã. Đừng nhầm với codon kết thúc trên mRNA, là tín hiệu kết thúc dịch mã.`,
        r`Hệ gene lớn hơn không có nghĩa là có nhiều gene hơn, cũng không có nghĩa là sinh vật phức tạp hơn.`,
        r`Trong đề thi, phần này thường là câu hỏi nhận biết (vùng nào làm việc gì, exon và intron) hoặc câu đọc bảng số liệu về hệ gene của vài loài.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong cấu trúc của một gene, vùng có trình tự nucleotide giúp RNA polymerase nhận biết và bám vào để khởi đầu phiên mã là`,
      options: [r`vùng mã hoá.`, r`vùng điều hoà.`, r`vùng kết thúc.`, r`đoạn intron.`],
      answer: 1,
      explain: r`Vùng điều hoà nằm ở đầu $3'$ của mạch khuôn, là nơi RNA polymerase bám vào và khởi đầu phiên mã. Vùng mã hoá mang thông tin về sản phẩm, vùng kết thúc mang tín hiệu kết thúc phiên mã.`,
    },
    {
      kind: "choice",
      q: r`Intron là`,
      options: [
        r`đoạn mã hoá amino acid trong gene của sinh vật nhân sơ.`,
        r`vùng mang tín hiệu kết thúc phiên mã của gene.`,
        r`phân tử DNA vòng nhỏ nằm ngoài vùng nhân của vi khuẩn.`,
        r`đoạn không mã hoá amino acid, nằm xen giữa các exon trong gene phân mảnh.`,
      ],
      answer: 3,
      explain: r`Trong gene phân mảnh của sinh vật nhân thực, exon là đoạn mã hoá amino acid còn intron là đoạn không mã hoá amino acid nằm xen giữa các exon. DNA vòng nhỏ ngoài vùng nhân của vi khuẩn là plasmid.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về gene.`,
      statements: [
        {
          text: r`Ở sinh vật nhân sơ, vùng mã hoá của gene thường liên tục, không có intron.`,
          answer: true,
          explain: r`Gene của sinh vật nhân sơ là gene không phân mảnh: vùng mã hoá liên tục.`,
        },
        {
          text: r`Vùng kết thúc của gene mang tín hiệu kết thúc quá trình dịch mã.`,
          answer: false,
          explain: r`Vùng kết thúc của gene mang tín hiệu kết thúc phiên mã. Tín hiệu kết thúc dịch mã là codon kết thúc trên mRNA.`,
        },
        {
          text: r`Mọi gene đều mang thông tin mã hoá cho một chuỗi polypeptide.`,
          answer: false,
          explain: r`Có những gene mà sản phẩm cuối cùng là RNA, ví dụ gene quy định tRNA và rRNA. Chúng được phiên mã nhưng không được dịch mã.`,
        },
        {
          text: r`Sản phẩm của gene điều hoà kiểm soát hoạt động của gene khác.`,
          answer: true,
          explain: r`Đây là điểm phân biệt gene điều hoà với gene cấu trúc. Ví dụ: gene điều hoà của operon lac tạo ra protein ức chế.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`So sánh trình tự hệ gene của nhiều loài sinh vật với nhau có ý nghĩa trực tiếp nhất là`,
      options: [
        r`xác định quan hệ họ hàng giữa các loài.`,
        r`làm tăng số lượng gene của mỗi loài.`,
        r`biến gene phân mảnh thành gene không phân mảnh.`,
        r`làm cho hệ gene của các loài giống nhau hơn.`,
      ],
      answer: 0,
      explain: r`Các loài có họ hàng càng gần thì trình tự nucleotide càng giống nhau, nên so sánh hệ gene cho biết quan hệ họ hàng. Giải trình tự chỉ đọc thông tin, không làm thay đổi hệ gene của sinh vật.`,
    },
    {
      kind: "tf",
      q: r`Bảng dưới đây cho số liệu giả định về hệ gene của ba loài: X là một vi khuẩn, Y là một nấm đơn bào, Z là một động vật có xương sống.`,
      table: {
        head: ["Loài", "X", "Y", "Z"],
        rows: [
          ["Kích thước hệ gene (triệu cặp nucleotide)", "5", "12", "2400"],
          ["Số gene mã hoá protein", "4500", "6000", "21 000"],
        ],
      },
      statements: [
        {
          text: r`Hệ gene của loài Z lớn gấp 200 lần hệ gene của loài Y.`,
          answer: true,
          explain: r`$\dfrac{2400}{12} = 200$.`,
        },
        {
          text: r`Ở loài X, trung bình khoảng $1100$ cặp nucleotide có một gene; ở loài Z, trung bình khoảng $114\,000$ cặp nucleotide mới có một gene.`,
          answer: true,
          steps: [
            r`Loài X: $\dfrac{5\,000\,000}{4500} \approx 1111$ cặp nucleotide cho một gene.`,
            r`Loài Z: $\dfrac{2\,400\,000\,000}{21\,000} \approx 114\,286$ cặp nucleotide cho một gene.`,
            r`Hai con số trong phát biểu đều đúng (đã làm tròn).`,
          ],
        },
        {
          text: r`Loài có hệ gene lớn nhất cũng là loài có mật độ gene (số gene trên một triệu cặp nucleotide) cao nhất.`,
          answer: false,
          steps: [
            r`Loài X: $\dfrac{4500}{5} = 900$ gene trên một triệu cặp nucleotide.`,
            r`Loài Y: $\dfrac{6000}{12} = 500$. Loài Z: $\dfrac{21\,000}{2400} = 8{,}75$.`,
            r`Loài Z có hệ gene lớn nhất nhưng mật độ gene thấp nhất.`,
          ],
        },
        {
          text: r`Số liệu cho thấy kích thước hệ gene tăng bao nhiêu lần thì số gene cũng tăng bấy nhiêu lần.`,
          answer: false,
          explain: r`Từ Y sang Z, hệ gene lớn gấp 200 lần nhưng số gene chỉ gấp $\dfrac{21\,000}{6000} = 3{,}5$ lần. Kích thước hệ gene không tỉ lệ với số gene.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Vùng mã hoá của một gene phân mảnh dài $5100$ cặp nucleotide, gồm 4 exon, mỗi exon dài $300$ cặp nucleotide; phần còn lại là các intron. Các intron chiếm bao nhiêu phần trăm chiều dài vùng mã hoá? (Làm tròn đến hàng đơn vị.)`,
      answer: "76",
      steps: [
        r`Tổng chiều dài các exon: $4 \cdot 300 = 1200$ cặp nucleotide.`,
        r`Tổng chiều dài các intron: $5100 - 1200 = 3900$ cặp nucleotide.`,
        r`Tỉ lệ: $\dfrac{3900}{5100} \approx 0{,}7647 = 76{,}47\%$.`,
        r`Làm tròn đến hàng đơn vị: $76\%$.`,
      ],
    },
  ],
};
