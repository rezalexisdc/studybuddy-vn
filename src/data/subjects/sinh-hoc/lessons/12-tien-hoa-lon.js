// Sinh học 12, chương 5 (Tiến hoá): Tiến hoá lớn và phát sinh chủng loại.
const r = String.raw;

const svgHead = `<svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="currentColor" stroke="currentColor">`;
const timeAxis = `<line x1="40" y1="205" x2="290" y2="205" stroke-width="1"/><polygon points="296,205 286,200 286,210" stroke="none"/>
<g stroke="none" font-size="11"><text x="40" y="221">Quá khứ</text><text x="296" y="221" text-anchor="end">Hiện nay</text></g>`;

// Cây 1: (((A, B), C), (D, E)). Điểm 1 = gốc, 2 = (A, B, C), 3 = (A, B), 4 = (D, E).
const treeABCDE = `${svgHead}
<g fill="none" stroke-width="2">
<polyline points="40,120.6 80,120.6"/>
<polyline points="150,73.75 80,73.75 80,167.5 190,167.5"/>
<polyline points="220,47.5 150,47.5 150,100 290,100"/>
<polyline points="290,30 220,30 220,65 290,65"/>
<polyline points="290,150 190,150 190,185 290,185"/>
</g>
<g stroke="none"><circle cx="80" cy="120.6" r="4"/><circle cx="150" cy="73.75" r="4"/><circle cx="220" cy="47.5" r="4"/><circle cx="190" cy="167.5" r="4"/></g>
<g stroke="none" font-size="12"><text x="66" y="112">1</text><text x="136" y="66">2</text><text x="206" y="40">3</text><text x="176" y="160">4</text></g>
<g stroke="none"><text x="298" y="35">Loài A</text><text x="298" y="70">Loài B</text><text x="298" y="105">Loài C</text><text x="298" y="155">Loài D</text><text x="298" y="190">Loài E</text></g>
${timeAxis}
</svg>`;

// Cây 2: (M, (N, (P, Q))). X = gốc, Y = (N, P, Q), Z = (P, Q).
const treeMNPQ = `${svgHead}
<g fill="none" stroke-width="2">
<polyline points="40,69.4 80,69.4"/>
<polyline points="290,30 80,30 80,108.75 150,108.75"/>
<polyline points="290,75 150,75 150,142.5 220,142.5"/>
<polyline points="290,120 220,120 220,165 290,165"/>
</g>
<g stroke="none"><circle cx="80" cy="69.4" r="4"/><circle cx="150" cy="108.75" r="4"/><circle cx="220" cy="142.5" r="4"/></g>
<g stroke="none" font-size="12"><text x="64" y="61">X</text><text x="134" y="101">Y</text><text x="204" y="135">Z</text></g>
<g stroke="none"><text x="298" y="35">Loài M</text><text x="298" y="80">Loài N</text><text x="298" y="125">Loài P</text><text x="298" y="170">Loài Q</text></g>
${timeAxis}
</svg>`;

