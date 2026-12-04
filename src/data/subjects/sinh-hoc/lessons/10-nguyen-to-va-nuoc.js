// Sinh học 10, chương 2 (Thành phần hoá học của tế bào): Các nguyên tố hoá học và nước.
const r = String.raw;

const nnNuoc = `<svg viewBox="0 0 400 252" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke-width="2">
<line x1="189.4" y1="109.1" x2="178.8" y2="118.1"/><line x1="210.6" y1="109.1" x2="221.2" y2="118.1"/><line x1="151.4" y1="58.1" x2="160.7" y2="64.8"/><line x1="127.1" y1="44.5" x2="120.3" y2="41.5"/><line x1="248.6" y1="58.1" x2="239.3" y2="64.8"/><line x1="272.9" y1="44.5" x2="279.7" y2="41.5"/><line x1="140.1" y1="179.9" x2="134.4" y2="185.6"/><line x1="159.9" y1="179.9" x2="165.6" y2="185.6"/><line x1="240.1" y1="179.9" x2="234.4" y2="185.6"/><line x1="259.9" y1="179.9" x2="265.6" y2="185.6"/>
</g>
<g stroke-width="1.5" stroke-dasharray="4 3">
<line x1="176.0" y1="77.5" x2="188.3" y2="89.1"/><line x1="224.0" y1="77.5" x2="211.7" y2="89.1"/><line x1="167.3" y1="133.9" x2="156.9" y2="155.6"/><line x1="232.7" y1="133.9" x2="243.1" y2="155.6"/>
</g>
<g stroke-width="1.3" fill="none">
<circle cx="200" cy="100" r="14"/><circle cx="140" cy="50" r="14"/><circle cx="260" cy="50" r="14"/><circle cx="150" cy="170" r="14"/><circle cx="250" cy="170" r="14"/>
</g>
<g stroke-width="1.2" fill="currentColor" fill-opacity="0.15">
<circle cx="172" cy="124" r="9"/><circle cx="228" cy="124" r="9"/><circle cx="168" cy="70" r="9"/><circle cx="112" cy="38" r="9"/>
<circle cx="232" cy="70" r="9"/><circle cx="288" cy="38" r="9"/><circle cx="128" cy="192" r="9"/><circle cx="172" cy="192" r="9"/>
<circle cx="228" cy="192" r="9"/><circle cx="272" cy="192" r="9"/>
</g>
<g stroke="none" text-anchor="middle" font-weight="bold">
<text x="200" y="105">O</text><text x="140" y="55">O</text><text x="260" y="55">O</text><text x="150" y="175">O</text><text x="250" y="175">O</text>
</g>
<g stroke="none" text-anchor="middle" font-size="10">
<text x="172" y="128">H</text><text x="228" y="128">H</text><text x="168" y="74">H</text><text x="112" y="42">H</text>
<text x="232" y="74">H</text><text x="288" y="42">H</text><text x="128" y="196">H</text><text x="172" y="196">H</text>
<text x="228" y="196">H</text><text x="272" y="196">H</text>
</g>
<g stroke="none" font-size="12">
<text x="222" y="104">δ−</text><text x="158" y="128" text-anchor="end">δ+</text><text x="242" y="128">δ+</text>
</g>
<line x1="40" y1="222" x2="72" y2="222" stroke-width="2"/>
<line x1="40" y1="242" x2="72" y2="242" stroke-width="1.5" stroke-dasharray="4 3"/>
<g stroke="none" font-size="11.5"><text x="80" y="226">liên kết cộng hoá trị (trong một phân tử)</text><text x="80" y="246">liên kết hydrogen (giữa các phân tử)</text></g>
</svg>`;

