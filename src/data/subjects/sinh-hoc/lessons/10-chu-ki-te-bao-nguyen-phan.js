// Sinh học 10, chương 5 (Chu kì tế bào và phân bào): Chu kì tế bào và nguyên phân.
const r = String.raw;

const ckWheel = `<svg viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="ck-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.4"><circle cx="200" cy="135" r="95"/><circle cx="200" cy="135" r="55"/>
<line x1="200" y1="40" x2="200" y2="80"/><line x1="264.8" y1="65.5" x2="237.5" y2="94.8"/><line x1="188.4" y1="229.3" x2="193.3" y2="189.6"/><line x1="113.9" y1="94.9" x2="150.2" y2="111.8"/></g>
<path d="M200 40 A95 95 0 0 1 264.8 65.5 L237.5 94.8 A55 55 0 0 0 200 80 Z" stroke="none" opacity="0.18"/>
<g stroke="none" text-anchor="middle" font-size="15" font-weight="bold"><text x="228" y="73">M</text><text x="268" y="171">G1</text><text x="134" y="176">S</text><text x="159" y="77">G2</text></g>
<g stroke="none" text-anchor="middle"><text x="200" y="124">Chu kì tế bào</text><text x="200" y="142" font-size="11">G1 + S + G2 là</text><text x="200" y="156" font-size="11">kì trung gian</text></g>
<path d="M98.5 171.9 A108 108 0 0 1 106.5 81" fill="none" stroke-width="1.3" marker-end="url(#ck-arrow)"/>
<g stroke="none"><rect x="195" y="224" width="10" height="12"/><rect x="195" y="34" width="10" height="12"/><rect x="244" y="46" width="10" height="12" transform="rotate(30 249 52)"/></g>
<g stroke="none" font-size="11"><text x="200" y="254" text-anchor="middle">Điểm kiểm soát G1</text><text x="190" y="26" text-anchor="end">Điểm kiểm soát G2/M</text><text x="262" y="40">Điểm kiểm soát M</text></g>
<line x1="286" y1="174" x2="312" y2="196" stroke-width="1.2" stroke-dasharray="4 3"/>
<g stroke="none" font-size="11"><text x="300" y="212">G0: ngừng</text><text x="300" y="226">phân chia</text><text x="12" y="134">chiều</text><text x="12" y="148">diễn ra</text></g>
</svg>`;

