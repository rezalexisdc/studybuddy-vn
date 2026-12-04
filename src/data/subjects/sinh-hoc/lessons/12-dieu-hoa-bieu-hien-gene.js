// Sinh học 12, chương 1 (Di truyền phân tử): Điều hoà biểu hiện gene: operon lac.
const r = String.raw;

const operonMap = `<svg viewBox="0 0 360 110" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.5">
<rect x="10" y="36" width="50" height="28"/>
<line x1="60" y1="50" x2="105" y2="50" stroke-dasharray="4 4"/>
<rect x="105" y="36" width="35" height="28"/>
<rect x="140" y="36" width="35" height="28"/>
<rect x="175" y="36" width="65" height="28"/>
<rect x="240" y="36" width="55" height="28"/>
<rect x="295" y="36" width="55" height="28"/>
<polyline points="105,72 105,78 350,78 350,72"/>
<polyline points="175,28 175,22 350,22 350,28"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="35" y="55">lacI</text><text x="122.500" y="55">P</text><text x="157.500" y="55">O</text><text x="207.500" y="55">lacZ</text><text x="267.500" y="55">lacY</text><text x="322.500" y="55">lacA</text>
<text x="44" y="84">Gene điều hoà</text>
<text x="227.500" y="96">Operon lac</text>
<text x="262.500" y="15">Ba gene cấu trúc</text>
</g>
</svg>`;

