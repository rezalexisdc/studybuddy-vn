// Vật lí 10, chương 4: Cơ năng và định luật bảo toàn cơ năng.
const r = String.raw;

export default {
  title: "Cơ năng và định luật bảo toàn cơ năng",
  goals: [
    r`Nêu được cơ năng là tổng động năng và thế năng: $W = W_{\text{đ}} + W_t$.`,
    r`Phát biểu được định luật bảo toàn cơ năng và điều kiện áp dụng.`,
    r`Dùng định luật bảo toàn cơ năng để tìm tốc độ, độ cao của vật.`,
    r`Tính được phần cơ năng bị mất khi có ma sát hoặc lực cản.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Trên tàu lượn siêu tốc, toa tàu được kéo lên đỉnh cao nhất rồi thả ra. Từ đó nó tự lao xuống, vọt lên, lại lao xuống mà không cần động cơ. Bí mật nằm ở sự chuyển hoá qua lại giữa động năng và thế năng.`,
    },
    { type: "heading", text: "Cơ năng" },
    {
      type: "key",
      title: "Cơ năng",
      text: r`Cơ năng của vật là tổng động năng và thế năng của nó. Với vật chuyển động trong trọng trường: $W = W_{\text{đ}} + W_t = \dfrac{1}{2}mv^2 + mgh$. Đơn vị: jun (J).`,
    },
    {
      type: "text",
      text: r`Khi vật rơi, độ cao giảm nên thế năng giảm; tốc độ tăng nên động năng tăng. Thế năng đã chuyển hoá thành động năng. Khi vật được ném lên thì ngược lại: động năng chuyển hoá thành thế năng.`,
    },
    {
      type: "key",
      title: "Định luật bảo toàn cơ năng",
      text: r`Khi vật chỉ chịu tác dụng của trọng lực (hoặc các lực khác tác dụng lên vật không sinh công), cơ năng của vật được bảo toàn: $\dfrac{1}{2}mv_1^2 + mgh_1 = \dfrac{1}{2}mv_2^2 + mgh_2$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="165" x2="300" y2="165"/><line x1="40" y1="165" x2="40" y2="15"/><path d="M308.0 165.0 L298.0 169.5 L298.0 160.5 z" fill="currentColor" stroke="none"/><path d="M40.0 8.0 L44.5 18.0 L35.5 18.0 z" fill="currentColor" stroke="none"/><line x1="40" y1="45" x2="270" y2="45" stroke-width="2.2"/><line x1="40" y1="165" x2="270" y2="45" stroke="#38b6ff" stroke-width="2.2"/><line x1="40" y1="45" x2="270" y2="165" stroke-width="2.2" stroke-dasharray="7 4"/><line x1="270" y1="45" x2="270" y2="165" stroke-width="1" stroke-dasharray="3 3"/><text x="30" y="180" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">0</text><text x="270" y="182" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">h₀</text><text x="300" y="194" font-size="13" text-anchor="end" fill="currentColor" stroke="none">h</text><text x="52" y="16" font-size="12" text-anchor="start" fill="currentColor" stroke="none">năng lượng</text><text x="278" y="40" font-size="13" text-anchor="start" fill="currentColor" stroke="none">W</text><text x="262" y="80" font-size="13" text-anchor="end" fill="currentColor" stroke="none">Wt</text><text x="52" y="80" font-size="13" text-anchor="start" fill="currentColor" stroke="none">Wđ</text></svg>`,
      caption: r`Vật được thả rơi từ độ cao h₀, bỏ qua sức cản. Đường liền xanh là thế năng Wt, đường nét đứt là động năng Wđ, đường liền đen nằm ngang là cơ năng W. Thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu, tổng không đổi.`,
    },
    {
      type: "example",
      q: r`Thả rơi một vật từ độ cao $20\ \mathrm{m}$ so với mặt đất, bỏ qua sức cản không khí. Lấy $g = 10\ \mathrm{m/s^2}$. Tìm (a) tốc độ của vật khi chạm đất; (b) độ cao tại đó động năng bằng thế năng (gốc thế năng ở mặt đất).`,
      steps: [
        r`Chỉ có trọng lực sinh công nên cơ năng bảo toàn. Lúc thả: $v = 0$, $W = mgh_0 = m \cdot 10 \cdot 20 = 200m$.`,
        r`(a) Chạm đất: $h = 0$, $W = \dfrac{1}{2}mv^2$. Cho bằng nhau: $\dfrac{1}{2}mv^2 = 200m$, khối lượng $m$ bị triệt tiêu.`,
        r`$v^2 = 400$, nên $v = 20\ \mathrm{m/s}$.`,
        r`(b) Khi $W_{\text{đ}} = W_t$ thì $W = 2W_t = 2mgh$. Do đó $2mgh = mgh_0$, suy ra $h = \dfrac{h_0}{2}$.`,
        r`Vậy (a) $v = 20\ \mathrm{m/s}$; (b) $h = 10\ \mathrm{m}$.`,
      ],
    },
    {
      type: "example",
      q: r`Một em bé trượt từ đỉnh cầu trượt cao $1{,}8\ \mathrm{m}$ (so với chân cầu trượt) xuống, không vận tốc đầu. Bỏ qua ma sát và sức cản. Lấy $g = 10\ \mathrm{m/s^2}$. Tính tốc độ của em bé ở chân cầu trượt.`,
      steps: [
        r`Phản lực của mặt cầu trượt luôn vuông góc với hướng chuyển động nên không sinh công. Chỉ trọng lực sinh công: cơ năng bảo toàn.`,
        r`Chọn gốc thế năng ở chân cầu trượt: $mgh = \dfrac{1}{2}mv^2$.`,
        r`$v = \sqrt{2gh} = \sqrt{2 \cdot 10 \cdot 1{,}8} = \sqrt{36}$.`,
        r`$v = 6\ \mathrm{m/s}$. Kết quả không phụ thuộc vào hình dạng cầu trượt, chỉ phụ thuộc độ cao.`,
      ],
    },
    { type: "heading", text: "Khi có ma sát và lực cản" },
    {
      type: "text",
      text: r`Nếu có ma sát hoặc sức cản không khí, cơ năng không được bảo toàn. Một phần cơ năng chuyển thành nhiệt năng (làm nóng vật và môi trường). Năng lượng toàn phần vẫn bảo toàn, chỉ cơ năng bị giảm. Độ giảm cơ năng bằng độ lớn công của lực ma sát, lực cản: $W_2 - W_1 = A_{ms}$, với $A_{ms} < 0$.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$W = \dfrac{1}{2}mv^2 + mgh$. Chỉ có trọng lực sinh công: cơ năng bảo toàn, thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu. Rơi từ độ cao $h$ không vận tốc đầu: $v = \sqrt{2gh}$. Có ma sát, lực cản: cơ năng giảm, $W_2 - W_1 = A_{ms}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: dùng bảo toàn cơ năng cho bài có ma sát hoặc lực cản đáng kể.`,
        r`Lỗi hay gặp: chọn gốc thế năng ở một chỗ, nhưng lại đo độ cao từ chỗ khác. Chọn một gốc và giữ nguyên trong cả bài.`,
        r`Lỗi hay gặp: nghĩ $W_{\text{đ}} = W_t$ xảy ra ở chính giữa thời gian rơi. Thực ra nó xảy ra ở chính giữa độ cao, khi vật đã rơi được hơn nửa thời gian.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cơ năng của một vật chuyển động trong trọng trường được bảo toàn khi`,
      options: [
        r`vật chuyển động thẳng đều.`,
        r`vật chuyển động với tốc độ không đổi.`,
        r`vật có khối lượng không đổi.`,
        r`vật chỉ chịu tác dụng của trọng lực.`,
      ],
      answer: 3,
      explain: r`Cơ năng bảo toàn khi chỉ trọng lực sinh công. Vật chuyển động đều mà đi lên hay đi xuống thì thế năng thay đổi còn động năng không đổi, nên cơ năng thay đổi: lúc đó có lực khác (lực kéo, lực cản) sinh công.`,
    },
    {
      kind: "choice",
      q: r`Từ mặt đất, ném một vật thẳng đứng lên trên với tốc độ $10\ \mathrm{m/s}$. Bỏ qua sức cản, lấy $g = 10\ \mathrm{m/s^2}$. Độ cao cực đại vật đạt được là`,
      options: [r`$10\ \mathrm{m}$.`, r`$20\ \mathrm{m}$.`, r`$5\ \mathrm{m}$.`, r`$2{,}5\ \mathrm{m}$.`],
      answer: 2,
      steps: [
        r`Gốc thế năng tại mặt đất. Lúc ném: $W = \dfrac{1}{2}mv_0^2$. Ở độ cao cực đại: $v = 0$, $W = mgh_{max}$.`,
        r`$mgh_{max} = \dfrac{1}{2}mv_0^2$, nên $h_{max} = \dfrac{v_0^2}{2g} = \dfrac{100}{20}$.`,
        r`$h_{max} = 5\ \mathrm{m}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Thả rơi một vật khối lượng $0{,}5\ \mathrm{kg}$ từ độ cao $45\ \mathrm{m}$ so với mặt đất. Bỏ qua sức cản không khí, lấy $g = 10\ \mathrm{m/s^2}$, gốc thế năng tại mặt đất.`,
      statements: [
        { text: r`Cơ năng của vật là $225\ \mathrm{J}$.`, answer: true, steps: [r`Lúc thả, $v = 0$: $W = mgh = 0{,}5 \cdot 10 \cdot 45 = 225\ \mathrm{J}$. Phát biểu đúng.`] },
        { text: r`Tốc độ của vật khi chạm đất là $30\ \mathrm{m/s}$.`, answer: true, steps: [r`Bảo toàn cơ năng: $\dfrac{1}{2}mv^2 = mgh$.`, r`$v = \sqrt{2gh} = \sqrt{900} = 30\ \mathrm{m/s}$. Phát biểu đúng.`] },
        {
          text: r`Ở độ cao $15\ \mathrm{m}$, động năng của vật bằng thế năng của nó.`,
          answer: false,
          steps: [
            r`Ở $h = 15\ \mathrm{m}$: $W_t = 0{,}5 \cdot 10 \cdot 15 = 75\ \mathrm{J}$.`,
            r`$W_{\text{đ}} = W - W_t = 225 - 75 = 150\ \mathrm{J}$, gấp đôi thế năng.`,
            r`Động năng bằng thế năng ở độ cao $22{,}5\ \mathrm{m}$ (nửa độ cao ban đầu). Phát biểu sai.`,
          ],
        },
        { text: r`Nếu có sức cản không khí đáng kể thì vật vẫn chạm đất với tốc độ $30\ \mathrm{m/s}$.`, answer: false, explain: r`Sức cản sinh công âm, một phần cơ năng chuyển thành nhiệt. Động năng lúc chạm đất nhỏ hơn $225\ \mathrm{J}$, nên tốc độ nhỏ hơn $30\ \mathrm{m/s}$.` },
      ],
    },
    {
      kind: "short",
      q: r`Một vật nhỏ đang có tốc độ $3\ \mathrm{m/s}$ ở đỉnh một máng trượt thì trượt xuống chân máng, thấp hơn đỉnh $0{,}8\ \mathrm{m}$. Bỏ qua ma sát và sức cản. Lấy $g = 10\ \mathrm{m/s^2}$. Tốc độ của vật ở chân máng bằng bao nhiêu m/s?`,
      answer: "5",
      steps: [
        r`Chọn gốc thế năng ở chân máng. Bảo toàn cơ năng: $\dfrac{1}{2}mv_1^2 + mgh = \dfrac{1}{2}mv_2^2$.`,
        r`Rút gọn $m$: $v_2^2 = v_1^2 + 2gh = 3^2 + 2 \cdot 10 \cdot 0{,}8 = 9 + 16 = 25$.`,
        r`$v_2 = 5\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vật khối lượng $2\ \mathrm{kg}$ trượt không vận tốc đầu từ đỉnh một con dốc cao $5\ \mathrm{m}$. Đến chân dốc, tốc độ của vật là $8\ \mathrm{m/s}$. Lấy $g = 10\ \mathrm{m/s^2}$. Độ lớn công của lực ma sát trên dốc bằng bao nhiêu jun?`,
      answer: "36",
      steps: [
        r`Chọn gốc thế năng ở chân dốc. Cơ năng ở đỉnh: $W_1 = mgh = 2 \cdot 10 \cdot 5 = 100\ \mathrm{J}$.`,
        r`Cơ năng ở chân dốc: $W_2 = \dfrac{1}{2} \cdot 2 \cdot 8^2 = 64\ \mathrm{J}$.`,
        r`$A_{ms} = W_2 - W_1 = 64 - 100 = -36\ \mathrm{J}$.`,
        r`Độ lớn công của lực ma sát là $36\ \mathrm{J}$.`,
      ],
    },
  ],
};
