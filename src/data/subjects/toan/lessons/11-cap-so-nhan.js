// Toán 11, chương 2: Cấp số nhân (định nghĩa, số hạng tổng quát, tổng n số hạng đầu, bài toán thực tế).
const r = String.raw;

// Quả bóng rơi từ 8 m, mỗi lần nảy lên 3/4 độ cao vừa rơi (14 px cho 1 m, mặt đất ở y = 140).
// Các đỉnh: 8; 6; 4,5; 3,375; 2,53125 m. Số dưới mặt đất là thứ tự lần chạm đất.
const figBong =
  `<svg viewBox="0 0 320 162" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="M8 140L312 140" stroke-width="1"/>` +
  `<path d="M22 28L52 140L86 56L120 140L150 77L180 140L207 92.8L234 140L258 104.6L282 140"/>` +
  `<path d="M22 28L22 140M86 56L86 140M150 77L150 140M207 92.8L207 140M258 104.6L258 140" stroke-dasharray="4 4" stroke-width="1"/>` +
  `<circle cx="22" cy="28" r="3" fill="currentColor"/>` +
  `<g fill="currentColor" stroke="none" text-anchor="middle">` +
  `<text x="22" y="18">8</text><text x="86" y="46">6</text><text x="150" y="67">4,5</text><text x="207" y="83">3,375</text><text x="262" y="95">≈ 2,53</text>` +
  `<text x="52" y="156">1</text><text x="120" y="156">2</text><text x="180" y="156">3</text><text x="234" y="156">4</text><text x="282" y="156">5</text>` +
  `</g></svg>`;

