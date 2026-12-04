// Toán 12, chương 1: Ứng dụng đạo hàm giải bài toán thực tế (tối ưu, tốc độ thay đổi).
const r = String.raw;

const box = `<svg viewBox="0 0 320 196" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M60 20h240v150h-240z" stroke="currentColor" fill="none" stroke-width="1.5"/><path d="M90 20v150M270 20v150M60 50h240M60 140h240" stroke="currentColor" fill="none" stroke-dasharray="5 4"/><rect x="60" y="20" width="30" height="30" fill="currentColor" opacity="0.18"/><rect x="270" y="20" width="30" height="30" fill="currentColor" opacity="0.18"/><rect x="60" y="140" width="30" height="30" fill="currentColor" opacity="0.18"/><rect x="270" y="140" width="30" height="30" fill="currentColor" opacity="0.18"/><g fill="currentColor" font-size="13"><text x="180" y="188" text-anchor="middle">80 cm</text><text x="52" y="99" text-anchor="end">50 cm</text><text x="75" y="39.5" text-anchor="middle" font-style="italic">x</text><text x="285" y="39.5" text-anchor="middle" font-style="italic">x</text><text x="180" y="91" text-anchor="middle">đáy hộp</text><text x="180" y="109" text-anchor="middle">(80 − 2x) × (50 − 2x)</text></g></svg>`;
const cable = `<svg viewBox="0 0 350 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M20 150H330" stroke="currentColor" fill="none" stroke-width="1.5"/><path d="M60 78V150" stroke="currentColor" fill="none" stroke-dasharray="5 4"/><path d="M60 78L156 150" stroke="currentColor" fill="none" stroke-width="2"/><path d="M156 150H300" stroke="currentColor" fill="none" stroke-width="4"/><circle cx="60" cy="78" r="3.5" fill="currentColor"/><circle cx="60" cy="150" r="3.5" fill="currentColor"/><circle cx="156" cy="150" r="3.5" fill="currentColor"/><circle cx="300" cy="150" r="3.5" fill="currentColor"/><g fill="currentColor" font-size="13"><text x="60" y="68" text-anchor="middle" font-style="italic">C</text><text x="50" y="118" text-anchor="end">3 km</text><text x="52" y="168" text-anchor="middle" font-style="italic">A</text><text x="156" y="142" text-anchor="middle" font-style="italic">M</text><text x="304" y="142" text-anchor="middle" font-style="italic">B</text><text x="108" y="168" text-anchor="middle" font-style="italic">x</text><text x="228" y="168" text-anchor="middle">10 − x</text><text x="230" y="60" text-anchor="middle">biển</text><text x="230" y="190" text-anchor="middle">đất liền</text></g></svg>`;
const rescue = `<svg viewBox="0 0 350 206" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M20 160H330" stroke="currentColor" fill="none" stroke-width="1.5"/><path d="M270 28V160" stroke="currentColor" fill="none" stroke-dasharray="5 4"/><path d="M50 160H171" stroke="currentColor" fill="none" stroke-width="4"/><path d="M171 160L270 28" stroke="currentColor" fill="none" stroke-width="2"/><circle cx="50" cy="160" r="3.5" fill="currentColor"/><circle cx="171" cy="160" r="3.5" fill="currentColor"/><circle cx="270" cy="160" r="3.5" fill="currentColor"/><circle cx="270" cy="28" r="3.5" fill="currentColor"/><g fill="currentColor" font-size="13"><text x="50" y="150" text-anchor="middle" font-style="italic">A</text><text x="165" y="150" text-anchor="middle" font-style="italic">M</text><text x="280" y="178" text-anchor="middle" font-style="italic">H</text><text x="282" y="32" text-anchor="start" font-style="italic">C</text><text x="280" y="98" text-anchor="start">60 m</text><text x="220" y="178" text-anchor="middle" font-style="italic">x</text><text x="110" y="178" text-anchor="middle">100 − x</text><text x="110" y="70" text-anchor="middle">biển</text><text x="110" y="198" text-anchor="middle">bãi cát</text></g></svg>`;

