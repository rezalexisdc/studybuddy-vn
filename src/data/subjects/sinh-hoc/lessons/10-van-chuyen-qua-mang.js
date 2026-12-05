// Sinh học 10, chương 4 (Trao đổi chất và chuyển hoá năng lượng ở tế bào): Vận chuyển các chất qua màng sinh chất.
const r = String.raw;

const vcOsmosis = `<svg viewBox="0 0 400 222" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="vc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="110" y="18">Nhược trương</text><text x="230" y="18">Đẳng trương</text><text x="345" y="18">Ưu trương</text></g>
<g stroke="none" font-size="11" text-anchor="middle"><text transform="rotate(-90 16 68)" x="16" y="68">Hồng cầu</text><text transform="rotate(-90 16 160)" x="16" y="160">Tế bào thực vật</text></g>
<g fill="none" stroke-width="1.4">
<circle cx="110" cy="65" r="28"/>
<ellipse cx="230" cy="65" rx="28" ry="18"/>
<path d="M367.0 65.0 L360.6 67.8 L364.8 72.6 L357.5 73.0 L358.7 78.8 L351.9 76.5 L349.9 82.2 L345.0 77.8 L340.1 82.2 L338.1 76.5 L331.3 78.8 L332.5 73.0 L325.2 72.6 L329.4 67.8 L323.0 65.0 L329.4 62.2 L325.2 57.4 L332.5 57.0 L331.3 51.2 L338.1 53.5 L340.1 47.8 L345.0 52.2 L349.9 47.8 L351.9 53.5 L358.7 51.2 L357.5 57.0 L364.8 57.4 L360.6 62.2 Z"/>
<rect x="78" y="135" width="64" height="50" stroke-width="3"/><rect x="81" y="138" width="58" height="44" rx="4"/><rect x="90" y="145" width="40" height="30" rx="6" stroke-dasharray="3 2"/>
<rect x="198" y="135" width="64" height="50" stroke-width="3"/><rect x="203" y="140" width="54" height="40" rx="6"/><rect x="213" y="148" width="34" height="24" rx="6" stroke-dasharray="3 2"/>
<rect x="313" y="135" width="64" height="50" stroke-width="3"/><ellipse cx="345" cy="160" rx="18" ry="14"/>
</g>
<g stroke-width="1.4" marker-end="url(#vc-arr)">
<line x1="56" y1="65" x2="78" y2="65"/><line x1="164" y1="65" x2="142" y2="65"/>
<line x1="56" y1="160" x2="74" y2="160"/><line x1="164" y1="160" x2="146" y2="160"/>
<line x1="320" y1="65" x2="300" y2="65"/><line x1="370" y1="65" x2="392" y2="65"/>
<line x1="311" y1="160" x2="293" y2="160"/><line x1="379" y1="160" x2="397" y2="160"/>
</g>
<g stroke-width="1.4" marker-start="url(#vc-arr)" marker-end="url(#vc-arr)"><line x1="174" y1="65" x2="198" y2="65"/><line x1="174" y1="160" x2="194" y2="160"/></g>
<g stroke="none" font-size="11" text-anchor="middle">
<text x="110" y="112">trương lên, có thể vỡ</text><text x="230" y="112">giữ hình dạng</text><text x="345" y="112">mất nước, teo lại</text>
<text x="110" y="206">trương nước</text><text x="230" y="206">mềm, không trương</text><text x="345" y="206">co nguyên sinh</text>
</g>
</svg>`;

