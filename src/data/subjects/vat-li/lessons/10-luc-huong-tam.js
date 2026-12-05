// Vật lí 10, chương 6: Gia tốc hướng tâm và lực hướng tâm.
const r = String.raw;

export default {
  title: "Gia tốc hướng tâm và lực hướng tâm",
  goals: [
    r`Giải thích được vì sao chuyển động tròn đều có gia tốc, và gia tốc đó hướng vào tâm.`,
    r`Tính được gia tốc hướng tâm $a_{ht} = \dfrac{v^2}{r} = \omega^2 r$.`,
    r`Tính được lực hướng tâm $F_{ht} = ma_{ht}$ và chỉ ra lực nào đóng vai trò lực hướng tâm trong các tình huống thực tế.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ngồi trên xe buýt đi vào khúc cua, em thấy mình bị "văng" ra phía ngoài. Thật ra không có lực nào đẩy em ra ngoài cả. Chính chiếc xe đang rẽ vào trong, còn cơ thể em có xu hướng đi thẳng. Muốn đi theo đường cong, phải có một lực kéo vật vào phía trong.`,
    },
    { type: "heading", text: "Gia tốc hướng tâm" },
    {
      type: "text",
      text: r`Trong chuyển động tròn đều, tốc độ không đổi nhưng hướng của vận tốc thay đổi liên tục. Vận tốc thay đổi thì có gia tốc. Gia tốc này không làm vật nhanh lên hay chậm đi, nó chỉ làm vận tốc đổi hướng, và luôn hướng vào tâm quỹ đạo.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="115" cy="112" r="78"/><circle cx="115" cy="112" r="3" fill="currentColor"/><circle cx="174.8" cy="61.9" r="7" fill="currentColor"/><line x1="174.8" y1="61.9" x2="147.8" y2="29.7" stroke-width="2.2"/><path d="M142.6 23.6 L152.5 28.3 L145.6 34.1 z" fill="currentColor" stroke="none"/><line x1="174.8" y1="61.9" x2="143.8" y2="87.8" stroke="#38b6ff" stroke-width="2.6"/><path d="M137.7 92.9 L142.5 83.1 L148.3 90.0 z" fill="#38b6ff" stroke="none"/><text x="111" y="130" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">O</text><text x="136.61208607895333" y="27.560344288501035" font-size="14" text-anchor="end" fill="currentColor" stroke="none">v</text><text x="139.7055572940465" y="112.94777524889098" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">a</text><text x="250" y="90" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">a hướng vào tâm</text><text x="250" y="110" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">v tiếp tuyến</text></svg>`,
      caption: r`Trong chuyển động tròn đều, vận tốc v tiếp tuyến với quỹ đạo, còn gia tốc a hướng vào tâm O, vuông góc với vận tốc.`,
    },
    {
      type: "key",
      title: "Gia tốc hướng tâm",
      text: r`Chuyển động tròn đều có gia tốc hướng vào tâm, độ lớn $a_{ht} = \dfrac{v^2}{r} = \omega^2 r$. Trong đó $v$ (m/s) là tốc độ, $\omega$ (rad/s) là tốc độ góc, $r$ (m) là bán kính quỹ đạo, $a_{ht}$ tính bằng $\mathrm{m/s^2}$.`,
    },
    { type: "heading", text: "Lực hướng tâm" },
    {
      type: "key",
      title: "Lực hướng tâm",
      text: r`Theo định luật 2 Newton, để vật chuyển động tròn đều, hợp lực tác dụng lên vật phải hướng vào tâm, gọi là lực hướng tâm: $F_{ht} = ma_{ht} = \dfrac{mv^2}{r} = m\omega^2 r$.`,
    },
    {
      type: "text",
      text: r`Lực hướng tâm không phải một loại lực mới. Nó là một lực quen thuộc (hoặc hợp của vài lực) đang đóng vai trò kéo vật vào tâm.`,
    },
    {
      type: "list",
      items: [
        r`Quay một vật buộc vào sợi dây trên mặt bàn nằm ngang nhẵn: lực căng dây là lực hướng tâm.`,
        r`Ô tô vào khúc cua trên đường nằm ngang: lực ma sát nghỉ của mặt đường lên bánh xe là lực hướng tâm. Đường trơn, ma sát nhỏ thì xe dễ trượt ra ngoài.`,
        r`Mặt Trăng quay quanh Trái Đất: lực hấp dẫn của Trái Đất là lực hướng tâm.`,
        r`Đường đua, đường sắt ở khúc cua được làm nghiêng vào phía trong để hợp của trọng lực và phản lực có thành phần hướng vào tâm.`,
      ],
    },
    {
      type: "example",
      q: r`Một ô tô khối lượng $1200\ \mathrm{kg}$ chạy đều với tốc độ $36\ \mathrm{km/h}$ qua một khúc cua tròn bán kính $50\ \mathrm{m}$ trên mặt đường nằm ngang. Tính gia tốc hướng tâm và lực ma sát nghỉ tác dụng lên xe.`,
      steps: [
        r`Đổi $v = 36\ \mathrm{km/h} = 10\ \mathrm{m/s}$.`,
        r`$a_{ht} = \dfrac{v^2}{r} = \dfrac{10^2}{50} = 2\ \mathrm{m/s^2}$.`,
        r`Lực ma sát nghỉ đóng vai trò lực hướng tâm: $F_{msn} = ma_{ht} = 1200 \cdot 2$.`,
        r`$F_{msn} = 2400\ \mathrm{N}$, hướng vào tâm khúc cua.`,
      ],
    },
    {
      type: "example",
      q: r`Một quả cầu nhỏ khối lượng $0{,}2\ \mathrm{kg}$ buộc vào sợi dây dài $0{,}5\ \mathrm{m}$, quay đều trên mặt bàn nằm ngang nhẵn quanh đầu dây cố định, mỗi giây 2 vòng. Tính lực căng của dây.`,
      steps: [
        r`Tần số $f = 2\ \mathrm{Hz}$, nên $\omega = 2\pi f = 4\pi \approx 12{,}57\ \mathrm{rad/s}$.`,
        r`$a_{ht} = \omega^2 r = (4\pi)^2 \cdot 0{,}5 \approx 79{,}0\ \mathrm{m/s^2}$.`,
        r`Lực căng dây là lực hướng tâm: $T = ma_{ht} = 0{,}2 \cdot 79{,}0$.`,
        r`$T \approx 15{,}8\ \mathrm{N}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Chuyển động tròn đều có gia tốc hướng tâm $a_{ht} = \dfrac{v^2}{r} = \omega^2 r$. Hợp lực hướng vào tâm: $F_{ht} = \dfrac{mv^2}{r}$. Lực hướng tâm là vai trò của một lực có sẵn (lực căng, ma sát nghỉ, hấp dẫn...), không phải một lực thêm vào.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: vẽ thêm "lực hướng tâm" bên cạnh lực căng, ma sát... rồi cộng vào. Lực hướng tâm chính là hợp lực của các lực đó.`,
        r`Lỗi hay gặp: nghĩ vật quay tròn bị một "lực li tâm" đẩy ra ngoài. Khi dây đứt, vật bay theo hướng tiếp tuyến, không bay theo bán kính ra ngoài.`,
        r`Lỗi hay gặp: dùng $\omega^2 r$ với $\omega$ tính bằng vòng/s. Phải đổi ra rad/s: $\omega = 2\pi f$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong chuyển động tròn đều, gia tốc của vật`,
      options: [
        r`bằng không vì tốc độ không đổi.`,
        r`cùng hướng với vận tốc.`,
        r`hướng ra xa tâm quỹ đạo.`,
        r`hướng vào tâm quỹ đạo.`,
      ],
      answer: 3,
      explain: r`Tốc độ không đổi nhưng hướng vận tốc luôn thay đổi, nên vẫn có gia tốc. Gia tốc này vuông góc với vận tốc và hướng vào tâm quỹ đạo: gia tốc hướng tâm.`,
    },
    {
      kind: "choice",
      q: r`Một vật chuyển động tròn đều trên quỹ đạo bán kính $0{,}8\ \mathrm{m}$ với tốc độ $4\ \mathrm{m/s}$. Gia tốc hướng tâm của vật có độ lớn`,
      options: [r`$5\ \mathrm{m/s^2}$.`, r`$20\ \mathrm{m/s^2}$.`, r`$3{,}2\ \mathrm{m/s^2}$.`, r`$10\ \mathrm{m/s^2}$.`],
      answer: 1,
      steps: [r`$a_{ht} = \dfrac{v^2}{r} = \dfrac{4^2}{0{,}8} = \dfrac{16}{0{,}8}$.`, r`$a_{ht} = 20\ \mathrm{m/s^2}$.`],
    },
    {
      kind: "tf",
      q: r`Một ô tô khối lượng 1 tấn chạy đều với tốc độ $10\ \mathrm{m/s}$ qua đỉnh một cầu vồng lên (mặt cầu là cung tròn bán kính $40\ \mathrm{m}$). Lấy $g = 10\ \mathrm{m/s^2}$. Xét lúc xe ở đỉnh cầu.`,
      statements: [
        { text: r`Gia tốc hướng tâm của xe là $2{,}5\ \mathrm{m/s^2}$.`, answer: true, steps: [r`$a_{ht} = \dfrac{v^2}{r} = \dfrac{100}{40} = 2{,}5\ \mathrm{m/s^2}$. Phát biểu đúng.`] },
        { text: r`Gia tốc hướng tâm của xe hướng thẳng đứng lên trên.`, answer: false, explain: r`Tâm của cung tròn mặt cầu vồng lên nằm phía dưới xe. Gia tốc hướng tâm hướng vào tâm, tức là thẳng đứng xuống dưới.` },
        {
          text: r`Áp lực của xe lên mặt cầu có độ lớn $7500\ \mathrm{N}$.`,
          answer: true,
          steps: [
            r`Hợp của trọng lực (xuống) và phản lực $N$ (lên) là lực hướng tâm (xuống): $mg - N = ma_{ht}$.`,
            r`$N = 1000 \cdot 10 - 1000 \cdot 2{,}5 = 7500\ \mathrm{N}$.`,
            r`Áp lực của xe lên cầu bằng $N$ (định luật 3 Newton): $7500\ \mathrm{N}$. Phát biểu đúng.`,
          ],
        },
        { text: r`Nếu xe chạy qua đỉnh cầu nhanh hơn thì áp lực của xe lên mặt cầu lớn hơn.`, answer: false, explain: r`$N = mg - \dfrac{mv^2}{r}$: $v$ càng lớn thì $N$ càng nhỏ. Xe chạy nhanh qua cầu vồng lên thì đè lên mặt cầu ít hơn.` },
      ],
    },
    {
      kind: "short",
      q: r`Một xe máy vào khúc cua tròn bán kính $25\ \mathrm{m}$ trên đường nằm ngang. Lực ma sát nghỉ cực đại giữa bánh xe và mặt đường bằng $0{,}4$ lần trọng lượng của xe. Lấy $g = 10\ \mathrm{m/s^2}$. Tốc độ lớn nhất để xe qua khúc cua mà không bị trượt là bao nhiêu m/s?`,
      answer: "10",
      steps: [
        r`Ma sát nghỉ là lực hướng tâm: $\dfrac{mv^2}{r} \le 0{,}4mg$.`,
        r`Rút gọn $m$: $v^2 \le 0{,}4gr = 0{,}4 \cdot 10 \cdot 25 = 100$.`,
        r`$v_{max} = 10\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một quả cầu khối lượng $0{,}5\ \mathrm{kg}$ buộc vào sợi dây dài $1\ \mathrm{m}$, quay đều trên mặt bàn nằm ngang nhẵn quanh đầu dây cố định. Dây chịu được lực căng tối đa $32\ \mathrm{N}$. Tốc độ lớn nhất của quả cầu để dây không đứt là bao nhiêu m/s?`,
      answer: "8",
      steps: [
        r`Lực căng dây là lực hướng tâm: $T = \dfrac{mv^2}{r}$.`,
        r`$T \le 32$, nên $v^2 \le \dfrac{32 \cdot 1}{0{,}5} = 64$.`,
        r`$v_{max} = 8\ \mathrm{m/s}$.`,
      ],
    },
  ],
};
