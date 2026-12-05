// Vật lí 10, chương 5: Định luật bảo toàn động lượng.
const r = String.raw;

export default {
  title: "Định luật bảo toàn động lượng",
  goals: [
    r`Nêu được thế nào là hệ kín (hệ cô lập).`,
    r`Phát biểu được định luật bảo toàn động lượng cho hệ kín.`,
    r`Dùng định luật để giải bài toán súng giật, người nhảy lên xe, vật nổ thành hai mảnh.`,
    r`Giải thích được nguyên tắc chuyển động bằng phản lực (tên lửa, máy bay phản lực).`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Đứng trên ván trượt rồi ném mạnh một quả bóng về phía trước, em sẽ thấy mình trôi về phía sau. Không ai đẩy em cả. Hiện tượng này đến từ một trong những định luật quan trọng nhất của Vật lí: định luật bảo toàn động lượng.`,
    },
    { type: "heading", text: "Hệ kín" },
    {
      type: "text",
      text: r`Một hệ gồm nhiều vật. Lực giữa các vật trong hệ gọi là nội lực; lực từ bên ngoài tác dụng lên hệ gọi là ngoại lực. Hệ được gọi là hệ kín (hệ cô lập) khi không có ngoại lực, hoặc các ngoại lực cân bằng nhau.`,
    },
    {
      type: "list",
      items: [
        r`Hai xe trên mặt ngang không ma sát: trọng lực và phản lực cân bằng nhau, hệ hai xe là hệ kín theo phương ngang.`,
        r`Đạn nổ, súng bắn, va chạm: nội lực rất lớn và chỉ tác dụng trong thời gian rất ngắn, nên có thể bỏ qua ngoại lực (trọng lực, ma sát) trong thời gian đó. Hệ được coi gần đúng là hệ kín.`,
      ],
    },
    {
      type: "key",
      title: "Định luật bảo toàn động lượng",
      text: r`Tổng động lượng của một hệ kín được bảo toàn: $\vec{p}_1 + \vec{p}_2 + \ldots = \vec{p}_1' + \vec{p}_2' + \ldots$ Với hai vật: $m_1\vec{v}_1 + m_2\vec{v}_2 = m_1\vec{v}_1' + m_2\vec{v}_2'$.`,
    },
    {
      type: "text",
      text: r`Khi các vận tốc cùng phương, ta chọn một chiều dương và viết phương trình với các số có dấu: vật đi theo chiều dương thì vận tốc dương, đi ngược lại thì vận tốc âm.`,
    },
    { type: "heading", text: "Chuyển động bằng phản lực" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 140" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="110" y="60" width="90" height="18"/><path d="M130 78 l-10 30 h18 l6 -30"/><circle cx="235" cy="69" r="5" fill="#38b6ff" stroke="#38b6ff"/><line x1="248.0" y1="69.0" x2="297.0" y2="69.0" stroke="#38b6ff" stroke-width="2.4"/><path d="M305.0 69.0 L295.0 73.5 L295.0 64.5 z" fill="#38b6ff" stroke="none"/><line x1="105.0" y1="69.0" x2="48.0" y2="69.0" stroke-width="2.4"/><path d="M40.0 69.0 L50.0 64.5 L50.0 73.5 z" fill="currentColor" stroke="none"/><text x="278" y="58" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">v</text><text x="72" y="58" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">V</text><text x="155" y="128" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">súng</text><text x="240" y="96" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">đạn</text></svg>`,
      caption: r`Trước khi bắn, súng và đạn đứng yên, tổng động lượng bằng 0. Đạn bay về phía trước thì súng phải giật lùi về phía sau để tổng động lượng vẫn bằng 0.`,
    },
    {
      type: "text",
      text: r`Tên lửa phụt khí rất nhanh về phía sau. Khí mang động lượng hướng ra sau, nên tên lửa nhận động lượng hướng về phía trước. Tên lửa không cần "đẩy" vào không khí, nên vẫn bay được trong chân không. Đó là chuyển động bằng phản lực, giống như súng giật lùi.`,
    },
    {
      type: "example",
      q: r`Một khẩu súng khối lượng $4\ \mathrm{kg}$ đang đứng yên thì bắn ra một viên đạn khối lượng $20\ \mathrm{g}$ theo phương ngang với tốc độ $500\ \mathrm{m/s}$. Tính vận tốc giật lùi của súng.`,
      steps: [
        r`Hệ súng và đạn coi là hệ kín trong lúc bắn. Trước khi bắn, tổng động lượng bằng 0.`,
        r`Chọn chiều dương là chiều bay của đạn. Bảo toàn động lượng: $0 = m v + M V$, với $m = 0{,}02\ \mathrm{kg}$, $M = 4\ \mathrm{kg}$.`,
        r`$V = -\dfrac{mv}{M} = -\dfrac{0{,}02 \cdot 500}{4}$.`,
        r`$V = -2{,}5\ \mathrm{m/s}$. Súng giật lùi ngược chiều đạn với tốc độ $2{,}5\ \mathrm{m/s}$.`,
      ],
    },
    {
      type: "example",
      q: r`Một bạn khối lượng $50\ \mathrm{kg}$ chạy với tốc độ $4\ \mathrm{m/s}$ rồi nhảy lên một chiếc xe đẩy khối lượng $100\ \mathrm{kg}$ đang đứng yên trên mặt đường nằm ngang. Bỏ qua ma sát. Tính tốc độ của xe (cùng bạn đó) ngay sau khi bạn nhảy lên.`,
      steps: [
        r`Theo phương ngang, hệ người và xe là hệ kín. Chọn chiều dương là chiều chạy của người.`,
        r`Trước: $p = 50 \cdot 4 + 100 \cdot 0 = 200\ \mathrm{kg \cdot m/s}$.`,
        r`Sau: người và xe cùng vận tốc $V$, $p' = (50 + 100)V = 150V$.`,
        r`$150V = 200$, nên $V \approx 1{,}33\ \mathrm{m/s}$, cùng chiều chạy của người.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Hệ kín: không có ngoại lực hoặc ngoại lực cân bằng (hoặc rất nhỏ so với nội lực trong thời gian ngắn). Tổng động lượng hệ kín không đổi. Ban đầu đứng yên thì sau đó $m_1v_1 + m_2v_2 = 0$: hai phần chuyển động ngược chiều, vật nhẹ hơn chạy nhanh hơn.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên chọn chiều dương, cộng độ lớn các động lượng ngược chiều.`,
        r`Lỗi hay gặp: dùng bảo toàn động lượng cho hệ không kín, ví dụ khi có lực ma sát lớn tác dụng trong thời gian dài.`,
        r`Lỗi hay gặp: nghĩ tên lửa cần không khí để "đẩy" vào. Tên lửa đẩy khí phụt ra, và khí phụt ra đẩy lại tên lửa.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hệ vật nào sau đây có thể coi là hệ kín?`,
      options: [
        r`Một quả bóng đang rơi tự do.`,
        r`Một ô tô đang hãm phanh trên đường.`,
        r`Hai viên bi va chạm nhau trên mặt bàn nằm ngang nhẵn.`,
        r`Một chiếc thuyền đang được gió đẩy đi.`,
      ],
      answer: 2,
      explain: r`Hai viên bi trên mặt ngang nhẵn: trọng lực và phản lực cân bằng, không có ma sát, chỉ có nội lực khi va chạm. Quả bóng rơi chịu trọng lực không cân bằng; ô tô hãm phanh chịu lực ma sát của mặt đường; thuyền chịu lực đẩy của gió: đều có ngoại lực không cân bằng.`,
    },
    {
      kind: "choice",
      q: r`Một người khối lượng $60\ \mathrm{kg}$ đứng trên chiếc thuyền khối lượng $140\ \mathrm{kg}$ đang đứng yên trên mặt hồ. Người nhảy khỏi thuyền theo phương ngang với tốc độ $3\ \mathrm{m/s}$ so với bờ. Bỏ qua sức cản của nước. Thuyền chuyển động ngược lại với tốc độ xấp xỉ`,
      options: [r`$1{,}29\ \mathrm{m/s}$.`, r`$3\ \mathrm{m/s}$.`, r`$0{,}9\ \mathrm{m/s}$.`, r`$7\ \mathrm{m/s}$.`],
      answer: 0,
      steps: [
        r`Ban đầu hệ đứng yên: tổng động lượng bằng 0.`,
        r`Theo phương ngang: $60 \cdot 3 + 140 \cdot V = 0$.`,
        r`$V = -\dfrac{180}{140} \approx -1{,}29\ \mathrm{m/s}$: thuyền chạy ngược chiều người với tốc độ khoảng $1{,}29\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một vật khối lượng $3\ \mathrm{kg}$ đang bay theo phương ngang với tốc độ $20\ \mathrm{m/s}$ thì nổ thành hai mảnh. Mảnh thứ nhất khối lượng $1\ \mathrm{kg}$ bay ngược lại theo phương ngang với tốc độ $10\ \mathrm{m/s}$. Mảnh thứ hai bay theo phương ngang.`,
      statements: [
        { text: r`Động lượng của vật ngay trước khi nổ có độ lớn $60\ \mathrm{kg \cdot m/s}$.`, answer: true, steps: [r`$p = mv = 3 \cdot 20 = 60\ \mathrm{kg \cdot m/s}$. Phát biểu đúng.`] },
        { text: r`Có thể dùng định luật bảo toàn động lượng cho vụ nổ, vì nội lực rất lớn so với trọng lực trong thời gian nổ rất ngắn.`, answer: true, explain: r`Trong khoảng thời gian rất ngắn của vụ nổ, xung lượng của trọng lực không đáng kể so với xung lượng của nội lực, nên hệ được coi là hệ kín.` },
        {
          text: r`Mảnh thứ hai bay với tốc độ $25\ \mathrm{m/s}$.`,
          answer: false,
          steps: [
            r`Chọn chiều dương là chiều bay ban đầu. Mảnh 1: $v_1 = -10\ \mathrm{m/s}$; mảnh 2 có khối lượng $3 - 1 = 2\ \mathrm{kg}$.`,
            r`$60 = 1 \cdot (-10) + 2 \cdot v_2$, nên $2v_2 = 70$.`,
            r`$v_2 = 35\ \mathrm{m/s}$, không phải $25\ \mathrm{m/s}$. Phát biểu sai.`,
          ],
        },
        { text: r`Mảnh thứ hai bay ngược chiều chuyển động ban đầu của vật.`, answer: false, explain: r`$v_2 = +35\ \mathrm{m/s} > 0$, nên mảnh thứ hai bay cùng chiều chuyển động ban đầu.` },
      ],
    },
    {
      kind: "short",
      q: r`Một xe goòng khối lượng $300\ \mathrm{kg}$ chạy trên đường ray nằm ngang với tốc độ $2\ \mathrm{m/s}$. Người ta đổ thẳng đứng $200\ \mathrm{kg}$ cát từ trên xuống vào xe. Bỏ qua ma sát. Tốc độ của xe ngay sau khi cát nằm yên trong xe bằng bao nhiêu m/s?`,
      answer: "1,2",
      steps: [
        r`Cát rơi thẳng đứng nên không có động lượng theo phương ngang. Theo phương ngang, hệ xe và cát là hệ kín.`,
        r`$300 \cdot 2 + 200 \cdot 0 = (300 + 200)V$.`,
        r`$V = \dfrac{600}{500} = 1{,}2\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một khẩu súng khối lượng $5\ \mathrm{kg}$ đang đứng yên bắn ra viên đạn khối lượng $10\ \mathrm{g}$ theo phương ngang. Súng giật lùi với tốc độ $1{,}2\ \mathrm{m/s}$. Tốc độ của viên đạn khi ra khỏi nòng bằng bao nhiêu m/s?`,
      answer: "600",
      steps: [
        r`Ban đầu đứng yên: $mv + MV = 0$, nên $mv = M|V|$ về độ lớn.`,
        r`$0{,}01 \cdot v = 5 \cdot 1{,}2 = 6$.`,
        r`$v = \dfrac{6}{0{,}01} = 600\ \mathrm{m/s}$.`,
      ],
    },
  ],
};
