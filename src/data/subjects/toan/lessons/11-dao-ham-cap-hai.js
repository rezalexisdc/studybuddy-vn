// Toán 11, chương 9: Đạo hàm cấp hai.
const r = String.raw;

export default {
  title: "Đạo hàm cấp hai",
  goals: [
    r`Tính được đạo hàm cấp hai của các hàm số thường gặp.`,
    r`Hiểu gia tốc tức thời là đạo hàm cấp hai của quãng đường theo thời gian.`,
    r`Giải được bài toán chuyển động có vận tốc và gia tốc.`,
  ],
  blocks: [
    { type: "heading", text: "Đạo hàm của đạo hàm" },
    {
      type: "text",
      text: r`Đạo hàm $y' = f'(x)$ của một hàm số cũng là một hàm số. Vậy ta có thể lấy đạo hàm thêm một lần nữa. Kết quả cho biết chính tốc độ thay đổi đang thay đổi nhanh hay chậm.`,
    },
    {
      type: "key",
      title: "Định nghĩa đạo hàm cấp hai",
      text: r`Cho hàm số $y = f(x)$ có đạo hàm $y' = f'(x)$ tại mọi $x \in (a; b)$. Nếu hàm số $y' = f'(x)$ lại có đạo hàm tại $x$ thì đạo hàm đó gọi là đạo hàm cấp hai của $f$ tại $x$, kí hiệu $y''$ hoặc $f''(x)$: $f''(x) = \left(f'(x)\right)'$.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: tính $y'$ và rút gọn.`,
        r`Bước 2: lấy đạo hàm của $y'$ để được $y''$.`,
        r`Bước 3: nếu đề hỏi giá trị tại $x_0$ thì thay $x_0$ vào $y''$ (thay sau cùng, không thay trước khi lấy đạo hàm).`,
      ],
    },
    {
      type: "example",
      q: r`Tính đạo hàm cấp hai của các hàm số: a) $y = x^4 - 2x^3 + 5x$; b) $y = \sin 2x$.`,
      steps: [
        r`a) $y' = 4x^3 - 6x^2 + 5$.`,
        r`$y'' = (4x^3 - 6x^2 + 5)' = 12x^2 - 12x$.`,
        r`b) $y' = 2\cos 2x$ (hàm hợp, nhân thêm $(2x)' = 2$).`,
        r`$y'' = (2\cos 2x)' = 2 \cdot (-2\sin 2x) = -4\sin 2x$.`,
        r`Vậy a) $y'' = 12x^2 - 12x$; b) $y'' = -4\sin 2x$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hàm số $f(x) = x e^{2x}$. Tính $f''(0)$.`,
      steps: [
        r`Dùng quy tắc tích với $(e^{2x})' = 2e^{2x}$: $f'(x) = e^{2x} + 2x e^{2x} = (1 + 2x)e^{2x}$.`,
        r`Lấy đạo hàm lần nữa: $f''(x) = 2e^{2x} + (1 + 2x) \cdot 2e^{2x}$.`,
        r`Rút gọn: $f''(x) = (4 + 4x)e^{2x} = 4(x + 1)e^{2x}$.`,
        r`Thay $x = 0$: $f''(0) = 4 \cdot 1 \cdot e^0 = 4$.`,
      ],
    },
    { type: "heading", text: "Ý nghĩa cơ học: gia tốc" },
    {
      type: "key",
      title: "Gia tốc tức thời",
      text: r`Một vật chuyển động thẳng có phương trình $s = s(t)$. Vận tốc tức thời là $v(t) = s'(t)$. Gia tốc tức thời là tốc độ thay đổi của vận tốc: $a(t) = v'(t) = s''(t)$. Với $s$ tính bằng mét, $t$ tính bằng giây thì $v$ có đơn vị m/s và $a$ có đơn vị $\text{m/s}^2$.`,
    },
    {
      type: "table",
      table: {
        head: ["Đại lượng", "Công thức", "Đề hay hỏi"],
        rows: [
          ["Vận tốc", r`$v(t) = s'(t)$`, r`Vật dừng lại: $v(t) = 0$`],
          ["Gia tốc", r`$a(t) = s''(t)$`, r`Gia tốc triệt tiêu: $a(t) = 0$`],
        ],
      },
    },
    {
      type: "example",
      q: r`Một chất điểm chuyển động thẳng theo phương trình $s(t) = t^3 - 6t^2 + 9t + 2$, với $t$ tính bằng giây và $s$ tính bằng mét. a) Tính gia tốc tại thời điểm $t = 4$ giây. b) Tính vận tốc tại thời điểm gia tốc triệt tiêu.`,
      steps: [
        r`Vận tốc: $v(t) = s'(t) = 3t^2 - 12t + 9$.`,
        r`Gia tốc: $a(t) = v'(t) = 6t - 12$.`,
        r`a) $a(4) = 6 \cdot 4 - 12 = 12$ ($\text{m/s}^2$).`,
        r`b) $a(t) = 0 \Leftrightarrow 6t - 12 = 0 \Leftrightarrow t = 2$.`,
        r`$v(2) = 3 \cdot 4 - 12 \cdot 2 + 9 = -3$ (m/s).`,
        r`Vậy gia tốc tại $t = 4$ là $12$ $\text{m/s}^2$; khi gia tốc triệt tiêu, vận tốc bằng $-3$ m/s (vật đang đi ngược chiều dương).`,
      ],
    },
    {
      type: "example",
      q: r`Một vật dao động điều hoà có li độ $x(t) = 4\cos 2t$, với $t$ tính bằng giây và $x$ tính bằng centimét. Tính gia tốc của vật tại thời điểm $t = \dfrac{\pi}{6}$ giây.`,
      steps: [
        r`Vận tốc: $v(t) = x'(t) = 4 \cdot (-2\sin 2t) = -8\sin 2t$.`,
        r`Gia tốc: $a(t) = v'(t) = -8 \cdot 2\cos 2t = -16\cos 2t$.`,
        r`Tại $t = \dfrac{\pi}{6}$: $\cos\left(2 \cdot \dfrac{\pi}{6}\right) = \cos\dfrac{\pi}{3} = \dfrac{1}{2}$.`,
        r`$a\left(\dfrac{\pi}{6}\right) = -16 \cdot \dfrac{1}{2} = -8$.`,
        r`Vậy gia tốc của vật là $-8$ $\text{cm/s}^2$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: (1) lấy $a = \dfrac{v}{t}$, công thức này chỉ dùng được cho một số chuyển động đặc biệt, còn gia tốc tức thời luôn là $a(t) = v'(t)$; (2) nhầm "vật dừng lại" ($v = 0$) với "gia tốc triệt tiêu" ($a = 0$), đây là hai thời điểm khác nhau; (3) thay số vào $s'(t)$ rồi mới lấy đạo hàm tiếp, khi đó kết quả luôn bằng $0$ và sai.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đạo hàm cấp hai của hàm số $y = x^3 - 5x^2 + 4$ là`,
      options: [r`$y'' = 6x$`, r`$y'' = 6x - 10$`, r`$y'' = 3x^2 - 10x$`, r`$y'' = 6x - 5$`],
      answer: 1,
      steps: [r`$y' = 3x^2 - 10x$.`, r`$y'' = (3x^2 - 10x)' = 6x - 10$.`, r`Vậy $y'' = 6x - 10$.`],
    },
    {
      kind: "choice",
      q: r`Cho hàm số $f(x) = \sin 3x$. Giá trị của $f''\left(\dfrac{\pi}{6}\right)$ bằng`,
      options: [r`$-9$`, r`$9$`, r`$0$`, r`$-3$`],
      answer: 0,
      steps: [
        r`$f'(x) = 3\cos 3x$.`,
        r`$f''(x) = 3 \cdot (-3\sin 3x) = -9\sin 3x$.`,
        r`Tại $x = \dfrac{\pi}{6}$: $\sin\left(3 \cdot \dfrac{\pi}{6}\right) = \sin\dfrac{\pi}{2} = 1$.`,
        r`$f''\left(\dfrac{\pi}{6}\right) = -9$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một chất điểm chuyển động thẳng trong $6$ giây theo phương trình $s(t) = -t^3 + 9t^2 + 3t$, với $t$ tính bằng giây $(0 \le t \le 6)$ và $s$ tính bằng mét.`,
      statements: [
        { text: r`Vận tốc của chất điểm là $v(t) = -3t^2 + 18t + 3$ (m/s).`, answer: true, explain: r`$v(t) = s'(t) = -3t^2 + 18t + 3$.` },
        {
          text: r`Gia tốc của chất điểm tại $t = 2$ giây bằng $6$ $\text{m/s}^2$.`,
          answer: true,
          steps: [
            r`$v(t) = -3t^2 + 18t + 3$.`,
            r`$a(t) = v'(t) = -6t + 18$.`,
            r`$a(2) = -12 + 18 = 6$ ($\text{m/s}^2$). Khẳng định đúng.`,
          ],
        },
        {
          text: r`Gia tốc của chất điểm triệt tiêu tại $t = 2$ giây.`,
          answer: false,
          steps: [
            r`$a(t) = -6t + 18$.`,
            r`$a(t) = 0 \Leftrightarrow t = 3$.`,
            r`Gia tốc triệt tiêu tại $t = 3$ giây, không phải $t = 2$ giây. Khẳng định sai.`,
          ],
        },
        {
          text: r`Trong $6$ giây đó, vận tốc lớn nhất của chất điểm là $30$ m/s.`,
          answer: true,
          steps: [
            r`$v(t) = -3t^2 + 18t + 3$ là hàm bậc hai có hệ số $a = -3 < 0$.`,
            r`Nó đạt giá trị lớn nhất tại $t = -\dfrac{18}{2 \cdot (-3)} = 3$, thuộc đoạn $[0; 6]$.`,
            r`$v(3) = -27 + 54 + 3 = 30$.`,
            r`Vận tốc lớn nhất là $30$ m/s. Khẳng định đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hàm số $f(x) = (2x - 1)^5$. Tính $f''(1)$.`,
      answer: "80",
      steps: [
        r`$f'(x) = 5(2x - 1)^4 \cdot 2 = 10(2x - 1)^4$.`,
        r`$f''(x) = 10 \cdot 4(2x - 1)^3 \cdot 2 = 80(2x - 1)^3$.`,
        r`$f''(1) = 80 \cdot 1^3 = 80$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một chất điểm chuyển động thẳng theo phương trình $s(t) = t^3 - 3t^2 + 8t + 1$, với $t$ tính bằng giây và $s$ tính bằng mét. Tại thời điểm gia tốc của chất điểm bằng $12$ $\text{m/s}^2$, vận tốc của nó bằng bao nhiêu mét trên giây?`,
      answer: "17",
      steps: [
        r`$v(t) = s'(t) = 3t^2 - 6t + 8$.`,
        r`$a(t) = v'(t) = 6t - 6$.`,
        r`$a(t) = 12 \Leftrightarrow 6t - 6 = 12 \Leftrightarrow t = 3$.`,
        r`$v(3) = 27 - 18 + 8 = 17$.`,
        r`Vậy vận tốc khi đó là $17$ m/s.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một vật có khối lượng $m = 2$ kg chuyển động thẳng theo phương trình $s(t) = \dfrac{1}{3}t^3 + t^2$, với $t$ tính bằng giây và $s$ tính bằng mét. Biết hợp lực tác dụng lên vật là $F = ma$, với $a$ là gia tốc. Độ lớn hợp lực tại thời điểm $t = 3$ giây bằng`,
      options: [r`$8$ N`, r`$30$ N`, r`$12$ N`, r`$16$ N`],
      answer: 3,
      steps: [
        r`$v(t) = s'(t) = t^2 + 2t$.`,
        r`$a(t) = v'(t) = 2t + 2$.`,
        r`$a(3) = 2 \cdot 3 + 2 = 8$ ($\text{m/s}^2$).`,
        r`$F = ma = 2 \cdot 8 = 16$ (N).`,
      ],
    },
  ],
};
