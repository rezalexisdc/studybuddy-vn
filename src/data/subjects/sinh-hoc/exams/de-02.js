// Đề luyện thi tốt nghiệp THPT môn Sinh học, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

// Phả hệ bệnh do allele lặn trên nhiễm sắc thể thường. I-1 x I-2 sinh II-5 (bệnh), II-6; I-3 x I-4 (bệnh) sinh II-7, II-8;
// II-6 x II-7 sắp sinh con III-9.
const pedigree = `<svg viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke="none" font-size="13"><text x="6" y="45">I</text><text x="6" y="125">II</text><text x="6" y="205">III</text></g>
<g fill="none" stroke-width="1.5">
<line x1="62" y1="40" x2="108" y2="40"/><line x1="85" y1="40" x2="85" y2="80"/><line x1="50" y1="80" x2="120" y2="80"/><line x1="50" y1="80" x2="50" y2="108"/><line x1="120" y1="80" x2="120" y2="108"/>
<line x1="242" y1="40" x2="288" y2="40"/><line x1="265" y1="40" x2="265" y2="80"/><line x1="230" y1="80" x2="300" y2="80"/><line x1="230" y1="80" x2="230" y2="108"/><line x1="300" y1="80" x2="300" y2="108"/>
<line x1="132" y1="120" x2="218" y2="120"/><line x1="175" y1="120" x2="175" y2="188"/>
<rect x="38" y="28" width="24" height="24"/><circle cx="120" cy="40" r="12"/><rect x="218" y="28" width="24" height="24"/>
<rect x="108" y="108" width="24" height="24"/><circle cx="230" cy="120" r="12"/><rect x="288" y="108" width="24" height="24"/>
<polygon points="175,188 187,200 175,212 163,200"/>
<rect x="14" y="236" width="12" height="12"/><circle cx="40" cy="242" r="6"/><polygon points="20,254 26,260 20,266 14,260"/>
</g>
<g stroke-width="1.5"><circle cx="300" cy="40" r="12"/><circle cx="50" cy="120" r="12"/><rect x="184" y="236" width="12" height="12"/><circle cx="210" cy="242" r="6"/></g>
<g stroke="none"><text x="66" y="62">1</text><text x="136" y="62">2</text><text x="246" y="62">3</text><text x="316" y="62">4</text><text x="66" y="142">5</text><text x="136" y="142">6</text><text x="246" y="142">7</text><text x="316" y="142">8</text><text x="192" y="218">9</text><text x="175" y="204" text-anchor="middle" font-size="11">?</text>
<text x="52" y="246">Không bị bệnh</text><text x="222" y="246">Bị bệnh</text><text x="34" y="264">Con sắp sinh, chưa biết kiểu hình</text></g>
</svg>`;

// Lưới thức ăn ruộng lúa. Mũi tên đi từ thức ăn đến loài ăn nó.
// Lúa -> sâu cuốn lá, châu chấu, chuột đồng; sâu -> chim sâu, ếch; châu chấu -> ếch; ếch -> rắn; chuột -> rắn, diều hâu;
// chim sâu -> diều hâu; rắn -> diều hâu.
const foodWeb = `<svg viewBox="0 0 360 285" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3"><rect x="158" y="253" width="44" height="24" rx="4"/><rect x="17" y="188" width="86" height="24" rx="4"/><rect x="148" y="188" width="74" height="24" rx="4"/><rect x="259" y="188" width="82" height="24" rx="4"/><rect x="16" y="113" width="68" height="24" rx="4"/><rect x="108" y="133" width="44" height="24" rx="4"/><rect x="150" y="73" width="44" height="24" rx="4"/><rect x="145" y="10" width="70" height="24" rx="4"/></g>
<g stroke="none" text-anchor="middle"><text x="180" y="269">Lúa</text><text x="60" y="204">Sâu cuốn lá</text><text x="185" y="204">Châu chấu</text><text x="300" y="204">Chuột đồng</text><text x="50" y="129">Chim sâu</text><text x="130" y="149">Ếch</text><text x="172" y="89">Rắn</text><text x="180" y="26">Diều hâu</text></g>
<g stroke-width="1.3"><line x1="160" y1="253" x2="82.2" y2="215.5"/><polygon stroke="none" points="75,212 83.7,212.3 80.7,218.6"/><line x1="182" y1="253" x2="184.4" y2="220"/><polygon stroke="none" points="185,212 187.9,220.2 180.9,219.7"/><line x1="200" y1="253" x2="280.7" y2="215.4"/><polygon stroke="none" points="288,212 282.2,218.6 279.3,212.2"/><line x1="55" y1="188" x2="50.8" y2="145"/><polygon stroke="none" points="50,137 54.3,144.6 47.3,145.3"/><line x1="78" y1="188" x2="109.8" y2="162.1"/><polygon stroke="none" points="116,157 112,164.8 107.6,159.3"/><line x1="175" y1="188" x2="147.8" y2="162.5"/><polygon stroke="none" points="142,157 150.2,159.9 145.4,165"/><line x1="136" y1="133" x2="155.6" y2="103.7"/><polygon stroke="none" points="160,97 158.5,105.6 152.7,101.7"/><line x1="284" y1="188" x2="199.6" y2="102.7"/><polygon stroke="none" points="194,97 202.1,100.2 197.1,105.1"/><line x1="312" y1="188" x2="216.4" y2="40.7"/><polygon stroke="none" points="212,34 219.3,38.8 213.4,42.6"/><line x1="55" y1="113" x2="145.8" y2="39.1"/><polygon stroke="none" points="152,34 148,41.8 143.6,36.3"/><line x1="173" y1="73" x2="177" y2="41.9"/><polygon stroke="none" points="178,34 180.5,42.4 173.5,41.5"/></g>
</svg>`;

