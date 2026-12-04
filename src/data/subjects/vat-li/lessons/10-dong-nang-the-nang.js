// Vật lí 10, chương 4: Động năng và thế năng.
const r = String.raw;

export default {
  title: "Động năng và thế năng",
  goals: [
    r`Tính được động năng $W_{\text{đ}} = \dfrac{1}{2}mv^2$ của một vật.`,
    r`Dùng được định lí động năng: công của hợp lực bằng độ biến thiên động năng.`,
    r`Tính được thế năng trọng trường $W_t = mgh$ và hiểu thế năng phụ thuộc vào cách chọn gốc thế năng.`,
    r`Liên hệ được công của trọng lực với độ giảm thế năng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Một quả bóng đang bay có thể làm vỡ kính. Một hòn đá nằm yên trên mép vách núi cũng nguy hiểm: nếu rơi, nó có thể gây hại. Cả hai đều mang năng lượng. Quả bóng có năng lượng vì đang chuyển động, hòn đá có năng lượng vì ở trên cao.`,
    },
    { type: "heading", text: "Động năng" },
    {
      type: "key",
      title: "Động năng",
      text: r`Động năng là năng lượng vật có được do chuyển động: $W_{\text{đ}} = \dfrac{1}{2}mv^2$. Trong đó $m$ (kg) là khối lượng, $v$ (m/s) là tốc độ của vật, $W_{\text{đ}}$ tính bằng jun (J). Động năng luôn không âm.`,
    },
    {
      type: "text",
      text: r`Động năng tỉ lệ với bình phương tốc độ. Tốc độ tăng gấp đôi thì động năng tăng gấp bốn. Vì vậy xe chạy nhanh khi đâm vào vật cản thì hậu quả nặng hơn rất nhiều.`,
    },
    {
      type: "key",
      title: "Định lí động năng",
      text: r`Công của hợp lực tác dụng lên vật bằng độ biến thiên động năng của vật: $A = W_{\text{đ}2} - W_{\text{đ}1} = \dfrac{1}{2}mv_2^2 - \dfrac{1}{2}mv_1^2$. Hợp lực sinh công dương thì động năng tăng; sinh công âm thì động năng giảm.`,
    },
    {
      type: "example",
      q: r`Một ô tô khối lượng $1200\ \mathrm{kg}$ đang chạy với tốc độ $54\ \mathrm{km/h}$ thì hãm phanh và dừng lại sau $30\ \mathrm{m}$. Tính động năng ban đầu của xe và độ lớn lực hãm trung bình.`,
      steps: [
        r`Đổi $v_1 = 54\ \mathrm{km/h} = 15\ \mathrm{m/s}$.`,
        r`$W_{\text{đ}1} = \dfrac{1}{2} \cdot 1200 \cdot 15^2 = 135\,000\ \mathrm{J} = 135\ \mathrm{kJ}$.`,
        r`Xe dừng lại nên $W_{\text{đ}2} = 0$. Định lí động năng: $A_h = 0 - 135\,000 = -135\,000\ \mathrm{J}$.`,
        r`Lực hãm ngược hướng chuyển động: $A_h = -F_h s$, nên $F_h = \dfrac{135\,000}{30}$.`,
        r`$F_h = 4500\ \mathrm{N}$.`,
      ],
    },
    { type: "heading", text: "Thế năng trọng trường" },
    {
      type: "key",
      title: "Thế năng trọng trường",
      text: r`Thế năng trọng trường là năng lượng vật có do ở một độ cao so với mặt đất: $W_t = mgh$. Trong đó $h$ (m) là độ cao của vật so với vị trí chọn làm gốc thế năng (ở gốc, $W_t = 0$). Vật ở dưới gốc thì $h < 0$ và $W_t < 0$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="15" y1="180" x2="305" y2="180"/><line x1="60" y1="180" x2="60" y2="40" stroke-width="5"/><line x1="60" y1="60" x2="150" y2="35" stroke-width="3"/><circle cx="130" cy="52" r="9" fill="#38b6ff" stroke="#38b6ff"/><rect x="190" y="152" width="80" height="6"/><line x1="200" y1="158" x2="200" y2="180"/><line x1="260" y1="158" x2="260" y2="180"/><line x1="130" y1="152" x2="290" y2="152" stroke-width="1" stroke-dasharray="4 3"/><line x1="122" y1="52" x2="290" y2="52" stroke-width="1" stroke-dasharray="4 3"/><line x1="285.0" y1="116.0" x2="285.0" y2="60.0"/><path d="M285.0 52.0 L289.5 62.0 L280.5 62.0 z" fill="currentColor" stroke="none"/><line x1="285.0" y1="116.0" x2="285.0" y2="172.0"/><path d="M285.0 180.0 L280.5 170.0 L289.5 170.0 z" fill="currentColor" stroke="none"/><line x1="285" y1="116" x2="285" y2="116"/><line x1="110.0" y1="102.0" x2="110.0" y2="60.0"/><path d="M110.0 52.0 L114.5 62.0 L105.5 62.0 z" fill="currentColor" stroke="none"/><line x1="110.0" y1="102.0" x2="110.0" y2="144.0"/><path d="M110.0 152.0 L105.5 142.0 L114.5 142.0 z" fill="currentColor" stroke="none"/><text x="280" y="121" font-size="13" text-anchor="end" fill="currentColor" stroke="none">4 m</text><text x="116" y="108" font-size="13" text-anchor="start" fill="currentColor" stroke="none">3,2 m</text><text x="230" y="146" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">mặt bàn</text><text x="160" y="196" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">mặt đất</text></svg>`,
      caption: r`Quả bưởi trên cành cao 4 m so với mặt đất, nhưng chỉ cao 3,2 m so với mặt bàn cao 0,8 m. Thế năng của quả bưởi phụ thuộc vào việc ta chọn gốc thế năng ở đâu.`,
    },
    {
      type: "example",
      q: r`Quả bưởi khối lượng $1{,}5\ \mathrm{kg}$ ở độ cao $4\ \mathrm{m}$ so với mặt đất, như hình trên. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Tính thế năng của quả bưởi khi chọn gốc thế năng (a) tại mặt đất; (b) tại mặt bàn cao $0{,}8\ \mathrm{m}$.`,
      steps: [
        r`(a) Gốc tại mặt đất: $h = 4\ \mathrm{m}$.`,
        r`$W_t = mgh = 1{,}5 \cdot 9{,}8 \cdot 4 = 58{,}8\ \mathrm{J}$.`,
        r`(b) Gốc tại mặt bàn: $h = 4 - 0{,}8 = 3{,}2\ \mathrm{m}$.`,
        r`$W_t = 1{,}5 \cdot 9{,}8 \cdot 3{,}2 = 47{,}04\ \mathrm{J}$. Vậy (a) $58{,}8\ \mathrm{J}$; (b) khoảng $47\ \mathrm{J}$.`,
      ],
    },
    {
      type: "text",
      text: r`Giá trị thế năng thay đổi theo gốc, nhưng độ biến thiên thế năng thì không. Khi vật đi từ độ cao $h_1$ xuống độ cao $h_2$, công của trọng lực là $A_P = mg(h_1 - h_2) = W_{t1} - W_{t2}$. Vật đi xuống: trọng lực sinh công dương, thế năng giảm. Vật đi lên: trọng lực sinh công âm, thế năng tăng.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$W_{\text{đ}} = \dfrac{1}{2}mv^2$, luôn không âm. Định lí động năng: $A_{hl} = W_{\text{đ}2} - W_{\text{đ}1}$. $W_t = mgh$, với $h$ đo từ gốc thế năng; giá trị $W_t$ phụ thuộc gốc, có thể âm. Công của trọng lực bằng độ giảm thế năng: $A_P = W_{t1} - W_{t2}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên bình phương tốc độ, hoặc quên hệ số $\dfrac{1}{2}$ trong động năng.`,
        r`Lỗi hay gặp: để tốc độ ở km/h hoặc khối lượng ở gam khi tính động năng.`,
        r`Lỗi hay gặp: lấy $h$ là độ cao so với mặt đất trong khi đề bài chọn gốc thế năng ở chỗ khác.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nếu khối lượng của vật giữ nguyên còn tốc độ tăng gấp 2 lần thì động năng của vật`,
      options: [r`tăng gấp 2 lần.`, r`tăng gấp 4 lần.`, r`tăng gấp $\sqrt{2}$ lần.`, r`tăng gấp 8 lần.`],
      answer: 1,
      explain: r`$W_{\text{đ}} = \dfrac{1}{2}mv^2$ tỉ lệ với $v^2$. Tốc độ gấp 2 thì $v^2$ gấp $2^2 = 4$, nên động năng gấp 4 lần.`,
    },
    {
      kind: "choice",
      q: r`Một viên bi khối lượng $200\ \mathrm{g}$ lăn với tốc độ $5\ \mathrm{m/s}$. Động năng của viên bi là`,
      options: [r`$2{,}5\ \mathrm{J}$.`, r`$5\ \mathrm{J}$.`, r`$0{,}5\ \mathrm{J}$.`, r`$2500\ \mathrm{J}$.`],
      answer: 0,
      steps: [
        r`Đổi $m = 200\ \mathrm{g} = 0{,}2\ \mathrm{kg}$.`,
        r`$W_{\text{đ}} = \dfrac{1}{2} \cdot 0{,}2 \cdot 5^2 = 0{,}1 \cdot 25 = 2{,}5\ \mathrm{J}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một chậu cây khối lượng $2\ \mathrm{kg}$ đặt trên ban công cao $10\ \mathrm{m}$ so với mặt đất. Lấy $g = 10\ \mathrm{m/s^2}$.`,
      statements: [
        { text: r`Chọn gốc thế năng tại mặt đất thì thế năng của chậu cây là $200\ \mathrm{J}$.`, answer: true, steps: [r`$h = 10\ \mathrm{m}$.`, r`$W_t = mgh = 2 \cdot 10 \cdot 10 = 200\ \mathrm{J}$. Phát biểu đúng.`] },
        {
          text: r`Chọn gốc thế năng tại sân thượng cao $16\ \mathrm{m}$ so với mặt đất thì thế năng của chậu cây là $-120\ \mathrm{J}$.`,
          answer: true,
          steps: [r`Chậu cây ở dưới gốc: $h = 10 - 16 = -6\ \mathrm{m}$.`, r`$W_t = 2 \cdot 10 \cdot (-6) = -120\ \mathrm{J}$. Phát biểu đúng.`],
        },
        { text: r`Thế năng của chậu cây không phụ thuộc vào việc chọn gốc thế năng.`, answer: false, explain: r`Hai phát biểu trên cho hai giá trị khác nhau ($200\ \mathrm{J}$ và $-120\ \mathrm{J}$) với cùng một vị trí. Thế năng phụ thuộc gốc; chỉ độ biến thiên thế năng là không phụ thuộc gốc.` },
        {
          text: r`Nếu chậu cây rơi từ ban công xuống mặt đất thì công của trọng lực là $-200\ \mathrm{J}$.`,
          answer: false,
          steps: [r`Vật đi xuống, trọng lực cùng hướng dịch chuyển nên công dương.`, r`$A_P = mg(h_1 - h_2) = 2 \cdot 10 \cdot (10 - 0) = 200\ \mathrm{J}$, không phải $-200\ \mathrm{J}$. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một ô tô khối lượng 1 tấn tăng tốc từ $36\ \mathrm{km/h}$ lên $72\ \mathrm{km/h}$. Công của hợp lực tác dụng lên xe trong quá trình đó bằng bao nhiêu kJ?`,
      answer: "150",
      steps: [
        r`Đổi: $m = 1000\ \mathrm{kg}$, $v_1 = 10\ \mathrm{m/s}$, $v_2 = 20\ \mathrm{m/s}$.`,
        r`$W_{\text{đ}1} = \dfrac{1}{2} \cdot 1000 \cdot 10^2 = 50\,000\ \mathrm{J}$; $W_{\text{đ}2} = \dfrac{1}{2} \cdot 1000 \cdot 20^2 = 200\,000\ \mathrm{J}$.`,
        r`$A = W_{\text{đ}2} - W_{\text{đ}1} = 150\,000\ \mathrm{J} = 150\ \mathrm{kJ}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một viên đạn khối lượng $10\ \mathrm{g}$ bay ngang với tốc độ $400\ \mathrm{m/s}$, xuyên qua tấm gỗ dày $5\ \mathrm{cm}$ và ra khỏi tấm gỗ với tốc độ $200\ \mathrm{m/s}$. Lực cản trung bình của tấm gỗ có độ lớn bao nhiêu kN?`,
      answer: "12",
      steps: [
        r`Đổi $m = 0{,}01\ \mathrm{kg}$, $s = 0{,}05\ \mathrm{m}$.`,
        r`Độ biến thiên động năng: $\dfrac{1}{2} \cdot 0{,}01 \cdot (200^2 - 400^2) = -600\ \mathrm{J}$.`,
        r`Lực cản ngược hướng chuyển động: $-F_c s = -600$, nên $F_c = \dfrac{600}{0{,}05} = 12\,000\ \mathrm{N}$.`,
        r`$F_c = 12\ \mathrm{kN}$.`,
      ],
    },
  ],
};
