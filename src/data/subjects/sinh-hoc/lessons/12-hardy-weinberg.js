// Sinh học 12, chương 4 (Di truyền quần thể và di truyền học người): Quần thể ngẫu phối và định luật Hardy-Weinberg.
const r = String.raw;

export default {
  title: "Quần thể ngẫu phối và định luật Hardy-Weinberg",
  goals: [
    r`Nêu được đặc điểm di truyền của quần thể ngẫu phối.`,
    r`Phát biểu được định luật Hardy-Weinberg và các điều kiện nghiệm đúng.`,
    r`Kiểm tra được một quần thể đã cân bằng di truyền hay chưa.`,
    r`Tính được tần số allele, tỉ lệ cá thể dị hợp từ tỉ lệ kiểu hình lặn của quần thể cân bằng.`,
  ],
  blocks: [
    { type: "heading", text: "Quần thể ngẫu phối" },
    {
      type: "text",
      text: r`Ngẫu phối (giao phối ngẫu nhiên) nghĩa là các cá thể chọn bạn tình một cách ngẫu nhiên, không phụ thuộc vào kiểu gene hay kiểu hình đang xét. Ví dụ: người ta không chọn vợ, chọn chồng theo nhóm máu, nên với gene nhóm máu, quần thể người là ngẫu phối.`,
    },
    {
      type: "text",
      text: r`Khi ngẫu phối, các allele của bố và mẹ được trộn lại theo đủ mọi cách. Vì vậy quần thể ngẫu phối có rất nhiều biến dị tổ hợp, đa dạng về kiểu gene và kiểu hình. Khác với quần thể tự thụ phấn, tỉ lệ dị hợp không giảm dần mà được duy trì qua các thế hệ.`,
    },

    { type: "heading", text: "Định luật Hardy-Weinberg" },
    {
      type: "text",
      text: r`Xét một gene trên nhiễm sắc thể thường có hai allele: $A$ với tần số $p$ và $a$ với tần số $q$ ($p + q = 1$). Hãy coi cả quần thể góp giao tử vào một "bể" chung. Trong bể đó, giao tử mang $A$ chiếm $p$, giao tử mang $a$ chiếm $q$, ở cả giao tử đực và giao tử cái. Ngẫu phối chính là giao tử đực và giao tử cái gặp nhau ngẫu nhiên.`,
    },
    {
      type: "table",
      table: {
        head: ["Giao tử", "Trứng $A$ ($p$)", "Trứng $a$ ($q$)"],
        rows: [
          ["Tinh trùng $A$ ($p$)", "$AA$: $p^2$", "$Aa$: $pq$"],
          ["Tinh trùng $a$ ($q$)", "$Aa$: $pq$", "$aa$: $q^2$"],
        ],
      },
    },
    {
      type: "text",
      text: r`Cộng hai ô $Aa$ lại, đời con có $p^2\,AA : 2pq\,Aa : q^2\,aa$. Tính lại tần số allele $A$ ở đời con: $p^2 + \dfrac{2pq}{2} = p(p + q) = p$. Tần số allele không đổi, nên thế hệ sau nữa lại có đúng tỉ lệ kiểu gene như vậy. Quần thể đã ở trạng thái cân bằng di truyền.`,
    },
    {
      type: "key",
      title: "Định luật Hardy-Weinberg",
      text: r`Trong một quần thể lớn, ngẫu phối, nếu không có các yếu tố làm thay đổi tần số allele thì thành phần kiểu gene của quần thể được duy trì không đổi qua các thế hệ theo đẳng thức $p^2\,AA + 2pq\,Aa + q^2\,aa = 1$, với $p + q = 1$.`,
    },
    {
      type: "text",
      text: r`Một quần thể chưa cân bằng chỉ cần ngẫu phối một thế hệ là đạt cân bằng (với gene trên nhiễm sắc thể thường, tần số allele ở hai giới như nhau).`,
    },
    {
      type: "key",
      title: "Điều kiện nghiệm đúng",
      text: r`(1) Quần thể có kích thước lớn. (2) Các cá thể giao phối ngẫu nhiên. (3) Các kiểu gene có sức sống và khả năng sinh sản như nhau (không có chọn lọc tự nhiên). (4) Không có đột biến, hoặc đột biến thuận bằng đột biến nghịch. (5) Quần thể cách li với quần thể khác (không có dòng gene).`,
    },
    {
      type: "text",
      text: r`Trong tự nhiên, hiếm khi cả năm điều kiện cùng được thoả mãn. Chỉ cần một điều kiện bị phá vỡ, tần số allele có thể thay đổi, và đó chính là lúc quần thể tiến hoá. Vì vậy định luật này là "mốc số 0" để nhận ra quần thể có đang biến đổi hay không.`,
    },

    { type: "heading", text: "Hai dạng bài hay gặp" },
    {
      type: "text",
      text: r`Dạng 1: kiểm tra cân bằng. Từ cấu trúc $d\,AA : h\,Aa : r\,aa$, tính $p = d + \dfrac{h}{2}$ và $q = 1 - p$. Quần thể cân bằng khi $d = p^2$, $h = 2pq$ và $r = q^2$. Cách thử nhanh: quần thể cân bằng khi $d \cdot r = \left(\dfrac{h}{2}\right)^2$.`,
    },
    {
      type: "example",
      q: r`Cho hai quần thể ngẫu phối: quần thể 1 có cấu trúc $0{,}49AA : 0{,}42Aa : 0{,}09aa$; quần thể 2 có cấu trúc $0{,}5AA : 0{,}2Aa : 0{,}3aa$. Quần thể nào đang cân bằng di truyền? Quần thể chưa cân bằng sẽ có cấu trúc thế nào sau một thế hệ ngẫu phối?`,
      steps: [
        r`Quần thể 1: $p = 0{,}49 + \dfrac{0{,}42}{2} = 0{,}7$; $q = 0{,}3$.`,
        r`So sánh: $p^2 = 0{,}49$; $2pq = 2 \cdot 0{,}7 \cdot 0{,}3 = 0{,}42$; $q^2 = 0{,}09$. Trùng với cấu trúc đã cho, nên quần thể 1 cân bằng.`,
        r`Quần thể 2: $p = 0{,}5 + \dfrac{0{,}2}{2} = 0{,}6$; $q = 0{,}4$.`,
        r`So sánh: $p^2 = 0{,}36$, khác $0{,}5$. Quần thể 2 chưa cân bằng.`,
        r`Sau một thế hệ ngẫu phối, quần thể 2 có: $AA = 0{,}6^2 = 0{,}36$; $Aa = 2 \cdot 0{,}6 \cdot 0{,}4 = 0{,}48$; $aa = 0{,}4^2 = 0{,}16$.`,
        r`Vậy quần thể 1 cân bằng; quần thể 2 sau một thế hệ ngẫu phối là $0{,}36AA : 0{,}48Aa : 0{,}16aa$ và từ đó giữ nguyên.`,
      ],
    },
    {
      type: "text",
      text: r`Dạng 2: đi từ kiểu hình lặn. Khi $A$ trội hoàn toàn, nhìn kiểu hình không phân biệt được $AA$ với $Aa$. Chỉ có kiểu hình lặn là chắc chắn có kiểu gene $aa$. Nếu quần thể cân bằng thì tỉ lệ kiểu hình lặn bằng $q^2$, nên lấy căn bậc hai là ra $q$.`,
    },
    {
      type: "key",
      title: "Từ kiểu hình lặn đến người mang gene",
      text: r`Quần thể cân bằng có tỉ lệ kiểu hình lặn là $q^2$ thì $q = \sqrt{q^2}$, $p = 1 - q$, tỉ lệ dị hợp (mang allele lặn mà không biểu hiện) là $2pq$. Trong số các cá thể có kiểu hình trội, tỉ lệ dị hợp là $\dfrac{2pq}{p^2 + 2pq}$.`,
    },
    {
      type: "example",
      q: r`Ở một loài thú, allele $A$ quy định lông đen trội hoàn toàn so với allele $a$ quy định lông nâu. Một quần thể đang cân bằng di truyền có $16\%$ cá thể lông nâu. Tính tần số allele $a$, tỉ lệ cá thể dị hợp trong quần thể, và tỉ lệ cá thể dị hợp trong số các cá thể lông đen.`,
      steps: [
        r`Lông nâu có kiểu gene $aa$ nên $q^2 = 0{,}16$.`,
        r`$q = \sqrt{0{,}16} = 0{,}4$, suy ra $p = 1 - 0{,}4 = 0{,}6$.`,
        r`Tỉ lệ dị hợp trong quần thể: $2pq = 2 \cdot 0{,}6 \cdot 0{,}4 = 0{,}48$.`,
        r`Cá thể lông đen gồm $AA$ và $Aa$: $1 - 0{,}16 = 0{,}84$.`,
        r`Trong số cá thể lông đen, tỉ lệ dị hợp là $\dfrac{0{,}48}{0{,}84} = \dfrac{4}{7}$.`,
        r`Vậy $q = 0{,}4$; cá thể dị hợp chiếm $48\%$ quần thể và chiếm $\dfrac{4}{7}$ số cá thể lông đen.`,
      ],
    },
    {
      type: "text",
      text: r`Chú ý: với bệnh hiếm, người mang gene nhiều hơn người bệnh rất nhiều. Nếu cứ $10\,000$ người có $1$ người mắc một bệnh do allele lặn ($q^2 = 0{,}0001$) thì $q = 0{,}01$ và $2pq = 0{,}0198$: gần $2\%$ dân số mang allele bệnh mà vẫn khoẻ mạnh.`,
    },

    { type: "heading", text: "Gene có nhiều allele: nhóm máu ABO" },
    {
      type: "text",
      text: r`Gene quy định nhóm máu ABO có ba allele $I^A$, $I^B$, $I^O$ với tần số lần lượt là $p$, $q$, $r$ ($p + q + r = 1$). $I^A$ và $I^B$ đồng trội với nhau và đều trội so với $I^O$. Khi quần thể cân bằng, tỉ lệ các kiểu gene là kết quả khai triển $(p + q + r)^2 = 1$.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm máu", "Kiểu gene", "Tỉ lệ khi cân bằng"],
        rows: [
          ["A", "$I^AI^A$, $I^AI^O$", "$p^2 + 2pr$"],
          ["B", "$I^BI^B$, $I^BI^O$", "$q^2 + 2qr$"],
          ["AB", "$I^AI^B$", "$2pq$"],
          ["O", "$I^OI^O$", "$r^2$"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ví dụ với $p = 0{,}3$, $q = 0{,}1$, $r = 0{,}6$: nhóm O chiếm $0{,}6^2 = 0{,}36$; nhóm A chiếm $0{,}09 + 0{,}36 = 0{,}45$; nhóm B chiếm $0{,}01 + 0{,}12 = 0{,}13$; nhóm AB chiếm $0{,}06$. Tổng bằng $1$.`,
    },

    { type: "heading", text: "Ý nghĩa và cách đề thi hỏi" },
    {
      type: "list",
      items: [
        r`Giải thích vì sao nhiều quần thể trong tự nhiên giữ được thành phần kiểu gene ổn định trong thời gian dài.`,
        r`Từ tỉ lệ kiểu hình lặn, tính được tần số allele và tỉ lệ các kiểu gene. Trong y học, đó là cách ước tính tỉ lệ người mang allele gây bệnh trong dân số.`,
        r`Đề thi thường hỏi: chọn quần thể đang cân bằng; tính tần số allele từ kiểu hình lặn; tính tỉ lệ dị hợp; xác suất khi chọn ngẫu nhiên cá thể kiểu hình trội; câu đúng sai gồm bốn nhận định về một quần thể.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Chỉ được lấy căn bậc hai của tỉ lệ kiểu hình lặn khi đề cho biết quần thể đang cân bằng di truyền.`,
        r`Tỉ lệ dị hợp là $2pq$, đừng quên số $2$.`,
        r`"Tỉ lệ dị hợp trong quần thể" ($2pq$) khác "tỉ lệ dị hợp trong số cá thể kiểu hình trội" (phải chia cho $p^2 + 2pq$).`,
        r`Cân bằng di truyền không có nghĩa là $p = q$, cũng không có nghĩa là ba kiểu gene bằng nhau. Nó có nghĩa là thành phần kiểu gene không đổi qua các thế hệ.`,
        r`Allele trội không tự tăng dần và allele lặn không tự mất dần. Nếu không có nhân tố nào tác động, tần số allele giữ nguyên.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Điều kiện nào sau đây là một trong các điều kiện nghiệm đúng của định luật Hardy-Weinberg?`,
      options: [
        r`Chọn lọc tự nhiên tác động mạnh lên quần thể.`,
        r`Quần thể thường xuyên trao đổi cá thể với quần thể khác.`,
        r`Các cá thể tự thụ phấn bắt buộc.`,
        r`Quần thể có kích thước lớn và các cá thể giao phối ngẫu nhiên.`,
      ],
      answer: 3,
      explain: r`Định luật chỉ đúng khi quần thể lớn, ngẫu phối, không có chọn lọc tự nhiên, không có đột biến (hoặc đột biến thuận bằng nghịch) và không có dòng gene. Ba phương án còn lại đều phá vỡ các điều kiện này.`,
    },
    {
      kind: "choice",
      q: r`Quần thể nào sau đây đang ở trạng thái cân bằng di truyền?`,
      options: [r`$0{,}5AA : 0{,}5aa$.`, r`$0{,}25AA : 0{,}5Aa : 0{,}25aa$.`, r`$0{,}25AA : 0{,}25Aa : 0{,}5aa$.`, r`$0{,}4AA : 0{,}4Aa : 0{,}2aa$.`],
      answer: 1,
      steps: [
        r`Dùng cách thử nhanh: quần thể cân bằng khi tích tần số $AA$ và $aa$ bằng bình phương của một nửa tần số $Aa$.`,
        r`$0{,}25AA : 0{,}5Aa : 0{,}25aa$: $0{,}25 \cdot 0{,}25 = 0{,}0625$ và $\left(\dfrac{0{,}5}{2}\right)^2 = 0{,}0625$. Bằng nhau, nên cân bằng.`,
        r`$0{,}5AA : 0{,}5aa$: $0{,}5 \cdot 0{,}5 = 0{,}25$, khác $0$. Không cân bằng.`,
        r`$0{,}25AA : 0{,}25Aa : 0{,}5aa$: $0{,}125$ khác $0{,}125^2$. $0{,}4AA : 0{,}4Aa : 0{,}2aa$: $0{,}08$ khác $0{,}2^2 = 0{,}04$. Đều không cân bằng.`,
        r`Vậy chỉ quần thể $0{,}25AA : 0{,}5Aa : 0{,}25aa$ cân bằng ($p = q = 0{,}5$).`,
      ],
    },
    {
      kind: "tf",
      q: r`Ở một loài côn trùng ngẫu phối, allele $A$ quy định cánh dài trội hoàn toàn so với allele $a$ quy định cánh ngắn, gene nằm trên nhiễm sắc thể thường. Một quần thể đang cân bằng di truyền có $36\%$ cá thể cánh ngắn.`,
      statements: [
        { text: r`Tần số allele $a$ của quần thể là $0{,}6$.`, answer: true, explain: r`Cánh ngắn có kiểu gene $aa$ nên $q^2 = 0{,}36$, suy ra $q = 0{,}6$.` },
        {
          text: r`Cá thể có kiểu gene dị hợp chiếm $24\%$ quần thể.`,
          answer: false,
          explain: r`$p = 0{,}4$, $q = 0{,}6$ nên tỉ lệ dị hợp là $2pq = 2 \cdot 0{,}4 \cdot 0{,}6 = 0{,}48$, tức $48\%$. Con số $24\%$ là do quên nhân $2$.`,
        },
        {
          text: r`Nếu quần thể tiếp tục ngẫu phối và không chịu tác động của nhân tố tiến hoá nào, tỉ lệ cá thể cánh ngắn ở thế hệ sau sẽ giảm.`,
          answer: false,
          explain: r`Quần thể đã cân bằng nên thành phần kiểu gene không đổi qua các thế hệ. Tỉ lệ cánh ngắn vẫn là $36\%$. Kiểu hình lặn không tự mất dần.`,
        },
        {
          text: r`Trong số các cá thể cánh dài, cá thể thuần chủng chiếm $\dfrac{1}{4}$.`,
          answer: true,
          steps: [
            r`$AA = p^2 = 0{,}4^2 = 0{,}16$.`,
            r`Cá thể cánh dài: $1 - 0{,}36 = 0{,}64$.`,
            r`Tỉ lệ thuần chủng trong số cánh dài: $\dfrac{0{,}16}{0{,}64} = \dfrac{1}{4}$. Nhận định đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể động vật ngẫu phối đang cân bằng di truyền về một gene có hai allele $A$, $a$ trên nhiễm sắc thể thường. Cá thể có kiểu gene $aa$ chiếm $1\%$. Cá thể có kiểu gene $Aa$ chiếm bao nhiêu phần trăm quần thể?`,
      answer: "18",
      steps: [
        r`$q^2 = 0{,}01$ nên $q = 0{,}1$.`,
        r`$p = 1 - 0{,}1 = 0{,}9$.`,
        r`$2pq = 2 \cdot 0{,}9 \cdot 0{,}1 = 0{,}18$.`,
        r`Vậy cá thể $Aa$ chiếm $18\%$ quần thể.`,
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể người đang cân bằng di truyền về gene quy định nhóm máu ABO, với tần số các allele là $I^A = 0{,}5$; $I^B = 0{,}2$; $I^O = 0{,}3$. Người có nhóm máu A chiếm tỉ lệ bao nhiêu trong quần thể? (Viết dưới dạng số thập phân.)`,
      answer: "0,55",
      steps: [
        r`Nhóm máu A gồm hai kiểu gene: $I^AI^A$ và $I^AI^O$.`,
        r`$I^AI^A = 0{,}5^2 = 0{,}25$.`,
        r`$I^AI^O = 2 \cdot 0{,}5 \cdot 0{,}3 = 0{,}3$.`,
        r`Nhóm máu A: $0{,}25 + 0{,}3 = 0{,}55$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài thực vật giao phấn ngẫu nhiên, allele $A$ quy định hoa đỏ trội hoàn toàn so với allele $a$ quy định hoa trắng. Một quần thể đang cân bằng di truyền có $4\%$ cây hoa trắng. Chọn ngẫu nhiên hai cây hoa đỏ của quần thể cho giao phấn với nhau. Xác suất để một cây con sinh ra có hoa trắng là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)`,
      answer: "2,8",
      steps: [
        r`$q^2 = 0{,}04$ nên $q = 0{,}2$ và $p = 0{,}8$.`,
        r`Quần thể: $AA = 0{,}64$; $Aa = 2 \cdot 0{,}8 \cdot 0{,}2 = 0{,}32$; $aa = 0{,}04$.`,
        r`Trong số cây hoa đỏ ($0{,}96$), cây $Aa$ chiếm $\dfrac{0{,}32}{0{,}96} = \dfrac{1}{3}$.`,
        r`Cây con hoa trắng ($aa$) chỉ xuất hiện khi cả hai cây được chọn đều là $Aa$: xác suất $\dfrac{1}{3} \cdot \dfrac{1}{3} = \dfrac{1}{9}$.`,
        r`Khi đó $Aa \times Aa$ cho $\dfrac{1}{4}$ cây con $aa$.`,
        r`Xác suất cần tìm: $\dfrac{1}{9} \cdot \dfrac{1}{4} = \dfrac{1}{36} \approx 2{,}8\%$.`,
      ],
    },
  ],
};
