// Sinh học 12, chương 3 (Kiểu gene, môi trường và chọn giống): Mối quan hệ giữa kiểu gene, môi trường và kiểu hình.
const r = String.raw;

const normGraph = `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="50" y1="180" x2="345" y2="180" stroke-width="1.5"/>
<line x1="50" y1="180" x2="50" y2="12" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="50" y1="140" x2="340" y2="140"/><line x1="50" y1="100" x2="340" y2="100"/><line x1="50" y1="60" x2="340" y2="60"/><line x1="50" y1="20" x2="340" y2="20"/></g>
<g stroke="none" text-anchor="end"><text x="44" y="184">0</text><text x="44" y="144">2</text><text x="44" y="104">4</text><text x="44" y="64">6</text><text x="44" y="24">8</text></g>
<g stroke="none" text-anchor="middle"><text x="100" y="196">Ít phân</text><text x="200" y="196">Vừa</text><text x="300" y="196">Nhiều phân</text><text x="200" y="216">Lượng phân bón</text></g>
<text x="14" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 14 100)">Năng suất (tấn/ha)</text>
<polyline fill="none" stroke-width="2" points="100,120 200,80 300,40"/>
<g stroke="none"><circle cx="100" cy="120" r="4"/><circle cx="200" cy="80" r="4"/><circle cx="300" cy="40" r="4"/></g>
<polyline fill="none" stroke-width="2" stroke-dasharray="6 4" points="100,100 200,90 300,80"/>
<g fill="none" stroke-width="1.5"><circle cx="100" cy="100" r="4"/><circle cx="200" cy="90" r="4"/><circle cx="300" cy="80" r="4"/></g>
<g stroke="none"><text x="290" y="30" text-anchor="end">Giống A</text><text x="290" y="98" text-anchor="end">Giống B</text></g>
</svg>`;

