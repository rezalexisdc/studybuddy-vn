// Toán 11, chương 9: Các quy tắc tính đạo hàm.
const r = String.raw;

export default {
  title: "Các quy tắc tính đạo hàm",
  goals: [
    r`Thuộc đạo hàm của các hàm số thường gặp: luỹ thừa, căn, lượng giác, mũ, lôgarit.`,
    r`Tính được đạo hàm của tổng, hiệu, tích, thương và hàm hợp.`,
    r`Dùng đạo hàm để viết phương trình tiếp tuyến và tính tốc độ thay đổi.`,
  ],
  blocks: [
    { type: "heading", text: "Đạo hàm của các hàm số thường gặp" },
    {
      type: "text",
      text: r`Tính đạo hàm bằng định nghĩa thì chắc chắn nhưng chậm. Người ta đã tính sẵn đạo hàm của các hàm số cơ bản. Bạn chỉ cần thuộc hai bảng dưới đây và vài quy tắc ghép chúng lại.`,
    },
    {
      type: "table",
      table: {
        head: ["Hàm số", "Đạo hàm"],
        rows: [
          [r`$y = c$ (hằng số)`, r`$y' = 0$`],
          [r`$y = x$`, r`$y' = 1$`],
          [r`$y = x^n$`, r`$y' = n x^{n - 1}$`],
          [r`$y = \sqrt{x}$ $(x > 0)$`, r`$y' = \dfrac{1}{2\sqrt{x}}$`],
          [r`$y = \dfrac{1}{x}$ $(x \ne 0)$`, r`$y' = -\dfrac{1}{x^2}$`],
        ],
      },
    },
    {
      type: "table",
      table: {
        head: ["Hàm số", "Đạo hàm"],
        rows: [
          [r`$y = \sin x$`, r`$y' = \cos x$`],
          [r`$y = \cos x$`, r`$y' = -\sin x$`],
          [r`$y = \tan x$`, r`$y' = \dfrac{1}{\cos^2 x}$`],
          [r`$y = \cot x$`, r`$y' = -\dfrac{1}{\sin^2 x}$`],
          [r`$y = e^x$`, r`$y' = e^x$`],
          [r`$y = a^x$`, r`$y' = a^x \ln a$`],
          [r`$y = \ln x$ $(x > 0)$`, r`$y' = \dfrac{1}{x}$`],
          [r`$y = \log_a x$ $(x > 0)$`, r`$y' = \dfrac{1}{x \ln a}$`],
        ],
      },
    },
    {
      type: "key",
      title: "Đạo hàm của tổng, hiệu, tích, thương",
      text: r`Cho $u = u(x)$, $v = v(x)$ có đạo hàm và $k$ là hằng số. Khi đó: $(u \pm v)' = u' \pm v'$; $(ku)' = ku'$; $(uv)' = u'v + uv'$; $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$ (với $v \ne 0$).`,
    },
    {
      type: "example",
      q: r`Tính đạo hàm của hàm số $y = 2x^3 - 4\sqrt{x} + \dfrac{3}{x}$ (với $x > 0$).`,
      steps: [
        r`Lấy đạo hàm từng số hạng, hằng số nhân giữ nguyên.`,
        r`$(2x^3)' = 2 \cdot 3x^2 = 6x^2$.`,
        r`$(4\sqrt{x})' = 4 \cdot \dfrac{1}{2\sqrt{x}} = \dfrac{2}{\sqrt{x}}$.`,
        r`$\left(\dfrac{3}{x}\right)' = 3 \cdot \left(-\dfrac{1}{x^2}\right) = -\dfrac{3}{x^2}$.`,
        r`Vậy $y' = 6x^2 - \dfrac{2}{\sqrt{x}} - \dfrac{3}{x^2}$.`,
      ],
    },
    {
      type: "example",
      q: r`Tính đạo hàm của các hàm số: a) $y = (x^2 + 1)e^x$; b) $y = \dfrac{2x - 1}{x + 3}$.`,
      steps: [
        r`a) Đây là một tích với $u = x^2 + 1$, $v = e^x$. Ta có $u' = 2x$, $v' = e^x$.`,
        r`$y' = u'v + uv' = 2x e^x + (x^2 + 1)e^x = (x^2 + 2x + 1)e^x = (x + 1)^2 e^x$.`,
        r`b) Đây là một thương với $u = 2x - 1$, $v = x + 3$. Ta có $u' = 2$, $v' = 1$.`,
        r`$y' = \dfrac{u'v - uv'}{v^2} = \dfrac{2(x + 3) - (2x - 1)}{(x + 3)^2}$.`,
        r`Rút gọn tử: $2x + 6 - 2x + 1 = 7$. Vậy $y' = \dfrac{7}{(x + 3)^2}$.`,
      ],
    },
    { type: "heading", text: "Đạo hàm của hàm hợp" },
    {
      type: "key",
      title: "Quy tắc hàm hợp",
      text: r`Nếu $y = f(u)$ và $u = u(x)$ thì $y'_x = y'_u \cdot u'_x$. Nói gọn: lấy đạo hàm theo $u$ như trong bảng, rồi nhân thêm $u'$. Các dạng hay dùng: $(u^n)' = n u^{n - 1} \cdot u'$; $(\sqrt{u})' = \dfrac{u'}{2\sqrt{u}}$; $(\sin u)' = u' \cos u$; $(\cos u)' = -u' \sin u$; $(e^u)' = u' e^u$; $(\ln u)' = \dfrac{u'}{u}$.`,
    },
    {
      type: "example",
      q: r`Tính đạo hàm của các hàm số: a) $y = (3x^2 - 1)^4$; b) $y = \sqrt{x^2 + 9}$, rồi tính $y'(4)$.`,
      steps: [
        r`a) Đặt $u = 3x^2 - 1$ thì $y = u^4$ và $u' = 6x$.`,
        r`$y' = 4u^3 \cdot u' = 4(3x^2 - 1)^3 \cdot 6x = 24x(3x^2 - 1)^3$.`,
        r`b) Đặt $u = x^2 + 9$ thì $y = \sqrt{u}$ và $u' = 2x$.`,
        r`$y' = \dfrac{u'}{2\sqrt{u}} = \dfrac{2x}{2\sqrt{x^2 + 9}} = \dfrac{x}{\sqrt{x^2 + 9}}$.`,
        r`$y'(4) = \dfrac{4}{\sqrt{25}} = \dfrac{4}{5}$.`,
      ],
    },
    {
      type: "example",
      q: r`Viết phương trình các tiếp tuyến của đồ thị hàm số $y = \dfrac{x + 1}{x - 1}$, biết tiếp tuyến song song với đường thẳng $d$: $y = -2x + 1$.`,
      steps: [
        r`$y' = \dfrac{(x - 1) - (x + 1)}{(x - 1)^2} = \dfrac{-2}{(x - 1)^2}$.`,
        r`Tiếp tuyến song song với $d$ nên có hệ số góc $-2$: $\dfrac{-2}{(x_0 - 1)^2} = -2 \Leftrightarrow (x_0 - 1)^2 = 1$.`,
        r`Suy ra $x_0 = 0$ hoặc $x_0 = 2$.`,
        r`Với $x_0 = 0$: $y_0 = -1$, tiếp tuyến $y = -2(x - 0) - 1 = -2x - 1$.`,
        r`Với $x_0 = 2$: $y_0 = 3$, tiếp tuyến $y = -2(x - 2) + 3 = -2x + 7$.`,
        r`Cả hai đường đều khác $d$ nên đều thoả mãn: $y = -2x - 1$ và $y = -2x + 7$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: (1) viết $(uv)' = u'v'$ hoặc $\left(\dfrac{u}{v}\right)' = \dfrac{u'}{v'}$, cả hai đều sai; (2) quên nhân $u'$ khi tính đạo hàm hàm hợp, ví dụ $(\sin 2x)' = 2\cos 2x$ chứ không phải $\cos 2x$; (3) nhầm $x^n$ với $a^x$: $(x^3)' = 3x^2$ nhưng $(3^x)' = 3^x \ln 3$; (4) sai thứ tự ở tử của đạo hàm thương: phải là $u'v - uv'$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đạo hàm của hàm số $y = x^4 - 3x^2 + 2x - 5$ là`,
      options: [r`$y' = 4x^3 - 6x + 2$`, r`$y' = 4x^3 - 6x - 5$`, r`$y' = x^3 - 6x + 2$`, r`$y' = 4x^3 - 3x + 2$`],
      answer: 0,
      steps: [
        r`$(x^4)' = 4x^3$; $(3x^2)' = 6x$; $(2x)' = 2$; $(5)' = 0$.`,
        r`Cộng lại theo đúng dấu: $y' = 4x^3 - 6x + 2$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Đạo hàm của hàm số $y = x \sin x$ là`,
      options: [r`$y' = \cos x$`, r`$y' = x \cos x$`, r`$y' = \sin x + x \cos x$`, r`$y' = \sin x - x \cos x$`],
      answer: 2,
      steps: [
        r`Đây là một tích với $u = x$, $v = \sin x$, nên $u' = 1$, $v' = \cos x$.`,
        r`$y' = u'v + uv' = 1 \cdot \sin x + x \cdot \cos x$.`,
        r`Vậy $y' = \sin x + x \cos x$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét tính đúng sai của các khẳng định sau về đạo hàm.`,
      statements: [
        { text: r`$(\sqrt{x})' = \dfrac{1}{2\sqrt{x}}$ với $x > 0$.`, answer: true, explain: r`Đây là công thức trong bảng đạo hàm.` },
        {
          text: r`$(\cos 2x)' = -\sin 2x$.`,
          answer: false,
          steps: [
            r`Đặt $u = 2x$ thì $u' = 2$.`,
            r`$(\cos u)' = -u' \sin u = -2\sin 2x$.`,
            r`Khẳng định thiếu thừa số $2$ nên sai.`,
          ],
        },
        {
          text: r`$\left(\dfrac{2x + 1}{x - 1}\right)' = -\dfrac{3}{(x - 1)^2}$ với $x \ne 1$.`,
          answer: true,
          steps: [
            r`$u = 2x + 1$, $v = x - 1$ nên $u' = 2$, $v' = 1$.`,
            r`Tử: $u'v - uv' = 2(x - 1) - (2x + 1) = -3$.`,
            r`Vậy đạo hàm bằng $-\dfrac{3}{(x - 1)^2}$. Khẳng định đúng.`,
          ],
        },
        {
          text: r`$(x e^{-x})' = (1 + x)e^{-x}$.`,
          answer: false,
          steps: [
            r`$u = x$, $v = e^{-x}$ nên $u' = 1$, $v' = -e^{-x}$ (hàm hợp, nhân thêm $(-x)' = -1$).`,
            r`$(x e^{-x})' = 1 \cdot e^{-x} + x \cdot (-e^{-x})$.`,
            r`$= (1 - x)e^{-x}$, khác $(1 + x)e^{-x}$. Khẳng định sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hàm số $f(x) = (x^2 - 3x)^3$. Tính $f'(1)$.`,
      answer: "-12",
      steps: [
        r`Đặt $u = x^2 - 3x$ thì $f = u^3$ và $u' = 2x - 3$.`,
        r`$f'(x) = 3u^2 \cdot u' = 3(x^2 - 3x)^2(2x - 3)$.`,
        r`Tại $x = 1$: $x^2 - 3x = -2$ và $2x - 3 = -1$.`,
        r`$f'(1) = 3 \cdot (-2)^2 \cdot (-1) = -12$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong các tiếp tuyến của đồ thị hàm số $y = x^3 - 3x^2 + 2$, tiếp tuyến có hệ số góc nhỏ nhất cắt trục tung tại điểm có tung độ bằng bao nhiêu?`,
      answer: "3",
      steps: [
        r`Hệ số góc của tiếp tuyến tại điểm có hoành độ $x_0$ là $k = y'(x_0) = 3x_0^2 - 6x_0$.`,
        r`Viết lại: $k = 3(x_0 - 1)^2 - 3 \ge -3$, dấu bằng xảy ra khi $x_0 = 1$.`,
        r`Tiếp điểm: $x_0 = 1$, $y_0 = 1 - 3 + 2 = 0$; hệ số góc $k = -3$.`,
        r`Tiếp tuyến: $y = -3(x - 1) + 0 = -3x + 3$.`,
        r`Cho $x = 0$ được $y = 3$. Tung độ cần tìm là $3$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Sau khi uống thuốc $t$ giờ, nồng độ thuốc trong máu của một bệnh nhân là $C(t) = \dfrac{8t}{t^2 + 4}$ (mg/l). Tốc độ thay đổi nồng độ thuốc tại thời điểm $t = 1$ giờ, tức $C'(1)$, bằng`,
      options: [r`$1{,}6$ mg/l mỗi giờ`, r`$-0{,}96$ mg/l mỗi giờ`, r`$0{,}64$ mg/l mỗi giờ`, r`$0{,}96$ mg/l mỗi giờ`],
      answer: 3,
      steps: [
        r`$u = 8t$, $v = t^2 + 4$ nên $u' = 8$, $v' = 2t$.`,
        r`$C'(t) = \dfrac{8(t^2 + 4) - 8t \cdot 2t}{(t^2 + 4)^2} = \dfrac{32 - 8t^2}{(t^2 + 4)^2}$.`,
        r`$C'(1) = \dfrac{32 - 8}{5^2} = \dfrac{24}{25} = 0{,}96$.`,
        r`Vậy tại $t = 1$ giờ nồng độ đang tăng với tốc độ $0{,}96$ mg/l mỗi giờ. (Số $1{,}6$ là nồng độ $C(1)$, không phải tốc độ.)`,
      ],
    },
  ],
};
