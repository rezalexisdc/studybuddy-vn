// Sinh học 10, chương 3 (Cấu trúc tế bào): Ti thể và lục lạp.
const r = String.raw;

const tlOrganelles = `<svg viewBox="0 0 400 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="100" y="20">Ti thể</text><text x="300" y="20">Lục lạp</text></g>
<g fill="none" stroke-width="1.3">
<ellipse cx="100" cy="105" rx="88" ry="52"/><ellipse cx="100" cy="105" rx="80" ry="44"/>
<path d="M37 77 V111 h6 V77"/><path d="M97 62 V101 h6 V62"/><path d="M157 77 V111 h6 V77"/>
<path d="M67 146 V108 h6 V146"/><path d="M127 146 V108 h6 V146"/>
<circle cx="85" cy="128" r="6"/>
<ellipse cx="300" cy="105" rx="90" ry="52"/><ellipse cx="300" cy="105" rx="83" ry="45"/>
<rect x="238" y="92" width="24" height="6"/><rect x="238" y="99" width="24" height="6"/><rect x="238" y="106" width="24" height="6"/><rect x="238" y="113" width="24" height="6"/>
<rect x="288" y="88" width="24" height="6"/><rect x="288" y="95" width="24" height="6"/><rect x="288" y="102" width="24" height="6"/><rect x="288" y="109" width="24" height="6"/><rect x="288" y="116" width="24" height="6"/>
<rect x="338" y="92" width="24" height="6"/><rect x="338" y="99" width="24" height="6"/><rect x="338" y="106" width="24" height="6"/><rect x="338" y="113" width="24" height="6"/>
<line x1="262" y1="102" x2="288" y2="112"/><line x1="312" y1="98" x2="338" y2="109"/>
<circle cx="328" cy="138" r="6"/>
<line x1="38" y1="170" x2="38" y2="142"/><line x1="100" y1="190" x2="127" y2="135"/><line x1="160" y1="170" x2="148" y2="125"/>
<line x1="228" y1="170" x2="240" y2="140"/><line x1="300" y1="190" x2="300" y2="123"/><line x1="368" y1="170" x2="350" y2="132"/>
</g>
<g stroke="none"><circle cx="55" cy="122" r="2.2"/><circle cx="115" cy="122" r="2.2"/><circle cx="145" cy="92" r="2.2"/><circle cx="270" cy="132" r="2.2"/><circle cx="345" cy="80" r="2.2"/><circle cx="260" cy="80" r="2.2"/></g>
<g stroke="none" text-anchor="middle">
<text x="36" y="182">Màng ngoài</text><text x="100" y="202">Mào (màng trong gấp nếp)</text><text x="166" y="182">Chất nền</text>
<text x="226" y="182">Màng kép</text><text x="300" y="202">Grana (chồng thylakoid)</text><text x="370" y="182">Chất nền</text>
</g>
</svg>`;

