// Sinh học 12, chương 5 (Tiến hoá): Sự phát sinh và phát triển sự sống trên Trái Đất, sự phát sinh loài người.
const r = String.raw;

const stages = `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11.5" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.5"><rect x="8" y="6" width="344" height="56" rx="6"/><rect x="8" y="90" width="344" height="56" rx="6"/><rect x="8" y="174" width="344" height="56" rx="6"/></g>
<g fill="none" stroke-width="1.5"><line x1="180" y1="62" x2="180" y2="82"/><line x1="180" y1="146" x2="180" y2="166"/></g>
<g stroke="none"><polygon points="180,89 174,79 186,79"/><polygon points="180,173 174,163 186,163"/></g>
<g stroke="none" text-anchor="middle">
<text x="180" y="28" font-size="13" font-weight="bold">1. Tiến hoá hoá học</text>
<text x="180" y="48">Chất vô cơ → chất hữu cơ đơn giản → đại phân tử</text>
<text x="180" y="112" font-size="13" font-weight="bold">2. Tiến hoá tiền sinh học</text>
<text x="180" y="132">Đại phân tử được bọc trong màng → tế bào sơ khai</text>
<text x="180" y="196" font-size="13" font-weight="bold">3. Tiến hoá sinh học</text>
<text x="180" y="216">Tế bào sơ khai → nhân sơ → nhân thực → đa bào</text>
</g>
</svg>`;

