// Hóa học 12, chương 1: Xà phòng và chất giặt rửa (cấu tạo, cơ chế giặt rửa, sản xuất, ưu nhược điểm).
const r = String.raw;

const micelle = `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="12" stroke-linecap="round" stroke-linejoin="round">
<circle cx="30" cy="70" r="8" fill="currentColor"/>
<polyline points="38,70 48,64 58,76 68,64 78,76 88,64 98,76 108,70" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="46" y="50" fill="currentColor">đuôi kị nước</text>
<text x="4" y="100" fill="currentColor">đầu ưa nước</text>
<circle cx="235" cy="80" r="20" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.5"/>
<g stroke="currentColor" stroke-width="2">
<line x1="247" y1="80" x2="275" y2="80"/>
<line x1="243.5" y1="88.5" x2="263.3" y2="108.3"/>
<line x1="235" y1="92" x2="235" y2="120"/>
<line x1="226.5" y1="88.5" x2="206.7" y2="108.3"/>
<line x1="223" y1="80" x2="195" y2="80"/>
<line x1="226.5" y1="71.5" x2="206.7" y2="51.7"/>
<line x1="235" y1="68" x2="235" y2="40"/>
<line x1="243.5" y1="71.5" x2="263.3" y2="51.7"/>
</g>
<g fill="currentColor">
<circle cx="280" cy="80" r="5"/>
<circle cx="266.8" cy="111.8" r="5"/>
<circle cx="235" cy="125" r="5"/>
<circle cx="203.2" cy="111.8" r="5"/>
<circle cx="190" cy="80" r="5"/>
<circle cx="203.2" cy="48.2" r="5"/>
<circle cx="235" cy="35" r="5"/>
<circle cx="266.8" cy="48.2" r="5"/>
<text x="235" y="155" text-anchor="middle">hạt dầu mỡ trong nước</text>
</g>
</svg>`;

