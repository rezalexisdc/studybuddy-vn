// Sinh học 11, chương 5 (Sinh sản ở sinh vật): Sinh sản ở động vật.
const r = String.raw;

const ssdvGiaoTu = `<svg viewBox="0 0 390 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle" font-weight="bold" font-size="12"><text x="95" y="16">Phát sinh tinh trùng</text><text x="290" y="16">Phát sinh trứng</text></g>
<g stroke-width="0.8" stroke-dasharray="4 3" opacity="0.5"><line x1="192" y1="26" x2="192" y2="244"/></g>
<g fill="none" stroke-width="1.3"><circle cx="95" cy="48" r="15"/><circle cx="55" cy="104" r="11"/><circle cx="135" cy="104" r="11"/></g>
<g fill="none" stroke-width="1"><line x1="86" y1="61" x2="62" y2="92"/><line x1="104" y1="61" x2="128" y2="92"/>
<line x1="50" y1="115" x2="32" y2="150"/><line x1="60" y1="115" x2="74" y2="150"/><line x1="130" y1="115" x2="116" y2="150"/><line x1="140" y1="115" x2="158" y2="150"/></g>
<g stroke-width="1.2"><ellipse cx="30" cy="160" rx="5" ry="7"/><ellipse cx="74" cy="160" rx="5" ry="7"/><ellipse cx="116" cy="160" rx="5" ry="7"/><ellipse cx="158" cy="160" rx="5" ry="7"/></g>
<g fill="none" stroke-width="1"><path d="M30 167 q-4 8 0 14 q4 6 0 12"/><path d="M74 167 q-4 8 0 14 q4 6 0 12"/><path d="M116 167 q-4 8 0 14 q4 6 0 12"/><path d="M158 167 q-4 8 0 14 q4 6 0 12"/></g>
<g stroke="none" font-size="10"><text x="114" y="46">tinh bào bậc 1 (2n)</text><text x="114" y="58">ở ống sinh tinh</text>
<text x="4" y="78">giảm phân I</text><text x="95" y="136" text-anchor="middle" font-size="9">giảm phân II</text></g>
<g stroke="none" text-anchor="middle" font-size="10"><text x="95" y="216">4 tinh trùng (n),</text><text x="95" y="229">đều có khả năng thụ tinh</text></g>
<g fill="none" stroke-width="1.3"><circle cx="290" cy="48" r="17"/><circle cx="268" cy="106" r="15"/><circle cx="342" cy="96" r="5"/></g>
<circle cx="258" cy="166" r="16" fill="currentColor" opacity="0.3" stroke-width="1.3"/>
<g fill="none" stroke-width="1.3"><circle cx="300" cy="164" r="5"/><circle cx="334" cy="164" r="5"/><circle cx="360" cy="164" r="5"/></g>
<g fill="none" stroke-width="1"><line x1="282" y1="63" x2="272" y2="90"/><line x1="304" y1="58" x2="337" y2="91"/>
<line x1="264" y1="121" x2="260" y2="149"/><line x1="276" y1="119" x2="296" y2="158"/><line x1="340" y1="101" x2="335" y2="158"/><line x1="344" y1="101" x2="358" y2="158"/></g>
<g stroke="none" font-size="10"><text x="312" y="40">noãn bào</text><text x="312" y="52">bậc 1 (2n)</text>
<text x="352" y="112">thể cực</text></g>
<g stroke="none" text-anchor="middle" font-size="10"><text x="258" y="196">trứng (n)</text><text x="334" y="186">3 thể cực (n),</text><text x="334" y="198">tiêu biến</text>
<text x="290" y="216">1 trứng (n) có khả năng</text><text x="290" y="229">thụ tinh + 3 thể cực</text></g>
</svg>`;

