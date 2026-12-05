// Hóa học 12, chương 2 (Carbohydrate): tinh bột và cellulose.
const r = String.raw;

export default {
  title: "Tinh bột và cellulose",
  goals: [
    r`Mô tả được cấu tạo của tinh bột (amylose, amylopectin) và cellulose: gốc glucose nào, liên kết glycoside nào.`,
    r`Viết được các phản ứng: thủy phân tinh bột và cellulose, cellulose với nitric acid; nêu được phản ứng màu của tinh bột với iodine.`,
    r`Trình bày được sự tạo thành tinh bột trong cây xanh và sự chuyển hóa tinh bột trong cơ thể người.`,
    r`Tính được lượng chất trong các quá trình có hiệu suất đi từ tinh bột, cellulose.`,
  ],
  blocks: [
    { type: "heading", text: "Cùng công thức chung, khác cấu tạo" },
    {
      type: "text",
      text: r`Tinh bột và cellulose đều là polysaccharide, cùng có công thức $\mathrm{(C_6H_{10}O_5)}_n$. Cả hai đều do rất nhiều gốc glucose nối với nhau. Nhưng hạt gạo thì ăn được, sợi bông thì không. Sự khác nhau nằm ở dạng gốc glucose (α hay β) và cách các gốc nối với nhau.`,
    },
    {
      type: "key",
      title: "Không phải đồng phân",
      text: r`Tinh bột và cellulose có cùng công thức chung $\mathrm{(C_6H_{10}O_5)}_n$ nhưng giá trị $n$ khác nhau, nên chúng không phải là đồng phân của nhau.`,
    },
    { type: "heading", text: "Tinh bột" },
    {
      type: "text",
      text: r`Tinh bột là chất rắn màu trắng, dạng bột, không tan trong nước lạnh. Trong nước nóng, tinh bột trương lên tạo dung dịch keo gọi là hồ tinh bột. Tinh bột có nhiều trong hạt (gạo, ngô, lúa mì), củ (khoai, sắn) và quả xanh (chuối xanh).`,
    },
    {
      type: "text",
      text: r`Tinh bột là hỗn hợp của hai polysaccharide, đều tạo từ các gốc α-glucose:`,
    },
    {
      type: "list",
      items: [
        r`Amylose (thường chiếm khoảng 20–30%): các gốc α-glucose nối với nhau bằng liên kết α-1,4-glycoside, tạo mạch không phân nhánh, xoắn lại như lò xo.`,
        r`Amylopectin (thường chiếm khoảng 70–80%): mạch phân nhánh. Trong mỗi đoạn mạch, các gốc α-glucose nối bằng liên kết α-1,4-glycoside. Tại chỗ rẽ nhánh có thêm liên kết α-1,6-glycoside.`,
      ],
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 330 200" font-family="sans-serif" font-size="13" fill="currentColor" stroke="none"><g fill="none" stroke="currentColor" stroke-width="1.6"><line x1="22" y1="28" x2="190" y2="28"/><line x1="22" y1="108" x2="190" y2="108"/><line x1="94" y1="108" x2="142" y2="76"/><line x1="22" y1="168" x2="190" y2="168"/></g><g fill="currentColor"><circle cx="22" cy="28" r="7"/><circle cx="46" cy="28" r="7"/><circle cx="70" cy="28" r="7"/><circle cx="94" cy="28" r="7"/><circle cx="118" cy="28" r="7"/><circle cx="142" cy="28" r="7"/><circle cx="166" cy="28" r="7"/><circle cx="190" cy="28" r="7"/><circle cx="22" cy="108" r="7"/><circle cx="46" cy="108" r="7"/><circle cx="70" cy="108" r="7"/><circle cx="94" cy="108" r="7"/><circle cx="118" cy="108" r="7"/><circle cx="142" cy="108" r="7"/><circle cx="166" cy="108" r="7"/><circle cx="190" cy="108" r="7"/><circle cx="110" cy="97" r="7"/><circle cx="126" cy="87" r="7"/><circle cx="142" cy="76" r="7"/></g><g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="15" y="161" width="14" height="14"/><rect x="39" y="161" width="14" height="14"/><rect x="63" y="161" width="14" height="14"/><rect x="87" y="161" width="14" height="14"/><rect x="111" y="161" width="14" height="14"/><rect x="135" y="161" width="14" height="14"/><rect x="159" y="161" width="14" height="14"/><rect x="183" y="161" width="14" height="14"/></g><text x="206" y="26">Amylose:</text><text x="206" y="42" font-size="12">chỉ có α-1,4</text><text x="206" y="100">Amylopectin:</text><text x="206" y="116" font-size="12">α-1,4 và nhánh α-1,6</text><text x="206" y="166">Cellulose:</text><text x="206" y="182" font-size="12">chỉ có β-1,4</text></svg>`,
      caption: r`Sơ đồ mạch phân tử. Mỗi hình tròn là một gốc α-glucose, mỗi hình vuông là một gốc β-glucose. Amylose và cellulose không phân nhánh, amylopectin có nhánh.`,
    },
    {
      type: "text",
      text: r`Phản ứng màu với iodine: nhỏ dung dịch iodine vào hồ tinh bột, xuất hiện màu xanh tím. Lí do là mạch amylose xoắn tạo thành các ống rỗng, phân tử iodine chui vào trong và bị giữ lại, tạo hợp chất có màu xanh tím. Khi đun nóng, mạch xoắn duỗi ra, iodine thoát khỏi ống nên màu xanh tím biến mất. Để nguội, màu xanh tím hiện trở lại.`,
    },
    {
      type: "key",
      title: "Nhận biết tinh bột",
      text: r`Dung dịch iodine làm hồ tinh bột chuyển màu xanh tím. Phản ứng này dùng để nhận biết tinh bột, và ngược lại dùng hồ tinh bột để nhận biết iodine. Cellulose không có phản ứng màu này.`,
    },
    {
      type: "text",
      text: r`Phản ứng thủy phân: đun nóng tinh bột với dung dịch acid loãng, các liên kết glycoside bị cắt hết, sản phẩm cuối cùng là glucose:`,
    },
    { type: "text", text: r`$\mathrm{(C_6H_{10}O_5)}_n + n\mathrm{H_2O} \xrightarrow{\mathrm{H^+},\,t^\circ} n\mathrm{C_6H_{12}O_6}$` },
    {
      type: "text",
      text: r`Nhờ enzyme, tinh bột bị thủy phân từng bậc: tinh bột thành dextrin (mạch ngắn hơn), rồi maltose, cuối cùng là glucose. Tinh bột không có phản ứng tráng bạc, nhưng dung dịch sau khi thủy phân thì có.`,
    },
    { type: "heading", text: "Tinh bột trong cây xanh và trong cơ thể người" },
    {
      type: "list",
      items: [
        r`Trong cây xanh, tinh bột được tạo thành nhờ quá trình quang hợp: $6n\mathrm{CO_2} + 5n\mathrm{H_2O} \to \mathrm{(C_6H_{10}O_5)}_n + 6n\mathrm{O_2}$ (cần ánh sáng và chất diệp lục). Cây lấy $\mathrm{CO_2}$ từ không khí, nước từ đất và năng lượng từ ánh sáng mặt trời.`,
        r`Trong cơ thể người, enzyme amylase trong nước bọt và ở ruột non thủy phân tinh bột thành dextrin, maltose rồi glucose. Vì vậy nhai kĩ cơm sẽ thấy vị ngọt nhẹ.`,
        r`Glucose được hấp thụ qua thành ruột vào máu, đi đến các tế bào. Tại đó glucose bị oxi hóa chậm thành $\mathrm{CO_2}$ và $\mathrm{H_2O}$, giải phóng năng lượng cho cơ thể hoạt động.`,
        r`Lượng glucose dư được chuyển thành glycogen, dự trữ ở gan và cơ. Khi nồng độ glucose trong máu giảm, glycogen bị thủy phân trở lại thành glucose.`,
      ],
    },
    { type: "heading", text: "Cellulose" },
    {
      type: "text",
      text: r`Cellulose là chất rắn màu trắng, dạng sợi, không tan trong nước và các dung môi thông thường. Nó là thành phần chính của thành tế bào thực vật: bông chứa gần 98% cellulose, gỗ chứa khoảng 40–50%.`,
    },
    {
      type: "text",
      text: r`Cellulose tạo từ các gốc β-glucose, nối với nhau bằng liên kết β-1,4-glycoside thành mạch dài, không phân nhánh, không xoắn. Các mạch thẳng xếp song song và liên kết chặt với nhau thành sợi bền. Đó là lí do cellulose dai, không tan trong nước và không giữ được iodine như amylose.`,
    },
    {
      type: "key",
      title: "Mỗi mắt xích còn 3 nhóm –OH",
      text: r`Mỗi gốc glucose trong cellulose còn 3 nhóm –OH tự do, nên công thức cellulose còn được viết là $\mathrm{[C_6H_7O_2(OH)_3]}_n$. Các phản ứng của cellulose với acid đều xảy ra ở 3 nhóm –OH này.`,
    },
    {
      type: "list",
      items: [
        r`Thủy phân: đun nóng cellulose với dung dịch acid (ví dụ $\mathrm{H_2SO_4}$ 70%) thu được glucose: $\mathrm{(C_6H_{10}O_5)}_n + n\mathrm{H_2O} \xrightarrow{\mathrm{H^+},\,t^\circ} n\mathrm{C_6H_{12}O_6}$.`,
        r`Với nitric acid đặc (có $\mathrm{H_2SO_4}$ đặc làm xúc tác), đun nóng: $\mathrm{[C_6H_7O_2(OH)_3]}_n + 3n\mathrm{HNO_3} \xrightarrow{\mathrm{H_2SO_4},\,t^\circ} \mathrm{[C_6H_7O_2(ONO_2)_3]}_n + 3n\mathrm{H_2O}$. Sản phẩm là cellulose trinitrate, dễ cháy nổ, dùng làm thuốc súng không khói.`,
        r`Cellulose tan trong nước Schweizer. Đây là dung dịch thu được khi hòa tan $\mathrm{Cu(OH)_2}$ trong dung dịch ammonia đặc. Tính chất này được dùng để sản xuất tơ đồng – ammonia.`,
      ],
    },
    {
      type: "text",
      text: r`Cơ thể người không có enzyme cắt liên kết β-1,4-glycoside nên không tiêu hóa được cellulose. Tuy vậy, cellulose là chất xơ, giúp tiêu hóa tốt hơn. Động vật nhai lại (trâu, bò) tiêu hóa được cellulose nhờ vi sinh vật sống trong dạ cỏ.`,
    },
    { type: "heading", text: "So sánh nhanh và ứng dụng" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Tinh bột", "Cellulose"],
        rows: [
          ["Gốc tạo thành", "α-glucose", "β-glucose"],
          ["Liên kết", "α-1,4 và α-1,6-glycoside", "β-1,4-glycoside"],
          ["Mạch", "Amylose không nhánh, amylopectin có nhánh", "Không nhánh, dạng sợi"],
          ["Với iodine", "Màu xanh tím", "Không đổi màu"],
          ["Thủy phân hoàn toàn", "Glucose", "Glucose"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Tinh bột là nguồn lương thực chính của con người. Trong công nghiệp, tinh bột dùng để sản xuất bánh kẹo, glucose, hồ dán và ethanol.`,
        r`Cellulose dùng trực tiếp làm vật liệu xây dựng, đồ gỗ, sợi dệt vải (bông, đay, gai), hoặc chế biến thành giấy.`,
        r`Từ cellulose còn sản xuất được tơ visco, tơ acetate, thuốc súng không khói và ethanol.`,
      ],
    },
    {
      type: "example",
      q: r`Một cơ sở sản xuất glucose bằng cách thủy phân 1 tấn bột sắn khô chứa 81% tinh bột (còn lại là tạp chất không tạo glucose). Hiệu suất quá trình là 75%. Tính khối lượng glucose thu được. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      steps: [
        r`Khối lượng tinh bột: $1\,000 \cdot 81\% = 810$ kg.`,
        r`Sơ đồ: mỗi mắt xích $\mathrm{C_6H_{10}O_5}$ (162) tạo một phân tử $\mathrm{C_6H_{12}O_6}$ (180).`,
        r`Số mol mắt xích: $810 : 162 = 5$ kmol, nên theo lí thuyết thu được 5 kmol glucose, nặng $5 \cdot 180 = 900$ kg.`,
        r`Hiệu suất 75%: $900 \cdot 75\% = 675$ kg.`,
        r`Vậy thu được 675 kg glucose.`,
      ],
    },
    {
      type: "example",
      q: r`Để điều chế 59,4 kg cellulose trinitrate từ cellulose và nitric acid với hiệu suất 90% (tính theo nitric acid), cần dùng bao nhiêu kg $\mathrm{HNO_3}$? Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16.`,
      steps: [
        r`Mỗi mắt xích $\mathrm{C_6H_7O_2(OH)_3}$ phản ứng với 3 phân tử $\mathrm{HNO_3}$ tạo một mắt xích $\mathrm{C_6H_7O_2(ONO_2)_3}$.`,
        r`$M$ của mắt xích cellulose trinitrate: $72 + 7 + 32 + 3 \cdot 62 = 297$ g/mol.`,
        r`Số mol mắt xích sản phẩm: $59{,}4 : 297 = 0{,}2$ kmol.`,
        r`Số mol $\mathrm{HNO_3}$ phản ứng: $3 \cdot 0{,}2 = 0{,}6$ kmol, nặng $0{,}6 \cdot 63 = 37{,}8$ kg.`,
        r`Hiệu suất 90% nên cần dùng: $37{,}8 : 0{,}9 = 42$ kg $\mathrm{HNO_3}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Điểm khác nhau về cấu tạo giữa amylose (trong tinh bột) và cellulose là`,
      options: [
        r`amylose tạo từ các gốc α-glucose, cellulose tạo từ các gốc β-glucose.`,
        r`amylose có mạch phân nhánh, cellulose có mạch không phân nhánh.`,
        r`amylose tạo từ các gốc glucose, cellulose tạo từ các gốc fructose.`,
        r`amylose có liên kết α-1,6-glycoside, cellulose có liên kết α-1,4-glycoside.`,
      ],
      answer: 0,
      explain: r`Amylose gồm các gốc α-glucose nối bằng liên kết α-1,4-glycoside. Cellulose gồm các gốc β-glucose nối bằng liên kết β-1,4-glycoside. Cả hai đều có mạch không phân nhánh. Mạch phân nhánh với liên kết α-1,6-glycoside là của amylopectin.`,
    },
    {
      kind: "choice",
      q: r`Nhỏ vài giọt dung dịch iodine vào ống nghiệm chứa hồ tinh bột, sau đó đun nóng ống nghiệm rồi để nguội. Hiện tượng quan sát được lần lượt là`,
      options: [
        r`dung dịch không màu, đun nóng chuyển xanh tím, để nguội mất màu.`,
        r`dung dịch có màu xanh tím, màu này không đổi khi đun nóng và để nguội.`,
        r`dung dịch có màu xanh tím, đun nóng mất màu, để nguội màu xanh tím hiện lại.`,
        r`dung dịch có màu xanh tím, đun nóng tạo kết tủa đỏ gạch.`,
      ],
      answer: 2,
      explain: r`Phân tử iodine bị giữ trong mạch xoắn của amylose, tạo màu xanh tím. Đun nóng làm mạch xoắn duỗi ra, iodine thoát khỏi nên mất màu. Để nguội, mạch xoắn lại và giữ iodine như cũ nên màu xanh tím hiện lại.`,
    },
    {
      kind: "tf",
      q: r`Trong giờ thực hành, một học sinh nhai kĩ một miếng cơm và thấy có vị ngọt nhẹ. Sau đó bạn nhỏ dung dịch iodine lên một lát bánh mì và lên một mẩu bông (gần như chỉ chứa cellulose) để so sánh.`,
      statements: [
        {
          text: r`Vị ngọt khi nhai cơm là do enzyme amylase trong nước bọt thủy phân một phần tinh bột thành các chất có mạch ngắn hơn như maltose.`,
          answer: true,
          explain: r`Amylase trong nước bọt thủy phân tinh bột thành dextrin và maltose. Maltose có vị ngọt.`,
        },
        {
          text: r`Chỗ nhỏ iodine trên lát bánh mì chuyển màu xanh tím, còn trên mẩu bông thì không có màu xanh tím.`,
          answer: true,
          explain: r`Bánh mì chứa tinh bột, có amylose mạch xoắn giữ được iodine. Cellulose có mạch thẳng, không giữ được iodine nên không có phản ứng màu.`,
        },
        {
          text: r`Nếu nuốt mẩu bông, cơ thể người cũng thủy phân được cellulose thành glucose như với tinh bột.`,
          answer: false,
          explain: r`Cơ thể người không có enzyme cắt liên kết β-1,4-glycoside nên không tiêu hóa được cellulose.`,
        },
        {
          text: r`Tinh bột và cellulose là đồng phân của nhau vì cùng có công thức $\mathrm{(C_6H_{10}O_5)}_n$.`,
          answer: false,
          explain: r`Giá trị $n$ của hai chất khác nhau nên chúng không có cùng công thức phân tử, không phải là đồng phân.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một nhà máy sản xuất ethanol sinh học từ mùn cưa. Mùn cưa chứa 40,5% cellulose về khối lượng. Cellulose được thủy phân thành glucose với hiệu suất 80%, sau đó glucose lên men thành ethanol với hiệu suất 75%. Tính khối lượng ethanol thu được từ 1 tấn mùn cưa, theo kg. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "138",
      steps: [
        r`Khối lượng cellulose: $1\,000 \cdot 40{,}5\% = 405$ kg, ứng với $405 : 162 = 2{,}5$ kmol mắt xích $\mathrm{C_6H_{10}O_5}$.`,
        r`Sơ đồ: $\mathrm{C_6H_{10}O_5 \to C_6H_{12}O_6 \to 2C_2H_5OH}$. Mỗi mắt xích cho 2 phân tử ethanol.`,
        r`Theo lí thuyết: $2{,}5 \cdot 2 = 5$ kmol ethanol, nặng $5 \cdot 46 = 230$ kg.`,
        r`Hiệu suất chung của hai giai đoạn: $80\% \cdot 75\% = 60\%$.`,
        r`Khối lượng ethanol thực tế: $230 \cdot 60\% = 138$ kg. Đáp số: 138.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong quá trình quang hợp, cây xanh tạo ra tinh bột theo phương trình: $6n\mathrm{CO_2} + 5n\mathrm{H_2O} \to \mathrm{(C_6H_{10}O_5)}_n + 6n\mathrm{O_2}$. Để tạo ra 24,3 g tinh bột, cây cần hấp thụ bao nhiêu lít khí $\mathrm{CO_2}$ ở điều kiện chuẩn (25 °C, 1 bar; 1 mol khí chiếm 24,79 L)? Làm tròn kết quả đến hàng phần mười. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "22,3",
      steps: [
        r`Số mol mắt xích $\mathrm{C_6H_{10}O_5}$: $24{,}3 : 162 = 0{,}15$ mol.`,
        r`Mỗi mắt xích cần 6 phân tử $\mathrm{CO_2}$. Số mol $\mathrm{CO_2}$: $6 \cdot 0{,}15 = 0{,}9$ mol.`,
        r`Thể tích: $0{,}9 \cdot 24{,}79 = 22{,}311$ L.`,
        r`Làm tròn đến hàng phần mười: 22,3 L. Đáp số: 22,3.`,
      ],
    },
  ],
};
