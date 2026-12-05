// Toán 11, chương 1: Phương trình lượng giác cơ bản.
import { plot } from "../figures.js";

const r = String.raw;
const half = (x) => Math.sqrt(Math.max(0, 1 - x * x));
const S3 = Math.sqrt(3) / 2;

// Đường tròn lượng giác cắt đường thẳng y = √3/2 tại hai điểm ứng với π/3 và 2π/3.
const figSin = plot({
  x: [-1.5, 1.6],
  y: [-1.25, 1.35],
  unit: 85,
  curves: [{ f: half, from: -1, to: 1 }, { f: (x) => -half(x), from: -1, to: 1 }],
  hlines: [S3],
  segments: [[0, 0, 0.5, S3], [0, 0, -0.5, S3]],
  points: [
    { x: 0.5, y: S3, label: "π/3", dx: 8, dy: -8 },
    { x: -0.5, y: S3, label: "2π/3", dx: -8, dy: -8 },
  ],
  labels: [{ x: 1.05, y: S3 + 0.07, text: "√3/2" }, { x: 1.06, y: 0.07, text: "1" }],
  axisLabels: ["cos", "sin"],
});

// Đường tròn lượng giác cắt đường thẳng x = −1/2 tại hai điểm ứng với ±2π/3.
const figCos = plot({
  x: [-1.5, 1.4],
  y: [-1.3, 1.3],
  unit: 85,
  curves: [{ f: half, from: -1, to: 1 }, { f: (x) => -half(x), from: -1, to: 1 }],
  vlines: [-0.5],
  segments: [[0, 0, -0.5, S3], [0, 0, -0.5, -S3]],
  points: [
    { x: -0.5, y: S3, label: "2π/3", dx: -8, dy: -8 },
    { x: -0.5, y: -S3, label: "−2π/3", dx: -8, dy: 16 },
  ],
  labels: [{ x: -0.45, y: -1.2, text: "−1/2" }, { x: 1.06, y: 0.07, text: "1" }],
  axisLabels: ["cos", "sin"],
});