const ckPhases = `<svg viewBox="0 0 400 285" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3"><ellipse cx="100" cy="62" rx="85" ry="48"/><ellipse cx="300" cy="62" rx="85" ry="48"/><ellipse cx="100" cy="207" rx="85" ry="48"/>
<path d="M300 184 C270 150 215 160 215 207 C215 254 270 264 300 230 C330 264 385 254 385 207 C385 160 330 150 300 184 Z"/></g>
<circle cx="100" cy="62" r="34" fill="none" stroke-width="1" stroke-dasharray="4 3"/>
<g stroke-width="3" stroke-linecap="round"><line x1="78" y1="40" x2="78" y2="58"/><line x1="83" y1="40" x2="83" y2="58"/><line x1="96" y1="72" x2="114" y2="72"/><line x1="96" y1="77" x2="114" y2="77"/>
<line x1="108" y1="38" x2="108" y2="49"/><line x1="113" y1="38" x2="113" y2="49"/><line x1="80" y1="84" x2="91" y2="84"/><line x1="80" y1="89" x2="91" y2="89"/></g>
<g stroke-width="1"><circle cx="40" cy="62" r="3"/><line x1="40" y1="52" x2="40" y2="72"/><line x1="30" y1="62" x2="50" y2="62"/><circle cx="160" cy="62" r="3"/><line x1="160" y1="52" x2="160" y2="72"/><line x1="150" y1="62" x2="170" y2="62"/></g>
<line x1="300" y1="18" x2="300" y2="106" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
<g stroke-width="0.8" opacity="0.7"><line x1="224" y1="62" x2="296" y2="32"/><line x1="224" y1="62" x2="296" y2="52"/><line x1="224" y1="62" x2="296" y2="72"/><line x1="224" y1="62" x2="296" y2="92"/>
<line x1="376" y1="62" x2="304" y2="32"/><line x1="376" y1="62" x2="304" y2="52"/><line x1="376" y1="62" x2="304" y2="72"/><line x1="376" y1="62" x2="304" y2="92"/></g>
<g stroke-width="3" stroke-linecap="round"><line x1="297" y1="25" x2="297" y2="39"/><line x1="303" y1="25" x2="303" y2="39"/><line x1="297" y1="48" x2="297" y2="57"/><line x1="303" y1="48" x2="303" y2="57"/>
<line x1="297" y1="65" x2="297" y2="79"/><line x1="303" y1="65" x2="303" y2="79"/><line x1="297" y1="88" x2="297" y2="97"/><line x1="303" y1="88" x2="303" y2="97"/></g>
<g stroke="none"><circle cx="224" cy="62" r="3"/><circle cx="376" cy="62" r="3"/><circle cx="24" cy="207" r="3"/><circle cx="176" cy="207" r="3"/></g>
<g stroke-width="0.8" opacity="0.7"><line x1="24" y1="207" x2="55" y2="180"/><line x1="24" y1="207" x2="55" y2="198"/><line x1="24" y1="207" x2="55" y2="216"/><line x1="24" y1="207" x2="55" y2="234"/>
<line x1="176" y1="207" x2="145" y2="180"/><line x1="176" y1="207" x2="145" y2="198"/><line x1="176" y1="207" x2="145" y2="216"/><line x1="176" y1="207" x2="145" y2="234"/></g>
<g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M68 174 L55 180 L68 186"/><path d="M64 194 L55 198 L64 202"/><path d="M68 210 L55 216 L68 222"/><path d="M64 230 L55 234 L64 238"/>
<path d="M132 174 L145 180 L132 186"/><path d="M136 194 L145 198 L136 202"/><path d="M132 210 L145 216 L132 222"/><path d="M136 230 L145 234 L136 238"/></g>
<g fill="none" stroke-width="1" stroke-dasharray="4 3"><circle cx="252" cy="207" r="24"/><circle cx="348" cy="207" r="24"/></g>
<g fill="none" stroke-width="1.6"><path d="M240 200 q6 -8 12 0 t12 0"/><path d="M242 214 q5 -6 10 0 t10 0"/><path d="M336 200 q6 -8 12 0 t12 0"/><path d="M338 214 q5 -6 10 0 t10 0"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="100" y="128">Kì đầu</text><text x="300" y="128">Kì giữa</text><text x="100" y="274">Kì sau</text><text x="300" y="274">Kì cuối</text></g>
</svg>`;

