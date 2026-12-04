// Vật lí 10, chương 4: Hiệu suất.
const r = String.raw;

export default {
  title: "Hiệu suất",
  goals: [
    r`Phân biệt được năng lượng toàn phần, năng lượng có ích và năng lượng hao phí của một máy.`,
    r`Tính được hiệu suất $H = \dfrac{W_{ci}}{W_{tp}} \cdot 100\%$, hoặc theo công suất $H = \dfrac{P_{ci}}{P_{tp}} \cdot 100\%$.`,
    r`Giải thích được vì sao hiệu suất của mọi máy luôn nhỏ hơn 100%.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Sạc điện thoại một lúc, em thấy cục sạc và máy đều ấm lên. Phần điện năng làm nóng ấy không vào được pin. Không có máy nào dùng hết năng lượng nó nhận vào cho đúng việc ta cần. Hiệu suất cho biết máy "tận dụng" được bao nhiêu phần.`,
    },
    { type: "heading", text: "Năng lượng có ích và năng lượng hao phí" },
    {
      type: "text",
      text: r`Mỗi máy nhận vào một năng lượng gọi là năng lượng toàn phần $W_{tp}$. Một phần được dùng đúng mục đích: năng lượng có ích $W_{ci}$. Phần còn lại bị hao phí $W_{hp}$, thường thành nhiệt do ma sát, do dòng điện làm nóng dây, hoặc thành âm thanh. Theo định luật bảo toàn năng lượng: $W_{tp} = W_{ci} + W_{hp}$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="120" y="40" width="80" height="50"/><line x1="15.0" y1="65.0" x2="110.0" y2="65.0" stroke-width="3"/><path d="M118.0 65.0 L108.0 69.5 L108.0 60.5 z" fill="currentColor" stroke="none"/><line x1="202.0" y1="65.0" x2="297.0" y2="65.0" stroke="#38b6ff" stroke-width="3"/><path d="M305.0 65.0 L295.0 69.5 L295.0 60.5 z" fill="#38b6ff" stroke="none"/><line x1="160.0" y1="92.0" x2="160.0" y2="142.0" stroke-width="2"/><path d="M160.0 150.0 L155.5 140.0 L164.5 140.0 z" fill="currentColor" stroke="none"/><text x="160" y="70" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">máy</text><text x="65" y="55" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">toàn phần</text><text x="255" y="55" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">có ích</text><text x="160" y="172" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">hao phí (nhiệt...)</text></svg>`,
      caption: r`Năng lượng toàn phần đi vào máy, một phần ra thành năng lượng có ích, phần còn lại hao phí, chủ yếu thành nhiệt.`,
    },
    {
      type: "key",
      title: "Hiệu suất",
      text: r`Hiệu suất là tỉ số giữa năng lượng có ích và năng lượng toàn phần: $H = \dfrac{W_{ci}}{W_{tp}} \cdot 100\%$. Nếu tính trong cùng một thời gian, có thể dùng công suất: $H = \dfrac{P_{ci}}{P_{tp}} \cdot 100\%$. Vì luôn có hao phí nên $H < 100\%$.`,
    },
    {
      type: "list",
      items: [
        r`Với máy nâng, máy bơm, mặt phẳng nghiêng: công có ích thường là công nâng vật lên, $A_{ci} = mgh$.`,
        r`Công toàn phần là công của lực kéo hoặc năng lượng máy tiêu thụ: $A_{tp} = Fs$ hoặc $A_{tp} = P_{tp}t$.`,
        r`Đèn LED có hiệu suất phát sáng cao hơn nhiều so với đèn sợi đốt, vì đèn sợi đốt biến phần lớn điện năng thành nhiệt. Đó là lí do nên dùng đèn LED để tiết kiệm điện.`,
      ],
    },
    {
      type: "example",
      q: r`Một động cơ điện có công suất toàn phần $1{,}5\ \mathrm{kW}$ nâng đều một kiện hàng $300\ \mathrm{kg}$ lên cao $10\ \mathrm{m}$ trong $25\ \mathrm{s}$. Lấy $g = 10\ \mathrm{m/s^2}$. Tính hiệu suất của động cơ.`,
      steps: [
        r`Công có ích (nâng vật): $A_{ci} = mgh = 300 \cdot 10 \cdot 10 = 30\,000\ \mathrm{J}$.`,
        r`Năng lượng toàn phần trong $25\ \mathrm{s}$: $A_{tp} = P_{tp}t = 1500 \cdot 25 = 37\,500\ \mathrm{J}$.`,
        r`$H = \dfrac{30\,000}{37\,500} \cdot 100\%$.`,
        r`$H = 80\%$.`,
      ],
    },
    {
      type: "example",
      q: r`Kéo một thùng hàng $50\ \mathrm{kg}$ lên một tấm ván nghiêng dài $4\ \mathrm{m}$, đầu trên cao $1\ \mathrm{m}$, bằng lực $160\ \mathrm{N}$ song song với mặt ván. Lấy $g = 10\ \mathrm{m/s^2}$. Tính hiệu suất của mặt phẳng nghiêng.`,
      steps: [
        r`Công có ích là công nâng thùng lên cao $1\ \mathrm{m}$: $A_{ci} = mgh = 50 \cdot 10 \cdot 1 = 500\ \mathrm{J}$.`,
        r`Công toàn phần là công của lực kéo dọc ván: $A_{tp} = Fs = 160 \cdot 4 = 640\ \mathrm{J}$.`,
        r`$H = \dfrac{500}{640} \cdot 100\% \approx 78{,}1\%$.`,
        r`Hiệu suất khoảng $78\%$. Phần $140\ \mathrm{J}$ còn lại hao phí do ma sát giữa thùng và ván.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$W_{tp} = W_{ci} + W_{hp}$. $H = \dfrac{W_{ci}}{W_{tp}} \cdot 100\% = \dfrac{P_{ci}}{P_{tp}} \cdot 100\%$, luôn nhỏ hơn 100%. Muốn tăng hiệu suất thì giảm hao phí: giảm ma sát, giảm toả nhiệt.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: đảo ngược tỉ số, lấy toàn phần chia có ích, ra hiệu suất lớn hơn 100%.`,
        r`Lỗi hay gặp: so sánh công và công suất trong cùng một tỉ số. Tử và mẫu phải cùng loại: cùng là năng lượng, hoặc cùng là công suất.`,
        r`Lỗi hay gặp: với mặt phẳng nghiêng, lấy công có ích bằng $F \cdot s$. Công có ích là $mgh$, còn $F \cdot s$ là công toàn phần.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hiệu suất của mọi máy cơ, động cơ luôn nhỏ hơn 100% vì`,
      options: [
        r`luôn có một phần năng lượng bị hao phí, chủ yếu thành nhiệt.`,
        r`năng lượng bị mất đi một phần trong máy.`,
        r`máy luôn sinh ra thêm năng lượng.`,
        r`công có ích luôn lớn hơn công toàn phần.`,
      ],
      answer: 0,
      explain: r`Năng lượng không tự mất đi. Một phần năng lượng toàn phần chuyển thành dạng ta không cần (nhiệt do ma sát, âm thanh...), nên năng lượng có ích luôn nhỏ hơn năng lượng toàn phần.`,
    },
    {
      kind: "choice",
      q: r`Một động cơ có hiệu suất $75\%$, công suất toàn phần $2\ \mathrm{kW}$. Công suất có ích của động cơ là`,
      options: [r`$2{,}67\ \mathrm{kW}$.`, r`$0{,}5\ \mathrm{kW}$.`, r`$1{,}5\ \mathrm{kW}$.`, r`$1{,}25\ \mathrm{kW}$.`],
      answer: 2,
      steps: [
        r`$H = \dfrac{P_{ci}}{P_{tp}}$, nên $P_{ci} = H \cdot P_{tp}$.`,
        r`$P_{ci} = 0{,}75 \cdot 2 = 1{,}5\ \mathrm{kW}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Dùng một ròng rọc cố định, một người kéo đều một bao xi măng $20\ \mathrm{kg}$ lên cao $3\ \mathrm{m}$. Lực kéo dây là $250\ \mathrm{N}$, đầu dây di chuyển $3\ \mathrm{m}$. Lấy $g = 10\ \mathrm{m/s^2}$.`,
      statements: [
        { text: r`Công có ích là $600\ \mathrm{J}$.`, answer: true, steps: [r`$A_{ci} = mgh = 20 \cdot 10 \cdot 3 = 600\ \mathrm{J}$. Phát biểu đúng.`] },
        { text: r`Công toàn phần là $600\ \mathrm{J}$.`, answer: false, steps: [r`Công toàn phần là công của lực kéo dây: $A_{tp} = Fs = 250 \cdot 3 = 750\ \mathrm{J}$.`, r`$750\ \mathrm{J} \ne 600\ \mathrm{J}$. Phát biểu sai.`] },
        { text: r`Hiệu suất của ròng rọc là $80\%$.`, answer: true, steps: [r`$H = \dfrac{600}{750} \cdot 100\% = 80\%$. Phát biểu đúng.`] },
        { text: r`Công hao phí là $250\ \mathrm{J}$.`, answer: false, steps: [r`$A_{hp} = A_{tp} - A_{ci} = 750 - 600 = 150\ \mathrm{J}$.`, r`Không phải $250\ \mathrm{J}$. Phát biểu sai.`] },
      ],
    },
    {
      kind: "short",
      q: r`Một máy bơm điện tiêu thụ công suất $800\ \mathrm{W}$, hiệu suất $60\%$, bơm nước lên bể cao $12\ \mathrm{m}$. Lấy $g = 10\ \mathrm{m/s^2}$. Trong 1 phút, máy bơm đưa được bao nhiêu kilôgam nước lên bể?`,
      answer: "240",
      steps: [
        r`Năng lượng toàn phần trong $60\ \mathrm{s}$: $A_{tp} = 800 \cdot 60 = 48\,000\ \mathrm{J}$.`,
        r`Công có ích: $A_{ci} = H \cdot A_{tp} = 0{,}6 \cdot 48\,000 = 28\,800\ \mathrm{J}$.`,
        r`$A_{ci} = mgh$, nên $m = \dfrac{28\,800}{10 \cdot 12} = 240\ \mathrm{kg}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một tấm ván nghiêng dài $5\ \mathrm{m}$, đầu trên cao $1{,}5\ \mathrm{m}$, có hiệu suất $80\%$. Kéo đều một vật $40\ \mathrm{kg}$ lên hết ván bằng lực song song với mặt ván. Lấy $g = 10\ \mathrm{m/s^2}$. Lực kéo bằng bao nhiêu niutơn?`,
      answer: "150",
      steps: [
        r`Công có ích: $A_{ci} = mgh = 40 \cdot 10 \cdot 1{,}5 = 600\ \mathrm{J}$.`,
        r`Công toàn phần: $A_{tp} = \dfrac{A_{ci}}{H} = \dfrac{600}{0{,}8} = 750\ \mathrm{J}$.`,
        r`$A_{tp} = Fs$, nên $F = \dfrac{750}{5} = 150\ \mathrm{N}$.`,
      ],
    },
  ],
};
