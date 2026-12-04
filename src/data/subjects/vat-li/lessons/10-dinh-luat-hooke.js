// Vật lí 10, chương 7: Định luật Hooke.
const r = String.raw;

export default {
  title: "Định luật Hooke",
  goals: [
    r`Phát biểu được định luật Hooke: $F_{\text{đh}} = k|\Delta l|$ trong giới hạn đàn hồi.`,
    r`Xác định được hướng của lực đàn hồi của lò xo.`,
    r`Tính được độ cứng, độ dãn, chiều dài lò xo khi treo vật ở trạng thái cân bằng: $k\Delta l = mg$.`,
    r`Giải thích được nguyên tắc của lực kế lò xo.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Chiếc cân treo ngoài chợ chỉ có một lò xo và một cái kim, thế mà đo được khối lượng cá, thịt khá chính xác. Bí quyết là lò xo dãn ra đều đặn theo lực kéo. Quy luật đơn giản ấy do nhà khoa học người Anh Robert Hooke tìm ra từ thế kỉ 17.`,
    },
    { type: "heading", text: "Định luật Hooke" },
    {
      type: "key",
      title: "Định luật Hooke",
      text: r`Trong giới hạn đàn hồi, độ lớn lực đàn hồi của lò xo tỉ lệ thuận với độ biến dạng của lò xo: $F_{\text{đh}} = k|\Delta l|$. Trong đó $k$ (N/m) là độ cứng của lò xo, $|\Delta l| = |l - l_0|$ (m) là độ dãn hoặc độ nén.`,
    },
    {
      type: "list",
      items: [
        r`Hướng: lực đàn hồi luôn ngược với hướng biến dạng. Lò xo bị kéo dãn thì kéo vật về phía lò xo; bị nén thì đẩy vật ra xa.`,
        r`Điểm đặt: tại vật tiếp xúc với đầu lò xo.`,
        r`Độ cứng $k$ phụ thuộc vào vật liệu, độ dày của dây, đường kính vòng xoắn và chiều dài của lò xo.`,
      ],
    },
    { type: "heading", text: "Lò xo treo vật" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 230" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="30" y1="20" x2="290" y2="20" stroke-width="3"/><polyline points="90.0,20.0 90.0,28.0 102.0,32.6 78.0,41.9 102.0,51.1 78.0,60.4 102.0,69.6 78.0,78.9 102.0,88.1 78.0,97.4 90.0,102.0 90.0,110.0"/><polyline points="200.0,20.0 200.0,28.0 212.0,35.1 188.0,49.4 212.0,63.6 188.0,77.9 212.0,92.1 188.0,106.4 212.0,120.6 188.0,134.9 200.0,142.0 200.0,150.0"/><rect x="185" y="150" width="30" height="26" fill="#38b6ff" stroke="#38b6ff"/><g stroke-width="1" stroke-dasharray="3 3"><line x1="70" y1="110" x2="260" y2="110"/><line x1="215" y1="150" x2="260" y2="150"/></g><line x1="255.0" y1="130.0" x2="255.0" y2="118.0"/><path d="M255.0 110.0 L259.5 120.0 L250.5 120.0 z" fill="currentColor" stroke="none"/><line x1="255.0" y1="130.0" x2="255.0" y2="142.0"/><path d="M255.0 150.0 L250.5 140.0 L259.5 140.0 z" fill="currentColor" stroke="none"/><line x1="40.0" y1="65.0" x2="40.0" y2="28.0"/><path d="M40.0 20.0 L44.5 30.0 L35.5 30.0 z" fill="currentColor" stroke="none"/><line x1="40.0" y1="65.0" x2="40.0" y2="102.0"/><path d="M40.0 110.0 L35.5 100.0 L44.5 100.0 z" fill="currentColor" stroke="none"/><line x1="200.0" y1="163.0" x2="200.0" y2="214.0" stroke-width="2.2"/><path d="M200.0 222.0 L195.5 212.0 L204.5 212.0 z" fill="currentColor" stroke="none"/><line x1="225.0" y1="163.0" x2="225.0" y2="126.0" stroke="#38b6ff" stroke-width="2.2"/><path d="M225.0 118.0 L229.5 128.0 L220.5 128.0 z" fill="#38b6ff" stroke="none"/><text x="262" y="134" font-size="13" text-anchor="start" fill="currentColor" stroke="none">Δl</text><text x="46" y="70" font-size="13" text-anchor="start" fill="currentColor" stroke="none">l₀</text><text x="208" y="220" font-size="13" text-anchor="start" fill="currentColor" stroke="none">P</text><text x="231" y="122" font-size="13" text-anchor="start" fill="currentColor" stroke="none">F</text></svg>`,
      caption: r`Bên trái: lò xo chưa treo vật, dài l₀. Bên phải: treo vật, lò xo dãn thêm Δl. Khi vật đứng yên, lực đàn hồi F hướng lên cân bằng với trọng lực P hướng xuống.`,
    },
    {
      type: "text",
      text: r`Khi vật treo đứng yên, hai lực tác dụng lên vật cân bằng nhau: $F_{\text{đh}} = P$, tức là $k\Delta l = mg$. Từ đó độ dãn $\Delta l = \dfrac{mg}{k}$, và chiều dài lò xo $l = l_0 + \Delta l$.`,
    },
    {
      type: "example",
      q: r`Một lò xo có độ cứng $100\ \mathrm{N/m}$, chiều dài tự nhiên $30\ \mathrm{cm}$, đầu trên cố định. Treo vào đầu dưới một vật khối lượng $400\ \mathrm{g}$. Lấy $g = 10\ \mathrm{m/s^2}$. Tính chiều dài lò xo khi vật đứng yên.`,
      steps: [
        r`Vật cân bằng: $k\Delta l = mg$.`,
        r`$\Delta l = \dfrac{mg}{k} = \dfrac{0{,}4 \cdot 10}{100} = 0{,}04\ \mathrm{m} = 4\ \mathrm{cm}$.`,
        r`$l = l_0 + \Delta l = 30 + 4$.`,
        r`$l = 34\ \mathrm{cm}$.`,
      ],
    },
    {
      type: "example",
      q: r`Treo vật $100\ \mathrm{g}$ vào một lò xo thì lò xo dài $31\ \mathrm{cm}$; treo vật $300\ \mathrm{g}$ thì lò xo dài $35\ \mathrm{cm}$. Lấy $g = 10\ \mathrm{m/s^2}$. Tìm độ cứng và chiều dài tự nhiên của lò xo.`,
      steps: [
        r`Từ vật 1 sang vật 2, lực kéo tăng thêm $\Delta F = (0{,}3 - 0{,}1) \cdot 10 = 2\ \mathrm{N}$, lò xo dài thêm $35 - 31 = 4\ \mathrm{cm} = 0{,}04\ \mathrm{m}$.`,
        r`$k = \dfrac{2}{0{,}04} = 50\ \mathrm{N/m}$.`,
        r`Với vật 1: $\Delta l_1 = \dfrac{m_1 g}{k} = \dfrac{0{,}1 \cdot 10}{50} = 0{,}02\ \mathrm{m} = 2\ \mathrm{cm}$.`,
        r`$l_0 = 31 - 2 = 29\ \mathrm{cm}$. Vậy $k = 50\ \mathrm{N/m}$, $l_0 = 29\ \mathrm{cm}$.`,
      ],
    },
    {
      type: "text",
      text: r`Lực kế lò xo dùng đúng định luật này: độ dãn tỉ lệ với lực kéo, nên các vạch chia trên thước của lực kế cách đều nhau. Cân treo đo trọng lượng $P$ rồi khắc vạch theo khối lượng $m = \dfrac{P}{g}$.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Trong giới hạn đàn hồi: $F_{\text{đh}} = k|\Delta l|$, lực đàn hồi ngược hướng biến dạng. Vật treo cân bằng: $k\Delta l = mg$, $l = l_0 + \Delta l$. Hai lần đo với hai vật khác nhau thì dùng phần chênh lệch: $k = \dfrac{\Delta F}{\Delta l}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: lấy chiều dài $l$ thay cho độ biến dạng $\Delta l$ trong $F = k|\Delta l|$.`,
        r`Lỗi hay gặp: để $\Delta l$ ở cm, $m$ ở gam khi $k$ tính bằng N/m.`,
        r`Lỗi hay gặp: nghĩ lực đàn hồi của lò xo treo vật hướng xuống. Lò xo bị kéo dãn nên kéo vật lên, về phía điểm treo.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị của độ cứng lò xo là`,
      options: [r`N.`, r`N·m.`, r`N/m.`, r`m/N.`],
      answer: 2,
      explain: r`Từ $F = k|\Delta l|$: $k = \dfrac{F}{|\Delta l|}$, đơn vị niutơn chia mét, N/m. Độ cứng cho biết cần bao nhiêu niutơn để lò xo biến dạng $1\ \mathrm{m}$.`,
    },
    {
      kind: "choice",
      q: r`Một lò xo có độ cứng $80\ \mathrm{N/m}$ bị nén $5\ \mathrm{cm}$ (trong giới hạn đàn hồi). Lực đàn hồi của lò xo có độ lớn`,
      options: [r`$400\ \mathrm{N}$.`, r`$4\ \mathrm{N}$.`, r`$16\ \mathrm{N}$.`, r`$0{,}4\ \mathrm{N}$.`],
      answer: 1,
      steps: [r`Đổi $|\Delta l| = 5\ \mathrm{cm} = 0{,}05\ \mathrm{m}$.`, r`$F_{\text{đh}} = k|\Delta l| = 80 \cdot 0{,}05 = 4\ \mathrm{N}$.`],
    },
    {
      kind: "tf",
      q: r`Một lò xo có chiều dài tự nhiên $20\ \mathrm{cm}$, độ cứng $40\ \mathrm{N/m}$, đầu trên cố định. Treo vào đầu dưới một vật $200\ \mathrm{g}$, vật đứng yên. Lấy $g = 10\ \mathrm{m/s^2}$.`,
      statements: [
        { text: r`Độ dãn của lò xo là $5\ \mathrm{cm}$.`, answer: true, steps: [r`$\Delta l = \dfrac{mg}{k} = \dfrac{0{,}2 \cdot 10}{40} = 0{,}05\ \mathrm{m}$.`, r`$0{,}05\ \mathrm{m} = 5\ \mathrm{cm}$. Phát biểu đúng.`] },
        { text: r`Chiều dài của lò xo lúc này là $25\ \mathrm{cm}$.`, answer: true, steps: [r`$l = l_0 + \Delta l = 20 + 5 = 25\ \mathrm{cm}$. Phát biểu đúng.`] },
        { text: r`Lực đàn hồi của lò xo tác dụng lên vật hướng thẳng đứng xuống dưới.`, answer: false, explain: r`Lò xo bị kéo dãn nên lực đàn hồi kéo vật về phía điểm treo, tức là hướng lên, cân bằng với trọng lực hướng xuống.` },
        {
          text: r`Treo thêm một vật $200\ \mathrm{g}$ nữa (tổng $400\ \mathrm{g}$, vẫn trong giới hạn đàn hồi) thì lò xo dài $40\ \mathrm{cm}$.`,
          answer: false,
          steps: [
            r`$\Delta l' = \dfrac{0{,}4 \cdot 10}{40} = 0{,}1\ \mathrm{m} = 10\ \mathrm{cm}$.`,
            r`$l' = 20 + 10 = 30\ \mathrm{cm}$. Chiều dài không tăng gấp đôi; chỉ độ dãn tăng gấp đôi. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Kéo một lò xo bằng lực $6\ \mathrm{N}$ thì lò xo dài $23\ \mathrm{cm}$; kéo bằng lực $10\ \mathrm{N}$ thì lò xo dài $25\ \mathrm{cm}$ (trong giới hạn đàn hồi). Chiều dài tự nhiên của lò xo là bao nhiêu xentimét?`,
      answer: "20",
      steps: [
        r`Lực tăng $10 - 6 = 4\ \mathrm{N}$ thì lò xo dài thêm $25 - 23 = 2\ \mathrm{cm} = 0{,}02\ \mathrm{m}$.`,
        r`$k = \dfrac{4}{0{,}02} = 200\ \mathrm{N/m}$.`,
        r`Với lực $6\ \mathrm{N}$: $\Delta l = \dfrac{6}{200} = 0{,}03\ \mathrm{m} = 3\ \mathrm{cm}$.`,
        r`$l_0 = 23 - 3 = 20\ \mathrm{cm}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Lò xo của một chiếc cân treo có độ cứng $50\ \mathrm{N/m}$. Treo một túi hàng vào cân, khi túi đứng yên thì lò xo dãn $3{,}2\ \mathrm{cm}$. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Khối lượng túi hàng là bao nhiêu gam? (Làm tròn đến hàng đơn vị.)`,
      answer: "163",
      steps: [
        r`Đổi $\Delta l = 3{,}2\ \mathrm{cm} = 0{,}032\ \mathrm{m}$.`,
        r`Lực đàn hồi: $F_{\text{đh}} = k\Delta l = 50 \cdot 0{,}032 = 1{,}6\ \mathrm{N}$.`,
        r`Cân bằng: $mg = F_{\text{đh}}$, nên $m = \dfrac{1{,}6}{9{,}8} \approx 0{,}1633\ \mathrm{kg}$.`,
        r`$m \approx 163\ \mathrm{g}$.`,
      ],
    },
  ],
};
