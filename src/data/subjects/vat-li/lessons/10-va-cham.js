// Vật lí 10, chương 5: Động lượng và va chạm.
const r = String.raw;

export default {
  title: "Động lượng và va chạm",
  goals: [
    r`Phân biệt được va chạm đàn hồi và va chạm mềm (va chạm hoàn toàn không đàn hồi).`,
    r`Tính được vận tốc chung sau va chạm mềm và phần động năng bị mất.`,
    r`Tính được vận tốc hai vật sau va chạm đàn hồi xuyên tâm (trên một đường thẳng).`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Hai viên bi ve va vào nhau rồi nảy ra. Hai toa tàu va vào nhau rồi móc dính lại, cùng chạy tiếp. Cả hai đều là va chạm, và trong cả hai trường hợp động lượng đều được bảo toàn. Điều khác nhau là động năng.`,
    },
    { type: "heading", text: "Hai loại va chạm" },
    {
      type: "text",
      text: r`Va chạm xảy ra trong thời gian rất ngắn, nội lực giữa hai vật rất lớn. Vì vậy hệ hai vật luôn được coi là hệ kín trong lúc va chạm: tổng động lượng được bảo toàn. Còn động năng thì tuỳ loại va chạm.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Va chạm đàn hồi", "Va chạm mềm"],
        rows: [
          ["Sau va chạm", "Hai vật tách rời nhau", "Hai vật dính vào nhau, chung một vận tốc"],
          ["Động lượng", "Bảo toàn", "Bảo toàn"],
          ["Động năng", "Bảo toàn", "Giảm, một phần thành nhiệt và làm biến dạng vật"],
          ["Ví dụ", "Hai viên bi thép, bi-a va nhau (gần đúng)", "Toa tàu móc nối, đạn cắm vào bao cát"],
        ],
      },
    },
    { type: "heading", text: "Va chạm mềm" },
    {
      type: "key",
      title: "Va chạm mềm",
      text: r`Sau va chạm hai vật dính vào nhau và có cùng vận tốc $V$: $m_1v_1 + m_2v_2 = (m_1 + m_2)V$, nên $V = \dfrac{m_1v_1 + m_2v_2}{m_1 + m_2}$. Động năng của hệ sau va chạm luôn nhỏ hơn trước va chạm.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="10" y1="80" x2="310" y2="80"/><line x1="10" y1="180" x2="310" y2="180"/><rect x="40" y="42" width="60" height="28"/><circle cx="50" cy="75" r="5"/><circle cx="90" cy="75" r="5"/><text x="70.0" y="61" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">A</text><rect x="190" y="42" width="50" height="28"/><circle cx="200" cy="75" r="5"/><circle cx="230" cy="75" r="5"/><text x="215.0" y="61" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">B</text><line x1="105.0" y1="30.0" x2="152.0" y2="30.0" stroke="#38b6ff" stroke-width="2.2"/><path d="M160.0 30.0 L150.0 34.5 L150.0 25.5 z" fill="#38b6ff" stroke="none"/><text x="132" y="22" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">v</text><text x="215" y="22" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">đứng yên</text><rect x="110" y="142" width="60" height="28"/><circle cx="120" cy="175" r="5"/><circle cx="160" cy="175" r="5"/><text x="140.0" y="161" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">A</text><rect x="170" y="142" width="50" height="28"/><circle cx="180" cy="175" r="5"/><circle cx="210" cy="175" r="5"/><text x="195.0" y="161" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">B</text><line x1="225.0" y1="130.0" x2="272.0" y2="130.0" stroke="#38b6ff" stroke-width="2.2"/><path d="M280.0 130.0 L270.0 134.5 L270.0 125.5 z" fill="#38b6ff" stroke="none"/><text x="252" y="122" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">V</text><text x="10" y="100" font-size="12" text-anchor="start" fill="currentColor" stroke="none">trước</text><text x="10" y="196" font-size="12" text-anchor="start" fill="currentColor" stroke="none">sau</text></svg>`,
      caption: r`Va chạm mềm: xe A chạy tới va vào xe B đang đứng yên. Sau va chạm hai xe dính vào nhau, cùng chạy với vận tốc V nhỏ hơn v.`,
    },
    {
      type: "example",
      q: r`Xe A khối lượng $2\ \mathrm{kg}$ chạy với tốc độ $3\ \mathrm{m/s}$ tới va vào xe B khối lượng $1\ \mathrm{kg}$ đang đứng yên (hình trên). Sau va chạm hai xe dính vào nhau. Bỏ qua ma sát. Tính vận tốc của hai xe sau va chạm và phần động năng bị mất.`,
      steps: [
        r`Chọn chiều dương là chiều chuyển động của xe A. Bảo toàn động lượng: $2 \cdot 3 + 1 \cdot 0 = (2 + 1)V$.`,
        r`$V = \dfrac{6}{3} = 2\ \mathrm{m/s}$.`,
        r`Động năng trước: $\dfrac{1}{2} \cdot 2 \cdot 3^2 = 9\ \mathrm{J}$. Động năng sau: $\dfrac{1}{2} \cdot 3 \cdot 2^2 = 6\ \mathrm{J}$.`,
        r`Hai xe cùng chạy với $V = 2\ \mathrm{m/s}$; động năng mất đi $9 - 6 = 3\ \mathrm{J}$.`,
      ],
    },
    { type: "heading", text: "Va chạm đàn hồi" },
    {
      type: "key",
      title: "Va chạm đàn hồi xuyên tâm",
      text: r`Cả động lượng và động năng đều bảo toàn: $m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'$ và $\dfrac{1}{2}m_1v_1^2 + \dfrac{1}{2}m_2v_2^2 = \dfrac{1}{2}m_1v_1'^2 + \dfrac{1}{2}m_2v_2'^2$. Giải hệ khi vật 2 đứng yên ($v_2 = 0$): $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}v_1$, $v_2' = \dfrac{2m_1}{m_1 + m_2}v_1$.`,
    },
    {
      type: "list",
      items: [
        r`Hai vật cùng khối lượng ($m_1 = m_2$): $v_1' = 0$, $v_2' = v_1$. Vật 1 dừng lại, vật 2 chạy đi với vận tốc của vật 1. Đây là cú "bi đứng" quen thuộc trong bi-a.`,
        r`Vật nhẹ va vào vật rất nặng đứng yên ($m_1 \ll m_2$): $v_1' \approx -v_1$, vật nhẹ bật ngược lại, như quả bóng nảy khỏi tường.`,
      ],
    },
    {
      type: "example",
      q: r`Viên bi 1 khối lượng $0{,}3\ \mathrm{kg}$ chạy với tốc độ $4\ \mathrm{m/s}$ tới va chạm đàn hồi xuyên tâm với viên bi 2 khối lượng $0{,}1\ \mathrm{kg}$ đang đứng yên. Tính vận tốc hai viên bi sau va chạm.`,
      steps: [
        r`$v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}v_1 = \dfrac{0{,}3 - 0{,}1}{0{,}4} \cdot 4 = 2\ \mathrm{m/s}$.`,
        r`$v_2' = \dfrac{2m_1}{m_1 + m_2}v_1 = \dfrac{0{,}6}{0{,}4} \cdot 4 = 6\ \mathrm{m/s}$.`,
        r`Kiểm tra động lượng: $0{,}3 \cdot 4 = 1{,}2$; sau: $0{,}3 \cdot 2 + 0{,}1 \cdot 6 = 1{,}2\ \mathrm{kg \cdot m/s}$.`,
        r`Kiểm tra động năng: trước $2{,}4\ \mathrm{J}$; sau $0{,}6 + 1{,}8 = 2{,}4\ \mathrm{J}$.`,
        r`Sau va chạm cả hai bi chạy cùng chiều ban đầu: bi 1 với $2\ \mathrm{m/s}$, bi 2 với $6\ \mathrm{m/s}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Mọi va chạm: động lượng bảo toàn. Va chạm đàn hồi: động năng cũng bảo toàn. Va chạm mềm: hai vật dính nhau, $V = \dfrac{m_1v_1 + m_2v_2}{m_1 + m_2}$, động năng giảm. Hai vật bằng nhau va chạm đàn hồi thì trao đổi vận tốc cho nhau.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: dùng bảo toàn động năng cho va chạm mềm.`,
        r`Lỗi hay gặp: quên dấu khi hai vật chạy ngược chiều nhau tới va chạm.`,
        r`Lỗi hay gặp: bài "đạn cắm vào con lắc rồi bay lên" dùng bảo toàn cơ năng cho cả quá trình. Lúc va chạm (mềm) chỉ dùng bảo toàn động lượng; sau va chạm mới dùng bảo toàn cơ năng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong một va chạm mềm giữa hai vật (hệ kín), đại lượng nào sau đây của hệ được bảo toàn?`,
      options: [r`Động năng.`, r`Động lượng.`, r`Cả động năng và động lượng.`, r`Không đại lượng nào.`],
      answer: 1,
      explain: r`Mọi va chạm trong hệ kín đều bảo toàn động lượng. Va chạm mềm làm một phần động năng chuyển thành nhiệt và làm biến dạng vật, nên động năng của hệ giảm.`,
    },
    {
      kind: "choice",
      q: r`Một toa tàu khối lượng 20 tấn chạy với tốc độ $0{,}6\ \mathrm{m/s}$ tới móc vào một toa khối lượng 10 tấn đang đứng yên. Sau đó hai toa cùng chuyển động với tốc độ`,
      options: [r`$0{,}6\ \mathrm{m/s}$.`, r`$0{,}3\ \mathrm{m/s}$.`, r`$0{,}2\ \mathrm{m/s}$.`, r`$0{,}4\ \mathrm{m/s}$.`],
      answer: 3,
      steps: [
        r`Va chạm mềm: $m_1v_1 = (m_1 + m_2)V$.`,
        r`$V = \dfrac{20 \cdot 0{,}6}{20 + 10} = \dfrac{12}{30}$.`,
        r`$V = 0{,}4\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Viên bi A khối lượng $100\ \mathrm{g}$ chạy với tốc độ $2\ \mathrm{m/s}$ tới va chạm đàn hồi xuyên tâm với viên bi B cùng khối lượng đang đứng yên.`,
      statements: [
        { text: r`Sau va chạm, bi A dừng lại.`, answer: true, steps: [r`$v_A' = \dfrac{m_A - m_B}{m_A + m_B}v_A$, với $m_A = m_B$ thì tử số bằng 0.`, r`$v_A' = 0$. Phát biểu đúng.`] },
        { text: r`Sau va chạm, bi B chuyển động với tốc độ $1\ \mathrm{m/s}$.`, answer: false, steps: [r`$v_B' = \dfrac{2m_A}{m_A + m_B}v_A = \dfrac{2m}{2m} \cdot 2 = 2\ \mathrm{m/s}$.`, r`Bi B nhận toàn bộ vận tốc của A, không phải $1\ \mathrm{m/s}$. Phát biểu sai.`] },
        { text: r`Tổng động năng của hệ trước và sau va chạm đều bằng $0{,}2\ \mathrm{J}$.`, answer: true, steps: [r`Trước: $\dfrac{1}{2} \cdot 0{,}1 \cdot 2^2 = 0{,}2\ \mathrm{J}$.`, r`Va chạm đàn hồi nên động năng bảo toàn: sau cũng là $0{,}2\ \mathrm{J}$ (bi B chạy $2\ \mathrm{m/s}$). Phát biểu đúng.`] },
        { text: r`Nếu hai bi dính vào nhau sau va chạm thì động năng của hệ vẫn được bảo toàn.`, answer: false, steps: [r`Va chạm mềm: $V = \dfrac{0{,}1 \cdot 2}{0{,}2} = 1\ \mathrm{m/s}$.`, r`Động năng sau: $\dfrac{1}{2} \cdot 0{,}2 \cdot 1^2 = 0{,}1\ \mathrm{J} < 0{,}2\ \mathrm{J}$. Động năng giảm một nửa. Phát biểu sai.`] },
      ],
    },
    {
      kind: "short",
      q: r`Xe 1 khối lượng $3\ \mathrm{kg}$ chạy sang phải với tốc độ $4\ \mathrm{m/s}$, xe 2 khối lượng $1\ \mathrm{kg}$ chạy sang trái với tốc độ $6\ \mathrm{m/s}$ trên cùng một đường thẳng. Hai xe va chạm rồi dính vào nhau. Bỏ qua ma sát. Tốc độ của hai xe ngay sau va chạm bằng bao nhiêu m/s?`,
      answer: "1,5",
      steps: [
        r`Chọn chiều dương sang phải: $v_1 = 4\ \mathrm{m/s}$, $v_2 = -6\ \mathrm{m/s}$.`,
        r`$V = \dfrac{3 \cdot 4 + 1 \cdot (-6)}{3 + 1} = \dfrac{6}{4}$.`,
        r`$V = 1{,}5\ \mathrm{m/s}$ (dương: hai xe chạy sang phải).`,
      ],
    },
    {
      kind: "short",
      q: r`Một viên đạn khối lượng $20\ \mathrm{g}$ bay ngang với tốc độ $400\ \mathrm{m/s}$, cắm vào một bao cát khối lượng $3{,}98\ \mathrm{kg}$ đang treo đứng yên bằng sợi dây dài. Sau đó bao cát (cùng đạn) đung đưa lên. Lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua sức cản. Bao cát lên cao được tối đa bao nhiêu xentimét so với vị trí ban đầu?`,
      answer: "20",
      steps: [
        r`Va chạm mềm, bảo toàn động lượng: $0{,}02 \cdot 400 = (0{,}02 + 3{,}98)V$.`,
        r`$V = \dfrac{8}{4} = 2\ \mathrm{m/s}$.`,
        r`Sau va chạm, chỉ trọng lực sinh công (lực căng dây vuông góc với hướng chuyển động): bảo toàn cơ năng $\dfrac{1}{2}V^2 = gh$.`,
        r`$h = \dfrac{V^2}{2g} = \dfrac{4}{20} = 0{,}2\ \mathrm{m} = 20\ \mathrm{cm}$.`,
      ],
    },
  ],
};