export default {
  title: "Tiến hoá lớn và phát sinh chủng loại",
  goals: [
    r`Phân biệt được tiến hoá lớn với tiến hoá nhỏ và nêu được mối quan hệ giữa chúng.`,
    r`Đọc được cây phát sinh chủng loại: tìm tổ tiên chung gần nhất và so sánh quan hệ họ hàng giữa các loài.`,
    r`Nhận ra tiến hoá phân li và tiến hoá hội tụ qua ví dụ về cơ quan tương đồng, cơ quan tương tự.`,
  ],
  blocks: [
    { type: "heading", text: "Tiến hoá lớn là gì?" },
    {
      type: "text",
      text: r`Tiến hoá nhỏ là sự thay đổi tần số allele và thành phần kiểu gene của quần thể qua các thế hệ. Khi sự thay đổi đủ lớn để xuất hiện cách li sinh sản thì loài mới hình thành, và tiến hoá nhỏ kết thúc ở đó. Nhưng sinh giới không chỉ có các loài riêng lẻ. Các loài còn được xếp thành chi, họ, bộ, lớp, ngành. Quá trình tạo ra các nhóm lớn này gọi là tiến hoá lớn.`,
    },
    {
      type: "key",
      title: "Tiến hoá lớn",
      text: r`Tiến hoá lớn là quá trình biến đổi trên quy mô lớn, trải qua thời gian địa chất rất dài (hàng triệu năm), làm xuất hiện các đơn vị phân loại trên loài: chi, họ, bộ, lớp, ngành.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Tiến hoá nhỏ", "Tiến hoá lớn"],
        rows: [
          [r`Quy mô`, r`Trong phạm vi một quần thể, một loài.`, r`Trên loài: nhiều loài, nhiều nhóm phân loại.`],
          [r`Thời gian`, r`Tương đối ngắn.`, r`Rất dài, tính bằng thời gian địa chất.`],
          [r`Nội dung`, r`Biến đổi tần số allele và thành phần kiểu gene của quần thể.`, r`Hình thành, phân hoá và tuyệt chủng của các nhóm sinh vật.`],
          [r`Kết quả`, r`Hình thành loài mới.`, r`Hình thành các đơn vị phân loại trên loài.`],
          [r`Cách nghiên cứu`, r`Có thể nghiên cứu bằng thực nghiệm.`, r`Chủ yếu gián tiếp: hoá thạch, giải phẫu so sánh, so sánh DNA và protein.`],
        ],
      },
    },
    {
      type: "text",
      text: r`Hai quá trình này không tách rời nhau. Loài mới là sản phẩm của tiến hoá nhỏ. Từ một loài, qua rất nhiều lần hình thành loài nối tiếp nhau, các loài con cháu ngày càng khác nhau và khác tổ tiên. Những loài có chung tổ tiên gần được xếp vào một chi, các chi gần nhau thành một họ, và cứ thế lên các bậc cao hơn. Vì vậy tiến hoá nhỏ là cơ sở của tiến hoá lớn.`,
    },
    { type: "heading", text: "Cây phát sinh chủng loại" },
    {
      type: "text",
      text: r`Các loài ngày nay đều bắt nguồn từ tổ tiên chung. Quan hệ họ hàng giữa chúng được vẽ thành một sơ đồ phân nhánh giống cái cây, gọi là cây phát sinh chủng loại. Cây được dựng từ các bằng chứng tiến hoá: hoá thạch, đặc điểm giải phẫu, và ngày nay chủ yếu là trình tự DNA, protein. Hai loài càng ít khác nhau về trình tự nucleotide thì thường có họ hàng càng gần.`,
    },
    {
      type: "figure",
      svg: treeABCDE,
      caption: r`Cây phát sinh chủng loại của năm loài giả định A, B, C, D, E. Thời gian chạy từ trái (quá khứ) sang phải (hiện nay). Các chấm đen 1, 2, 3, 4 là các điểm phân nhánh.`,
    },
    {
      type: "list",
      items: [
        r`Gốc cây (điểm 1) là tổ tiên chung của tất cả các loài trên cây.`,
        r`Mỗi điểm phân nhánh là một lần một dòng tổ tiên tách thành hai nhánh. Điểm đó ứng với tổ tiên chung gần nhất của mọi loài mọc ra từ nó.`,
        r`Đầu mút các nhánh là các loài (hoặc nhóm phân loại) đang xét.`,
        r`Một điểm phân nhánh cùng toàn bộ con cháu của nó tạo thành một nhánh tiến hoá. Ví dụ điểm 2 cùng với A, B, C.`,
      ],
    },
    {
      type: "key",
      title: "Quy tắc so sánh họ hàng",
      text: r`Muốn biết hai loài có họ hàng gần hay xa, đi ngược từ hai loài về phía gốc đến điểm chúng gặp nhau: đó là tổ tiên chung gần nhất. Tổ tiên chung gần nhất càng ở gần hiện nay (càng xa gốc) thì hai loài có họ hàng càng gần. Không so sánh bằng việc hai loài đứng cạnh nhau trên hình vẽ.`,
    },
    {
      type: "example",
      q: r`Dựa vào cây phát sinh chủng loại của năm loài A, B, C, D, E ở hình trên, hãy cho biết: (a) loài nào có họ hàng gần nhất với loài A; (b) loài C có họ hàng gần với loài B hơn hay với loài D hơn; (c) so với loài C, loài A và loài B, loài nào có họ hàng gần hơn?`,
      figure: treeABCDE,
      steps: [
        r`(a) Từ A đi ngược về gốc, điểm phân nhánh đầu tiên gặp là điểm 3. Từ điểm 3 chỉ mọc ra A và B. Vậy B có họ hàng gần nhất với A.`,
        r`(b) Tổ tiên chung gần nhất của C và B là điểm 2. Tổ tiên chung gần nhất của C và D là điểm 1 (gốc cây).`,
        r`Điểm 2 nằm gần hiện nay hơn điểm 1. Vậy C có họ hàng gần với B hơn so với D, dù trên hình C nằm ngay cạnh D.`,
        r`(c) Tổ tiên chung gần nhất của C với A là điểm 2. Tổ tiên chung gần nhất của C với B cũng là điểm 2.`,
        r`Vậy A và B có họ hàng gần với C như nhau. Kết luận: (a) loài B; (b) gần với B hơn; (c) như nhau.`,
      ],
    },
    { type: "heading", text: "Tiến hoá phân li và tiến hoá hội tụ" },
    {
      type: "text",
      text: r`Tiến hoá phân li (phân nhánh) là hướng chủ yếu của tiến hoá lớn. Từ một tổ tiên chung, các nhóm con cháu sống trong những điều kiện khác nhau, chịu chọn lọc tự nhiên theo những hướng khác nhau nên ngày càng khác nhau. Dấu vết để lại là cơ quan tương đồng: cùng nguồn gốc, cấu tạo cùng kiểu, nhưng làm chức năng khác nhau. Tay người, cánh dơi, chân trước của mèo và vây ngực cá voi đều có các xương sắp xếp theo cùng một kiểu.`,
    },
    {
      type: "text",
      text: r`Tiến hoá hội tụ (đồng quy) thì ngược lại. Các loài thuộc những nhóm có họ hàng xa nhau nhưng sống trong điều kiện giống nhau, chịu chọn lọc theo cùng một hướng nên có những đặc điểm bên ngoài giống nhau. Dấu vết là cơ quan tương tự: khác nguồn gốc nhưng cùng chức năng. Cá mập (lớp Cá sụn) và cá heo (lớp Thú) đều có thân hình thoi và vây để bơi nhanh, dù tổ tiên của chúng rất khác nhau.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Tiến hoá phân li", "Tiến hoá hội tụ"],
        rows: [
          [r`Điểm xuất phát`, r`Các loài có chung tổ tiên gần.`, r`Các loài thuộc những nhóm họ hàng xa.`],
          [r`Điều kiện sống`, r`Khác nhau, chọn lọc theo các hướng khác nhau.`, r`Giống nhau, chọn lọc theo cùng một hướng.`],
          [r`Kết quả`, r`Con cháu ngày càng khác nhau.`, r`Có đặc điểm thích nghi giống nhau ở bên ngoài.`],
          [r`Bằng chứng`, r`Cơ quan tương đồng.`, r`Cơ quan tương tự.`],
        ],
      },
    },
    {
      type: "key",
      title: "Cơ quan nào nói lên họ hàng?",
      text: r`Cơ quan tương đồng phản ánh nguồn gốc chung, nên dùng được để xét quan hệ họ hàng. Cơ quan tương tự chỉ phản ánh điều kiện sống giống nhau, không chứng tỏ hai loài có họ hàng gần. Vì vậy khi dựng cây phát sinh chủng loại phải loại bỏ các đặc điểm giống nhau do hội tụ.`,
    },
    {
      type: "example",
      q: r`Mỗi cặp sau đây là kết quả của tiến hoá phân li hay tiến hoá hội tụ? (1) Gai cây xương rồng (do lá biến đổi thành) và tua cuốn của cây đậu Hà Lan (cũng do lá biến đổi thành). (2) Gai cây xương rồng và gai cây hoa hồng (do lớp biểu bì của thân tạo thành). (3) Chân chuột chũi (lớp Thú) và chân dế dũi (lớp Côn trùng), cả hai đều to bè, dùng để đào đất.`,
      steps: [
        r`Với mỗi cặp, hỏi: hai cơ quan có cùng nguồn gốc không?`,
        r`(1) Gai xương rồng và tua cuốn đậu Hà Lan đều là lá biến đổi: cùng nguồn gốc, khác chức năng (giảm thoát hơi nước và bảo vệ, so với bám để leo). Đây là cơ quan tương đồng, kết quả của tiến hoá phân li.`,
        r`(2) Gai xương rồng là lá, gai hoa hồng là phần lồi của biểu bì thân: khác nguồn gốc, cùng chức năng bảo vệ. Đây là cơ quan tương tự, kết quả của tiến hoá hội tụ.`,
        r`(3) Thú và côn trùng có họ hàng rất xa, chân của chúng có cấu tạo hoàn toàn khác nhau nhưng cùng thích nghi với việc đào đất. Đây là cơ quan tương tự, tiến hoá hội tụ.`,
        r`Kết luận: (1) phân li; (2) và (3) hội tụ.`,
      ],
    },
    { type: "heading", text: "Chiều hướng tiến hoá của sinh giới" },
    {
      type: "list",
      items: [
        r`Ngày càng đa dạng và phong phú: từ số ít dạng ban đầu, tiến hoá phân li tạo ra vô số loài.`,
        r`Tổ chức cơ thể ngày càng cao: từ đơn bào đến đa bào, cơ thể ngày càng phân hoá và chuyên hoá.`,
        r`Thích nghi ngày càng hợp lí. Đây là hướng cơ bản nhất, vì chọn lọc tự nhiên chỉ giữ lại dạng thích nghi.`,
      ],
    },
    {
      type: "text",
      text: r`Vì thích nghi mới là hướng cơ bản nhất nên không phải nhóm nào cũng phải phức tạp lên. Vi khuẩn giữ tổ chức đơn giản suốt hàng tỉ năm vì vẫn thích nghi tốt. Một số loài kí sinh còn tiêu giảm bớt cơ quan. Trong lịch sử cũng có nhiều nhóm bị tuyệt chủng khi môi trường thay đổi mạnh, nhường chỗ cho nhóm khác phát triển.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Kết quả của tiến hoá nhỏ là loài mới. Kết quả của tiến hoá lớn là các đơn vị phân loại trên loài. Đừng viết ngược lại.`,
        r`Trên cây phát sinh chủng loại, các loài ở đầu nhánh là các loài cùng thời. Không loài nào trong số đó là tổ tiên của loài kia.`,
        r`Hai loài vẽ cạnh nhau chưa chắc có họ hàng gần. Luôn tìm tổ tiên chung gần nhất.`,
        r`Tương đồng: cùng nguồn gốc. Tương tự: cùng chức năng, khác nguồn gốc. Hai chữ gần giống nhau nên rất hay bị chọn nhầm.`,
        r`Đề thi tốt nghiệp thường cho một cây phát sinh chủng loại hoặc bảng số nucleotide, amino acid sai khác rồi hỏi loài nào có họ hàng gần nhất.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kết quả của quá trình tiến hoá lớn là hình thành`,
      options: [r`các allele mới trong quần thể.`, r`các đơn vị phân loại trên loài.`, r`các kiểu gene thích nghi trong quần thể.`, r`các quần thể mới của cùng một loài.`],
      answer: 1,
      explain: r`Tiến hoá lớn diễn ra trên quy mô lớn, thời gian địa chất dài, làm xuất hiện chi, họ, bộ, lớp, ngành. Allele mới là do đột biến; kiểu gene thích nghi và sự phân hoá các quần thể thuộc phạm vi tiến hoá nhỏ.`,
    },
    {
      kind: "choice",
      q: r`Cánh chim và cánh bướm đều dùng để bay nhưng có nguồn gốc và cấu tạo khác hẳn nhau. Hai cơ quan này là`,
      options: [r`cơ quan tương đồng, kết quả của tiến hoá phân li.`, r`cơ quan tương đồng, kết quả của tiến hoá hội tụ.`, r`cơ quan thoái hoá, kết quả của tiến hoá phân li.`, r`cơ quan tương tự, kết quả của tiến hoá hội tụ.`],
      answer: 3,
      explain: r`Khác nguồn gốc nhưng cùng chức năng là cơ quan tương tự. Chim và bướm có họ hàng rất xa, cùng thích nghi với đời sống bay nên có cánh: đó là tiến hoá hội tụ.`,
    },
    {
      kind: "choice",
      q: r`Người ta so sánh trình tự amino acid của cùng một loại protein ở loài X với bốn loài khác. Số amino acid sai khác được ghi trong bảng. Giả sử số sai khác càng ít thì hai loài tách khỏi tổ tiên chung càng muộn. Loài nào có họ hàng gần nhất với loài X?`,
      table: {
        head: ["Loài so sánh với X", "Loài 1", "Loài 2", "Loài 3", "Loài 4"],
        rows: [[r`Số amino acid sai khác`, r`$27$`, r`$12$`, r`$3$`, r`$45$`]],
      },
      options: [r`Loài 3.`, r`Loài 1.`, r`Loài 2.`, r`Loài 4.`],
      answer: 0,
      explain: r`Sai khác tích luỹ dần theo thời gian kể từ khi hai loài tách khỏi tổ tiên chung. Loài 3 chỉ khác loài X $3$ amino acid, ít nhất trong bảng, nên có họ hàng gần X nhất. Loài 4 khác nhiều nhất ($45$) nên có họ hàng xa X nhất.`,
    },
    {
      kind: "tf",
      q: r`Hình bên là cây phát sinh chủng loại của bốn loài M, N, P, Q đang sống hiện nay. X, Y, Z là các điểm phân nhánh.`,
      figure: treeMNPQ,
      statements: [
        { text: r`Trong bốn loài, P và Q có họ hàng gần nhau nhất.`, answer: true, explain: r`Tổ tiên chung gần nhất của P và Q là điểm Z, điểm phân nhánh gần hiện nay nhất trên cây.` },
        { text: r`Loài N có họ hàng gần với loài M hơn so với loài P.`, answer: false, explain: r`Tổ tiên chung gần nhất của N và P là điểm Y, còn của N và M là điểm X. Y gần hiện nay hơn X, nên N gần với P hơn. Việc N nằm cạnh M trên hình không nói lên điều gì.` },
        { text: r`Loài M là tổ tiên của ba loài N, P, Q.`, answer: false, explain: r`M là một loài đang sống, nằm ở đầu nhánh như ba loài kia. Tổ tiên chung của cả bốn loài là điểm X, một loài đã sống trong quá khứ.` },
        { text: r`Loài M có quan hệ họ hàng với ba loài N, P, Q ở mức gần xa như nhau.`, answer: true, explain: r`Tổ tiên chung gần nhất của M với N, với P và với Q đều là điểm X, nên mức độ họ hàng là như nhau.` },
      ],
    },
    {
      kind: "tf",
      q: r`Xét mối quan hệ giữa tiến hoá nhỏ và tiến hoá lớn.`,
      statements: [
        { text: r`Tiến hoá nhỏ và tiến hoá lớn là hai quá trình tách rời, không liên quan đến nhau.`, answer: false, explain: r`Tiến hoá nhỏ tạo ra loài mới. Rất nhiều lần hình thành loài nối tiếp nhau trong thời gian dài tạo nên các nhóm phân loại trên loài. Tiến hoá nhỏ là cơ sở của tiến hoá lớn.` },
        { text: r`Tiến hoá nhỏ diễn ra trong phạm vi quần thể và kết thúc khi loài mới hình thành.`, answer: true, explain: r`Tiến hoá nhỏ là sự biến đổi tần số allele và thành phần kiểu gene của quần thể, dẫn đến cách li sinh sản và hình thành loài mới.` },
        { text: r`Hoá thạch và việc so sánh trình tự DNA giữa các loài là những nguồn bằng chứng quan trọng để nghiên cứu tiến hoá lớn.`, answer: true, explain: r`Tiến hoá lớn kéo dài hàng triệu năm nên không thể theo dõi trực tiếp. Người ta suy ra nó từ hoá thạch, giải phẫu so sánh và so sánh phân tử.` },
        { text: r`Có thể theo dõi trọn vẹn sự hình thành một lớp động vật mới bằng thí nghiệm kéo dài vài chục thế hệ.`, answer: false, explain: r`Sự hình thành các đơn vị phân loại lớn như lớp cần thời gian địa chất rất dài. Thực nghiệm trong vài chục thế hệ chỉ theo dõi được các biến đổi của tiến hoá nhỏ.` },
      ],
    },
    {
      kind: "choice",
      q: r`Ngày nay vẫn tồn tại rất nhiều loài vi khuẩn có cấu tạo đơn giản bên cạnh các nhóm sinh vật có tổ chức cơ thể cao. Giải thích nào sau đây hợp lí nhất?`,
      options: [r`Vi khuẩn không chịu tác động của chọn lọc tự nhiên.`, r`Vi khuẩn không phát sinh đột biến nên không tiến hoá.`, r`Trong tiến hoá, thích nghi là hướng cơ bản nhất; cấu tạo đơn giản vẫn tồn tại nếu thích nghi tốt với môi trường.`, r`Các nhóm có tổ chức cao mới xuất hiện nên chưa kịp thay thế vi khuẩn.`],
      answer: 2,
      explain: r`Chọn lọc tự nhiên giữ lại dạng thích nghi, không ưu tiên dạng phức tạp. Vi khuẩn sinh sản nhanh, có nhiều đột biến và thích nghi với rất nhiều môi trường, nên cấu tạo đơn giản của chúng vẫn được duy trì.`,
    },
  ],
};
