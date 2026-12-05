// Vật lí 10, chương 3: Định luật 1 Newton.
const r = String.raw;

export default {
  title: "Định luật 1 Newton",
  goals: [
    r`Phát biểu được định luật 1 Newton.`,
    r`Nêu được quán tính là gì và khối lượng là số đo mức quán tính của vật.`,
    r`Giải thích được các hiện tượng quán tính thường gặp: phanh xe, xe rẽ, giũ áo.`,
    r`Dùng được định luật 1 để tìm một lực chưa biết khi vật đứng yên hoặc chuyển động thẳng đều.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ngồi trên xe buýt, khi xe phanh gấp, người em bị chúi về phía trước, dù chẳng ai đẩy em cả. Hơn 2000 năm trước, người ta tin rằng muốn vật chuyển động thì phải luôn có lực đẩy nó. Galilei và Newton đã chứng minh điều ngược lại. Bài này giải thích vì sao em bị chúi người.`,
    },
    { type: "heading", text: "Từ Aristotle đến Galilei" },
    {
      type: "text",
      text: r`Aristotle cho rằng lực là nguyên nhân duy trì chuyển động: thôi đẩy thì vật dừng. Galilei làm thí nghiệm cho viên bi lăn xuống một máng nghiêng rồi lăn lên máng nghiêng thứ hai. Máng càng nhẵn, bi lên càng gần độ cao ban đầu. Ông suy ra: nếu máng thứ hai nằm ngang và không có ma sát, bi sẽ lăn mãi mãi. Vật dừng lại là do ma sát, không phải do "hết lực đẩy".`,
    },
    { type: "heading", text: "Định luật 1 Newton" },
    {
      type: "key",
      title: "Định luật 1 Newton",
      text: r`Nếu một vật không chịu tác dụng của lực nào, hoặc chịu tác dụng của các lực có hợp lực bằng 0, thì vật đang đứng yên sẽ tiếp tục đứng yên, vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều. Nói gọn: $\vec{F}_{\text{hl}} = \vec{0}$ thì $\vec{v}$ không đổi.`,
    },
    {
      type: "text",
      text: r`Như vậy, lực không phải là nguyên nhân duy trì chuyển động. Lực là nguyên nhân làm thay đổi vận tốc của vật (đổi độ lớn, đổi hướng, hoặc cả hai). Một ô tô chạy thẳng đều trên đường vẫn chịu nhiều lực: lực kéo của động cơ, lực cản, trọng lực, lực đỡ của mặt đường. Nhưng các lực đó cân bằng nhau.`,
    },
    { type: "heading", text: "Quán tính" },
    {
      type: "key",
      title: "Quán tính",
      text: r`Quán tính là tính chất của mọi vật có xu hướng bảo toàn vận tốc cả về hướng và độ lớn. Khối lượng là số đo mức quán tính: vật có khối lượng càng lớn thì càng khó thay đổi vận tốc. Vì vậy định luật 1 Newton còn gọi là định luật quán tính.`,
    },
    {
      type: "list",
      items: [
        r`Xe phanh gấp: chân em dừng theo sàn xe, còn thân người vẫn có xu hướng giữ vận tốc cũ, nên em chúi về phía trước. Vì thế phải thắt dây an toàn.`,
        r`Xe rẽ đột ngột sang trái: người em vẫn muốn đi thẳng, nên bị nghiêng sang phải so với xe.`,
        r`Giũ mạnh chiếc áo rồi dừng tay đột ngột: áo dừng lại, bụi vẫn tiếp tục chuyển động nên văng ra khỏi áo.`,
        r`Xe tải chở nặng khó tăng tốc và khó dừng hơn xe máy, vì khối lượng lớn hơn nên quán tính lớn hơn.`,
      ],
    },
    {
      type: "example",
      q: r`Một ô tô chạy thẳng đều với tốc độ $72\ \mathrm{km/h}$ trên đường nằm ngang. Lực kéo của động cơ là $1500\ \mathrm{N}$. Tổng các lực cản tác dụng lên xe bằng bao nhiêu?`,
      steps: [
        r`Xe chuyển động thẳng đều nên theo định luật 1 Newton, hợp lực tác dụng lên xe bằng 0.`,
        r`Theo phương thẳng đứng: trọng lực cân bằng với lực đỡ của mặt đường.`,
        r`Theo phương ngang: lực kéo cân bằng với tổng lực cản, nên $F_{\text{c}} = F_{\text{k}}$.`,
        r`$F_{\text{c}} = 1500\ \mathrm{N}$. Tốc độ $72\ \mathrm{km/h}$ không cần dùng: chỉ cần biết vận tốc không đổi.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="140" x2="300" y2="140"/><rect x="110" y="90" width="80" height="50"/><line x1="150" y1="115" x2="150" y2="48"/><line x1="150" y1="115" x2="150" y2="172"/><line x1="110" y1="125" x2="58" y2="125"/><line x1="190" y1="115" x2="250.6" y2="80" stroke="#38b6ff" stroke-width="2.4"/><path d="M259.3 75 L252.9 83.9 L248.4 76.1 z" fill="#38b6ff" stroke="none"/><g stroke-width="1" stroke-dasharray="4 3"><line x1="190" y1="115" x2="240" y2="115"/></g><path d="M220 115 A30 30 0 0 0 216 100" stroke-width="1.2"/><g fill="currentColor" stroke="none"><path d="M150 38 l-4.5 10 h9 z"/><path d="M150 182 l-4.5 -10 h9 z"/><path d="M48 125 l10 -4.5 v9 z"/><text x="162" y="52" font-size="15">N</text><text x="162" y="182" font-size="15">P</text><text x="264" y="72" font-size="15">F</text><text x="60" y="115" font-size="15">F<tspan font-size="11" dy="4">ms</tspan></text><text x="226" y="108" font-size="12">30°</text></g></svg>`,
      caption: r`Thùng được kéo bằng dây hợp với phương ngang 30° và trượt thẳng đều: bốn lực F, Fms, N, P có hợp lực bằng 0.`,
    },
    {
      type: "example",
      q: r`Một thùng hàng $20\ \mathrm{kg}$ được kéo bằng một sợi dây với lực $100\ \mathrm{N}$, dây hợp với phương ngang góc $30^\circ$ (hình trên). Thùng trượt thẳng đều trên sàn nằm ngang. Lấy $g = 10\ \mathrm{m/s^2}$. Tính lực ma sát và lực đỡ của sàn tác dụng lên thùng.`,
      steps: [
        r`Thùng trượt thẳng đều nên hợp lực bằng 0: hợp lực theo phương ngang và theo phương thẳng đứng đều bằng 0.`,
        r`Phương ngang: $F_{\text{ms}} = F\cos 30^\circ = 100 \cdot 0{,}866 \approx 86{,}6\ \mathrm{N}$.`,
        r`Phương thẳng đứng: $N + F\sin 30^\circ = P$, với $P = mg = 20 \cdot 10 = 200\ \mathrm{N}$.`,
        r`$N = 200 - 100 \cdot 0{,}5 = 150\ \mathrm{N}$.`,
        r`Vậy $F_{\text{ms}} \approx 86{,}6\ \mathrm{N}$, $N = 150\ \mathrm{N}$ (nhỏ hơn trọng lực vì dây kéo chếch lên).`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Hợp lực bằng 0 thì vật đứng yên mãi hoặc chuyển động thẳng đều mãi. Lực làm thay đổi vận tốc, không phải để duy trì vận tốc. Mọi vật đều có quán tính; khối lượng càng lớn, quán tính càng lớn.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ vật đang chuyển động thì phải có lực đẩy theo hướng chuyển động. Chuyển động thẳng đều không cần hợp lực.`,
        r`Lỗi hay gặp: nghĩ vật đứng yên thì không chịu lực nào. Vật đứng yên có thể chịu nhiều lực cân bằng nhau.`,
        r`Lỗi hay gặp: nói "quán tính là một lực đẩy người về phía trước". Quán tính là một tính chất của vật, không phải là lực.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một hành khách ngồi trên xe buýt đang chạy thẳng. Xe đột ngột rẽ sang trái. So với xe, hành khách bị nghiêng về phía`,
      options: [r`trước.`, r`sau.`, r`phải.`, r`trái.`],
      answer: 2,
      explain: r`Do quán tính, người hành khách có xu hướng giữ hướng chuyển động thẳng cũ. Xe quay sang trái nên so với xe, người bị nghiêng sang phải.`,
    },
    {
      kind: "choice",
      q: r`Một vật đang chuyển động thẳng đều. Phát biểu nào sau đây đúng?`,
      options: [
        r`Hợp lực tác dụng lên vật bằng 0.`,
        r`Vật không chịu tác dụng của lực nào.`,
        r`Hợp lực tác dụng lên vật hướng theo chiều chuyển động.`,
        r`Vật sẽ dừng lại ngay nếu các lực tác dụng lên nó mất đi.`,
      ],
      answer: 0,
      explain: r`Theo định luật 1 Newton, vận tốc không đổi khi hợp lực bằng 0. Vật vẫn có thể chịu nhiều lực, miễn là chúng cân bằng. Nếu mọi lực mất đi, vật vẫn chuyển động thẳng đều chứ không dừng lại.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về quán tính và định luật 1 Newton.`,
      statements: [
        { text: r`Nếu mọi lực tác dụng lên một vật đang chuyển động đột ngột mất đi, vật sẽ dừng lại ngay.`, answer: false, explain: r`Khi đó hợp lực bằng 0, vật tiếp tục chuyển động thẳng đều với vận tốc đang có.` },
        { text: r`Vật có khối lượng càng lớn thì mức quán tính càng lớn.`, answer: true, explain: r`Khối lượng là số đo mức quán tính: vật càng nặng càng khó thay đổi vận tốc.` },
        { text: r`Một quyển sách nằm yên trên bàn thì không chịu tác dụng của lực nào.`, answer: false, explain: r`Quyển sách chịu trọng lực và lực đỡ của mặt bàn. Hai lực này cân bằng nên sách đứng yên.` },
        { text: r`Giũ mạnh chiếc áo cho bụi rơi ra là một ứng dụng của quán tính.`, answer: true, explain: r`Áo dừng lại đột ngột theo tay, còn bụi do quán tính vẫn tiếp tục chuyển động nên tách khỏi áo.` },
      ],
    },
    {
      kind: "short",
      q: r`Một bạn kéo xe trượt bằng sợi dây với lực $60\ \mathrm{N}$, dây hợp với phương ngang góc $30^\circ$. Xe trượt thẳng đều trên mặt đường nằm ngang. Lực cản theo phương ngang tác dụng lên xe bằng bao nhiêu niutơn (làm tròn đến số nguyên)?`,
      answer: "52",
      steps: [
        r`Xe chuyển động thẳng đều nên hợp lực theo phương ngang bằng 0.`,
        r`Lực cản cân bằng với thành phần nằm ngang của lực kéo: $F_{\text{c}} = F\cos 30^\circ$.`,
        r`$F_{\text{c}} = 60 \cdot 0{,}866 \approx 51{,}96\ \mathrm{N} \approx 52\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một người khối lượng $50\ \mathrm{kg}$ đứng trong thang máy đang đi lên thẳng đều. Lấy $g = 10\ \mathrm{m/s^2}$. Lực đỡ của sàn thang máy tác dụng lên người bằng bao nhiêu niutơn (ghi số nguyên)?`,
      answer: "500",
      steps: [
        r`Thang máy đi lên thẳng đều nên người cũng chuyển động thẳng đều: hợp lực bằng 0.`,
        r`Lực đỡ $N$ cân bằng với trọng lực: $N = P = mg$.`,
        r`$N = 50 \cdot 10 = 500\ \mathrm{N}$.`,
      ],
    },
  ],
};
