// Sinh học 11, chương 1 (Trao đổi chất và chuyển hoá năng lượng ở thực vật): Khái quát về trao đổi chất và chuyển hoá năng lượng ở sinh vật.
const r = String.raw;

const stages = `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="kq-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="10" y="20" width="120" height="44" rx="6"/><rect x="220" y="20" width="170" height="44" rx="6"/><rect x="245" y="120" width="120" height="44" rx="6"/><rect x="10" y="120" width="150" height="52" rx="6"/></g>
<g stroke="none" text-anchor="middle"><text x="70" y="39">Quang năng</text><text x="70" y="55" font-size="11">(ánh sáng)</text>
<text x="305" y="39">Hoá năng trong</text><text x="305" y="55">chất hữu cơ</text>
<text x="305" y="147" font-weight="bold">ATP</text>
<text x="85" y="138">Hoạt động sống</text><text x="85" y="153" font-size="11">vận động, vận chuyển,</text><text x="85" y="166" font-size="11">tổng hợp chất</text></g>
<g stroke-width="1.4" marker-end="url(#kq-arr)"><line x1="132" y1="42" x2="216" y2="42"/><line x1="305" y1="66" x2="305" y2="116"/><line x1="243" y1="142" x2="164" y2="142"/>
<line x1="305" y1="166" x2="305" y2="196"/><line x1="85" y1="174" x2="85" y2="196"/></g>
<g stroke="none" font-size="11"><text x="174" y="35" text-anchor="middle">1. Tổng hợp</text><text x="312" y="96">2. Phân giải</text><text x="204" y="134" text-anchor="middle">3. Huy động</text>
<text x="305" y="212" text-anchor="middle">nhiệt</text><text x="85" y="212" text-anchor="middle">nhiệt</text></g>
</svg>`;

