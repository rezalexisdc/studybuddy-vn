// Toán 11, chương 1: Hàm số lượng giác và đồ thị.
import { plot } from "../figures.js";

const r = String.raw;
const PI = Math.PI;

// Các mốc kπ/2 trên trục hoành (chữ viết bằng Unicode vì KaTeX không chạy trong hình).
const piTicks = (list, y) => list.map(([k, text]) => ({ x: (k * PI) / 2, y, text, anchor: "middle" }));

const figSinCos = plot({
  x: [-2 * PI - 0.3, 2 * PI + 0.4],
  y: [-1.6, 1.6],
  unitX: 22,
  unitY: 42,
  curves: [{ f: Math.sin }, { f: Math.cos, dashed: true }],
  points: [-4, -2, 2, 4].map((k) => ({ x: (k * PI) / 2, y: 0 })),
  yticks: [-1],
  labels: [
    { x: -2 * PI + 0.4, y: -0.45, text: "−2π", anchor: "middle" },
    { x: -PI - 0.4, y: -0.45, text: "−π", anchor: "middle" },
    { x: PI - 0.4, y: -0.45, text: "π", anchor: "middle" },
    { x: 2 * PI - 0.4, y: 0.3, text: "2π", anchor: "middle" },
    { x: 0.12, y: 1.12, text: "1" },
    { x: PI / 2, y: 1.25, text: "y = sin x", anchor: "middle" },
    { x: PI, y: -1.45, text: "y = cos x", anchor: "middle" },
  ],
});

const tanBranch = (k) => ({ f: Math.tan, from: k * PI - PI / 2 + 0.01, to: k * PI + PI / 2 - 0.01 });
const figTan = plot({
  x: [-1.5 * PI - 0.2, 1.5 * PI + 0.3],
  y: [-3, 3],
  unitX: 26,
  unitY: 24,
  curves: [tanBranch(-1), tanBranch(0), tanBranch(1)],
  vlines: [-1.5 * PI, -PI / 2, PI / 2, 1.5 * PI],
  points: [-PI, PI].map((x) => ({ x, y: 0 })),
  labels: [
    ...piTicks([[-2, "−π"], [2, "π"]], -0.75),
    { x: -PI / 2 + 0.12, y: 0.3, text: "−π/2" },
    { x: PI / 2 - 0.12, y: -0.8, text: "π/2", anchor: "end" },
  ],
});

// Mực nước h(t) = 2,5 sin(πt/6) + 4 trong một ngày.
const figTide = plot({
  x: [-2.2, 25],
  y: [-0.6, 7.4],
  unitX: 11.5,
  unitY: 20,
  curves: [{ f: (t) => 2.5 * Math.sin((PI * t) / 6) + 4, from: 0, to: 24 }],
  segments: [[0, 6.5, 24, 6.5], [0, 1.5, 24, 1.5]],
  xticks: [3, 6, 12, 18, 24],
  yticks: [1.5, 4, 6.5],
  axisLabels: ["t", "h"],
});

