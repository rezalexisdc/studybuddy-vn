// Vật lí 10, chương 3: Định luật 3 Newton.
const r = String.raw;

export default {
  title: "Định luật 3 Newton",
  goals: [
    r`Phát biểu được định luật 3 Newton: lực và phản lực.`,
    r`Nêu được bốn đặc điểm của cặp lực và phản lực, và phân biệt được chúng với hai lực cân bằng.`,
    r`Kết hợp định luật 3 với định luật 2 để so sánh gia tốc của hai vật tương tác.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Em đứng trên ván trượt và đẩy mạnh vào tường. Bức tường không hề nhúc nhích, nhưng chính em lại bị đẩy lùi ra xa. Em đẩy tường, vậy ai đẩy em? Câu trả lời: bức tường. Lực luôn xuất hiện thành từng cặp, và đó là nội dung của định luật 3 Newton.`,
    },
    { type: "heading", text: "Lực và phản lực" },
    {
      type: "key",
      title: "Định luật 3 Newton",
      text: r`Trong mọi trường hợp, khi vật A tác dụng lên vật B một lực, thì vật B cũng tác dụng lại vật A một lực. Hai lực này có cùng giá, cùng độ lớn, nhưng ngược chiều: $\vec{F}_{\text{AB}} = -\vec{F}_{\text{BA}}$. Một lực gọi là lực tác dụng, lực kia gọi là phản lực.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 300 170" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="140" x2="280" y2="140"/><rect x="70" y="80" width="80" height="60"/><rect x="150" y="80" width="80" height="60"/><line x1="150" y1="105" x2="210" y2="105" stroke="#38b6ff" stroke-width="2.4"/><path d="M220 105 l-10 -4.5 v9 z" fill="#38b6ff" stroke="none"/><line x1="150" y1="105" x2="90" y2="105"/><g fill="currentColor" stroke="none"><path d="M80 105 l10 -4.5 v9 z"/><text x="110" y="97" font-size="14" text-anchor="middle">F₂₁</text><text x="190" y="97" font-size="14" text-anchor="middle">F₁₂</text><text x="110" y="130" font-size="15" text-anchor="middle">1</text><text x="190" y="130" font-size="15" text-anchor="middle">2</text></g></svg>`,
      caption: r`Vật 1 đẩy vật 2 một lực F₁₂ (đặt lên vật 2). Vật 2 đẩy lại vật 1 một lực F₂₁ (đặt lên vật 1). Hai lực cùng độ lớn, ngược chiều.`,
    },
    {
      type: "key",
      title: "Đặc điểm của lực và phản lực",
      text: r`Lực và phản lực luôn xuất hiện (và mất đi) cùng một lúc. Chúng cùng loại (cùng là lực hấp dẫn, cùng là lực đàn hồi, cùng là lực ma sát...). Chúng cùng giá, cùng độ lớn, ngược chiều. Chúng đặt vào hai vật khác nhau, nên không cân bằng nhau.`,
    },
    {
      type: "text",
      text: r`Điểm cuối cùng rất quan trọng. Hai lực cân bằng đặt vào cùng một vật và triệt tiêu nhau. Lực và phản lực đặt vào hai vật khác nhau, nên mỗi lực gây tác dụng riêng lên vật mà nó đặt vào. Ví dụ: quyển sách nằm trên bàn. Trái Đất hút sách (trọng lực), sách cũng hút Trái Đất một lực bằng như vậy: đó là một cặp lực và phản lực. Còn trọng lực và lực đỡ của mặt bàn cùng đặt lên sách và cân bằng nhau: đó không phải là cặp lực và phản lực.`,
    },
    { type: "heading", text: "Cùng lực, khác gia tốc" },
    {
      type: "text",
      text: r`Lực và phản lực có cùng độ lớn, nhưng tác dụng của chúng lên hai vật có thể rất khác nhau. Theo định luật 2, $a = \dfrac{F}{m}$: vật nhẹ có gia tốc lớn, vật nặng có gia tốc nhỏ. Vì vậy quả táo rơi về phía Trái Đất, còn Trái Đất gần như không nhúc nhích.`,
    },
    {
      type: "example",
      q: r`Một xe tải khối lượng $m_1 = 4000\ \mathrm{kg}$ va chạm với một xe con khối lượng $m_2 = 1000\ \mathrm{kg}$. Trong lúc va chạm, xe tải tác dụng lên xe con một lực $20\ 000\ \mathrm{N}$. Chỉ xét lực tương tác giữa hai xe, tính gia tốc của mỗi xe.`,
      steps: [
        r`Theo định luật 3 Newton, xe con cũng tác dụng lên xe tải một lực cùng độ lớn $20\ 000\ \mathrm{N}$, ngược chiều.`,
        r`Gia tốc xe con: $a_2 = \dfrac{F}{m_2} = \dfrac{20\ 000}{1000} = 20\ \mathrm{m/s^2}$.`,
        r`Gia tốc xe tải: $a_1 = \dfrac{F}{m_1} = \dfrac{20\ 000}{4000} = 5\ \mathrm{m/s^2}$.`,
        r`Lực bằng nhau, nhưng gia tốc xe con gấp 4 lần xe tải. Vì vậy người ngồi trong xe nhẹ hơn chịu nguy hiểm hơn.`,
      ],
    },
    {
      type: "example",
      q: r`Hai bạn A ($60\ \mathrm{kg}$) và B ($40\ \mathrm{kg}$) đứng yên trên sân băng rồi đẩy nhau bằng hai tay. Trong lúc đẩy, bạn A có gia tốc $1{,}2\ \mathrm{m/s^2}$. Bỏ qua ma sát. Tính gia tốc của bạn B.`,
      steps: [
        r`Lực B đẩy A: $F = m_{\text{A}} a_{\text{A}} = 60 \cdot 1{,}2 = 72\ \mathrm{N}$.`,
        r`Theo định luật 3 Newton, A đẩy B một lực cũng bằng $72\ \mathrm{N}$, ngược chiều.`,
        r`$a_{\text{B}} = \dfrac{F}{m_{\text{B}}} = \dfrac{72}{40}$.`,
        r`$a_{\text{B}} = 1{,}8\ \mathrm{m/s^2}$, hướng ngược với gia tốc của A.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Lực luôn đi thành cặp: $\vec{F}_{\text{AB}} = -\vec{F}_{\text{BA}}$. Lực và phản lực cùng loại, cùng giá, cùng độ lớn, ngược chiều, đặt vào hai vật khác nhau, nên không cân bằng nhau. Cùng độ lớn lực, vật nào nhẹ hơn thì gia tốc lớn hơn.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ vật lớn, nặng tác dụng lực mạnh hơn lên vật nhỏ. Lực hai bên luôn bằng nhau; chỉ gia tốc là khác nhau.`,
        r`Lỗi hay gặp: coi trọng lực và lực đỡ của mặt bàn là cặp lực và phản lực. Chúng đặt vào cùng một vật (quyển sách), nên chỉ là hai lực cân bằng.`,
        r`Lỗi hay gặp: nói "lực và phản lực triệt tiêu nhau nên không vật nào chuyển động". Chúng đặt vào hai vật khác nhau, không thể triệt tiêu nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phát biểu nào sau đây về lực và phản lực là đúng?`,
      options: [
        r`Lực và phản lực là hai lực cân bằng.`,
        r`Lực và phản lực luôn đặt vào hai vật khác nhau.`,
        r`Lực tác dụng luôn xuất hiện trước phản lực.`,
        r`Phản lực luôn nhỏ hơn lực tác dụng.`,
      ],
      answer: 1,
      explain: r`Lực và phản lực xuất hiện cùng lúc, có cùng độ lớn, ngược chiều và đặt vào hai vật khác nhau. Vì đặt vào hai vật khác nhau nên chúng không phải là hai lực cân bằng.`,
    },
    {
      kind: "choice",
      q: r`Một quyển sách nằm yên trên mặt bàn. Phản lực của trọng lực tác dụng lên quyển sách là`,
      options: [
        r`lực đỡ của mặt bàn tác dụng lên quyển sách.`,
        r`lực ma sát giữa quyển sách và mặt bàn.`,
        r`lực quyển sách ép lên mặt bàn.`,
        r`lực quyển sách hút Trái Đất.`,
      ],
      answer: 3,
      explain: r`Trọng lực là lực Trái Đất hút quyển sách (lực hấp dẫn). Phản lực của nó phải cùng loại và đặt vào vật kia, tức là lực hấp dẫn do quyển sách hút Trái Đất. Lực đỡ của bàn cân bằng với trọng lực, nhưng không phải phản lực của nó.`,
    },
    {
      kind: "tf",
      q: r`Một con ngựa kéo một chiếc xe trên đường nằm ngang, xe đang tăng tốc.`,
      statements: [
        { text: r`Lực xe kéo ngựa có độ lớn bằng lực ngựa kéo xe.`, answer: true, explain: r`Đây là cặp lực và phản lực, theo định luật 3 Newton chúng luôn có cùng độ lớn, kể cả khi xe đang tăng tốc.` },
        { text: r`Vì lực ngựa kéo xe và lực xe kéo ngựa triệt tiêu nhau nên xe không thể chuyển động.`, answer: false, explain: r`Hai lực đó đặt vào hai vật khác nhau (một lên xe, một lên ngựa) nên không triệt tiêu nhau.` },
        { text: r`Xe tăng tốc được vì lực ngựa kéo xe lớn hơn lực xe kéo ngựa.`, answer: false, explain: r`Hai lực này luôn bằng nhau. Xe tăng tốc vì lực ngựa kéo xe lớn hơn lực cản tác dụng lên xe: hợp lực trên xe hướng về phía trước.` },
        { text: r`Ngựa tiến lên được là nhờ mặt đường tác dụng lên chân ngựa một lực hướng về phía trước.`, answer: true, explain: r`Chân ngựa đạp mặt đường về phía sau, theo định luật 3 mặt đường đẩy chân ngựa về phía trước. Lực này lớn hơn lực xe kéo ngựa về phía sau nên ngựa tiến lên.` },
      ],
    },
    {
      kind: "short",
      q: r`Hai xe lăn A ($2\ \mathrm{kg}$) và B ($3\ \mathrm{kg}$) đứng yên trên mặt bàn, giữa hai xe có một lò xo bị nén. Thả cho lò xo bung ra, trong lúc lò xo đẩy, xe A có gia tốc $6\ \mathrm{m/s^2}$. Bỏ qua ma sát. Gia tốc của xe B lúc đó bằng bao nhiêu $\mathrm{m/s^2}$ (ghi số nguyên)?`,
      answer: "4",
      steps: [
        r`Lực lò xo đẩy xe A: $F = m_{\text{A}} a_{\text{A}} = 2 \cdot 6 = 12\ \mathrm{N}$.`,
        r`Lò xo đẩy hai xe bằng hai lực cùng độ lớn, ngược chiều, nên xe B cũng chịu lực $12\ \mathrm{N}$.`,
        r`$a_{\text{B}} = \dfrac{12}{3} = 4\ \mathrm{m/s^2}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một quả bóng khối lượng $450\ \mathrm{g}$ bay đập vào bức tường. Trong lúc va chạm, bóng tác dụng lên tường một lực $90\ \mathrm{N}$. Chỉ xét lực tường tác dụng lên bóng, độ lớn gia tốc của bóng lúc đó bằng bao nhiêu $\mathrm{m/s^2}$ (ghi số nguyên)?`,
      answer: "200",
      steps: [
        r`Theo định luật 3 Newton, tường tác dụng lên bóng một lực cũng bằng $90\ \mathrm{N}$.`,
        r`Đổi $m = 450\ \mathrm{g} = 0{,}45\ \mathrm{kg}$.`,
        r`$a = \dfrac{F}{m} = \dfrac{90}{0{,}45} = 200\ \mathrm{m/s^2}$.`,
      ],
    },
  ],
};
