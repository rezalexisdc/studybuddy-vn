// Sinh học 12, chương 5 (Tiến hoá): Thuyết tiến hoá tổng hợp hiện đại: tiến hoá nhỏ và các nhân tố tiến hoá.
const r = String.raw;

const driftGraph = `<svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="50" y1="180" x2="340" y2="180" stroke-width="1.5"/>
<line x1="50" y1="180" x2="50" y2="20" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="50" y1="105" x2="335" y2="105"/><line x1="50" y1="30" x2="335" y2="30"/></g>
<g stroke="none" text-anchor="end"><text x="44" y="184">0</text><text x="44" y="109">0,5</text><text x="44" y="34">1</text></g>
<g stroke="none" text-anchor="middle"><text x="50" y="196">0</text><text x="120" y="196">5</text><text x="190" y="196">10</text><text x="260" y="196">15</text><text x="330" y="196">20</text><text x="195" y="216">Thế hệ</text></g>
<text x="14" y="105" stroke="none" text-anchor="middle" transform="rotate(-90 14 105)">Tần số allele A</text>
<polyline fill="none" stroke-width="2" points="50,105 64,97.5 78,112.5 92,90 106,75 120,82.5 134,60 148,67.5 162,52.5 176,60 190,45 204,37.5 218,45 232,37.5 246,30 260,30 274,30 288,30 302,30 316,30 330,30"/>
<polyline fill="none" stroke-width="2" stroke-dasharray="6 4" points="50,105 64,103.5 78,106.5 92,105 106,102 120,103.5 134,105 148,106.5 162,105 176,103.5 190,102 204,105 218,106.5 232,105 246,103.5 260,105 274,106.5 288,105 302,103.5 316,105 330,105"/>
<g stroke-width="2"><line x1="70" y1="140" x2="100" y2="140"/><line x1="70" y1="158" x2="100" y2="158" stroke-dasharray="6 4"/></g>
<g stroke="none"><text x="106" y="144">Quần thể nhỏ (20 cá thể)</text><text x="106" y="162">Quần thể lớn (5 000 cá thể)</text></g>
</svg>`;

