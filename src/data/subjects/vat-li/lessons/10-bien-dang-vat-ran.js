// Vật lí 10, chương 7: Biến dạng kéo và biến dạng nén. Đặc tính của lò xo.
const r = String.raw;

export default {
  title: "Biến dạng kéo và biến dạng nén. Đặc tính của lò xo",
  goals: [
    r`Phân biệt được biến dạng kéo và biến dạng nén; biến dạng đàn hồi và biến dạng dẻo (không đàn hồi).`,
    r`Nêu được các đặc tính của lò xo: chiều dài tự nhiên, độ dãn (độ nén), giới hạn đàn hồi, độ cứng.`,
    r`Đọc được đồ thị lực – độ dãn của lò xo từ số liệu thí nghiệm.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Kéo nhẹ một sợi dây chun rồi thả ra, nó co lại như cũ. Kéo một chiếc lò xo đồ chơi thật mạnh, nó dãn ra mãi và không co lại được nữa. Vì sao cùng là kéo mà kết quả lại khác nhau? Câu trả lời nằm ở giới hạn đàn hồi.`,
    },
    { type: "heading", text: "Biến dạng kéo và biến dạng nén" },
    {
      type: "text",
      text: r`Khi có lực tác dụng, vật rắn bị thay đổi hình dạng hoặc kích thước: vật bị biến dạng. Xét một thanh hoặc một lò xo chịu hai lực dọc theo trục:`,
    },
    {
      type: "list",
      items: [
        r`Biến dạng kéo: hai lực hướng ra xa nhau, vật dài ra. Ví dụ: dây treo đèn, dây cáp cần cẩu, lò xo treo vật.`,
        r`Biến dạng nén: hai lực hướng vào nhau, vật ngắn lại. Ví dụ: chân bàn, cột nhà, lò xo trong yên xe đạp khi em ngồi lên.`,
      ],
    },
    {
      type: "key",
      title: "Biến dạng đàn hồi và biến dạng dẻo",
      text: r`Biến dạng đàn hồi: khi thôi tác dụng lực, vật lấy lại được hình dạng và kích thước ban đầu. Biến dạng dẻo (biến dạng không đàn hồi): vật không lấy lại được hình dạng ban đầu. Giới hạn đàn hồi là giới hạn mà trong đó vật còn giữ được tính đàn hồi; vượt quá giới hạn này, vật bị biến dạng dẻo.`,
    },
    { type: "heading", text: "Đặc tính của lò xo" },
    {
      type: "list",
      items: [
        r`Chiều dài tự nhiên $l_0$: chiều dài của lò xo khi không bị kéo hay nén.`,
        r`Độ biến dạng: $\Delta l = l - l_0$, với $l$ là chiều dài lúc bị biến dạng. Lò xo bị kéo thì $\Delta l > 0$ (độ dãn); bị nén thì $\Delta l < 0$, độ lớn $|\Delta l|$ gọi là độ nén.`,
        r`Lực đàn hồi: lò xo bị biến dạng tác dụng lực lên vật gây ra biến dạng, ngược chiều với biến dạng. Bị kéo dãn thì lò xo kéo vào; bị nén thì lò xo đẩy ra.`,
      ],
    },
    {
      type: "example",
      q: r`Một lò xo có chiều dài tự nhiên $20\ \mathrm{cm}$. Treo một vật vào thì lò xo dài $24\ \mathrm{cm}$. Đặt lò xo đứng trên bàn rồi đè lên thì nó chỉ còn dài $17\ \mathrm{cm}$. Tính độ dãn và độ nén của lò xo trong hai trường hợp.`,
      steps: [
        r`Khi treo vật: $\Delta l = 24 - 20 = 4\ \mathrm{cm} > 0$. Lò xo bị kéo, độ dãn $4\ \mathrm{cm}$.`,
        r`Khi đè: $\Delta l = 17 - 20 = -3\ \mathrm{cm} < 0$. Lò xo bị nén.`,
        r`Độ dãn $4\ \mathrm{cm}$; độ nén $3\ \mathrm{cm}$.`,
      ],
    },
    {
      type: "text",
      text: r`Thí nghiệm: treo lần lượt các quả nặng vào một lò xo, đo lực kéo $F$ (bằng trọng lượng các quả nặng) và độ dãn $\Delta l$. Vẽ đồ thị $F$ theo $\Delta l$, ta được kết quả như hình dưới.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="45" y1="165" x2="300" y2="165"/><line x1="45" y1="165" x2="45" y2="15"/><path d="M308.0 165.0 L298.0 169.5 L298.0 160.5 z" fill="currentColor" stroke="none"/><path d="M45.0 8.0 L49.5 18.0 L40.5 18.0 z" fill="currentColor" stroke="none"/><line x1="45" y1="165" x2="205" y2="65" stroke="#38b6ff" stroke-width="2.4"/><path d="M205 65 Q245 42 285 38" stroke-width="2.2" stroke-dasharray="6 4"/><line x1="205" y1="65" x2="205" y2="165" stroke-width="1" stroke-dasharray="3 3"/><circle cx="205" cy="65" r="3.5" fill="currentColor"/><text x="55" y="16" font-size="13" text-anchor="start" fill="currentColor" stroke="none">F</text><text x="300" y="190" font-size="13" text-anchor="end" fill="currentColor" stroke="none">Δl</text><text x="205" y="182" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">giới hạn đàn hồi</text><text x="118" y="100" font-size="12" text-anchor="end" fill="currentColor" stroke="none">đoạn thẳng</text></svg>`,
      caption: r`Đồ thị lực kéo F theo độ dãn Δl của một lò xo. Trong giới hạn đàn hồi, đồ thị là đoạn thẳng đi qua gốc toạ độ: F tỉ lệ thuận với Δl. Vượt quá giới hạn đàn hồi (nét đứt), đồ thị cong và lò xo không còn co lại như cũ.`,
    },
    {
      type: "key",
      title: "Độ cứng của lò xo",
      text: r`Trong giới hạn đàn hồi, tỉ số $k = \dfrac{F}{|\Delta l|}$ không đổi với mỗi lò xo, gọi là độ cứng của lò xo, đơn vị N/m. Lò xo càng cứng thì càng khó kéo dãn: cùng một lực, lò xo cứng hơn dãn ít hơn. Trên đồ thị, đoạn thẳng càng dốc thì lò xo càng cứng.`,
    },
    {
      type: "example",
      q: r`Treo các quả nặng vào một lò xo có chiều dài tự nhiên $15\ \mathrm{cm}$, kết quả đo ghi trong bảng. Tính độ cứng của lò xo.`,
      table: { head: ["Lực kéo F (N)", "0", "1", "2", "3"], rows: [["Chiều dài l (cm)", "15", "17", "19", "21"]] },
      steps: [
        r`Độ dãn ứng với từng lực: $\Delta l = l - 15$, lần lượt là $0$; $2$; $4$; $6\ \mathrm{cm}$.`,
        r`Tỉ số $\dfrac{F}{\Delta l}$: $\dfrac{1}{2} = \dfrac{2}{4} = \dfrac{3}{6} = 0{,}5\ \mathrm{N/cm}$. Tỉ số không đổi: lò xo vẫn trong giới hạn đàn hồi.`,
        r`Đổi: $0{,}5\ \mathrm{N/cm} = \dfrac{0{,}5\ \mathrm{N}}{0{,}01\ \mathrm{m}} = 50\ \mathrm{N/m}$.`,
        r`Độ cứng của lò xo là $k = 50\ \mathrm{N/m}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Biến dạng kéo: vật dài ra; biến dạng nén: vật ngắn lại. Trong giới hạn đàn hồi, vật trở lại hình dạng cũ khi thôi tác dụng lực. Lò xo: $\Delta l = l - l_0$; lực đàn hồi ngược chiều biến dạng; trong giới hạn đàn hồi, $\dfrac{F}{|\Delta l|} = k$ không đổi (độ cứng, N/m).`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: lấy chiều dài $l$ làm độ dãn. Độ dãn là phần dài thêm, $l - l_0$.`,
        r`Lỗi hay gặp: để độ dãn ở cm khi tính độ cứng theo N/m. $1\ \mathrm{N/cm} = 100\ \mathrm{N/m}$.`,
        r`Lỗi hay gặp: dùng tỉ lệ thuận giữa lực và độ dãn cả khi đã vượt giới hạn đàn hồi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Biến dạng đàn hồi là biến dạng mà`,
      options: [
        r`vật lấy lại hình dạng và kích thước ban đầu khi thôi tác dụng lực.`,
        r`vật bị dài ra khi chịu lực.`,
        r`vật bị ngắn lại khi chịu lực.`,
        r`vật giữ nguyên hình dạng mới khi thôi tác dụng lực.`,
      ],
      answer: 0,
      explain: r`Biến dạng đàn hồi là biến dạng mất đi khi thôi tác dụng lực. Dài ra hay ngắn lại là biến dạng kéo hay nén, có thể đàn hồi hoặc không. Giữ nguyên hình dạng mới là biến dạng dẻo.`,
    },
    {
      kind: "choice",
      q: r`Vật nào sau đây đang chịu biến dạng nén?`,
      options: [r`Sợi dây treo chiếc đèn chùm.`, r`Dây cáp kéo thang máy.`, r`Sợi dây chun đang buộc túi.`, r`Chân ghế khi có người ngồi lên.`],
      answer: 3,
      explain: r`Chân ghế bị ép giữa sức nặng của người (hướng xuống) và lực đỡ của sàn (hướng lên): hai lực hướng vào nhau, chân ghế ngắn lại một chút. Ba vật còn lại đều bị kéo dãn.`,
    },
    {
      kind: "tf",
      q: r`Đồ thị bên cho biết lực kéo $F$ theo độ dãn $\Delta l$ của một lò xo trong một thí nghiệm. Đoạn nét đứt là phần lò xo đã bị kéo quá giới hạn đàn hồi.`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="45" y1="165" x2="305" y2="165"/><line x1="45" y1="165" x2="45" y2="20"/><path d="M312.0 165.0 L302.0 169.5 L302.0 160.5 z" fill="currentColor" stroke="none"/><path d="M45.0 12.0 L49.5 22.0 L40.5 22.0 z" fill="currentColor" stroke="none"/><line x1="93" y1="162" x2="93" y2="168" stroke-width="1.2"/><text x="93" y="182" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">2</text><line x1="141" y1="162" x2="141" y2="168" stroke-width="1.2"/><text x="141" y="182" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">4</text><line x1="189" y1="162" x2="189" y2="168" stroke-width="1.2"/><text x="189" y="182" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">6</text><line x1="237" y1="162" x2="237" y2="168" stroke-width="1.2"/><text x="237" y="182" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">8</text><line x1="285" y1="162" x2="285" y2="168" stroke-width="1.2"/><text x="285" y="182" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">10</text><line x1="42" y1="140" x2="48" y2="140" stroke-width="1.2"/><text x="36" y="144" font-size="12" text-anchor="end" fill="currentColor" stroke="none">1</text><line x1="42" y1="115" x2="48" y2="115" stroke-width="1.2"/><text x="36" y="119" font-size="12" text-anchor="end" fill="currentColor" stroke="none">2</text><line x1="42" y1="90" x2="48" y2="90" stroke-width="1.2"/><text x="36" y="94" font-size="12" text-anchor="end" fill="currentColor" stroke="none">3</text><line x1="42" y1="65" x2="48" y2="65" stroke-width="1.2"/><text x="36" y="69" font-size="12" text-anchor="end" fill="currentColor" stroke="none">4</text><line x1="45" y1="165" x2="237" y2="65" stroke="#38b6ff" stroke-width="2.4"/><path d="M237 65 Q261 54.999999999999986 285 52.5" stroke-width="2.2" stroke-dasharray="6 4"/><g stroke-width="1" stroke-dasharray="3 3"><line x1="45" y1="65" x2="237" y2="65"/><line x1="237" y1="65" x2="237" y2="165"/></g><text x="55" y="22" font-size="12" text-anchor="start" fill="currentColor" stroke="none">F (N)</text><text x="305" y="198" font-size="12" text-anchor="end" fill="currentColor" stroke="none">Δl (cm)</text></svg>`,
      statements: [
        { text: r`Khi lực kéo không quá $4\ \mathrm{N}$, độ dãn của lò xo tỉ lệ thuận với lực kéo.`, answer: true, explain: r`Từ 0 đến $4\ \mathrm{N}$ (độ dãn đến $8\ \mathrm{cm}$), đồ thị là đoạn thẳng đi qua gốc toạ độ, nên $F$ tỉ lệ thuận với $\Delta l$.` },
        { text: r`Khi lực kéo là $2\ \mathrm{N}$, lò xo dãn $4\ \mathrm{cm}$.`, answer: true, steps: [r`Trên đoạn thẳng, $4\ \mathrm{N}$ ứng với $8\ \mathrm{cm}$.`, r`Tỉ lệ thuận: $2\ \mathrm{N}$ ứng với $\dfrac{2}{4} \cdot 8 = 4\ \mathrm{cm}$. Phát biểu đúng.`] },
        {
          text: r`Độ cứng của lò xo là $0{,}5\ \mathrm{N/m}$.`,
          answer: false,
          steps: [r`$k = \dfrac{F}{\Delta l} = \dfrac{4\ \mathrm{N}}{8\ \mathrm{cm}} = 0{,}5\ \mathrm{N/cm}$.`, r`Đổi: $\dfrac{4}{0{,}08} = 50\ \mathrm{N/m}$, không phải $0{,}5\ \mathrm{N/m}$. Phát biểu sai.`],
        },
        { text: r`Sau khi kéo lò xo dãn $10\ \mathrm{cm}$ rồi thả ra, lò xo trở về đúng chiều dài tự nhiên ban đầu.`, answer: false, explain: r`Độ dãn $10\ \mathrm{cm}$ nằm trên phần nét đứt, đã vượt quá giới hạn đàn hồi (khoảng $8\ \mathrm{cm}$). Lò xo bị biến dạng dẻo, không trở về chiều dài ban đầu.` },
      ],
    },
    {
      kind: "short",
      q: r`Một lò xo có chiều dài tự nhiên $25\ \mathrm{cm}$. Treo vật $200\ \mathrm{g}$ thì lò xo dài $27\ \mathrm{cm}$. Thay bằng vật $500\ \mathrm{g}$ (lò xo vẫn trong giới hạn đàn hồi) thì lò xo dài bao nhiêu xentimét?`,
      answer: "30",
      steps: [
        r`Vật $200\ \mathrm{g}$: độ dãn $27 - 25 = 2\ \mathrm{cm}$.`,
        r`Trong giới hạn đàn hồi, độ dãn tỉ lệ thuận với lực kéo, tức là với khối lượng vật treo: vật $500\ \mathrm{g}$ cho độ dãn $2 \cdot \dfrac{500}{200} = 5\ \mathrm{cm}$.`,
        r`Chiều dài lò xo: $25 + 5 = 30\ \mathrm{cm}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Kéo một lò xo bằng lực $6\ \mathrm{N}$ thì lò xo dãn $3\ \mathrm{cm}$ (trong giới hạn đàn hồi). Độ cứng của lò xo bằng bao nhiêu N/m?`,
      answer: "200",
      steps: [r`Đổi $\Delta l = 3\ \mathrm{cm} = 0{,}03\ \mathrm{m}$.`, r`$k = \dfrac{F}{\Delta l} = \dfrac{6}{0{,}03} = 200\ \mathrm{N/m}$.`],
    },
  ],
};
