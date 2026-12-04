// Toán 11, chương 9: Định nghĩa và ý nghĩa của đạo hàm.
import { plot } from "../figures.js";

const r = String.raw;

export default {
  title: "Định nghĩa và ý nghĩa của đạo hàm",
  goals: [
    r`Tính được đạo hàm của hàm số tại một điểm bằng định nghĩa (giới hạn).`,
    r`Viết được phương trình tiếp tuyến của đồ thị tại một điểm.`,
    r`Hiểu đạo hàm là tốc độ thay đổi tức thời, ví dụ vận tốc tức thời của chuyển động.`,
  ],
  blocks: [
    { type: "heading", text: "Từ vận tốc trung bình đến vận tốc tức thời" },
    {
      type: "text",
      text: r`Một vật chuyển động thẳng, quãng đường đi được sau $t$ giây là $s(t)$. Trong khoảng thời gian từ $t_0$ đến $t$, vận tốc trung bình của vật là $\dfrac{s(t) - s(t_0)}{t - t_0}$. Cho $t$ tiến dần về $t_0$, tỉ số này tiến về vận tốc của vật đúng tại thời điểm $t_0$. Giới hạn kiểu này gặp ở rất nhiều bài toán, nên người ta đặt cho nó một cái tên: đạo hàm.`,
    },
    {
      type: "key",
      title: "Định nghĩa đạo hàm tại một điểm",
      text: r`Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ và $x_0 \in (a; b)$. Nếu tồn tại giới hạn hữu hạn $\displaystyle\lim_{x \to x_0} \dfrac{f(x) - f(x_0)}{x - x_0}$ thì giới hạn đó gọi là đạo hàm của $f$ tại $x_0$, kí hiệu $f'(x_0)$ hoặc $y'(x_0)$: $f'(x_0) = \displaystyle\lim_{x \to x_0} \dfrac{f(x) - f(x_0)}{x - x_0}$.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: tính $f(x) - f(x_0)$.`,
        r`Bước 2: lập tỉ số $\dfrac{f(x) - f(x_0)}{x - x_0}$ và rút gọn (thường rút gọn được nhân tử $x - x_0$).`,
        r`Bước 3: tính giới hạn của tỉ số khi $x \to x_0$.`,
      ],
    },
    {
      type: "example",
      q: r`Dùng định nghĩa, tính đạo hàm của hàm số $f(x) = x^2 + 3x$ tại $x_0 = 1$.`,
      steps: [
        r`$f(1) = 1 + 3 = 4$, nên $f(x) - f(1) = x^2 + 3x - 4$.`,
        r`Phân tích: $x^2 + 3x - 4 = (x - 1)(x + 4)$.`,
        r`Tỉ số: $\dfrac{f(x) - f(1)}{x - 1} = \dfrac{(x - 1)(x + 4)}{x - 1} = x + 4$ (với $x \ne 1$).`,
        r`Giới hạn: $\displaystyle\lim_{x \to 1} (x + 4) = 5$.`,
        r`Vậy $f'(1) = 5$.`,
      ],
    },
    {
      type: "text",
      text: r`Nếu hàm số có đạo hàm tại mọi điểm $x$ thuộc khoảng $(a; b)$ thì ta nói nó có đạo hàm trên khoảng đó. Khi ấy $y' = f'(x)$ cũng là một hàm số của $x$. Ví dụ, làm như trên với $x_0$ bất kì, ta được $(x^2)' = 2x$. Lưu ý: hàm số có đạo hàm tại $x_0$ thì liên tục tại $x_0$, nhưng điều ngược lại chưa chắc đúng (hàm số $y = |x|$ liên tục tại $0$ mà không có đạo hàm tại $0$).`,
    },
    { type: "heading", text: "Ý nghĩa hình học: tiếp tuyến" },
    {
      type: "key",
      title: "Hệ số góc và phương trình tiếp tuyến",
      text: r`Đạo hàm $f'(x_0)$ là hệ số góc của tiếp tuyến với đồ thị hàm số $y = f(x)$ tại điểm $M(x_0; f(x_0))$. Phương trình tiếp tuyến tại $M$ là $y = f'(x_0)(x - x_0) + f(x_0)$.`,
    },
    {
      type: "figure",
      svg: plot({
        x: [-2, 2.8],
        y: [-1.5, 4.5],
        unit: 46,
        curves: [
          { f: (x) => x * x, from: -2, to: 2.12 },
          { f: (x) => 2 * x - 1, from: -0.2, to: 2.7 },
        ],
        segments: [
          [1, 0, 1, 1],
          [0, 1, 1, 1],
        ],
        points: [{ x: 1, y: 1, label: "M", dx: 9, dy: 6 }],
        xticks: [1],
        yticks: [1],
        labels: [
          { x: -1.95, y: 0.45, text: "y = x²" },
          { x: 2.3, y: 3.2, text: "d" },
        ],
      }),
      caption: r`Đồ thị $y = x^2$ và tiếp tuyến $d$ tại $M(1; 1)$. Vì $f'(1) = 2$ nên $d$ có hệ số góc $2$: $y = 2x - 1$.`,
    },
    {
      type: "example",
      q: r`Viết phương trình tiếp tuyến của đồ thị hàm số $y = 2x^2 - 1$ tại điểm có hoành độ $x_0 = -1$.`,
      steps: [
        r`Tung độ tiếp điểm: $f(-1) = 2 \cdot 1 - 1 = 1$. Tiếp điểm là $M(-1; 1)$.`,
        r`$f(x) - f(-1) = 2x^2 - 2 = 2(x - 1)(x + 1)$.`,
        r`$f'(-1) = \displaystyle\lim_{x \to -1} \dfrac{2(x - 1)(x + 1)}{x + 1} = \lim_{x \to -1} 2(x - 1) = -4$.`,
        r`Phương trình tiếp tuyến: $y = -4(x + 1) + 1$.`,
        r`Vậy tiếp tuyến là $y = -4x - 3$.`,
      ],
    },
    { type: "heading", text: "Ý nghĩa vật lí: tốc độ thay đổi tức thời" },
    {
      type: "key",
      title: "Vận tốc tức thời",
      text: r`Nếu một vật chuyển động thẳng có phương trình $s = s(t)$ thì vận tốc tức thời của vật tại thời điểm $t_0$ là $v(t_0) = s'(t_0)$. Tổng quát, $f'(x_0)$ là tốc độ thay đổi tức thời của đại lượng $y = f(x)$ tại $x_0$. Ví dụ: cường độ dòng điện tức thời là $I(t_0) = Q'(t_0)$, với $Q(t)$ là điện lượng chuyển qua dây dẫn.`,
    },
    {
      type: "example",
      q: r`Một viên bi rơi tự do, quãng đường rơi sau $t$ giây là $s(t) = 5t^2$ (mét). Tính vận tốc tức thời của viên bi tại thời điểm $t_0 = 2$ giây.`,
      steps: [
        r`Vận tốc tức thời tại $t_0 = 2$ là $v(2) = s'(2)$.`,
        r`$s(t) - s(2) = 5t^2 - 20 = 5(t - 2)(t + 2)$.`,
        r`$\dfrac{s(t) - s(2)}{t - 2} = 5(t + 2)$ (với $t \ne 2$).`,
        r`$s'(2) = \displaystyle\lim_{t \to 2} 5(t + 2) = 20$.`,
        r`Vậy vận tốc tức thời tại $t_0 = 2$ giây là $20$ m/s.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: viết phương trình tiếp tuyến mà quên cộng $f(x_0)$, hoặc nhầm hệ số góc $f'(x_0)$ với tung độ $f(x_0)$. Hãy luôn tính đủ ba số: $x_0$, $f(x_0)$ và $f'(x_0)$ rồi mới thay vào công thức.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hàm số $f(x) = x^2 - 4x$. Đạo hàm của hàm số tại $x_0 = 3$ bằng`,
      options: [r`$-3$`, r`$2$`, r`$6$`, r`$-1$`],
      answer: 1,
      steps: [
        r`$f(3) = 9 - 12 = -3$, nên $f(x) - f(3) = x^2 - 4x + 3 = (x - 3)(x - 1)$.`,
        r`$\dfrac{f(x) - f(3)}{x - 3} = x - 1$ (với $x \ne 3$).`,
        r`$f'(3) = \displaystyle\lim_{x \to 3} (x - 1) = 2$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hệ số góc của tiếp tuyến với đồ thị hàm số $y = \dfrac{1}{x}$ tại điểm có hoành độ $x_0 = 2$ bằng`,
      options: [r`$\dfrac{1}{4}$`, r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{1}{4}$`],
      answer: 3,
      steps: [
        r`Hệ số góc cần tìm là $f'(2)$ với $f(x) = \dfrac{1}{x}$.`,
        r`$f(x) - f(2) = \dfrac{1}{x} - \dfrac{1}{2} = \dfrac{2 - x}{2x}$.`,
        r`$\dfrac{f(x) - f(2)}{x - 2} = \dfrac{2 - x}{2x(x - 2)} = -\dfrac{1}{2x}$ (với $x \ne 2$).`,
        r`$f'(2) = \displaystyle\lim_{x \to 2} \left(-\dfrac{1}{2x}\right) = -\dfrac{1}{4}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = x^2 + 2x - 3$ có đồ thị $(C)$.`,
      statements: [
        { text: r`$f(1) = 0$.`, answer: true, explain: r`$f(1) = 1 + 2 - 3 = 0$.` },
        {
          text: r`$f'(1) = 4$.`,
          answer: true,
          steps: [
            r`$f(x) - f(1) = x^2 + 2x - 3 = (x - 1)(x + 3)$.`,
            r`$\dfrac{f(x) - f(1)}{x - 1} = x + 3$ (với $x \ne 1$).`,
            r`$f'(1) = \displaystyle\lim_{x \to 1} (x + 3) = 4$. Khẳng định đúng.`,
          ],
        },
        {
          text: r`Tiếp tuyến của $(C)$ tại điểm có hoành độ $1$ có phương trình $y = 4x + 4$.`,
          answer: false,
          steps: [
            r`Tiếp điểm: $M(1; 0)$, hệ số góc $f'(1) = 4$.`,
            r`Phương trình tiếp tuyến: $y = 4(x - 1) + 0$.`,
            r`Tức là $y = 4x - 4$, không phải $y = 4x + 4$. Khẳng định sai.`,
          ],
        },
        {
          text: r`Tiếp tuyến của $(C)$ tại điểm có hoành độ $-2$ có hệ số góc bằng $2$.`,
          answer: false,
          steps: [
            r`$f(-2) = 4 - 4 - 3 = -3$, nên $f(x) - f(-2) = x^2 + 2x = x(x + 2)$.`,
            r`$\dfrac{f(x) - f(-2)}{x + 2} = x$ (với $x \ne -2$).`,
            r`$f'(-2) = \displaystyle\lim_{x \to -2} x = -2$.`,
            r`Hệ số góc bằng $-2$, không phải $2$. Khẳng định sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một chất điểm chuyển động thẳng với quãng đường đi được sau $t$ giây là $s(t) = t^2 + 3t$ (mét). Vận tốc tức thời của chất điểm tại thời điểm $t = 4$ giây bằng bao nhiêu mét trên giây?`,
      answer: "11",
      steps: [
        r`Vận tốc tức thời tại $t = 4$ là $s'(4)$.`,
        r`$s(4) = 16 + 12 = 28$, nên $s(t) - s(4) = t^2 + 3t - 28 = (t - 4)(t + 7)$.`,
        r`$\dfrac{s(t) - s(4)}{t - 4} = t + 7$ (với $t \ne 4$).`,
        r`$s'(4) = \displaystyle\lim_{t \to 4} (t + 7) = 11$.`,
        r`Vậy vận tốc tức thời là $11$ m/s.`,
      ],
    },
    {
      kind: "short",
      q: r`Tiếp tuyến của đồ thị hàm số $y = x^2 - 3x + 5$ tại điểm có hoành độ $x_0 = 3$ cắt trục tung tại điểm có tung độ bằng bao nhiêu?`,
      answer: "-4",
      steps: [
        r`Tung độ tiếp điểm: $f(3) = 9 - 9 + 5 = 5$.`,
        r`$f(x) - f(3) = x^2 - 3x = x(x - 3)$, nên $\dfrac{f(x) - f(3)}{x - 3} = x$ (với $x \ne 3$).`,
        r`$f'(3) = \displaystyle\lim_{x \to 3} x = 3$.`,
        r`Tiếp tuyến: $y = 3(x - 3) + 5 = 3x - 4$.`,
        r`Cho $x = 0$ được $y = -4$. Tiếp tuyến cắt trục tung tại điểm có tung độ $-4$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Người ta bơm nước vào một bể. Sau $t$ phút, lượng nước trong bể là $V(t) = 2t^2 + 5t$ (lít). Tốc độ nước chảy vào bể tại thời điểm $t = 3$ phút (tức $V'(3)$) bằng`,
      options: [r`$33$ lít/phút`, r`$11$ lít/phút`, r`$17$ lít/phút`, r`$12$ lít/phút`],
      answer: 2,
      steps: [
        r`$V(3) = 18 + 15 = 33$, nên $V(t) - V(3) = 2t^2 + 5t - 33 = (t - 3)(2t + 11)$.`,
        r`$\dfrac{V(t) - V(3)}{t - 3} = 2t + 11$ (với $t \ne 3$).`,
        r`$V'(3) = \displaystyle\lim_{t \to 3} (2t + 11) = 17$.`,
        r`Vậy tốc độ nước chảy vào tại $t = 3$ phút là $17$ lít/phút. (Số $33$ là lượng nước, số $11$ là tốc độ trung bình trong $3$ phút đầu.)`,
      ],
    },
  ],
};