export default {
  title: "Khái quát về trao đổi chất và chuyển hoá năng lượng ở sinh vật",
  goals: [
    r`Nêu được vai trò của trao đổi chất và chuyển hoá năng lượng đối với sinh vật.`,
    r`Mô tả được ba giai đoạn chuyển hoá năng lượng: tổng hợp, phân giải và huy động năng lượng.`,
    r`Phân biệt được sinh vật tự dưỡng (quang tự dưỡng, hoá tự dưỡng) và dị dưỡng; nêu được mối liên hệ giữa trao đổi chất ở cấp tế bào và cấp cơ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Trao đổi chất và chuyển hoá năng lượng là gì?" },
    {
      type: "text",
      text: r`Mọi sinh vật đều là hệ mở: chúng liên tục lấy chất và năng lượng từ môi trường, biến đổi chúng trong cơ thể, rồi thải chất thải và nhiệt ra ngoài. Trao đổi chất và chuyển hoá năng lượng luôn đi cùng nhau: chất hữu cơ được tạo ra thì năng lượng được tích luỹ, chất hữu cơ bị phân giải thì năng lượng được giải phóng.`,
    },
    {
      type: "list",
      items: [
        r`Cung cấp nguyên liệu để xây dựng tế bào và cơ thể, giúp sinh vật sinh trưởng, phát triển.`,
        r`Cung cấp năng lượng (chủ yếu dưới dạng ATP) cho mọi hoạt động sống: vận động, vận chuyển chất, tổng hợp chất, sinh sản...`,
        r`Giúp sinh vật thích nghi với môi trường và giữ ổn định môi trường trong cơ thể. Khi trao đổi chất ngừng, sinh vật chết.`,
      ],
    },
    {
      type: "key",
      title: "Dấu hiệu đặc trưng của trao đổi chất",
      text: r`Thu nhận chất từ môi trường; vận chuyển chất; biến đổi chất (tổng hợp và tích luỹ năng lượng, phân giải và giải phóng năng lượng); đào thải chất thải ra môi trường; tất cả đều được điều hoà.`,
    },
    { type: "heading", text: "Ba giai đoạn chuyển hoá năng lượng trong sinh giới" },
    {
      type: "figure",
      svg: stages,
      caption: r`Năng lượng đi từ ánh sáng vào chất hữu cơ, sang ATP rồi được dùng cho hoạt động sống. Ở mỗi bước, một phần năng lượng thoát ra dưới dạng nhiệt.`,
    },
    {
      type: "list",
      items: [
        r`Tổng hợp: sinh vật quang hợp dùng quang năng biến $\mathrm{CO_2}$ và $\mathrm{H_2O}$ thành chất hữu cơ. Quang năng được chuyển thành hoá năng tích trong liên kết hoá học.`,
        r`Phân giải: hô hấp tế bào phân giải chất hữu cơ, giải phóng năng lượng và tích một phần vào ATP, phần còn lại toả ra dưới dạng nhiệt.`,
        r`Huy động: ATP được dùng cho các hoạt động sống như co cơ, vận chuyển chủ động, tổng hợp protein. Cuối cùng năng lượng cũng biến thành nhiệt.`,
      ],
    },
    {
      type: "key",
      title: "ATP là đồng tiền năng lượng của tế bào",
      text: r`Năng lượng trong chất hữu cơ không được dùng trực tiếp mà phải chuyển sang ATP. Tế bào dùng ATP cho hoạt động, rồi tái tạo ATP từ ADP và phosphate nhờ hô hấp.`,
    },
    {
      type: "example",
      q: r`Phương trình tổng quát của quang hợp: $\mathrm{6CO_2 + 12H_2O \to C_6H_{12}O_6 + 6O_2 + 6H_2O}$. Để tạo ra $45$ g glucose, cây giải phóng bao nhiêu gam $\mathrm{O_2}$? Cho $\mathrm{C = 12}$, $\mathrm{H = 1}$, $\mathrm{O = 16}$.`,
      steps: [
        r`Khối lượng mol glucose: $6 \cdot 12 + 12 \cdot 1 + 6 \cdot 16 = 180$ g/mol.`,
        r`Số mol glucose: $45 : 180 = 0{,}25$ mol.`,
        r`Theo phương trình, 1 mol glucose ứng với 6 mol $\mathrm{O_2}$, nên số mol $\mathrm{O_2}$ là $0{,}25 \cdot 6 = 1{,}5$ mol.`,
        r`Khối lượng $\mathrm{O_2}$: $1{,}5 \cdot 32 = 48$ g.`,
      ],
    },
    { type: "heading", text: "Các phương thức trao đổi chất" },
    {
      type: "table",
      table: {
        head: ["Phương thức", "Nguồn năng lượng và nguồn carbon", "Ví dụ"],
        rows: [
          ["Quang tự dưỡng", r`Năng lượng ánh sáng; carbon từ $\mathrm{CO_2}$`, "Thực vật, tảo, vi khuẩn lam"],
          ["Hoá tự dưỡng", r`Năng lượng từ phản ứng oxi hoá chất vô cơ; carbon từ $\mathrm{CO_2}$`, "Vi khuẩn nitrate hoá, vi khuẩn oxi hoá lưu huỳnh"],
          ["Dị dưỡng", "Lấy chất hữu cơ có sẵn từ sinh vật khác làm nguồn năng lượng và nguồn carbon", "Động vật, nấm, phần lớn vi khuẩn"],
        ],
      },
    },
    {
      type: "text",
      text: r`Sinh vật tự dưỡng là sinh vật sản xuất: chúng đưa năng lượng và carbon vào sinh giới. Sinh vật dị dưỡng sống nhờ chất hữu cơ do sinh vật tự dưỡng tạo ra.`,
    },
    { type: "heading", text: "Trao đổi chất ở cấp tế bào và cấp cơ thể" },
    {
      type: "text",
      text: r`Cơ thể lấy chất từ môi trường (ví dụ rễ hút nước và khoáng, lá lấy $\mathrm{CO_2}$), rồi vận chuyển đến từng tế bào. Tế bào dùng các chất đó để tổng hợp và phân giải, rồi thải chất thải ra dịch cơ thể để cơ thể đưa ra ngoài. Trao đổi chất ở cấp cơ thể cung cấp nguyên liệu cho tế bào; trao đổi chất ở tế bào là nơi chất và năng lượng thực sự được biến đổi. Hai cấp gắn bó chặt chẽ, một cấp rối loạn thì cấp kia cũng rối loạn.`,
    },
    {
      type: "example",
      q: r`Một cây lúa được trồng trong chậu đất. Hãy chỉ ra các dấu hiệu trao đổi chất ở cây lúa và cho biết cây lúa thuộc phương thức trao đổi chất nào.`,
      steps: [
        r`Thu nhận: rễ hút nước và ion khoáng; lá nhận $\mathrm{CO_2}$ và ánh sáng.`,
        r`Vận chuyển: nước, khoáng đi lên lá theo mạch gỗ; đường đi từ lá đến các cơ quan theo mạch rây.`,
        r`Biến đổi: lá quang hợp tạo chất hữu cơ; mọi tế bào hô hấp tạo ATP.`,
        r`Đào thải: thải $\mathrm{O_2}$ (ban ngày), $\mathrm{CO_2}$, hơi nước và nhiệt.`,
        r`Cây lúa lấy năng lượng từ ánh sáng và carbon từ $\mathrm{CO_2}$, nên là sinh vật quang tự dưỡng.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Cây xanh không chỉ quang hợp. Cây hô hấp suốt ngày đêm; ban ngày quang hợp thường mạnh hơn nên ta chỉ thấy cây thải $\mathrm{O_2}$.`,
        r`Năng lượng không quay vòng: nhiệt toả ra không được sinh vật dùng lại để tổng hợp chất. Chỉ vật chất mới quay vòng.`,
        r`Hoá tự dưỡng vẫn là tự dưỡng: vi khuẩn nitrate hoá tự tổng hợp chất hữu cơ từ $\mathrm{CO_2}$, chỉ khác là dùng năng lượng hoá học thay cho ánh sáng.`,
        r`Năng lượng hoạt động sống lấy trực tiếp từ ATP, không lấy trực tiếp từ glucose.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Sinh vật nào sau đây có phương thức hoá tự dưỡng?`,
      options: [r`Cây lúa.`, r`Vi khuẩn nitrate hoá.`, r`Nấm men.`, r`Con bò.`],
      answer: 1,
      explain: r`Vi khuẩn nitrate hoá lấy năng lượng từ phản ứng oxi hoá $\mathrm{NH_4^+}$, $\mathrm{NO_2^-}$ và lấy carbon từ $\mathrm{CO_2}$. Cây lúa là quang tự dưỡng; nấm men và bò là dị dưỡng.`,
    },
    {
      kind: "choice",
      q: r`Giai đoạn nào biến hoá năng trong chất hữu cơ thành năng lượng tích trong ATP?`,
      options: [r`Tổng hợp.`, r`Huy động năng lượng.`, r`Phân giải.`, r`Thu nhận chất.`],
      answer: 2,
      explain: r`Phân giải (hô hấp tế bào) bẻ gãy chất hữu cơ, một phần năng lượng giải phóng được tích vào ATP. Tổng hợp là chuyển quang năng thành hoá năng; huy động là dùng ATP cho hoạt động sống.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về mối quan hệ giữa trao đổi chất ở cấp cơ thể và cấp tế bào?`,
      options: [
        r`Cơ thể lấy chất từ môi trường và đưa đến tế bào; tế bào biến đổi chất, thải chất thải để cơ thể đưa ra ngoài.`,
        r`Tế bào lấy chất trực tiếp từ môi trường bên ngoài, không cần cơ thể.`,
        r`Trao đổi chất chỉ diễn ra ở cấp cơ thể, tế bào không biến đổi chất.`,
        r`Hai cấp hoạt động độc lập, rối loạn ở cấp này không ảnh hưởng cấp kia.`,
      ],
      answer: 0,
      explain: r`Ở sinh vật đa bào, phần lớn tế bào không tiếp xúc trực tiếp với môi trường ngoài. Cơ thể thu nhận và vận chuyển chất đến tế bào, tế bào là nơi tổng hợp và phân giải. Hai cấp phụ thuộc nhau.`,
    },
    {
      kind: "tf",
      q: r`Một bạn đặt chậu cây trong bình thuỷ tinh kín, đo nồng độ $\mathrm{CO_2}$ trong bình. Khi chiếu sáng mạnh, nồng độ $\mathrm{CO_2}$ giảm dần. Khi để trong tối, nồng độ $\mathrm{CO_2}$ tăng dần.`,
      statements: [
        {
          text: r`Khi được chiếu sáng, cây chỉ quang hợp mà không hô hấp.`,
          answer: false,
          explain: r`Cây vẫn hô hấp khi có ánh sáng. $\mathrm{CO_2}$ giảm vì lượng cây hấp thụ cho quang hợp lớn hơn lượng thải ra do hô hấp.`,
        },
        {
          text: r`Trong tối, $\mathrm{CO_2}$ tăng do cây hô hấp mà không quang hợp.`,
          answer: true,
          explain: r`Không có ánh sáng thì không có quang hợp; hô hấp vẫn thải $\mathrm{CO_2}$ nên nồng độ tăng.`,
        },
        {
          text: r`Khi được chiếu sáng, một phần quang năng được chuyển thành hoá năng trong chất hữu cơ.`,
          answer: true,
          explain: r`Đây là giai đoạn tổng hợp: quang hợp chuyển quang năng thành hoá năng tích trong chất hữu cơ.`,
        },
        {
          text: r`Nhiệt do hô hấp toả ra trong tối được cây dùng lại để quang hợp khi có ánh sáng.`,
          answer: false,
          explain: r`Nhiệt toả ra môi trường và không được dùng lại để tổng hợp chất. Quang hợp chỉ dùng năng lượng ánh sáng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Theo phương trình $\mathrm{6CO_2 + 12H_2O \to C_6H_{12}O_6 + 6O_2 + 6H_2O}$, để tổng hợp $90$ g glucose, cây cần hấp thụ bao nhiêu gam $\mathrm{CO_2}$? Cho $\mathrm{C = 12}$, $\mathrm{H = 1}$, $\mathrm{O = 16}$. (Viết số nguyên.)`,
      answer: "132",
      steps: [
        r`Số mol glucose: $90 : 180 = 0{,}5$ mol.`,
        r`Số mol $\mathrm{CO_2}$ cần: $0{,}5 \cdot 6 = 3$ mol.`,
        r`Khối lượng $\mathrm{CO_2}$: $3 \cdot 44 = 132$ g.`,
      ],
    },
  ],
};