export default {
  title: "Ứng dụng đạo hàm giải bài toán thực tế",
  goals: [
    r`Chuyển được một bài toán thực tế (chi phí, lợi nhuận, thể tích, quãng đường, thời gian) thành bài toán tìm giá trị lớn nhất, nhỏ nhất của một hàm số.`,
    r`Hiểu đạo hàm là tốc độ thay đổi và tìm được lúc tốc độ đó lớn nhất, nhỏ nhất.`,
    r`Giải được câu trả lời ngắn có bối cảnh thực tế ở phần III của đề thi tốt nghiệp.`,
  ],
  blocks: [
    { type: "heading", text: "Từ bài toán thực tế đến hàm số" },
    {
      type: "text",
      text: r`Làm hộp sao cho đựng được nhiều nhất, kéo cáp sao cho tốn ít tiền nhất, sản xuất bao nhiêu để lãi nhiều nhất: các câu hỏi này đều là tìm giá trị lớn nhất hoặc nhỏ nhất của một hàm số. Phần khó không phải là đạo hàm mà là lập đúng hàm số và đúng điều kiện của ẩn.`,
    },
    { type: "heading", text: "Cách làm" },
    {
      type: "list",
      items: [
        r`Chọn ẩn $x$ (đại lượng mình được quyền thay đổi) và ghi điều kiện của $x$ theo thực tế.`,
        r`Viết đại lượng cần tối ưu thành hàm số $f(x)$. Nếu còn ẩn thứ hai, dùng điều kiện đề cho để tính nó theo $x$.`,
        r`Tìm giá trị lớn nhất hoặc nhỏ nhất của $f(x)$ trên miền của $x$: tính $f'(x)$, giải $f'(x) = 0$, lập bảng biến thiên hoặc so sánh với giá trị ở hai đầu mút.`,
        r`Đọc lại câu hỏi rồi trả lời đúng thứ được hỏi ($x$ hay giá trị của $f$), kèm đơn vị và cách làm tròn.`,
      ],
    },
    {
      type: "key",
      title: "Chỉ có một điểm cực trị trên khoảng",
      text: r`Nếu trên khoảng $(a; b)$ hàm số $f$ liên tục và chỉ có một điểm cực trị $x_0$, thì: $x_0$ là điểm cực tiểu kéo theo $f(x_0)$ là giá trị nhỏ nhất của $f$ trên $(a; b)$; $x_0$ là điểm cực đại kéo theo $f(x_0)$ là giá trị lớn nhất của $f$ trên $(a; b)$.`,
    },
    { type: "heading", text: "Thể tích lớn nhất" },
    {
      type: "example",
      q: r`Từ một tấm tôn hình chữ nhật $80$ cm $\times$ $50$ cm, người ta cắt bỏ ở bốn góc bốn hình vuông cạnh $x$ (cm) rồi gập lên thành một cái hộp không nắp. Tìm $x$ để thể tích hộp lớn nhất và tính thể tích đó.`,
      figure: box,
      steps: [
        r`Hộp có chiều cao $x$, đáy là hình chữ nhật $(80 - 2x) \times (50 - 2x)$. Điều kiện: $0 < x < 25$.`,
        r`Thể tích: $V(x) = x(80 - 2x)(50 - 2x) = 4x^3 - 260x^2 + 4000x$ ($\text{cm}^3$).`,
        r`$V'(x) = 12x^2 - 520x + 4000 = 4(x - 10)(3x - 100)$.`,
        r`$V'(x) = 0 \Leftrightarrow x = 10$ hoặc $x = \dfrac{100}{3}$. Chỉ $x = 10$ thuộc $(0; 25)$.`,
        r`$V'(x) > 0$ trên $(0; 10)$ và $V'(x) < 0$ trên $(10; 25)$ nên $V$ lớn nhất tại $x = 10$.`,
        r`$V(10) = 10 \cdot 60 \cdot 30 = 18\,000$ $\text{cm}^3$. Vậy cắt hình vuông cạnh $10$ cm, hộp có thể tích lớn nhất là $18\,000$ $\text{cm}^3$ (tức $18$ lít).`,
      ],
    },
    { type: "heading", text: "Lợi nhuận lớn nhất" },
    {
      type: "key",
      title: "Lợi nhuận = doanh thu − chi phí",
      text: r`Nếu bán $x$ đơn vị hàng với giá $p$ mỗi đơn vị thì doanh thu là $R(x) = p \cdot x$. Với chi phí $C(x)$, lợi nhuận là $P(x) = R(x) - C(x)$. Giá $p$ có thể là hằng số hoặc phụ thuộc $x$.`,
    },
    {
      type: "example",
      q: r`Một cơ sở rang xay cà phê mỗi tháng làm được $x$ tấn ($0 < x \le 12$) với tổng chi phí $C(x) = x^3 - 12x^2 + 60x + 50$ (triệu đồng) và bán hết với giá $120$ triệu đồng mỗi tấn. Mỗi tháng cơ sở nên làm bao nhiêu tấn để lợi nhuận lớn nhất? Lợi nhuận đó là bao nhiêu?`,
      steps: [
        r`Doanh thu: $R(x) = 120x$ (triệu đồng).`,
        r`Lợi nhuận: $P(x) = 120x - (x^3 - 12x^2 + 60x + 50) = -x^3 + 12x^2 + 60x - 50$.`,
        r`$P'(x) = -3x^2 + 24x + 60 = -3(x - 10)(x + 2)$. Trên $(0; 12]$: $P'(x) = 0 \Leftrightarrow x = 10$.`,
        r`$P'(x) > 0$ trên $(0; 10)$ và $P'(x) < 0$ trên $(10; 12)$ nên $P$ lớn nhất tại $x = 10$.`,
        r`$P(10) = -1000 + 1200 + 600 - 50 = 750$. Vậy nên làm $10$ tấn mỗi tháng, lợi nhuận lớn nhất là $750$ triệu đồng.`,
      ],
    },
    { type: "heading", text: "Chi phí nhỏ nhất trên một quãng đường" },
    {
      type: "example",
      q: r`Một hòn đảo ở vị trí $C$ cách bờ biển $3$ km; $A$ là điểm trên bờ gần đảo nhất. Trạm điện $B$ nằm trên bờ, cách $A$ $10$ km. Người ta kéo cáp điện thẳng từ $C$ đến điểm $M$ trên đoạn $AB$ rồi đi dọc bờ đến $B$. Mỗi km cáp dưới biển tốn $5$ tỉ đồng, mỗi km cáp trên bờ tốn $4$ tỉ đồng. Tính chi phí nhỏ nhất.`,
      figure: cable,
      steps: [
        r`Đặt $AM = x$ (km), $0 \le x \le 10$. Khi đó $CM = \sqrt{x^2 + 9}$ và $MB = 10 - x$.`,
        r`Chi phí: $f(x) = 5\sqrt{x^2 + 9} + 4(10 - x)$ (tỉ đồng).`,
        r`$f'(x) = \dfrac{5x}{\sqrt{x^2 + 9}} - 4$.`,
        r`$f'(x) = 0 \Leftrightarrow 5x = 4\sqrt{x^2 + 9} \Leftrightarrow 25x^2 = 16x^2 + 144$ (với $x > 0$) $\Leftrightarrow x = 4$.`,
        r`So sánh: $f(0) = 55$; $f(4) = 5 \cdot 5 + 4 \cdot 6 = 49$; $f(10) = 5\sqrt{109} \approx 52{,}2$.`,
        r`Vậy chi phí nhỏ nhất là $49$ tỉ đồng, khi $M$ cách $A$ $4$ km.`,
      ],
    },
    { type: "heading", text: "Tốc độ thay đổi" },
    {
      type: "key",
      title: "Đạo hàm là tốc độ thay đổi",
      text: r`Nếu một đại lượng thay đổi theo thời gian theo hàm số $f(t)$ thì $f'(t)$ là tốc độ thay đổi của nó tại thời điểm $t$. Với chuyển động thẳng có quãng đường $s(t)$: vận tốc $v(t) = s'(t)$, gia tốc $a(t) = v'(t)$. Khi đề hỏi "lúc nào tăng nhanh nhất", hàm cần tìm giá trị lớn nhất là $f'(t)$, không phải $f(t)$.`,
    },
    {
      type: "example",
      q: r`Số lượt xem một video sau $t$ ngày đăng tải là $N(t) = -t^3 + 18t^2 + 60t$ (nghìn lượt), với $0 \le t \le 12$. Vào ngày thứ mấy số lượt xem tăng nhanh nhất, và tốc độ tăng lúc đó là bao nhiêu?`,
      steps: [
        r`Tốc độ tăng số lượt xem: $v(t) = N'(t) = -3t^2 + 36t + 60$ (nghìn lượt mỗi ngày).`,
        r`Cần tìm giá trị lớn nhất của $v(t)$ trên $[0; 12]$. $v'(t) = -6t + 36$.`,
        r`$v'(t) = 0 \Leftrightarrow t = 6$.`,
        r`$v(0) = 60$; $v(6) = -108 + 216 + 60 = 168$; $v(12) = -432 + 432 + 60 = 60$.`,
        r`Vậy số lượt xem tăng nhanh nhất vào ngày thứ $6$, với tốc độ $168$ nghìn lượt mỗi ngày.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: quên điều kiện của $x$ nên nhận cả nghiệm vô lí (như $x = \dfrac{100}{3}$ ở bài cái hộp); không so sánh với giá trị ở hai đầu mút khi miền là một đoạn; đề hỏi chi phí nhỏ nhất nhưng lại trả lời giá trị của $x$; đề hỏi tốc độ lớn nhất nhưng lại đi tìm giá trị lớn nhất của hàm ban đầu.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một vật chuyển động thẳng với quãng đường đi được sau $t$ giây là $s(t) = -t^3 + 9t^2 + 2t$ (mét), $0 \le t \le 6$. Vận tốc lớn nhất của vật trong khoảng thời gian đó là`,
      options: [r`$2$ m/s`, r`$60$ m/s`, r`$120$ m/s`, r`$29$ m/s`],
      answer: 3,
      steps: [
        r`Vận tốc: $v(t) = s'(t) = -3t^2 + 18t + 2$.`,
        r`$v'(t) = -6t + 18 = 0 \Leftrightarrow t = 3$.`,
        r`$v(0) = 2$; $v(3) = -27 + 54 + 2 = 29$; $v(6) = -108 + 108 + 2 = 2$.`,
        r`Vậy vận tốc lớn nhất là $29$ m/s (lúc $t = 3$).`,
      ],
    },
    {
      kind: "choice",
      q: r`Một thùng hình trụ có nắp, làm bằng tôn, có thể tích $54\pi$ $\text{dm}^3$. Để tốn ít tôn nhất (diện tích toàn phần nhỏ nhất) thì bán kính đáy của thùng bằng`,
      options: [r`$2$ dm`, r`$3$ dm`, r`$3\sqrt{2}$ dm`, r`$6$ dm`],
      answer: 1,
      steps: [
        r`Gọi bán kính đáy là $r$ (dm), chiều cao là $h$ (dm), $r > 0$. Thể tích: $\pi r^2 h = 54\pi$ nên $h = \dfrac{54}{r^2}$.`,
        r`Diện tích toàn phần: $S = 2\pi r^2 + 2\pi r h = 2\pi r^2 + \dfrac{108\pi}{r}$.`,
        r`$S'(r) = 4\pi r - \dfrac{108\pi}{r^2}$.`,
        r`$S'(r) = 0 \Leftrightarrow r^3 = 27 \Leftrightarrow r = 3$.`,
        r`$S'(r) < 0$ khi $0 < r < 3$ và $S'(r) > 0$ khi $r > 3$ nên $S$ nhỏ nhất tại $r = 3$.`,
        r`Vậy bán kính đáy bằng $3$ dm (khi đó $h = 6$ dm).`,
      ],
    },
    {
      kind: "tf",
      q: r`Một xưởng mộc mỗi ngày làm $x$ chiếc ghế ($1 \le x \le 50$) với tổng chi phí $C(x) = x^2 + 20x + 400$ (nghìn đồng). Chi phí trung bình cho mỗi chiếc ghế là $c(x) = \dfrac{C(x)}{x}$.`,
      statements: [
        { text: r`Tổng chi phí để làm $10$ chiếc ghế là $700$ nghìn đồng.`, answer: true, explain: r`$C(10) = 100 + 200 + 400 = 700$.` },
        { text: r`$c(x) = x + 20 + \dfrac{400}{x}$.`, answer: true, explain: r`Chia từng số hạng của $C(x)$ cho $x$: $\dfrac{x^2}{x} + \dfrac{20x}{x} + \dfrac{400}{x}$.` },
        { text: r`$c'(x) = 1 + \dfrac{400}{x^2}$.`, answer: false, explain: r`Đạo hàm của $\dfrac{400}{x}$ là $-\dfrac{400}{x^2}$ nên $c'(x) = 1 - \dfrac{400}{x^2}$.` },
        {
          text: r`Chi phí trung bình thấp nhất là $60$ nghìn đồng mỗi chiếc ghế.`,
          answer: true,
          steps: [
            r`$c'(x) = 1 - \dfrac{400}{x^2} = \dfrac{x^2 - 400}{x^2}$.`,
            r`Trên $[1; 50]$: $c'(x) = 0 \Leftrightarrow x = 20$.`,
            r`$c'(x) < 0$ khi $1 \le x < 20$ và $c'(x) > 0$ khi $20 < x \le 50$ nên $c$ nhỏ nhất tại $x = 20$.`,
            r`$c(20) = 20 + 20 + 20 = 60$ (nghìn đồng). Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Người ta xây một bể chứa nước hình hộp chữ nhật không nắp có thể tích $36$ $\text{m}^3$. Đáy bể là hình chữ nhật có chiều rộng $x$ (m) và chiều dài gấp đôi chiều rộng; chiều cao bể là $h$ (m). Giá xây đáy và thành bể đều là $500$ nghìn đồng mỗi $\text{m}^2$. Gọi $S(x)$ là tổng diện tích đáy và bốn thành bể.`,
      statements: [
        { text: r`$h = \dfrac{36}{x^2}$.`, answer: false, explain: r`Thể tích: $x \cdot 2x \cdot h = 36$ nên $h = \dfrac{18}{x^2}$.` },
        {
          text: r`$S(x) = 2x^2 + \dfrac{108}{x}$.`,
          answer: true,
          steps: [
            r`Diện tích đáy: $x \cdot 2x = 2x^2$.`,
            r`Diện tích bốn thành: $2 \cdot xh + 2 \cdot 2xh = 6xh$.`,
            r`Thay $h = \dfrac{18}{x^2}$: $6xh = \dfrac{108}{x}$.`,
            r`Vậy $S(x) = 2x^2 + \dfrac{108}{x}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$S(x)$ nhỏ nhất khi $x = 2$.`,
          answer: false,
          steps: [
            r`$S'(x) = 4x - \dfrac{108}{x^2}$ với $x > 0$.`,
            r`$S'(x) = 0 \Leftrightarrow x^3 = 27 \Leftrightarrow x = 3$.`,
            r`$S'(x) < 0$ khi $0 < x < 3$ và $S'(x) > 0$ khi $x > 3$ nên $S$ nhỏ nhất tại $x = 3$, không phải $x = 2$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Chi phí xây bể thấp nhất là $27$ triệu đồng.`,
          answer: true,
          steps: [
            r`$S(x)$ nhỏ nhất tại $x = 3$.`,
            r`$S(3) = 2 \cdot 9 + \dfrac{108}{3} = 18 + 36 = 54$ ($\text{m}^2$).`,
            r`Chi phí: $54 \cdot 500 = 27\,000$ nghìn đồng, tức $27$ triệu đồng. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một nhân viên cứu hộ đứng ở điểm $A$ trên bờ biển thẳng. Một người gặp nạn ở vị trí $C$ cách bờ $60$ m; $H$ là điểm trên bờ gần $C$ nhất và $AH = 100$ m. Nhân viên chạy trên bờ từ $A$ đến điểm $M$ thuộc đoạn $AH$ với tốc độ $5$ m/s, rồi bơi thẳng từ $M$ đến $C$ với tốc độ $3$ m/s. Thời gian ngắn nhất để đến chỗ người gặp nạn là bao nhiêu giây?`,
      figure: rescue,
      answer: "36",
      steps: [
        r`Đặt $HM = x$ (m), $0 \le x \le 100$. Khi đó $AM = 100 - x$ và $MC = \sqrt{x^2 + 3600}$.`,
        r`Thời gian: $T(x) = \dfrac{100 - x}{5} + \dfrac{\sqrt{x^2 + 3600}}{3}$ (giây).`,
        r`$T'(x) = -\dfrac{1}{5} + \dfrac{x}{3\sqrt{x^2 + 3600}}$.`,
        r`$T'(x) = 0 \Leftrightarrow 5x = 3\sqrt{x^2 + 3600} \Leftrightarrow 25x^2 = 9x^2 + 32\,400$ (với $x > 0$) $\Leftrightarrow x = 45$.`,
        r`$T(45) = \dfrac{55}{5} + \dfrac{75}{3} = 11 + 25 = 36$.`,
        r`So sánh với hai đầu mút: $T(0) = 40$; $T(100) = \dfrac{\sqrt{13\,600}}{3} \approx 38{,}9$.`,
        r`Vậy thời gian ngắn nhất là $36$ giây.`,
      ],
    },
    {
      kind: "short",
      q: r`Một hợp tác xã mỗi tháng sản xuất $x$ tấn chè khô ($0 < x \le 50$) và bán hết với giá $p(x) = 500 - 2x$ (triệu đồng mỗi tấn). Tổng chi phí sản xuất là $C(x) = \dfrac{1}{3}x^3 - 12x^2 + 200x + 200$ (triệu đồng). Lợi nhuận lớn nhất mỗi tháng của hợp tác xã là bao nhiêu tỉ đồng?`,
      answer: "8,8",
      steps: [
        r`Doanh thu: $R(x) = x \cdot p(x) = 500x - 2x^2$ (triệu đồng).`,
        r`Lợi nhuận: $P(x) = R(x) - C(x) = -\dfrac{1}{3}x^3 + 10x^2 + 300x - 200$.`,
        r`$P'(x) = -x^2 + 20x + 300 = -(x - 30)(x + 10)$.`,
        r`Trên $(0; 50]$: $P'(x) = 0 \Leftrightarrow x = 30$; $P'(x) > 0$ trên $(0; 30)$ và $P'(x) < 0$ trên $(30; 50)$ nên $P$ lớn nhất tại $x = 30$.`,
        r`$P(30) = -9000 + 9000 + 9000 - 200 = 8800$ (triệu đồng).`,
        r`Vậy lợi nhuận lớn nhất là $8{,}8$ tỉ đồng.`,
      ],
    },
  ],
};