export default {
  title: "Chu kì tế bào và nguyên phân",
  goals: [
    r`Trình bày được các giai đoạn của chu kì tế bào (G1, S, G2, pha M) và vai trò của các điểm kiểm soát.`,
    r`Mô tả được diễn biến các kì của nguyên phân, đếm được số nhiễm sắc thể, chromatid, tâm động ở từng kì.`,
    r`Tính được số tế bào con sau $k$ lần nguyên phân và giải thích được ý nghĩa của nguyên phân, nguyên nhân gây ung thư.`,
  ],
  blocks: [
    { type: "heading", text: "Chu kì tế bào là gì?" },
    {
      type: "text",
      text: r`Cơ thể em lớn lên, vết thương tự liền da, tóc mọc dài ra: tất cả nhờ các tế bào phân chia. Khoảng thời gian từ khi một tế bào được sinh ra đến khi nó phân chia xong thành hai tế bào con gọi là chu kì tế bào. Ở nhiều tế bào người nuôi cấy, một chu kì kéo dài khoảng 24 giờ.`,
    },
    {
      type: "key",
      title: "Chu kì tế bào",
      text: r`Chu kì tế bào gồm hai giai đoạn: kì trung gian (gồm pha G1, pha S, pha G2) và pha phân bào M (nguyên phân, gồm phân chia nhân và phân chia tế bào chất). Kì trung gian chiếm phần lớn thời gian của chu kì.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Diễn biến chính"],
        rows: [
          ["Pha G1", "Tế bào tổng hợp các chất, tăng kích thước. Cuối G1 là điểm kiểm soát quyết định tế bào có bước vào nhân đôi DNA hay không"],
          ["Pha S", "DNA nhân đôi, nhiễm sắc thể (NST) nhân đôi: từ NST đơn thành NST kép gồm 2 chromatid dính nhau ở tâm động"],
          ["Pha G2", "Tổng hợp các chất còn lại cần cho phân bào, ví dụ protein tubulin để tạo thoi phân bào"],
          ["Pha M", "Phân chia nhân (kì đầu, kì giữa, kì sau, kì cuối) rồi phân chia tế bào chất"],
        ],
      },
    },
    {
      type: "figure",
      svg: ckWheel,
      caption: r`Chu kì tế bào đi theo chiều G1, S, G2, M rồi lặp lại. Các ô đặc là ba điểm kiểm soát. Tế bào không qua được điểm kiểm soát G1 có thể đi vào trạng thái G0 và ngừng phân chia.`,
    },
    { type: "heading", text: "Các điểm kiểm soát chu kì tế bào" },
    {
      type: "text",
      text: r`Tế bào không phân chia tuỳ tiện. Ở một số thời điểm, tế bào "kiểm tra" xem mọi thứ đã sẵn sàng chưa; nếu chưa thì dừng lại để sửa chữa, hoặc tự chết theo chương trình nếu hỏng quá nặng.`,
    },
    {
      type: "list",
      items: [
        r`Điểm kiểm soát G1 (cuối pha G1): kiểm tra kích thước tế bào, chất dinh dưỡng, tín hiệu từ bên ngoài và DNA có bị hỏng không. Qua điểm này, tế bào sẽ nhân đôi DNA và phân chia. Không qua, tế bào đi vào G0 (ví dụ phần lớn tế bào thần kinh, tế bào cơ tim ở người trưởng thành).`,
        r`Điểm kiểm soát G2/M (cuối pha G2): kiểm tra DNA đã nhân đôi xong và không bị hỏng chưa.`,
        r`Điểm kiểm soát M (giữa pha M, trước kì sau): kiểm tra tất cả NST đã gắn đúng vào thoi phân bào chưa, để mỗi tế bào con nhận đủ NST.`,
      ],
    },
    {
      type: "key",
      title: "Ung thư: khi chu kì tế bào mất kiểm soát",
      text: r`Khi gene điều khiển chu kì tế bào bị đột biến, tế bào có thể vượt qua các điểm kiểm soát và phân chia liên tục, tạo thành khối u. U lành tính nằm yên một chỗ; u ác tính (ung thư) có tế bào tách ra, theo máu và bạch huyết đi đến nơi khác (di căn). Hạn chế thuốc lá, rượu bia, thực phẩm ôi mốc, tia UV mạnh và khám sức khoẻ định kì giúp phòng và phát hiện sớm ung thư.`,
    },
    { type: "heading", text: "Diễn biến nguyên phân" },
    {
      type: "text",
      text: r`Nguyên phân xảy ra ở tế bào sinh dưỡng (tế bào xôma) và tế bào sinh dục sơ khai. Đầu pha M, mỗi NST đã là NST kép. Nhân chia qua bốn kì, sau đó tế bào chất chia đôi.`,
    },
    {
      type: "figure",
      svg: ckPhases,
      caption: r`Nguyên phân ở tế bào động vật có $2n = 4$ (một cặp NST dài, một cặp NST ngắn). Kì giữa: 4 NST kép xếp một hàng trên mặt phẳng xích đạo. Kì sau: 8 NST đơn chia đều về hai cực.`,
    },
    {
      type: "table",
      table: {
        head: ["Kì", "Diễn biến của NST và tế bào"],
        rows: [
          ["Kì đầu", "NST kép bắt đầu co xoắn; màng nhân và nhân con biến mất; thoi phân bào bắt đầu hình thành"],
          ["Kì giữa", "NST kép co xoắn cực đại, xếp thành một hàng trên mặt phẳng xích đạo; thoi phân bào gắn vào tâm động"],
          ["Kì sau", "Tâm động tách, hai chromatid của mỗi NST kép tách thành hai NST đơn, đi về hai cực tế bào"],
          ["Kì cuối", "NST dãn xoắn; màng nhân và nhân con xuất hiện lại; hình thành hai nhân con"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Phân chia tế bào chất ở tế bào động vật: màng tế bào thắt lại ở giữa (eo thắt) chia tế bào làm đôi.`,
        r`Ở tế bào thực vật có thành cellulose cứng: hình thành vách ngăn (tấm tế bào) ở mặt phẳng xích đạo, mọc dần ra phía ngoài.`,
      ],
    },
    {
      type: "key",
      title: "Kết quả và ý nghĩa của nguyên phân",
      text: r`Từ 1 tế bào $2n$ tạo ra 2 tế bào con có bộ NST $2n$ giống hệt tế bào mẹ. Nguyên phân giúp cơ thể đa bào lớn lên, thay thế tế bào già, tái sinh vết thương; là cơ sở của sinh sản vô tính và nhân giống bằng giâm, chiết, ghép, nuôi cấy mô. Một tế bào nguyên phân $k$ lần liên tiếp tạo ra $2^k$ tế bào con.`,
    },
    { type: "heading", text: "Đếm NST, chromatid và tâm động" },
    {
      type: "text",
      text: r`Hai mốc cần nhớ: ở pha S, NST đơn thành NST kép (mỗi NST kép có 2 chromatid, 1 tâm động); ở kì sau, tâm động tách nên NST kép thành 2 NST đơn. Số NST luôn bằng số tâm động.`,
    },
    {
      type: "table",
      table: {
        head: ["Thời điểm (trong 1 tế bào)", "Số NST", "Số chromatid", "Số tâm động"],
        rows: [
          ["Pha G1", r`$2n$ đơn`, r`$0$`, r`$2n$`],
          ["Pha G2, kì đầu, kì giữa", r`$2n$ kép`, r`$4n$`, r`$2n$`],
          ["Kì sau", r`$4n$ đơn`, r`$0$`, r`$4n$`],
          ["Mỗi tế bào con (sau kì cuối)", r`$2n$ đơn`, r`$0$`, r`$2n$`],
        ],
      },
    },
    {
      type: "example",
      q: r`Một loài thực vật có bộ NST $2n = 12$. Một tế bào rễ của loài này đang nguyên phân. Tính số NST, số chromatid và số tâm động trong tế bào ở kì giữa và ở kì sau.`,
      steps: [
        r`Kì giữa: NST đã nhân đôi ở pha S, nên tế bào có $2n = 12$ NST kép.`,
        r`Mỗi NST kép có 2 chromatid: số chromatid $= 12 \cdot 2 = 24$. Số tâm động $= 12$.`,
        r`Kì sau: mỗi NST kép tách thành 2 NST đơn: $12 \cdot 2 = 24$ NST đơn, số chromatid $= 0$, số tâm động $= 24$.`,
        r`Vậy kì giữa: 12 NST kép, 24 chromatid, 12 tâm động; kì sau: 24 NST đơn, 0 chromatid, 24 tâm động.`,
      ],
    },
    {
      type: "example",
      q: r`Ngô có $2n = 20$. Một tế bào ngô nguyên phân liên tiếp 4 lần. Tính số tế bào con tạo ra và số NST đơn mà môi trường nội bào cung cấp cho cả quá trình.`,
      steps: [
        r`Sau 4 lần nguyên phân: số tế bào con $= 2^4 = 16$.`,
        r`Tổng số NST trong 16 tế bào con $= 16 \cdot 20 = 320$.`,
        r`Trong đó 20 NST là của tế bào mẹ ban đầu, phần còn lại do môi trường cung cấp: $320 - 20 = 300$.`,
        r`Công thức gọn: $2n \cdot (2^k - 1) = 20 \cdot 15 = 300$. Vậy có 16 tế bào con và môi trường cung cấp 300 NST.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`NST nhân đôi ở pha S của kì trung gian, không phải ở kì đầu. Đến kì đầu, NST đã là NST kép rồi.`,
        r`Một NST kép vẫn tính là 1 NST (vì có 1 tâm động), dù chứa 2 chromatid.`,
        r`Ở kì sau, số NST trong tế bào tạm thời là $4n$ đơn, nhưng mỗi tế bào con cuối cùng chỉ có $2n$.`,
        r`Kì trung gian không phải "thời gian nghỉ": tế bào hoạt động trao đổi chất rất mạnh ở giai đoạn này.`,
        r`Số tế bào con sau $k$ lần nguyên phân là $2^k$, không phải $2k$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một tế bào không vượt qua được điểm kiểm soát cuối pha G1 thì thường`,
      options: [
        r`nhân đôi DNA rồi dừng ở pha G2.`,
        r`đi vào trạng thái G0, ngừng phân chia.`,
        r`bỏ qua pha S và đi thẳng vào pha M.`,
        r`phân chia liên tục tạo thành khối u.`,
      ],
      answer: 1,
      explain: r`Điểm kiểm soát G1 quyết định tế bào có nhân đôi DNA và phân chia hay không. Không qua được, tế bào đi vào G0 (ngừng phân chia) hoặc tự chết nếu DNA hỏng nặng. Khối u hình thành khi tế bào vượt qua điểm kiểm soát mà lẽ ra phải dừng.`,
    },
    {
      kind: "choice",
      q: r`Quan sát tiêu bản đầu rễ hành, một tế bào có các NST kép co xoắn cực đại, xếp thành một hàng trên mặt phẳng xích đạo. Tế bào này đang ở`,
      options: [r`kì đầu.`, r`kì sau.`, r`kì cuối.`, r`kì giữa.`],
      answer: 3,
      explain: r`NST kép xếp một hàng trên mặt phẳng xích đạo và co xoắn cực đại là đặc điểm của kì giữa nguyên phân. Vì NST nhìn rõ nhất, kì giữa thường được dùng để đếm và nghiên cứu hình dạng NST.`,
    },
    {
      kind: "choice",
      q: r`Ở tế bào thực vật, tế bào chất được phân chia bằng cách hình thành vách ngăn ở giữa thay vì thắt eo như tế bào động vật. Nguyên nhân chủ yếu là tế bào thực vật`,
      options: [
        r`có thành cellulose cứng bao ngoài màng sinh chất.`,
        r`không có thoi phân bào.`,
        r`không có NST kép ở kì giữa.`,
        r`có lục lạp chiếm phần lớn tế bào chất.`,
      ],
      answer: 0,
      explain: r`Thành cellulose cứng không cho tế bào thắt eo được, nên tế bào thực vật tạo vách ngăn từ giữa mọc dần ra ngoài. Tế bào thực vật vẫn có thoi phân bào và vẫn có NST kép ở kì giữa.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh làm tiêu bản đầu rễ hành và đếm 1200 tế bào, được kết quả: kì trung gian 1032 tế bào, kì đầu 96, kì giữa 30, kì sau 18, kì cuối 24. Biết các tế bào phân chia không đồng loạt, số tế bào ở mỗi giai đoạn tỉ lệ với thời gian của giai đoạn đó, và chu kì tế bào dài 24 giờ.`,
      statements: [
        {
          text: r`Tế bào đang ở pha M chiếm $14\%$ số tế bào đếm được.`,
          answer: true,
          steps: [r`Số tế bào ở pha M $= 96 + 30 + 18 + 24 = 168$.`, r`$\dfrac{168}{1200} = 0{,}14 = 14\%$. Phát biểu đúng.`],
        },
        {
          text: r`Kì trung gian chiếm khoảng $86\%$ thời gian của chu kì tế bào.`,
          answer: true,
          explain: r`$\dfrac{1032}{1200} = 0{,}86 = 86\%$. Số tế bào tỉ lệ với thời gian, nên kì trung gian chiếm khoảng $86\%$ thời gian chu kì (khoảng $20{,}6$ giờ).`,
        },
        {
          text: r`Trong các kì của nguyên phân, kì sau kéo dài lâu nhất.`,
          answer: false,
          explain: r`Kì sau có ít tế bào nhất (18), nên ngắn nhất. Kì đầu có nhiều tế bào nhất (96), nên kéo dài lâu nhất.`,
        },
        {
          text: r`Kì cuối kéo dài khoảng 1 giờ.`,
          answer: false,
          steps: [r`Thời gian kì cuối $= \dfrac{24}{1200} \cdot 24$ giờ $= 0{,}48$ giờ.`, r`$0{,}48$ giờ $\approx 29$ phút, không phải 1 giờ. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một loài có bộ NST $2n = 8$. Một tế bào của loài này nguyên phân liên tiếp 5 lần. Môi trường nội bào đã cung cấp bao nhiêu NST đơn cho cả quá trình?`,
      answer: "248",
      steps: [
        r`Số tế bào con $= 2^5 = 32$.`,
        r`Tổng số NST trong các tế bào con $= 32 \cdot 8 = 256$.`,
        r`Trừ 8 NST của tế bào mẹ ban đầu: $256 - 8 = 248$. (Hoặc $8 \cdot (2^5 - 1) = 248$.)`,
      ],
    },
    {
      kind: "short",
      q: r`Đậu Hà Lan có $2n = 14$. Có 5 tế bào đậu Hà Lan đều đang ở kì sau của nguyên phân. Tổng số NST đơn trong 5 tế bào này là bao nhiêu?`,
      answer: "140",
      steps: [
        r`Ở kì sau, mỗi tế bào có $4n$ NST đơn $= 2 \cdot 14 = 28$ NST đơn.`,
        r`5 tế bào có $5 \cdot 28 = 140$ NST đơn.`,
      ],
    },
  ],
};