export default {
  title: "Thuyết tiến hoá tổng hợp hiện đại: tiến hoá nhỏ và các nhân tố tiến hoá",
  goals: [
    r`Phát biểu được khái niệm tiến hoá nhỏ và giải thích được vì sao quần thể là đơn vị tiến hoá.`,
    r`Nêu được tác động của năm nhân tố tiến hoá lên tần số allele, tần số kiểu gene và độ đa dạng di truyền.`,
    r`Từ bảng số liệu cấu trúc di truyền qua các thế hệ, nhận ra nhân tố tiến hoá đang tác động.`,
  ],
  blocks: [
    { type: "heading", text: "Tiến hoá nhỏ là gì?" },
    {
      type: "text",
      text: r`Thuyết tiến hoá tổng hợp hiện đại kết hợp chọn lọc tự nhiên của Darwin với di truyền học quần thể. Thay vì nhìn từng cá thể, thuyết này nhìn vào vốn gene của cả quần thể và hỏi: tần số các allele và các kiểu gene thay đổi thế nào qua các thế hệ?`,
    },
    {
      type: "key",
      title: "Tiến hoá nhỏ",
      text: r`Tiến hoá nhỏ là quá trình làm biến đổi tần số allele và tần số kiểu gene của quần thể từ thế hệ này sang thế hệ khác. Nó diễn ra trong phạm vi quần thể, trong thời gian tương đối ngắn. Khi các biến đổi tích luỹ đủ để xuất hiện cách li sinh sản với quần thể gốc thì loài mới hình thành.`,
    },
    {
      type: "text",
      text: r`Vì sao đơn vị tiến hoá là quần thể chứ không phải cá thể? Kiểu gene của một cá thể không đổi suốt đời, và cá thể rồi sẽ chết. Còn quần thể tồn tại qua nhiều thế hệ, có vốn gene riêng, các cá thể giao phối với nhau nên allele được truyền và tổ hợp lại. Chỉ ở quần thể, tần số allele mới có thể thay đổi theo thời gian.`,
    },
    {
      type: "text",
      text: r`Một quần thể ngẫu phối, kích thước lớn, không có đột biến, không có dòng gene và không có chọn lọc thì giữ nguyên tần số allele và tần số kiểu gene (cân bằng Hardy-Weinberg), tức là không tiến hoá. Nhân tố nào phá vỡ một trong các điều kiện đó, làm thay đổi tần số allele hoặc tần số kiểu gene, được gọi là nhân tố tiến hoá.`,
    },
    { type: "heading", text: "Năm nhân tố tiến hoá" },
    {
      type: "list",
      items: [
        r`Đột biến: tạo ra allele mới, là nguồn nguyên liệu sơ cấp của tiến hoá. Tần số đột biến của mỗi gene rất thấp nên đột biến làm thay đổi tần số allele rất chậm, và không theo một hướng xác định.`,
        r`Dòng gene: sự trao đổi cá thể hoặc giao tử (hạt phấn, bào tử...) giữa các quần thể. Dòng gene có thể mang allele mới vào quần thể nhận, làm thay đổi tần số allele và làm các quần thể giống nhau hơn.`,
        r`Chọn lọc tự nhiên: các kiểu hình khác nhau sống sót và sinh sản không như nhau. Chọn lọc tác động trực tiếp lên kiểu hình, qua đó gián tiếp làm thay đổi tần số kiểu gene và tần số allele theo một hướng xác định.`,
        r`Phiêu bạt di truyền: tần số allele thay đổi do các sự kiện ngẫu nhiên (thiên tai, một nhóm nhỏ tách đi lập quần thể mới, may rủi trong sinh sản). Quần thể càng nhỏ, tác động càng mạnh.`,
        r`Giao phối không ngẫu nhiên (tự thụ phấn, giao phối cận huyết, giao phối có lựa chọn): không làm đổi tần số allele, nhưng làm đổi tần số kiểu gene. Với tự thụ phấn và giao phối cận huyết, tỉ lệ đồng hợp tăng, tỉ lệ dị hợp giảm.`,
      ],
    },
    {
      type: "key",
      title: "Chọn lọc tự nhiên là nhân tố tiến hoá có hướng",
      text: r`Trong năm nhân tố, chỉ chọn lọc tự nhiên làm tăng dần tần số các allele quy định kiểu hình thích nghi, nên chỉ nó định hướng quá trình tiến hoá và tạo ra quần thể thích nghi. Đột biến, dòng gene và phiêu bạt di truyền đều vô hướng: chúng có thể làm tăng hoặc giảm tần số của bất kì allele nào, kể cả allele có lợi.`,
    },
    {
      type: "text",
      text: r`Chọn lọc chống lại allele trội diễn ra nhanh, vì allele trội biểu hiện ra kiểu hình ngay cả ở thể dị hợp. Chọn lọc chống lại allele lặn diễn ra chậm và khó loại hết allele lặn khỏi quần thể lưỡng bội, vì allele lặn "ẩn" trong thể dị hợp, nơi chọn lọc không nhìn thấy nó.`,
    },
    { type: "heading", text: "Phiêu bạt di truyền: vai trò của may rủi" },
    {
      type: "text",
      text: r`Hãy nghĩ đến việc tung đồng xu. Tung 10 lần, được 7 mặt ngửa là chuyện thường. Tung $10\,000$ lần thì tỉ lệ luôn rất gần $50\%$. Quần thể cũng vậy: thế hệ con chỉ là một "mẫu" giao tử lấy từ thế hệ bố mẹ. Mẫu càng nhỏ thì càng dễ lệch.`,
    },
    {
      type: "figure",
      svg: driftGraph,
      caption: r`Hình minh hoạ: hai quần thể cùng bắt đầu với tần số allele A bằng 0,5 và không chịu chọn lọc. Ở quần thể nhỏ, tần số dao động mạnh rồi allele A được cố định (tần số bằng 1, allele a biến mất). Ở quần thể lớn, tần số gần như không đổi.`,
    },
    {
      type: "list",
      items: [
        r`Hiệu ứng thắt cổ chai: thiên tai, dịch bệnh làm quần thể giảm mạnh số lượng. Nhóm sống sót là ngẫu nhiên, nên vốn gene của nó có thể khác hẳn quần thể ban đầu.`,
        r`Hiệu ứng sáng lập: một nhóm nhỏ cá thể di cư đến nơi mới và lập quần thể mới. Nhóm này chỉ mang một phần nhỏ vốn gene của quần thể gốc.`,
        r`Hệ quả chung: một allele có thể biến mất dù có lợi, một allele có hại có thể trở nên phổ biến. Độ đa dạng di truyền giảm.`,
      ],
    },
    { type: "heading", text: "Bảng so sánh các nhân tố tiến hoá" },
    {
      type: "table",
      table: {
        head: ["Nhân tố", "Tần số allele", "Tần số kiểu gene", "Có hướng?", "Độ đa dạng di truyền"],
        rows: [
          ["Đột biến", "Thay đổi rất chậm", "Thay đổi rất chậm", "Không", "Tăng (tạo allele mới)"],
          ["Dòng gene", "Thay đổi", "Thay đổi", "Không", "Có thể tăng ở quần thể nhận (thêm allele mới)"],
          ["Chọn lọc tự nhiên", "Thay đổi theo một hướng", "Thay đổi theo một hướng", "Có", "Thường giảm (loại bỏ kiểu gene kém thích nghi)"],
          ["Phiêu bạt di truyền", "Thay đổi ngẫu nhiên, mạnh ở quần thể nhỏ", "Thay đổi ngẫu nhiên", "Không", "Giảm"],
          ["Giao phối không ngẫu nhiên", "Không đổi", "Thay đổi (tự thụ, cận huyết: tăng đồng hợp, giảm dị hợp)", "Không", "Giảm"],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo nhận diện nhân tố từ số liệu",
      text: r`Bước 1: tính tần số allele ở từng thế hệ. Nếu tần số allele không đổi mà dị hợp giảm dần, đồng hợp tăng dần: giao phối không ngẫu nhiên. Nếu tần số allele đổi đều đặn theo một hướng qua nhiều thế hệ: chọn lọc tự nhiên. Nếu tần số allele đổi đột ngột, không theo hướng nào, nhất là khi quần thể nhỏ hoặc vừa giảm mạnh số lượng: phiêu bạt di truyền. Nếu xuất hiện allele mới sau khi có cá thể nhập cư: dòng gene.`,
    },
    {
      type: "example",
      q: r`Một quần thể thực vật có cấu trúc di truyền qua ba thế hệ liên tiếp như bảng. Nhân tố tiến hoá nào đang tác động lên quần thể?`,
      table: {
        head: ["Thế hệ", "$AA$", "$Aa$", "$aa$"],
        rows: [
          ["1", "$0{,}36$", "$0{,}48$", "$0{,}16$"],
          ["2", "$0{,}48$", "$0{,}24$", "$0{,}28$"],
          ["3", "$0{,}54$", "$0{,}12$", "$0{,}34$"],
        ],
      },
      steps: [
        r`Tính tần số allele $A$ theo công thức $p = AA + \dfrac{Aa}{2}$.`,
        r`Thế hệ 1: $p = 0{,}36 + 0{,}24 = 0{,}6$. Thế hệ 2: $p = 0{,}48 + 0{,}12 = 0{,}6$. Thế hệ 3: $p = 0{,}54 + 0{,}06 = 0{,}6$.`,
        r`Tần số allele không đổi qua ba thế hệ ($A = 0{,}6$; $a = 0{,}4$).`,
        r`Tần số kiểu gene thì đổi: dị hợp $Aa$ giảm một nửa sau mỗi thế hệ ($0{,}48 \to 0{,}24 \to 0{,}12$), hai kiểu đồng hợp đều tăng.`,
        r`Tần số allele giữ nguyên, dị hợp giảm, đồng hợp tăng là dấu hiệu của giao phối không ngẫu nhiên. Dị hợp giảm đúng một nửa mỗi thế hệ cho thấy quần thể đang tự thụ phấn.`,
        r`Kết luận: nhân tố đang tác động là giao phối không ngẫu nhiên (tự thụ phấn).`,
      ],
    },
    {
      type: "example",
      q: r`Một quần thể côn trùng có kích thước rất lớn, ngẫu phối, không có cá thể nhập cư hay xuất cư. Cấu trúc di truyền ở thời điểm mới sinh của năm thế hệ liên tiếp như bảng. Nhân tố tiến hoá nào có khả năng cao nhất đang tác động?`,
      table: {
        head: ["Thế hệ", "$AA$", "$Aa$", "$aa$"],
        rows: [
          ["1", "$0{,}25$", "$0{,}50$", "$0{,}25$"],
          ["2", "$0{,}30$", "$0{,}50$", "$0{,}20$"],
          ["3", "$0{,}36$", "$0{,}48$", "$0{,}16$"],
          ["4", "$0{,}42$", "$0{,}46$", "$0{,}12$"],
          ["5", "$0{,}49$", "$0{,}42$", "$0{,}09$"],
        ],
      },
      steps: [
        r`Tính tần số allele $A$ ở từng thế hệ: $0{,}25 + 0{,}25 = 0{,}5$; $0{,}30 + 0{,}25 = 0{,}55$; $0{,}36 + 0{,}24 = 0{,}6$; $0{,}42 + 0{,}23 = 0{,}65$; $0{,}49 + 0{,}21 = 0{,}7$.`,
        r`Tần số allele có thay đổi, nên loại giao phối không ngẫu nhiên.`,
        r`Tần số $A$ tăng đều $0{,}05$ mỗi thế hệ, luôn theo một hướng. Đột biến không thể làm tần số allele đổi nhanh như vậy.`,
        r`Quần thể rất lớn nên phiêu bạt di truyền không đáng kể, và phiêu bạt di truyền cũng không đổi đều theo một hướng. Không có nhập cư, xuất cư nên loại dòng gene.`,
        r`Kết luận: khả năng cao nhất là chọn lọc tự nhiên đang đào thải kiểu hình do allele $a$ quy định, làm tần số $a$ giảm dần và tần số $A$ tăng dần.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Giao phối ngẫu nhiên không phải nhân tố tiến hoá. Giao phối không ngẫu nhiên mới là nhân tố tiến hoá, và nó không làm đổi tần số allele.`,
        r`Chọn lọc tự nhiên tác động trực tiếp lên kiểu hình, không trực tiếp lên kiểu gene hay allele.`,
        r`Chọn lọc tự nhiên không tạo ra allele mới hay kiểu gene mới. Nó chỉ sàng lọc những gì đột biến và giao phối đã tạo ra.`,
        r`Phiêu bạt di truyền xảy ra ở mọi quần thể, nhưng chỉ đáng kể khi quần thể nhỏ. Nó không "ưu tiên" allele có lợi.`,
        r`Đột biến và dòng gene là hai nhân tố có thể đưa allele mới vào quần thể. Ba nhân tố còn lại thường làm nghèo vốn gene.`,
        r`Đề thi tốt nghiệp hay cho bảng cấu trúc di truyền qua các thế hệ (câu đúng sai) hoặc một dãy phát biểu về các nhân tố. Luôn tính tần số allele trước rồi mới kết luận.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhân tố tiến hoá nào sau đây làm thay đổi tần số kiểu gene nhưng không làm thay đổi tần số allele của quần thể?`,
      options: [r`Giao phối không ngẫu nhiên.`, r`Chọn lọc tự nhiên.`, r`Dòng gene.`, r`Phiêu bạt di truyền.`],
      answer: 0,
      explain: r`Giao phối không ngẫu nhiên chỉ sắp xếp lại các allele vào các kiểu gene (tăng đồng hợp, giảm dị hợp), không thêm bớt allele nào nên tần số allele giữ nguyên. Ba nhân tố còn lại đều làm đổi tần số allele.`,
    },
    {
      kind: "choice",
      q: r`Theo thuyết tiến hoá tổng hợp hiện đại, nhân tố nào sau đây quy định chiều hướng tiến hoá của quần thể?`,
      options: [r`Đột biến.`, r`Phiêu bạt di truyền.`, r`Chọn lọc tự nhiên.`, r`Dòng gene.`],
      answer: 2,
      explain: r`Chỉ chọn lọc tự nhiên làm tần số allele thay đổi theo một hướng xác định: tăng allele quy định kiểu hình thích nghi, giảm allele quy định kiểu hình kém thích nghi. Đột biến, dòng gene và phiêu bạt di truyền đều vô hướng.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về các nhân tố tiến hoá.`,
      statements: [
        {
          text: r`Chọn lọc tự nhiên tác động trực tiếp lên kiểu hình của cá thể.`,
          answer: true,
          explain: r`Môi trường "nhìn thấy" kiểu hình. Cá thể sống sót hay chết là do kiểu hình, từ đó kiểu gene và allele tương ứng mới được giữ lại hay bị loại.`,
        },
        {
          text: r`Phiêu bạt di truyền luôn loại bỏ allele có hại và giữ lại allele có lợi.`,
          answer: false,
          explain: r`Phiêu bạt di truyền là thay đổi ngẫu nhiên. Nó có thể loại cả allele có lợi và làm allele có hại trở nên phổ biến.`,
        },
        {
          text: r`Đột biến và dòng gene đều có thể làm xuất hiện allele mới trong quần thể.`,
          answer: true,
          explain: r`Đột biến tạo ra allele mới ngay trong quần thể. Dòng gene mang allele từ quần thể khác đến.`,
        },
        {
          text: r`Một quần thể có tần số allele không đổi qua các thế hệ thì chắc chắn không chịu tác động của nhân tố tiến hoá nào.`,
          answer: false,
          explain: r`Giao phối không ngẫu nhiên là nhân tố tiến hoá nhưng không làm đổi tần số allele, chỉ làm đổi tần số kiểu gene.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một quần thể thú trên đảo có khoảng $5\,000$ cá thể, tần số allele $A$ là $0{,}6$. Một trận cháy rừng lớn làm chết gần hết quần thể, bất kể kiểu gene. Chỉ còn 40 cá thể sống sót, gồm 10 cá thể $AA$, 12 cá thể $Aa$ và 18 cá thể $aa$.`,
      statements: [
        {
          text: r`Tần số allele $A$ trong nhóm 40 cá thể sống sót là $0{,}4$.`,
          answer: true,
          steps: [
            r`40 cá thể lưỡng bội có tổng cộng $40 \cdot 2 = 80$ allele.`,
            r`Số allele $A$: $10 \cdot 2 + 12 = 32$.`,
            r`Tần số $A = \dfrac{32}{80} = 0{,}4$.`,
          ],
        },
        {
          text: r`Sự thay đổi tần số allele trong tình huống này là do chọn lọc tự nhiên chống lại allele $A$.`,
          answer: false,
          explain: r`Đám cháy làm chết cá thể bất kể kiểu gene, tức là cá thể nào sống sót là do may rủi. Đây là phiêu bạt di truyền (hiệu ứng thắt cổ chai), không phải chọn lọc.`,
        },
        {
          text: r`Hiện tượng này được gọi là hiệu ứng thắt cổ chai.`,
          answer: true,
          explain: r`Quần thể giảm mạnh kích thước do thiên tai, nhóm sống sót có vốn gene khác quần thể ban đầu: đó là hiệu ứng thắt cổ chai.`,
        },
        {
          text: r`Quần thể phục hồi từ 40 cá thể này thường có độ đa dạng di truyền cao hơn quần thể ban đầu.`,
          answer: false,
          explain: r`40 cá thể chỉ mang một phần vốn gene của $5\,000$ cá thể ban đầu, nhiều allele hiếm có thể đã mất. Độ đa dạng di truyền thường thấp hơn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể có 800 cá thể, tần số allele $A$ là $0{,}3$. Có 200 cá thể từ một quần thể khác nhập cư vào, nhóm nhập cư có tần số allele $A$ là $0{,}8$. Tính tần số allele $A$ của quần thể ngay sau khi nhập cư (viết dưới dạng số thập phân).`,
      answer: "0,4",
      steps: [
        r`Mỗi cá thể lưỡng bội mang 2 allele của gene này. Quần thể gốc có $800 \cdot 2 = 1\,600$ allele, trong đó số allele $A$ là $1\,600 \cdot 0{,}3 = 480$.`,
        r`Nhóm nhập cư có $200 \cdot 2 = 400$ allele, trong đó số allele $A$ là $400 \cdot 0{,}8 = 320$.`,
        r`Sau nhập cư: tổng số allele là $1\,600 + 400 = 2\,000$, số allele $A$ là $480 + 320 = 800$.`,
        r`Tần số $A = \dfrac{800}{2\,000} = 0{,}4$. Dòng gene đã làm tần số $A$ tăng từ $0{,}3$ lên $0{,}4$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể ngẫu phối có cấu trúc di truyền ở thời điểm mới sinh là $0{,}25AA : 0{,}5Aa : 0{,}25aa$. Do chọn lọc tự nhiên, toàn bộ cá thể $aa$ chết trước tuổi sinh sản, còn các cá thể $AA$ và $Aa$ sống sót như nhau. Tính tần số allele $a$ trong nhóm cá thể bước vào tuổi sinh sản (làm tròn đến hai chữ số thập phân).`,
      answer: "0,33",
      steps: [
        r`Sau chọn lọc chỉ còn $AA$ và $Aa$ với tỉ lệ $0{,}25 : 0{,}5$, tức là $1 : 2$.`,
        r`Chia lại cho tổng: $AA = \dfrac{1}{3}$, $Aa = \dfrac{2}{3}$.`,
        r`Tần số allele $a = \dfrac{1}{2} \cdot \dfrac{2}{3} = \dfrac{1}{3} \approx 0{,}33$.`,
        r`Đáp số: 0,33. Allele $a$ giảm từ $0{,}5$ xuống còn khoảng $0{,}33$ nhưng chưa mất, vì nó vẫn "ẩn" trong các cá thể $Aa$.`,
      ],
    },
  ],
};