export default {
  title: "Hàm số lượng giác và đồ thị",
  goals: [
    r`Tìm được tập xác định, tập giá trị của các hàm số $y = \sin x$, $y = \cos x$, $y = \tan x$, $y = \cot x$.`,
    r`Xét được tính chẵn, lẻ và nhận ra chu kì của hàm số lượng giác.`,
    r`Đọc được đồ thị: khoảng đồng biến, nghịch biến, giá trị lớn nhất và nhỏ nhất.`,
  ],
  blocks: [
    { type: "heading", text: "Bốn hàm số lượng giác" },
    {
      type: "text",
      text: r`Mỗi số thực $x$ ứng với một góc lượng giác có số đo $x$ rađian. Góc đó có $\sin x$ và $\cos x$. Quy tắc cho mỗi $x$ một số $\sin x$ là hàm số sin, kí hiệu $y = \sin x$. Tương tự ta có $y = \cos x$, $y = \tan x$, $y = \cot x$.`,
    },
    {
      type: "key",
      title: "Tập xác định và tập giá trị",
      text: r`$y = \sin x$ và $y = \cos x$ xác định với mọi $x \in \mathbb{R}$, tập giá trị là $[-1; 1]$. $y = \tan x = \dfrac{\sin x}{\cos x}$ cần $\cos x \neq 0$, tức là $x \neq \dfrac{\pi}{2} + k\pi$. $y = \cot x = \dfrac{\cos x}{\sin x}$ cần $\sin x \neq 0$, tức là $x \neq k\pi$ ($k \in \mathbb{Z}$). Tập giá trị của $\tan$ và $\cot$ là $\mathbb{R}$.`,
    },
    {
      type: "example",
      q: r`Tìm tập xác định của hàm số $y = \tan\left(2x - \dfrac{\pi}{3}\right)$.`,
      steps: [
        r`Hàm số xác định khi $\cos\left(2x - \dfrac{\pi}{3}\right) \neq 0$, tức là $2x - \dfrac{\pi}{3} \neq \dfrac{\pi}{2} + k\pi$.`,
        r`Chuyển vế: $2x \neq \dfrac{\pi}{2} + \dfrac{\pi}{3} + k\pi = \dfrac{5\pi}{6} + k\pi$.`,
        r`Chia hai vế cho $2$: $x \neq \dfrac{5\pi}{12} + k\dfrac{\pi}{2}$.`,
        r`Vậy $D = \mathbb{R} \setminus \left\{\dfrac{5\pi}{12} + k\dfrac{\pi}{2} \mid k \in \mathbb{Z}\right\}$.`,
      ],
    },
    { type: "heading", text: "Hàm số chẵn, hàm số lẻ" },
    {
      type: "key",
      title: "Chẵn, lẻ",
      text: r`Cho hàm số $f$ có tập xác định $D$ sao cho $x \in D$ thì $-x \in D$. Nếu $f(-x) = f(x)$ với mọi $x \in D$ thì $f$ là hàm số chẵn: đồ thị đối xứng qua trục $Oy$. Nếu $f(-x) = -f(x)$ với mọi $x \in D$ thì $f$ là hàm số lẻ: đồ thị đối xứng qua gốc $O$. Hàm $y = \cos x$ chẵn. Các hàm $y = \sin x$, $y = \tan x$, $y = \cot x$ lẻ.`,
    },
    {
      type: "example",
      q: r`Xét tính chẵn, lẻ của hàm số $f(x) = \sin 2x + \tan x$.`,
      steps: [
        r`Tập xác định $D = \mathbb{R} \setminus \left\{\dfrac{\pi}{2} + k\pi\right\}$. Nếu $x \in D$ thì $-x \in D$.`,
        r`$f(-x) = \sin(-2x) + \tan(-x)$.`,
        r`$\sin$ và $\tan$ là hàm lẻ: $f(-x) = -\sin 2x - \tan x = -f(x)$.`,
        r`Vậy $f$ là hàm số lẻ.`,
      ],
    },
    { type: "heading", text: "Hàm số tuần hoàn" },
    {
      type: "key",
      title: "Chu kì",
      text: r`Hàm số $f$ tuần hoàn nếu có số $T \neq 0$ sao cho $f(x + T) = f(x)$ với mọi $x$ thuộc tập xác định. Số $T$ dương nhỏ nhất như vậy là chu kì. $y = \sin x$, $y = \cos x$ có chu kì $2\pi$. $y = \tan x$, $y = \cot x$ có chu kì $\pi$. Với $a \neq 0$: $y = \sin(ax + b)$ và $y = \cos(ax + b)$ có chu kì $\dfrac{2\pi}{|a|}$; $y = \tan(ax + b)$ và $y = \cot(ax + b)$ có chu kì $\dfrac{\pi}{|a|}$.`,
    },
    {
      type: "text",
      text: r`Nhờ tuần hoàn, ta chỉ cần vẽ đồ thị trên một đoạn dài bằng chu kì, rồi lặp lại sang hai bên.`,
    },
    { type: "heading", text: "Đồ thị và sự biến thiên" },
    {
      type: "figure",
      svg: figSinCos,
      caption: r`Đồ thị $y = \sin x$ (nét liền) và $y = \cos x$ (nét đứt) trên đoạn $[-2\pi; 2\pi]$. Cả hai là "sóng" nằm giữa hai đường $y = -1$ và $y = 1$.`,
    },
    {
      type: "key",
      title: "Sin và côsin tăng, giảm ở đâu",
      text: r`$y = \sin x$ đồng biến trên mỗi khoảng $\left(-\dfrac{\pi}{2} + k2\pi; \dfrac{\pi}{2} + k2\pi\right)$ và nghịch biến trên mỗi khoảng $\left(\dfrac{\pi}{2} + k2\pi; \dfrac{3\pi}{2} + k2\pi\right)$. $y = \cos x$ đồng biến trên mỗi khoảng $(-\pi + k2\pi; k2\pi)$ và nghịch biến trên mỗi khoảng $(k2\pi; \pi + k2\pi)$.`,
    },
    {
      type: "figure",
      svg: figTan,
      caption: r`Đồ thị $y = \tan x$. Các đường nét đứt $x = \dfrac{\pi}{2} + k\pi$ là nơi hàm số không xác định.`,
    },
    {
      type: "key",
      title: "Tang và côtang",
      text: r`$y = \tan x$ đồng biến trên mỗi khoảng $\left(-\dfrac{\pi}{2} + k\pi; \dfrac{\pi}{2} + k\pi\right)$. $y = \cot x$ nghịch biến trên mỗi khoảng $(k\pi; \pi + k\pi)$.`,
    },
    {
      type: "example",
      q: r`Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = 2\sin\left(x - \dfrac{\pi}{6}\right) + 1$.`,
      steps: [
        r`Với mọi $x$: $-1 \le \sin\left(x - \dfrac{\pi}{6}\right) \le 1$.`,
        r`Nhân với $2$ rồi cộng $1$: $-1 \le y \le 3$.`,
        r`$y = 3$ khi $\sin\left(x - \dfrac{\pi}{6}\right) = 1$, chẳng hạn $x - \dfrac{\pi}{6} = \dfrac{\pi}{2}$, tức $x = \dfrac{2\pi}{3}$.`,
        r`$y = -1$ khi $\sin\left(x - \dfrac{\pi}{6}\right) = -1$, chẳng hạn $x = -\dfrac{\pi}{3}$.`,
        r`Vậy giá trị lớn nhất là $3$, giá trị nhỏ nhất là $-1$.`,
      ],
    },
    {
      type: "example",
      q: r`Ở một cảng biển, độ sâu của mực nước (mét) sau $t$ giờ kể từ $0$ giờ được cho bởi $h(t) = 2{,}5\sin\dfrac{\pi t}{6} + 4$ với $0 \le t \le 24$. Mực nước sâu nhất là bao nhiêu và vào những giờ nào?`,
      figure: figTide,
      steps: [
        r`$\sin\dfrac{\pi t}{6} \le 1$ nên $h(t) \le 2{,}5 + 4 = 6{,}5$.`,
        r`$h(t) = 6{,}5$ khi $\sin\dfrac{\pi t}{6} = 1$, tức là $\dfrac{\pi t}{6} = \dfrac{\pi}{2} + k2\pi$, hay $t = 3 + 12k$.`,
        r`Với $0 \le t \le 24$ ta được $t = 3$ và $t = 15$.`,
        r`Mực nước sâu nhất là $6{,}5$ m, lúc $3$ giờ và $15$ giờ. Hàm số có chu kì $\dfrac{2\pi}{\pi/6} = 12$ giờ.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: nghĩ rằng $y = \sin 2x$ có chu kì $4\pi$. Hệ số $2$ làm sóng dày lên gấp đôi, nên chu kì ngắn lại: $\dfrac{2\pi}{2} = \pi$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tập xác định của hàm số $y = \dfrac{2 - \sin x}{1 - \cos x}$ là`,
      options: [
        r`$\mathbb{R} \setminus \{k\pi \mid k \in \mathbb{Z}\}$`,
        r`$\mathbb{R} \setminus \left\{\dfrac{\pi}{2} + k\pi \mid k \in \mathbb{Z}\right\}$`,
        r`$\mathbb{R}$`,
        r`$\mathbb{R} \setminus \{k2\pi \mid k \in \mathbb{Z}\}$`,
      ],
      answer: 3,
      steps: [
        r`Tử số luôn xác định. Hàm số xác định khi mẫu khác $0$: $1 - \cos x \neq 0$.`,
        r`$\cos x \neq 1 \Leftrightarrow x \neq k2\pi$.`,
        r`Vậy $D = \mathbb{R} \setminus \{k2\pi \mid k \in \mathbb{Z}\}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chu kì của hàm số $y = \cos\left(\dfrac{x}{2} - 1\right)$ là`,
      options: [r`$\dfrac{\pi}{2}$`, r`$2\pi$`, r`$4\pi$`, r`$\pi$`],
      answer: 2,
      steps: [
        r`Hàm số có dạng $y = \cos(ax + b)$ với $a = \dfrac{1}{2}$.`,
        r`Chu kì là $\dfrac{2\pi}{|a|} = \dfrac{2\pi}{1/2}$.`,
        r`Vậy chu kì bằng $4\pi$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hàm số nào sau đây là hàm số chẵn?`,
      options: [r`$y = \sin x \cos x$`, r`$y = x\sin x$`, r`$y = \tan x + x$`, r`$y = \sin x + \cos x$`],
      answer: 1,
      steps: [
        r`Cả bốn hàm số có tập xác định đối xứng. Ta tính $f(-x)$.`,
        r`$y = x\sin x$: $f(-x) = (-x)\sin(-x) = (-x)(-\sin x) = x\sin x = f(x)$. Đây là hàm chẵn.`,
        r`$y = \sin x\cos x$ và $y = \tan x + x$ có $f(-x) = -f(x)$: hàm lẻ.`,
        r`$y = \sin x + \cos x$: tại $x = \dfrac{\pi}{4}$ hàm số bằng $\sqrt{2}$, tại $x = -\dfrac{\pi}{4}$ bằng $0$, nên không chẵn, không lẻ.`,
        r`Vậy hàm số chẵn là $y = x\sin x$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = 2\sin x + 1$.`,
      statements: [
        {
          text: r`Tập giá trị của $f$ là $[-1; 3]$.`,
          answer: true,
          steps: [r`$-1 \le \sin x \le 1$ nên $-2 \le 2\sin x \le 2$.`, r`Cộng $1$: $-1 \le f(x) \le 3$, và hai đầu đều đạt được.`, r`Tập giá trị là $[-1; 3]$. Mệnh đề đúng.`],
        },
        {
          text: r`$f$ là hàm số lẻ.`,
          answer: false,
          steps: [r`$f(-x) = 2\sin(-x) + 1 = -2\sin x + 1$.`, r`$-f(x) = -2\sin x - 1$, khác $f(-x)$ (chẳng hạn tại $x = 0$: $f(0) = 1 \neq 0$).`, r`$f$ không phải hàm số lẻ. Mệnh đề sai.`],
        },
        {
          text: r`$f$ đồng biến trên khoảng $\left(0; \dfrac{\pi}{2}\right)$.`,
          answer: true,
          explain: r`$y = \sin x$ đồng biến trên $\left(-\dfrac{\pi}{2}; \dfrac{\pi}{2}\right)$, nên cũng đồng biến trên $\left(0; \dfrac{\pi}{2}\right)$. Nhân với $2 > 0$ rồi cộng $1$ không đổi chiều biến thiên. Mệnh đề đúng.`,
        },
        {
          text: r`Trên đoạn $[0; \pi]$, giá trị nhỏ nhất của $f$ bằng $-1$.`,
          answer: false,
          steps: [r`Với $x \in [0; \pi]$ thì $0 \le \sin x \le 1$.`, r`Do đó $1 \le f(x) \le 3$, giá trị nhỏ nhất là $f(0) = 1$.`, r`Giá trị $-1$ chỉ đạt khi $\sin x = -1$, không xảy ra trên $[0; \pi]$. Mệnh đề sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = 4 - 3\cos 2x$. Tính $M + 2m$.`,
      answer: "9",
      steps: [
        r`$-1 \le \cos 2x \le 1$ nên $-3 \le -3\cos 2x \le 3$.`,
        r`Cộng $4$: $1 \le y \le 7$. Hai đầu đạt khi $\cos 2x = 1$ và $\cos 2x = -1$.`,
        r`$M = 7$, $m = 1$.`,
        r`$M + 2m = 7 + 2 = 9$.`,
      ],
    },
    {
      kind: "short",
      q: r`Độ sâu mực nước ở cảng trong ví dụ là $h(t) = 2{,}5\sin\dfrac{\pi t}{6} + 4$ (mét), $t$ là số giờ kể từ $0$ giờ. Lúc $7$ giờ, mực nước sâu bao nhiêu mét?`,
      answer: "2,75",
      steps: [
        r`Thay $t = 7$: $h(7) = 2{,}5\sin\dfrac{7\pi}{6} + 4$.`,
        r`$\sin\dfrac{7\pi}{6} = \sin\left(\pi + \dfrac{\pi}{6}\right) = -\sin\dfrac{\pi}{6} = -\dfrac{1}{2}$.`,
        r`$h(7) = 2{,}5 \cdot \left(-\dfrac{1}{2}\right) + 4 = -1{,}25 + 4$.`,
        r`Vậy lúc $7$ giờ mực nước sâu $2{,}75$ m.`,
      ],
    },
  ],
};