export default {
  title: "Phương trình lượng giác cơ bản",
  goals: [
    r`Giải được các phương trình $\sin x = m$, $\cos x = m$, $\tan x = m$, $\cot x = m$.`,
    r`Giải được phương trình dạng $\sin u = \sin v$, $\cos u = \cos v$ và đếm nghiệm trên một khoảng.`,
    r`Dùng phương trình lượng giác để trả lời bài toán thực tế có tính tuần hoàn.`,
  ],
  blocks: [
    { type: "heading", text: "Phương trình sin x = m" },
    {
      type: "text",
      text: r`Trên đường tròn lượng giác, $\sin x$ là tung độ của điểm biểu diễn góc $x$. Giải $\sin x = m$ là tìm các điểm trên đường tròn có tung độ bằng $m$. Đường thẳng $y = m$ cắt đường tròn khi $-1 \le m \le 1$, và thường cắt tại hai điểm đối xứng nhau qua trục tung.`,
    },
    {
      type: "key",
      title: "Công thức nghiệm của sin x = m",
      text: r`Nếu $|m| > 1$: phương trình vô nghiệm. Nếu $|m| \le 1$: chọn một góc $\alpha$ có $\sin \alpha = m$, khi đó $\sin x = m \Leftrightarrow x = \alpha + k2\pi$ hoặc $x = \pi - \alpha + k2\pi$ ($k \in \mathbb{Z}$). Ba trường hợp đặc biệt: $\sin x = 1 \Leftrightarrow x = \dfrac{\pi}{2} + k2\pi$; $\sin x = -1 \Leftrightarrow x = -\dfrac{\pi}{2} + k2\pi$; $\sin x = 0 \Leftrightarrow x = k\pi$.`,
    },
    {
      type: "example",
      q: r`Giải phương trình $\sin x = \dfrac{\sqrt{3}}{2}$.`,
      figure: figSin,
      steps: [
        r`$\dfrac{\sqrt{3}}{2} = \sin\dfrac{\pi}{3}$, nên phương trình là $\sin x = \sin\dfrac{\pi}{3}$.`,
        r`Theo công thức: $x = \dfrac{\pi}{3} + k2\pi$ hoặc $x = \pi - \dfrac{\pi}{3} + k2\pi = \dfrac{2\pi}{3} + k2\pi$.`,
        r`Trên hình, đó là hai giao điểm của đường tròn với đường thẳng $y = \dfrac{\sqrt{3}}{2}$.`,
        r`Vậy $x = \dfrac{\pi}{3} + k2\pi$ hoặc $x = \dfrac{2\pi}{3} + k2\pi$ ($k \in \mathbb{Z}$).`,
      ],
    },
    { type: "heading", text: "Phương trình cos x = m" },
    {
      type: "key",
      title: "Công thức nghiệm của cos x = m",
      text: r`Nếu $|m| > 1$: vô nghiệm. Nếu $|m| \le 1$: chọn $\alpha$ có $\cos \alpha = m$, khi đó $\cos x = m \Leftrightarrow x = \alpha + k2\pi$ hoặc $x = -\alpha + k2\pi$, viết gọn $x = \pm\alpha + k2\pi$. Đặc biệt: $\cos x = 1 \Leftrightarrow x = k2\pi$; $\cos x = -1 \Leftrightarrow x = \pi + k2\pi$; $\cos x = 0 \Leftrightarrow x = \dfrac{\pi}{2} + k\pi$.`,
    },
    {
      type: "key",
      title: "Dạng tổng quát",
      text: r`Với $u$, $v$ là các biểu thức của $x$: $\sin u = \sin v \Leftrightarrow u = v + k2\pi$ hoặc $u = \pi - v + k2\pi$. $\cos u = \cos v \Leftrightarrow u = v + k2\pi$ hoặc $u = -v + k2\pi$. Nếu đề cho góc bằng độ thì viết nghiệm bằng độ: thay $\pi$ bởi $180^\circ$, $k2\pi$ bởi $k360^\circ$.`,
    },
    {
      type: "example",
      q: r`Giải phương trình $\cos\left(2x - \dfrac{\pi}{4}\right) = -\dfrac{1}{2}$.`,
      figure: figCos,
      steps: [
        r`$-\dfrac{1}{2} = \cos\dfrac{2\pi}{3}$, nên $2x - \dfrac{\pi}{4} = \pm\dfrac{2\pi}{3} + k2\pi$.`,
        r`Trường hợp dấu cộng: $2x = \dfrac{\pi}{4} + \dfrac{2\pi}{3} + k2\pi = \dfrac{11\pi}{12} + k2\pi$, nên $x = \dfrac{11\pi}{24} + k\pi$.`,
        r`Trường hợp dấu trừ: $2x = \dfrac{\pi}{4} - \dfrac{2\pi}{3} + k2\pi = -\dfrac{5\pi}{12} + k2\pi$, nên $x = -\dfrac{5\pi}{24} + k\pi$.`,
        r`Chú ý: chia cho $2$ thì $k2\pi$ thành $k\pi$.`,
        r`Vậy $x = \dfrac{11\pi}{24} + k\pi$ hoặc $x = -\dfrac{5\pi}{24} + k\pi$ ($k \in \mathbb{Z}$).`,
      ],
    },
    { type: "heading", text: "Phương trình tan x = m và cot x = m" },
    {
      type: "key",
      title: "Công thức nghiệm của tan x = m, cot x = m",
      text: r`Hai phương trình này có nghiệm với mọi số thực $m$. Chọn $\alpha$ có $\tan\alpha = m$: $\tan x = m \Leftrightarrow x = \alpha + k\pi$. Chọn $\beta$ có $\cot\beta = m$: $\cot x = m \Leftrightarrow x = \beta + k\pi$. Chỉ có một họ nghiệm, và bước lặp là $k\pi$ (chu kì của $\tan$, $\cot$).`,
    },
    {
      type: "text",
      text: r`Khi $m$ không phải giá trị đặc biệt, dùng máy tính: phím $\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$ cho một góc $\alpha$ phù hợp. Ví dụ $\tan x = 2 \Leftrightarrow x = \alpha + k\pi$ với $\alpha \approx 1{,}107$ rad.`,
    },
    {
      type: "example",
      q: r`Một vòng đu quay quay đều. Độ cao (mét) của một cabin so với mặt đất sau $t$ phút là $h(t) = 20 - 18\cos\dfrac{\pi t}{15}$. Trong $30$ phút đầu ($0 \le t \le 30$), cabin ở độ cao $29$ m vào những thời điểm nào?`,
      steps: [
        r`$h(t) = 29 \Leftrightarrow 18\cos\dfrac{\pi t}{15} = -9 \Leftrightarrow \cos\dfrac{\pi t}{15} = -\dfrac{1}{2}$.`,
        r`$-\dfrac{1}{2} = \cos\dfrac{2\pi}{3}$, nên $\dfrac{\pi t}{15} = \pm\dfrac{2\pi}{3} + k2\pi$.`,
        r`Nhân hai vế với $\dfrac{15}{\pi}$: $t = \pm 10 + 30k$.`,
        r`Với $0 \le t \le 30$: $t = 10$ (dấu cộng, $k = 0$) và $t = 20$ (dấu trừ, $k = 1$).`,
        r`Vậy cabin ở độ cao $29$ m tại phút thứ $10$ và phút thứ $20$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: giải $\cos x = m$ bằng công thức của $\sin$ (viết $x = \pi - \alpha + k2\pi$), quên họ nghiệm thứ hai của $\sin x = m$, hoặc giữ nguyên $k2\pi$ sau khi chia hai vế cho hệ số của $x$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nghiệm của phương trình $2\sin x + 1 = 0$ là`,
      options: [
        r`$x = \dfrac{\pi}{6} + k2\pi$ hoặc $x = \dfrac{5\pi}{6} + k2\pi$`,
        r`$x = -\dfrac{\pi}{6} + k2\pi$ hoặc $x = \dfrac{7\pi}{6} + k2\pi$`,
        r`$x = -\dfrac{\pi}{6} + k\pi$`,
        r`$x = \pm\dfrac{2\pi}{3} + k2\pi$`,
      ],
      answer: 1,
      steps: [
        r`$2\sin x + 1 = 0 \Leftrightarrow \sin x = -\dfrac{1}{2} = \sin\left(-\dfrac{\pi}{6}\right)$.`,
        r`$x = -\dfrac{\pi}{6} + k2\pi$ hoặc $x = \pi - \left(-\dfrac{\pi}{6}\right) + k2\pi = \dfrac{7\pi}{6} + k2\pi$.`,
        r`Vậy nghiệm là $x = -\dfrac{\pi}{6} + k2\pi$ hoặc $x = \dfrac{7\pi}{6} + k2\pi$ ($k \in \mathbb{Z}$).`,
      ],
    },
    {
      kind: "choice",
      q: r`Phương trình $\cos x = 2m - 1$ có nghiệm khi và chỉ khi`,
      options: [r`$0 \le m \le 1$`, r`$-1 \le m \le 1$`, r`$m \le 1$`, r`$0 < m < 1$`],
      answer: 0,
      steps: [
        r`$\cos x = a$ có nghiệm khi và chỉ khi $-1 \le a \le 1$.`,
        r`Cần $-1 \le 2m - 1 \le 1 \Leftrightarrow 0 \le 2m \le 2$.`,
        r`Vậy $0 \le m \le 1$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Số nghiệm của phương trình $\tan x = \sqrt{3}$ thuộc khoảng $(0; 3\pi)$ là`,
      options: [r`$4$`, r`$2$`, r`$6$`, r`$3$`],
      answer: 3,
      steps: [
        r`$\tan x = \sqrt{3} = \tan\dfrac{\pi}{3} \Leftrightarrow x = \dfrac{\pi}{3} + k\pi$.`,
        r`$0 < \dfrac{\pi}{3} + k\pi < 3\pi \Leftrightarrow -\dfrac{1}{3} < k < \dfrac{8}{3}$, nên $k \in \{0; 1; 2\}$.`,
        r`Các nghiệm là $\dfrac{\pi}{3}$, $\dfrac{4\pi}{3}$, $\dfrac{7\pi}{3}$.`,
        r`Vậy phương trình có $3$ nghiệm trong khoảng $(0; 3\pi)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho phương trình $\cos 2x = \cos\left(x + \dfrac{\pi}{3}\right)$.`,
      statements: [
        {
          text: r`Phương trình tương đương với $2x = x + \dfrac{\pi}{3} + k2\pi$ hoặc $2x = -x - \dfrac{\pi}{3} + k2\pi$ ($k \in \mathbb{Z}$).`,
          answer: true,
          explain: r`Đây đúng là công thức $\cos u = \cos v \Leftrightarrow u = \pm v + k2\pi$ với $u = 2x$, $v = x + \dfrac{\pi}{3}$. Mệnh đề đúng.`,
        },
        {
          text: r`Phương trình có họ nghiệm $x = \dfrac{\pi}{3} + k2\pi$.`,
          answer: true,
          steps: [r`Từ $2x = x + \dfrac{\pi}{3} + k2\pi$.`, r`Chuyển $x$ sang vế trái: $x = \dfrac{\pi}{3} + k2\pi$.`, r`Mệnh đề đúng.`],
        },
        {
          text: r`Họ nghiệm còn lại là $x = -\dfrac{\pi}{9} + k2\pi$.`,
          answer: false,
          steps: [r`Từ $2x = -x - \dfrac{\pi}{3} + k2\pi$ ta có $3x = -\dfrac{\pi}{3} + k2\pi$.`, r`Chia cho $3$: $x = -\dfrac{\pi}{9} + \dfrac{k2\pi}{3}$.`, r`Bước lặp là $\dfrac{2\pi}{3}$, không phải $2\pi$. Mệnh đề sai.`],
        },
        {
          text: r`Phương trình có đúng $3$ nghiệm thuộc đoạn $[0; \pi]$.`,
          answer: false,
          steps: [
            r`Họ thứ nhất: $0 \le \dfrac{\pi}{3} + k2\pi \le \pi$ chỉ có $k = 0$, cho $x = \dfrac{\pi}{3}$.`,
            r`Họ thứ hai: $0 \le -\dfrac{\pi}{9} + \dfrac{k2\pi}{3} \le \pi \Leftrightarrow \dfrac{1}{6} \le k \le \dfrac{5}{3}$, nên $k = 1$, cho $x = \dfrac{5\pi}{9}$.`,
            r`Hai nghiệm $\dfrac{\pi}{3}$ và $\dfrac{5\pi}{9}$ khác nhau.`,
            r`Phương trình có $2$ nghiệm trên $[0; \pi]$, không phải $3$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Phương trình $\sin 3x = \sin x$ có bao nhiêu nghiệm thuộc đoạn $[0; \pi]$?`,
      answer: "4",
      steps: [
        r`$\sin 3x = \sin x \Leftrightarrow 3x = x + k2\pi$ hoặc $3x = \pi - x + k2\pi$.`,
        r`Họ thứ nhất: $2x = k2\pi \Leftrightarrow x = k\pi$. Trên $[0; \pi]$: $x = 0$, $x = \pi$.`,
        r`Họ thứ hai: $4x = \pi + k2\pi \Leftrightarrow x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Trên $[0; \pi]$: $x = \dfrac{\pi}{4}$, $x = \dfrac{3\pi}{4}$.`,
        r`Bốn giá trị $0$, $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\pi$ khác nhau.`,
        r`Vậy phương trình có $4$ nghiệm trên $[0; \pi]$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vật dao động quanh vị trí cân bằng, li độ (cm) tại thời điểm $t$ giây là $x(t) = 4\cos\dfrac{\pi t}{2}$ với $t \ge 0$. Tại thời điểm nào (giây) vật có li độ $x = 2$ cm lần thứ ba? Làm tròn kết quả đến hàng phần trăm.`,
      answer: "4,67",
      steps: [
        r`$4\cos\dfrac{\pi t}{2} = 2 \Leftrightarrow \cos\dfrac{\pi t}{2} = \dfrac{1}{2} = \cos\dfrac{\pi}{3}$.`,
        r`$\dfrac{\pi t}{2} = \pm\dfrac{\pi}{3} + k2\pi \Leftrightarrow t = \pm\dfrac{2}{3} + 4k$.`,
        r`Các giá trị $t \ge 0$ theo thứ tự tăng: $\dfrac{2}{3}$, $\dfrac{10}{3}$, $\dfrac{14}{3}$, $\dfrac{22}{3}$, ...`,
        r`Lần thứ ba là $t = \dfrac{14}{3} \approx 4{,}666$.`,
        r`Làm tròn: $t \approx 4{,}67$ giây.`,
      ],
    },
  ],
};
