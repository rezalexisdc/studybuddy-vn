// Toán 11, chương 1: Các công thức lượng giác (cộng, nhân đôi, tích thành tổng, tổng thành tích).
const r = String.raw;

export default {
  title: "Các công thức lượng giác",
  goals: [
    r`Dùng được công thức cộng và công thức nhân đôi để tính giá trị lượng giác.`,
    r`Biến đổi được tích thành tổng, tổng thành tích để tính và rút gọn biểu thức.`,
  ],
  blocks: [
    { type: "heading", text: "Công thức cộng" },
    {
      type: "text",
      text: r`Bảng giá trị đặc biệt không có góc $75^\circ$. Nhưng $75^\circ = 45^\circ + 30^\circ$, mà hai góc này ta đã thuộc. Công thức cộng cho phép tính giá trị lượng giác của tổng, hiệu hai góc từ giá trị lượng giác của từng góc.`,
    },
    {
      type: "key",
      title: "Công thức cộng",
      text: r`$\cos(a - b) = \cos a \cos b + \sin a \sin b$. $\cos(a + b) = \cos a \cos b - \sin a \sin b$. $\sin(a + b) = \sin a \cos b + \cos a \sin b$. $\sin(a - b) = \sin a \cos b - \cos a \sin b$. $\tan(a + b) = \dfrac{\tan a + \tan b}{1 - \tan a \tan b}$. $\tan(a - b) = \dfrac{\tan a - \tan b}{1 + \tan a \tan b}$ (khi các biểu thức đều có nghĩa).`,
    },
    {
      type: "text",
      text: r`Mẹo nhớ: với cos thì "cos cos, sin sin" và dấu ở giữa ngược với dấu trong ngoặc. Với sin thì "sin cos, cos sin" và dấu ở giữa giống dấu trong ngoặc.`,
    },
    {
      type: "example",
      q: r`Tính $\cos 75^\circ$.`,
      steps: [
        r`Tách góc: $75^\circ = 45^\circ + 30^\circ$.`,
        r`$\cos 75^\circ = \cos 45^\circ \cos 30^\circ - \sin 45^\circ \sin 30^\circ$.`,
        r`Thay số: $\dfrac{\sqrt{2}}{2} \cdot \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{2}}{2} \cdot \dfrac{1}{2}$.`,
        r`Vậy $\cos 75^\circ = \dfrac{\sqrt{6} - \sqrt{2}}{4}$.`,
      ],
    },
    { type: "heading", text: "Công thức nhân đôi" },
    {
      type: "text",
      text: r`Trong công thức cộng, cho $b = a$ ta được công thức tính giá trị lượng giác của góc $2a$.`,
    },
    {
      type: "key",
      title: "Công thức nhân đôi và hạ bậc",
      text: r`$\sin 2a = 2\sin a \cos a$. $\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$. $\tan 2a = \dfrac{2\tan a}{1 - \tan^2 a}$. Từ công thức của $\cos 2a$ suy ra công thức hạ bậc: $\cos^2 a = \dfrac{1 + \cos 2a}{2}$, $\sin^2 a = \dfrac{1 - \cos 2a}{2}$.`,
    },
    {
      type: "example",
      q: r`Cho $\cos a = \dfrac{3}{5}$ với $0 < a < \dfrac{\pi}{2}$. Tính $\sin 2a$, $\cos 2a$ và $\tan 2a$.`,
      steps: [
        r`$\sin^2 a = 1 - \cos^2 a = 1 - \dfrac{9}{25} = \dfrac{16}{25}$.`,
        r`Vì $0 < a < \dfrac{\pi}{2}$ nên $\sin a > 0$, do đó $\sin a = \dfrac{4}{5}$.`,
        r`$\sin 2a = 2\sin a \cos a = 2 \cdot \dfrac{4}{5} \cdot \dfrac{3}{5} = \dfrac{24}{25}$.`,
        r`$\cos 2a = 2\cos^2 a - 1 = 2 \cdot \dfrac{9}{25} - 1 = -\dfrac{7}{25}$.`,
        r`$\tan 2a = \dfrac{\sin 2a}{\cos 2a} = \dfrac{24}{25} : \left(-\dfrac{7}{25}\right) = -\dfrac{24}{7}$.`,
      ],
    },
    { type: "heading", text: "Biến đổi tích thành tổng" },
    {
      type: "key",
      title: "Công thức biến đổi tích thành tổng",
      text: r`$\cos a \cos b = \dfrac{1}{2}\left[\cos(a - b) + \cos(a + b)\right]$. $\sin a \sin b = \dfrac{1}{2}\left[\cos(a - b) - \cos(a + b)\right]$. $\sin a \cos b = \dfrac{1}{2}\left[\sin(a - b) + \sin(a + b)\right]$.`,
    },
    {
      type: "text",
      text: r`Không cần học thuộc lòng một cách máy móc: cộng hoặc trừ hai công thức cộng của $\cos(a - b)$ và $\cos(a + b)$ là ra hai công thức đầu; cộng $\sin(a - b)$ với $\sin(a + b)$ là ra công thức thứ ba.`,
    },
    {
      type: "example",
      q: r`Tính $\sin 75^\circ \cos 15^\circ$.`,
      steps: [
        r`Dùng $\sin a \cos b = \dfrac{1}{2}\left[\sin(a - b) + \sin(a + b)\right]$ với $a = 75^\circ$, $b = 15^\circ$.`,
        r`$a - b = 60^\circ$ và $a + b = 90^\circ$.`,
        r`$\sin 75^\circ \cos 15^\circ = \dfrac{1}{2}\left(\sin 60^\circ + \sin 90^\circ\right) = \dfrac{1}{2}\left(\dfrac{\sqrt{3}}{2} + 1\right)$.`,
        r`Vậy $\sin 75^\circ \cos 15^\circ = \dfrac{2 + \sqrt{3}}{4}$.`,
      ],
    },
    { type: "heading", text: "Biến đổi tổng thành tích" },
    {
      type: "key",
      title: "Công thức biến đổi tổng thành tích",
      text: r`$\cos u + \cos v = 2\cos\dfrac{u + v}{2}\cos\dfrac{u - v}{2}$. $\cos u - \cos v = -2\sin\dfrac{u + v}{2}\sin\dfrac{u - v}{2}$. $\sin u + \sin v = 2\sin\dfrac{u + v}{2}\cos\dfrac{u - v}{2}$. $\sin u - \sin v = 2\cos\dfrac{u + v}{2}\sin\dfrac{u - v}{2}$.`,
    },
    {
      type: "example",
      q: r`Rút gọn biểu thức $B = \dfrac{\sin 5x + \sin x}{\cos 5x + \cos x}$ (với điều kiện biểu thức có nghĩa).`,
      steps: [
        r`Tử số: $\sin 5x + \sin x = 2\sin\dfrac{5x + x}{2}\cos\dfrac{5x - x}{2} = 2\sin 3x \cos 2x$.`,
        r`Mẫu số: $\cos 5x + \cos x = 2\cos\dfrac{5x + x}{2}\cos\dfrac{5x - x}{2} = 2\cos 3x \cos 2x$.`,
        r`Chia tử cho mẫu, rút gọn thừa số chung $2\cos 2x$: $B = \dfrac{\sin 3x}{\cos 3x}$.`,
        r`Vậy $B = \tan 3x$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`$\sin(a + b)$ không bằng $\sin a + \sin b$, và $\cos 2a$ không bằng $2\cos a$. Ví dụ $\sin(30^\circ + 60^\circ) = 1$, còn $\sin 30^\circ + \sin 60^\circ \approx 1{,}37$. Ngoài ra hãy nhớ hai chỗ có dấu trừ dễ quên: $\cos(a + b)$ có dấu trừ ở giữa, và $\cos u - \cos v$ có dấu trừ đứng trước.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Giá trị của $\sin 15^\circ$ là`,
      options: [r`$\dfrac{\sqrt{6} + \sqrt{2}}{4}$`, r`$\dfrac{\sqrt{3} - 1}{2}$`, r`$\dfrac{\sqrt{6} - \sqrt{2}}{4}$`, r`$\dfrac{\sqrt{2} - 1}{2}$`],
      answer: 2,
      steps: [
        r`Tách góc: $15^\circ = 45^\circ - 30^\circ$.`,
        r`$\sin 15^\circ = \sin 45^\circ \cos 30^\circ - \cos 45^\circ \sin 30^\circ$.`,
        r`Thay số: $\dfrac{\sqrt{2}}{2} \cdot \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{2}}{2} \cdot \dfrac{1}{2} = \dfrac{\sqrt{6} - \sqrt{2}}{4}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho $\cos a = \dfrac{1}{4}$. Giá trị của $\cos 2a$ là`,
      options: [r`$-\dfrac{7}{8}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{7}{8}$`, r`$-\dfrac{15}{16}$`],
      answer: 0,
      steps: [
        r`Dùng công thức chỉ chứa $\cos a$: $\cos 2a = 2\cos^2 a - 1$.`,
        r`$\cos 2a = 2 \cdot \dfrac{1}{16} - 1 = \dfrac{1}{8} - 1$.`,
        r`Vậy $\cos 2a = -\dfrac{7}{8}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho $\sin a = \dfrac{5}{13}$ với $\dfrac{\pi}{2} < a < \pi$.`,
      statements: [
        {
          text: r`$\cos a = -\dfrac{12}{13}$.`,
          answer: true,
          steps: [
            r`$\cos^2 a = 1 - \sin^2 a = 1 - \dfrac{25}{169} = \dfrac{144}{169}$.`,
            r`Vì $\dfrac{\pi}{2} < a < \pi$ nên $\cos a < 0$.`,
            r`Vậy $\cos a = -\dfrac{12}{13}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$\sin 2a = \dfrac{120}{169}$.`,
          answer: false,
          steps: [
            r`$\sin 2a = 2\sin a \cos a$.`,
            r`$\sin 2a = 2 \cdot \dfrac{5}{13} \cdot \left(-\dfrac{12}{13}\right) = -\dfrac{120}{169}$.`,
            r`Kết quả mang dấu âm, nên mệnh đề sai.`,
          ],
        },
        {
          text: r`$\cos 2a = \dfrac{119}{169}$.`,
          answer: true,
          steps: [
            r`$\cos 2a = 1 - 2\sin^2 a$.`,
            r`$\cos 2a = 1 - 2 \cdot \dfrac{25}{169} = 1 - \dfrac{50}{169}$.`,
            r`Vậy $\cos 2a = \dfrac{119}{169}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$\tan\left(a + \dfrac{\pi}{4}\right) = \dfrac{7}{17}$.`,
          answer: true,
          steps: [
            r`$\tan a = \dfrac{\sin a}{\cos a} = \dfrac{5}{13} : \left(-\dfrac{12}{13}\right) = -\dfrac{5}{12}$.`,
            r`$\tan\left(a + \dfrac{\pi}{4}\right) = \dfrac{\tan a + \tan\dfrac{\pi}{4}}{1 - \tan a \tan\dfrac{\pi}{4}} = \dfrac{\tan a + 1}{1 - \tan a}$.`,
            r`Thay số: $\dfrac{-\dfrac{5}{12} + 1}{1 + \dfrac{5}{12}} = \dfrac{7}{12} : \dfrac{17}{12} = \dfrac{7}{17}$.`,
            r`Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính giá trị của biểu thức $\cos\dfrac{5\pi}{12} \cdot \cos\dfrac{\pi}{12}$.`,
      answer: "0,25",
      steps: [
        r`Dùng $\cos a \cos b = \dfrac{1}{2}\left[\cos(a - b) + \cos(a + b)\right]$ với $a = \dfrac{5\pi}{12}$, $b = \dfrac{\pi}{12}$.`,
        r`$a - b = \dfrac{4\pi}{12} = \dfrac{\pi}{3}$ và $a + b = \dfrac{6\pi}{12} = \dfrac{\pi}{2}$.`,
        r`Tích bằng $\dfrac{1}{2}\left(\cos\dfrac{\pi}{3} + \cos\dfrac{\pi}{2}\right) = \dfrac{1}{2}\left(\dfrac{1}{2} + 0\right)$.`,
        r`Kết quả: $\dfrac{1}{4} = 0{,}25$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho $\sin a + \cos a = 1{,}2$. Tính $\sin 2a$.`,
      answer: "0,44",
      steps: [
        r`Bình phương hai vế: $(\sin a + \cos a)^2 = 1{,}44$.`,
        r`Khai triển: $\sin^2 a + \cos^2 a + 2\sin a \cos a = 1{,}44$.`,
        r`Vì $\sin^2 a + \cos^2 a = 1$ và $2\sin a \cos a = \sin 2a$ nên $1 + \sin 2a = 1{,}44$.`,
        r`Vậy $\sin 2a = 0{,}44$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một vật tham gia đồng thời hai dao động cùng phương có li độ $x_1 = 2\cos(\pi t)$ (cm) và $x_2 = 2\cos\left(\pi t + \dfrac{\pi}{3}\right)$ (cm), với $t$ tính bằng giây. Li độ của vật là $x = x_1 + x_2$, viết được dưới dạng $x = A\cos\left(\pi t + \dfrac{\pi}{6}\right)$ với $A > 0$. Giá trị của $A$ là`,
      options: [r`$4$`, r`$2$`, r`$2\sqrt{2}$`, r`$2\sqrt{3}$`],
      answer: 3,
      steps: [
        r`$x = 2\left[\cos\left(\pi t + \dfrac{\pi}{3}\right) + \cos(\pi t)\right]$. Dùng công thức $\cos u + \cos v = 2\cos\dfrac{u + v}{2}\cos\dfrac{u - v}{2}$.`,
        r`Với $u = \pi t + \dfrac{\pi}{3}$, $v = \pi t$: $\dfrac{u + v}{2} = \pi t + \dfrac{\pi}{6}$ và $\dfrac{u - v}{2} = \dfrac{\pi}{6}$.`,
        r`$x = 2 \cdot 2\cos\left(\pi t + \dfrac{\pi}{6}\right)\cos\dfrac{\pi}{6} = 4 \cdot \dfrac{\sqrt{3}}{2}\cos\left(\pi t + \dfrac{\pi}{6}\right)$.`,
        r`Vậy $x = 2\sqrt{3}\cos\left(\pi t + \dfrac{\pi}{6}\right)$, tức là $A = 2\sqrt{3}$.`,
      ],
    },
  ],
};