export default {
  title: "Ti thể và lục lạp",
  goals: [
    r`Trình bày được cấu tạo và chức năng của ti thể và lục lạp.`,
    r`So sánh được ti thể với lục lạp và liên hệ số lượng ti thể với mức hoạt động của tế bào.`,
    r`Nêu được các bằng chứng ủng hộ giả thuyết nội cộng sinh về nguồn gốc ti thể và lục lạp.`,
  ],
  blocks: [
    { type: "heading", text: "Hai bào quan chuyển hoá năng lượng" },
    {
      type: "text",
      text: r`Ti thể và lục lạp đều có màng kép, có DNA dạng vòng và ribosome riêng. Ti thể chuyển năng lượng trong chất hữu cơ thành năng lượng trong ATP (hô hấp tế bào). Lục lạp chuyển năng lượng ánh sáng thành năng lượng hoá học trong chất hữu cơ (quang hợp).`,
    },
    {
      type: "figure",
      svg: tlOrganelles,
      caption: r`Ti thể: màng trong gấp nếp thành mào. Lục lạp: các túi thylakoid xếp chồng thành grana, nằm trong chất nền (stroma). Cả hai đều có DNA vòng (hình tròn nhỏ) và ribosome (chấm).`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Ti thể", "Lục lạp"],
        rows: [
          ["Có ở", "Hầu hết tế bào nhân thực (động vật, thực vật, nấm...)", "Tế bào quang hợp của thực vật và tảo"],
          ["Màng", "Màng kép; màng trong gấp nếp thành mào, chứa chuỗi truyền electron và enzyme tổng hợp ATP", "Màng kép trơn; bên trong có hệ thylakoid, màng thylakoid chứa sắc tố và chuỗi truyền electron"],
          ["Chất nền", "Chứa enzyme của chu trình Krebs, DNA, ribosome", "Stroma chứa enzyme của chu trình Calvin, DNA, ribosome"],
          ["Chức năng", "Hô hấp tế bào, tạo phần lớn ATP cho tế bào", r`Quang hợp, tổng hợp chất hữu cơ từ $\mathrm{CO_2}$ và nước`],
        ],
      },
    },
    {
      type: "key",
      title: "Cấu trúc phù hợp chức năng",
      text: r`Màng trong ti thể gấp nếp làm tăng diện tích chứa enzyme hô hấp. Thylakoid xếp chồng thành grana làm tăng diện tích chứa sắc tố hấp thụ ánh sáng. Tế bào hoạt động càng mạnh (cơ tim, cơ xương, gan, tinh trùng) càng có nhiều ti thể.`,
    },
    {
      type: "example",
      q: r`Trong một tế bào lá, phân tử $\mathrm{CO_2}$ sinh ra ở chất nền ti thể khuếch tán sang chất nền lục lạp để được dùng cho quang hợp. Nó phải đi qua bao nhiêu màng? Bao nhiêu lớp phospholipid?`,
      steps: [
        r`Ra khỏi ti thể: qua màng trong rồi màng ngoài ti thể, tức 2 màng.`,
        r`Vào lục lạp: qua màng ngoài rồi màng trong lục lạp, tức 2 màng.`,
        r`Không cần đi qua màng sinh chất vì ti thể và lục lạp ở cùng một tế bào.`,
        r`Tổng: $2 + 2 = 4$ màng; mỗi màng là một lớp kép phospholipid, nên có $4 \cdot 2 = 8$ lớp phospholipid.`,
      ],
    },
    { type: "heading", text: "Nguồn gốc: giả thuyết nội cộng sinh" },
    {
      type: "text",
      text: r`Giả thuyết cho rằng ti thể bắt nguồn từ vi khuẩn hiếu khí, lục lạp bắt nguồn từ vi khuẩn lam, bị một tế bào lớn hơn nuốt vào nhưng không tiêu hoá, rồi sống cộng sinh lâu dài bên trong.`,
    },
    {
      type: "list",
      items: [
        r`Có màng kép: màng trong giống màng vi khuẩn, màng ngoài giống màng của tế bào chủ khi "nuốt".`,
        r`Có DNA dạng vòng, trần, giống DNA vi khuẩn.`,
        r`Có ribosome riêng, kích thước giống ribosome vi khuẩn.`,
        r`Tự nhân lên bằng cách phân đôi, độc lập với sự phân chia của tế bào; kích thước gần bằng vi khuẩn.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Tế bào thực vật có cả ti thể và lục lạp. Cây cần ti thể để hô hấp cả ngày lẫn đêm.`,
        r`Tế bào rễ, tế bào cánh hoa không có lục lạp dù là tế bào thực vật.`,
        r`Sắc tố quang hợp nằm trên màng thylakoid, không nằm trong chất nền.`,
        r`Mào là nếp gấp của màng trong ti thể, không phải của màng ngoài.`,
        r`Ti thể và lục lạp có DNA riêng nhưng phần lớn protein của chúng vẫn do gene trong nhân quy định.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chuỗi truyền electron và enzyme tổng hợp ATP của ti thể nằm ở`,
      options: [r`màng ngoài ti thể.`, r`màng trong ti thể.`, r`chất nền ti thể.`, r`khoảng giữa hai màng.`],
      answer: 1,
      explain: r`Màng trong ti thể gấp nếp thành mào, chứa chuỗi truyền electron và enzyme tổng hợp ATP. Chất nền chứa enzyme chu trình Krebs.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào sau đây ủng hộ giả thuyết ti thể có nguồn gốc từ vi khuẩn?`,
      options: [
        r`Ti thể có ở mọi tế bào nhân thực.`,
        r`Ti thể có thể di chuyển trong tế bào chất.`,
        r`Ti thể tạo ra nhiều ATP.`,
        r`Ti thể có DNA dạng vòng và ribosome giống vi khuẩn.`,
      ],
      answer: 3,
      explain: r`DNA vòng và ribosome kiểu vi khuẩn (cùng màng kép, phân đôi) là bằng chứng của giả thuyết nội cộng sinh. Các đặc điểm còn lại không cho biết nguồn gốc.`,
    },
    {
      kind: "tf",
      q: r`Bảng sau cho số ti thể trung bình trong một tế bào ở một số loại tế bào người (số liệu ước lượng, làm tròn): tế bào cơ tim khoảng $5000$; tế bào gan khoảng $2000$; tế bào biểu bì da khoảng $300$; hồng cầu trưởng thành $0$.`,
      statements: [
        {
          text: r`Tế bào cơ tim có nhiều ti thể nhất vì cơ tim co bóp liên tục, cần rất nhiều ATP.`,
          answer: true,
          explain: r`Tim co bóp suốt đời, nên tế bào cơ tim cần nhiều ATP và có nhiều ti thể nhất trong bảng.`,
        },
        {
          text: r`Số ti thể ở tế bào gan gấp khoảng 4 lần tế bào biểu bì da.`,
          answer: false,
          explain: r`$2000 : 300 \approx 6{,}7$ lần, không phải 4 lần.`,
        },
        {
          text: r`Hồng cầu trưởng thành không có ti thể nên chỉ tạo ATP bằng đường phân trong tế bào chất.`,
          answer: true,
          explain: r`Không có ti thể thì không có chu trình Krebs và chuỗi truyền electron; hồng cầu tạo ATP bằng đường phân và lên men lactic, nhờ vậy không dùng hết oxygen mà nó chở.`,
        },
        {
          text: r`Có thể kết luận mọi tế bào trong cơ thể đều có số ti thể như nhau.`,
          answer: false,
          explain: r`Bảng cho thấy số ti thể rất khác nhau, tuỳ nhu cầu năng lượng của từng loại tế bào.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong lục lạp, các sắc tố hấp thụ ánh sáng nằm ở`,
      options: [r`màng ngoài lục lạp.`, r`chất nền (stroma).`, r`màng thylakoid.`, r`DNA của lục lạp.`],
      answer: 2,
      explain: r`Diệp lục và carotenoid gắn trên màng thylakoid, cùng với chuỗi truyền electron. Chất nền chứa enzyme của chu trình Calvin.`,
    },
    {
      kind: "short",
      q: r`Trong một tế bào lá, phân tử $\mathrm{O_2}$ được tạo ra trong xoang (lòng) thylakoid rồi đi vào chất nền ti thể của chính tế bào đó. Nó đi qua ít nhất bao nhiêu màng?`,
      answer: "5",
      steps: [
        r`Ra khỏi thylakoid: qua màng thylakoid, 1 màng.`,
        r`Ra khỏi lục lạp: qua màng trong và màng ngoài lục lạp, 2 màng.`,
        r`Vào ti thể: qua màng ngoài và màng trong ti thể, 2 màng.`,
        r`Tổng: $1 + 2 + 2 = 5$ màng.`,
      ],
    },
  ],
};