export default {
  title: "Sự phát sinh và phát triển sự sống trên Trái Đất, sự phát sinh loài người",
  goals: [
    r`Kể đúng thứ tự ba giai đoạn phát sinh sự sống và nêu được điều chính xảy ra ở mỗi giai đoạn.`,
    r`Xếp được các sự kiện lớn của sinh giới vào đúng đại địa chất và đúng thứ tự trước sau.`,
    r`Trình bày được các giai đoạn chính trong quá trình phát sinh loài người và nguồn gốc châu Phi của người hiện đại.`,
    r`Phân biệt được tiến hoá sinh học với tiến hoá văn hoá.`,
  ],
  blocks: [
    { type: "heading", text: "Sự sống phát sinh qua ba giai đoạn" },
    {
      type: "text",
      text: r`Trái Đất hình thành cách đây khoảng $4{,}6$ tỉ năm. Lúc đầu trên Trái Đất không có sự sống. Khoa học hiện nay cho rằng sự sống đã phát sinh từ chất vô cơ, qua ba giai đoạn nối tiếp nhau: tiến hoá hoá học, tiến hoá tiền sinh học và tiến hoá sinh học.`,
    },
    {
      type: "figure",
      svg: stages,
      caption: r`Ba giai đoạn của quá trình phát sinh và phát triển sự sống.`,
    },
    {
      type: "text",
      text: r`Tiến hoá hoá học là giai đoạn hình thành các hợp chất hữu cơ từ chất vô cơ. Khí quyển của Trái Đất nguyên thuỷ gần như không có $\mathrm{O_2}$ tự do. Nhờ các nguồn năng lượng tự nhiên như tia sét, núi lửa, tia tử ngoại, các chất vô cơ kết hợp thành chất hữu cơ đơn giản (amino acid, nucleotide, đường đơn). Sau đó các chất này liên kết với nhau thành các đại phân tử như protein và nucleic acid.`,
    },
    {
      type: "text",
      text: r`Năm 1953, Miller và Urey kiểm tra ý tưởng này bằng thí nghiệm. Hai ông cho phóng điện qua một bình kín chứa hỗn hợp khí $\mathrm{CH_4}$, $\mathrm{NH_3}$, $\mathrm{H_2}$ và hơi nước. Sau vài ngày, trong bình xuất hiện nhiều chất hữu cơ, trong đó có amino acid. Thí nghiệm cho thấy chất hữu cơ có thể hình thành từ chất vô cơ bằng con đường hoá học, không cần sinh vật.`,
    },
    {
      type: "text",
      text: r`Tiến hoá tiền sinh học là giai đoạn hình thành những tế bào sơ khai đầu tiên. Khi các đại phân tử tập trung lại trong nước và được bao bọc bởi một lớp màng lipid, chúng tạo thành những giọt nhỏ tách biệt với môi trường. Chọn lọc tự nhiên giữ lại những giọt có khả năng trao đổi chất, lớn lên và tự nhân đôi. Đó là các tế bào sơ khai. Nhiều nhà khoa học cho rằng vật chất di truyền đầu tiên là RNA, vì RNA vừa lưu giữ được thông tin di truyền vừa có thể làm chất xúc tác.`,
    },
    {
      type: "text",
      text: r`Tiến hoá sinh học bắt đầu từ khi có tế bào sống đầu tiên và kéo dài đến ngày nay. Từ tế bào sơ khai hình thành các sinh vật nhân sơ, rồi sinh vật nhân thực đơn bào, rồi sinh vật đa bào. Dưới tác động của các nhân tố tiến hoá, sinh giới ngày càng đa dạng như ta thấy hiện nay.`,
    },
    {
      type: "key",
      title: "Ba giai đoạn, ba kết quả",
      text: r`Tiến hoá hoá học: từ chất vô cơ tạo ra chất hữu cơ. Tiến hoá tiền sinh học: từ các đại phân tử hữu cơ tạo ra tế bào sơ khai. Tiến hoá sinh học: từ tế bào sơ khai tạo ra toàn bộ sinh giới ngày nay. Chọn lọc tự nhiên đã tác động ngay từ giai đoạn tiền sinh học.`,
    },
    {
      type: "example",
      q: r`Trong thí nghiệm của Miller và Urey, bình phản ứng chứa $\mathrm{CH_4}$, $\mathrm{NH_3}$, $\mathrm{H_2}$, hơi nước và có điện cực phóng tia lửa điện. Sau một thời gian thu được amino acid. Hãy giải thích: (a) tia lửa điện và hỗn hợp khí mô phỏng điều gì; (b) thí nghiệm chứng minh được điều gì; (c) thí nghiệm có chứng minh được rằng tế bào sống hình thành trong bình không?`,
      steps: [
        r`(a) Hỗn hợp khí không có $\mathrm{O_2}$ mô phỏng khí quyển của Trái Đất nguyên thuỷ. Tia lửa điện mô phỏng sấm sét, là nguồn năng lượng cho phản ứng.`,
        r`(b) Chất ban đầu chỉ là các chất đơn giản, không có sinh vật nào tham gia. Sản phẩm lại có amino acid, đơn phân của protein.`,
        r`Vậy thí nghiệm chứng minh: chất hữu cơ đơn giản có thể hình thành từ chất vô cơ bằng con đường hoá học trong điều kiện giống Trái Đất nguyên thuỷ.`,
        r`(c) Sản phẩm chỉ là các phân tử hữu cơ nhỏ. Không có protein hoàn chỉnh, không có màng, không có gì tự nhân đôi.`,
        r`Kết luận: thí nghiệm ủng hộ giai đoạn tiến hoá hoá học. Nó không tạo ra tế bào sống và không chứng minh trực tiếp các giai đoạn sau.`,
      ],
    },
    { type: "heading", text: "Sự phát triển của sinh giới qua các đại địa chất" },
    {
      type: "text",
      text: r`Hoá thạch là di tích của sinh vật để lại trong các lớp đất đá. Dựa vào hoá thạch và tuổi của các lớp đá, người ta chia lịch sử Trái Đất thành năm đại: Thái cổ, Nguyên sinh, Cổ sinh, Trung sinh và Tân sinh. Mỗi đại lại chia thành các kỉ. Ranh giới giữa các đại, các kỉ thường ứng với những biến đổi lớn về địa chất, khí hậu, kéo theo nhiều nhóm sinh vật tuyệt chủng và nhiều nhóm mới phát triển.`,
    },
    {
      type: "table",
      table: {
        head: ["Đại", "Bắt đầu cách đây khoảng", "Sinh vật và sự kiện nổi bật"],
        rows: [
          [r`Thái cổ`, r`Hơn $3{,}5$ tỉ năm`, r`Hoá thạch sinh vật nhân sơ cổ nhất. Sự sống chỉ có trong nước.`],
          [r`Nguyên sinh`, r`$2{,}5$ tỉ năm`, r`Xuất hiện sinh vật nhân thực, tảo, động vật không xương sống đầu tiên ở biển. $\mathrm{O_2}$ tích luỹ dần trong khí quyển.`],
          [r`Cổ sinh`, r`$540$ triệu năm`, r`Các ngành động vật phát sinh ở kỉ Cambrian. Thực vật có mạch và động vật lên cạn. Lần lượt xuất hiện cá, lưỡng cư, côn trùng, bò sát. Rừng dương xỉ khổng lồ (kỉ Carboniferous) tạo nên các mỏ than đá.`],
          [r`Trung sinh`, r`$250$ triệu năm`, r`Cây hạt trần và bò sát cổ (khủng long) ngự trị. Xuất hiện thú và chim. Cuối đại xuất hiện thực vật có hoa; khủng long tuyệt chủng.`],
          [r`Tân sinh`, r`$66$ triệu năm`, r`Thực vật có hoa, côn trùng, chim và thú phát triển mạnh. Xuất hiện các nhóm linh trưởng. Loài người xuất hiện ở kỉ Đệ tứ.`],
        ],
      },
    },
    {
      type: "text",
      text: r`Các con số trong bảng là số làm tròn, sách khác nhau có thể ghi lệch nhau một chút (ví dụ $65$ hay $66$ triệu năm). Điều cần nhớ là thứ tự các đại và sinh vật tiêu biểu của từng đại. Đại Cổ sinh gồm sáu kỉ: Cambrian, Ordovician, Silurian, Devonian, Carboniferous (Than đá), Permian. Đại Trung sinh gồm ba kỉ: Triassic (Tam điệp), Jurassic, Cretaceous (Phấn trắng). Đại Tân sinh gồm kỉ Đệ tam và kỉ Đệ tứ.`,
    },
    {
      type: "key",
      title: "Câu nhớ nhanh",
      text: r`Thái cổ: nhân sơ. Nguyên sinh: nhân thực. Cổ sinh: sự sống lên cạn, dương xỉ, lưỡng cư, bò sát xuất hiện. Trung sinh: hạt trần và khủng long ngự trị. Tân sinh: cây có hoa, chim, thú và loài người.`,
    },
    {
      type: "example",
      q: r`Sắp xếp các sự kiện sau theo thứ tự từ sớm đến muộn trong lịch sử sự sống: (1) thực vật có hoa xuất hiện; (2) sinh vật nhân thực đầu tiên xuất hiện; (3) thực vật có mạch lên cạn; (4) loài người xuất hiện; (5) sinh vật nhân sơ đầu tiên xuất hiện.`,
      steps: [
        r`Gắn mỗi sự kiện với một đại. Sinh vật nhân sơ đầu tiên (5): đại Thái cổ.`,
        r`Sinh vật nhân thực đầu tiên (2): đại Nguyên sinh. Tế bào nhân thực phức tạp hơn nên xuất hiện sau tế bào nhân sơ.`,
        r`Thực vật có mạch lên cạn (3): đại Cổ sinh.`,
        r`Thực vật có hoa (1): cuối đại Trung sinh, sau khi cây hạt trần đã ngự trị.`,
        r`Loài người (4): kỉ Đệ tứ của đại Tân sinh, muộn nhất.`,
        r`Thứ tự đúng: (5) $\to$ (2) $\to$ (3) $\to$ (1) $\to$ (4).`,
      ],
    },
    { type: "heading", text: "Sự phát sinh loài người" },
    {
      type: "text",
      text: r`Loài người thuộc bộ Linh trưởng. Các bằng chứng giải phẫu và phân tử cho thấy tinh tinh là loài còn sống có họ hàng gần với người nhất: trình tự DNA của người và tinh tinh giống nhau ở phần rất lớn. Điều đó không có nghĩa là người sinh ra từ tinh tinh. Người và tinh tinh có chung một tổ tiên đã sống cách đây nhiều triệu năm, rồi hai nhánh tiến hoá theo hai hướng riêng.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Đại diện", "Đặc điểm chính"],
        rows: [
          [r`Vượn người hoá thạch`, r`Australopithecus (vượn người phương Nam)`, r`Sống ở châu Phi. Đã đi thẳng bằng hai chân nhưng bộ não còn nhỏ.`],
          [r`Người cổ`, r`Homo habilis (người khéo léo)`, r`Não lớn hơn, biết chế tạo và dùng công cụ bằng đá.`],
          [r`Người cổ`, r`Homo erectus (người đứng thẳng)`, r`Dáng đứng thẳng, biết dùng lửa. Phát tán từ châu Phi sang châu Á, châu Âu.`],
          [r`Người hiện đại`, r`Homo sapiens (người thông minh)`, r`Não lớn, có lồi cằm, có tiếng nói phát triển, công cụ tinh xảo, có nghệ thuật và đời sống văn hoá.`],
        ],
      },
    },
    {
      type: "text",
      text: r`Trong chi Homo đã từng có nhiều loài, nay chỉ còn lại Homo sapiens. Người Neanderthal (Homo neanderthalensis) là một nhánh riêng đã tuyệt chủng, không phải tổ tiên trực tiếp của người hiện đại. Sự tiến hoá của loài người vì vậy giống một cái cây nhiều nhánh hơn là một đường thẳng.`,
    },
    {
      type: "key",
      title: "Nguồn gốc châu Phi của người hiện đại",
      text: r`Giả thuyết được nhiều bằng chứng hoá thạch và DNA ủng hộ nhất: loài Homo sapiens hình thành ở châu Phi cách đây khoảng vài trăm nghìn năm, sau đó phát tán sang các châu lục khác. Mọi người đang sống hôm nay đều thuộc cùng một loài Homo sapiens.`,
    },
    { type: "heading", text: "Tiến hoá sinh học và tiến hoá văn hoá" },
    {
      type: "text",
      text: r`Ở giai đoạn đầu, loài người tiến hoá chủ yếu nhờ các nhân tố sinh học như đột biến và chọn lọc tự nhiên. Kết quả là dáng đi thẳng, bàn tay được giải phóng và khéo léo, bộ não lớn, có tiếng nói. Từ khi có tiếng nói và bộ não phát triển, con người có thêm một kiểu tiến hoá mà các loài khác không có: tiến hoá văn hoá.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Tiến hoá sinh học", "Tiến hoá văn hoá"],
        rows: [
          [r`Cái được truyền lại`, r`Các biến dị di truyền (allele, kiểu gene).`, r`Kinh nghiệm, tri thức, kĩ thuật, phong tục.`],
          [r`Cách truyền`, r`Qua sinh sản, từ bố mẹ sang con.`, r`Qua học tập, tiếng nói, chữ viết; truyền được cho cả người không cùng huyết thống.`],
          [r`Tốc độ`, r`Chậm, qua rất nhiều thế hệ.`, r`Nhanh, có thể thay đổi ngay trong một đời người.`],
          [r`Vai trò`, r`Chủ đạo ở giai đoạn đầu của quá trình phát sinh loài người.`, r`Chủ đạo trong sự phát triển của xã hội loài người ngày nay.`],
        ],
      },
    },
    {
      type: "text",
      text: r`Nhờ tiến hoá văn hoá, con người không cần đợi cơ thể biến đổi mới sống được ở vùng lạnh: chỉ cần may áo, làm nhà, dùng lửa. Tuy vậy, con người vẫn là sinh vật và vẫn chịu tác động của các nhân tố sinh học, chẳng hạn đột biến vẫn phát sinh và bệnh tật vẫn tác động lên sức sống, sức sinh sản.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Thứ tự ba giai đoạn là hoá học, tiền sinh học, sinh học. Tế bào sơ khai là kết quả của giai đoạn tiền sinh học, không phải của giai đoạn hoá học.`,
        r`Thí nghiệm Miller và Urey chỉ tạo ra chất hữu cơ đơn giản, không tạo ra tế bào.`,
        r`Cây hạt trần ngự trị trước, thực vật có hoa xuất hiện sau (cuối đại Trung sinh) và phát triển mạnh ở đại Tân sinh.`,
        r`Khủng long ngự trị ở đại Trung sinh. Loài người xuất hiện ở đại Tân sinh, rất lâu sau khi khủng long tuyệt chủng.`,
        r`Người không tiến hoá từ tinh tinh ngày nay. Hai loài có chung tổ tiên.`,
        r`Tiến hoá văn hoá không truyền qua gene. Đề thi tốt nghiệp thường hỏi phần này ở mức nhận biết: thứ tự sự kiện, sinh vật tiêu biểu của từng đại, đặc điểm của tiến hoá văn hoá.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Quá trình phát sinh và phát triển sự sống trên Trái Đất diễn ra theo thứ tự nào sau đây?`,
      options: [
        r`Tiến hoá tiền sinh học $\to$ tiến hoá hoá học $\to$ tiến hoá sinh học.`,
        r`Tiến hoá hoá học $\to$ tiến hoá sinh học $\to$ tiến hoá tiền sinh học.`,
        r`Tiến hoá sinh học $\to$ tiến hoá hoá học $\to$ tiến hoá tiền sinh học.`,
        r`Tiến hoá hoá học $\to$ tiến hoá tiền sinh học $\to$ tiến hoá sinh học.`,
      ],
      answer: 3,
      explain: r`Trước hết phải có chất hữu cơ (tiến hoá hoá học), rồi các đại phân tử mới được bọc màng thành tế bào sơ khai (tiến hoá tiền sinh học), sau đó từ tế bào sơ khai mới phát triển thành sinh giới (tiến hoá sinh học).`,
    },
    {
      kind: "choice",
      q: r`Kết quả thí nghiệm của Miller và Urey (năm 1953) ủng hộ nhận định nào sau đây?`,
      options: [
        r`Tế bào sống có thể hình thành trực tiếp từ các chất khí.`,
        r`Chất hữu cơ đơn giản có thể hình thành từ chất vô cơ bằng con đường hoá học.`,
        r`Sinh vật nhân thực xuất hiện trước sinh vật nhân sơ.`,
        r`Khí quyển của Trái Đất nguyên thuỷ rất giàu khí oxygen.`,
      ],
      answer: 1,
      explain: r`Từ hỗn hợp khí đơn giản và tia lửa điện, thí nghiệm thu được amino acid mà không cần sinh vật nào. Thí nghiệm không tạo ra tế bào, và hỗn hợp khí được dùng không có $\mathrm{O_2}$.`,
    },
    {
      kind: "choice",
      q: r`Cây hạt trần và bò sát cổ (khủng long) phát triển ưu thế nhất ở đại nào?`,
      options: [r`Đại Trung sinh.`, r`Đại Cổ sinh.`, r`Đại Tân sinh.`, r`Đại Nguyên sinh.`],
      answer: 0,
      explain: r`Đại Trung sinh là thời kì ngự trị của cây hạt trần và bò sát cổ. Ở đại Cổ sinh, sự sống mới lên cạn và bò sát mới xuất hiện. Sang đại Tân sinh, thực vật có hoa, chim và thú chiếm ưu thế.`,
    },
    {
      kind: "tf",
      q: r`Xét lịch sử phát triển của sinh giới qua các đại địa chất.`,
      statements: [
        { text: r`Sinh vật nhân sơ xuất hiện trước sinh vật nhân thực.`, answer: true, explain: r`Hoá thạch nhân sơ cổ nhất thuộc đại Thái cổ, còn sinh vật nhân thực xuất hiện ở đại Nguyên sinh.` },
        { text: r`Thực vật có hoa xuất hiện trước cây hạt trần.`, answer: false, explain: r`Cây hạt trần xuất hiện từ đại Cổ sinh và ngự trị ở đại Trung sinh. Thực vật có hoa đến cuối đại Trung sinh mới xuất hiện.` },
        { text: r`Loài người xuất hiện ở đại Trung sinh, cùng thời với khủng long.`, answer: false, explain: r`Loài người xuất hiện ở kỉ Đệ tứ của đại Tân sinh. Khủng long đã tuyệt chủng từ cuối đại Trung sinh.` },
        { text: r`Thực vật và động vật bắt đầu chuyển lên sống trên cạn ở đại Cổ sinh.`, answer: true, explain: r`Trước đại Cổ sinh sự sống tập trung dưới nước. Ở đại Cổ sinh, thực vật có mạch và động vật lần lượt lên cạn.` },
      ],
    },
    {
      kind: "tf",
      q: r`Xét quá trình phát sinh loài người.`,
      statements: [
        { text: r`Loài người hiện đại tiến hoá trực tiếp từ loài tinh tinh đang sống ngày nay.`, answer: false, explain: r`Người và tinh tinh có chung tổ tiên, sau đó tách thành hai nhánh tiến hoá riêng. Tinh tinh ngày nay cũng là kết quả của một quá trình tiến hoá dài như loài người.` },
        { text: r`Loài Homo sapiens hình thành ở châu Phi rồi phát tán sang các châu lục khác.`, answer: true, explain: r`Đây là giả thuyết "ra đi từ châu Phi", được các bằng chứng hoá thạch và DNA ủng hộ.` },
        { text: r`Trong quá trình phát sinh loài người, dáng đi thẳng bằng hai chân xuất hiện trước khi bộ não đạt kích thước lớn như ở người hiện đại.`, answer: true, explain: r`Vượn người phương Nam (Australopithecus) đã đi bằng hai chân trong khi bộ não còn nhỏ. Não lớn dần ở các loài thuộc chi Homo về sau.` },
        { text: r`Những kinh nghiệm con người học được trong đời sống được truyền cho thế hệ sau qua gene.`, answer: false, explain: r`Kinh nghiệm, tri thức là thành quả của tiến hoá văn hoá, được truyền qua học tập, tiếng nói và chữ viết, không ghi vào gene.` },
      ],
    },
    {
      kind: "choice",
      q: r`Một nhóm người chuyển từ vùng nhiệt đới đến sống ở vùng rất lạnh. Chỉ trong vài năm, họ biết may áo ấm bằng da thú, dựng nhà kín gió và dạy con cháu cách giữ lửa. Sự thích nghi này chủ yếu là kết quả của`,
      options: [
        r`đột biến gene phát sinh do nhiệt độ thấp.`,
        r`chọn lọc tự nhiên làm thay đổi tần số allele của quần thể.`,
        r`tiến hoá văn hoá.`,
        r`phiêu bạt di truyền.`,
      ],
      answer: 2,
      explain: r`Cách may áo, làm nhà, giữ lửa là tri thức được học và dạy lại, thay đổi ngay trong một vài thế hệ mà vốn gene không cần thay đổi. Đó là tiến hoá văn hoá. Các nhân tố sinh học cần rất nhiều thế hệ mới tạo ra được đặc điểm thích nghi.`,
    },
  ],
};
