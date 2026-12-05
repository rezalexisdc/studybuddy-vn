// Sinh học 12, chương 4 (Di truyền quần thể và di truyền học người): Cấu trúc di truyền của quần thể tự thụ phấn và giao phối gần.
const r = String.raw;

export default {
  title: "Cấu trúc di truyền của quần thể tự thụ phấn và giao phối gần",
  goals: [
    r`Nêu được quần thể, vốn gene, tần số allele và tần số kiểu gene là gì.`,
    r`Tính được tần số allele và tần số kiểu gene của một quần thể.`,
    r`Tính được cấu trúc di truyền của quần thể tự thụ phấn sau $n$ thế hệ.`,
    r`Giải thích được vì sao tự thụ phấn và giao phối gần kéo dài dễ gây thoái hoá giống.`,
  ],
  blocks: [
    { type: "heading", text: "Quần thể và vốn gene" },
    {
      type: "text",
      text: r`Quần thể là một nhóm cá thể cùng loài, cùng sống trong một khoảng không gian, vào một thời điểm nhất định và có thể sinh sản với nhau để tạo ra thế hệ mới. Một ruộng lúa cùng giống hay đàn cá rô phi trong một ao là những quần thể.`,
    },
    {
      type: "text",
      text: r`Di truyền học quần thể không theo dõi từng cá thể. Nó nhìn cả quần thể như một "kho" allele chung, gọi là vốn gene. Để mô tả kho này, ta dùng hai con số: tần số allele và tần số kiểu gene.`,
    },
    {
      type: "key",
      title: "Ba khái niệm cần nhớ",
      text: r`Vốn gene: toàn bộ các allele của mọi gene có trong quần thể ở một thời điểm. Tần số allele: số bản sao của allele đó chia cho tổng số allele của gene đó trong quần thể. Tần số kiểu gene: số cá thể mang kiểu gene đó chia cho tổng số cá thể.`,
    },
    {
      type: "text",
      text: r`Xét một gene có hai allele $A$ và $a$. Gọi tần số ba kiểu gene $AA$, $Aa$, $aa$ lần lượt là $d$, $h$, $r$ (với $d + h + r = 1$). Mỗi cá thể $AA$ góp hai allele $A$, mỗi cá thể $Aa$ chỉ góp một allele $A$. Vì thế:`,
    },
    {
      type: "key",
      title: "Tính tần số allele từ tần số kiểu gene",
      text: r`Tần số allele $A$: $p = d + \dfrac{h}{2}$. Tần số allele $a$: $q = r + \dfrac{h}{2}$. Luôn có $p + q = 1$.`,
    },
    {
      type: "example",
      q: r`Một quần thể thực vật có $400$ cây, gồm $120$ cây $AA$, $240$ cây $Aa$ và $40$ cây $aa$. Tính tần số các kiểu gene và tần số các allele $A$, $a$.`,
      steps: [
        r`Tần số kiểu gene $AA$: $\dfrac{120}{400} = 0{,}3$. Tần số $Aa$: $\dfrac{240}{400} = 0{,}6$. Tần số $aa$: $\dfrac{40}{400} = 0{,}1$.`,
        r`Kiểm tra: $0{,}3 + 0{,}6 + 0{,}1 = 1$.`,
        r`Tần số allele $A$: $p = 0{,}3 + \dfrac{0{,}6}{2} = 0{,}6$.`,
        r`Tần số allele $a$: $q = 1 - 0{,}6 = 0{,}4$.`,
        r`Cách đếm trực tiếp cho cùng kết quả: $400$ cây có $800$ allele, trong đó số allele $A$ là $2 \cdot 120 + 240 = 480$, nên $p = \dfrac{480}{800} = 0{,}6$.`,
        r`Vậy cấu trúc di truyền là $0{,}3AA : 0{,}6Aa : 0{,}1aa$, với $p = 0{,}6$ và $q = 0{,}4$.`,
      ],
    },

    { type: "heading", text: "Quần thể tự thụ phấn thay đổi thế nào?" },
    {
      type: "text",
      text: r`Tự thụ phấn nghĩa là hạt phấn của một cây thụ phấn cho chính cây đó, tức là mỗi cây "lai" với chính mình. Cây $AA$ tự thụ phấn chỉ cho con $AA$. Cây $aa$ chỉ cho con $aa$. Riêng cây $Aa$ tự thụ phấn ($Aa \times Aa$) cho $\dfrac{1}{4}AA : \dfrac{1}{2}Aa : \dfrac{1}{4}aa$.`,
    },
    {
      type: "text",
      text: r`Như vậy sau mỗi thế hệ, chỉ còn một nửa số con của cây dị hợp vẫn là dị hợp. Nửa còn lại chia đều cho hai kiểu gene đồng hợp. Bảng dưới đây theo dõi một quần thể ban đầu gồm toàn cây $Aa$.`,
    },
    {
      type: "table",
      table: {
        head: ["Thế hệ", "$AA$", "$Aa$", "$aa$"],
        rows: [
          ["P", "$0$", "$1$", "$0$"],
          ["$F_1$", "$0{,}25$", "$0{,}5$", "$0{,}25$"],
          ["$F_2$", "$0{,}375$", "$0{,}25$", "$0{,}375$"],
          ["$F_3$", "$0{,}4375$", "$0{,}125$", "$0{,}4375$"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở mọi thế hệ trong bảng, tần số allele $A$ vẫn bằng $0{,}5$. Tự thụ phấn chỉ "xếp lại" các allele vào các kiểu gene, không làm mất và không thêm allele nào.`,
    },
    {
      type: "key",
      title: "Công thức sau n thế hệ tự thụ phấn",
      text: r`Quần thể ban đầu $d\,AA : h\,Aa : r\,aa$. Sau $n$ thế hệ tự thụ phấn: $Aa = \dfrac{h}{2^n}$; $AA = d + \dfrac{1}{2}\left(h - \dfrac{h}{2^n}\right)$; $aa = r + \dfrac{1}{2}\left(h - \dfrac{h}{2^n}\right)$. Tần số allele không đổi.`,
    },
    {
      type: "text",
      text: r`Cách nhớ: tính tỉ lệ dị hợp còn lại trước. Phần dị hợp đã mất đi được chia đôi, cộng đều vào $AA$ và $aa$.`,
    },
    {
      type: "example",
      q: r`Một quần thể thực vật tự thụ phấn có cấu trúc di truyền ở thế hệ xuất phát là $0{,}2AA : 0{,}4Aa : 0{,}4aa$. Tính cấu trúc di truyền của quần thể ở thế hệ $F_3$.`,
      steps: [
        r`Tỉ lệ dị hợp còn lại sau $3$ thế hệ: $Aa = \dfrac{0{,}4}{2^3} = 0{,}05$.`,
        r`Phần dị hợp đã mất: $0{,}4 - 0{,}05 = 0{,}35$. Chia đôi: mỗi kiểu gene đồng hợp được cộng thêm $0{,}175$.`,
        r`$AA = 0{,}2 + 0{,}175 = 0{,}375$.`,
        r`$aa = 0{,}4 + 0{,}175 = 0{,}575$.`,
        r`Kiểm tra: $0{,}375 + 0{,}05 + 0{,}575 = 1$. Tần số $A$ vẫn là $0{,}375 + 0{,}025 = 0{,}4$, bằng ở thế hệ xuất phát ($0{,}2 + 0{,}2$).`,
        r`Vậy $F_3$ có cấu trúc $0{,}375AA : 0{,}05Aa : 0{,}575aa$.`,
      ],
    },

    { type: "heading", text: "Giao phối gần và thoái hoá giống" },
    {
      type: "text",
      text: r`Giao phối gần (giao phối cận huyết) là sự giao phối giữa các cá thể có quan hệ họ hàng gần, ví dụ anh chị em cùng bố mẹ, hoặc bố mẹ với con. Nó làm quần thể thay đổi cùng chiều với tự thụ phấn: tỉ lệ dị hợp giảm dần, tỉ lệ đồng hợp tăng dần, chỉ là chậm hơn.`,
    },
    {
      type: "text",
      text: r`Vì sao điều này đáng lo? Nhiều allele lặn có hại vẫn "ẩn" trong cơ thể dị hợp và không biểu hiện. Khi tỉ lệ đồng hợp tăng, các allele lặn có hại gặp nhau ở trạng thái đồng hợp và biểu hiện ra kiểu hình. Con cháu có sức sống kém, sinh trưởng chậm, năng suất và khả năng sinh sản giảm. Hiện tượng đó gọi là thoái hoá giống (thoái hoá do giao phối gần).`,
    },
    {
      type: "list",
      items: [
        r`Ở người: hôn nhân giữa những người họ hàng gần làm tăng nguy cơ con mắc bệnh di truyền do allele lặn. Vì vậy Luật Hôn nhân và gia đình Việt Nam cấm kết hôn giữa những người có họ trong phạm vi ba đời.`,
        r`Trong chọn giống: người ta vẫn chủ động cho tự thụ phấn hoặc giao phối gần qua nhiều thế hệ để tạo dòng thuần và giữ lại các đặc tính mong muốn.`,
        r`Quần thể tự thụ phấn lâu đời trong tự nhiên (đậu Hà Lan, lúa...) gồm chủ yếu các dòng thuần khác nhau. Các allele lặn có hại đã bị chọn lọc tự nhiên loại bỏ dần, nên chúng không bị thoái hoá.`,
      ],
    },

    { type: "heading", text: "Trong đề thi tốt nghiệp" },
    {
      type: "list",
      items: [
        r`Câu nhận biết: đặc điểm của quần thể tự thụ phấn (dị hợp giảm, đồng hợp tăng, tần số allele không đổi, quần thể phân hoá thành các dòng thuần).`,
        r`Câu tính toán: cho cấu trúc thế hệ P, hỏi tỉ lệ một kiểu gene hoặc kiểu hình sau $n$ thế hệ, hoặc hỏi ngược lại số thế hệ.`,
        r`Câu đúng sai: một quần thể tự thụ phấn kèm bốn nhận định về tần số allele, tần số kiểu gene qua các thế hệ.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Tự thụ phấn làm thay đổi tần số kiểu gene, nhưng không làm thay đổi tần số allele.`,
        r`Phần dị hợp mất đi phải chia đôi cho $AA$ và $aa$. Đừng cộng cả phần đó vào một kiểu gene.`,
        r`$F_n$ nghĩa là đã qua $n$ thế hệ tự thụ phấn tính từ P. Đọc kĩ đề hỏi $F_2$ hay $F_3$.`,
        r`Đề hỏi tỉ lệ kiểu hình trội thì lấy $AA + Aa$ (hoặc $1 - aa$), không phải chỉ $AA$.`,
        r`Giao phối gần không tạo ra allele có hại mới. Nó chỉ làm các allele lặn có hại sẵn có được biểu hiện.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một quần thể có cấu trúc di truyền $0{,}15AA : 0{,}5Aa : 0{,}35aa$. Tần số allele $A$ của quần thể là`,
      options: [r`$0{,}15$.`, r`$0{,}65$.`, r`$0{,}4$.`, r`$0{,}6$.`],
      answer: 2,
      steps: [
        r`Tần số allele $A$ bằng tần số $AA$ cộng một nửa tần số $Aa$.`,
        r`$p = 0{,}15 + \dfrac{0{,}5}{2} = 0{,}4$.`,
        r`Vậy tần số allele $A$ là $0{,}4$ (còn $0{,}6$ là tần số allele $a$).`,
      ],
    },
    {
      kind: "choice",
      q: r`Khi một quần thể thực vật tự thụ phấn liên tiếp qua nhiều thế hệ, không chịu tác động của nhân tố nào khác, thì`,
      options: [
        r`tần số kiểu gene dị hợp giảm dần, tần số allele không đổi.`,
        r`tần số kiểu gene dị hợp tăng dần, tần số allele không đổi.`,
        r`tần số kiểu gene dị hợp giảm dần, tần số allele lặn tăng dần.`,
        r`tần số kiểu gene và tần số allele đều không đổi.`,
      ],
      answer: 0,
      explain: r`Mỗi thế hệ tự thụ phấn, tỉ lệ dị hợp giảm đi một nửa và tỉ lệ đồng hợp tăng lên. Các allele chỉ được xếp lại vào các kiểu gene nên tần số allele giữ nguyên.`,
    },
    {
      kind: "tf",
      q: r`Một quần thể thực vật tự thụ phấn có thế hệ xuất phát (P) là $0{,}1AA : 0{,}8Aa : 0{,}1aa$. Quần thể không chịu tác động của nhân tố nào khác.`,
      statements: [
        { text: r`Ở thế hệ P, tần số allele $A$ bằng $0{,}5$.`, answer: true, explain: r`$p = 0{,}1 + \dfrac{0{,}8}{2} = 0{,}5$.` },
        { text: r`Ở $F_1$, kiểu gene $Aa$ chiếm tỉ lệ $0{,}4$.`, answer: true, explain: r`Sau một thế hệ tự thụ phấn, tỉ lệ dị hợp còn một nửa: $\dfrac{0{,}8}{2} = 0{,}4$.` },
        {
          text: r`Ở $F_2$, kiểu gene $aa$ chiếm tỉ lệ $0{,}3$.`,
          answer: false,
          steps: [
            r`Ở $F_2$: $Aa = \dfrac{0{,}8}{2^2} = 0{,}2$.`,
            r`Phần dị hợp đã mất: $0{,}8 - 0{,}2 = 0{,}6$, chia đôi được $0{,}3$ cho mỗi kiểu đồng hợp.`,
            r`$aa = 0{,}1 + 0{,}3 = 0{,}4$, không phải $0{,}3$. Nhận định sai vì quên cộng $0{,}1$ có sẵn ở P.`,
          ],
        },
        { text: r`Ở $F_3$, tần số allele $a$ lớn hơn so với ở thế hệ P.`, answer: false, explain: r`Tự thụ phấn không làm thay đổi tần số allele. Ở mọi thế hệ, tần số $a$ vẫn là $0{,}5$.` },
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể thực vật tự thụ phấn có thế hệ xuất phát là $0{,}5AA : 0{,}4Aa : 0{,}1aa$. Sau $2$ thế hệ tự thụ phấn, kiểu gene $AA$ chiếm tỉ lệ bao nhiêu? (Viết dưới dạng số thập phân.)`,
      answer: "0,65",
      steps: [
        r`Tỉ lệ dị hợp ở $F_2$: $Aa = \dfrac{0{,}4}{2^2} = 0{,}1$.`,
        r`Phần dị hợp đã mất: $0{,}4 - 0{,}1 = 0{,}3$. Chia đôi: $0{,}15$ cho mỗi kiểu đồng hợp.`,
        r`$AA = 0{,}5 + 0{,}15 = 0{,}65$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể thực vật tự thụ phấn có thế hệ xuất phát là $0{,}36AA : 0{,}64Aa$. Sau ít nhất bao nhiêu thế hệ tự thụ phấn thì tỉ lệ kiểu gene $Aa$ trong quần thể còn $0{,}04$?`,
      answer: "4",
      steps: [
        r`Sau $n$ thế hệ, $Aa = \dfrac{0{,}64}{2^n}$.`,
        r`Cần $\dfrac{0{,}64}{2^n} = 0{,}04$, tức $2^n = \dfrac{0{,}64}{0{,}04} = 16$.`,
        r`$16 = 2^4$ nên $n = 4$. Thử lại: $0{,}64 \to 0{,}32 \to 0{,}16 \to 0{,}08 \to 0{,}04$.`,
        r`Vậy cần $4$ thế hệ.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài thực vật tự thụ phấn, allele $A$ quy định hoa đỏ trội hoàn toàn so với allele $a$ quy định hoa trắng. Thế hệ xuất phát gồm toàn cây hoa đỏ, trong đó $20\%$ số cây có kiểu gene $AA$ và $80\%$ số cây có kiểu gene $Aa$. Ở $F_3$, cây hoa trắng chiếm tỉ lệ bao nhiêu? (Viết dưới dạng số thập phân.)`,
      answer: "0,35",
      steps: [
        r`Thế hệ P: $0{,}2AA : 0{,}8Aa : 0\,aa$.`,
        r`Ở $F_3$: $Aa = \dfrac{0{,}8}{2^3} = 0{,}1$.`,
        r`Phần dị hợp đã mất: $0{,}8 - 0{,}1 = 0{,}7$. Một nửa trở thành $aa$: $\dfrac{0{,}7}{2} = 0{,}35$.`,
        r`Cây hoa trắng có kiểu gene $aa$: $0 + 0{,}35 = 0{,}35$.`,
        r`Vậy ở $F_3$ cây hoa trắng chiếm $0{,}35$.`,
      ],
    },
  ],
};