export default {
  title: "Vận chuyển các chất qua màng sinh chất",
  goals: [
    r`Phân biệt được vận chuyển thụ động (khuếch tán, thẩm thấu), vận chuyển chủ động, nhập bào và xuất bào.`,
    r`Dự đoán được hiện tượng xảy ra với tế bào động vật và thực vật trong môi trường ưu trương, nhược trương, đẳng trương.`,
    r`Xử lí được số liệu thí nghiệm thẩm thấu (thay đổi khối lượng mẫu khoai tây) và tính được số ion do bơm vận chuyển.`,
  ],
  blocks: [
    { type: "heading", text: "Vận chuyển thụ động" },
    {
      type: "text",
      text: r`Vận chuyển thụ động là các chất đi qua màng theo chiều gradient nồng độ (từ nơi nồng độ cao đến nơi nồng độ thấp), không tiêu tốn năng lượng ATP.`,
    },
    {
      type: "list",
      items: [
        r`Khuếch tán đơn giản qua lớp kép phospholipid: các chất nhỏ, không phân cực hoặc tan trong lipid như $\mathrm{O_2}$, $\mathrm{CO_2}$, steroid.`,
        r`Khuếch tán nhờ protein (kênh hoặc chất mang): các ion, glucose, amino acid... Protein vận chuyển đặc hiệu với từng chất, nên tốc độ có giới hạn khi các protein đã "bận" hết.`,
        r`Thẩm thấu: nước đi qua màng, chủ yếu qua kênh aquaporin, từ nơi có thế nước cao (nồng độ chất tan thấp) sang nơi có thế nước thấp (nồng độ chất tan cao).`,
      ],
    },
    {
      type: "key",
      title: "Ba loại môi trường",
      text: r`So với dịch trong tế bào, môi trường ưu trương có nồng độ chất tan cao hơn (nước đi ra, tế bào mất nước); nhược trương có nồng độ chất tan thấp hơn (nước đi vào); đẳng trương có nồng độ bằng nhau (nước vào và ra cân bằng).`,
    },
    {
      type: "figure",
      svg: vcOsmosis,
      caption: r`Mũi tên chỉ chiều đi của nước. Thành cellulose giữ tế bào thực vật không bị vỡ trong môi trường nhược trương; trong môi trường ưu trương, khối tế bào chất co lại tách khỏi thành (co nguyên sinh).`,
    },
    {
      type: "example",
      q: r`Ngâm các thanh khoai tây cùng kích thước trong dung dịch sucrose có nồng độ khác nhau trong 2 giờ, rồi tính phần trăm thay đổi khối lượng (số liệu giả định). Ước lượng nồng độ sucrose đẳng trương với tế bào khoai tây.`,
      table: {
        head: ["Sucrose (M)", "0", "0,2", "0,4", "0,6", "0,8"],
        rows: [["Thay đổi khối lượng", "+14%", "+6%", "−2%", "−9%", "−15%"]],
      },
      steps: [
        r`Khối lượng tăng: tế bào hút nước, dung dịch nhược trương. Khối lượng giảm: tế bào mất nước, dung dịch ưu trương.`,
        r`Đổi dấu từ $+6\%$ (ở $0{,}2$ M) sang $-2\%$ (ở $0{,}4$ M), nên nồng độ đẳng trương (thay đổi $0\%$) nằm giữa $0{,}2$ và $0{,}4$ M.`,
        r`Coi đồ thị gần thẳng trong đoạn này: khối lượng giảm $8\%$ khi nồng độ tăng $0{,}2$ M.`,
        r`Để giảm từ $+6\%$ về $0\%$ cần tăng $0{,}2 \cdot \dfrac{6}{8} = 0{,}15$ M.`,
        r`Nồng độ đẳng trương khoảng $0{,}2 + 0{,}15 = 0{,}35$ M.`,
      ],
    },
    { type: "heading", text: "Vận chuyển chủ động" },
    {
      type: "text",
      text: r`Vận chuyển chủ động đưa chất đi ngược chiều gradient nồng độ (từ nơi nồng độ thấp đến nơi nồng độ cao). Cần protein vận chuyển (thường gọi là "bơm") và tiêu tốn ATP. Ví dụ: tế bào rễ lấy ion khoáng từ đất nghèo khoáng, tế bào ống thận thu hồi glucose, bơm sodium - potassium ở màng tế bào động vật.`,
    },
    {
      type: "key",
      title: "Bơm sodium - potassium",
      text: r`Mỗi lần dùng $1$ ATP, bơm đưa $3$ ion $\mathrm{Na^+}$ ra ngoài và $2$ ion $\mathrm{K^+}$ vào trong tế bào, cả hai đều ngược gradient nồng độ. Nhờ đó $\mathrm{Na^+}$ bên ngoài luôn cao hơn, $\mathrm{K^+}$ bên trong luôn cao hơn.`,
    },
    {
      type: "example",
      q: r`Trong một khoảng thời gian, bơm sodium - potassium trên một vùng màng dùng hết $250$ phân tử ATP. Có bao nhiêu ion $\mathrm{Na^+}$ được đưa ra và bao nhiêu ion $\mathrm{K^+}$ được đưa vào?`,
      steps: [
        r`Mỗi ATP: $3$ $\mathrm{Na^+}$ ra, $2$ $\mathrm{K^+}$ vào.`,
        r`$\mathrm{Na^+}$: $250 \cdot 3 = 750$ ion.`,
        r`$\mathrm{K^+}$: $250 \cdot 2 = 500$ ion.`,
        r`Vậy có $750$ ion $\mathrm{Na^+}$ ra ngoài và $500$ ion $\mathrm{K^+}$ vào trong.`,
      ],
    },
    { type: "heading", text: "Nhập bào và xuất bào" },
    {
      type: "list",
      items: [
        r`Nhập bào: màng lõm vào, bao lấy chất rồi tách thành túi đi vào tế bào. Thực bào là "ăn" phân tử lớn, tế bào vi khuẩn (bạch cầu, trùng biến hình); ẩm bào là "uống" giọt dịch; nhập bào qua thụ thể chỉ lấy chất đã gắn với thụ thể đặc hiệu.`,
        r`Xuất bào: túi chứa chất (từ bộ máy Golgi) hoà với màng sinh chất và đổ chất ra ngoài, ví dụ tiết enzyme, hormone protein.`,
        r`Cả hai đều cần năng lượng và làm màng biến dạng.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Thụ động", "Chủ động"],
        rows: [
          ["Chiều vận chuyển", "Theo gradient nồng độ (cao đến thấp)", "Ngược gradient nồng độ (thấp đến cao)"],
          ["Năng lượng ATP", "Không cần", "Cần"],
          ["Protein vận chuyển", "Có thể cần (kênh, chất mang) hoặc không", "Luôn cần (bơm)"],
        ],
      },
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đi qua kênh protein không có nghĩa là vận chuyển chủ động. Khuếch tán qua kênh vẫn là thụ động nếu đi theo gradient.`,
        r`Trong thẩm thấu, nước đi về phía có nồng độ chất tan cao hơn (thế nước thấp hơn), ngược chiều với chất tan khuếch tán.`,
        r`"Ưu trương", "nhược trương" luôn là so sánh với dịch trong tế bào; một dung dịch có thể ưu trương với tế bào này nhưng nhược trương với tế bào khác.`,
        r`Tế bào thực vật trong nước cất không vỡ nhờ có thành cellulose; hồng cầu thì vỡ.`,
        r`Bơm sodium - potassium: $3$ $\mathrm{Na^+}$ ra, $2$ $\mathrm{K^+}$ vào. Đừng đảo chiều hay đảo số.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phân tử $\mathrm{O_2}$ đi từ máu vào tế bào cơ chủ yếu theo cách nào?`,
      options: [r`Vận chuyển chủ động qua bơm.`, r`Khuếch tán đơn giản qua lớp kép phospholipid.`, r`Thực bào.`, r`Xuất bào.`],
      answer: 1,
      explain: r`$\mathrm{O_2}$ là phân tử nhỏ, không phân cực, đi thẳng qua lớp phospholipid theo gradient nồng độ (nồng độ trong máu cao hơn trong tế bào), không cần ATP.`,
    },
    {
      kind: "choice",
      q: r`Bơm sodium - potassium trên màng một tế bào thần kinh dùng $600$ phân tử ATP. Số ion được vận chuyển là`,
      options: [
        r`$1200$ $\mathrm{Na^+}$ ra ngoài và $1800$ $\mathrm{K^+}$ vào trong.`,
        r`$600$ $\mathrm{Na^+}$ ra ngoài và $600$ $\mathrm{K^+}$ vào trong.`,
        r`$1800$ $\mathrm{Na^+}$ ra ngoài và $1200$ $\mathrm{K^+}$ vào trong.`,
        r`$1800$ $\mathrm{Na^+}$ vào trong và $1200$ $\mathrm{K^+}$ ra ngoài.`,
      ],
      answer: 2,
      steps: [
        r`Mỗi ATP: $3$ $\mathrm{Na^+}$ ra ngoài, $2$ $\mathrm{K^+}$ vào trong.`,
        r`$\mathrm{Na^+}$: $600 \cdot 3 = 1800$ ion ra ngoài.`,
        r`$\mathrm{K^+}$: $600 \cdot 2 = 1200$ ion vào trong. Đáp án C.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bóc lớp biểu bì lá cây thài lài tía, đặt lên lam kính, nhỏ dung dịch $\mathrm{NaCl}$ đậm đặc rồi quan sát dưới kính hiển vi: khối tế bào chất co lại, tách khỏi thành tế bào. Sau đó nhỏ nước cất vào mẫu, tế bào dần trở lại như cũ.`,
      statements: [
        {
          text: r`Dung dịch $\mathrm{NaCl}$ đậm đặc là môi trường ưu trương so với tế bào.`,
          answer: true,
          explain: r`Nồng độ chất tan bên ngoài cao hơn trong tế bào nên nước đi ra, tế bào co nguyên sinh.`,
        },
        {
          text: r`Khi tế bào co nguyên sinh, thành cellulose cũng co lại theo khối tế bào chất.`,
          answer: false,
          explain: r`Thành cellulose cứng, gần như giữ nguyên; chỉ màng sinh chất và tế bào chất co lại, tách khỏi thành.`,
        },
        {
          text: r`Khi nhỏ nước cất, nước đi vào tế bào làm tế bào phản co nguyên sinh.`,
          answer: true,
          explain: r`Nước cất là môi trường nhược trương, nước thẩm thấu vào, khối tế bào chất trương trở lại áp sát thành.`,
        },
        {
          text: r`Tế bào chỉ phản co nguyên sinh được nếu nó vẫn còn sống.`,
          answer: true,
          explain: r`Tế bào chết thì màng mất tính bán thấm, không còn giữ chất tan, nên không hút nước trở lại được. Vì vậy thí nghiệm này còn dùng để phân biệt tế bào sống và chết.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Cho hồng cầu người vào nước cất. Sau một thời gian, hiện tượng xảy ra là`,
      options: [
        r`hồng cầu teo lại vì mất nước.`,
        r`hồng cầu co nguyên sinh, tách khỏi thành tế bào.`,
        r`hồng cầu giữ nguyên hình dạng.`,
        r`hồng cầu trương lên và vỡ.`,
      ],
      answer: 3,
      explain: r`Nước cất nhược trương so với hồng cầu nên nước đi vào; hồng cầu không có thành tế bào nên trương lên và vỡ. Co nguyên sinh chỉ có ở tế bào có thành, trong môi trường ưu trương.`,
    },
    {
      kind: "short",
      q: r`Ngâm các mẫu khoai lang cùng khối lượng trong dung dịch sucrose 2 giờ. Ở $0{,}1$ M khối lượng tăng $8\%$; ở $0{,}3$ M khối lượng giảm $4\%$. Coi khối lượng thay đổi tỉ lệ thuận với nồng độ trong đoạn này. Nồng độ sucrose đẳng trương với tế bào khoai lang là bao nhiêu M? (Làm tròn đến hàng phần trăm.)`,
      answer: "0,23",
      steps: [
        r`Từ $0{,}1$ M đến $0{,}3$ M, khối lượng thay đổi từ $+8\%$ đến $-4\%$: giảm tổng cộng $12\%$ khi nồng độ tăng $0{,}2$ M.`,
        r`Đẳng trương là lúc thay đổi $0\%$: cần giảm $8\%$ kể từ $0{,}1$ M.`,
        r`Nồng độ cần tăng thêm: $0{,}2 \cdot \dfrac{8}{12} \approx 0{,}133$ M.`,
        r`Nồng độ đẳng trương $\approx 0{,}1 + 0{,}133 = 0{,}233$ M, làm tròn $0{,}23$.`,
      ],
    },
  ],
};