export default {
  title: "Sinh sản ở động vật",
  goals: [
    r`Phân biệt được các hình thức sinh sản vô tính ở động vật: phân đôi, nảy chồi, phân mảnh, trinh sinh.`,
    r`Trình bày được các giai đoạn của sinh sản hữu tính, phân biệt thụ tinh ngoài và thụ tinh trong, đẻ trứng và đẻ con.`,
    r`Tính được số giao tử, số nhiễm sắc thể và hiệu suất thụ tinh từ số tế bào sinh giao tử.`,
  ],
  blocks: [
    { type: "heading", text: "Sinh sản vô tính ở động vật" },
    {
      type: "text",
      text: r`Sinh sản vô tính ở động vật là kiểu sinh sản mà một cá thể sinh ra một hoặc nhiều cá thể mới giống hệt mình, không có sự kết hợp giữa tinh trùng và trứng. Nó thường gặp ở động vật có tổ chức thấp.`,
    },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Cách diễn ra", "Ví dụ"],
        rows: [
          ["Phân đôi", "Cơ thể mẹ tách thành hai phần, mỗi phần thành một cá thể", "Trùng biến hình, trùng giày, giun dẹp"],
          ["Nảy chồi", "Một phần cơ thể mẹ mọc thành chồi, chồi lớn lên rồi tách ra (hoặc dính lại thành tập đoàn)", "Thủy tức, bọt biển"],
          ["Phân mảnh", "Cơ thể mẹ vỡ thành nhiều mảnh, mỗi mảnh phát triển thành cá thể mới", "Bọt biển, giun dẹp"],
          ["Trinh sinh", "Trứng không thụ tinh phát triển thành cá thể mới có bộ nhiễm sắc thể đơn bội $(n)$", "Ong, kiến, rệp, một số loài thằn lằn"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ba hình thức đầu dựa trên nguyên phân. Trinh sinh đặc biệt hơn: trứng được tạo ra qua giảm phân nhưng không thụ tinh, nên cá thể con là đơn bội. Ở ong mật, trứng được thụ tinh nở thành ong cái (ong chúa, ong thợ), trứng không thụ tinh nở thành ong đực.`,
    },
    {
      type: "example",
      q: r`Ong mật có $2n = 32$. Ong chúa đẻ hai loại trứng: trứng được thụ tinh và trứng không được thụ tinh. Tính số nhiễm sắc thể trong tế bào sinh dưỡng của ong thợ và ong đực.`,
      steps: [
        r`Trứng do ong chúa giảm phân tạo ra nên có $n = 16$ nhiễm sắc thể.`,
        r`Trứng được thụ tinh: $16 + 16 = 32$, nở thành ong cái (ong thợ hoặc ong chúa).`,
        r`Trứng không thụ tinh phát triển theo kiểu trinh sinh, giữ $n = 16$, nở thành ong đực.`,
        r`Vậy tế bào ong thợ có 32 nhiễm sắc thể, tế bào ong đực có 16.`,
      ],
    },
    {
      type: "key",
      title: "Ứng dụng: nuôi cấy mô và nhân bản vô tính",
      text: r`Nuôi cấy mô động vật dùng để tạo mô thay thế (ví dụ nuôi da để ghép cho người bỏng). Nhân bản vô tính: chuyển nhân của tế bào sinh dưỡng vào trứng đã bỏ nhân, kích thích trứng phát triển thành phôi rồi cấy vào tử cung con cái khác. Cừu Dolly (1996) ra đời bằng cách này và mang bộ gene nhân của con cừu cho nhân.`,
    },
    { type: "heading", text: "Sinh sản hữu tính ở động vật" },
    {
      type: "text",
      text: r`Sinh sản hữu tính là kiểu sinh sản tạo ra cá thể mới qua sự kết hợp giữa giao tử đực đơn bội (tinh trùng) và giao tử cái đơn bội (trứng) thành hợp tử lưỡng bội. Quá trình gồm ba giai đoạn: hình thành giao tử, thụ tinh, phát triển phôi thành cơ thể mới.`,
    },
    {
      type: "figure",
      svg: ssdvGiaoTu,
      caption: r`Một tinh bào bậc 1 giảm phân cho 4 tinh trùng; một noãn bào bậc 1 giảm phân chỉ cho 1 trứng (nhận gần hết tế bào chất) và 3 thể cực.`,
    },
    {
      type: "key",
      title: "Đếm giao tử",
      text: r`$a$ tinh bào bậc 1 cho $4a$ tinh trùng. $b$ noãn bào bậc 1 cho $b$ trứng và $3b$ thể cực. Mỗi giao tử có $n$ nhiễm sắc thể. Hiệu suất thụ tinh $=$ số giao tử được thụ tinh $:$ tổng số giao tử $\times 100\%$; mỗi hợp tử dùng 1 tinh trùng và 1 trứng.`,
    },
    {
      type: "list",
      items: [
        r`Động vật đơn tính: mỗi cá thể chỉ có cơ quan sinh dục đực hoặc cái (đa số động vật).`,
        r`Động vật lưỡng tính: một cá thể có cả hai loại cơ quan sinh dục (giun đất, ốc sên). Nhiều loài lưỡng tính vẫn thụ tinh chéo giữa hai cá thể, như giun đất, để tăng đa dạng di truyền.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Thụ tinh ngoài", "Thụ tinh trong"],
        rows: [
          ["Nơi thụ tinh", "Trong nước, bên ngoài cơ thể con cái", "Trong cơ quan sinh dục của con cái"],
          ["Ví dụ", "Cá xương, ếch nhái", "Bò sát, chim, thú"],
          ["Số trứng", "Rất nhiều", "Ít hơn nhiều"],
          ["Hiệu quả", "Hiệu suất thụ tinh thấp; trứng và phôi dễ bị hại", "Hiệu suất thụ tinh cao; phôi được bảo vệ tốt hơn"],
        ],
      },
    },
    {
      type: "text",
      text: r`Sau thụ tinh, phôi có thể phát triển trong trứng đẻ ra ngoài (đẻ trứng: cá, ếch, bò sát, chim) hoặc trong cơ thể mẹ, nhận chất dinh dưỡng qua nhau thai (đẻ con: hầu hết thú). Mang thai và nuôi con bằng sữa giúp con non có tỉ lệ sống sót cao.`,
    },
    {
      type: "example",
      q: r`Ở một loài cá, 25 tinh bào bậc 1 và 25 noãn bào bậc 1 giảm phân bình thường. Thụ tinh ngoài tạo được 15 hợp tử. Tính hiệu suất thụ tinh của tinh trùng và của trứng.`,
      steps: [
        r`Số tinh trùng: $25 \cdot 4 = 100$. Số trứng: $25 \cdot 1 = 25$.`,
        r`15 hợp tử dùng 15 tinh trùng và 15 trứng.`,
        r`Hiệu suất của tinh trùng: $\dfrac{15}{100} = 15\%$.`,
        r`Hiệu suất của trứng: $\dfrac{15}{25} = 60\%$.`,
        r`Đáp số: tinh trùng $15\%$, trứng $60\%$.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Một noãn bào bậc 1 chỉ cho 1 trứng, không phải 4. Ba thể cực không thụ tinh được.`,
        r`Trinh sinh vẫn có giảm phân (để tạo trứng) nhưng không có thụ tinh, nên xếp vào sinh sản vô tính và con là đơn bội.`,
        r`Lưỡng tính không có nghĩa là tự thụ tinh: giun đất lưỡng tính nhưng thụ tinh chéo.`,
        r`Cừu Dolly giống con cừu cho nhân, không giống con cừu cho trứng hay con cừu mang thai.`,
        r`Thụ tinh ngoài cần môi trường nước để tinh trùng bơi đến trứng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thủy tức sinh sản vô tính bằng hình thức`,
      options: [r`nảy chồi.`, r`phân đôi.`, r`trinh sinh.`, r`phân mảnh.`],
      answer: 0,
      explain: r`Trên cơ thể thủy tức mọc ra chồi nhỏ, chồi lớn dần thành thủy tức con rồi tách khỏi mẹ. Đó là nảy chồi.`,
    },
    {
      kind: "choice",
      q: r`Hình thức sinh sản nào sau đây tạo ra cá thể con có bộ nhiễm sắc thể đơn bội?`,
      options: [r`Phân đôi.`, r`Nảy chồi.`, r`Phân mảnh.`, r`Trinh sinh.`],
      answer: 3,
      explain: r`Trong trinh sinh, trứng đơn bội không thụ tinh phát triển thành con, nên con có bộ nhiễm sắc thể $n$ (như ong đực). Ba hình thức còn lại dựa trên nguyên phân, con giữ bộ nhiễm sắc thể $2n$ của mẹ.`,
    },
    {
      kind: "tf",
      q: r`Một loài động vật có $2n = 8$. Có 10 tinh bào bậc 1 và 10 noãn bào bậc 1 cùng giảm phân bình thường.`,
      statements: [
        {
          text: r`Số tinh trùng tạo ra là 40.`,
          answer: true,
          explain: r`Mỗi tinh bào bậc 1 cho 4 tinh trùng: $10 \cdot 4 = 40$.`,
        },
        {
          text: r`Số trứng tạo ra là 40.`,
          answer: false,
          explain: r`Mỗi noãn bào bậc 1 chỉ cho 1 trứng (cùng 3 thể cực): có 10 trứng.`,
        },
        {
          text: r`Mỗi tinh trùng chứa 4 nhiễm sắc thể.`,
          answer: true,
          explain: r`Giao tử có bộ đơn bội $n = 4$.`,
        },
        {
          text: r`Tổng số nhiễm sắc thể trong tất cả các trứng là 80.`,
          answer: false,
          explain: r`10 trứng, mỗi trứng 4 nhiễm sắc thể: $10 \cdot 4 = 40$. Con số 80 là do nhầm trứng mang $2n$.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Bảng sau so sánh bốn loài động vật giả định.`,
      table: {
        head: ["Loài", "Kiểu thụ tinh", "Số trứng mỗi lứa", "Chăm sóc con"],
        rows: [
          ["A", "Thụ tinh ngoài", "50 000", "Không"],
          ["B", "Thụ tinh ngoài", "2 000", "Canh giữ tổ trứng"],
          ["C", "Thụ tinh trong, đẻ trứng", "4", "Ấp trứng, mớm mồi cho con"],
          ["D", "Thụ tinh trong, đẻ con", "1", "Mang thai, nuôi con bằng sữa"],
        ],
      },
      statements: [
        {
          text: r`Trong bảng, hai loài thụ tinh ngoài đều đẻ nhiều trứng hơn hai loài thụ tinh trong.`,
          answer: true,
          explain: r`50 000 và 2 000 trứng so với 4 và 1. Thụ tinh ngoài có hiệu suất thấp, trứng và phôi dễ bị ăn, nên phải đẻ nhiều để bù lại.`,
        },
        {
          text: r`Loài D nhiều khả năng là một loài thú.`,
          answer: true,
          explain: r`Mang thai và nuôi con bằng sữa là đặc điểm của thú.`,
        },
        {
          text: r`Loài đẻ càng ít trứng thì tỉ lệ con non sống đến trưởng thành càng thấp.`,
          answer: false,
          explain: r`Ngược lại: loài đẻ ít trứng thường thụ tinh trong và chăm sóc con kĩ, nên tỉ lệ con non sống sót cao. Loài A đẻ rất nhiều trứng nhưng phần lớn bị chết.`,
        },
        {
          text: r`Loài A có thể sinh sản ở nơi hoàn toàn khô cạn.`,
          answer: false,
          explain: r`Thụ tinh ngoài cần nước để tinh trùng bơi đến gặp trứng và để trứng không bị khô.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài động vật, 40 tinh bào bậc 1 và 40 noãn bào bậc 1 giảm phân bình thường. Biết hiệu suất thụ tinh của trứng là $50\%$. Tính hiệu suất thụ tinh của tinh trùng (đơn vị $\%$, làm tròn đến một chữ số thập phân).`,
      answer: "12,5",
      steps: [
        r`Số trứng: $40 \cdot 1 = 40$.`,
        r`Số hợp tử: $40 \cdot 50\% = 20$.`,
        r`Số tinh trùng: $40 \cdot 4 = 160$; có 20 tinh trùng được thụ tinh.`,
        r`Hiệu suất của tinh trùng: $\dfrac{20}{160} = 0{,}125 = 12{,}5\%$.`,
        r`Đáp số: $12{,}5$.`,
      ],
    },
  ],
};