export default {
  title: "Xà phòng và chất giặt rửa",
  goals: [
    r`Phân biệt được xà phòng, chất giặt rửa tổng hợp và chất giặt rửa tự nhiên.`,
    r`Chỉ ra được đầu ưa nước, đuôi kị nước của một chất giặt rửa và giải thích được vì sao nó làm sạch vết dầu mỡ.`,
    r`Trình bày được cách sản xuất xà phòng và chất giặt rửa tổng hợp.`,
    r`So sánh được ưu, nhược điểm của từng loại khi dùng với nước cứng và đối với môi trường.`,
  ],
  blocks: [
    { type: "heading", text: "Ba loại chất giặt rửa" },
    {
      type: "text",
      text: r`Nước không rửa trôi được dầu mỡ vì dầu mỡ không tan trong nước. Chất giặt rửa là chất khi dùng cùng với nước sẽ làm sạch được vết bẩn bám trên vải, da, bát đĩa mà không phản ứng hóa học với vết bẩn.`,
    },
    {
      type: "key",
      title: "Xà phòng",
      text: r`Xà phòng là hỗn hợp muối sodium hoặc potassium của các acid béo, có thêm một số chất phụ gia. Ví dụ: sodium stearate $\mathrm{C_{17}H_{35}COONa}$, sodium palmitate $\mathrm{C_{15}H_{31}COONa}$, potassium oleate $\mathrm{C_{17}H_{33}COOK}$.`,
    },
    {
      type: "key",
      title: "Chất giặt rửa tổng hợp",
      text: r`Là những chất do con người tổng hợp, không phải muối của acid béo nhưng có tính giặt rửa như xà phòng. Thường gặp là muối sodium alkylsulfate $\mathrm{R{-}OSO_3Na}$ và sodium alkylbenzenesulfonate $\mathrm{R{-}C_6H_4{-}SO_3Na}$ với R là gốc hydrocarbon mạch dài, ví dụ $\mathrm{CH_3[CH_2]_{11}OSO_3Na}$. Bột giặt, nước rửa bát chứa các chất này.`,
    },
    {
      type: "text",
      text: r`Chất giặt rửa tự nhiên có sẵn trong một số loại cây. Quả bồ kết, quả bồ hòn chứa saponin, một chất có khả năng tạo bọt và giặt rửa. Ông bà ta đã dùng nước bồ kết để gội đầu, nước bồ hòn để giặt quần áo từ lâu.`,
    },
    { type: "heading", text: "Cấu tạo và cơ chế giặt rửa" },
    {
      type: "text",
      text: r`Dù thuộc loại nào, phân tử chất giặt rửa cũng có hai phần với tính chất trái ngược nhau.`,
    },
    {
      type: "list",
      items: [
        r`Đầu ưa nước: nhóm phân cực, mang điện, như $\mathrm{-COO^-Na^+}$, $\mathrm{-OSO_3^-Na^+}$, $\mathrm{-SO_3^-Na^+}$. Phần này tan tốt trong nước.`,
        r`Đuôi kị nước: gốc hydrocarbon mạch dài, không phân cực, như $\mathrm{C_{17}H_{35}-}$. Phần này không tan trong nước nhưng tan trong dầu mỡ.`,
      ],
    },
    {
      type: "figure",
      svg: micelle,
      caption: r`Bên trái: một phân tử chất giặt rửa. Bên phải: các đuôi kị nước cắm vào hạt dầu mỡ, các đầu ưa nước quay ra ngoài nước.`,
    },
    {
      type: "text",
      text: r`Khi hòa chất giặt rửa vào nước rồi vò, chải, điều sau xảy ra:`,
    },
    {
      type: "list",
      items: [
        r`Chất giặt rửa làm giảm sức căng bề mặt của nước, giúp nước thấm ướt vải và vết bẩn dễ hơn.`,
        r`Các đuôi kị nước chui vào vết dầu mỡ, còn các đầu ưa nước vẫn nằm trong nước.`,
        r`Vết dầu mỡ bị chia thành những hạt rất nhỏ, mỗi hạt được bao quanh bởi các đầu ưa nước. Các hạt này không dính lại với nhau, phân tán vào nước và bị nước cuốn trôi.`,
      ],
    },
    {
      type: "key",
      title: "Điều cần nhớ về cơ chế",
      text: r`Chất giặt rửa không phá hủy dầu mỡ bằng phản ứng hóa học. Nó làm cầu nối giữa dầu mỡ và nước: đuôi kị nước bám vào dầu mỡ, đầu ưa nước bám vào nước.`,
    },
    {
      type: "example",
      q: r`Trong các chất sau, chất nào có thể dùng làm chất giặt rửa: $\mathrm{CH_3COONa}$, $\mathrm{C_{15}H_{31}COOK}$, $\mathrm{CH_3[CH_2]_{11}OSO_3Na}$, $\mathrm{(C_{17}H_{35}COO)_3C_3H_5}$? Chỉ ra đầu ưa nước và đuôi kị nước của các chất đó.`,
      steps: [
        r`Một chất giặt rửa phải có đủ hai phần: đuôi hydrocarbon dài và đầu phân cực mang điện.`,
        r`$\mathrm{CH_3COONa}$ có đầu $\mathrm{-COO^-Na^+}$ nhưng gốc $\mathrm{CH_3}$ quá ngắn, không bám được vào dầu mỡ: không phải chất giặt rửa.`,
        r`$\mathrm{C_{15}H_{31}COOK}$ là muối potassium của palmitic acid: đây là xà phòng. Đuôi kị nước là $\mathrm{C_{15}H_{31}-}$, đầu ưa nước là $\mathrm{-COO^-K^+}$.`,
        r`$\mathrm{CH_3[CH_2]_{11}OSO_3Na}$ là chất giặt rửa tổng hợp. Đuôi kị nước là $\mathrm{CH_3[CH_2]_{11}-}$, đầu ưa nước là $\mathrm{-OSO_3^-Na^+}$.`,
        r`$\mathrm{(C_{17}H_{35}COO)_3C_3H_5}$ là chất béo: có đuôi dài nhưng không có đầu ưa nước, nên không phải chất giặt rửa. Nó là nguyên liệu để nấu xà phòng.`,
      ],
    },
    { type: "heading", text: "Sản xuất" },
    {
      type: "text",
      text: r`Xà phòng được nấu từ chất béo: đun nóng dầu thực vật hoặc mỡ động vật với dung dịch $\mathrm{NaOH}$ hoặc $\mathrm{KOH}$ đặc. Ví dụ: $\mathrm{(C_{17}H_{35}COO)_3C_3H_5 + 3NaOH \xrightarrow{t^\circ} 3C_{17}H_{35}COONa + C_3H_5(OH)_3}$`,
    },
    {
      type: "text",
      text: r`Sau phản ứng, người ta thêm muối ăn vào hỗn hợp. Xà phòng ít tan trong nước muối và nhẹ hơn nên tách ra, nổi lên trên. Glycerol nằm lại trong dung dịch và được thu hồi riêng. Xà phòng được trộn thêm chất tạo màu, tạo hương rồi ép thành bánh.`,
    },
    {
      type: "text",
      text: r`Xà phòng còn được sản xuất từ dầu mỏ: oxi hóa alkane mạch dài thành carboxylic acid, rồi cho acid tác dụng với kiềm để tạo muối. Chất giặt rửa tổng hợp cũng đi từ nguyên liệu dầu mỏ, nhờ đó không tốn dầu mỡ là nguồn thực phẩm.`,
    },
    { type: "heading", text: "Ưu, nhược điểm" },
    {
      type: "text",
      text: r`Nước cứng là nước chứa nhiều ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$. Các ion này kết hợp với gốc acid béo của xà phòng tạo thành muối không tan: $\mathrm{2C_{17}H_{35}COONa + Ca^{2+} \to (C_{17}H_{35}COO)_2Ca\downarrow + 2Na^+}$`,
    },
    {
      type: "text",
      text: r`Kết tủa này làm hao xà phòng, ít bọt, lại bám lên vải khiến vải cứng và nhanh hỏng. Muối calcium, magnesium của chất giặt rửa tổng hợp thì tan được trong nước, nên chất giặt rửa tổng hợp vẫn làm sạch tốt trong nước cứng.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại", "Ưu điểm", "Nhược điểm"],
        rows: [
          ["Xà phòng", "Dễ bị vi sinh vật phân hủy, ít gây ô nhiễm.", "Giảm tác dụng trong nước cứng. Sản xuất từ chất béo thì tốn nguồn thực phẩm."],
          ["Chất giặt rửa tổng hợp", "Dùng được với nước cứng. Nguyên liệu từ dầu mỏ, giá rẻ.", "Một số loại có gốc hydrocarbon phân nhánh khó bị phân hủy sinh học, gây ô nhiễm nguồn nước."],
          ["Chất giặt rửa tự nhiên", "Dịu nhẹ với da, dễ phân hủy, thân thiện với môi trường.", "Khả năng làm sạch thường kém hơn, không tiện bảo quản và sử dụng."],
        ],
      },
    },
    {
      type: "example",
      q: r`Một hộ gia đình giặt quần áo bằng 50 L nước cứng có nồng độ ion $\mathrm{Ca^{2+}}$ là 0,002 M. Nếu toàn bộ ion $\mathrm{Ca^{2+}}$ kết tủa với xà phòng thì có bao nhiêu gam sodium stearate bị mất tác dụng? Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23.`,
      steps: [
        r`Số mol $\mathrm{Ca^{2+}}$: $50 \cdot 0{,}002 = 0{,}1$ mol.`,
        r`Phương trình: $\mathrm{2C_{17}H_{35}COONa + Ca^{2+} \to (C_{17}H_{35}COO)_2Ca\downarrow + 2Na^+}$.`,
        r`Mỗi ion $\mathrm{Ca^{2+}}$ làm mất 2 phân tử xà phòng, nên số mol sodium stearate bị mất là $2 \cdot 0{,}1 = 0{,}2$ mol.`,
        r`Khối lượng: $0{,}2 \cdot 306 = 61{,}2$ g. Lượng xà phòng này không tham gia giặt rửa mà thành cặn bám trên vải.`,
      ],
    },
    {
      type: "key",
      title: "Dùng chất giặt rửa có trách nhiệm",
      text: r`Chọn sản phẩm dễ phân hủy sinh học, dùng đúng liều lượng ghi trên bao bì và không xả nước giặt trực tiếp ra ao hồ. Chất giặt rửa dư thừa tạo bọt trên mặt nước, làm giảm lượng oxygen hòa tan và gây hại cho sinh vật sống trong nước.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chất nào sau đây là thành phần chính của xà phòng?`,
      options: [
        r`$\mathrm{CH_3COONa}$`,
        r`$\mathrm{CH_3[CH_2]_{11}OSO_3Na}$`,
        r`$\mathrm{C_{17}H_{35}COOK}$`,
        r`$\mathrm{C_3H_5(OH)_3}$`,
      ],
      answer: 2,
      explain: r`Xà phòng là muối sodium hoặc potassium của acid béo, ở đây là potassium stearate. $\mathrm{CH_3COONa}$ có gốc hydrocarbon quá ngắn. $\mathrm{CH_3[CH_2]_{11}OSO_3Na}$ là chất giặt rửa tổng hợp, không phải muối của acid béo. $\mathrm{C_3H_5(OH)_3}$ là glycerol.`,
    },
    {
      kind: "choice",
      q: r`Một loại nước rửa bát chứa sodium lauryl sulfate $\mathrm{CH_3[CH_2]_{11}OSO_3Na}$. Khi rửa bát đĩa dính dầu mỡ, phần nào của chất này thâm nhập vào vết dầu mỡ?`,
      options: [
        r`Ion $\mathrm{Na^+}$.`,
        r`Nhóm $\mathrm{-OSO_3^-}$.`,
        r`Cả phân tử, vì chất này tan tốt trong dầu mỡ.`,
        r`Gốc $\mathrm{CH_3[CH_2]_{11}-}$.`,
      ],
      answer: 3,
      explain: r`Gốc hydrocarbon mạch dài không phân cực là đuôi kị nước, tan trong dầu mỡ. Nhóm $\mathrm{-OSO_3^-}$ và ion $\mathrm{Na^+}$ mang điện, thuộc phần ưa nước nên ở lại trong nước.`,
    },
    {
      kind: "choice",
      q: r`So với bột giặt tổng hợp, nước bồ kết và nước bồ hòn có ưu điểm nổi bật nào?`,
      options: [
        r`Làm sạch vết dầu mỡ mạnh hơn nhiều lần.`,
        r`Dễ bị phân hủy sinh học, thân thiện với môi trường.`,
        r`Là muối sodium của acid béo nên tạo nhiều bọt.`,
        r`Bảo quản được lâu và tiện dùng hơn.`,
      ],
      answer: 1,
      explain: r`Bồ kết, bồ hòn chứa saponin có nguồn gốc thực vật, dễ phân hủy và dịu nhẹ với da. Chúng không phải muối của acid béo, khả năng làm sạch thường kém hơn và khó bảo quản hơn bột giặt.`,
    },
    {
      kind: "tf",
      q: r`Trong giờ thực hành, học sinh điều chế xà phòng như sau: cho 2 g mỡ lợn và 5 mL dung dịch $\mathrm{NaOH}$ 40% vào bát sứ, đun sôi nhẹ và khuấy đều trong khoảng 30 phút, thỉnh thoảng thêm vài giọt nước cất. Sau đó thêm 10 mL dung dịch $\mathrm{NaCl}$ bão hòa nóng, khuấy nhẹ rồi để nguội.`,
      statements: [
        {
          text: r`Sau khi để nguội, lớp chất rắn màu trắng nổi lên trên là glycerol.`,
          answer: false,
          explain: r`Chất rắn nổi lên là xà phòng (muối sodium của các acid béo). Glycerol là chất lỏng tan tốt trong nước nên nằm trong dung dịch bên dưới.`,
        },
        {
          text: r`Dung dịch $\mathrm{NaCl}$ bão hòa được thêm vào để xà phòng tách ra khỏi hỗn hợp.`,
          answer: true,
          explain: r`Xà phòng ít tan trong dung dịch muối bão hòa và nhẹ hơn dung dịch này nên tách ra, nổi lên trên.`,
        },
        {
          text: r`Nếu thay mỡ lợn bằng dầu nhờn bôi trơn máy thì vẫn thu được xà phòng.`,
          answer: false,
          explain: r`Dầu nhờn bôi trơn máy là hỗn hợp hydrocarbon, không phải chất béo, nên không có phản ứng xà phòng hóa với $\mathrm{NaOH}$.`,
        },
        {
          text: r`Thêm nước cất trong lúc đun là để bù lượng nước bay hơi, giữ cho hỗn hợp không bị cạn.`,
          answer: true,
          explain: r`Nếu hỗn hợp cạn khô, các chất không còn được trộn đều trong dung dịch và phản ứng xà phòng hóa không tiếp tục được.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một gia đình dùng nước giếng khoan chứa nhiều ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$. Khi giặt bằng xà phòng bánh, họ thấy ít bọt và có cặn trắng bám trên vải. Khi chuyển sang dùng bột giặt tổng hợp thì quần áo sạch hơn và không còn cặn.`,
      statements: [
        {
          text: r`Cặn trắng bám trên vải là muối calcium, magnesium của các acid béo.`,
          answer: true,
          explain: r`Ví dụ: $\mathrm{2C_{17}H_{35}COONa + Ca^{2+} \to (C_{17}H_{35}COO)_2Ca\downarrow + 2Na^+}$. Các muối này không tan trong nước.`,
        },
        {
          text: r`Bột giặt tổng hợp vẫn giặt tốt vì muối calcium, magnesium của nó tan được trong nước.`,
          answer: true,
          explain: r`Vì không tạo kết tủa với $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ nên chất giặt rửa tổng hợp không bị hao hụt trong nước cứng.`,
        },
        {
          text: r`Xà phòng kém tác dụng trong nước cứng vì nước cứng phân hủy xà phòng thành chất béo.`,
          answer: false,
          explain: r`Xà phòng không biến lại thành chất béo. Nó kém tác dụng vì gốc acid béo bị ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ giữ lại dưới dạng kết tủa.`,
        },
        {
          text: r`Mọi chất giặt rửa tổng hợp đều dễ bị vi sinh vật phân hủy hơn xà phòng.`,
          answer: false,
          explain: r`Xà phòng dễ bị phân hủy sinh học. Một số chất giặt rửa tổng hợp có gốc hydrocarbon phân nhánh rất khó bị phân hủy, gây ô nhiễm nguồn nước.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một xưởng xà phòng hóa hoàn toàn 403 kg tripalmitin $\mathrm{(C_{15}H_{31}COO)_3C_3H_5}$ bằng dung dịch $\mathrm{NaOH}$. Toàn bộ muối sinh ra được dùng để làm xà phòng bánh chứa 75% sodium palmitate về khối lượng. Khối lượng xà phòng bánh thu được là bao nhiêu kg? Làm tròn kết quả đến hàng đơn vị. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23.`,
      answer: "556",
      steps: [
        r`Phân tử khối của tripalmitin là 806. Số mol: $403 : 806 = 0{,}5$ kmol.`,
        r`1 mol chất béo tạo ra 3 mol muối, nên số mol sodium palmitate là $3 \cdot 0{,}5 = 1{,}5$ kmol.`,
        r`Khối lượng $\mathrm{C_{15}H_{31}COONa}$ (M = 278): $1{,}5 \cdot 278 = 417$ kg.`,
        r`Muối chiếm 75% khối lượng xà phòng bánh: $417 : 75\% = 556$ kg.`,
      ],
    },
  ],
};