export default {
  title: "Mối quan hệ giữa kiểu gene, môi trường và kiểu hình",
  goals: [
    r`Giải thích được vì sao kiểu hình là kết quả của sự tương tác giữa kiểu gene và môi trường.`,
    r`Phân biệt được thường biến (sự mềm dẻo kiểu hình) với đột biến, và nêu được mức phản ứng là gì.`,
    r`Đọc được bảng số liệu, đồ thị về mức phản ứng của các giống.`,
    r`Vận dụng được quan hệ "giống, kĩ thuật, năng suất" trong trồng trọt và chăn nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "Kiểu gene không quyết định một mình" },
    {
      type: "text",
      text: r`Bố mẹ không truyền cho con một tính trạng có sẵn. Bố mẹ chỉ truyền cho con các allele, tức là một kiểu gene. Kiểu gene đó biểu hiện thành kiểu hình như thế nào còn tuỳ vào môi trường mà cơ thể sống.`,
    },
    {
      type: "text",
      text: r`Lí do: gene quy định protein (thường là enzyme), còn enzyme chỉ làm việc tốt trong những điều kiện nhất định về nhiệt độ, độ pH, chất dinh dưỡng. Môi trường thay đổi thì hoạt động của gene hoặc của sản phẩm của gene thay đổi, kéo theo kiểu hình thay đổi.`,
    },
    {
      type: "key",
      title: "Kiểu hình là kết quả của tương tác",
      text: r`Kiểu hình là kết quả của sự tương tác giữa kiểu gene và môi trường. Cùng một kiểu gene, ở các môi trường khác nhau có thể cho các kiểu hình khác nhau.`,
    },
    { type: "heading", text: "Ba ví dụ kinh điển" },
    {
      type: "list",
      items: [
        r`Thỏ Himalaya: toàn thân lông trắng, riêng tai, mũi, bàn chân và đuôi có lông đen. Mọi tế bào của thỏ đều có cùng kiểu gene. Enzyme tham gia tổng hợp sắc tố melanin của giống thỏ này chỉ hoạt động ở nhiệt độ thấp, nên chỉ những phần đầu mút của cơ thể (lạnh hơn) mới có lông đen.`,
        r`Hoa cẩm tú cầu: các cây cùng kiểu gene trồng ở đất có độ pH khác nhau cho hoa có màu khác nhau (ví dụ xanh lam ở đất chua, hồng ở đất kiềm).`,
        r`Bệnh phenylketonuria ở người: người mang kiểu gene bệnh thiếu enzyme chuyển hoá amino acid phenylalanine. Nếu được phát hiện sớm và ăn theo chế độ ít phenylalanine thì trẻ vẫn phát triển bình thường. Kiểu gene không đổi, nhưng môi trường (chế độ ăn) đã làm đổi kiểu hình.`,
      ],
    },
    {
      type: "example",
      q: r`Người ta cạo một mảng lông trắng trên lưng thỏ Himalaya rồi buộc một túi nước đá lên chỗ đó. Lông mọc lại ở chỗ này có màu đen. Hãy giải thích kết quả. Nếu sau đó bỏ túi đá và cạo lông lần nữa thì lông mọc lại có màu gì?`,
      steps: [
        r`Tế bào ở lưng và tế bào ở tai có cùng kiểu gene, nên đều có gene quy định enzyme tổng hợp melanin.`,
        r`Bình thường vùng lưng ấm, enzyme này không hoạt động, melanin không được tạo ra: lông trắng.`,
        r`Buộc túi đá làm nhiệt độ vùng da đó giảm xuống, enzyme hoạt động, melanin được tạo ra: lông mọc lại màu đen.`,
        r`Kiểu gene của thỏ không hề thay đổi, chỉ có môi trường (nhiệt độ) thay đổi. Đây là thường biến.`,
        r`Vì vậy khi bỏ túi đá và cạo lần nữa, vùng lưng ấm trở lại, lông mọc lại có màu trắng.`,
      ],
    },
    { type: "heading", text: "Thường biến (sự mềm dẻo kiểu hình)" },
    {
      type: "text",
      text: r`Hiện tượng một kiểu gene thay đổi kiểu hình trước các điều kiện môi trường khác nhau gọi là thường biến, hay sự mềm dẻo kiểu hình. Nhờ đó sinh vật thích nghi được khi môi trường thay đổi: cây rau mác mọc dưới nước có lá hình dải dài, mọc trên cạn có lá hình mũi mác.`,
    },
    {
      type: "key",
      title: "Thường biến",
      text: r`Thường biến là những biến đổi kiểu hình của cùng một kiểu gene, phát sinh trong đời cá thể do ảnh hưởng của môi trường. Thường biến không làm đổi kiểu gene nên không di truyền; nó xuất hiện đồng loạt, theo hướng xác định, ứng với điều kiện môi trường.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Thường biến", "Đột biến"],
        rows: [
          ["Vật chất di truyền", "Không đổi", "Bị biến đổi (gene hoặc nhiễm sắc thể)"],
          ["Di truyền", "Không di truyền", "Di truyền được"],
          ["Cách xuất hiện", "Đồng loạt, theo một hướng, ứng với môi trường", "Riêng lẻ ở từng cá thể, không định hướng"],
          ["Ý nghĩa", "Giúp cá thể thích nghi với môi trường thay đổi", "Nguyên liệu cho tiến hoá và chọn giống"],
        ],
      },
    },
    { type: "heading", text: "Mức phản ứng" },
    {
      type: "text",
      text: r`Một kiểu gene không thể cho mọi kiểu hình. Nó chỉ thay đổi kiểu hình trong một giới hạn nhất định. Tập hợp các kiểu hình của cùng một kiểu gene ứng với các môi trường khác nhau gọi là mức phản ứng của kiểu gene đó.`,
    },
    {
      type: "key",
      title: "Mức phản ứng do kiểu gene quy định",
      text: r`Mức phản ứng là tập hợp các kiểu hình của một kiểu gene tương ứng với các môi trường khác nhau. Mức phản ứng do kiểu gene quy định nên di truyền được. Từng kiểu hình cụ thể (từng thường biến) thì không di truyền.`,
    },
    {
      type: "list",
      items: [
        r`Tính trạng chất lượng (ví dụ tỉ lệ bơ trong sữa, màu hạt) thường có mức phản ứng hẹp: ít đổi theo môi trường.`,
        r`Tính trạng số lượng (ví dụ sản lượng sữa, khối lượng cơ thể, năng suất lúa) thường có mức phản ứng rộng: đổi nhiều theo chế độ chăm sóc.`,
        r`Muốn xác định mức phản ứng của một kiểu gene: tạo ra nhiều cá thể có cùng kiểu gene (giâm cành, nuôi cấy mô, dùng dòng thuần), rồi nuôi trồng chúng ở các môi trường khác nhau và theo dõi kiểu hình.`,
      ],
    },
    {
      type: "figure",
      svg: normGraph,
      caption: r`Năng suất của hai giống lúa thuần ở ba mức phân bón. Giống A (nét liền) đổi nhiều theo môi trường: mức phản ứng rộng. Giống B (nét đứt) đổi ít: mức phản ứng hẹp. Khi ít phân, giống B lại cho năng suất cao hơn.`,
    },
    {
      type: "example",
      q: r`Từ một cây dâu tây, người ta nhân giống vô tính thành 30 cây con rồi chia đều thành ba nhóm, trồng ở ba mức chiếu sáng khác nhau (các điều kiện khác như nhau). Kết quả ở bảng dưới. Vì sao phải nhân giống vô tính? Kết quả cho biết điều gì? Lấy cây con từ nhóm 2 đem trồng ở nơi chiếu sáng yếu thì khối lượng quả sẽ ra sao?`,
      table: {
        head: ["Nhóm", "Ánh sáng", "Khối lượng quả trung bình"],
        rows: [
          ["1", "Yếu", r`$9$ g`],
          ["2", "Vừa", r`$16$ g`],
          ["3", "Mạnh", r`$13$ g`],
        ],
      },
      steps: [
        r`Nhân giống vô tính tạo ra các cây con có cùng kiểu gene với cây mẹ. Như vậy mọi khác biệt về kiểu hình giữa ba nhóm chỉ có thể do môi trường.`,
        r`Ba nhóm cùng kiểu gene nhưng khối lượng quả khác nhau ($9$ g, $16$ g, $13$ g): cùng một kiểu gene cho các kiểu hình khác nhau ở các môi trường khác nhau.`,
        r`Ba giá trị này là một phần của mức phản ứng về khối lượng quả của kiểu gene đó. Khối lượng quả là tính trạng số lượng, chịu ảnh hưởng nhiều của môi trường.`,
        r`Ánh sáng vừa cho quả nặng nhất: không phải cứ tăng một nhân tố là kiểu hình tăng theo mãi.`,
        r`Khối lượng quả $16$ g của nhóm 2 là thường biến, không di truyền. Cây con lấy từ nhóm 2 vẫn mang kiểu gene cũ, nên trồng ở ánh sáng yếu sẽ cho quả khoảng $9$ g như nhóm 1.`,
      ],
    },
    { type: "heading", text: "Vận dụng trong trồng trọt, chăn nuôi" },
    {
      type: "text",
      text: r`Trong sản xuất, giống chính là kiểu gene, kĩ thuật chăm sóc là môi trường, còn năng suất là kiểu hình. Giống quy định giới hạn năng suất. Kĩ thuật quyết định năng suất cụ thể nằm ở đâu trong giới hạn đó.`,
    },
    {
      type: "list",
      items: [
        r`Giống tốt mà chăm sóc kém thì không đạt năng suất cao. Chăm sóc rất tốt cũng không thể vượt quá giới hạn của giống.`,
        r`Muốn vượt giới hạn năng suất của giống cũ thì phải đổi giống, tức là đổi kiểu gene.`,
        r`Mỗi giống hợp với một vùng, một mùa vụ. Cần chọn giống đúng với điều kiện của địa phương và chăm sóc đúng kĩ thuật.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Thường biến không di truyền, nhưng mức phản ứng thì di truyền (vì do kiểu gene quy định).`,
        r`Môi trường trong thường biến không làm đổi kiểu gene. Nếu vật chất di truyền bị biến đổi thì đó là đột biến.`,
        r`Muốn so sánh ảnh hưởng của môi trường thì các cá thể phải cùng kiểu gene. Muốn so sánh các giống thì phải trồng trong cùng một môi trường.`,
        r`Trong đề thi tốt nghiệp, phần này thường hỏi dạng nhận biết ví dụ về thường biến, hoặc cho bảng số liệu, đồ thị năng suất của vài giống ở các điều kiện khác nhau để nhận xét đúng sai.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các môi trường khác nhau được gọi là`,
      options: [r`thường biến.`, r`biến dị tổ hợp.`, r`mức phản ứng.`, r`đột biến.`],
      answer: 2,
      explain: r`Đó là định nghĩa mức phản ứng. Thường biến là từng biến đổi kiểu hình cụ thể của kiểu gene trước một môi trường, còn mức phản ứng là cả tập hợp các kiểu hình đó.`,
    },
    {
      kind: "choice",
      q: r`Hiện tượng nào sau đây là thường biến?`,
      options: [
        r`Cây rau mác mọc dưới nước có lá hình dải, mọc trên cạn có lá hình mũi mác.`,
        r`Trong một đàn chuột lông xám xuất hiện một con chuột bạch tạng do gene bị biến đổi.`,
        r`Một người có 47 nhiễm sắc thể trong tế bào do thừa một nhiễm sắc thể số 21.`,
        r`Bố mẹ đều có tóc xoăn sinh ra con có tóc thẳng.`,
      ],
      answer: 0,
      explain: r`Cây rau mác không đổi kiểu gene, chỉ đổi hình dạng lá theo môi trường nước hay cạn: đó là thường biến. Chuột bạch tạng là do đột biến gene, người thừa nhiễm sắc thể 21 là đột biến nhiễm sắc thể, con tóc thẳng của bố mẹ tóc xoăn là do tổ hợp lại các allele (biến dị tổ hợp).`,
    },
    {
      kind: "tf",
      q: r`Từ một cây cẩm tú cầu, người ta giâm cành tạo ra nhiều cây con. Một nửa số cây con trồng ở đất chua cho hoa màu xanh lam, nửa còn lại trồng ở đất kiềm cho hoa màu hồng.`,
      statements: [
        {
          text: r`Các cây con ở hai lô đất có kiểu gene giống nhau.`,
          answer: true,
          explain: r`Giâm cành là sinh sản vô tính, các cây con đều mang kiểu gene của cây mẹ.`,
        },
        {
          text: r`Hoa ở hai lô khác màu vì độ pH của đất đã làm biến đổi gene quy định màu hoa.`,
          answer: false,
          explain: r`Gene không bị biến đổi. Độ pH của đất chỉ ảnh hưởng đến sự biểu hiện màu sắc của sắc tố trong cánh hoa. Đây là thường biến.`,
        },
        {
          text: r`Hạt của cây hoa xanh lam, dù gieo ở đất nào, cũng mọc thành cây cho hoa xanh lam.`,
          answer: false,
          explain: r`Màu xanh lam ở đây là thường biến, không di truyền. Cây con sẽ có màu hoa tuỳ theo đất mà nó được trồng.`,
        },
        {
          text: r`Lấy cành của một cây đang cho hoa hồng đem giâm ở đất chua thì cây mới sẽ cho hoa xanh lam.`,
          answer: true,
          explain: r`Cành giâm vẫn mang kiểu gene cũ. Ở đất chua, kiểu gene này biểu hiện thành hoa xanh lam như các cây cùng kiểu gene ở lô đất chua.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Để xác định mức phản ứng của một kiểu gene ở cây trồng, cách làm nào sau đây đúng?`,
      options: [
        r`Trồng nhiều giống khác nhau trong cùng một điều kiện môi trường.`,
        r`Gây đột biến rồi trồng các cây đột biến trong cùng một điều kiện môi trường.`,
        r`Cho các cây giao phấn ngẫu nhiên rồi trồng đời con ở các môi trường khác nhau.`,
        r`Tạo các cây có cùng kiểu gene rồi trồng chúng ở các điều kiện môi trường khác nhau.`,
      ],
      answer: 3,
      explain: r`Mức phản ứng là của một kiểu gene, nên phải giữ nguyên kiểu gene (các cây cùng kiểu gene) và chỉ cho môi trường thay đổi. Trồng nhiều giống trong cùng một môi trường là để so sánh các giống với nhau.`,
    },
    {
      kind: "tf",
      q: r`Hai giống lúa thuần chủng X và Y được trồng trên ba ruộng có chế độ chăm sóc khác nhau. Năng suất (tấn/ha) như bảng sau.`,
      table: {
        head: ["Giống", "Chăm sóc kém", "Chăm sóc vừa", "Chăm sóc tốt"],
        rows: [
          ["X", r`$5{,}0$`, r`$6{,}2$`, r`$7{,}4$`],
          ["Y", r`$5{,}6$`, r`$6{,}0$`, r`$6{,}3$`],
        ],
      },
      statements: [
        {
          text: r`Giống X cho năng suất khác nhau ở ba ruộng là do các cây lúa X ở ba ruộng có kiểu gene khác nhau.`,
          answer: false,
          explain: r`X là giống thuần chủng nên các cây có cùng kiểu gene. Năng suất khác nhau là do chế độ chăm sóc (môi trường) khác nhau.`,
        },
        {
          text: r`Ở điều kiện chăm sóc kém, giống Y cho năng suất cao hơn giống X.`,
          answer: true,
          explain: r`Ở cột chăm sóc kém: Y đạt $5{,}6$ tấn/ha, X đạt $5{,}0$ tấn/ha.`,
        },
        {
          text: r`Trong ba điều kiện trên, năng suất của giống X thay đổi nhiều hơn năng suất của giống Y.`,
          answer: true,
          steps: [
            r`Giống X: $7{,}4 - 5{,}0 = 2{,}4$ tấn/ha.`,
            r`Giống Y: $6{,}3 - 5{,}6 = 0{,}7$ tấn/ha.`,
            r`$2{,}4 > 0{,}7$ nên năng suất của X thay đổi nhiều hơn: X có mức phản ứng về năng suất rộng hơn Y trong các điều kiện đã thử.`,
          ],
        },
        {
          text: r`Dù ruộng được chăm sóc thế nào thì trồng giống X cũng lợi hơn về năng suất.`,
          answer: false,
          explain: r`Khi chăm sóc kém, Y cho năng suất cao hơn X ($5{,}6$ so với $5{,}0$). Phải chọn giống hợp với điều kiện canh tác.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một dòng ngô thuần chủng được trồng trên năm ruộng chỉ khác nhau về lượng phân đạm. Năng suất thu được lần lượt là $4{,}1$; $4{,}9$; $5{,}6$; $6{,}0$ và $5{,}8$ tấn/ha. Trong thí nghiệm này, năng suất cao nhất hơn năng suất thấp nhất bao nhiêu tấn/ha? (Viết kết quả với một chữ số thập phân.)`,
      answer: "1,9",
      steps: [
        r`Năng suất cao nhất là $6{,}0$ tấn/ha, thấp nhất là $4{,}1$ tấn/ha.`,
        r`Hiệu: $6{,}0 - 4{,}1 = 1{,}9$ tấn/ha.`,
        r`Vậy đáp án là $1{,}9$. Các cây cùng kiểu gene nên khoảng chênh lệch này hoàn toàn do môi trường (lượng phân đạm) gây ra.`,
      ],
    },
  ],
};
