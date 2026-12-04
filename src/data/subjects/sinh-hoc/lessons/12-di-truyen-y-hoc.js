// Sinh học 12, chương 4 (Di truyền quần thể và di truyền học người): Di truyền y học, tư vấn di truyền, liệu pháp gene.
const r = String.raw;

export default {
  title: "Di truyền y học, tư vấn di truyền và liệu pháp gene",
  goals: [
    r`Kể được một số bệnh, tật di truyền ở người do đột biến gene và đột biến nhiễm sắc thể, và nêu được nguyên nhân của chúng.`,
    r`Trình bày được tư vấn di truyền, sàng lọc trước sinh và tính được xác suất sinh con mắc bệnh trong các tình huống tư vấn đơn giản.`,
    r`Nêu được ý tưởng của liệu pháp gene và một số vấn đề đạo đức khi ứng dụng di truyền học vào con người.`,
  ],
  blocks: [
    { type: "heading", text: "Bệnh, tật di truyền ở người" },
    {
      type: "text",
      text: r`Di truyền y học nghiên cứu nguyên nhân, cơ chế gây bệnh di truyền ở người và cách chẩn đoán, phòng ngừa, chữa trị. Bệnh di truyền được chia theo loại đột biến gây ra nó.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại đột biến", "Ví dụ", "Nguyên nhân"],
        rows: [
          ["Đột biến gene", "Phenylketonuria (PKU)", "Allele lặn trên nhiễm sắc thể thường làm hỏng enzyme chuyển phenylalanine thành tyrosine; phenylalanine tích tụ, gây hại hệ thần kinh"],
          ["Đột biến gene", "Thiếu máu hồng cầu hình liềm", r`Đột biến thay một cặp nucleotide trong gene chuỗi $\beta$ của hemoglobin, làm amino acid glutamic acid đổi thành valine`],
          ["Đột biến gene", "Máu khó đông, mù màu đỏ - lục", "Allele lặn trên vùng không tương đồng của nhiễm sắc thể X; gặp nhiều ở nam"],
          ["Đột biến số lượng nhiễm sắc thể", "Down", "Ba nhiễm sắc thể số 21 (thể ba); nguy cơ tăng theo tuổi mẹ"],
          ["Đột biến số lượng nhiễm sắc thể", "Turner", "Chỉ có một nhiễm sắc thể X (XO), nữ"],
          ["Đột biến số lượng nhiễm sắc thể", "Klinefelter", "XXY, nam"],
          ["Đột biến cấu trúc nhiễm sắc thể", "Hội chứng tiếng mèo kêu", "Mất đoạn trên vai ngắn nhiễm sắc thể số 5"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ung thư cũng liên quan đến đột biến: các gene điều khiển chu kì tế bào (gene tiền ung thư, gene ức chế khối u) bị đột biến làm tế bào phân chia không kiểm soát, tạo khối u và có thể di căn. Phần lớn đột biến gây ung thư phát sinh trong tế bào sinh dưỡng nên không di truyền cho con.`,
    },
    {
      type: "text",
      text: r`Với PKU, nếu phát hiện sớm sau sinh và cho trẻ ăn chế độ ít phenylalanine thì trẻ phát triển gần như bình thường. Ví dụ này cho thấy kiểu hình là kết quả của kiểu gene và môi trường: chữa bệnh di truyền không nhất thiết phải sửa gene.`,
    },
    { type: "heading", text: "Tư vấn di truyền và sàng lọc trước sinh" },
    {
      type: "list",
      items: [
        r`Tư vấn di truyền: dựa vào phả hệ của gia đình và các xét nghiệm, chuyên gia tính xác suất sinh con mắc bệnh và giúp cặp vợ chồng có quyết định phù hợp.`,
        r`Sàng lọc trước sinh: xét nghiệm máu mẹ, siêu âm thai; khi có nguy cơ cao thì chọc dò dịch ối hoặc sinh thiết tua nhau thai để lấy tế bào của thai, làm tiêu bản nhiễm sắc thể hoặc phân tích DNA.`,
        r`Sàng lọc sơ sinh: lấy máu gót chân trẻ để phát hiện sớm một số bệnh như PKU, suy giáp bẩm sinh.`,
        r`Không kết hôn gần (trong phạm vi ba đời) để giảm nguy cơ con nhận hai allele lặn gây bệnh giống nhau từ một tổ tiên chung.`,
      ],
    },
    {
      type: "key",
      title: "Tính xác suất khi tư vấn",
      text: r`Người bình thường có anh, chị, em ruột bị bệnh lặn trên nhiễm sắc thể thường, bố mẹ bình thường: bố mẹ đều là $Aa$, nên người đó là $AA$ với xác suất $\dfrac{1}{3}$ và $Aa$ với xác suất $\dfrac{2}{3}$ (không phải $\dfrac{1}{2}$), vì đã biết người đó không bị bệnh.`,
    },
    {
      type: "example",
      q: r`Bệnh PKU do allele lặn $a$ trên nhiễm sắc thể thường quy định. Một cặp vợ chồng đều bình thường; người vợ có em trai bị PKU, người chồng có chị gái bị PKU; bố mẹ của cả hai người đều bình thường. Tính xác suất đứa con đầu lòng của họ bị PKU.`,
      steps: [
        r`Bố mẹ của vợ bình thường nhưng sinh con bị bệnh, nên đều là $Aa$. Vợ bình thường: $\dfrac{1}{3}AA : \dfrac{2}{3}Aa$. Chồng cũng vậy.`,
        r`Con chỉ bị bệnh khi cả bố và mẹ đều là $Aa$: xác suất $\dfrac{2}{3} \cdot \dfrac{2}{3} = \dfrac{4}{9}$.`,
        r`Khi đó $Aa \times Aa$ cho con $aa$ với xác suất $\dfrac{1}{4}$.`,
        r`Xác suất con đầu lòng bị PKU $= \dfrac{4}{9} \cdot \dfrac{1}{4} = \dfrac{1}{9} \approx 11{,}1\%$.`,
      ],
    },
    { type: "heading", text: "Liệu pháp gene và vấn đề đạo đức" },
    {
      type: "text",
      text: r`Liệu pháp gene là chữa bệnh bằng cách đưa gene lành vào tế bào của người bệnh để thay thế chức năng của gene đột biến, hoặc làm bất hoạt gene gây hại. Thường dùng virus đã được làm mất khả năng gây bệnh làm thể truyền. Ví dụ: lấy tế bào gốc tạo máu của bệnh nhân, đưa gene lành vào, rồi truyền lại cho bệnh nhân. Hiện nay liệu pháp gene chủ yếu tác động lên tế bào sinh dưỡng, nên gene sửa không truyền cho con.`,
    },
    {
      type: "list",
      items: [
        r`Khó khăn: đưa gene vào đúng tế bào, đúng vị trí trong hệ gene; virus có thể gây phản ứng miễn dịch hoặc chèn gene vào làm hỏng gene khác.`,
        r`Vấn đề đạo đức: bảo mật thông tin di truyền cá nhân, tránh phân biệt đối xử khi xin việc, mua bảo hiểm; không chọn giới tính thai nhi; cân nhắc việc chỉnh sửa gene ở phôi người vì thay đổi sẽ truyền cho các thế hệ sau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Người mắc hội chứng Down có đặc điểm bộ nhiễm sắc thể là`,
      options: [r`có 3 nhiễm sắc thể số 21.`, r`chỉ có một nhiễm sắc thể X.`, r`có nhiễm sắc thể giới tính XXY.`, r`mất đoạn nhiễm sắc thể số 5.`],
      answer: 0,
      explain: r`Hội chứng Down là thể ba nhiễm sắc thể số 21 ($2n + 1 = 47$). XO là Turner, XXY là Klinefelter, mất đoạn nhiễm sắc thể số 5 là hội chứng tiếng mèo kêu.`,
    },
    {
      kind: "choice",
      q: r`Bệnh nào sau đây do đột biến gene lặn trên nhiễm sắc thể thường gây ra?`,
      options: [r`Máu khó đông.`, r`Hội chứng Turner.`, r`Phenylketonuria.`, r`Hội chứng Klinefelter.`],
      answer: 2,
      explain: r`Phenylketonuria (PKU) do allele lặn trên nhiễm sắc thể thường. Máu khó đông do gene lặn trên X; Turner và Klinefelter do đột biến số lượng nhiễm sắc thể giới tính.`,
    },
    {
      kind: "tf",
      q: r`Bàn về các bệnh di truyền và cách phòng ngừa ở người.`,
      statements: [
        {
          text: r`Chọc dò dịch ối có thể giúp phát hiện thai mắc hội chứng Down.`,
          answer: true,
          explain: r`Tế bào thai trong dịch ối được nuôi và làm tiêu bản nhiễm sắc thể; nếu thấy 3 nhiễm sắc thể số 21 thì thai mắc hội chứng Down.`,
        },
        {
          text: r`Mọi đột biến gây ung thư đều di truyền cho thế hệ sau.`,
          answer: false,
          explain: r`Phần lớn đột biến gây ung thư phát sinh ở tế bào sinh dưỡng, không có trong giao tử nên không truyền cho con.`,
        },
        {
          text: r`Trẻ mắc PKU được phát hiện sớm và ăn chế độ hạn chế phenylalanine có thể phát triển gần như bình thường.`,
          answer: true,
          explain: r`Hạn chế phenylalanine trong khẩu phần giúp tránh tích tụ chất này, nên hệ thần kinh không bị tổn thương dù kiểu gene vẫn là $aa$.`,
        },
        {
          text: r`Liệu pháp gene trên tế bào sinh dưỡng của bệnh nhân làm cho con của họ không còn nhận allele gây bệnh.`,
          answer: false,
          explain: r`Tế bào sinh dục của bệnh nhân không được sửa, nên allele gây bệnh vẫn có thể truyền cho con.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Bệnh PKU do allele lặn trên nhiễm sắc thể thường quy định. Một cặp vợ chồng đều bình thường; mỗi người có một anh hoặc em ruột bị PKU; bố mẹ của cả hai người đều bình thường. Xác suất để đứa con đầu lòng của họ không mang allele gây bệnh là bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,44",
      steps: [
        r`Mỗi người: $\dfrac{1}{3}AA : \dfrac{2}{3}Aa$.`,
        r`Tỉ lệ giao tử $A$ của mỗi người $= \dfrac{1}{3} \cdot 1 + \dfrac{2}{3} \cdot \dfrac{1}{2} = \dfrac{2}{3}$.`,
        r`Con $AA$ cần nhận $A$ từ cả bố và mẹ: $\dfrac{2}{3} \cdot \dfrac{2}{3} = \dfrac{4}{9}$.`,
        r`$\dfrac{4}{9} \approx 0{,}44$.`,
      ],
    },
    {
      kind: "short",
      q: r`Bệnh máu khó đông do allele lặn trên vùng không tương đồng của nhiễm sắc thể X quy định. Một người phụ nữ bình thường có em trai bị máu khó đông, bố mẹ cô đều bình thường. Cô lấy một người chồng bình thường. Xác suất để đứa con đầu lòng của họ là con trai bị máu khó đông là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)`,
      answer: "12,5",
      steps: [
        r`Bố cô bình thường ($X^HY$), em trai bị bệnh ($X^hY$) nhận $X^h$ từ mẹ, nên mẹ cô là $X^HX^h$.`,
        r`Cô nhận $X^H$ từ bố, và $X^H$ hoặc $X^h$ từ mẹ: cô là $X^HX^h$ với xác suất $\dfrac{1}{2}$.`,
        r`Nếu cô là $X^HX^h$, chồng $X^HY$: con trai bị bệnh ($X^hY$) chiếm $\dfrac{1}{4}$ số con.`,
        r`Xác suất $= \dfrac{1}{2} \cdot \dfrac{1}{4} = \dfrac{1}{8} = 12{,}5\%$.`,
      ],
    },
  ],
};