export default {
  title: "Cấp số nhân",
  goals: [
    r`Nhận biết được cấp số nhân, tìm được số hạng đầu $u_1$ và công bội $q$.`,
    r`Dùng được công thức số hạng tổng quát và công thức tổng $n$ số hạng đầu.`,
    r`Giải được bài toán thực tế đưa về cấp số nhân (lãi kép, vi khuẩn, quả bóng nảy, trả góp).`,
  ],
  blocks: [
    { type: "heading", text: "Cấp số nhân là gì?" },
    {
      type: "text",
      text: r`Một tế bào vi khuẩn cứ sau mỗi giờ lại phân đôi. Số tế bào sau từng giờ là $1, 2, 4, 8, 16, \ldots$ Từ số thứ hai, mỗi số bằng số đứng trước nhân với đúng $2$. Dãy số như vậy gọi là cấp số nhân.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cấp số nhân là dãy số mà kể từ số hạng thứ hai, mỗi số hạng bằng số hạng đứng ngay trước nó nhân với một số không đổi $q$: $u_{n+1} = u_n \cdot q$ với mọi $n \in \mathbb{N}^*$. Số $q$ gọi là công bội.`,
    },
    {
      type: "text",
      text: r`Muốn chứng minh $(u_n)$ là cấp số nhân (các số hạng khác $0$), ta chỉ ra tỉ số $\dfrac{u_{n+1}}{u_n}$ là một số không đổi. Số đó chính là $q$. Trong cấp số nhân, bình phương của mỗi số hạng (trừ số hạng đầu và cuối) bằng tích hai số hạng kề nó: $u_k^2 = u_{k-1} \cdot u_{k+1}$.`,
    },
    {
      type: "example",
      q: r`Chứng minh dãy số $(u_n)$ với $u_n = 3 \cdot 2^n$ là cấp số nhân. Tìm số hạng đầu và công bội.`,
      steps: [
        r`$u_{n+1} = 3 \cdot 2^{n+1}$.`,
        r`Xét tỉ số: $\dfrac{u_{n+1}}{u_n} = \dfrac{3 \cdot 2^{n+1}}{3 \cdot 2^n} = 2$.`,
        r`Tỉ số này không đổi với mọi $n$, nên $(u_n)$ là cấp số nhân với công bội $q = 2$.`,
        r`Số hạng đầu: $u_1 = 3 \cdot 2^1 = 6$.`,
        r`Vậy $(u_n)$ là cấp số nhân có $u_1 = 6$, $q = 2$.`,
      ],
    },
    { type: "heading", text: "Số hạng tổng quát" },
    {
      type: "key",
      title: "Công thức số hạng tổng quát",
      text: r`Cấp số nhân $(u_n)$ có số hạng đầu $u_1$ và công bội $q$ thì $u_n = u_1 \cdot q^{n-1}$ với mọi $n \geq 2$. Lí do: từ $u_1$ đi đến $u_n$ ta phải nhân với $q$ đúng $n - 1$ lần.`,
    },
    {
      type: "example",
      q: r`Cho cấp số nhân $(u_n)$ có $u_2 = 6$ và $u_5 = 162$. Tìm $q$, $u_1$ và tính $u_7$.`,
      steps: [
        r`Viết theo $u_1$ và $q$: $u_2 = u_1 q = 6$ và $u_5 = u_1 q^4 = 162$.`,
        r`Chia hai đẳng thức: $q^3 = \dfrac{162}{6} = 27$, suy ra $q = 3$.`,
        r`Thay lại: $u_1 = \dfrac{6}{3} = 2$.`,
        r`$u_7 = u_1 q^6 = 2 \cdot 3^6 = 2 \cdot 729 = 1458$.`,
        r`Vậy $q = 3$, $u_1 = 2$ và $u_7 = 1458$.`,
      ],
    },
    { type: "heading", text: "Tổng n số hạng đầu" },
    {
      type: "text",
      text: r`Đặt $S_n = u_1 + u_1 q + \ldots + u_1 q^{n-1}$. Nhân hai vế với $q$ rồi trừ đi, các số hạng ở giữa triệt tiêu hết: $S_n - qS_n = u_1 - u_1 q^n$.`,
    },
    {
      type: "key",
      title: "Công thức tính tổng",
      text: r`Nếu $q \neq 1$ thì $S_n = \dfrac{u_1(1 - q^n)}{1 - q}$. Nếu $q = 1$ thì mọi số hạng bằng $u_1$ nên $S_n = n u_1$. Khi $q > 1$, viết $S_n = \dfrac{u_1(q^n - 1)}{q - 1}$ cho đỡ nhầm dấu.`,
    },
    {
      type: "example",
      q: r`Tính tổng $S = 3 + 6 + 12 + \ldots + 1536$ (các số hạng lập thành một cấp số nhân).`,
      steps: [
        r`Cấp số nhân có $u_1 = 3$, $q = 2$, số hạng cuối $u_n = 1536$.`,
        r`Tìm $n$: $3 \cdot 2^{n-1} = 1536 \Leftrightarrow 2^{n-1} = 512 = 2^9$, nên $n = 10$.`,
        r`$S_{10} = \dfrac{u_1(q^{10} - 1)}{q - 1} = \dfrac{3(2^{10} - 1)}{2 - 1}$.`,
        r`$S_{10} = 3 \cdot 1023 = 3069$.`,
        r`Vậy $S = 3069$.`,
      ],
    },
    { type: "heading", text: "Bài toán thực tế" },
    {
      type: "key",
      title: "Lãi kép",
      text: r`Gửi $A$ đồng với lãi suất $r$ mỗi kì, tiền lãi được nhập vào vốn. Sau mỗi kì số tiền được nhân với $1 + r$, nên số tiền cuối các kì lập thành cấp số nhân có công bội $q = 1 + r$. Sau $n$ kì, số tiền cả vốn lẫn lãi là $A(1 + r)^n$.`,
    },
    {
      type: "example",
      q: r`Bác Hoà gửi tiết kiệm $200$ triệu đồng với lãi suất $6\%$ một năm theo hình thức lãi kép. Sau $5$ năm bác nhận được cả vốn lẫn lãi bao nhiêu triệu đồng (làm tròn đến hàng phần mười)?`,
      steps: [
        r`Sau mỗi năm số tiền được nhân với $1 + 0{,}06 = 1{,}06$.`,
        r`Sau $5$ năm: $T = 200 \cdot 1{,}06^5$.`,
        r`$1{,}06^5 \approx 1{,}33823$.`,
        r`$T \approx 200 \cdot 1{,}33823 \approx 267{,}6$.`,
        r`Vậy bác Hoà nhận được khoảng $267{,}6$ triệu đồng.`,
      ],
    },
    {
      type: "example",
      q: r`Một quả bóng được thả rơi từ độ cao $8$ m. Mỗi lần chạm đất, bóng nảy lên đến độ cao bằng $\dfrac{3}{4}$ độ cao vừa rơi. Tính tổng quãng đường bóng đã đi cho đến khi chạm đất lần thứ $5$.`,
      figure: figBong,
      steps: [
        r`Lần rơi đầu tiên bóng đi $8$ m. Sau đó, giữa hai lần chạm đất liên tiếp, bóng đi lên rồi rơi xuống cùng một độ cao.`,
        r`Các độ cao nảy lên: $6$; $4{,}5$; $3{,}375$; ... lập thành cấp số nhân có $u_1 = 6$, $q = \dfrac{3}{4}$.`,
        r`Từ lần chạm đất thứ nhất đến lần thứ $5$ có $4$ lần nảy. Tổng $4$ độ cao: $S_4 = \dfrac{6\left[1 - \left(\frac{3}{4}\right)^4\right]}{1 - \frac{3}{4}} = 24 \cdot \dfrac{175}{256} = \dfrac{525}{32}$.`,
        r`Mỗi độ cao đó bóng đi hai lần (lên và xuống): $2S_4 = \dfrac{525}{16} = 32{,}8125$ m.`,
        r`Tổng quãng đường: $8 + 32{,}8125 = 40{,}8125$ m.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: viết $u_n = u_1 \cdot q^n$ (đúng phải là $q^{n-1}$). Riêng bài lãi kép, số mũ là $n$ vì số tiền ban đầu $A$ là số tiền ở thời điểm $0$, sau $n$ kì nó được nhân với $1 + r$ đúng $n$ lần. Trước khi bấm máy, hãy tự hỏi: từ số đầu đến số cần tìm đã nhân $q$ mấy lần?`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và công bội $q = -2$. Số hạng $u_6$ bằng`,
      options: [r`$-96$`, r`$96$`, r`$-192$`, r`$-48$`],
      answer: 0,
      steps: [
        r`Công thức: $u_n = u_1 \cdot q^{n-1}$.`,
        r`$u_6 = 3 \cdot (-2)^5 = 3 \cdot (-32)$.`,
        r`Vậy $u_6 = -96$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ba số $x - 3$; $x - 1$; $x + 5$ theo thứ tự lập thành một cấp số nhân. Giá trị của $x$ bằng`,
      options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`],
      answer: 2,
      steps: [
        r`Ba số liên tiếp của cấp số nhân thoả mãn: $(x - 1)^2 = (x - 3)(x + 5)$.`,
        r`Khai triển: $x^2 - 2x + 1 = x^2 + 2x - 15$.`,
        r`Suy ra $4x = 16$, tức là $x = 4$.`,
        r`Thử lại: ba số là $1$; $3$; $9$, lập thành cấp số nhân với $q = 3$. Vậy $x = 4$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho cấp số nhân $(u_n)$ thoả mãn $u_1 + u_3 = 20$ và $u_2 + u_4 = 60$. Gọi $S_n$ là tổng $n$ số hạng đầu.`,
      statements: [
        {
          text: r`Công bội của cấp số nhân là $q = 3$.`,
          answer: true,
          steps: [
            r`$u_2 + u_4 = u_1 q + u_3 q = q(u_1 + u_3)$.`,
            r`Thay số: $60 = q \cdot 20$.`,
            r`Suy ra $q = 3$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Số hạng đầu là $u_1 = 2$.`,
          answer: true,
          steps: [
            r`$u_1 + u_3 = u_1 + u_1 q^2 = u_1(1 + 9) = 10u_1$.`,
            r`$10u_1 = 20$.`,
            r`Suy ra $u_1 = 2$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$u_6 = 1458$.`,
          answer: false,
          steps: [
            r`$u_6 = u_1 \cdot q^5$ (số mũ là $6 - 1 = 5$).`,
            r`$u_6 = 2 \cdot 3^5 = 2 \cdot 243 = 486$.`,
            r`Số $1458 = 2 \cdot 3^6$ là $u_7$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$S_8 = 6561$.`,
          answer: false,
          steps: [
            r`$S_8 = \dfrac{u_1(q^8 - 1)}{q - 1} = \dfrac{2(3^8 - 1)}{3 - 1}$.`,
            r`$S_8 = 3^8 - 1 = 6561 - 1$.`,
            r`Vậy $S_8 = 6560$, không phải $6561$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một mẻ nuôi cấy ban đầu có $500$ vi khuẩn. Cứ sau mỗi $20$ phút, số vi khuẩn lại tăng gấp đôi. Hỏi sau ít nhất bao nhiêu lần tăng gấp đôi thì số vi khuẩn vượt quá $100\,000$ con?`,
      answer: "8",
      steps: [
        r`Sau $k$ lần tăng gấp đôi, số vi khuẩn là $500 \cdot 2^k$.`,
        r`Cần $500 \cdot 2^k > 100\,000 \Leftrightarrow 2^k > 200$.`,
        r`Ta có $2^7 = 128 < 200$ và $2^8 = 256 > 200$.`,
        r`Vậy cần ít nhất $8$ lần tăng gấp đôi (tức là sau $160$ phút, khi đó có $128\,000$ con).`,
      ],
    },
    {
      kind: "short",
      q: r`Chị Mai gửi tiết kiệm $150$ triệu đồng với lãi suất $5{,}5\%$ một năm theo hình thức lãi kép, lãi suất không đổi. Sau $4$ năm chị nhận được cả vốn lẫn lãi bao nhiêu triệu đồng (làm tròn kết quả đến hàng đơn vị)?`,
      answer: "186",
      steps: [
        r`Sau mỗi năm số tiền được nhân với $1 + 0{,}055 = 1{,}055$.`,
        r`Sau $4$ năm: $T = 150 \cdot 1{,}055^4$.`,
        r`$1{,}055^4 \approx 1{,}23882$.`,
        r`$T \approx 150 \cdot 1{,}23882 \approx 185{,}82$.`,
        r`Làm tròn đến hàng đơn vị: khoảng $186$ triệu đồng.`,
      ],
    },
    {
      kind: "short",
      q: r`Anh Nam vay ngân hàng $100$ triệu đồng để mua xe trả góp, lãi suất $1\%$ một tháng tính trên số tiền còn nợ. Cuối mỗi tháng, sau khi ngân hàng tính lãi, anh trả $10$ triệu đồng. Hỏi ngay sau lần trả thứ $6$, anh Nam còn nợ bao nhiêu triệu đồng (làm tròn kết quả đến hàng phần mười)?`,
      answer: "44,6",
      steps: [
        r`Mỗi tháng số nợ được nhân với $1{,}01$ rồi trừ đi $10$. Sau lần trả thứ nhất còn nợ: $100 \cdot 1{,}01 - 10$.`,
        r`Sau lần trả thứ hai: $(100 \cdot 1{,}01 - 10) \cdot 1{,}01 - 10 = 100 \cdot 1{,}01^2 - 10(1{,}01 + 1)$.`,
        r`Cứ như vậy, sau lần trả thứ $6$: $N = 100 \cdot 1{,}01^6 - 10\left(1 + 1{,}01 + 1{,}01^2 + \ldots + 1{,}01^5\right)$.`,
        r`Tổng trong ngoặc là tổng $6$ số hạng đầu của cấp số nhân có $u_1 = 1$, $q = 1{,}01$: $\dfrac{1{,}01^6 - 1}{1{,}01 - 1} \approx 6{,}1520$.`,
        r`$100 \cdot 1{,}01^6 \approx 106{,}152$.`,
        r`$N \approx 106{,}152 - 10 \cdot 6{,}1520 = 44{,}632$.`,
        r`Làm tròn đến hàng phần mười: anh Nam còn nợ khoảng $44{,}6$ triệu đồng.`,
      ],
    },
  ],
};
