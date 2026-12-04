// Đề luyện thi tốt nghiệp THPT môn Sinh học, số 3. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

export default {
  part1: [
    {
      q: r`Bộ ba đối mã (anticodon) nằm trên phân tử nào sau đây?`,
      options: [r`mRNA.`, r`tRNA.`, r`rRNA.`, r`DNA.`],
      answer: 1,
      explain: r`Mỗi tRNA có một bộ ba đối mã, bắt cặp bổ sung với codon trên mRNA khi dịch mã. Codon nằm trên mRNA, còn bộ ba trên DNA gọi là triplet.`,
    },
    {
      q: r`Trong quá trình tái bản DNA, enzyme nối các đoạn Okazaki lại với nhau thành mạch liên tục là`,
      options: [r`helicase.`, r`RNA polymerase.`, r`DNA polymerase.`, r`ligase.`],
      answer: 3,
      explain: r`Mạch ra chậm được tổng hợp thành từng đoạn ngắn (đoạn Okazaki), sau đó enzyme ligase nối các đoạn này lại. Helicase tháo xoắn, DNA polymerase lắp nucleotide để kéo dài mạch mới.`,
    },
    {
      q: r`Một đoạn mRNA tính từ codon mở đầu đến hết codon kết thúc dài $900$ nucleotide. Chuỗi polypeptide vừa được dịch mã từ đoạn này (vẫn còn amino acid mở đầu) có số amino acid là`,
      options: [r`$299$.`, r`$300$.`, r`$298$.`, r`$450$.`],
      answer: 0,
      steps: [
        r`Mỗi codon gồm 3 nucleotide, nên đoạn mRNA có $900 : 3 = 300$ codon.`,
        r`Codon kết thúc không mã hoá amino acid.`,
        r`Số amino acid của chuỗi polypeptide: $300 - 1 = 299$.`,
      ],
    },
    {
      q: r`Một nhiễm sắc thể có trình tự các gene là MNOPQ$\bullet$RS (dấu $\bullet$ là tâm động). Sau đột biến, trình tự này trở thành MNQPO$\bullet$RS. Đây là dạng đột biến`,
      options: [r`mất đoạn.`, r`lặp đoạn.`, r`đảo đoạn.`, r`chuyển đoạn.`],
      answer: 2,
      explain: r`Đoạn OPQ bị đứt ra, quay $180^\circ$ rồi nối lại thành QPO. Số gene trên nhiễm sắc thể không đổi, chỉ trình tự gene thay đổi: đó là đảo đoạn.`,
    },
    {
      q: r`Ở sinh vật nhân thực, đơn vị cấu trúc cơ bản của nhiễm sắc thể là nucleosome. Mỗi nucleosome gồm một đoạn DNA quấn quanh lõi gồm 8 phân tử`,
      options: [r`protein histone.`, r`rRNA.`, r`lipid.`, r`enzyme DNA polymerase.`],
      answer: 0,
      explain: r`Lõi của nucleosome là 8 phân tử protein histone. DNA quấn quanh các lõi này tạo thành chuỗi nucleosome, rồi cuộn xoắn nhiều bậc thành nhiễm sắc thể.`,
    },
    {
      q: r`Ở một loài thực vật, allele $A$ (hoa tím) trội hoàn toàn so với allele $a$ (hoa trắng). Cho một cây hoa tím lai phân tích, đời con có $50\%$ cây hoa tím và $50\%$ cây hoa trắng. Kiểu gene của cây hoa tím đem lai là`,
      options: [r`$AA$.`, r`$aa$.`, r`$Aa$.`, r`$AA$ hoặc $Aa$.`],
      answer: 2,
      steps: [
        r`Lai phân tích là lai với cây đồng hợp lặn $aa$. Cây $aa$ chỉ cho giao tử $a$.`,
        r`Đời con có cây hoa trắng $aa$, nên cây hoa tím phải cho được giao tử $a$.`,
        r`Cây hoa tím có allele $A$ và cho giao tử $a$, vậy kiểu gene là $Aa$. (Nếu là $AA$ thì đời con $100\%$ hoa tím.)`,
      ],
    },
    {
      q: r`Ở người, nhóm máu hệ ABO do ba allele $I^A$, $I^B$, $I^O$ quy định; $I^A$ và $I^B$ đồng trội, đều trội so với $I^O$. Bố có kiểu gene $I^AI^O$, mẹ có kiểu gene $I^BI^O$. Xác suất sinh một người con có nhóm máu O là`,
      options: [r`$\dfrac{1}{2}$.`, r`$\dfrac{1}{4}$.`, r`$\dfrac{3}{4}$.`, r`$0$.`],
      answer: 1,
      steps: [
        r`Bố $I^AI^O$ cho giao tử $\frac{1}{2}I^A : \frac{1}{2}I^O$.`,
        r`Mẹ $I^BI^O$ cho giao tử $\frac{1}{2}I^B : \frac{1}{2}I^O$.`,
        r`Con nhóm máu O có kiểu gene $I^OI^O$, nhận $I^O$ từ cả bố và mẹ.`,
        r`Xác suất: $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.`,
      ],
    },
    {
      q: r`Một quần thể thực vật tự thụ phấn có thế hệ xuất phát gồm $100\%$ cây có kiểu gene $Aa$. Sau 2 thế hệ tự thụ phấn, tỉ lệ cây có kiểu gene $Aa$ trong quần thể là`,
      options: [r`$50\%$.`, r`$75\%$.`, r`$12{,}5\%$.`, r`$25\%$.`],
      answer: 3,
      steps: [
        r`$Aa$ tự thụ phấn cho $\frac{1}{4}AA : \frac{1}{2}Aa : \frac{1}{4}aa$. Cây $AA$ và $aa$ tự thụ phấn không tạo ra $Aa$.`,
        r`Vậy sau mỗi thế hệ tự thụ phấn, tỉ lệ $Aa$ giảm còn một nửa.`,
        r`Sau 2 thế hệ: $100\% \cdot \frac{1}{2} \cdot \frac{1}{2} = 25\%$.`,
      ],
    },
    {
      q: r`Người mắc hội chứng Down có ba nhiễm sắc thể số 21. Số nhiễm sắc thể trong mỗi tế bào sinh dưỡng của người này là`,
      options: [r`$45$.`, r`$47$.`, r`$46$.`, r`$69$.`],
      answer: 1,
      explain: r`Người bình thường có $2n = 46$. Người mắc hội chứng Down là thể ba ở cặp số 21: $2n + 1 = 47$ nhiễm sắc thể.`,
    },
    {
      q: r`Hầu hết các loài sinh vật hiện nay dùng chung một bảng mã di truyền. Đây là bằng chứng tiến hoá thuộc nhóm`,
      options: [
        r`bằng chứng sinh học phân tử.`,
        r`bằng chứng hoá thạch.`,
        r`bằng chứng giải phẫu so sánh.`,
        r`bằng chứng địa lí sinh vật học.`,
      ],
      answer: 0,
      explain: r`Mã di truyền, DNA và protein là các đặc điểm ở cấp độ phân tử. Việc các loài dùng chung mã di truyền cho thấy chúng có chung nguồn gốc, đó là bằng chứng sinh học phân tử.`,
    },
    {
      q: r`Một quần thể thằn lằn nhỏ sống trên một đảo. Sau một trận bão lớn, phần lớn cá thể bị chết, không phụ thuộc vào kiểu gene của chúng. Tần số các allele ở nhóm cá thể sống sót khác hẳn quần thể ban đầu. Nhân tố tiến hoá đã tác động lên quần thể này là`,
      options: [r`chọn lọc tự nhiên.`, r`đột biến.`, r`dòng gene.`, r`phiêu bạt di truyền.`],
      answer: 3,
      explain: r`Cá thể sống hay chết là do may rủi, không do kiểu gene thích nghi hơn hay kém hơn, nên đây không phải chọn lọc tự nhiên. Tần số allele thay đổi ngẫu nhiên như vậy là phiêu bạt di truyền (các yếu tố ngẫu nhiên), tác động mạnh ở quần thể nhỏ.`,
    },
    {
      q: r`Loài cây C có bộ nhiễm sắc thể gồm toàn bộ bộ nhiễm sắc thể lưỡng bội của loài A và toàn bộ bộ nhiễm sắc thể lưỡng bội của loài B. Loài C nhiều khả năng được hình thành bằng con đường`,
      options: [r`cách li địa lí.`, r`cách li tập tính.`, r`lai xa kèm đa bội hoá.`, r`cách li sinh thái.`],
      answer: 2,
      explain: r`Con lai giữa loài A và loài B mang bộ nhiễm sắc thể đơn bội của hai loài nên thường bất thụ. Khi bộ nhiễm sắc thể của con lai được nhân đôi (đa bội hoá), cơ thể mang $2n_A + 2n_B$, sinh sản được và cách li sinh sản với hai loài bố mẹ: một loài mới hình thành.`,
    },
    {
      q: r`Một loài cá sống được ở nhiệt độ nước từ $6^\circ\mathrm{C}$ đến $36^\circ\mathrm{C}$, sinh trưởng tốt nhất từ $22^\circ\mathrm{C}$ đến $30^\circ\mathrm{C}$. Đối với loài cá này, khoảng nhiệt độ từ $22^\circ\mathrm{C}$ đến $30^\circ\mathrm{C}$ gọi là`,
      options: [r`giới hạn sinh thái.`, r`khoảng thuận lợi.`, r`khoảng chống chịu.`, r`ổ sinh thái.`],
      answer: 1,
      explain: r`Khoảng thuận lợi là khoảng giá trị của nhân tố sinh thái mà ở đó sinh vật sống tốt nhất. Giới hạn sinh thái về nhiệt độ của loài cá này là cả khoảng từ $6^\circ\mathrm{C}$ đến $36^\circ\mathrm{C}$.`,
    },
    {
      q: r`Chó sói săn mồi theo đàn nên bắt được con mồi lớn hơn so với khi săn riêng lẻ. Đây là ví dụ về mối quan hệ`,
      options: [r`hỗ trợ cùng loài.`, r`cạnh tranh cùng loài.`, r`cộng sinh.`, r`hợp tác giữa các loài.`],
      answer: 0,
      explain: r`Các con sói trong đàn thuộc cùng một loài và giúp nhau kiếm ăn hiệu quả hơn: đó là quan hệ hỗ trợ cùng loài. Cộng sinh và hợp tác là quan hệ giữa các loài khác nhau trong quần xã.`,
    },
    {
      q: r`Trong chu trình carbon, carbon từ môi trường đi vào quần xã sinh vật chủ yếu nhờ quá trình`,
      options: [r`hô hấp ở động vật.`, r`phân giải xác sinh vật.`, r`quang hợp.`, r`đốt nhiên liệu hoá thạch.`],
      answer: 2,
      explain: r`Thực vật, tảo và vi khuẩn quang hợp lấy $\mathrm{CO_2}$ của môi trường để tổng hợp chất hữu cơ. Hô hấp, phân giải và đốt cháy đều trả $\mathrm{CO_2}$ về môi trường.`,
    },
    {
      q: r`Rễ cây hấp thụ nitrogen từ đất chủ yếu ở dạng`,
      options: [
        r`khí $\mathrm{N_2}$.`,
        r`protein trong xác sinh vật.`,
        r`khí $\mathrm{NO_2}$.`,
        r`ion $\mathrm{NH_4^+}$ và $\mathrm{NO_3^-}$.`,
      ],
      answer: 3,
      explain: r`Cây chỉ hấp thụ được nitrogen ở dạng ion khoáng $\mathrm{NH_4^+}$ (ammonium) và $\mathrm{NO_3^-}$ (nitrate). Khí $\mathrm{N_2}$ và nitrogen hữu cơ trong xác sinh vật phải được vi sinh vật chuyển hoá thành hai dạng ion này.`,
    },
    {
      q: r`Châu chấu trao đổi khí với môi trường qua`,
      options: [r`hệ thống ống khí.`, r`mang.`, r`phổi.`, r`bề mặt cơ thể.`],
      answer: 0,
      explain: r`Côn trùng có hệ thống ống khí phân nhánh nhỏ dần, đưa không khí đến tận các tế bào. Cá hô hấp bằng mang, thú và chim bằng phổi, giun đất qua bề mặt cơ thể.`,
    },
    {
      q: r`Một người đã tiêm đủ vaccine phòng bệnh sởi. Nhiều năm sau, khi virus sởi xâm nhập, cơ thể người này đáp ứng miễn dịch nhanh và mạnh, chủ yếu nhờ`,
      options: [
        r`hồng cầu vận chuyển nhiều $\mathrm{O_2}$ hơn.`,
        r`lớp da dày lên ngăn virus xâm nhập.`,
        r`các tế bào nhớ được tạo ra sau khi tiêm vaccine.`,
        r`kháng nguyên của vaccine còn nguyên trong máu.`,
      ],
      answer: 2,
      explain: r`Vaccine chứa kháng nguyên đã được làm mất khả năng gây bệnh. Cơ thể đáp ứng và tạo ra các tế bào nhớ. Khi gặp lại đúng kháng nguyên đó, tế bào nhớ nhân lên nhanh và tạo nhiều kháng thể: đây là miễn dịch đặc hiệu.`,
    },
  ],

  part2: [
    {
      q: r`Người ta nuôi ba chủng vi khuẩn E. coli trong môi trường không có glucose và kiểm tra xem tế bào có tạo ra enzyme phân giải lactose (do các gene cấu trúc của operon lac mã hoá) hay không. Chủng 1 là chủng bình thường (kiểu dại). Chủng 2 và chủng 3 mỗi chủng mang một đột biến liên quan đến operon lac. Kết quả như bảng dưới đây.`,
      table: {
        head: ["Chủng", "Môi trường không có lactose", "Môi trường có lactose"],
        rows: [
          ["Chủng 1 (kiểu dại)", "Không tạo enzyme", "Có tạo enzyme"],
          ["Chủng 2", "Có tạo enzyme", "Có tạo enzyme"],
          ["Chủng 3", "Không tạo enzyme", "Không tạo enzyme"],
        ],
      },
      statements: [
        {
          text: r`Ở chủng 1, khi môi trường không có lactose, protein ức chế bám vào vùng vận hành (operator) nên các gene cấu trúc không được phiên mã.`,
          answer: true,
          explain: r`Protein ức chế bám vào vùng vận hành sẽ cản RNA polymerase, các gene cấu trúc không được phiên mã nên tế bào không tạo enzyme. Điều này khớp với kết quả của chủng 1.`,
        },
        {
          text: r`Kết quả của chủng 2 phù hợp với một đột biến ở gene điều hoà làm protein ức chế mất khả năng bám vào vùng vận hành.`,
          answer: true,
          explain: r`Nếu protein ức chế không bám được vào vùng vận hành thì không có gì cản RNA polymerase. Các gene cấu trúc được phiên mã liên tục, tế bào tạo enzyme cả khi có và khi không có lactose, đúng như chủng 2.`,
        },
        {
          text: r`Kết quả của chủng 3 phù hợp với một đột biến ở vùng vận hành làm protein ức chế không bám được vào vùng này.`,
          answer: false,
          explain: r`Nếu protein ức chế không bám được vào vùng vận hành thì operon luôn hoạt động, tế bào phải tạo enzyme trong cả hai môi trường (giống chủng 2). Chủng 3 không bao giờ tạo enzyme, phù hợp hơn với đột biến làm RNA polymerase không bám được vào vùng khởi động, hoặc đột biến làm hỏng gene cấu trúc.`,
        },
        {
          text: r`Ở chủng 1, gene điều hoà chỉ tạo ra protein ức chế khi môi trường không có lactose.`,
          answer: false,
          explain: r`Gene điều hoà tạo ra protein ức chế cả khi có và khi không có lactose. Khi có lactose, protein ức chế vẫn được tạo ra nhưng bị chất cảm ứng gắn vào làm đổi cấu hình, nên không bám được vào vùng vận hành.`,
        },
      ],
    },
    {
      q: r`Ở một loài bọ cánh cứng, allele $A$ (thân sẫm) trội hoàn toàn so với allele $a$ (thân nhạt), gene nằm trên nhiễm sắc thể thường. Một quần thể giao phối ngẫu nhiên đang cân bằng di truyền, số cá thể từng kiểu gene trong một mẫu $1000$ con được ghi ở bảng. Sau đó, một loài chim đến sống ở khu vực này và ăn hết bọ thân nhạt trước khi chúng kịp sinh sản. Bọ thân sẫm có kiểu gene $AA$ và $Aa$ sống sót và sinh sản như nhau, giao phối ngẫu nhiên với nhau.`,
      table: {
        head: ["Kiểu gene", "$AA$", "$Aa$", "$aa$"],
        rows: [["Số cá thể (trước khi có chim)", "490", "420", "90"]],
      },
      statements: [
        {
          text: r`Trước khi có chim, tần số allele $a$ của quần thể là $0{,}3$.`,
          answer: true,
          steps: [
            r`$1000$ cá thể có tổng cộng $2000$ allele.`,
            r`Số allele $a$: $420 + 2 \cdot 90 = 600$.`,
            r`Tần số allele $a$: $q = \dfrac{600}{2000} = 0{,}3$. (Cũng có thể tính $q = \sqrt{0{,}09} = 0{,}3$ vì quần thể đang cân bằng.)`,
          ],
        },
        {
          text: r`Trước khi có chim, trong số các con bọ thân sẫm, cá thể có kiểu gene dị hợp chiếm $42\%$.`,
          answer: false,
          steps: [
            r`Số bọ thân sẫm: $490 + 420 = 910$ con.`,
            r`Trong đó có $420$ con dị hợp $Aa$.`,
            r`Tỉ lệ: $\dfrac{420}{910} = \dfrac{6}{13} \approx 46{,}2\%$, không phải $42\%$. Con số $42\%$ là tỉ lệ $Aa$ trong cả quần thể.`,
          ],
        },
        {
          text: r`Sau một thế hệ bị chim chọn lọc, tần số allele $a$ ở thế hệ con lúc mới sinh còn khoảng $0{,}23$.`,
          answer: true,
          steps: [
            r`Bọ $aa$ bị ăn hết, nhóm sinh sản chỉ còn $490\,AA$ và $420\,Aa$, tổng $910$ con với $1820$ allele.`,
            r`Số allele $a$ trong nhóm này: $420$.`,
            r`Tần số allele $a$ ở nhóm sinh sản: $\dfrac{420}{1820} = \dfrac{3}{13} \approx 0{,}23$.`,
            r`Giao phối ngẫu nhiên không làm đổi tần số allele, nên thế hệ con lúc mới sinh có tần số $a$ khoảng $0{,}23$.`,
          ],
        },
        {
          text: r`Ở thế hệ con lúc mới sinh vẫn có bọ thân nhạt, chiếm khoảng $5{,}3\%$.`,
          answer: true,
          steps: [
            r`Nhóm bố mẹ (toàn thân sẫm) có tần số allele $a$ là $\dfrac{3}{13}$, vì các con $Aa$ vẫn mang allele $a$.`,
            r`Giao phối ngẫu nhiên: tỉ lệ con $aa$ bằng $\left(\dfrac{3}{13}\right)^2 = \dfrac{9}{169}$.`,
            r`$\dfrac{9}{169} \approx 5{,}3\%$. Vậy allele lặn không bị loại hết ngay, vì nó được che giấu trong các cá thể dị hợp.`,
          ],
        },
      ],
    },
    {
      q: r`Một nương ngô trên đồi bị bỏ hoang. Các nhà sinh thái học đếm số loài thực vật trong cùng một ô nghiên cứu ở các thời điểm sau khi bỏ hoang. Kết quả như bảng dưới đây.`,
      table: {
        head: ["Số năm sau khi bỏ hoang", "1", "5", "15", "40", "80"],
        rows: [
          ["Số loài cây thân thảo", "12", "20", "16", "10", "9"],
          ["Số loài cây bụi", "0", "5", "11", "8", "7"],
          ["Số loài cây gỗ", "0", "1", "6", "15", "16"],
          ["Tổng số loài", "12", "26", "33", "33", "32"],
        ],
      },
      statements: [
        {
          text: r`Quá trình biến đổi của quần xã trên nương bỏ hoang này là diễn thế thứ sinh.`,
          answer: true,
          explain: r`Diễn thế bắt đầu ở nơi đã từng có quần xã sinh vật (nương ngô), đất và hạt giống, rễ cây vẫn còn. Đó là diễn thế thứ sinh. Diễn thế nguyên sinh bắt đầu từ nơi chưa có sinh vật, ví dụ bãi dung nham mới nguội.`,
        },
        {
          text: r`Tổng số loài thực vật trong ô nghiên cứu tăng liên tục từ năm thứ 1 đến năm thứ 80.`,
          answer: false,
          explain: r`Tổng số loài tăng từ 12 lên 26 rồi 33, sau đó giữ ở 33 (năm 40) và giảm nhẹ còn 32 (năm 80). Như vậy không tăng liên tục.`,
        },
        {
          text: r`Trong quá trình diễn thế này, chỉ có quần xã sinh vật thay đổi, còn các điều kiện môi trường như ánh sáng dưới tán cây, độ ẩm và đất không thay đổi.`,
          answer: false,
          explain: r`Diễn thế là sự biến đổi của quần xã đi cùng với sự biến đổi của môi trường. Khi cây bụi và cây gỗ lớn lên, ánh sáng dưới tán giảm, độ ẩm tăng, đất có thêm mùn. Chính những thay đổi này làm nhiều loài cây thân thảo ưa sáng mất dần.`,
        },
        {
          text: r`Từ năm thứ 40 đến năm thứ 80, số loài của mỗi nhóm cây chỉ thay đổi 1 loài, cho thấy quần xã đang tiến dần đến trạng thái tương đối ổn định.`,
          answer: true,
          explain: r`Từ năm 40 đến năm 80, mỗi nhóm chỉ thay đổi 1 loài (10 và 9; 8 và 7; 15 và 16), trong khi ở các giai đoạn trước số loài thường thay đổi từ 3 đến 9 loài. Quần xã do cây gỗ chiếm ưu thế đang tiến tới trạng thái ổn định tương đối (quần xã đỉnh cực).`,
        },
      ],
    },
    {
      q: r`Một nhóm học sinh chuẩn bị ba bình giữ nhiệt giống nhau, mỗi bình có gắn nhiệt kế và được đậy kín. Bình A chứa $100$ g hạt đậu xanh đang nảy mầm. Bình B chứa $100$ g hạt đậu xanh đang nảy mầm đã luộc chín và để nguội. Bình C chứa $100$ g hạt đậu xanh khô. Sau 2 giờ, các em đọc nhiệt độ rồi dẫn khí trong mỗi bình qua một ống nghiệm đựng nước vôi trong. Kết quả như bảng dưới đây.`,
      table: {
        head: ["Bình", "Nhiệt độ ban đầu", "Nhiệt độ sau 2 giờ", "Nước vôi trong"],
        rows: [
          ["A (hạt đang nảy mầm)", r`$28^\circ\mathrm{C}$`, r`$33^\circ\mathrm{C}$`, "Vẩn đục rõ"],
          ["B (hạt nảy mầm đã luộc chín)", r`$28^\circ\mathrm{C}$`, r`$28^\circ\mathrm{C}$`, "Vẫn trong"],
          ["C (hạt khô)", r`$28^\circ\mathrm{C}$`, r`$28{,}5^\circ\mathrm{C}$`, "Vẩn đục rất nhẹ"],
        ],
      },
      statements: [
        {
          text: r`Chất khí làm nước vôi trong ở bình A bị vẩn đục là $\mathrm{O_2}$.`,
          answer: false,
          explain: r`Hô hấp lấy $\mathrm{O_2}$ và thải $\mathrm{CO_2}$. Chính $\mathrm{CO_2}$ phản ứng với nước vôi trong tạo kết tủa $\mathrm{CaCO_3}$ làm nước vôi vẩn đục. $\mathrm{O_2}$ không làm đục nước vôi.`,
        },
        {
          text: r`Bình B là bình đối chứng: hạt đã chết nên không hô hấp, giúp khẳng định các thay đổi ở bình A là do hoạt động sống của hạt.`,
          answer: true,
          explain: r`Hạt luộc chín đã chết, không hô hấp, nên nhiệt độ không tăng và nước vôi vẫn trong. So sánh A với B cho thấy nhiệt và $\mathrm{CO_2}$ ở bình A sinh ra từ hô hấp của hạt sống.`,
        },
        {
          text: r`Nhiệt độ ở bình A tăng vì trong hô hấp, một phần năng lượng của chất hữu cơ được giải phóng dưới dạng nhiệt.`,
          answer: true,
          explain: r`Hô hấp phân giải chất hữu cơ, giải phóng năng lượng. Một phần năng lượng được tích luỹ trong ATP, phần còn lại toả ra dưới dạng nhiệt làm nhiệt độ trong bình tăng thêm $5^\circ\mathrm{C}$.`,
        },
        {
          text: r`Kết quả thí nghiệm cho thấy hạt khô hô hấp mạnh hơn hạt đang nảy mầm.`,
          answer: false,
          explain: r`Bình C chỉ tăng $0{,}5^\circ\mathrm{C}$ và nước vôi vẩn đục rất nhẹ, trong khi bình A tăng $5^\circ\mathrm{C}$ và nước vôi vẩn đục rõ. Hạt khô hô hấp rất yếu vì thiếu nước. Vì vậy người ta phơi khô hạt để bảo quản.`,
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Một gene có $1500$ cặp nucleotide, trong đó guanine (G) chiếm $35\%$ tổng số nucleotide của gene. Gene này tái bản liên tiếp 3 lần. Môi trường nội bào đã cung cấp bao nhiêu nucleotide loại adenine (A)?`,
      answer: "3150",
      steps: [
        r`Tổng số nucleotide của gene: $N = 1500 \cdot 2 = 3000$.`,
        r`$G = C = 35\% \cdot 3000 = 1050$, nên $A = T = \dfrac{3000}{2} - 1050 = 450$.`,
        r`Sau 3 lần tái bản có $2^3 = 8$ gene, trong đó phần tương đương 1 gene là của gene ban đầu.`,
        r`Số A môi trường cung cấp: $A \cdot (2^3 - 1) = 450 \cdot 7 = 3150$.`,
      ],
    },
    {
      q: r`Một loài thực vật có bộ nhiễm sắc thể $2n = 18$. Một tế bào sinh dưỡng của thể tam bội thuộc loài này đang ở kì sau của nguyên phân. Tế bào đó có bao nhiêu nhiễm sắc thể đơn?`,
      answer: "54",
      steps: [
        r`$2n = 18$ nên $n = 9$. Thể tam bội có $3n = 27$ nhiễm sắc thể.`,
        r`Trước khi phân bào, mỗi nhiễm sắc thể nhân đôi thành nhiễm sắc thể kép gồm 2 chromatid.`,
        r`Ở kì sau nguyên phân, hai chromatid của mỗi nhiễm sắc thể kép tách nhau thành 2 nhiễm sắc thể đơn, tất cả vẫn nằm trong một tế bào.`,
        r`Số nhiễm sắc thể đơn: $27 \cdot 2 = 54$.`,
      ],
    },
    {
      q: r`Ba cặp gene phân li độc lập, mỗi gene quy định một tính trạng, allele trội là trội hoàn toàn. Phép lai $AaBbDd \times AaBbDd$ cho đời con có kiểu hình trội về đúng hai trong ba tính trạng chiếm tỉ lệ bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,42",
      steps: [
        r`Với mỗi cặp gene, phép lai dị hợp $\times$ dị hợp cho $\frac{3}{4}$ trội và $\frac{1}{4}$ lặn.`,
        r`Xét một trường hợp cụ thể, ví dụ trội ở $A$, trội ở $B$, lặn ở $D$: $\frac{3}{4} \cdot \frac{3}{4} \cdot \frac{1}{4} = \frac{9}{64}$.`,
        r`Tính trạng lặn có thể là một trong ba tính trạng, nên có 3 trường hợp như vậy.`,
        r`Tỉ lệ cần tìm: $3 \cdot \frac{9}{64} = \frac{27}{64} \approx 0{,}4219$.`,
        r`Làm tròn đến hàng phần trăm: $0{,}42$.`,
      ],
    },
    {
      q: r`Ở một loài hoa, kiểu gene $AA$ cho hoa đỏ, $Aa$ cho hoa hồng, $aa$ cho hoa trắng. Một quần thể có $130$ cây hoa đỏ, $180$ cây hoa hồng và $90$ cây hoa trắng. Tần số allele $A$ của quần thể là bao nhiêu? (Viết dưới dạng số thập phân.)`,
      answer: "0,55",
      steps: [
        r`Tổng số cây: $130 + 180 + 90 = 400$, tương ứng $800$ allele.`,
        r`Mỗi cây $AA$ có 2 allele $A$, mỗi cây $Aa$ có 1 allele $A$.`,
        r`Số allele $A$: $2 \cdot 130 + 180 = 440$.`,
        r`Tần số allele $A$: $\dfrac{440}{800} = 0{,}55$.`,
      ],
    },
    {
      q: r`Ở người, bệnh máu khó đông do allele lặn $h$ nằm trên vùng không tương đồng của nhiễm sắc thể X quy định, allele $H$ quy định máu đông bình thường. Một người phụ nữ không bị bệnh có bố mẹ đều không bị bệnh và có em trai bị bệnh. Cô kết hôn với một người đàn ông không bị bệnh. Không có đột biến mới. Xác suất để đứa con đầu lòng của họ bị bệnh là bao nhiêu phần trăm?`,
      answer: "12,5",
      steps: [
        r`Em trai bị bệnh có kiểu gene $X^hY$, nhận $X^h$ từ mẹ. Mẹ không bị bệnh nên mẹ là $X^HX^h$; bố không bị bệnh là $X^HY$.`,
        r`Người phụ nữ nhận $X^H$ từ bố và $X^H$ hoặc $X^h$ từ mẹ: cô có kiểu gene $X^HX^H$ với xác suất $\frac{1}{2}$, $X^HX^h$ với xác suất $\frac{1}{2}$.`,
        r`Chồng là $X^HY$. Nếu vợ là $X^HX^H$ thì không con nào bị bệnh.`,
        r`Nếu vợ là $X^HX^h$: con bị bệnh là con trai $X^hY$, nhận $X^h$ từ mẹ ($\frac{1}{2}$) và Y từ bố ($\frac{1}{2}$), xác suất $\frac{1}{4}$.`,
        r`Xác suất con đầu lòng bị bệnh: $\frac{1}{2} \cdot \frac{1}{4} = \frac{1}{8} = 12{,}5\%$.`,
      ],
    },
    {
      q: r`Trong một hồ nước có chuỗi thức ăn: Tảo $\to$ giáp xác $\to$ cá mương $\to$ cá quả. Mỗi năm, tảo tích luỹ được $25\,000$ kcal trên mỗi mét vuông mặt hồ. Hiệu suất sinh thái giữa giáp xác và tảo là $10\%$, giữa cá mương và giáp xác là $8\%$, giữa cá quả và cá mương là $12\%$. Mỗi năm, cá quả tích luỹ được bao nhiêu kcal trên mỗi mét vuông mặt hồ?`,
      answer: "24",
      steps: [
        r`Năng lượng tích luỹ ở bậc sau = năng lượng tích luỹ ở bậc liền trước nhân với hiệu suất sinh thái.`,
        r`Giáp xác: $25\,000 \cdot 10\% = 2500$ kcal.`,
        r`Cá mương: $2500 \cdot 8\% = 200$ kcal.`,
        r`Cá quả: $200 \cdot 12\% = 24$ kcal.`,
      ],
    },
  ],
};
