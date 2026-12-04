// Đề thi thử tốt nghiệp THPT môn Sinh học, số 3 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

const toleranceFigure = `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<line x1="40" y1="110" x2="345" y2="110" stroke-width="1.5"/>
<g stroke-width="1.5"><line x1="40" y1="110" x2="40" y2="116"/><line x1="115" y1="110" x2="115" y2="116"/><line x1="190" y1="110" x2="190" y2="116"/><line x1="265" y1="110" x2="265" y2="116"/><line x1="340" y1="110" x2="340" y2="116"/></g>
<g stroke="none" text-anchor="middle"><text x="40" y="130">0</text><text x="115" y="130">10</text><text x="190" y="130">20</text><text x="265" y="130">30</text><text x="340" y="130">40</text><text x="190" y="146">Nhiệt độ nước (°C)</text></g>
<rect x="70" y="24" width="240" height="16" fill="currentColor" fill-opacity="0.25" stroke-width="1.5"/>
<rect x="130" y="68" width="135" height="16" fill="none" stroke-width="1.5" stroke-dasharray="5 3"/>
<g stroke="none"><text x="70" y="18" text-anchor="middle">4</text><text x="310" y="18" text-anchor="middle">36</text><text x="190" y="18" text-anchor="middle">Loài M</text>
<text x="130" y="62" text-anchor="middle">12</text><text x="265" y="62" text-anchor="middle">30</text><text x="197" y="62" text-anchor="middle">Loài N</text></g>
</svg>`;

