// Vật lí 10, chương 5: Động lượng.
const r = String.raw;

export default {
  title: "Động lượng",
  goals: [
    r`Định nghĩa được động lượng $\vec{p} = m\vec{v}$, nêu được đơn vị và hướng của nó.`,
    r`Phát biểu và dùng được mối liên hệ giữa lực và độ biến thiên động lượng: $\vec{F}\Delta t = \Delta\vec{p}$.`,
    r`Tính được độ biến thiên động lượng khi vật đổi chiều chuyển động, có chú ý đến dấu.`,
    r`Giải thích được tác dụng của túi khí, đệm nhảy, động tác co chân khi tiếp đất.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Một quả bóng bàn và một quả bóng đá cùng bay tới em với tốc độ như nhau. Em dễ dàng bắt quả bóng bàn, nhưng bắt quả bóng đá thì đau tay. Một xe tải chạy chậm cũng khó dừng hơn một xe đạp chạy nhanh. Để mô tả "độ khó dừng" ấy, Vật lí dùng động lượng.`,
    },
    { type: "heading", text: "Động lượng" },
    {
      type: "key",
      title: "Động lượng",
      text: r`Động lượng của một vật khối lượng $m$ đang chuyển động với vận tốc $\vec{v}$ là $\vec{p} = m\vec{v}$. Động lượng là một vectơ cùng hướng với vận tốc. Độ lớn: $p = mv$, đơn vị $\mathrm{kg \cdot m/s}$.`,
    },
    {
      type: "example",
      q: r`Một quả bóng đá khối lượng $450\ \mathrm{g}$ bay với tốc độ $20\ \mathrm{m/s}$. Tính độ lớn động lượng của quả bóng.`,
      steps: [
        r`Đổi $m = 450\ \mathrm{g} = 0{,}45\ \mathrm{kg}$.`,
        r`$p = mv = 0{,}45 \cdot 20$.`,
        r`$p = 9\ \mathrm{kg \cdot m/s}$.`,
      ],
    },
    { type: "heading", text: "Lực và độ biến thiên động lượng" },
    {
      type: "text",
      text: r`Theo định luật 2 Newton, $\vec{F} = m\vec{a} = m\dfrac{\Delta\vec{v}}{\Delta t}$. Nhân hai vế với $\Delta t$: $\vec{F}\Delta t = m\Delta\vec{v} = \Delta\vec{p}$. Tích $\vec{F}\Delta t$ gọi là xung lượng của lực.`,
    },
    {
      type: "key",
      title: "Định luật 2 Newton dạng động lượng",
      text: r`Độ biến thiên động lượng của vật trong khoảng thời gian $\Delta t$ bằng xung lượng của hợp lực tác dụng lên vật trong khoảng thời gian đó: $\Delta\vec{p} = \vec{F}\Delta t$. Từ đó $\vec{F} = \dfrac{\Delta\vec{p}}{\Delta t}$: lực bằng tốc độ thay đổi động lượng.`,
    },
    {
      type: "text",
      text: r`Cùng một độ biến thiên động lượng $\Delta p$, thời gian $\Delta t$ càng dài thì lực càng nhỏ. Túi khí ô tô, đệm nhảy cao, mũ bảo hiểm có lớp xốp, hay việc co chân khi tiếp đất đều kéo dài thời gian va chạm để giảm lực tác dụng lên người.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 170" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="270" y1="20" x2="270" y2="150" stroke-width="3"/><line x1="270" y1="35" x2="282" y2="23" stroke-width="1"/><line x1="270" y1="50" x2="282" y2="38" stroke-width="1"/><line x1="270" y1="65" x2="282" y2="53" stroke-width="1"/><line x1="270" y1="80" x2="282" y2="68" stroke-width="1"/><line x1="270" y1="95" x2="282" y2="83" stroke-width="1"/><line x1="270" y1="110" x2="282" y2="98" stroke-width="1"/><line x1="270" y1="125" x2="282" y2="113" stroke-width="1"/><line x1="270" y1="140" x2="282" y2="128" stroke-width="1"/><circle cx="240" cy="85" r="14"/><line x1="110.0" y1="55.0" x2="207.0" y2="55.0" stroke="#38b6ff" stroke-width="2.4"/><path d="M215.0 55.0 L205.0 59.5 L205.0 50.5 z" fill="#38b6ff" stroke="none"/><line x1="215.0" y1="115.0" x2="118.0" y2="115.0" stroke-width="2.4"/><path d="M110.0 115.0 L120.0 110.5 L120.0 119.5 z" fill="currentColor" stroke="none"/><text x="160" y="45" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">trước: v₁ = 10 m/s</text><text x="160" y="138" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">sau: v₂ = 8 m/s</text><line x1="20.0" y1="160.0" x2="62.0" y2="160.0"/><path d="M70.0 160.0 L60.0 164.5 L60.0 155.5 z" fill="currentColor" stroke="none"/><text x="20" y="150" font-size="12" text-anchor="start" fill="currentColor" stroke="none">chiều +</text></svg>`,
      caption: r`Quả bóng bay tới tường với v₁ = 10 m/s rồi bật ngược lại với v₂ = 8 m/s. Chọn chiều dương là chiều bay tới tường thì vận tốc lúc sau mang dấu âm.`,
    },
    {
      type: "example",
      q: r`Một quả bóng khối lượng $0{,}4\ \mathrm{kg}$ bay theo phương ngang với tốc độ $10\ \mathrm{m/s}$ tới đập vuông góc vào tường rồi bật ngược lại với tốc độ $8\ \mathrm{m/s}$ (hình trên). Thời gian bóng chạm tường là $0{,}05\ \mathrm{s}$. Tính độ lớn lực trung bình tường tác dụng lên bóng.`,
      steps: [
        r`Chọn chiều dương là chiều bóng bay tới tường: $v_1 = 10\ \mathrm{m/s}$, $v_2 = -8\ \mathrm{m/s}$.`,
        r`$\Delta p = m(v_2 - v_1) = 0{,}4 \cdot (-8 - 10) = -7{,}2\ \mathrm{kg \cdot m/s}$.`,
        r`$F = \dfrac{\Delta p}{\Delta t} = \dfrac{-7{,}2}{0{,}05} = -144\ \mathrm{N}$. Dấu trừ: lực hướng ra khỏi tường.`,
        r`Độ lớn lực trung bình là $144\ \mathrm{N}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$\vec{p} = m\vec{v}$, cùng hướng vận tốc, đơn vị $\mathrm{kg \cdot m/s}$. $\vec{F}\Delta t = \Delta\vec{p}$. Vật bật ngược lại thì độ lớn của $\Delta p$ bằng $m(v_1 + v_2)$, không phải $m(v_1 - v_2)$. Kéo dài thời gian va chạm thì giảm được lực va chạm.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên động lượng là vectơ, trừ hai tốc độ khi vật bật ngược. Phải chọn chiều dương và gán dấu cho vận tốc.`,
        r`Lỗi hay gặp: để khối lượng ở gam.`,
        r`Lỗi hay gặp: nhầm động lượng $mv$ với động năng $\dfrac{1}{2}mv^2$. Hai vật có động lượng bằng nhau chưa chắc có động năng bằng nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị của động lượng là`,
      options: [r`$\mathrm{N/s}$.`, r`$\mathrm{kg \cdot m/s^2}$.`, r`$\mathrm{J}$.`, r`$\mathrm{kg \cdot m/s}$.`],
      answer: 3,
      explain: r`$p = mv$: kilôgam nhân mét trên giây, $\mathrm{kg \cdot m/s}$. Đơn vị này cũng bằng $\mathrm{N \cdot s}$ (từ $F\Delta t$). Còn $\mathrm{kg \cdot m/s^2}$ là niutơn, đơn vị của lực.`,
    },
    {
      kind: "choice",
      q: r`Một ô tô khối lượng $1{,}5$ tấn chạy với tốc độ $72\ \mathrm{km/h}$. Độ lớn động lượng của ô tô là`,
      options: [r`$1{,}08 \cdot 10^5\ \mathrm{kg \cdot m/s}$.`, r`$3 \cdot 10^4\ \mathrm{kg \cdot m/s}$.`, r`$3 \cdot 10^5\ \mathrm{kg \cdot m/s}$.`, r`$108\ \mathrm{kg \cdot m/s}$.`],
      answer: 1,
      steps: [
        r`Đổi $m = 1500\ \mathrm{kg}$, $v = 72\ \mathrm{km/h} = 20\ \mathrm{m/s}$.`,
        r`$p = mv = 1500 \cdot 20 = 30\,000\ \mathrm{kg \cdot m/s} = 3 \cdot 10^4\ \mathrm{kg \cdot m/s}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Hai vật chuyển động trên cùng một đường thẳng, ngược chiều nhau. Vật A khối lượng $2\ \mathrm{kg}$, tốc độ $3\ \mathrm{m/s}$. Vật B khối lượng $3\ \mathrm{kg}$, tốc độ $2\ \mathrm{m/s}$.`,
      statements: [
        { text: r`Độ lớn động lượng của hai vật bằng nhau.`, answer: true, steps: [r`$p_A = 2 \cdot 3 = 6\ \mathrm{kg \cdot m/s}$; $p_B = 3 \cdot 2 = 6\ \mathrm{kg \cdot m/s}$. Phát biểu đúng.`] },
        { text: r`Vectơ động lượng của hai vật bằng nhau.`, answer: false, explain: r`Hai vectơ cùng độ lớn nhưng ngược hướng (vì hai vật chuyển động ngược chiều), nên không bằng nhau: $\vec{p}_A = -\vec{p}_B$.` },
        { text: r`Tổng động lượng của hệ hai vật bằng không.`, answer: true, steps: [r`Chọn chiều dương theo chiều chuyển động của A: $p_A = 6$, $p_B = -6\ \mathrm{kg \cdot m/s}$.`, r`$p = 6 + (-6) = 0$. Phát biểu đúng.`] },
        { text: r`Động năng của hai vật bằng nhau.`, answer: false, steps: [r`$W_A = \dfrac{1}{2} \cdot 2 \cdot 3^2 = 9\ \mathrm{J}$; $W_B = \dfrac{1}{2} \cdot 3 \cdot 2^2 = 6\ \mathrm{J}$.`, r`$9\ \mathrm{J} \ne 6\ \mathrm{J}$. Phát biểu sai.`] },
      ],
    },
    {
      kind: "short",
      q: r`Một vật khối lượng $2\ \mathrm{kg}$ đang đứng yên trên mặt phẳng nằm ngang không ma sát thì chịu tác dụng của lực $50\ \mathrm{N}$ theo phương ngang trong $0{,}2\ \mathrm{s}$. Tốc độ của vật ngay sau đó bằng bao nhiêu m/s?`,
      answer: "5",
      steps: [
        r`Xung lượng của lực: $F\Delta t = 50 \cdot 0{,}2 = 10\ \mathrm{N \cdot s}$.`,
        r`$\Delta p = mv - 0 = F\Delta t$, nên $2v = 10$.`,
        r`$v = 5\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một quả bóng tennis khối lượng $60\ \mathrm{g}$ bay theo phương ngang với tốc độ $30\ \mathrm{m/s}$ thì bị vợt đánh bật ngược lại theo phương cũ với tốc độ $40\ \mathrm{m/s}$. Thời gian bóng tiếp xúc với vợt là $0{,}01\ \mathrm{s}$. Độ lớn lực trung bình vợt tác dụng lên bóng bằng bao nhiêu niutơn?`,
      answer: "420",
      steps: [
        r`Đổi $m = 0{,}06\ \mathrm{kg}$. Chọn chiều dương là chiều bay tới: $v_1 = 30\ \mathrm{m/s}$, $v_2 = -40\ \mathrm{m/s}$.`,
        r`$\Delta p = 0{,}06 \cdot (-40 - 30) = -4{,}2\ \mathrm{kg \cdot m/s}$.`,
        r`$F = \dfrac{|\Delta p|}{\Delta t} = \dfrac{4{,}2}{0{,}01} = 420\ \mathrm{N}$.`,
      ],
    },
  ],
};