export default {
  part1: [
    {
      q: r`Trong quá trình tái bản DNA, enzyme nối các đoạn Okazaki lại thành một mạch liên tục là`,
      options: [r`helicase.`, r`RNA polymerase.`, r`ligase.`, r`DNA polymerase.`],
      answer: 2,
      explain: r`Mạch ra chậm được tổng hợp thành từng đoạn ngắn (đoạn Okazaki). Enzyme ligase nối các đoạn này lại với nhau. Helicase chỉ tháo xoắn và tách hai mạch; DNA polymerase lắp nucleotide để kéo dài mạch mới.`,
    },
    {
      q: r`Một codon trên mRNA có trình tự $5'$-AUG-$3'$. Anticodon (bộ ba đối mã) của tRNA khớp bổ sung với codon này là`,
      options: [r`$3'$-UAC-$5'$.`, r`$3'$-AUG-$5'$.`, r`$5'$-UAC-$3'$.`, r`$3'$-TAC-$5'$.`],
      answer: 0,
      explain: r`Anticodon bổ sung và ngược chiều với codon: A khớp U, U khớp A, G khớp C. Codon $5'$-AUG-$3'$ khớp với anticodon $3'$-UAC-$5'$. RNA không có T nên $3'$-TAC-$5'$ sai; $5'$-UAC-$3'$ viết sai chiều.`,
    },
    {
      q: r`Amino acid leucine được mã hoá bởi 6 bộ ba khác nhau. Ví dụ này minh hoạ đặc điểm nào của mã di truyền?`,
      options: [r`Tính phổ biến.`, r`Tính đặc hiệu.`, r`Tính liên tục (đọc không gối lên nhau).`, r`Tính thoái hoá.`],
      answer: 3,
      explain: r`Nhiều bộ ba khác nhau cùng mã hoá một amino acid: đó là tính thoái hoá. Tính đặc hiệu là điều ngược lại: một bộ ba chỉ mã hoá một amino acid.`,
    },
    {
      q: r`Ở phần lớn gene của sinh vật nhân thực, vùng mã hoá gồm các đoạn mã hoá amino acid nằm xen kẽ với các đoạn không mã hoá amino acid. Các đoạn mã hoá amino acid được gọi là`,
      options: [r`intron.`, r`exon.`, r`vùng khởi động (promoter).`, r`vùng vận hành (operator).`],
      answer: 1,
      explain: r`Gene phân mảnh gồm các exon (mã hoá amino acid) xen kẽ các intron (không mã hoá). Sau phiên mã, các intron bị cắt bỏ, các exon được nối lại thành mRNA trưởng thành.`,
    },
    {
      q: r`Dạng đột biến cấu trúc nhiễm sắc thể làm cho một đoạn nhiễm sắc thể xuất hiện hai hay nhiều lần trên cùng một nhiễm sắc thể là`,
      options: [r`mất đoạn.`, r`đảo đoạn.`, r`lặp đoạn.`, r`chuyển đoạn.`],
      answer: 2,
      explain: r`Lặp đoạn làm một đoạn nhiễm sắc thể được lặp lại, nên số bản sao của các gene trong đoạn đó tăng lên. Đảo đoạn chỉ làm đoạn bị đứt quay $180^\circ$ rồi nối lại, số gene không đổi.`,
    },
    {
      q: r`Ở đậu Hà Lan, allele $A$ (hạt vàng) trội hoàn toàn so với allele $a$ (hạt xanh). Cho một cây hạt vàng lai với cây hạt xanh, đời con có tỉ lệ 1 hạt vàng : 1 hạt xanh. Kiểu gene của cây hạt vàng đem lai là`,
      options: [r`$AA$.`, r`$Aa$.`, r`$aa$.`, r`$AA$ hoặc $Aa$.`],
      answer: 1,
      steps: [
        r`Cây hạt xanh có kiểu gene $aa$, chỉ cho giao tử $a$. Đây là phép lai phân tích.`,
        r`Đời con có hạt xanh ($aa$), nên cây hạt vàng phải cho được giao tử $a$.`,
        r`Cây hạt vàng có allele $A$ và cho được giao tử $a$: kiểu gene là $Aa$.`,
        r`Kiểm tra: $Aa \times aa$ cho $\frac{1}{2}Aa : \frac{1}{2}aa$, đúng tỉ lệ $1 : 1$. (Nếu là $AA$ thì đời con toàn hạt vàng.)`,
      ],
    },
    {
      q: r`Ở người, nhóm máu hệ ABO do ba allele $I^A$, $I^B$, $I^O$ quy định; $I^A$ và $I^B$ đồng trội và đều trội so với $I^O$. Bố có kiểu gene $I^AI^O$, mẹ có kiểu gene $I^BI^O$. Con của họ có thể có tối đa bao nhiêu loại nhóm máu?`,
      options: [r`1.`, r`2.`, r`3.`, r`4.`],
      answer: 3,
      steps: [
        r`Bố $I^AI^O$ cho hai loại giao tử: $I^A$ và $I^O$. Mẹ $I^BI^O$ cho hai loại giao tử: $I^B$ và $I^O$.`,
        r`Các kiểu gene của con: $I^AI^B$, $I^AI^O$, $I^BI^O$, $I^OI^O$.`,
        r`Nhóm máu tương ứng: AB, A, B, O.`,
        r`Vậy con có thể có tối đa 4 loại nhóm máu.`,
      ],
    },
    {
      q: r`Một quần thể ngẫu phối đang cân bằng di truyền có tần số allele $A$ là $0{,}7$ và tần số allele $a$ là $0{,}3$. Tần số kiểu gene $Aa$ của quần thể là`,
      options: [r`$0{,}42$.`, r`$0{,}21$.`, r`$0{,}49$.`, r`$0{,}09$.`],
      answer: 0,
      explain: r`Quần thể cân bằng có cấu trúc $p^2AA : 2pqAa : q^2aa$. Tần số $Aa = 2pq = 2 \cdot 0{,}7 \cdot 0{,}3 = 0{,}42$. ($0{,}49$ là tần số $AA$, $0{,}09$ là tần số $aa$, $0{,}21$ là quên nhân 2.)`,
    },
    {
      q: r`Các cành giâm lấy từ cùng một cây hoa cẩm tú cầu (có cùng kiểu gene) được trồng ở hai loại đất có độ pH khác nhau thì cho hoa có màu khác nhau. Hiện tượng này cho thấy`,
      options: [
        r`độ pH của đất đã làm biến đổi kiểu gene của cây.`,
        r`màu hoa cẩm tú cầu không do gene quy định.`,
        r`kiểu hình là kết quả của sự tương tác giữa kiểu gene và môi trường.`,
        r`màu hoa của các cây này sẽ được di truyền cho đời sau qua hạt.`,
      ],
      answer: 2,
      explain: r`Các cành giâm có cùng kiểu gene nhưng sống ở môi trường khác nhau nên có kiểu hình khác nhau. Kiểu gene không đổi; môi trường chỉ ảnh hưởng đến sự biểu hiện của gene, và sự thay đổi này không di truyền.`,
    },
    {
      q: r`Bằng chứng nào sau đây là bằng chứng trực tiếp về sự tiến hoá của sinh giới?`,
      options: [
        r`Hoá thạch của các loài sinh vật trong các lớp đất đá.`,
        r`Sự giống nhau về cấu tạo xương chi trước của các loài thú.`,
        r`Các loài đều dùng chung một bảng mã di truyền.`,
        r`Mọi sinh vật đều được cấu tạo từ tế bào.`,
      ],
      answer: 0,
      explain: r`Hoá thạch là di tích của sinh vật đã sống trong các thời đại trước, nên là bằng chứng trực tiếp. Bằng chứng giải phẫu so sánh, tế bào học và sinh học phân tử là các bằng chứng gián tiếp.`,
    },
    {
      q: r`Một trận cháy rừng làm chết phần lớn cá thể của một quần thể sóc nhỏ. Việc cá thể nào sống sót hoàn toàn do may rủi, không phụ thuộc vào kiểu gene. Sau trận cháy, tần số các allele của quần thể thay đổi mạnh so với trước. Nhân tố tiến hoá đã tác động ở đây là`,
      options: [r`đột biến.`, r`chọn lọc tự nhiên.`, r`dòng gene.`, r`phiêu bạt di truyền.`],
      answer: 3,
      explain: r`Tần số allele thay đổi do yếu tố ngẫu nhiên, không liên quan đến allele có lợi hay có hại: đó là phiêu bạt di truyền. Chọn lọc tự nhiên thì giữ lại cá thể có kiểu gene thích nghi hơn.`,
    },
    {
      q: r`Theo thuyết tiến hoá tổng hợp hiện đại, đơn vị tiến hoá cơ sở là`,
      options: [r`cá thể.`, r`quần thể.`, r`loài.`, r`quần xã.`],
      answer: 1,
      explain: r`Tiến hoá nhỏ là quá trình biến đổi tần số allele và thành phần kiểu gene của quần thể. Một cá thể không thay đổi kiểu gene trong đời nó, nên quần thể mới là đơn vị tiến hoá cơ sở.`,
    },
    {
      q: r`Cá rô phi nuôi ở nước ta chỉ sống được khi nhiệt độ nước từ $5{,}6\,^\circ\mathrm{C}$ đến $42\,^\circ\mathrm{C}$. Khoảng nhiệt độ này được gọi là`,
      options: [
        r`khoảng thuận lợi về nhiệt độ của cá rô phi.`,
        r`giới hạn sinh thái về nhiệt độ của cá rô phi.`,
        r`khoảng chống chịu về nhiệt độ của cá rô phi.`,
        r`ổ sinh thái của cá rô phi.`,
      ],
      answer: 1,
      explain: r`Giới hạn sinh thái là khoảng giá trị của một nhân tố sinh thái mà trong đó sinh vật tồn tại được. Khoảng thuận lợi và khoảng chống chịu chỉ là các phần nằm bên trong giới hạn này.`,
    },
    {
      q: r`Trên một bãi đá ven biển, các tổ chim hải âu nằm cách nhau những khoảng gần bằng nhau vì mỗi cặp chim đều bảo vệ vùng quanh tổ của mình. Kiểu phân bố cá thể của quần thể chim này là`,
      options: [r`phân bố theo nhóm.`, r`phân bố ngẫu nhiên.`, r`phân bố đồng đều.`, r`phân bố theo chiều thẳng đứng.`],
      answer: 2,
      explain: r`Khi các cá thể cạnh tranh gay gắt hoặc có tính lãnh thổ cao, chúng giữ khoảng cách đều nhau: phân bố đồng đều. Phân bố theo chiều thẳng đứng là kiểu phân bố của các loài trong quần xã, không phải của cá thể trong quần thể.`,
    },
    {
      q: r`Trong chu trình nitrogen, nhóm vi khuẩn nào sau đây chuyển nitrogen phân tử ($\mathrm{N_2}$) của khí quyển thành dạng nitrogen mà cây hấp thụ được?`,
      options: [
        r`Vi khuẩn cố định nitrogen.`,
        r`Vi khuẩn phản nitrate hoá.`,
        r`Vi khuẩn nitrate hoá.`,
        r`Vi khuẩn amôn hoá.`,
      ],
      answer: 0,
      explain: r`Vi khuẩn cố định nitrogen (ví dụ vi khuẩn nốt sần ở rễ cây họ Đậu) biến $\mathrm{N_2}$ thành $\mathrm{NH_4^+}$. Vi khuẩn phản nitrate hoá làm ngược lại: biến $\mathrm{NO_3^-}$ thành $\mathrm{N_2}$, làm đất mất nitrogen.`,
    },
    {
      q: r`Trong quang hợp ở thực vật, pha sáng cung cấp cho pha tối`,
      options: [
        r`$\mathrm{O_2}$ và $\mathrm{H_2O}$.`,
        r`glucose và ATP.`,
        r`$\mathrm{CO_2}$ và NADPH.`,
        r`ATP và NADPH.`,
      ],
      answer: 3,
      explain: r`Pha sáng chuyển năng lượng ánh sáng thành năng lượng trong ATP và NADPH. Pha tối dùng ATP và NADPH để khử $\mathrm{CO_2}$ thành carbohydrate. $\mathrm{O_2}$ cũng sinh ra ở pha sáng nhưng thoát ra ngoài, không dùng cho pha tối.`,
    },
    {
      q: r`Châu chấu trao đổi khí với môi trường chủ yếu qua`,
      options: [r`hệ thống ống khí.`, r`mang.`, r`phổi.`, r`bề mặt cơ thể.`],
      answer: 0,
      explain: r`Côn trùng có hệ thống ống khí phân nhánh nhỏ dần, dẫn không khí từ các lỗ thở đến tận các tế bào. Trao đổi khí qua bề mặt cơ thể gặp ở giun đất, qua mang ở cá, qua phổi ở bò sát, chim, thú.`,
    },
    {
      q: r`Tiêm vaccine giúp cơ thể phòng được bệnh truyền nhiễm chủ yếu vì vaccine`,
      options: [
        r`trực tiếp tiêu diệt mầm bệnh đang có trong cơ thể.`,
        r`chứa sẵn một lượng lớn kháng thể chống lại mầm bệnh.`,
        r`kích thích cơ thể tạo ra kháng thể và tế bào nhớ đặc hiệu với mầm bệnh.`,
        r`làm tăng số lượng hồng cầu trong máu.`,
      ],
      answer: 2,
      explain: r`Vaccine chứa kháng nguyên của mầm bệnh (đã làm yếu, bất hoạt hoặc chỉ một phần). Cơ thể đáp ứng bằng cách tạo kháng thể và tế bào nhớ, nên lần sau gặp đúng mầm bệnh đó sẽ đáp ứng nhanh và mạnh hơn. Thứ chứa sẵn kháng thể là huyết thanh, không phải vaccine.`,
    },
  ],

  part2: [
    {
      q: r`Sơ đồ phả hệ dưới đây theo dõi một bệnh di truyền ở người do một gene có hai allele ($A$, $a$) quy định. Không có đột biến mới phát sinh. Người số 6 và người số 7 đang chờ sinh con đầu lòng (số 9).`,
      figure: pedigree,
      statements: [
        {
          text: r`Bệnh do allele lặn nằm trên nhiễm sắc thể thường quy định.`,
          answer: true,
          steps: [
            r`Bố mẹ 1 và 2 đều không bệnh nhưng sinh con gái số 5 bị bệnh, nên bệnh do allele lặn $a$ quy định.`,
            r`Giả sử gene nằm trên vùng không tương đồng của nhiễm sắc thể X: con gái số 5 bị bệnh ($X^aX^a$) phải nhận $X^a$ từ bố, khi đó bố số 1 ($X^aY$) phải bị bệnh.`,
            r`Thực tế bố số 1 không bệnh, nên giả sử trên sai.`,
            r`Vậy gene gây bệnh là gene lặn nằm trên nhiễm sắc thể thường.`,
          ],
        },
        {
          text: r`Người số 7 chắc chắn có kiểu gene dị hợp.`,
          answer: true,
          explain: r`Mẹ của người số 7 là người số 4 bị bệnh ($aa$), chỉ cho được giao tử $a$. Người số 7 không bệnh nên có allele $A$ (nhận từ bố). Vậy người số 7 có kiểu gene $Aa$.`,
        },
        {
          text: r`Xác suất người số 6 mang allele gây bệnh là $\dfrac{1}{2}$.`,
          answer: false,
          steps: [
            r`Người số 5 bị bệnh ($aa$) nên bố mẹ 1 và 2 đều có kiểu gene $Aa$.`,
            r`$Aa \times Aa$ cho đời con: $\frac{1}{4}AA : \frac{2}{4}Aa : \frac{1}{4}aa$.`,
            r`Người số 6 không bệnh nên loại trường hợp $aa$, chỉ còn $1AA : 2Aa$.`,
            r`Xác suất người số 6 mang allele $a$ (kiểu gene $Aa$) là $\frac{2}{3}$, không phải $\frac{1}{2}$.`,
          ],
        },
        {
          text: r`Xác suất đứa con số 9 bị bệnh là $\dfrac{1}{6}$.`,
          answer: true,
          steps: [
            r`Người số 7 có kiểu gene $Aa$. Người số 6 có kiểu gene $Aa$ với xác suất $\frac{2}{3}$, $AA$ với xác suất $\frac{1}{3}$.`,
            r`Con chỉ bị bệnh khi người số 6 là $Aa$.`,
            r`Khi đó $Aa \times Aa$ cho con $aa$ với xác suất $\frac{1}{4}$.`,
            r`Xác suất con số 9 bị bệnh: $\frac{2}{3} \cdot \frac{1}{4} = \frac{1}{6}$.`,
          ],
        },
      ],
    },
    {
      q: r`Dưa hấu lưỡng bội có bộ nhiễm sắc thể $2n = 22$. Để tạo giống dưa hấu không hạt, người ta xử lí hạt dưa lưỡng bội bằng colchicine để thu cây X, rồi cho cây X lai với cây lưỡng bội W để thu cây Y. Trong ruộng dưa lưỡng bội, người ta còn phát hiện một cây lạ, kí hiệu là Z. Các cây giảm phân tạo giao tử bình thường, trừ cây Y. Số nhiễm sắc thể đếm được trong mỗi tế bào sinh dưỡng của các cây như sau.`,
      table: {
        head: ["Cây", "Nguồn gốc", "Số nhiễm sắc thể"],
        rows: [
          ["W", "Cây dưa hấu lưỡng bội bình thường", "22"],
          ["X", "Mọc từ hạt lưỡng bội đã xử lí colchicine", "44"],
          ["Y", "Con lai của cây X với cây W", "33"],
          ["Z", "Cây lạ trong ruộng dưa lưỡng bội", "23"],
        ],
      },
      statements: [
        {
          text: r`Cây Z là thể tam bội.`,
          answer: false,
          explain: r`$23 = 22 + 1 = 2n + 1$: cây Z thừa một nhiễm sắc thể ở một cặp, là thể ba (đột biến lệch bội). Thể tam bội có bộ nhiễm sắc thể $3n = 33$, đó là cây Y.`,
        },
        {
          text: r`Colchicine tạo ra cây X vì nó ngăn cản sự hình thành thoi phân bào, làm các nhiễm sắc thể đã nhân đôi không phân li về hai tế bào con.`,
          answer: true,
          explain: r`Không có thoi phân bào, các nhiễm sắc thể đã nhân đôi vẫn nằm lại trong một tế bào. Tế bào $2n = 22$ trở thành tế bào $4n = 44$, từ đó phát triển thành cây tứ bội X.`,
        },
        {
          text: r`Hợp tử phát triển thành cây Y được tạo ra do giao tử mang 22 nhiễm sắc thể của cây X kết hợp với giao tử mang 11 nhiễm sắc thể của cây W.`,
          answer: true,
          steps: [
            r`Cây X là thể tứ bội $4n = 44$, giảm phân bình thường cho giao tử $2n = 22$.`,
            r`Cây W lưỡng bội $2n = 22$, giảm phân cho giao tử $n = 11$.`,
            r`Hợp tử có $22 + 11 = 33$ nhiễm sắc thể, đúng bằng $3n$ của cây Y.`,
          ],
        },
        {
          text: r`Quả của cây Y gần như không có hạt vì các tế bào của cây Y không nguyên phân được.`,
          answer: false,
          explain: r`Cây Y vẫn lớn lên, ra hoa, tạo quả bình thường, tức là tế bào vẫn nguyên phân được. Quả gần như không có hạt vì ở thể tam bội, mỗi nhóm có 3 nhiễm sắc thể tương đồng nên giảm phân bị rối loạn, hầu như không tạo được giao tử bình thường.`,
        },
      ],
    },
    {
      q: r`Hình dưới đây là lưới thức ăn của một ruộng lúa. Mũi tên đi từ loài làm thức ăn đến loài ăn nó.`,
      figure: foodWeb,
      statements: [
        {
          text: r`Lưới thức ăn này có 5 chuỗi thức ăn bắt đầu từ lúa và kết thúc ở diều hâu.`,
          answer: true,
          steps: [
            r`Qua sâu cuốn lá có 2 chuỗi: lúa $\to$ sâu cuốn lá $\to$ chim sâu $\to$ diều hâu; lúa $\to$ sâu cuốn lá $\to$ ếch $\to$ rắn $\to$ diều hâu.`,
            r`Qua châu chấu có 1 chuỗi: lúa $\to$ châu chấu $\to$ ếch $\to$ rắn $\to$ diều hâu.`,
            r`Qua chuột đồng có 2 chuỗi: lúa $\to$ chuột đồng $\to$ rắn $\to$ diều hâu; lúa $\to$ chuột đồng $\to$ diều hâu.`,
            r`Tổng cộng: $2 + 1 + 2 = 5$ chuỗi thức ăn.`,
          ],
        },
        {
          text: r`Trong lưới thức ăn này, rắn chỉ thuộc bậc dinh dưỡng cấp 3.`,
          answer: false,
          explain: r`Trong chuỗi lúa $\to$ chuột đồng $\to$ rắn, rắn thuộc bậc dinh dưỡng cấp 3. Nhưng trong chuỗi lúa $\to$ châu chấu $\to$ ếch $\to$ rắn, rắn thuộc bậc dinh dưỡng cấp 4. Một loài có thể thuộc nhiều bậc dinh dưỡng khác nhau.`,
        },
        {
          text: r`Nếu chuột đồng bị diệt hết thì diều hâu không còn nguồn thức ăn nào trong ruộng lúa này.`,
          answer: false,
          explain: r`Ngoài chuột đồng, diều hâu còn ăn chim sâu và rắn. Mất chuột đồng thì diều hâu thiếu bớt thức ăn, nhưng vẫn còn hai nguồn thức ăn khác.`,
        },
        {
          text: r`Nếu ếch biến mất khỏi ruộng lúa thì trong thời gian đầu, số lượng châu chấu có xu hướng tăng lên.`,
          answer: true,
          explain: r`Trong lưới thức ăn này, ếch là loài duy nhất ăn châu chấu. Khi không còn ếch, châu chấu không bị loài nào ăn nên số lượng tăng lên, cho đến khi bị thiếu thức ăn hoặc gặp yếu tố kìm hãm khác.`,
        },
      ],
    },
    {
      q: r`Để tìm hiểu hoạt động của enzyme amylase trong nước bọt, một nhóm học sinh cho vào bốn ống nghiệm, mỗi ống $2\ \mathrm{mL}$ dung dịch hồ tinh bột loãng, rồi thêm các chất như trong bảng. Cả bốn ống được giữ ở $37\,^\circ\mathrm{C}$ trong 15 phút, sau đó nhỏ vào mỗi ống vài giọt dung dịch iodine (có màu vàng nâu). Biết rằng iodine gặp tinh bột thì cho màu xanh tím.`,
      table: {
        head: ["Ống", "Chất thêm vào hồ tinh bột", "Màu sau khi nhỏ iodine"],
        rows: [
          ["1", "1 mL nước bọt pha loãng", "Vàng nâu (không có màu xanh tím)"],
          ["2", "1 mL nước cất", "Xanh tím"],
          ["3", "1 mL nước bọt pha loãng đã đun sôi, để nguội", "Xanh tím"],
          ["4", "1 mL nước bọt pha loãng và vài giọt HCl loãng (pH khoảng 2)", "Xanh tím"],
        ],
      },
      statements: [
        {
          text: r`Ở ống 1, tinh bột đã bị amylase trong nước bọt phân giải nên dung dịch không còn cho màu xanh tím với iodine.`,
          answer: true,
          explain: r`Amylase phân giải tinh bột thành đường maltose. Maltose không cho màu xanh tím với iodine, nên ống 1 chỉ còn màu vàng nâu của iodine.`,
        },
        {
          text: r`Ống 2 là ống đối chứng, cho thấy nếu không có nước bọt thì tinh bột không tự phân giải trong thời gian thí nghiệm.`,
          answer: true,
          explain: r`Ống 2 chỉ khác ống 1 ở chỗ thay nước bọt bằng nước cất. Ống 2 vẫn xanh tím, tức là tinh bột còn nguyên. Nhờ đó mới kết luận được rằng tinh bột ở ống 1 mất đi là do nước bọt.`,
        },
        {
          text: r`Ống 3 có màu xanh tím vì đun sôi làm amylase hoạt động mạnh hơn.`,
          answer: false,
          explain: r`Amylase là protein. Nhiệt độ sôi làm enzyme bị biến tính và mất hoạt tính, để nguội cũng không hồi phục. Vì vậy tinh bột ở ống 3 không bị phân giải và vẫn cho màu xanh tím.`,
        },
        {
          text: r`Kết quả ở ống 4 chứng tỏ amylase nước bọt hoạt động mạnh nhất trong môi trường acid mạnh.`,
          answer: false,
          explain: r`Ống 4 vẫn xanh tím, tức là tinh bột không bị phân giải: ở pH khoảng 2, amylase nước bọt không hoạt động. Enzyme này hoạt động tốt ở pH gần trung tính như trong khoang miệng, và ngừng hoạt động khi thức ăn xuống dạ dày.`,
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Vùng mã hoá của một gene ở vi khuẩn dài $408\ \mathrm{nm}$, tính từ bộ ba mở đầu đến hết bộ ba kết thúc. Biết mỗi cặp nucleotide dài $0{,}34\ \mathrm{nm}$. Chuỗi polypeptide vừa được dịch mã xong từ gene này (chưa cắt bỏ amino acid mở đầu) có bao nhiêu amino acid?`,
      answer: "399",
      steps: [
        r`Số cặp nucleotide của vùng mã hoá: $\dfrac{408}{0{,}34} = 1200$ cặp.`,
        r`mRNA được phiên mã từ một mạch nên có $1200$ nucleotide.`,
        r`Số bộ ba (codon) trên mRNA: $\dfrac{1200}{3} = 400$.`,
        r`Bộ ba kết thúc không mã hoá amino acid, nên số amino acid là $400 - 1 = 399$.`,
      ],
    },
    {
      q: r`Một quần thể thực vật tự thụ phấn có thế hệ xuất phát (P) gồm $0{,}2AA : 0{,}8Aa$. Sau 3 thế hệ tự thụ phấn (ở F3), kiểu gene $aa$ chiếm tỉ lệ bao nhiêu? (Viết dưới dạng số thập phân.)`,
      answer: "0,35",
      steps: [
        r`Cây $AA$ tự thụ phấn chỉ cho $AA$. Cây $Aa$ tự thụ phấn thì sau mỗi thế hệ, tỉ lệ $Aa$ giảm đi một nửa.`,
        r`Tỉ lệ $Aa$ ở F3: $0{,}8 \cdot \left(\dfrac{1}{2}\right)^3 = 0{,}1$.`,
        r`Phần $Aa$ đã mất đi: $0{,}8 - 0{,}1 = 0{,}7$. Phần này chia đều cho $AA$ và $aa$.`,
        r`Tỉ lệ $aa$ ở F3: $\dfrac{0{,}7}{2} = 0{,}35$.`,
        r`Kiểm tra: $AA = 0{,}2 + 0{,}35 = 0{,}55$; tổng $0{,}55 + 0{,}1 + 0{,}35 = 1$.`,
      ],
    },
    {
      q: r`Ở một loài thực vật, allele $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp); allele $B$ (hoa đỏ) trội hoàn toàn so với $b$ (hoa trắng). Hai cặp gene cùng nằm trên một cặp nhiễm sắc thể. Cho cây thân cao, hoa đỏ dị hợp hai cặp gene lai phân tích, thu được $2000$ cây con gồm: $830$ cây thân cao, hoa đỏ; $830$ cây thân thấp, hoa trắng; $170$ cây thân cao, hoa trắng; $170$ cây thân thấp, hoa đỏ. Tần số hoán vị gene là bao nhiêu phần trăm?`,
      answer: "17",
      steps: [
        r`Cây thân thấp, hoa trắng $\dfrac{ab}{ab}$ chỉ cho giao tử $ab$, nên tỉ lệ kiểu hình ở đời con bằng tỉ lệ giao tử của cây dị hợp.`,
        r`Hai kiểu hình chiếm tỉ lệ nhỏ (thân cao, hoa trắng và thân thấp, hoa đỏ) sinh ra từ giao tử hoán vị $Ab$ và $aB$.`,
        r`Số cây mang giao tử hoán vị: $170 + 170 = 340$.`,
        r`Tần số hoán vị gene: $\dfrac{340}{2000} \cdot 100\% = 17\%$.`,
      ],
    },
    {
      q: r`Để ước tính số cá chép trong một ao, người ta bắt 60 con, đánh dấu rồi thả lại ao. Vài ngày sau, người ta bắt lần thứ hai được 80 con, trong đó có 12 con mang dấu. Cho rằng trong thời gian đó số cá trong ao không đổi, dấu không mất và cá đã đánh dấu trộn đều với cá chưa đánh dấu. Ao có khoảng bao nhiêu con cá chép?`,
      answer: "400",
      steps: [
        r`Gọi $N$ là số cá chép trong ao. Sau lần bắt thứ nhất, ao có 60 con mang dấu.`,
        r`Tỉ lệ cá mang dấu trong lần bắt thứ hai xấp xỉ tỉ lệ cá mang dấu trong cả ao: $\dfrac{12}{80} = \dfrac{60}{N}$.`,
        r`Suy ra $N = \dfrac{60 \cdot 80}{12}$.`,
        r`$N = 400$ con.`,
      ],
    },
    {
      q: r`Ở một loài thực vật, allele $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp); allele $B$ (quả tròn) trội hoàn toàn so với $b$ (quả dài). Hai cặp gene phân li độc lập. Cho cây $AaBb$ tự thụ phấn thu được F1. Lấy ngẫu nhiên một cây thân cao, quả tròn ở F1. Xác suất để cây này dị hợp về cả hai cặp gene là bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,44",
      steps: [
        r`Cây thân cao, quả tròn ($A\_B\_$) chiếm $\frac{3}{4} \cdot \frac{3}{4} = \frac{9}{16}$ số cây F1.`,
        r`Cây dị hợp cả hai cặp gene ($AaBb$) chiếm $\frac{2}{4} \cdot \frac{2}{4} = \frac{4}{16}$ số cây F1.`,
        r`Mọi cây $AaBb$ đều thân cao, quả tròn. Xác suất cần tìm: $\dfrac{4/16}{9/16} = \dfrac{4}{9}$.`,
        r`$\dfrac{4}{9} = 0{,}444...$, làm tròn đến hàng phần trăm: $0{,}44$.`,
      ],
    },
    {
      q: r`Trong một hồ nước, sinh vật sản xuất tích luỹ được $2\,500\,000$ kcal trong một năm. Hiệu suất sinh thái giữa sinh vật tiêu thụ bậc 1 và sinh vật sản xuất là $8\%$; giữa sinh vật tiêu thụ bậc 2 và sinh vật tiêu thụ bậc 1 là $12\%$. Năng lượng tích luỹ ở sinh vật tiêu thụ bậc 2 trong một năm là bao nhiêu nghìn kcal?`,
      answer: "24",
      steps: [
        r`Năng lượng tích luỹ ở bậc sau = năng lượng tích luỹ ở bậc liền trước nhân với hiệu suất sinh thái.`,
        r`Sinh vật tiêu thụ bậc 1: $2\,500\,000 \cdot 8\% = 200\,000$ kcal.`,
        r`Sinh vật tiêu thụ bậc 2: $200\,000 \cdot 12\% = 24\,000$ kcal.`,
        r`Đổi ra nghìn kcal: $24$.`,
      ],
    },
  ],
};