export default {
  title: "Điều hoà biểu hiện gene: operon lac",
  goals: [
    r`Kể được các thành phần của operon lac ở vi khuẩn E. coli và vai trò của gene điều hoà lacI.`,
    r`Giải thích được vì sao operon lac "đóng" khi không có lactose và "mở" khi có lactose.`,
    r`Suy luận được hậu quả khi đột biến xảy ra ở gene điều hoà, vùng khởi động, vùng vận hành hoặc gene cấu trúc.`,
    r`Nêu được ý nghĩa và một số ứng dụng của điều hoà biểu hiện gene.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao tế bào phải điều hoà biểu hiện gene?" },
    {
      type: "text",
      text: r`Tế bào có rất nhiều gene, nhưng không phải lúc nào cũng cần sản phẩm của tất cả các gene. Tổng hợp RNA và protein tốn nhiều năng lượng và nguyên liệu. Vì vậy tế bào chỉ "bật" gene nào đang cần và "tắt" gene chưa cần.`,
    },
    {
      type: "key",
      title: "Điều hoà biểu hiện gene",
      text: r`Là quá trình điều khiển lượng sản phẩm (RNA, protein) mà gene tạo ra, sao cho đúng lúc, đúng nơi và đúng lượng tế bào cần. Ở vi khuẩn, điều hoà chủ yếu diễn ra ở giai đoạn phiên mã.`,
    },
    {
      type: "text",
      text: r`Ví dụ kinh điển là operon lac của vi khuẩn E. coli, do Jacob và Monod phát hiện. Vi khuẩn này chỉ tạo các enzyme phân giải đường lactose khi môi trường có lactose.`,
    },

    { type: "heading", text: "Cấu trúc của operon lac" },
    {
      type: "text",
      text: r`Operon là một cụm gene cấu trúc nằm liền nhau trên DNA, có chung một vùng điều khiển và được phiên mã cùng nhau thành một phân tử mRNA. Operon lac gồm ba phần, xếp theo thứ tự như hình dưới.`,
    },
    { type: "figure", svg: operonMap, caption: r`Sơ đồ operon lac và gene điều hoà lacI (không vẽ theo tỉ lệ). Gene lacI nằm ngoài operon.` },
    {
      type: "list",
      items: [
        r`Vùng khởi động P (promoter): nơi enzyme RNA polymerase bám vào để bắt đầu phiên mã.`,
        r`Vùng vận hành O (operator): nơi protein ức chế có thể bám vào. Khi protein ức chế bám ở đây, RNA polymerase không phiên mã được các gene cấu trúc.`,
        r`Ba gene cấu trúc lacZ, lacY, lacA: mã hoá ba protein giúp vi khuẩn lấy lactose từ môi trường vào tế bào và phân giải lactose. Trong đó lacZ mã hoá enzyme β-galactosidase cắt lactose thành glucose và galactose, lacY mã hoá permease đưa lactose qua màng vào tế bào, lacA mã hoá transacetylase.`,
      ],
    },
    {
      type: "key",
      title: "Gene điều hoà lacI không thuộc operon",
      text: r`Gene lacI nằm phía trước operon, có vùng khởi động riêng và luôn được phiên mã ở mức thấp, dù có lactose hay không. Sản phẩm của nó là protein ức chế. Operon lac chỉ gồm P, O và ba gene cấu trúc lacZ, lacY, lacA.`,
    },

    { type: "heading", text: "Operon lac hoạt động thế nào?" },
    {
      type: "text",
      text: r`Khi môi trường không có lactose, protein ức chế bám chặt vào vùng vận hành O. RNA polymerase bị chặn nên ba gene cấu trúc không được phiên mã. Tế bào không tốn năng lượng tạo các enzyme chưa dùng đến.`,
    },
    {
      type: "text",
      text: r`Khi môi trường có lactose, một ít lactose vào tế bào được chuyển thành allolactose. Đây là chất cảm ứng: nó gắn vào protein ức chế, làm protein này đổi hình dạng và không bám được vào O nữa. RNA polymerase bám vào P và phiên mã ba gene cấu trúc thành một phân tử mRNA. Ribosome dịch mã mRNA này thành ba loại protein riêng biệt.`,
    },
    {
      type: "text",
      text: r`Khi lactose bị phân giải hết, không còn chất cảm ứng. Protein ức chế trở lại hình dạng cũ, bám vào O và operon lại "đóng".`,
    },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Không có lactose", "Có lactose"],
        rows: [
          ["Gene lacI", "Vẫn tạo protein ức chế", "Vẫn tạo protein ức chế"],
          ["Protein ức chế", "Bám vào vùng vận hành O", "Bị chất cảm ứng gắn vào, không bám được vào O"],
          ["RNA polymerase", "Không phiên mã được các gene cấu trúc", "Phiên mã lacZ, lacY, lacA thành một mRNA"],
          ["Enzyme phân giải lactose", "Không được tạo ra", "Được tạo ra"],
        ],
      },
    },
    {
      type: "key",
      title: "Ghi nhớ nhanh",
      text: r`Protein ức chế là "cái khoá", vùng vận hành O là "ổ khoá", lactose (qua chất cảm ứng allolactose) là thứ "gỡ khoá". Không có lactose: khoá cài, operon đóng. Có lactose: khoá bị gỡ, operon mở.`,
    },

    { type: "heading", text: "Suy luận về các thể đột biến" },
    {
      type: "text",
      text: r`Đề thi tốt nghiệp hay hỏi: nếu một thành phần bị đột biến thì operon còn hoạt động bình thường không? Cách làm là hỏi lần lượt hai câu: protein ức chế có còn bám được vào O không, và RNA polymerase có còn bám được vào P không.`,
    },
    {
      type: "table",
      table: {
        head: ["Vị trí đột biến", "Điều xảy ra", "Kết quả"],
        rows: [
          ["Gene lacI (protein ức chế mất chức năng)", "Không còn gì bám vào O", "Các gene cấu trúc được phiên mã cả khi không có lactose"],
          ["Vùng vận hành O (protein ức chế không bám được)", "O luôn trống", "Các gene cấu trúc được phiên mã cả khi không có lactose"],
          ["Vùng khởi động P (RNA polymerase không bám được)", "Không khởi đầu được phiên mã", "Không gene cấu trúc nào được phiên mã, dù có lactose"],
          ["Một gene cấu trúc, ví dụ lacA", "Chỉ protein của gene đó bị thay đổi", "Hai gene cấu trúc còn lại vẫn cho sản phẩm bình thường"],
        ],
      },
    },
    {
      type: "example",
      q: r`Nuôi ba chủng E. coli trong môi trường không có lactose và môi trường có lactose, rồi kiểm tra xem tế bào có tạo mRNA của operon lac hay không. Chủng 1 chỉ tạo mRNA khi có lactose. Chủng 2 tạo mRNA trong cả hai môi trường. Chủng 3 không tạo mRNA trong cả hai môi trường. Biết chủng 2 và chủng 3 mỗi chủng chỉ mang một đột biến ở lacI, P hoặc O. Đột biến của mỗi chủng có thể nằm ở đâu?`,
      steps: [
        r`Chủng 1 đóng khi không có lactose, mở khi có lactose: đây là chủng bình thường.`,
        r`Chủng 2 luôn mở, nghĩa là không có protein ức chế nào bám được vào O, kể cả khi không có lactose.`,
        r`Có hai cách dẫn đến điều đó: đột biến ở lacI làm protein ức chế mất chức năng, hoặc đột biến ở O làm protein ức chế không nhận ra O.`,
        r`Chủng 3 luôn đóng, kể cả khi có lactose. Cách thứ nhất: đột biến ở P làm RNA polymerase không bám được nên không phiên mã.`,
        r`Cách thứ hai cho chủng 3: đột biến ở lacI làm protein ức chế không gắn được chất cảm ứng, nên nó bám mãi vào O.`,
        r`Kết luận: chủng 2 đột biến ở lacI (mất chức năng) hoặc ở O; chủng 3 đột biến ở P hoặc ở lacI (protein ức chế không gắn được chất cảm ứng).`,
      ],
    },

    { type: "heading", text: "Ý nghĩa và ứng dụng" },
    {
      type: "list",
      items: [
        r`Với vi khuẩn: chỉ tạo enzyme khi cần, nhờ đó tiết kiệm năng lượng và thích ứng nhanh khi nguồn thức ăn thay đổi.`,
        r`Với sinh vật đa bào: mọi tế bào của cơ thể có cùng hệ gene, nhưng mỗi loại tế bào chỉ biểu hiện một số gene nhất định. Nhờ vậy tế bào biệt hoá thành tế bào cơ, tế bào thần kinh, tế bào máu... và cơ thể phát triển đúng theo từng giai đoạn.`,
        r`Điều hoà biểu hiện gene bị rối loạn có thể gây bệnh, ví dụ gene điều khiển phân bào hoạt động quá mức có thể dẫn đến ung thư.`,
        r`Ứng dụng: trong công nghệ sinh học, người ta gắn gene cần biểu hiện sau một vùng khởi động có thể bật, tắt theo ý muốn để vi khuẩn chỉ tổng hợp protein mong muốn vào đúng thời điểm. Trong y học, người ta nghiên cứu các thuốc ức chế sự biểu hiện của gene gây bệnh. Trong nông nghiệp, có thể điều khiển thời điểm ra hoa, chín quả của cây trồng.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Gene điều hoà lacI không nằm trong operon và không cần lactose mới hoạt động. Nó tạo protein ức chế trong cả hai trường hợp.`,
        r`Chất cảm ứng gắn vào protein ức chế, không gắn vào vùng vận hành O hay vùng khởi động P.`,
        r`RNA polymerase bám vào P, protein ức chế bám vào O. Đừng đổi chỗ hai vùng này.`,
        r`Ba gene cấu trúc được phiên mã chung thành một mRNA, nhưng dịch mã cho ba chuỗi polypeptide khác nhau. Vì phiên mã chung nên số lần phiên mã của ba gene bằng nhau.`,
        r`Đột biến ở P, O hoặc lacI ảnh hưởng đến cả ba gene cấu trúc. Đột biến trong một gene cấu trúc thường chỉ làm thay đổi protein của riêng gene đó.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thành phần nào sau đây không thuộc operon lac của vi khuẩn E. coli?`,
      options: [r`Vùng khởi động P.`, r`Vùng vận hành O.`, r`Gene điều hoà lacI.`, r`Gene cấu trúc lacY.`],
      answer: 2,
      explain: r`Operon lac gồm vùng khởi động P, vùng vận hành O và ba gene cấu trúc lacZ, lacY, lacA. Gene điều hoà lacI nằm ngoài operon, có vùng khởi động riêng.`,
    },
    {
      kind: "choice",
      q: r`Khi môi trường không có lactose, các gene cấu trúc của operon lac không được phiên mã vì`,
      options: [
        r`protein ức chế bám vào vùng vận hành O, cản trở RNA polymerase.`,
        r`gene điều hoà lacI ngừng hoạt động.`,
        r`RNA polymerase bị phân huỷ.`,
        r`chất cảm ứng bám vào vùng khởi động P.`,
      ],
      answer: 0,
      explain: r`Không có lactose thì không có chất cảm ứng, protein ức chế giữ nguyên hình dạng và bám vào O nên RNA polymerase không phiên mã được. Gene lacI vẫn hoạt động bình thường, chính nó tạo ra protein ức chế.`,
    },
    {
      kind: "tf",
      q: r`Xét operon lac ở một chủng E. coli bình thường.`,
      statements: [
        {
          text: r`Gene điều hoà lacI chỉ được phiên mã khi môi trường có lactose.`,
          answer: false,
          explain: r`Gene lacI được phiên mã cả khi có và không có lactose. Lactose chỉ quyết định protein ức chế có bám được vào O hay không.`,
        },
        {
          text: r`Khi có lactose, chất cảm ứng gắn vào protein ức chế làm protein này không bám được vào vùng vận hành.`,
          answer: true,
          explain: r`Chất cảm ứng làm protein ức chế đổi hình dạng nên nó rời khỏi vùng vận hành O, operon mở.`,
        },
        {
          text: r`Trong một tế bào, nếu gene lacZ được phiên mã 20 lần thì gene lacA cũng được phiên mã 20 lần.`,
          answer: true,
          explain: r`Ba gene cấu trúc dùng chung một vùng khởi động và được phiên mã chung thành một phân tử mRNA, nên số lần phiên mã bằng nhau.`,
        },
        {
          text: r`Ba gene lacZ, lacY, lacA được dịch mã thành một chuỗi polypeptide duy nhất, sau đó chuỗi này bị cắt làm ba.`,
          answer: false,
          explain: r`Trên phân tử mRNA chung, mỗi gene có codon mở đầu và codon kết thúc riêng. Ribosome dịch mã từng đoạn thành ba chuỗi polypeptide riêng biệt.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh tìm hiểu bốn chủng E. coli. Mỗi chủng đột biến chỉ khác chủng bình thường ở một điểm như trong bảng.`,
      table: {
        head: ["Chủng", "Đặc điểm"],
        rows: [
          ["K", "Bình thường"],
          ["L", "Vùng khởi động P của operon lac bị đột biến, RNA polymerase không bám vào được"],
          ["M", "Vùng vận hành O bị đột biến, protein ức chế không bám vào được"],
          ["N", "Gene lacA bị đột biến, protein do lacA mã hoá mất chức năng"],
        ],
      },
      statements: [
        {
          text: r`Chủng L không tạo được enzyme β-galactosidase dù môi trường có lactose.`,
          answer: true,
          explain: r`RNA polymerase không bám được vào P thì cả ba gene cấu trúc, trong đó có lacZ, đều không được phiên mã.`,
        },
        {
          text: r`Chủng M chỉ phiên mã các gene cấu trúc khi môi trường có lactose.`,
          answer: false,
          explain: r`Protein ức chế không bám được vào O nên operon luôn mở. Chủng M phiên mã các gene cấu trúc cả khi không có lactose.`,
        },
        {
          text: r`Khi không có lactose, chủng M lãng phí năng lượng hơn chủng K.`,
          answer: true,
          explain: r`Chủng M vẫn tạo mRNA và các enzyme phân giải lactose dù không có lactose để dùng. Chủng K thì đóng operon nên không tốn năng lượng cho việc này.`,
        },
        {
          text: r`Khi có lactose, chủng N vẫn phiên mã gene lacZ và lacY.`,
          answer: true,
          explain: r`Đột biến nằm trong gene lacA, không ảnh hưởng đến P, O hay protein ức chế. Operon vẫn mở khi có lactose và cả ba gene vẫn được phiên mã; chỉ protein của lacA bị hỏng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Có 5 chủng E. coli: (1) chủng bình thường; (2) chủng có gene lacI đột biến làm protein ức chế mất khả năng bám vào vùng vận hành; (3) chủng có vùng vận hành O đột biến làm protein ức chế không bám vào được; (4) chủng có vùng khởi động P của operon đột biến làm RNA polymerase không bám vào được; (5) chủng có gene lacI đột biến làm protein ức chế không gắn được chất cảm ứng nhưng vẫn bám được vào vùng vận hành. Nuôi cả 5 chủng trong môi trường không có lactose. Có bao nhiêu chủng phiên mã các gene cấu trúc của operon lac?`,
      answer: "2",
      steps: [
        r`Không có lactose thì operon chỉ mở nếu protein ức chế không bám được vào O, đồng thời RNA polymerase vẫn bám được vào P.`,
        r`Chủng (1): protein ức chế bám vào O, operon đóng.`,
        r`Chủng (2) và (3): protein ức chế không bám được vào O, operon luôn mở. Hai chủng này có phiên mã.`,
        r`Chủng (4): RNA polymerase không bám được vào P nên không phiên mã.`,
        r`Chủng (5): protein ức chế vẫn bám vào O nên operon đóng.`,
        r`Vậy có 2 chủng phiên mã các gene cấu trúc.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tế bào cơ và tế bào thần kinh của cùng một người có hình dạng và chức năng rất khác nhau. Nguyên nhân chủ yếu là`,
      options: [
        r`hai loại tế bào có số lượng nhiễm sắc thể khác nhau.`,
        r`hai loại tế bào dùng hai bảng mã di truyền khác nhau.`,
        r`tế bào thần kinh đã mất các gene quy định protein của cơ.`,
        r`mỗi loại tế bào biểu hiện một nhóm gene khác nhau.`,
      ],
      answer: 3,
      explain: r`Các tế bào sinh dưỡng của một cơ thể đều sinh ra từ hợp tử qua nguyên phân nên có cùng hệ gene. Chúng khác nhau vì điều hoà biểu hiện gene làm mỗi loại tế bào chỉ bật một số gene nhất định.`,
    },
  ],
};