export default {
  title: "Các nguyên tố hoá học và nước",
  goals: [
    r`Nêu được các nguyên tố hoá học chủ yếu của tế bào; phân biệt nguyên tố đa lượng với vi lượng và nêu vai trò của chúng.`,
    r`Giải thích được vì sao carbon là nguyên tố quan trọng trong việc tạo nên các phân tử hữu cơ.`,
    r`Giải thích được tính phân cực, liên kết hydrogen của nước và vai trò của nước đối với tế bào.`,
  ],
  blocks: [
    { type: "heading", text: "Các nguyên tố hoá học trong tế bào" },
    {
      type: "text",
      text: r`Trong khoảng 90 nguyên tố có trong tự nhiên, chỉ khoảng 20 đến 25 nguyên tố cần cho sự sống. Bốn nguyên tố C, H, O, N chiếm khoảng 96% khối lượng cơ thể sống, vì chúng là thành phần chính của nước và các chất hữu cơ.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Tiêu chí", "Ví dụ", "Vai trò chính"],
        rows: [
          ["Đa lượng", "Lớn hơn 0,01% khối lượng chất khô", "C, H, O, N, P, K, S, Ca, Mg", "Cấu tạo nên các chất hữu cơ và cấu trúc tế bào"],
          ["Vi lượng", "Nhỏ hơn 0,01% khối lượng chất khô", "Fe, Cu, Zn, Mn, Mo, B, I", "Thành phần của enzyme, vitamin, hormone; tham gia điều tiết hoạt động sống"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`N có trong mọi protein và nucleic acid; P có trong DNA, RNA, ATP và phospholipid của màng.`,
        r`Mg là thành phần của diệp lục: cây thiếu Mg thì lá vàng, quang hợp kém.`,
        r`Ca tham gia cấu tạo xương, răng; Fe có trong hemoglobin của hồng cầu: thiếu Fe gây thiếu máu.`,
        r`I là thành phần hormone tuyến giáp: thiếu I gây bướu cổ, vì vậy muối ăn được bổ sung iodine.`,
      ],
    },
    {
      type: "key",
      title: "Vi lượng: cần ít nhưng không thể thiếu",
      text: r`Nguyên tố vi lượng chỉ cần một lượng rất nhỏ, nhưng thiếu chúng thì nhiều enzyme không hoạt động, cơ thể sinh bệnh. "Vi lượng" nói về lượng chứa, không nói về mức độ quan trọng.`,
    },
    { type: "heading", text: "Vì sao carbon quan trọng?" },
    {
      type: "text",
      text: r`Nguyên tử carbon có 4 electron ở lớp ngoài cùng nên tạo được 4 liên kết cộng hoá trị với các nguyên tử khác (C, H, O, N...). Các nguyên tử carbon nối với nhau thành mạch thẳng, mạch nhánh hoặc mạch vòng, làm "bộ khung" cho mọi phân tử hữu cơ: carbohydrate, lipid, protein, nucleic acid. Nhờ vậy có vô số phân tử hữu cơ khác nhau.`,
    },
    { type: "heading", text: "Cấu trúc của phân tử nước" },
    {
      type: "text",
      text: r`Một phân tử nước ($\mathrm{H_2O}$) gồm một nguyên tử O liên kết cộng hoá trị với hai nguyên tử H. Nguyên tử O hút cặp electron dùng chung mạnh hơn H, nên đầu O mang điện tích âm một phần ($\delta^-$), hai đầu H mang điện tích dương một phần ($\delta^+$). Nước là phân tử phân cực.`,
    },
    {
      type: "figure",
      svg: nnNuoc,
      caption: r`Đầu H ($\delta^+$) của phân tử này hút đầu O ($\delta^-$) của phân tử bên cạnh, tạo liên kết hydrogen. Mỗi phân tử nước liên kết hydrogen được với tối đa 4 phân tử khác.`,
    },
    {
      type: "key",
      title: "Liên kết hydrogen",
      text: r`Là lực hút yếu giữa nguyên tử H ($\delta^+$) của một phân tử và nguyên tử O ($\delta^-$) của phân tử khác. Mỗi liên kết hydrogen yếu và dễ đứt, nhưng có rất nhiều liên kết nên chúng tạo cho nước những tính chất đặc biệt.`,
    },
    {
      type: "table",
      table: {
        head: ["Tính chất", "Nguyên nhân", "Ý nghĩa với sự sống"],
        rows: [
          ["Là dung môi tốt", "Phân tử phân cực hút các ion và chất phân cực", "Hoà tan và vận chuyển các chất (máu, dịch mạch cây); là môi trường cho phản ứng"],
          ["Nhiệt dung riêng cao", "Phải phá nhiều liên kết hydrogen mới làm nước nóng lên", "Nhiệt độ tế bào, cơ thể và nơi sống dưới nước ít biến động"],
          ["Nhiệt bay hơi cao", "Phân tử muốn bay hơi phải phá hết liên kết hydrogen", "Ra mồ hôi, thoát hơi nước ở lá giúp làm mát"],
          ["Liên kết và bám dính tốt", "Các phân tử nước hút nhau và hút thành mạch", "Cột nước liên tục trong mạch gỗ; côn trùng nhỏ đi được trên mặt nước"],
          ["Nước đá nhẹ hơn nước lỏng", "Khi đóng băng, liên kết hydrogen xếp các phân tử thành mạng thưa", "Băng nổi trên mặt, giữ ấm lớp nước bên dưới cho sinh vật sống qua mùa đông"],
        ],
      },
    },
    { type: "heading", text: "Vai trò của nước đối với tế bào" },
    {
      type: "list",
      items: [
        r`Là thành phần chủ yếu: nước thường chiếm khoảng 70 – 90% khối lượng tế bào.`,
        r`Là dung môi và môi trường cho hầu hết các phản ứng hoá học trong tế bào.`,
        r`Là nguyên liệu của nhiều phản ứng: quang hợp, các phản ứng thuỷ phân (phân giải tinh bột, protein).`,
        r`Góp phần điều hoà nhiệt độ của tế bào và cơ thể.`,
      ],
    },
    {
      type: "example",
      q: r`Một mẫu lá tươi nặng $250$ g, sấy khô hoàn toàn còn $40$ g. Phân tích chất khô thấy có $0{,}8$ g Ca và $2{,}4$ mg Zn. Tính phần trăm nước trong lá; Ca và Zn là nguyên tố đa lượng hay vi lượng?`,
      steps: [
        r`Khối lượng nước: $250 - 40 = 210$ g. Phần trăm nước: $\dfrac{210}{250} = 0{,}84 = 84\%$.`,
        r`Ca: $\dfrac{0{,}8}{40} = 0{,}02 = 2\%$ khối lượng chất khô, lớn hơn $0{,}01\%$, nên Ca là đa lượng.`,
        r`Zn: $2{,}4$ mg $= 0{,}0024$ g; $\dfrac{0{,}0024}{40} = 0{,}00006 = 0{,}006\%$, nhỏ hơn $0{,}01\%$, nên Zn là vi lượng.`,
        r`Vậy lá chứa $84\%$ nước; Ca là nguyên tố đa lượng, Zn là nguyên tố vi lượng.`,
      ],
    },
    {
      type: "example",
      q: r`Vì sao không nên để rau, quả tươi trong ngăn đá tủ lạnh? Rã đông xong, rau bị nhũn.`,
      steps: [
        r`Tế bào rau chứa rất nhiều nước.`,
        r`Ở ngăn đá, nước trong tế bào đóng băng. Nước đá có cấu trúc mạng thưa nên thể tích tăng, tạo các tinh thể đá.`,
        r`Tinh thể đá chọc thủng, phá vỡ màng và các cấu trúc của tế bào.`,
        r`Khi rã đông, chất trong tế bào chảy ra ngoài, rau mất độ căng và bị nhũn. Vì vậy rau quả tươi nên để ở ngăn mát.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đa lượng hay vi lượng tính theo khối lượng chất khô, không phải khối lượng tươi.`,
        r`Vi lượng không có nghĩa là ít quan trọng. Thiếu iodine vẫn gây bướu cổ dù cơ thể chỉ cần rất ít.`,
        r`Liên kết giữa O và H trong một phân tử nước là liên kết cộng hoá trị. Liên kết hydrogen là liên kết giữa các phân tử với nhau.`,
        r`Nước hoà tan tốt chất phân cực và ion (muối, đường) nhưng không hoà tan lipid (dầu, mỡ).`,
        r`Nhiệt dung riêng cao nghĩa là nước nóng lên và nguội đi chậm, không phải nóng lên nhanh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhóm nào chỉ gồm các nguyên tố vi lượng?`,
      options: [r`C, H, O, N.`, r`Ca, P, K, S.`, r`Fe, Zn, Cu, Mo.`, r`N, Mg, Fe, I.`],
      answer: 2,
      explain: r`Fe, Zn, Cu, Mo đều là vi lượng. Các nhóm còn lại có nguyên tố đa lượng: C, H, O, N, Ca, P, K, S, Mg.`,
    },
    {
      kind: "choice",
      q: r`Tính chất nào của nước giúp nhiệt độ trong cơ thể và trong ao hồ ít thay đổi khi nhiệt độ không khí thay đổi?`,
      options: [r`Nhiệt dung riêng cao.`, r`Là dung môi tốt.`, r`Nước đá nhẹ hơn nước lỏng.`, r`Có sức căng bề mặt lớn.`],
      answer: 0,
      explain: r`Nhiệt dung riêng cao: muốn tăng nhiệt độ của nước phải cung cấp nhiều năng lượng để phá liên kết hydrogen, nên nước nóng lên và nguội đi chậm, giữ nhiệt độ ổn định.`,
    },
    {
      kind: "tf",
      q: r`Một học sinh đun $100$ g nước và $100$ g dầu ăn, ban đầu cùng ở 25 °C, bằng hai bếp giống nhau trong 2 phút. Nhiệt độ nước tăng thêm 8 °C, nhiệt độ dầu tăng thêm 17 °C.`,
      statements: [
        {
          text: r`Cần nhiều năng lượng hơn để làm nước nóng thêm 1 °C so với cùng khối lượng dầu.`,
          answer: true,
          explain: r`Đúng. Cùng nhiệt lượng nhận được nhưng nước chỉ tăng 8 °C, dầu tăng 17 °C, nên mỗi độ tăng của nước tốn nhiều năng lượng hơn.`,
        },
        {
          text: r`Nguyên nhân là một phần năng lượng phải dùng để phá vỡ liên kết hydrogen giữa các phân tử nước.`,
          answer: true,
          explain: r`Đúng. Đó là lí do nước có nhiệt dung riêng cao.`,
        },
        {
          text: r`Liên kết hydrogen là liên kết giữa nguyên tử O và nguyên tử H trong cùng một phân tử nước.`,
          answer: false,
          explain: r`Sai. O và H trong một phân tử nối nhau bằng liên kết cộng hoá trị. Liên kết hydrogen hình thành giữa H của phân tử này với O của phân tử khác.`,
        },
        {
          text: r`Từ kết quả này suy ra cơ thể chứa nhiều nước sẽ thay đổi nhiệt độ nhanh hơn khi môi trường thay đổi.`,
          answer: false,
          explain: r`Sai. Nước nóng lên chậm, nên cơ thể chứa nhiều nước thay đổi nhiệt độ chậm hơn, giúp thân nhiệt ổn định.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quả dưa chuột nặng $300$ g, sấy khô hoàn toàn còn lại $12$ g. Nước chiếm bao nhiêu phần trăm khối lượng quả? (Viết số nguyên.)`,
      answer: "96",
      steps: [
        r`Khối lượng nước: $300 - 12 = 288$ g.`,
        r`Tỉ lệ nước: $\dfrac{288}{300} = 0{,}96$.`,
        r`Nước chiếm $96\%$. Đáp số: $96$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một cây có khối lượng tươi $2$ kg, trong đó nước chiếm $85\%$. Nitrogen chiếm $1{,}5\%$ khối lượng chất khô. Khối lượng nitrogen trong cây là bao nhiêu gam? (Viết số thập phân, làm tròn đến hàng phần mười.)`,
      answer: "4,5",
      steps: [
        r`Đổi: $2$ kg $= 2000$ g.`,
        r`Chất khô chiếm $100\% - 85\% = 15\%$: $0{,}15 \cdot 2000 = 300$ g.`,
        r`Nitrogen: $0{,}015 \cdot 300 = 4{,}5$ g.`,
        r`Đáp số: $4{,}5$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Carbon là nguyên tố đặc biệt quan trọng trong việc tạo nên đa dạng các phân tử hữu cơ chủ yếu vì`,
      options: [
        r`carbon chiếm tỉ lệ khối lượng lớn nhất trong tế bào.`,
        r`nguyên tử carbon tạo được 4 liên kết cộng hoá trị, nối nhau thành mạch thẳng, nhánh, vòng.`,
        r`carbon là nguyên tố vi lượng nên rất cần thiết.`,
        r`carbon tạo liên kết hydrogen với nước.`,
      ],
      answer: 1,
      explain: r`Với 4 electron lớp ngoài, carbon tạo 4 liên kết cộng hoá trị và các nguyên tử carbon nối với nhau thành nhiều kiểu mạch, làm bộ khung cho vô số phân tử hữu cơ. Nguyên tố chiếm tỉ lệ khối lượng lớn nhất trong tế bào là O (vì có nhiều nước), không phải C.`,
    },
  ],
};
