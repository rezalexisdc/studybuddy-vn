// Hóa học 12, chương 1: Ester (khái niệm, tên gọi, tính chất, điều chế, ứng dụng).
const r = String.raw;

export default {
  title: "Ester",
  goals: [
    r`Nhận ra ester, viết được công thức chung và các đồng phân ester đơn giản, gọi đúng tên.`,
    r`Giải thích được vì sao ester sôi ở nhiệt độ thấp hơn alcohol và carboxylic acid có cùng số carbon.`,
    r`Viết được phương trình thủy phân ester trong môi trường acid, môi trường base và phản ứng ester hóa.`,
    r`Tính được hiệu suất phản ứng ester hóa.`,
  ],
  blocks: [
    { type: "heading", text: "Ester là gì?" },
    {
      type: "text",
      text: r`Lấy một carboxylic acid $\mathrm{RCOOH}$. Thay nhóm $\mathrm{-OH}$ trong nhóm carboxyl bằng nhóm $\mathrm{-OR'}$ thì được ester. Ví dụ: từ acetic acid $\mathrm{CH_3COOH}$, thay $\mathrm{-OH}$ bằng $\mathrm{-OC_2H_5}$ ta có ethyl acetate $\mathrm{CH_3COOC_2H_5}$.`,
    },
    {
      type: "key",
      title: "Công thức cần nhớ",
      text: r`Ester đơn chức: $\mathrm{RCOOR'}$, trong đó R là gốc hydrocarbon hoặc H, còn R' là gốc hydrocarbon (R' không thể là H). Ester no, đơn chức, mạch hở có công thức chung $\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O_2}$ với $n \ge 2$.`,
    },
    { type: "heading", text: "Tên gọi" },
    {
      type: "key",
      title: "Quy tắc gọi tên",
      text: r`Tên ester $\mathrm{RCOOR'}$ = tên gốc R' + tên gốc acid $\mathrm{RCOO}$ (đổi đuôi "-ic acid" thành "-ate"). Đọc gốc R' trước, dù trong công thức nó đứng sau.`,
    },
    {
      type: "table",
      table: {
        head: ["Công thức", "Gốc R'", "Gốc acid", "Tên ester"],
        rows: [
          [r`$\mathrm{HCOOCH_3}$`, "methyl", "formate", "methyl formate"],
          [r`$\mathrm{CH_3COOC_2H_5}$`, "ethyl", "acetate", "ethyl acetate"],
          [r`$\mathrm{C_2H_5COOCH_3}$`, "methyl", "propionate", "methyl propionate"],
          [r`$\mathrm{CH_3COOCH{=}CH_2}$`, "vinyl", "acetate", "vinyl acetate"],
          [r`$\mathrm{CH_2{=}CHCOOCH_3}$`, "methyl", "acrylate", "methyl acrylate"],
          [r`$\mathrm{C_6H_5COOCH_3}$`, "methyl", "benzoate", "methyl benzoate"],
        ],
      },
    },
    {
      type: "example",
      q: r`Viết công thức cấu tạo và gọi tên các ester có công thức phân tử $\mathrm{C_4H_8O_2}$.`,
      steps: [
        r`Ester có dạng $\mathrm{RCOOR'}$. Nhóm $\mathrm{COO}$ đã chiếm 1 carbon, nên R và R' có tổng cộng 3 carbon, và R' có ít nhất 1 carbon.`,
        r`R là H, R' có 3 carbon. Gốc $\mathrm{C_3H_7}$ có hai dạng: $\mathrm{HCOOCH_2CH_2CH_3}$ (propyl formate) và $\mathrm{HCOOCH(CH_3)_2}$ (isopropyl formate).`,
        r`R có 1 carbon, R' có 2 carbon: $\mathrm{CH_3COOC_2H_5}$ (ethyl acetate).`,
        r`R có 2 carbon, R' có 1 carbon: $\mathrm{C_2H_5COOCH_3}$ (methyl propionate).`,
        r`Vậy $\mathrm{C_4H_8O_2}$ có 4 đồng phân ester.`,
      ],
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "text",
      text: r`Phân tử alcohol và carboxylic acid có nhóm $\mathrm{-OH}$ nên chúng tạo được liên kết hydrogen với nhau. Muốn chúng bay hơi phải tốn thêm năng lượng để phá các liên kết này. Phân tử ester không có nguyên tử H gắn với O, nên giữa các phân tử ester không có liên kết hydrogen. Vì thế ester sôi ở nhiệt độ thấp hơn hẳn. Bảng dưới so sánh ba chất cùng có phân tử khối 60.`,
    },
    {
      type: "table",
      table: {
        head: ["Chất", "Loại chất", "Nhiệt độ sôi"],
        rows: [
          [r`$\mathrm{HCOOCH_3}$`, "ester", "32 °C"],
          [r`$\mathrm{CH_3CH_2CH_2OH}$`, "alcohol", "97 °C"],
          [r`$\mathrm{CH_3COOH}$`, "carboxylic acid", "118 °C"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Ester thường là chất lỏng hoặc rắn ở nhiệt độ phòng, nhẹ hơn nước và ít tan trong nước.`,
        r`Nhiều ester có mùi thơm của hoa, quả chín: isoamyl acetate có mùi chuối chín, ethyl butyrate có mùi dứa, benzyl acetate có mùi hoa nhài.`,
      ],
    },
    {
      type: "key",
      title: "So sánh nhiệt độ sôi",
      text: r`Với các chất có phân tử khối gần bằng nhau: ester < alcohol < carboxylic acid. Lí do: ester không tạo liên kết hydrogen giữa các phân tử.`,
    },
    { type: "heading", text: "Phản ứng thủy phân" },
    {
      type: "text",
      text: r`Phản ứng đặc trưng của ester là thủy phân: nước cắt liên kết giữa nhóm $\mathrm{C{=}O}$ và nhóm $\mathrm{OR'}$. Kết quả phụ thuộc vào môi trường.`,
    },
    {
      type: "text",
      text: r`Trong môi trường acid, đun nóng, ester tạo ra carboxylic acid và alcohol. Hai sản phẩm này lại phản ứng với nhau tạo ester, nên phản ứng là thuận nghịch, ester không bị thủy phân hết: $\mathrm{CH_3COOC_2H_5 + H_2O \xrightleftharpoons{H^+,\ t^\circ} CH_3COOH + C_2H_5OH}$`,
    },
    {
      type: "text",
      text: r`Trong môi trường base, acid sinh ra bị base trung hòa ngay thành muối. Muối không phản ứng được với alcohol, nên phản ứng chỉ đi một chiều. Đây là phản ứng xà phòng hóa: $\mathrm{CH_3COOC_2H_5 + NaOH \xrightarrow{t^\circ} CH_3COONa + C_2H_5OH}$`,
    },
    {
      type: "key",
      title: "Hai kiểu thủy phân",
      text: r`Môi trường acid: thuận nghịch, tạo carboxylic acid và alcohol. Môi trường base (xà phòng hóa): một chiều, tạo muối của carboxylic acid và alcohol. Tỉ lệ mol ester đơn chức : $\mathrm{NaOH}$ là 1 : 1.`,
    },
    { type: "heading", text: "Điều chế: phản ứng ester hóa" },
    {
      type: "text",
      text: r`Đun nóng carboxylic acid với alcohol, có $\mathrm{H_2SO_4}$ đặc làm chất xúc tác, sẽ thu được ester: $\mathrm{CH_3COOH + C_2H_5OH \xrightleftharpoons{H_2SO_4,\ t^\circ} CH_3COOC_2H_5 + H_2O}$`,
    },
    {
      type: "text",
      text: r`Đây chính là chiều ngược của phản ứng thủy phân trong môi trường acid, nên phản ứng thuận nghịch và hiệu suất luôn nhỏ hơn 100%. Muốn thu được nhiều ester hơn, ta làm cho cân bằng chuyển dịch theo chiều thuận:`,
    },
    {
      type: "list",
      items: [
        r`Dùng dư một trong hai chất đầu (thường là chất rẻ hơn).`,
        r`Dùng $\mathrm{H_2SO_4}$ đặc: vừa là chất xúc tác giúp phản ứng nhanh đạt cân bằng, vừa hút nước làm giảm lượng nước trong hỗn hợp.`,
        r`Chưng cất để lấy ester ra khỏi hỗn hợp ngay khi nó tạo thành.`,
      ],
    },
    {
      type: "example",
      q: r`Đun nóng 12 g acetic acid với 13,8 g ethanol (có $\mathrm{H_2SO_4}$ đặc làm xúc tác), thu được 11,44 g ethyl acetate. Tính hiệu suất của phản ứng ester hóa. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      steps: [
        r`Số mol acetic acid: $12 : 60 = 0{,}2$ mol. Số mol ethanol: $13{,}8 : 46 = 0{,}3$ mol.`,
        r`Hai chất phản ứng theo tỉ lệ 1 : 1, nên ethanol dư. Hiệu suất tính theo acetic acid.`,
        r`Nếu phản ứng hoàn toàn, số mol ester là 0,2 mol, tức $0{,}2 \cdot 88 = 17{,}6$ g.`,
        r`Hiệu suất: $H = \dfrac{11{,}44}{17{,}6} \cdot 100\% = 65\%$.`,
      ],
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`Dung môi: ethyl acetate, butyl acetate dùng để pha sơn, tách chiết chất hữu cơ.`,
        r`Hương liệu cho thực phẩm và mĩ phẩm: isoamyl acetate, benzyl acetate, ethyl butyrate.`,
        r`Nguyên liệu sản xuất polymer: methyl methacrylate dùng để làm thủy tinh hữu cơ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dầu chuối dùng làm hương liệu cho bánh kẹo có thành phần chính là isoamyl acetate. Biết gốc isoamyl là $\mathrm{(CH_3)_2CHCH_2CH_2-}$, công thức của isoamyl acetate là`,
      options: [
        r`$\mathrm{HCOOCH_2CH_2CH(CH_3)_2}$`,
        r`$\mathrm{CH_3COOCH_2CH_2CH(CH_3)_2}$`,
        r`$\mathrm{(CH_3)_2CHCH_2CH_2COOCH_3}$`,
        r`$\mathrm{CH_3COOCH_2CH(CH_3)_2}$`,
      ],
      answer: 1,
      explain: r`Tên ester gồm tên gốc R' (isoamyl) rồi đến tên gốc acid (acetate, tức $\mathrm{CH_3COO}$). Vậy gốc isoamyl gắn vào nguyên tử O: $\mathrm{CH_3COOCH_2CH_2CH(CH_3)_2}$. Công thức có $\mathrm{HCOO}$ là ester formate; công thức kết thúc bằng $\mathrm{COOCH_3}$ là một methyl ester.`,
    },
    {
      kind: "choice",
      q: r`Xà phòng hóa hoàn toàn 4,4 g ester X có công thức phân tử $\mathrm{C_4H_8O_2}$ bằng dung dịch $\mathrm{NaOH}$ vừa đủ, thu được 4,1 g muối. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23. Tên của X là`,
      options: ["propyl formate", "methyl propionate", "isopropyl formate", "ethyl acetate"],
      answer: 3,
      steps: [
        r`Phân tử khối của X là 88, nên số mol X là $4{,}4 : 88 = 0{,}05$ mol.`,
        r`Ester đơn chức tạo ra số mol muối bằng số mol ester: 0,05 mol muối $\mathrm{RCOONa}$.`,
        r`Phân tử khối của muối: $4{,}1 : 0{,}05 = 82$, nên R nặng $82 - 67 = 15$, tức R là $\mathrm{CH_3}$.`,
        r`Muối là $\mathrm{CH_3COONa}$, vậy X là $\mathrm{CH_3COOC_2H_5}$: ethyl acetate.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ba chất lỏng methyl acetate $\mathrm{CH_3COOCH_3}$, butan-1-ol $\mathrm{C_4H_9OH}$ và propionic acid $\mathrm{C_2H_5COOH}$ đều có phân tử khối 74. Dãy nào xếp các chất theo chiều nhiệt độ sôi tăng dần?`,
      options: [
        "methyl acetate, butan-1-ol, propionic acid",
        "butan-1-ol, methyl acetate, propionic acid",
        "propionic acid, butan-1-ol, methyl acetate",
        "methyl acetate, propionic acid, butan-1-ol",
      ],
      answer: 0,
      explain: r`Ester không tạo liên kết hydrogen giữa các phân tử nên sôi thấp nhất. Carboxylic acid tạo liên kết hydrogen bền hơn alcohol nên sôi cao nhất. Thực tế ba chất sôi lần lượt ở khoảng 57 °C, 118 °C và 141 °C.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh điều chế ethyl acetate như sau: cho 2 mL ethanol, 2 mL acetic acid và vài giọt $\mathrm{H_2SO_4}$ đặc vào ống nghiệm, lắc đều rồi đun cách thủy ở 65 – 70 °C trong khoảng 6 phút. Sau đó làm lạnh ống nghiệm và thêm vào 2 mL dung dịch $\mathrm{NaCl}$ bão hòa.`,
      statements: [
        {
          text: r`Sau khi đun, trong ống nghiệm không còn acetic acid và ethanol.`,
          answer: false,
          explain: r`Phản ứng ester hóa là phản ứng thuận nghịch, nên hỗn hợp sau phản ứng vẫn còn cả acid và alcohol.`,
        },
        {
          text: r`$\mathrm{H_2SO_4}$ đặc vừa là chất xúc tác, vừa hút nước giúp tăng hiệu suất tạo ester.`,
          answer: true,
          explain: r`Chất xúc tác làm phản ứng nhanh đạt cân bằng. Việc hút nước làm cân bằng chuyển dịch theo chiều tạo ester.`,
        },
        {
          text: r`Sau khi thêm dung dịch $\mathrm{NaCl}$ bão hòa, chất lỏng tách thành hai lớp, ester nằm ở lớp trên.`,
          answer: true,
          explain: r`Ethyl acetate ít tan trong nước và nhẹ hơn dung dịch muối nên nổi lên trên.`,
        },
        {
          text: r`Dung dịch $\mathrm{NaCl}$ bão hòa được thêm vào để ester tan tốt hơn trong nước.`,
          answer: false,
          explain: r`Ngược lại: dung dịch muối bão hòa làm ester càng khó tan trong lớp nước, nhờ đó ester tách lớp rõ hơn.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Đun nóng 8,8 g ethyl acetate với 200 mL dung dịch $\mathrm{NaOH}$ 1 M đến khi phản ứng xảy ra hoàn toàn, rồi cô cạn dung dịch thu được chất rắn khan. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23.`,
      statements: [
        {
          text: r`Phản ứng xảy ra là phản ứng xà phòng hóa, chỉ đi theo một chiều.`,
          answer: true,
          explain: r`Thủy phân ester trong môi trường base tạo ra muối. Muối không phản ứng ngược lại với alcohol.`,
        },
        {
          text: r`Alcohol sinh ra trong phản ứng là methanol.`,
          answer: false,
          explain: r`Ethyl acetate $\mathrm{CH_3COOC_2H_5}$ có gốc R' là ethyl nên tạo ra ethanol $\mathrm{C_2H_5OH}$.`,
        },
        {
          text: r`Khối lượng chất rắn khan thu được là 12,2 g.`,
          answer: true,
          steps: [
            r`Số mol ester: $8{,}8 : 88 = 0{,}1$ mol. Số mol $\mathrm{NaOH}$: $0{,}2 \cdot 1 = 0{,}2$ mol.`,
            r`Ester hết, tạo 0,1 mol $\mathrm{CH_3COONa}$. Còn dư $0{,}2 - 0{,}1 = 0{,}1$ mol $\mathrm{NaOH}$.`,
            r`Khi cô cạn, ethanol và nước bay hơi. Chất rắn gồm muối và $\mathrm{NaOH}$ dư.`,
            r`Khối lượng: $0{,}1 \cdot 82 + 0{,}1 \cdot 40 = 12{,}2$ g. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu thay dung dịch $\mathrm{NaOH}$ bằng dung dịch $\mathrm{H_2SO_4}$ loãng thì ester vẫn bị thủy phân hoàn toàn.`,
          answer: false,
          explain: r`Trong môi trường acid, phản ứng thủy phân ester là thuận nghịch nên ester không bị thủy phân hết.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Để làm hương chuối, người ta đun nóng 13,2 g isoamyl alcohol $\mathrm{C_5H_{11}OH}$ với 12 g acetic acid (có $\mathrm{H_2SO_4}$ đặc làm xúc tác), thu được 12,48 g isoamyl acetate $\mathrm{CH_3COOC_5H_{11}}$. Hiệu suất của phản ứng ester hóa là bao nhiêu phần trăm? Làm tròn kết quả đến hàng đơn vị. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "64",
      steps: [
        r`Số mol isoamyl alcohol: $13{,}2 : 88 = 0{,}15$ mol. Số mol acetic acid: $12 : 60 = 0{,}2$ mol.`,
        r`Tỉ lệ phản ứng 1 : 1, nên acid dư. Hiệu suất tính theo isoamyl alcohol.`,
        r`Số mol ester thu được: $12{,}48 : 130 = 0{,}096$ mol.`,
        r`Hiệu suất: $H = \dfrac{0{,}096}{0{,}15} \cdot 100\% = 64\%$.`,
      ],
    },
  ],
};