const glucoseGraph = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="55" y1="185" x2="345" y2="185" stroke-width="1.5"/>
<line x1="55" y1="185" x2="55" y2="15" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="55" y1="145" x2="340" y2="145"/><line x1="55" y1="105" x2="340" y2="105"/><line x1="55" y1="65" x2="340" y2="65"/><line x1="55" y1="25" x2="340" y2="25"/></g>
<g stroke="none" text-anchor="end"><text x="49" y="189">0</text><text x="49" y="149">4</text><text x="49" y="109">8</text><text x="49" y="69">12</text><text x="49" y="29">16</text></g>
<g stroke="none" text-anchor="middle"><text x="55" y="200">0</text><text x="101.7" y="200">30</text><text x="148.3" y="200">60</text><text x="195" y="200">90</text><text x="241.7" y="200">120</text><text x="288.3" y="200">150</text><text x="335" y="200">180</text><text x="195" y="215">Thời gian sau khi ăn (phút)</text></g>
<text x="14" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 14 100)">Glucose máu (mmol/L)</text>
<polyline fill="none" stroke-width="2" points="55,135 101.7,110 148.3,115 195,125 241.7,135 288.3,137 335,135"/>
<g stroke="none"><circle cx="55" cy="135" r="3.5"/><circle cx="101.7" cy="110" r="3.5"/><circle cx="148.3" cy="115" r="3.5"/><circle cx="195" cy="125" r="3.5"/><circle cx="241.7" cy="135" r="3.5"/><circle cx="288.3" cy="137" r="3.5"/><circle cx="335" cy="135" r="3.5"/></g>
<polyline fill="none" stroke-width="2" stroke-dasharray="6 4" points="55,105 101.7,75 148.3,50 195,45 241.7,55 288.3,65 335,75"/>
<g fill="none" stroke-width="1.5"><circle cx="55" cy="105" r="3.5"/><circle cx="101.7" cy="75" r="3.5"/><circle cx="148.3" cy="50" r="3.5"/><circle cx="195" cy="45" r="3.5"/><circle cx="241.7" cy="55" r="3.5"/><circle cx="288.3" cy="65" r="3.5"/><circle cx="335" cy="75" r="3.5"/></g>
<line x1="60" y1="236" x2="90" y2="236" stroke-width="2"/><circle cx="75" cy="236" r="3.5" stroke="none"/>
<text x="95" y="240" stroke="none">Người A</text>
<line x1="200" y1="236" x2="230" y2="236" stroke-width="2" stroke-dasharray="6 4"/><circle cx="215" cy="236" r="3.5" fill="none" stroke-width="1.5"/>
<text x="235" y="240" stroke="none">Người B</text>
</svg>`;

export default {
  part1: [
    {
      q: r`Trong quá trình dịch mã, một phân tử tRNA có bộ ba đối mã (anticodon) là $3'$-UAC-$5'$. Phân tử tRNA này khớp bổ sung với codon nào trên mRNA?`,
      options: [r`$5'$-UAC-$3'$.`, r`$5'$-CAU-$3'$.`, r`$5'$-AUG-$3'$.`, r`$5'$-GUA-$3'$.`],
      answer: 2,
      explain: r`Anticodon và codon bắt cặp bổ sung (A-U, G-C) và ngược chiều nhau. Anticodon $3'$-UAC-$5'$ khớp với codon $5'$-AUG-$3'$, là codon mở đầu.`,
    },
    {
      q: r`Ở giữa vùng mã hoá của một gene, một đột biến thay thế một cặp nucleotide làm codon $5'$-UGG-$3'$ (mã hoá tryptophan) trên mRNA trở thành $5'$-UGA-$3'$ (codon kết thúc). Hậu quả của đột biến này là`,
      options: [
        r`chuỗi polypeptide ngắn hơn bình thường vì dịch mã dừng sớm.`,
        r`chuỗi polypeptide chỉ khác bình thường ở đúng một amino acid.`,
        r`chuỗi polypeptide không thay đổi vì mã di truyền có tính thoái hoá.`,
        r`khung đọc bị dịch chuyển từ vị trí đột biến đến cuối gene.`,
      ],
      answer: 0,
      explain: r`UGA là codon kết thúc nên ribosome dừng dịch mã ngay tại đó, chuỗi polypeptide bị cụt và thường mất chức năng. Khung đọc không bị dịch chuyển vì đây là đột biến thay thế, không thêm hay mất nucleotide.`,
    },
    {
      q: r`Một gene ở người có đoạn được phiên mã dài $9000$ cặp nucleotide, nhưng mRNA trưởng thành của gene này chỉ dài khoảng $2400$ nucleotide. Nguyên nhân chủ yếu của sự chênh lệch này là`,
      options: [
        r`chỉ một trong hai mạch của gene được dùng làm khuôn.`,
        r`mã di truyền là mã bộ ba.`,
        r`enzyme RNA polymerase chỉ phiên mã một phần của gene.`,
        r`các đoạn intron bị cắt bỏ và các đoạn exon được nối lại với nhau.`,
      ],
      answer: 3,
      explain: r`Gene của sinh vật nhân thực thường là gene phân mảnh. mRNA sơ khai được phiên mã từ cả exon và intron, sau đó các intron bị cắt bỏ, các exon nối lại thành mRNA trưởng thành ngắn hơn nhiều. Việc chỉ dùng một mạch làm khuôn không làm RNA ngắn đi.`,
    },
    {
      q: r`Một nhiễm sắc thể có trình tự các gene là ABCDEFGH, tâm động nằm giữa gene E và gene F. Sau đột biến, nhiễm sắc thể này có trình tự ABEDCFGH. Đây là dạng đột biến`,
      options: [r`mất đoạn.`, r`đảo đoạn.`, r`lặp đoạn.`, r`chuyển đoạn giữa hai nhiễm sắc thể.`],
      answer: 1,
      explain: r`Đoạn CDE bị đứt ra, quay $180^\circ$ rồi nối lại thành EDC. Số lượng gene trên nhiễm sắc thể không đổi, chỉ có trật tự gene thay đổi: đó là đảo đoạn.`,
    },
    {
      q: r`Ở một tế bào sinh tinh của người, cặp nhiễm sắc thể giới tính XY không phân li trong giảm phân I, giảm phân II diễn ra bình thường. Xét riêng nhiễm sắc thể giới tính, tế bào này tạo ra các loại tinh trùng là`,
      options: [
        r`tinh trùng mang cả X và Y, và tinh trùng không mang nhiễm sắc thể giới tính.`,
        r`tinh trùng mang XX và tinh trùng mang YY.`,
        r`tinh trùng mang X và tinh trùng mang Y.`,
        r`tinh trùng mang XX, tinh trùng mang YY và tinh trùng không mang nhiễm sắc thể giới tính.`,
      ],
      answer: 0,
      explain: r`Ở giảm phân I, X và Y cùng đi về một tế bào con, tế bào con kia không nhận nhiễm sắc thể giới tính nào. Giảm phân II bình thường tách các chromatid, nên tạo 2 tinh trùng XY và 2 tinh trùng không có nhiễm sắc thể giới tính. Tinh trùng XX hoặc YY chỉ xuất hiện khi rối loạn ở giảm phân II.`,
    },
    {
      q: r`Ở người, nhóm máu hệ ABO do ba allele $I^A$, $I^B$, $I^O$ quy định. Một người bố nhóm máu A và một người mẹ nhóm máu B đã sinh con đầu có nhóm máu O. Xác suất để đứa con tiếp theo của họ có nhóm máu AB là`,
      options: [r`$\dfrac{1}{2}$.`, r`$\dfrac{1}{8}$.`, r`$0$.`, r`$\dfrac{1}{4}$.`],
      answer: 3,
      steps: [
        r`Con nhóm máu O có kiểu gene $I^OI^O$, nhận một allele $I^O$ từ bố và một từ mẹ.`,
        r`Vậy bố nhóm A có kiểu gene $I^AI^O$, mẹ nhóm B có kiểu gene $I^BI^O$.`,
        r`Bố cho giao tử $I^A$ với xác suất $\frac{1}{2}$, mẹ cho giao tử $I^B$ với xác suất $\frac{1}{2}$.`,
        r`Xác suất con có kiểu gene $I^AI^B$ (nhóm máu AB): $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.`,
      ],
    },
    {
      q: r`Ở ruồi giấm, màu mắt do một gene có hai allele quy định. Cho ruồi cái mắt trắng thuần chủng lai với ruồi đực mắt đỏ, đời F1 có tất cả ruồi cái mắt đỏ và tất cả ruồi đực mắt trắng. Kết luận nào sau đây phù hợp với kết quả này?`,
      options: [
        r`Gene nằm trong ti thể, di truyền theo dòng mẹ.`,
        r`Gene nằm trên nhiễm sắc thể thường, mắt đỏ là trội.`,
        r`Gene nằm trên vùng không tương đồng của nhiễm sắc thể X, mắt đỏ là trội.`,
        r`Gene nằm trên vùng không tương đồng của nhiễm sắc thể Y.`,
      ],
      answer: 2,
      explain: r`P: $X^aX^a \times X^AY$ cho F1: con cái $X^AX^a$ (mắt đỏ), con đực $X^aY$ (mắt trắng), đúng với kết quả. Nếu gene ở ti thể thì cả F1 đều mắt trắng giống mẹ. Nếu gene trên nhiễm sắc thể thường thì kiểu hình F1 phải giống nhau ở hai giới. Nếu gene trên Y thì ruồi cái không có tính trạng này và con đực phải giống bố.`,
    },
    {
      q: r`Một quần thể thực vật tự thụ phấn có thế hệ xuất phát (P) gồm $0{,}2AA : 0{,}8Aa$. Theo lí thuyết, sau 2 thế hệ tự thụ phấn, cây có kiểu gene $aa$ chiếm tỉ lệ`,
      options: [r`$0{,}2$.`, r`$0{,}3$.`, r`$0{,}16$.`, r`$0{,}4$.`],
      answer: 1,
      steps: [
        r`Qua mỗi thế hệ tự thụ phấn, tỉ lệ kiểu gene dị hợp giảm đi một nửa.`,
        r`Sau 2 thế hệ: $Aa = 0{,}8 \cdot \left(\frac{1}{2}\right)^2 = 0{,}2$.`,
        r`Phần dị hợp mất đi là $0{,}8 - 0{,}2 = 0{,}6$, chia đều cho $AA$ và $aa$.`,
        r`$aa = 0 + \dfrac{0{,}6}{2} = 0{,}3$. (Giá trị $0{,}16$ là kết quả nếu quần thể giao phấn ngẫu nhiên.)`,
      ],
    },
    {
      q: r`Bệnh phenylketonuria (PKU, còn gọi là phenylketo niệu) ở người do một allele lặn làm cơ thể thiếu enzyme chuyển hoá amino acid phenylalanine. Trẻ mang kiểu gene gây bệnh, nếu được phát hiện sớm và ăn theo chế độ ít phenylalanine, vẫn phát triển trí tuệ gần như bình thường. Ví dụ này cho thấy`,
      options: [
        r`kiểu hình là kết quả của sự tương tác giữa kiểu gene và môi trường.`,
        r`chế độ ăn đã biến allele gây bệnh thành allele bình thường.`,
        r`bệnh PKU không phải là bệnh di truyền.`,
        r`trẻ được ăn kiêng sẽ không truyền allele gây bệnh cho con.`,
      ],
      answer: 0,
      explain: r`Kiểu gene của trẻ không đổi, trẻ vẫn mang và vẫn có thể truyền allele gây bệnh. Chỉ có môi trường (chế độ ăn) thay đổi nên kiểu hình thay đổi. Cùng một kiểu gene có thể cho kiểu hình khác nhau trong các môi trường khác nhau.`,
    },
    {
      q: r`Người ta so sánh trình tự amino acid của cùng một loại protein ở người và ở bốn loài động vật có xương sống. Số amino acid khác với người được ghi trong bảng. Dựa vào số liệu này, thứ tự các loài có quan hệ họ hàng với người từ gần đến xa là`,
      table: {
        head: ["Loài", "Loài 1", "Loài 2", "Loài 3", "Loài 4"],
        rows: [["Số amino acid khác với người", "8", "1", "23", "45"]],
      },
      options: [
        r`loài 4, loài 3, loài 1, loài 2.`,
        r`loài 1, loài 2, loài 3, loài 4.`,
        r`loài 2, loài 3, loài 1, loài 4.`,
        r`loài 2, loài 1, loài 3, loài 4.`,
      ],
      answer: 3,
      explain: r`Hai loài tách khỏi tổ tiên chung càng muộn thì càng ít thời gian tích luỹ đột biến, nên trình tự amino acid càng giống nhau. Số sai khác tăng dần: loài 2 (1), loài 1 (8), loài 3 (23), loài 4 (45). Đây là bằng chứng sinh học phân tử.`,
    },
    {
      q: r`Một quần thể chim trên một đảo nhỏ có khoảng 500 cá thể. Một cơn bão lớn làm chết phần lớn số chim, chỉ còn 20 cá thể sống sót một cách tình cờ, không liên quan đến đặc điểm thích nghi. Tần số allele của quần thể sau bão khác hẳn trước bão. Nhân tố tiến hoá chủ yếu gây ra sự thay đổi này là`,
      options: [r`chọn lọc tự nhiên.`, r`phiêu bạt di truyền.`, r`dòng gene.`, r`đột biến.`],
      answer: 1,
      explain: r`Cá thể sống sót là do may rủi, không phải do thích nghi hơn, nên đây không phải là chọn lọc tự nhiên. Sự thay đổi tần số allele do yếu tố ngẫu nhiên, đặc biệt mạnh khi quần thể còn rất nhỏ, là phiêu bạt di truyền.`,
    },
    {
      q: r`Nhân tố tiến hoá nào sau đây tạo ra các allele mới, cung cấp nguồn nguyên liệu sơ cấp cho quá trình tiến hoá?`,
      options: [r`Giao phối không ngẫu nhiên.`, r`Chọn lọc tự nhiên.`, r`Đột biến.`, r`Phiêu bạt di truyền.`],
      answer: 2,
      explain: r`Chỉ đột biến gene mới làm xuất hiện allele mới. Chọn lọc tự nhiên và phiêu bạt di truyền chỉ làm thay đổi tần số các allele đã có; giao phối không ngẫu nhiên chỉ làm thay đổi tần số kiểu gene.`,
    },
    {
      q: r`Trên một bãi đá ven biển, mỗi cặp chim biển bảo vệ một khoảng nhỏ quanh tổ của mình, nên các tổ nằm cách nhau những khoảng gần như bằng nhau. Đây là kiểu phân bố cá thể nào của quần thể và nó thường gặp trong điều kiện nào?`,
      options: [
        r`Phân bố đều; khi các cá thể cạnh tranh gay gắt với nhau.`,
        r`Phân bố theo nhóm; khi các cá thể hỗ trợ nhau chống lại kẻ thù.`,
        r`Phân bố ngẫu nhiên; khi các cá thể không cạnh tranh với nhau.`,
        r`Phân bố theo nhóm; khi nguồn sống phân bố không đồng đều.`,
      ],
      answer: 0,
      explain: r`Các tổ cách đều nhau là kiểu phân bố đều. Kiểu này xuất hiện khi điều kiện sống phân bố khá đồng đều và các cá thể cạnh tranh gay gắt (ở đây là tranh giành chỗ làm tổ), giúp giảm mức độ cạnh tranh.`,
    },
    {
      q: r`Hình bên cho biết giới hạn sinh thái về nhiệt độ của hai loài cá M và N. Một hồ nước có nhiệt độ nước trong năm dao động từ $8\,^\circ\mathrm{C}$ đến $32\,^\circ\mathrm{C}$. Xét riêng nhân tố nhiệt độ, nhận định nào sau đây đúng?`,
      figure: toleranceFigure,
      options: [
        r`Cả hai loài đều sống được quanh năm trong hồ.`,
        r`Chỉ loài N sống được quanh năm trong hồ.`,
        r`Chỉ loài M sống được quanh năm trong hồ.`,
        r`Không loài nào sống được quanh năm trong hồ.`,
      ],
      answer: 2,
      explain: r`Loài M chịu được từ $4\,^\circ\mathrm{C}$ đến $36\,^\circ\mathrm{C}$, bao trùm cả khoảng $8$ đến $32\,^\circ\mathrm{C}$ của hồ. Loài N chỉ chịu được từ $12\,^\circ\mathrm{C}$ đến $30\,^\circ\mathrm{C}$, nên sẽ chết khi nước lạnh dưới $12\,^\circ\mathrm{C}$ hoặc nóng trên $30\,^\circ\mathrm{C}$.`,
    },
    {
      q: r`Trong chu trình carbon, carbon từ khí quyển đi vào quần xã sinh vật chủ yếu nhờ quá trình`,
      options: [
        r`hô hấp của động vật và thực vật.`,
        r`phân giải xác sinh vật của vi sinh vật.`,
        r`đốt cháy nhiên liệu hoá thạch.`,
        r`quang hợp của sinh vật sản xuất.`,
      ],
      answer: 3,
      explain: r`Sinh vật sản xuất hấp thụ $\mathrm{CO_2}$ và dùng nó để tổng hợp chất hữu cơ trong quang hợp. Hô hấp, phân giải và đốt nhiên liệu đều trả $\mathrm{CO_2}$ về khí quyển.`,
    },
    {
      q: r`Cây thanh long (họ Xương rồng) mở khí khổng vào ban đêm để lấy $\mathrm{CO_2}$ và đóng khí khổng vào ban ngày. Thanh long thuộc nhóm thực vật nào và đặc điểm này có ý nghĩa gì?`,
      options: [
        r`Thực vật $\mathrm{C_3}$; giúp cây tăng cường độ hô hấp vào ban đêm.`,
        r`Thực vật CAM; giúp cây hạn chế mất nước trong điều kiện khô hạn.`,
        r`Thực vật $\mathrm{C_4}$; giúp cây hấp thụ được nhiều ánh sáng hơn.`,
        r`Thực vật CAM; giúp cây thực hiện pha sáng vào ban đêm.`,
      ],
      answer: 1,
      explain: r`Thực vật CAM cố định $\mathrm{CO_2}$ vào ban đêm, khi không khí mát và ẩm hơn, rồi dùng lượng $\mathrm{CO_2}$ dự trữ đó cho chu trình Calvin vào ban ngày. Nhờ đóng khí khổng ban ngày, cây mất rất ít nước. Pha sáng luôn cần ánh sáng nên không thể diễn ra ban đêm.`,
    },
    {
      q: r`Sau mũi tiêm vaccine thứ nhất, lượng kháng thể trong máu tăng chậm và thấp. Sau mũi tiêm nhắc lại cùng loại vaccine, lượng kháng thể tăng nhanh hơn và cao hơn nhiều. Nguyên nhân là`,
      options: [
        r`kháng thể tạo ra sau mũi thứ nhất được giữ nguyên trong máu suốt đời.`,
        r`trong vaccine của mũi nhắc lại có sẵn một lượng lớn kháng thể.`,
        r`các tế bào nhớ tạo ra sau mũi thứ nhất nhanh chóng tăng sinh và biệt hoá khi gặp lại kháng nguyên.`,
        r`mũi nhắc lại chỉ kích thích các phản ứng miễn dịch không đặc hiệu.`,
      ],
      answer: 2,
      explain: r`Lần tiếp xúc đầu tiên với kháng nguyên tạo ra các tế bào nhớ. Khi gặp lại đúng kháng nguyên đó, tế bào nhớ tăng sinh nhanh và tạo ra nhiều tế bào tiết kháng thể: đó là đáp ứng miễn dịch thứ phát. Vaccine chứa kháng nguyên, không chứa kháng thể.`,
    },
    {
      q: r`Để chuối xanh chín nhanh và chín đều, người ta thường xếp chuối trong thùng kín cùng với vài quả đã chín. Hormone thực vật do quả chín tiết ra, thúc đẩy quả xanh chín nhanh là`,
      options: [r`ethylene.`, r`auxin.`, r`gibberellin.`, r`cytokinin.`],
      answer: 0,
      explain: r`Ethylene là hormone dạng khí, được quả chín sinh ra nhiều và kích thích các quả xung quanh chín theo. Thùng kín giữ cho khí ethylene không bay đi.`,
    },
  ],

  part2: [
    {
      q: r`Ở một loài thực vật, màu hoa do hai gene phân li độc lập quy định theo con đường sau: chất không màu 1 được enzyme A biến thành chất không màu 2, rồi chất không màu 2 được enzyme B biến thành sắc tố đỏ. Allele $A$ quy định enzyme A, allele $B$ quy định enzyme B; các allele lặn $a$ và $b$ không tạo ra enzyme có hoạt tính. Lai hai cây hoa trắng thuần chủng với nhau thu được F1 toàn cây hoa đỏ. Cho F1 tự thụ phấn thu được F2 có tỉ lệ $9$ cây hoa đỏ $: 7$ cây hoa trắng.`,
      statements: [
        {
          text: r`Cây có kiểu gene $aaBB$ có hoa trắng vì không tạo được chất không màu 2, dù vẫn có enzyme B.`,
          answer: true,
          explain: r`Cây $aaBB$ không có enzyme A nên chất không màu 1 không được biến thành chất không màu 2. Enzyme B có mặt nhưng không có cơ chất để tạo sắc tố đỏ, nên hoa trắng.`,
        },
        {
          text: r`Trong số các cây hoa đỏ ở F2, cây mà khi tự thụ phấn cho đời con toàn hoa đỏ chiếm $\dfrac{1}{9}$.`,
          answer: true,
          steps: [
            r`F1 là $AaBb$. Hoa đỏ F2 ($A\_B\_$) gồm: $1AABB : 2AABb : 2AaBB : 4AaBb$, tổng là 9 phần.`,
            r`Cây tự thụ phấn cho đời con toàn hoa đỏ phải không mang allele lặn nào, tức là $AABB$.`,
            r`Các cây $AABb$, $AaBB$, $AaBb$ khi tự thụ phấn đều sinh ra một số cây hoa trắng.`,
            r`Tỉ lệ cần tìm: $\dfrac{1}{9}$.`,
          ],
        },
        {
          text: r`Cho cây F1 lai với cây có kiểu gene $aabb$, đời con có tỉ lệ $1$ cây hoa đỏ $: 1$ cây hoa trắng.`,
          answer: false,
          steps: [
            r`$AaBb \times aabb$ cho đời con: $\frac{1}{4}AaBb : \frac{1}{4}Aabb : \frac{1}{4}aaBb : \frac{1}{4}aabb$.`,
            r`Chỉ $AaBb$ có đủ hai enzyme nên có hoa đỏ; ba kiểu gene còn lại đều hoa trắng.`,
            r`Tỉ lệ kiểu hình là $1$ hoa đỏ $: 3$ hoa trắng, không phải $1 : 1$.`,
          ],
        },
        {
          text: r`Cho tất cả các cây hoa trắng ở F2 giao phấn ngẫu nhiên với nhau, theo lí thuyết cây hoa đỏ ở đời con chiếm $\dfrac{4}{49}$.`,
          answer: false,
          steps: [
            r`Hoa trắng F2 gồm: $1AAbb : 2Aabb : 1aaBB : 2aaBb : 1aabb$, tổng là 7 phần.`,
            r`Tỉ lệ giao tử của cả nhóm: $Ab = \frac{1}{7} + \frac{2}{7} \cdot \frac{1}{2} = \frac{2}{7}$; tương tự $aB = \frac{2}{7}$; còn lại $ab = \frac{3}{7}$. Không có giao tử $AB$.`,
            r`Cây hoa đỏ ($A\_B\_$) chỉ được tạo ra khi giao tử $Ab$ gặp giao tử $aB$.`,
            r`Có hai cách gặp (bố cho $Ab$, mẹ cho $aB$ hoặc ngược lại): $2 \cdot \frac{2}{7} \cdot \frac{2}{7} = \frac{8}{49}$.`,
            r`Vậy hoa đỏ chiếm $\frac{8}{49}$, không phải $\frac{4}{49}$.`,
          ],
        },
      ],
    },
    {
      q: r`Một loài thằn lằn sống ở đất liền, con đực có yếm cổ màu vàng và xoè yếm để gọi bạn tình. Từ lâu, một số cá thể đã phát tán ra ba hòn đảo P, Q, R và lập nên các quần thể mới. Các nhà khoa học ghi lại màu yếm của con đực trên mỗi đảo, rồi ghép đôi thằn lằn đảo với thằn lằn đất liền trong điều kiện nuôi. Kết quả ở bảng sau.`,
      table: {
        head: ["Quần thể", "Cách đất liền", "Màu yếm con đực", "Khi ghép đôi với thằn lằn đất liền"],
        rows: [
          ["Đảo P", "2 km", "Vàng", "Giao phối bình thường, con lai sinh sản bình thường"],
          ["Đảo Q", "40 km", "Cam", "Có giao phối, con lai sống khoẻ nhưng không sinh sản được"],
          ["Đảo R", "95 km", "Đỏ", "Con cái không đáp lại tín hiệu yếm, không giao phối"],
        ],
      },
      statements: [
        {
          text: r`Theo kết quả trên, quần thể đảo P và quần thể đất liền chưa cách li sinh sản với nhau.`,
          answer: true,
          explain: r`Hai quần thể vẫn giao phối bình thường và sinh con lai có khả năng sinh sản, nên chưa có cách li sinh sản. Chúng vẫn thuộc cùng một loài.`,
        },
        {
          text: r`Việc thằn lằn cái không đáp lại tín hiệu yếm của con đực khác quần thể (đảo R và đất liền) là một dạng cách li sau hợp tử.`,
          answer: false,
          explain: r`Hai bên không giao phối nên không có hợp tử nào được tạo ra. Đây là cách li tập tính, một dạng cách li trước hợp tử.`,
        },
        {
          text: r`Giữa quần thể đảo Q và quần thể đất liền đã có cách li sau hợp tử.`,
          answer: true,
          explain: r`Con lai được sinh ra và sống khoẻ nhưng bất thụ, nên gene của hai quần thể không trộn lẫn được qua các thế hệ. Con lai bất thụ là một dạng cách li sau hợp tử.`,
        },
        {
          text: r`Nếu hằng năm có nhiều thằn lằn đất liền trôi dạt theo bè gỗ đến đảo P và sinh sản ở đó, thì sự khác biệt về vốn gene giữa quần thể đảo P và quần thể đất liền sẽ tăng lên nhanh hơn.`,
          answer: false,
          explain: r`Cá thể di cư mang allele của quần thể đất liền vào quần thể đảo P. Dòng gene làm vốn gene của hai quần thể giống nhau hơn, tức là làm chậm sự phân hoá. Sự khác biệt chỉ tích luỹ nhanh khi dòng gene bị hạn chế, như ở các đảo xa Q và R.`,
        },
      ],
    },
    {
      q: r`Một hồ nước ngọt có ba loài cá bản địa A, B, C và một loài tôm bản địa. Cá A và cá B ăn động vật phù du; cá C là cá dữ, ăn cá A và cá B; tôm ăn mùn bã hữu cơ. Sau đó, một loài cá dữ ngoại lai (loài X) theo kênh dẫn nước lọt vào hồ. Loài X ăn cá A, cá B và tôm; loài X và cá C không ăn thịt nhau. Người ta kéo lưới theo cùng một cách ở cùng các điểm trước khi có loài X và 5 năm sau khi có loài X. Số cá thể trung bình mỗi mẻ lưới được ghi trong bảng.`,
      table: {
        head: ["Loài", "Trước khi có loài X", "Sau 5 năm"],
        rows: [
          ["Cá A", "400", "60"],
          ["Cá B", "250", "0"],
          ["Cá C", "50", "10"],
          ["Tôm bản địa", "300", "90"],
          ["Loài X", "0", "240"],
        ],
      },
      statements: [
        {
          text: r`Số loài bắt được trong lưới sau 5 năm ít hơn số loài bắt được trước khi có loài X.`,
          answer: false,
          explain: r`Trước khi có loài X, lưới bắt được 4 loài: cá A, cá B, cá C và tôm. Sau 5 năm vẫn bắt được 4 loài: cá A, cá C, tôm và loài X. Cá B biến mất nhưng loài X xuất hiện nên số loài không đổi, chỉ có thành phần loài thay đổi.`,
        },
        {
          text: r`Sau 5 năm, loài X là loài có số cá thể nhiều nhất, chiếm $60\%$ tổng số cá thể bắt được.`,
          answer: true,
          steps: [
            r`Tổng số cá thể sau 5 năm: $60 + 0 + 10 + 90 + 240 = 400$.`,
            r`Loài X có 240 cá thể, nhiều hơn mọi loài còn lại.`,
            r`Tỉ lệ của loài X: $\dfrac{240}{400} = 60\%$.`,
          ],
        },
        {
          text: r`Quan hệ giữa loài X và cá C là cạnh tranh khác loài.`,
          answer: true,
          explain: r`Hai loài không ăn thịt nhau nhưng cùng ăn cá A và cá B, tức là dùng chung một nguồn thức ăn có hạn. Đó là cạnh tranh khác loài. Khi cá A và cá B giảm mạnh, cá C thiếu thức ăn nên cũng giảm theo.`,
        },
        {
          text: r`Vì cá A và cá B là hai loài ăn động vật phù du chủ yếu của hồ, có thể dự đoán sau 5 năm lượng động vật phù du trong hồ giảm mạnh.`,
          answer: false,
          explain: r`Tổng số cá ăn động vật phù du giảm từ $400 + 250 = 650$ xuống còn $60$ cá thể mỗi mẻ lưới. Động vật phù du ít bị ăn hơn nên nhiều khả năng sẽ tăng lên, không giảm. Tác động của loài X lan xuống cả những bậc dinh dưỡng mà nó không trực tiếp ăn.`,
        },
      ],
    },
    {
      q: r`Người A (khoẻ mạnh) và người B (mắc bệnh đái tháo đường, chưa điều trị) cùng ăn một bữa sáng giống nhau vào phút 0. Nồng độ glucose trong máu của hai người được đo 30 phút một lần trong 3 giờ. Kết quả ở đồ thị (nét liền: người A; nét đứt: người B) và ở bảng dưới đây (đơn vị: mmol/L).`,
      figure: glucoseGraph,
      table: {
        head: ["Phút", "0", "30", "60", "90", "120", "150", "180"],
        rows: [
          ["Người A", "5,0", "7,5", "7,0", "6,0", "5,0", "4,8", "5,0"],
          ["Người B", "8,0", "11,0", "13,5", "14,0", "13,0", "12,0", "11,0"],
        ],
      },
      statements: [
        {
          text: r`Ở người A, từ phút 30 đến phút 120, glucose máu giảm chủ yếu do tuyến tuỵ tăng tiết insulin, làm các tế bào tăng nhận glucose và gan tăng chuyển glucose thành glycogen.`,
          answer: true,
          explain: r`Glucose máu tăng sau bữa ăn kích thích các tế bào $\beta$ của đảo tuỵ tiết insulin. Insulin làm tế bào cơ thể tăng hấp thụ glucose và làm gan chuyển glucose thành glycogen dự trữ, nên glucose máu trở về khoảng $5$ mmol/L.`,
        },
        {
          text: r`Ở người A, khi glucose máu xuống $4{,}8$ mmol/L ở phút 150 (thấp hơn mức ban đầu), tuyến tuỵ tăng tiết glucagon làm gan phân giải glycogen thành glucose đưa vào máu.`,
          answer: true,
          explain: r`Khi glucose máu giảm xuống thấp hơn mức ổn định ban đầu, các tế bào $\alpha$ của đảo tuỵ tăng tiết glucagon. Glucagon làm gan phân giải glycogen thành glucose, nhờ đó glucose máu tăng trở lại $5{,}0$ mmol/L ở phút 180. Đây là cơ chế điều hoà ngược giữ cân bằng nội môi.`,
        },
        {
          text: r`Ở mọi thời điểm đo, nồng độ glucose máu của người B đều cao gấp hơn 2 lần của người A.`,
          answer: false,
          steps: [
            r`Tính tỉ số B chia A ở từng thời điểm: phút 0 là $\dfrac{8{,}0}{5{,}0} = 1{,}6$; phút 30 là $\dfrac{11{,}0}{7{,}5} \approx 1{,}47$; phút 60 là $\dfrac{13{,}5}{7{,}0} \approx 1{,}93$.`,
            r`Ba tỉ số này đều nhỏ hơn 2.`,
            r`Chỉ từ phút 90 trở đi tỉ số mới lớn hơn 2 (ví dụ phút 90: $\dfrac{14{,}0}{6{,}0} \approx 2{,}33$). Vậy nhận định sai.`,
          ],
        },
        {
          text: r`Sau khi được tiêm insulin, glucose máu của người B giảm nhanh về gần mức của người A. Kết quả này phù hợp với giả thuyết: tuyến tuỵ của người B tiết không đủ insulin, còn các tế bào đích vẫn đáp ứng với insulin.`,
          answer: true,
          explain: r`Nếu tế bào đích không còn đáp ứng với insulin thì tiêm thêm insulin sẽ ít có tác dụng. Ở đây glucose máu giảm nhanh sau khi tiêm, chứng tỏ tế bào đích vẫn đáp ứng tốt và nguyên nhân là cơ thể thiếu insulin.`,
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Ở một vi khuẩn, vùng mã hoá của một phân tử mRNA, tính từ codon mở đầu đến hết codon kết thúc, dài $753$ nucleotide. Gene tương ứng phiên mã 4 lần, mỗi phân tử mRNA tạo ra đều có 6 ribosome trượt qua một lần. Môi trường nội bào đã cung cấp tổng cộng bao nhiêu amino acid cho quá trình dịch mã này (tính cả amino acid mở đầu)?`,
      answer: "6000",
      steps: [
        r`Số codon của vùng mã hoá: $\dfrac{753}{3} = 251$ codon.`,
        r`Codon kết thúc không mã hoá amino acid, nên mỗi chuỗi polypeptide cần $251 - 1 = 250$ amino acid.`,
        r`Số chuỗi polypeptide được tổng hợp: $4$ mRNA $\cdot\ 6$ ribosome $= 24$ chuỗi.`,
        r`Tổng số amino acid môi trường cung cấp: $24 \cdot 250 = 6000$.`,
      ],
    },
    {
      q: r`Ở một loài thực vật, allele $A$ (hoa đỏ) trội hoàn toàn so với allele $a$ (hoa trắng). Các cây tứ bội giảm phân bình thường, chỉ tạo giao tử lưỡng bội và các giao tử có sức sống như nhau. Cho phép lai giữa hai cây tứ bội $AAaa \times Aaaa$, thu được $600$ cây con. Theo lí thuyết, trong số đó có bao nhiêu cây hoa đỏ?`,
      answer: "550",
      steps: [
        r`Cây $AAaa$ cho giao tử: $\frac{1}{6}AA : \frac{4}{6}Aa : \frac{1}{6}aa$.`,
        r`Cây $Aaaa$ cho giao tử: $\frac{1}{2}Aa : \frac{1}{2}aa$.`,
        r`Cây hoa trắng có kiểu gene $aaaa$, tạo ra khi giao tử $aa$ gặp giao tử $aa$: $\frac{1}{6} \cdot \frac{1}{2} = \frac{1}{12}$.`,
        r`Cây hoa đỏ chiếm $1 - \frac{1}{12} = \frac{11}{12}$.`,
        r`Số cây hoa đỏ: $\frac{11}{12} \cdot 600 = 550$ cây.`,
      ],
    },
    {
      q: r`Một quần thể hươu trong khu bảo tồn có $2000$ cá thể vào đầu năm thứ nhất. Mỗi năm, số hươu sinh ra bằng $12\%$ và số hươu chết đi bằng $8\%$ số cá thể có ở đầu năm đó; ngoài ra mỗi năm có 30 cá thể nhập cư và 10 cá thể xuất cư. Theo lí thuyết, cuối năm thứ hai quần thể có bao nhiêu cá thể?`,
      answer: "2204",
      steps: [
        r`Kích thước quần thể cuối năm = số đầu năm + sinh ra $-$ chết đi + nhập cư $-$ xuất cư.`,
        r`Năm thứ nhất: sinh ra $12\% \cdot 2000 = 240$; chết đi $8\% \cdot 2000 = 160$.`,
        r`Cuối năm thứ nhất: $2000 + 240 - 160 + 30 - 10 = 2100$ cá thể.`,
        r`Năm thứ hai: sinh ra $12\% \cdot 2100 = 252$; chết đi $8\% \cdot 2100 = 168$.`,
        r`Cuối năm thứ hai: $2100 + 252 - 168 + 30 - 10 = 2204$ cá thể.`,
      ],
    },
    {
      q: r`Để ước tính số cá chép trong một ao rộng $2500\ \mathrm{m^2}$, người ta bắt 120 con, đánh dấu rồi thả lại ao. Vài ngày sau, họ bắt ngẫu nhiên 150 con thì thấy có 24 con mang dấu. Giả sử tỉ lệ cá mang dấu trong lần bắt thứ hai bằng tỉ lệ cá mang dấu trong cả ao và số cá trong ao không đổi giữa hai lần bắt. Mật độ cá chép trong ao là bao nhiêu con trên một mét vuông? (Viết dưới dạng số thập phân.)`,
      answer: "0,3",
      steps: [
        r`Gọi $N$ là số cá chép trong ao. Cả ao có 120 con mang dấu, nên tỉ lệ cá mang dấu là $\dfrac{120}{N}$.`,
        r`Trong lần bắt thứ hai, tỉ lệ cá mang dấu là $\dfrac{24}{150} = 0{,}16$.`,
        r`Hai tỉ lệ bằng nhau: $\dfrac{120}{N} = 0{,}16$, suy ra $N = \dfrac{120}{0{,}16} = 750$ con.`,
        r`Mật độ: $\dfrac{750}{2500} = 0{,}3$ con trên một mét vuông.`,
      ],
    },
    {
      q: r`Ở người, bệnh bạch tạng do allele lặn $a$ trên nhiễm sắc thể thường quy định; bệnh mù màu đỏ - lục do allele lặn $b$ trên vùng không tương đồng của nhiễm sắc thể X quy định. Một cặp vợ chồng đều không mắc cả hai bệnh. Người chồng có mẹ bị bạch tạng. Người vợ có bố bị mù màu, có em trai bị bạch tạng, còn bố mẹ của vợ đều không bị bạch tạng. Xác suất để con đầu lòng của họ là con trai và không mắc bệnh nào trong hai bệnh trên là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)`,
      answer: "20,8",
      steps: [
        r`Bệnh bạch tạng: chồng bình thường, có mẹ $aa$ nên chồng là $Aa$. Em trai vợ $aa$ mà bố mẹ vợ bình thường nên bố mẹ vợ đều là $Aa$; vợ bình thường nên vợ là $\frac{1}{3}AA$ hoặc $\frac{2}{3}Aa$.`,
        r`Xác suất con bị bạch tạng: $\frac{2}{3} \cdot \frac{1}{4} = \frac{1}{6}$. Xác suất con không bị bạch tạng: $\frac{5}{6}$.`,
        r`Bệnh mù màu: chồng bình thường là $X^BY$. Bố vợ là $X^bY$ nên vợ chắc chắn nhận $X^b$ từ bố; vợ bình thường nên vợ là $X^BX^b$.`,
        r`$X^BX^b \times X^BY$ cho đời con: $\frac{1}{4}X^BX^B : \frac{1}{4}X^BX^b : \frac{1}{4}X^BY : \frac{1}{4}X^bY$. Con trai không mù màu ($X^BY$) chiếm $\frac{1}{4}$.`,
        r`Hai bệnh di truyền độc lập: $\frac{5}{6} \cdot \frac{1}{4} = \frac{5}{24} \approx 0{,}2083$.`,
        r`Đổi ra phần trăm và làm tròn: $20{,}8\%$.`,
      ],
    },
    {
      q: r`Trong một quần thể người đang cân bằng di truyền, bệnh mù màu đỏ - lục do allele lặn $b$ trên vùng không tương đồng của nhiễm sắc thể X quy định, và có $8\%$ nam giới bị mù màu. Một phụ nữ nhìn màu bình thường trong quần thể này (không biết kiểu gene) kết hôn với một người đàn ông nhìn màu bình thường, họ sinh được một con trai. Xác suất để người con trai này bị mù màu là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)`,
      answer: "7,4",
      steps: [
        r`Nam giới chỉ có một nhiễm sắc thể X nên tỉ lệ nam mù màu bằng tần số allele $b$: $q = 0{,}08$, suy ra $p = 0{,}92$.`,
        r`Ở nữ giới: $X^BX^B = p^2 = 0{,}8464$; $X^BX^b = 2pq = 0{,}1472$; $X^bX^b = q^2 = 0{,}0064$.`,
        r`Người vợ nhìn màu bình thường, nên xác suất vợ mang allele bệnh là $\dfrac{0{,}1472}{0{,}8464 + 0{,}1472} = \dfrac{0{,}1472}{0{,}9936} \approx 0{,}1481$.`,
        r`Con trai nhận Y từ bố và X từ mẹ, nên kiểu gene của bố không ảnh hưởng. Nếu mẹ là $X^BX^b$ thì con trai bị mù màu với xác suất $\frac{1}{2}$.`,
        r`Xác suất con trai bị mù màu: $0{,}1481 \cdot \frac{1}{2} \approx 0{,}0741$.`,
        r`Đổi ra phần trăm và làm tròn: $7{,}4\%$.`,
      ],
    },
  ],
};
