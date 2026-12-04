// Đề thi thử tốt nghiệp THPT môn Sinh học, số 1 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

const antibodyGraph = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="50" y1="180" x2="345" y2="180" stroke-width="1.5"/>
<line x1="50" y1="180" x2="50" y2="15" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="50" y1="142.5" x2="340" y2="142.5"/><line x1="50" y1="105" x2="340" y2="105"/><line x1="50" y1="67.5" x2="340" y2="67.5"/><line x1="50" y1="30" x2="340" y2="30"/></g>
<g stroke="none" text-anchor="end"><text x="44" y="184">0</text><text x="44" y="146">25</text><text x="44" y="109">50</text><text x="44" y="71">75</text><text x="44" y="34">100</text></g>
<g stroke="none" text-anchor="middle"><text x="50" y="196">0</text><text x="85" y="196">7</text><text x="120" y="196">14</text><text x="155" y="196">21</text><text x="190" y="196">28</text><text x="225" y="196">35</text><text x="260" y="196">42</text><text x="295" y="196">49</text><text x="330" y="196">56</text><text x="200" y="214">Ngày</text></g>
<text x="12" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 12 100)">Nồng độ kháng thể (đơn vị)</text>
<line x1="190" y1="180" x2="190" y2="30" stroke-width="1" stroke-dasharray="5 4"/>
<g stroke="none"><text x="56" y="152">Tiêm lần 1</text><text x="185" y="26" text-anchor="end">Tiêm lần 2</text></g>
<polyline fill="none" stroke-width="2" points="50,180 75,180 100,171 120,165 155,169.5 190,174 205,120 225,45 240,30 275,48 330,75"/>
</svg>`;

const energyPyramid = `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.5"><rect x="125" y="24" width="110" height="34"/><rect x="90" y="58" width="180" height="34"/><rect x="50" y="92" width="260" height="34"/><rect x="10" y="126" width="340" height="34"/></g>
<g stroke="none" text-anchor="middle"><text x="180" y="45">Cá dữ: 44</text><text x="180" y="79">Cá nhỏ: 352</text><text x="180" y="113">Động vật phù du: 4 400</text><text x="180" y="147">Thực vật phù du: 40 000</text><text x="180" y="14" font-size="11">(Hình không vẽ theo tỉ lệ)</text></g>
</svg>`;

export default {
  part1: [
    {
      q: r`Trong quá trình dịch mã, phân tử nào sau đây mang amino acid tới ribosome và có bộ ba đối mã (anticodon)?`,
      options: [r`mRNA.`, r`rRNA.`, r`tRNA.`, r`DNA.`],
      answer: 2,
      explain: r`Mỗi tRNA gắn với một amino acid ở một đầu và có anticodon khớp bổ sung với codon trên mRNA. mRNA là bản mã, rRNA cùng protein tạo nên ribosome.`,
    },
    {
      q: r`Vi khuẩn E. coli được nuôi nhiều thế hệ trong môi trường chỉ có nitrogen nặng $\mathrm{^{15}N}$ nên mọi phân tử DNA đều chỉ chứa $\mathrm{^{15}N}$. Người ta chuyển chúng sang môi trường chỉ có $\mathrm{^{14}N}$ và cho phân chia đúng 2 lần. Trong số các phân tử DNA thu được, phân tử chứa cả $\mathrm{^{15}N}$ và $\mathrm{^{14}N}$ chiếm tỉ lệ`,
      options: [r`$\dfrac{1}{4}$.`, r`$\dfrac{1}{2}$.`, r`$\dfrac{3}{4}$.`, r`$1$.`],
      answer: 1,
      steps: [
        r`DNA tái bản theo nguyên tắc bán bảo toàn: mỗi phân tử con giữ một mạch cũ và có một mạch mới.`,
        r`Xét một phân tử DNA ban đầu (hai mạch $\mathrm{^{15}N}$). Sau 2 lần tái bản có $2^2 = 4$ phân tử.`,
        r`Hai mạch $\mathrm{^{15}N}$ cũ nằm trong 2 phân tử khác nhau, mạch còn lại của chúng là $\mathrm{^{14}N}$. Hai phân tử kia chỉ có $\mathrm{^{14}N}$.`,
        r`Tỉ lệ phân tử chứa cả hai loại nitrogen: $\dfrac{2}{4} = \dfrac{1}{2}$.`,
      ],
    },
    {
      q: r`Một bộ ba trên mạch mã gốc của một gene là $3'$-ACC-$5'$, ứng với codon $5'$-UGG-$3'$ trên mRNA (mã hoá tryptophan). Một đột biến thay thế biến bộ ba này thành $3'$-ATC-$5'$. Biết $5'$-UAG-$3'$ là codon kết thúc. So với chuỗi polypeptide bình thường, chuỗi polypeptide do gene đột biến quy định`,
      options: [
        r`ngắn hơn, vì dịch mã dừng lại sớm.`,
        r`dài hơn, vì có thêm amino acid.`,
        r`dài bằng, chỉ khác một amino acid.`,
        r`không có gì thay đổi.`,
      ],
      answer: 0,
      steps: [
        r`Viết codon mới theo nguyên tắc bổ sung với mạch mã gốc: $3'$-ATC-$5'$ cho codon $5'$-UAG-$3'$.`,
        r`UAG là codon kết thúc, không mã hoá amino acid.`,
        r`Ribosome gặp UAG thì dừng dịch mã ngay tại đó, các codon phía sau không được dịch.`,
        r`Vậy chuỗi polypeptide ngắn hơn bình thường (đột biến vô nghĩa).`,
      ],
    },
    {
      q: r`Một nhiễm sắc thể có trình tự các gene là ABCDE●FGH (dấu ● là tâm động). Sau đột biến, trình tự trở thành ABEDC●FGH. Đột biến này`,
      options: [
        r`làm giảm số gene trên nhiễm sắc thể.`,
        r`làm tăng số gene trên nhiễm sắc thể.`,
        r`chuyển một số gene sang nhiễm sắc thể khác.`,
        r`làm thay đổi trình tự sắp xếp các gene, không làm đổi số gene trên nhiễm sắc thể.`,
      ],
      answer: 3,
      explain: r`Đoạn CDE bị đứt ra, quay $180^\circ$ rồi nối lại thành EDC: đây là đột biến đảo đoạn. Nhiễm sắc thể vẫn có đủ 8 gene A đến H, chỉ có thứ tự của chúng thay đổi.`,
    },
    {
      q: r`Dưa hấu không hạt là cây tam bội ($3n$), được tạo ra bằng cách lai cây tứ bội ($4n$) với cây lưỡng bội ($2n$). Quả của cây tam bội hầu như không có hạt vì`,
      options: [
        r`tế bào $3n$ không nguyên phân được.`,
        r`các nhiễm sắc thể không xếp được thành từng cặp trong giảm phân nên cây hầu như không tạo được giao tử bình thường.`,
        r`cây tam bội không ra hoa.`,
        r`cây tam bội bị mất các gene quy định sự hình thành hạt.`,
      ],
      answer: 1,
      explain: r`Mỗi nhóm có 3 nhiễm sắc thể tương đồng nên giảm phân bị rối loạn, hầu hết giao tử mất cân bằng và không thụ tinh được, vì vậy không có hạt. Cây tam bội vẫn nguyên phân, sinh trưởng và ra hoa bình thường, bộ gene không bị mất gene nào.`,
    },
    {
      q: r`Ở hoa mõm chó, lai cây hoa đỏ thuần chủng với cây hoa trắng thuần chủng thu được F1 toàn cây hoa hồng. Biết màu hoa do một gene có hai allele quy định. Cho cây F1 lai với cây hoa trắng, đời con có tỉ lệ kiểu hình là`,
      options: [
        r`1 hoa hồng : 1 hoa trắng.`,
        r`3 hoa đỏ : 1 hoa trắng.`,
        r`1 hoa đỏ : 2 hoa hồng : 1 hoa trắng.`,
        r`toàn hoa hồng.`,
      ],
      answer: 0,
      steps: [
        r`F1 có kiểu hình trung gian (hồng) nên allele đỏ $A$ trội không hoàn toàn so với allele trắng $a$: $AA$ đỏ, $Aa$ hồng, $aa$ trắng.`,
        r`Phép lai: $Aa$ (hồng) $\times$ $aa$ (trắng).`,
        r`Cây $Aa$ cho giao tử $\frac{1}{2}A : \frac{1}{2}a$; cây $aa$ chỉ cho giao tử $a$.`,
        r`Đời con: $\frac{1}{2}Aa : \frac{1}{2}aa$, tức 1 hoa hồng : 1 hoa trắng.`,
      ],
    },
    {
      q: r`Ở người, nhóm máu ABO do một gene có ba allele quy định: $I^A$ và $I^B$ đồng trội với nhau và đều trội so với $I^O$. Một cặp vợ chồng có chồng nhóm máu A, vợ nhóm máu B, sinh con đầu lòng nhóm máu O. Xác suất để đứa con thứ hai của họ có nhóm máu AB là`,
      options: [r`$\dfrac{1}{2}$.`, r`$\dfrac{1}{8}$.`, r`$\dfrac{1}{4}$.`, r`$0$.`],
      answer: 2,
      steps: [
        r`Con nhóm máu O có kiểu gene $I^OI^O$, nhận một allele $I^O$ từ bố và một từ mẹ.`,
        r`Vậy bố nhóm máu A có kiểu gene $I^AI^O$, mẹ nhóm máu B có kiểu gene $I^BI^O$.`,
        r`Bố cho giao tử $\frac{1}{2}I^A : \frac{1}{2}I^O$; mẹ cho giao tử $\frac{1}{2}I^B : \frac{1}{2}I^O$.`,
        r`Con nhóm máu AB ($I^AI^B$): $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.`,
      ],
    },
    {
      q: r`Một quần thể thực vật tự thụ phấn có thế hệ xuất phát (P) gồm $0{,}4AA : 0{,}4Aa : 0{,}2aa$. Sau 2 thế hệ tự thụ phấn liên tiếp, không có đột biến và chọn lọc, tỉ lệ kiểu gene $aa$ ở F2 là`,
      options: [r`$0{,}1$.`, r`$0{,}55$.`, r`$0{,}4$.`, r`$0{,}35$.`],
      answer: 3,
      steps: [
        r`Mỗi thế hệ tự thụ phấn, tỉ lệ kiểu gene dị hợp giảm còn một nửa.`,
        r`Sau 2 thế hệ: $Aa = 0{,}4 \cdot \left(\dfrac{1}{2}\right)^2 = 0{,}1$.`,
        r`Phần dị hợp mất đi là $0{,}4 - 0{,}1 = 0{,}3$, chia đều cho $AA$ và $aa$.`,
        r`$aa = 0{,}2 + \dfrac{0{,}3}{2} = 0{,}35$. (Còn $AA = 0{,}4 + 0{,}15 = 0{,}55$.)`,
      ],
    },
    {
      q: r`Từ một củ khoai tây, người ta tách các mầm để trồng thành nhiều cây có cùng kiểu gene. Đem các cây này trồng ở ba vùng có độ cao khác nhau thì chiều cao cây và khối lượng củ của chúng khác nhau rõ rệt. Kết luận nào sau đây đúng?`,
      options: [
        r`Kiểu hình là kết quả tương tác giữa kiểu gene và môi trường; các sai khác này không di truyền được.`,
        r`Điều kiện sống ở mỗi vùng đã làm thay đổi kiểu gene của cây.`,
        r`Lấy củ của cây cho củ to nhất đem trồng ở vùng khác thì chắc chắn vẫn thu được củ to như vậy.`,
        r`Khối lượng củ khoai tây chỉ phụ thuộc vào kiểu gene.`,
      ],
      answer: 0,
      explain: r`Các cây có cùng kiểu gene nhưng sống ở môi trường khác nhau nên biểu hiện kiểu hình khác nhau (thường biến). Kiểu gene không đổi nên các sai khác này không truyền cho đời sau; đem trồng ở vùng khác, kiểu hình lại thay đổi theo môi trường mới.`,
    },
    {
      q: r`Bảng dưới đây cho biết số amino acid khác với người trong cùng một loại chuỗi polypeptide ở bốn loài động vật P, Q, R, S. Nhận định nào sau đây đúng?`,
      table: {
        head: ["Loài", "P", "Q", "R", "S"],
        rows: [["Số amino acid khác với người", "8", "1", "27", "15"]],
      },
      options: [
        r`Loài R có quan hệ họ hàng gần với người nhất.`,
        r`Loài Q có quan hệ họ hàng với người gần hơn loài P.`,
        r`Bảng số liệu này là bằng chứng giải phẫu so sánh.`,
        r`Loài R và loài S không có chung tổ tiên với người.`,
      ],
      answer: 1,
      explain: r`Hai loài càng ít sai khác về trình tự amino acid thì tách khỏi tổ tiên chung càng muộn, tức quan hệ họ hàng càng gần. Q chỉ khác người 1 amino acid, P khác 8, nên Q gần người hơn P; R khác nhiều nhất nên xa nhất. Đây là bằng chứng sinh học phân tử, và việc cùng có loại protein này cho thấy các loài có chung nguồn gốc.`,
    },
    {
      q: r`Một quần thể ếch gồm 40 cá thể sống trong một ao nhỏ, allele $a$ có tần số $0{,}3$. Một trận lũ quét làm chết 32 cá thể bất kể kiểu gene. Ở 8 cá thể sống sót, tần số allele $a$ là $0{,}5$. Nhân tố tiến hoá đã làm thay đổi tần số allele của quần thể này là`,
      options: [r`chọn lọc tự nhiên.`, r`đột biến.`, r`phiêu bạt di truyền.`, r`giao phối không ngẫu nhiên.`],
      answer: 2,
      explain: r`Cá thể sống hay chết là do may rủi, không liên quan đến kiểu gene, nên tần số allele thay đổi một cách ngẫu nhiên: đó là phiêu bạt di truyền (yếu tố ngẫu nhiên), tác động mạnh ở quần thể nhỏ. Chọn lọc tự nhiên thì giữ lại cá thể có kiểu gene thích nghi hơn.`,
    },
    {
      q: r`Loài cỏ A có bộ nhiễm sắc thể $2n = 14$, loài cỏ B có $2n = 22$. Cây lai giữa hai loài bất thụ. Trong tự nhiên, một số cây lai được đa bội hoá (gấp đôi toàn bộ số nhiễm sắc thể) và trở thành loài mới C hữu thụ. Tế bào sinh dưỡng của loài C có bao nhiêu nhiễm sắc thể?`,
      options: [r`$18$.`, r`$28$.`, r`$44$.`, r`$36$.`],
      answer: 3,
      steps: [
        r`Giao tử của loài A có $n = 7$ nhiễm sắc thể, giao tử của loài B có $n = 11$ nhiễm sắc thể.`,
        r`Cây lai có $7 + 11 = 18$ nhiễm sắc thể, không có cặp tương đồng nên bất thụ.`,
        r`Đa bội hoá làm số nhiễm sắc thể tăng gấp đôi: $18 \cdot 2 = 36$.`,
        r`Loài C (thể song nhị bội) có 36 nhiễm sắc thể, gồm cả hai bộ $2n$ của A và B.`,
      ],
    },
    {
      q: r`Bảng dưới đây cho biết tỉ lệ số cá thể thuộc ba nhóm tuổi của ba quần thể cá cùng loài ở ba hồ. Nhận định nào sau đây đúng?`,
      table: {
        head: ["Quần thể", "Trước sinh sản", "Đang sinh sản", "Sau sinh sản"],
        rows: [
          ["I", "55%", "35%", "10%"],
          ["II", "40%", "40%", "20%"],
          ["III", "20%", "50%", "30%"],
        ],
      },
      options: [
        r`Quần thể I là quần thể suy thoái.`,
        r`Quần thể II sẽ tăng số lượng nhanh nhất.`,
        r`Quần thể III có xu hướng giảm số lượng cá thể.`,
        r`Cả ba quần thể đều ở trạng thái ổn định.`,
      ],
      answer: 2,
      explain: r`Quần thể III có nhóm trước sinh sản ít hơn hẳn nhóm đang sinh sản, tức thiếu lớp cá thể kế tiếp, nên số lượng sẽ giảm (quần thể suy thoái). Quần thể I có nhóm trước sinh sản nhiều nhất nên đang phát triển. Quần thể II có hai nhóm này bằng nhau nên ổn định.`,
    },
    {
      q: r`Trên cùng một loại cây lá kim, một số loài chim cùng ăn sâu bọ nhưng mỗi loài chủ yếu kiếm ăn ở một phần của tán cây: loài ở ngọn, loài ở giữa tán, loài ở các cành sát gốc. Sự phân chia này có ý nghĩa`,
      options: [
        r`làm giảm cạnh tranh giữa các loài, giúp chúng cùng chung sống.`,
        r`làm tăng cạnh tranh giữa các loài chim.`,
        r`làm các loài chim hỗ trợ nhau bắt mồi.`,
        r`làm giảm cạnh tranh giữa các cá thể cùng loài.`,
      ],
      answer: 0,
      explain: r`Các loài có nhu cầu thức ăn giống nhau nhưng kiếm ăn ở những vị trí khác nhau, tức ổ sinh thái của chúng đã phân li. Nhờ đó chúng ít tranh giành thức ăn của nhau và cùng tồn tại trên một cây.`,
    },
    {
      q: r`Nước giàu nitrogen và phosphorus từ đồng ruộng chảy vào một hồ nhỏ. Vài tuần sau, tảo phát triển phủ kín mặt hồ rồi chết hàng loạt, sau đó cá trong hồ cũng chết nhiều. Nguyên nhân chủ yếu làm cá chết là`,
      options: [
        r`tảo ăn hết thức ăn của cá.`,
        r`vi sinh vật phân giải xác tảo dùng nhiều $\mathrm{O_2}$ làm lượng $\mathrm{O_2}$ hoà tan trong nước giảm mạnh.`,
        r`tảo quang hợp làm nước hồ nóng lên.`,
        r`tảo quang hợp thải quá nhiều $\mathrm{O_2}$ vào nước.`,
      ],
      answer: 1,
      explain: r`Đây là hiện tượng phú dưỡng. Xác tảo là nguồn chất hữu cơ rất lớn cho vi sinh vật phân giải hiếu khí; chúng hô hấp mạnh làm cạn $\mathrm{O_2}$ hoà tan, cá thiếu $\mathrm{O_2}$ nên chết.`,
    },
    {
      q: r`Đặt một chậu cây non cạnh cửa sổ, vài ngày sau ngọn cây cong về phía ánh sáng. Hiện tượng này được giải thích là do`,
      options: [
        r`auxin tập trung nhiều hơn ở phía được chiếu sáng, làm tế bào phía đó dài ra nhanh hơn.`,
        r`phía được chiếu sáng quang hợp mạnh hơn nên lớn nhanh hơn.`,
        r`auxin tập trung nhiều hơn ở phía không được chiếu sáng, làm tế bào phía đó dài ra nhanh hơn.`,
        r`tế bào ở phía không được chiếu sáng mất nước nên co lại.`,
      ],
      answer: 2,
      explain: r`Khi ánh sáng chiếu từ một phía, auxin ở ngọn di chuyển sang phía tối. Tế bào phía tối dãn dài nhanh hơn phía sáng nên ngọn cong về phía ánh sáng (hướng sáng dương). Nếu phía sáng lớn nhanh hơn thì ngọn phải cong ra xa ánh sáng.`,
    },
    {
      q: r`Một người được tiêm cùng một loại vaccine hai lần, vào ngày 0 và ngày 28. Đồ thị cho thấy nồng độ kháng thể trong máu chống lại kháng nguyên của vaccine. Sau lần tiêm thứ hai, kháng thể được tạo ra nhanh hơn và nhiều hơn hẳn lần đầu chủ yếu là nhờ`,
      figure: antibodyGraph,
      options: [
        r`lượng kháng thể còn lại từ lần tiêm thứ nhất tự nhân lên.`,
        r`kháng nguyên ở lần tiêm thứ hai độc hơn.`,
        r`da và niêm mạc ngăn chặn kháng nguyên tốt hơn.`,
        r`các tế bào nhớ hình thành sau lần tiêm thứ nhất nhận ra kháng nguyên và nhanh chóng tăng sinh.`,
      ],
      answer: 3,
      explain: r`Lần tiếp xúc đầu tạo ra các tế bào nhớ (tế bào B nhớ, tế bào T nhớ) tồn tại lâu trong cơ thể. Khi gặp lại đúng kháng nguyên đó, chúng tăng sinh và biệt hoá rất nhanh thành tế bào tiết kháng thể: đó là đáp ứng miễn dịch thứ phát. Kháng thể là protein, không tự nhân lên được.`,
    },
    {
      q: r`Sau một bữa ăn rất mặn, áp suất thẩm thấu của máu tăng. Để đưa áp suất thẩm thấu trở về mức bình thường, cơ thể`,
      options: [
        r`tăng tiết hormone ADH, ống thận tăng tái hấp thụ nước, lượng nước tiểu giảm.`,
        r`giảm tiết hormone ADH, ống thận tăng tái hấp thụ nước, lượng nước tiểu giảm.`,
        r`tăng tiết hormone ADH, ống thận giảm tái hấp thụ nước, lượng nước tiểu tăng.`,
        r`giảm tiết hormone ADH, ống thận giảm tái hấp thụ nước, lượng nước tiểu tăng.`,
      ],
      answer: 0,
      explain: r`Áp suất thẩm thấu của máu tăng kích thích vùng dưới đồi, làm tuyến yên tăng giải phóng ADH. ADH làm ống lượn xa và ống góp tái hấp thụ nhiều nước hơn, nước được giữ lại trong máu, nước tiểu ít và đặc hơn. Đồng thời người đó thấy khát và uống nước.`,
    },
  ],

  part2: [
    {
      q: r`Ở một loài thực vật, allele $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp); allele $B$ (quả tròn) trội hoàn toàn so với $b$ (quả dài). Cho cây M dị hợp về cả hai cặp gene lai với cây thân thấp, quả dài, thu được đời con như bảng dưới đây.`,
      table: {
        head: ["Kiểu hình", "Cao, dài", "Thấp, tròn", "Cao, tròn", "Thấp, dài"],
        rows: [["Số cây", "424", "416", "82", "78"]],
      },
      statements: [
        {
          text: r`Hai cặp gene đang xét cùng nằm trên một cặp nhiễm sắc thể và có xảy ra hoán vị gene.`,
          answer: true,
          explain: r`Đây là phép lai phân tích nên tỉ lệ kiểu hình đời con chính là tỉ lệ giao tử của cây M. Nếu phân li độc lập thì 4 kiểu hình phải xấp xỉ $1 : 1 : 1 : 1$. Ở đây có 2 kiểu hình nhiều, 2 kiểu hình ít, nên hai gene liên kết và có hoán vị.`,
        },
        {
          text: r`Cây M có kiểu gene $\dfrac{AB}{ab}$.`,
          answer: false,
          steps: [
            r`Cây thân thấp, quả dài $\dfrac{ab}{ab}$ chỉ cho giao tử $ab$, nên kiểu hình đời con cho biết giao tử của cây M.`,
            r`Hai kiểu hình nhiều nhất (cao, dài và thấp, tròn) ứng với hai giao tử liên kết của M: $Ab$ và $aB$.`,
            r`Vậy cây M có kiểu gene $\dfrac{Ab}{aB}$, không phải $\dfrac{AB}{ab}$.`,
          ],
        },
        {
          text: r`Trong số giao tử của cây M, giao tử $AB$ chiếm $16\%$.`,
          answer: false,
          steps: [
            r`Tổng số cây: $424 + 416 + 82 + 78 = 1000$.`,
            r`Cây cao, tròn nhận giao tử $AB$ của M: $\dfrac{82}{1000} \approx 8\%$.`,
            r`$16\%$ là tần số hoán vị gene: $\dfrac{82 + 78}{1000} = 16\%$, tức tổng của cả hai loại giao tử hoán vị $AB$ và $ab$.`,
            r`Vậy giao tử $AB$ chỉ chiếm khoảng $8\%$.`,
          ],
        },
        {
          text: r`Nếu cho cây M tự thụ phấn và hoán vị gene xảy ra ở cả quá trình tạo hạt phấn và tạo noãn với tần số như trên thì cây thân cao, quả tròn chiếm $50{,}64\%$ đời con.`,
          answer: true,
          steps: [
            r`Tần số hoán vị $f = 16\%$ nên cây M $\dfrac{Ab}{aB}$ cho giao tử $ab = \dfrac{16\%}{2} = 0{,}08$.`,
            r`Cây thân thấp, quả dài $\dfrac{ab}{ab}$: $0{,}08 \cdot 0{,}08 = 0{,}0064$.`,
            r`Khi hai bên đều dị hợp hai cặp gene: tỉ lệ kiểu hình trội cả hai tính trạng $= 0{,}5 +$ tỉ lệ kiểu hình lặn cả hai tính trạng.`,
            r`Thân cao, quả tròn: $0{,}5 + 0{,}0064 = 0{,}5064 = 50{,}64\%$.`,
          ],
        },
      ],
    },
    {
      q: r`Một bệnh viện theo dõi một loài vi khuẩn gây bệnh và kháng sinh X dùng để điều trị nó. Bảng dưới đây ghi lượng kháng sinh X bệnh viện đã dùng và tỉ lệ số chủng vi khuẩn phân lập được có khả năng kháng X. Từ đầu năm 2025, bệnh viện ngừng dùng kháng sinh X.`,
      table: {
        head: ["Năm", "2016", "2018", "2020", "2022", "2024", "2027"],
        rows: [
          ["Kháng sinh X đã dùng (kg/năm)", "12", "20", "31", "38", "40", "0"],
          ["Chủng kháng X (%)", "2", "8", "21", "43", "57", "35"],
        ],
      },
      statements: [
        {
          text: r`Kháng sinh X là tác nhân làm phát sinh các đột biến kháng thuốc ở vi khuẩn, vì vậy dùng càng nhiều thì vi khuẩn kháng thuốc càng nhiều.`,
          answer: false,
          explain: r`Đột biến kháng thuốc phát sinh ngẫu nhiên, có thể có từ trước khi vi khuẩn gặp kháng sinh (năm 2016 đã có $2\%$ chủng kháng). Kháng sinh không tạo ra đột biến mà chỉ chọn lọc: diệt vi khuẩn mẫn cảm và để lại vi khuẩn kháng thuốc.`,
        },
        {
          text: r`Từ năm 2016 đến năm 2024, chọn lọc tự nhiên đã làm tăng tần số allele kháng thuốc trong quần thể vi khuẩn.`,
          answer: true,
          explain: r`Trong môi trường có kháng sinh X, vi khuẩn mang allele kháng thuốc sống sót và sinh sản nhiều hơn vi khuẩn mẫn cảm, nên tỉ lệ chủng kháng tăng từ $2\%$ lên $57\%$. Kháng sinh đóng vai trò tác nhân chọn lọc.`,
        },
        {
          text: r`Số liệu năm 2027 phù hợp với giả thuyết: trong môi trường không có kháng sinh X, vi khuẩn kháng thuốc sinh sản kém hơn vi khuẩn mẫn cảm.`,
          answer: true,
          explain: r`Sau 3 năm không dùng X, tỉ lệ chủng kháng giảm từ $57\%$ xuống $35\%$. Điều đó xảy ra khi vi khuẩn mẫn cảm sinh sản tốt hơn và dần chiếm ưu thế trở lại. Một allele có lợi hay có hại là tuỳ vào môi trường.`,
        },
        {
          text: r`Nếu từ năm 2028 bệnh viện dùng lại kháng sinh X với lượng như năm 2016 thì tỉ lệ chủng kháng sẽ tăng chậm hơn giai đoạn 2016 đến 2018, vì vi khuẩn phải chờ đột biến kháng thuốc mới xuất hiện.`,
          answer: false,
          explain: r`Năm 2027 allele kháng thuốc vẫn có sẵn trong quần thể với tỉ lệ cao ($35\%$ số chủng, so với $2\%$ năm 2016). Chọn lọc tác động ngay lên các biến dị có sẵn này, không cần chờ đột biến mới, nên vi khuẩn kháng thuốc sẽ nhanh chóng chiếm ưu thế trở lại.`,
        },
      ],
    },
    {
      q: r`Trong một hồ nước ngọt có chuỗi thức ăn: thực vật phù du $\to$ động vật phù du $\to$ cá nhỏ $\to$ cá dữ. Tháp năng lượng dưới đây cho biết năng lượng tích luỹ ở mỗi bậc dinh dưỡng, tính bằng kcal trên mỗi $\mathrm{m^2}$ mặt hồ trong một năm.`,
      figure: energyPyramid,
      statements: [
        {
          text: r`Trong chuỗi thức ăn này, cá nhỏ là sinh vật tiêu thụ bậc 2 và thuộc bậc dinh dưỡng cấp 3.`,
          answer: true,
          explain: r`Thực vật phù du là sinh vật sản xuất (bậc dinh dưỡng cấp 1). Động vật phù du là sinh vật tiêu thụ bậc 1 (cấp 2). Cá nhỏ ăn động vật phù du nên là sinh vật tiêu thụ bậc 2 (cấp 3).`,
        },
        {
          text: r`Hiệu suất sinh thái giữa bậc dinh dưỡng cấp 2 và bậc dinh dưỡng cấp 1 là $11\%$.`,
          answer: true,
          steps: [
            r`Bậc dinh dưỡng cấp 1 là thực vật phù du ($40\,000$ kcal), cấp 2 là động vật phù du ($4400$ kcal).`,
            r`$H = \dfrac{4400}{40\,000} \cdot 100\%$.`,
            r`$H = 11\%$.`,
          ],
        },
        {
          text: r`Trong ba lần chuyển năng lượng giữa các bậc dinh dưỡng liền nhau, lần chuyển từ động vật phù du sang cá nhỏ có hiệu suất sinh thái cao nhất.`,
          answer: false,
          steps: [
            r`Thực vật phù du sang động vật phù du: $\dfrac{4400}{40\,000} = 11\%$.`,
            r`Động vật phù du sang cá nhỏ: $\dfrac{352}{4400} = 8\%$.`,
            r`Cá nhỏ sang cá dữ: $\dfrac{44}{352} = 12{,}5\%$.`,
            r`Lần chuyển từ động vật phù du sang cá nhỏ có hiệu suất thấp nhất ($8\%$); cao nhất là từ cá nhỏ sang cá dữ.`,
          ],
        },
        {
          text: r`Mỗi năm, trên mỗi $\mathrm{m^2}$ mặt hồ có $4048$ kcal năng lượng của động vật phù du không được tích luỹ ở cá nhỏ; phần năng lượng này sẽ quay trở lại thực vật phù du để được dùng lại.`,
          answer: false,
          explain: r`Con số đúng: $4400 - 352 = 4048$ kcal. Nhưng phần này mất đi chủ yếu dưới dạng nhiệt qua hô hấp, hoặc nằm trong chất thải và xác chết rồi cũng thành nhiệt khi bị phân giải. Năng lượng chỉ truyền một chiều trong hệ sinh thái, không quay vòng như vật chất; thực vật phù du lấy năng lượng từ ánh sáng mặt trời.`,
        },
      ],
    },
    {
      q: r`Bạn An (17 tuổi, khoẻ mạnh) được đo nhịp tim và huyết áp lúc nghỉ, khi đang chạy và sau khi dừng chạy. Kết quả ở bảng dưới đây. Biết mỗi lần co, tâm thất trái của An đẩy đi $70$ mL máu lúc nghỉ và $110$ mL máu khi đang chạy.`,
      table: {
        head: ["Thời điểm", "Lúc nghỉ", "Đang chạy (phút thứ 5)", "Dừng chạy 1 phút", "Dừng chạy 5 phút", "Dừng chạy 10 phút"],
        rows: [
          ["Nhịp tim (lần/phút)", "75", "150", "124", "92", "76"],
          ["Huyết áp tâm thu (mmHg)", "115", "160", "142", "122", "116"],
          ["Huyết áp tâm trương (mmHg)", "75", "78", "77", "75", "75"],
        ],
      },
      statements: [
        {
          text: r`Khi chạy, nhịp tim tăng giúp máu đưa $\mathrm{O_2}$ và chất dinh dưỡng đến cơ nhanh hơn, đồng thời mang $\mathrm{CO_2}$ từ cơ đi nhanh hơn.`,
          answer: true,
          explain: r`Cơ hoạt động mạnh thì hô hấp tế bào tăng, cần nhiều $\mathrm{O_2}$ và glucose, thải nhiều $\mathrm{CO_2}$. Tim đập nhanh và mạnh hơn làm lượng máu qua cơ trong mỗi phút tăng lên, đáp ứng nhu cầu đó.`,
        },
        {
          text: r`Nhịp tim của An tăng khi chạy chủ yếu do các dây thần kinh đối giao cảm tăng cường hoạt động.`,
          answer: false,
          explain: r`Thần kinh giao cảm (cùng hormone adrenaline) làm tim đập nhanh và mạnh hơn. Thần kinh đối giao cảm có tác dụng ngược lại: làm tim đập chậm và yếu đi, hoạt động mạnh hơn khi cơ thể nghỉ ngơi.`,
        },
        {
          text: r`Từ lúc nghỉ đến phút thứ 5 của bài chạy, huyết áp tâm thu của An tăng nhiều hơn huyết áp tâm trương.`,
          answer: true,
          explain: r`Huyết áp tâm thu tăng $160 - 115 = 45$ mmHg, còn huyết áp tâm trương chỉ tăng $78 - 75 = 3$ mmHg. Tim co mạnh hơn làm áp lực máu lúc tâm thất co tăng rõ, trong khi mạch máu ở cơ dãn ra nên áp lực lúc tim dãn hầu như không đổi.`,
        },
        {
          text: r`Lượng máu tâm thất trái của An bơm đi trong một phút ở phút thứ 5 của bài chạy lớn gấp hơn 3 lần lúc nghỉ.`,
          answer: true,
          steps: [
            r`Lượng máu bơm đi trong một phút = nhịp tim $\times$ lượng máu mỗi lần co.`,
            r`Lúc nghỉ: $75 \cdot 70 = 5250$ mL.`,
            r`Khi đang chạy: $150 \cdot 110 = 16\,500$ mL.`,
            r`Tỉ số: $\dfrac{16\,500}{5250} \approx 3{,}14$. Vậy lớn gấp hơn 3 lần: nhịp tim gấp đôi và mỗi lần co cũng đẩy đi nhiều máu hơn.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Vùng mã hoá của một gene ở vi khuẩn dài $900$ cặp nucleotide, tính từ bộ ba mở đầu đến hết bộ ba kết thúc. Gene này phiên mã 3 lần; trên mỗi phân tử mRNA có 5 ribosome trượt qua một lượt. Tính cả amino acid mở đầu, tổng số amino acid trong tất cả các chuỗi polypeptide vừa được tổng hợp là bao nhiêu?`,
      answer: "4485",
      steps: [
        r`Số bộ ba trên mRNA: $\dfrac{900}{3} = 300$.`,
        r`Bộ ba kết thúc không mã hoá amino acid, nên mỗi chuỗi polypeptide có $300 - 1 = 299$ amino acid.`,
        r`Có 3 phân tử mRNA, mỗi phân tử được 5 ribosome dịch mã: $3 \cdot 5 = 15$ chuỗi polypeptide.`,
        r`Tổng số amino acid: $299 \cdot 15 = 4485$.`,
      ],
    },
    {
      q: r`Ruồi giấm có bộ nhiễm sắc thể $2n = 8$. Có 5 tế bào sinh dục sơ khai của một ruồi đực nguyên phân liên tiếp 3 lần. Tất cả các tế bào con đều giảm phân bình thường tạo tinh trùng. Tổng số nhiễm sắc thể trong tất cả các tinh trùng được tạo ra là bao nhiêu?`,
      answer: "640",
      steps: [
        r`Sau 3 lần nguyên phân, số tế bào: $5 \cdot 2^3 = 40$.`,
        r`Mỗi tế bào giảm phân cho 4 tinh trùng: $40 \cdot 4 = 160$ tinh trùng.`,
        r`Mỗi tinh trùng có bộ nhiễm sắc thể đơn bội $n = 4$.`,
        r`Tổng số nhiễm sắc thể: $160 \cdot 4 = 640$.`,
      ],
    },
    {
      q: r`Một quần thể sóc trong khu bảo tồn có $2000$ cá thể. Mỗi năm, tính theo số cá thể có ở đầu năm, quần thể có mức sinh sản $18\%$, mức tử vong $10\%$, mức xuất cư $3\%$ và không có nhập cư. Nếu các mức này không đổi thì sau 2 năm quần thể có bao nhiêu cá thể?`,
      answer: "2205",
      steps: [
        r`Tốc độ tăng trưởng mỗi năm = sinh sản $-$ tử vong $-$ xuất cư $= 18\% - 10\% - 3\% = 5\%$.`,
        r`Sau năm thứ nhất: $2000 \cdot 1{,}05 = 2100$ cá thể.`,
        r`Sau năm thứ hai: $2100 \cdot 1{,}05 = 2205$ cá thể.`,
        r`Lưu ý: năm thứ hai tính $5\%$ trên $2100$, không phải trên $2000$.`,
      ],
    },
    {
      q: r`Để ước tính số cá rô phi trong một ao rộng $2400\ \mathrm{m^2}$, người ta bắt $120$ con, đánh dấu rồi thả lại ao. Vài ngày sau, họ bắt ngẫu nhiên $150$ con thì thấy có $30$ con mang dấu. Cho rằng trong thời gian đó số cá trong ao không đổi và cá đánh dấu trộn đều với cá khác. Mật độ cá rô phi trong ao là bao nhiêu con trên mỗi $\mathrm{m^2}$?`,
      answer: "0,25",
      steps: [
        r`Tỉ lệ cá mang dấu trong lần bắt thứ hai bằng tỉ lệ cá mang dấu trong cả ao: $\dfrac{30}{150} = \dfrac{120}{N}$.`,
        r`Suy ra số cá trong ao: $N = \dfrac{120 \cdot 150}{30} = 600$ con.`,
        r`Mật độ = số cá thể chia cho diện tích: $\dfrac{600}{2400}$.`,
        r`Mật độ là $0{,}25$ con trên mỗi $\mathrm{m^2}$.`,
      ],
    },
    {
      q: r`Ở người, bệnh bạch tạng do allele lặn $a$ trên nhiễm sắc thể thường quy định; bệnh mù màu đỏ - lục do allele lặn $b$ trên vùng không tương đồng của nhiễm sắc thể X quy định. Các allele trội $A$, $B$ quy định kiểu hình bình thường. Một người phụ nữ không mắc hai bệnh này có bố bị mù màu và mẹ bị bạch tạng. Chồng cô không mắc hai bệnh này và có mẹ bị bạch tạng. Xác suất để đứa con đầu lòng của họ không mắc bệnh nào trong hai bệnh trên là bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,56",
      steps: [
        r`Người vợ: nhận $a$ từ mẹ bạch tạng ($aa$) và nhận $X^b$ từ bố mù màu ($X^bY$), mà cô bình thường nên có kiểu gene $AaX^BX^b$.`,
        r`Người chồng: nhận $a$ từ mẹ bạch tạng, không mù màu nên có kiểu gene $AaX^BY$.`,
        r`Bệnh bạch tạng: $Aa \times Aa$ cho $\frac{3}{4}$ con không bạch tạng.`,
        r`Bệnh mù màu: $X^BX^b \times X^BY$ cho $\frac{1}{4}X^BX^B : \frac{1}{4}X^BX^b : \frac{1}{4}X^BY : \frac{1}{4}X^bY$, tức $\frac{3}{4}$ con không mù màu.`,
        r`Hai cặp gene nằm trên hai cặp nhiễm sắc thể khác nhau nên nhân xác suất: $\frac{3}{4} \cdot \frac{3}{4} = \frac{9}{16} = 0{,}5625$.`,
        r`Làm tròn đến hàng phần trăm: $0{,}56$.`,
      ],
    },
    {
      q: r`Ở người, khả năng nếm được vị đắng của chất PTC do allele trội $A$ trên nhiễm sắc thể thường quy định; người có kiểu gene $aa$ không nếm được. Một quần thể đang cân bằng di truyền có $64\%$ số người nếm được vị đắng của PTC. Một cặp vợ chồng thuộc quần thể này đều nếm được vị đắng. Xác suất để đứa con đầu lòng của họ không nếm được vị đắng là bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,14",
      steps: [
        r`Người không nếm được ($aa$): $q^2 = 1 - 0{,}64 = 0{,}36$, nên $q = 0{,}6$ và $p = 0{,}4$.`,
        r`Cấu trúc quần thể: $AA = p^2 = 0{,}16$; $Aa = 2pq = 0{,}48$; $aa = 0{,}36$.`,
        r`Trong số người nếm được, người có kiểu gene $Aa$ chiếm $\dfrac{0{,}48}{0{,}64} = \dfrac{3}{4}$.`,
        r`Con chỉ có thể là $aa$ khi cả vợ và chồng đều là $Aa$: xác suất $\dfrac{3}{4} \cdot \dfrac{3}{4} = \dfrac{9}{16}$.`,
        r`Khi đó $Aa \times Aa$ cho $\frac{1}{4}$ con $aa$. Xác suất cần tìm: $\dfrac{9}{16} \cdot \dfrac{1}{4} = \dfrac{9}{64} \approx 0{,}1406$.`,
        r`Làm tròn đến hàng phần trăm: $0{,}14$.`,
      ],
    },
  ],
};
