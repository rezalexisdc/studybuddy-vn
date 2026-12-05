// Toán 11, chương 5: Giới hạn của dãy số.
import { plot } from "../figures.js";

const r = String.raw;

// Các điểm (n; 1/n) với n = 1, ..., 8: càng sang phải càng sát trục hoành.
const figDay = plot({
  x: [-0.7, 8.6],
  y: [-0.12, 1.25],
  unitX: 36,
  unitY: 110,
  points: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ x: n, y: 1 / n })),
  xticks: [1, 2, 3, 4, 5, 6, 7, 8],
  yticks: [1],
  axisLabels: ["n", "uₙ"],
});

export default {
  title: "Giới hạn của dãy số",
  goals: [
    r`Hiểu thế nào là dãy số có giới hạn hữu hạn, giới hạn vô cực.`,
    r`Tính được giới hạn của dãy số bằng cách chia cho luỹ thừa cao nhất hoặc nhân liên hợp.`,
    r`Tính được tổng của cấp số nhân lùi vô hạn và dùng nó trong bài toán thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Dãy số có giới hạn hữu hạn" },
    {
      type: "text",
      text: r`Xét dãy số $u_n = \dfrac{1}{n}$. Khi $n$ càng lớn thì $u_n$ càng gần $0$. Ta có thể làm cho $u_n$ gần $0$ bao nhiêu cũng được, miễn là lấy $n$ đủ lớn. Ta nói dãy số $(u_n)$ có giới hạn là $0$.`,
    },
    {
      type: "table",
      table: {
        head: [r`$n$`, r`$1$`, r`$10$`, r`$100$`, r`$1000$`],
        rows: [[r`$u_n = \dfrac{1}{n}$`, r`$1$`, r`$0{,}1$`, r`$0{,}01$`, r`$0{,}001$`]],
      },
    },
    { type: "figure", svg: figDay, caption: "Các số hạng của dãy uₙ = 1/n tiến sát về 0 khi n tăng." },
    {
      type: "key",
      title: "Giới hạn hữu hạn của dãy số",
      text: r`Dãy số $(u_n)$ có giới hạn $0$ khi $n$ dần tới dương vô cực nếu $|u_n|$ nhỏ hơn một số dương bé tuỳ ý, kể từ một số hạng nào đó trở đi. Kí hiệu: $\lim\limits_{n \to +\infty} u_n = 0$, viết gọn là $\lim u_n = 0$. Dãy số $(u_n)$ có giới hạn là số $a$ nếu $\lim (u_n - a) = 0$. Kí hiệu: $\lim u_n = a$.`,
    },
    {
      type: "key",
      title: "Các giới hạn cần nhớ",
      text: r`$\lim \dfrac{1}{n^k} = 0$ với $k$ nguyên dương. $\lim q^n = 0$ nếu $|q| < 1$. $\lim c = c$ với $c$ là hằng số.`,
    },
    {
      type: "key",
      title: "Quy tắc tính giới hạn",
      text: r`Nếu $\lim u_n = a$ và $\lim v_n = b$ thì: $\lim (u_n \pm v_n) = a \pm b$; $\lim (u_n \cdot v_n) = a \cdot b$; $\lim \dfrac{u_n}{v_n} = \dfrac{a}{b}$ (khi $b \neq 0$). Nếu $u_n \geq 0$ với mọi $n$ thì $a \geq 0$ và $\lim \sqrt{u_n} = \sqrt{a}$.`,
    },
    { type: "heading", text: "Cách làm" },
    {
      type: "list",
      items: [
        r`Phân thức theo $n$: chia cả tử và mẫu cho luỹ thừa cao nhất của $n$, rồi dùng $\lim \dfrac{1}{n^k} = 0$.`,
        r`Phân thức chứa $a^n$: chia cả tử và mẫu cho luỹ thừa có cơ số lớn nhất, rồi dùng $\lim q^n = 0$ với $|q| < 1$.`,
        r`Hiệu hai biểu thức cùng dần tới vô cực và có căn: nhân với biểu thức liên hợp.`,
      ],
    },
    {
      type: "example",
      q: r`Tính $\lim \dfrac{3n^2 - n + 2}{n^2 + 4n}$.`,
      steps: [
        r`Luỹ thừa cao nhất của $n$ là $n^2$. Chia cả tử và mẫu cho $n^2$.`,
        r`$\dfrac{3n^2 - n + 2}{n^2 + 4n} = \dfrac{3 - \dfrac{1}{n} + \dfrac{2}{n^2}}{1 + \dfrac{4}{n}}$.`,
        r`Vì $\lim \dfrac{1}{n} = 0$ và $\lim \dfrac{1}{n^2} = 0$ nên tử dần tới $3 - 0 + 0 = 3$, mẫu dần tới $1 + 0 = 1$.`,
        r`Vậy $\lim \dfrac{3n^2 - n + 2}{n^2 + 4n} = \dfrac{3}{1} = 3$.`,
      ],
    },
    {
      type: "example",
      q: r`Tính $\lim \left(\sqrt{n^2 + 6n} - n\right)$.`,
      steps: [
        r`Cả $\sqrt{n^2 + 6n}$ và $n$ đều lớn tuỳ ý, nên chưa thể trừ ngay. Ta nhân và chia với biểu thức liên hợp $\sqrt{n^2 + 6n} + n$.`,
        r`$\sqrt{n^2 + 6n} - n = \dfrac{(n^2 + 6n) - n^2}{\sqrt{n^2 + 6n} + n} = \dfrac{6n}{\sqrt{n^2 + 6n} + n}$.`,
        r`Chia cả tử và mẫu cho $n$ (với $n > 0$ thì $\dfrac{\sqrt{n^2 + 6n}}{n} = \sqrt{1 + \dfrac{6}{n}}$): ta được $\dfrac{6}{\sqrt{1 + \dfrac{6}{n}} + 1}$.`,
        r`Khi $n \to +\infty$ thì $\sqrt{1 + \dfrac{6}{n}} \to 1$, nên mẫu dần tới $2$.`,
        r`Vậy $\lim \left(\sqrt{n^2 + 6n} - n\right) = \dfrac{6}{2} = 3$.`,
      ],
    },
    { type: "heading", text: "Tổng của cấp số nhân lùi vô hạn" },
    {
      type: "text",
      text: r`Cấp số nhân vô hạn $(u_n)$ có công bội $q$ với $|q| < 1$ gọi là cấp số nhân lùi vô hạn. Tổng $n$ số hạng đầu là $S_n = \dfrac{u_1(1 - q^n)}{1 - q}$. Vì $\lim q^n = 0$ nên $S_n$ dần tới một số xác định. Số đó gọi là tổng của cấp số nhân lùi vô hạn.`,
    },
    {
      type: "key",
      title: "Công thức tính tổng",
      text: r`Với $|q| < 1$: $S = u_1 + u_1 q + u_1 q^2 + \ldots = \dfrac{u_1}{1 - q}$.`,
    },
    {
      type: "example",
      q: r`Viết số thập phân vô hạn tuần hoàn $0{,}272727\ldots$ dưới dạng phân số tối giản.`,
      steps: [
        r`Tách số: $0{,}272727\ldots = 0{,}27 + 0{,}0027 + 0{,}000027 + \ldots$`,
        r`Đây là tổng của cấp số nhân lùi vô hạn có $u_1 = 0{,}27$ và công bội $q = 0{,}01$.`,
        r`Áp dụng công thức: $S = \dfrac{u_1}{1 - q} = \dfrac{0{,}27}{1 - 0{,}01} = \dfrac{0{,}27}{0{,}99} = \dfrac{27}{99}$.`,
        r`Rút gọn cho $9$: $\dfrac{27}{99} = \dfrac{3}{11}$. Vậy $0{,}272727\ldots = \dfrac{3}{11}$.`,
      ],
    },
    { type: "heading", text: "Giới hạn vô cực" },
    {
      type: "key",
      title: "Dãy số dần tới vô cực",
      text: r`$\lim u_n = +\infty$ nếu $u_n$ lớn hơn một số dương bất kì, kể từ một số hạng nào đó trở đi. $\lim u_n = -\infty$ nếu $\lim (-u_n) = +\infty$. Cần nhớ: $\lim n^k = +\infty$ với $k$ nguyên dương; $\lim q^n = +\infty$ nếu $q > 1$.`,
    },
    {
      type: "list",
      items: [
        r`Nếu $\lim u_n = a$ và $\lim v_n = +\infty$ (hoặc $-\infty$) thì $\lim \dfrac{u_n}{v_n} = 0$.`,
        r`Nếu $\lim u_n = a > 0$, $\lim v_n = 0$ và $v_n > 0$ với mọi $n$ thì $\lim \dfrac{u_n}{v_n} = +\infty$.`,
        r`Nếu $\lim u_n = +\infty$ và $\lim v_n = a > 0$ thì $\lim (u_n \cdot v_n) = +\infty$.`,
      ],
    },
    {
      type: "example",
      q: r`Tính $\lim (2n^3 - 5n + 1)$.`,
      steps: [
        r`Đặt $n^3$ làm nhân tử chung: $2n^3 - 5n + 1 = n^3\left(2 - \dfrac{5}{n^2} + \dfrac{1}{n^3}\right)$.`,
        r`$\lim n^3 = +\infty$.`,
        r`$\lim \left(2 - \dfrac{5}{n^2} + \dfrac{1}{n^3}\right) = 2 - 0 + 0 = 2 > 0$.`,
        r`Tích của một dãy dần tới $+\infty$ với một dãy có giới hạn dương thì dần tới $+\infty$. Vậy $\lim (2n^3 - 5n + 1) = +\infty$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: (1) coi "$\infty - \infty = 0$". Sai: $\lim \left(\sqrt{n^2 + 6n} - n\right) = 3$ chứ không phải $0$. (2) Dùng công thức $S = \dfrac{u_1}{1 - q}$ khi $|q| \geq 1$. Công thức chỉ đúng khi $|q| < 1$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tính $\lim \dfrac{4n - 1}{2n + 3}$.`,
      options: [r`$0$`, r`$2$`, r`$4$`, r`$-\dfrac{1}{3}$`],
      answer: 1,
      steps: [
        r`Chia cả tử và mẫu cho $n$: $\dfrac{4n - 1}{2n + 3} = \dfrac{4 - \dfrac{1}{n}}{2 + \dfrac{3}{n}}$.`,
        r`Vì $\lim \dfrac{1}{n} = 0$ nên tử dần tới $4$, mẫu dần tới $2$.`,
        r`Vậy giới hạn bằng $\dfrac{4}{2} = 2$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tính $\lim \dfrac{3^n - 4^{n+1}}{4^n + 2^n}$.`,
      options: [r`$-1$`, r`$\dfrac{3}{4}$`, r`$-4$`, r`$4$`],
      answer: 2,
      steps: [
        r`Viết $4^{n+1} = 4 \cdot 4^n$. Cơ số lớn nhất là $4$, nên chia cả tử và mẫu cho $4^n$.`,
        r`$\dfrac{3^n - 4 \cdot 4^n}{4^n + 2^n} = \dfrac{\left(\dfrac{3}{4}\right)^n - 4}{1 + \left(\dfrac{1}{2}\right)^n}$.`,
        r`Vì $\lim \left(\dfrac{3}{4}\right)^n = 0$ và $\lim \left(\dfrac{1}{2}\right)^n = 0$ nên tử dần tới $-4$, mẫu dần tới $1$.`,
        r`Vậy giới hạn bằng $-4$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét tính đúng sai của các khẳng định sau.`,
      statements: [
        { text: r`$\lim (0{,}8)^n = 0$.`, answer: true, explain: r`Vì $|0{,}8| < 1$ nên $\lim (0{,}8)^n = 0$.` },
        {
          text: r`$\lim \dfrac{n^2 - 3n}{2n^2 + 1} = -3$.`,
          answer: false,
          steps: [
            r`Chia cả tử và mẫu cho $n^2$: $\dfrac{n^2 - 3n}{2n^2 + 1} = \dfrac{1 - \dfrac{3}{n}}{2 + \dfrac{1}{n^2}}$.`,
            r`Tử dần tới $1$, mẫu dần tới $2$.`,
            r`Giới hạn bằng $\dfrac{1}{2}$, không phải $-3$. Khẳng định sai.`,
          ],
        },
        {
          text: r`$\lim \dfrac{5n + 2}{n^2 + 1} = 0$.`,
          answer: true,
          steps: [
            r`Chia cả tử và mẫu cho $n^2$: $\dfrac{5n + 2}{n^2 + 1} = \dfrac{\dfrac{5}{n} + \dfrac{2}{n^2}}{1 + \dfrac{1}{n^2}}$.`,
            r`Tử dần tới $0$, mẫu dần tới $1$.`,
            r`Giới hạn bằng $\dfrac{0}{1} = 0$. Khẳng định đúng.`,
          ],
        },
        {
          text: r`$\lim \left(\sqrt{4n^2 + n} - 2n\right) = 0$.`,
          answer: false,
          steps: [
            r`Nhân liên hợp: $\sqrt{4n^2 + n} - 2n = \dfrac{(4n^2 + n) - 4n^2}{\sqrt{4n^2 + n} + 2n} = \dfrac{n}{\sqrt{4n^2 + n} + 2n}$.`,
            r`Chia cả tử và mẫu cho $n$: $\dfrac{1}{\sqrt{4 + \dfrac{1}{n}} + 2}$.`,
            r`Khi $n \to +\infty$, mẫu dần tới $\sqrt{4} + 2 = 4$.`,
            r`Giới hạn bằng $\dfrac{1}{4}$, không phải $0$. Khẳng định sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Tính $\lim \dfrac{n^3 - 2n}{n^2 + 5}$.`,
      options: [r`$1$`, r`$0$`, r`$-\dfrac{2}{5}$`, r`$+\infty$`],
      answer: 3,
      steps: [
        r`Chia cả tử và mẫu cho $n^2$: $\dfrac{n^3 - 2n}{n^2 + 5} = \dfrac{n - \dfrac{2}{n}}{1 + \dfrac{5}{n^2}}$.`,
        r`Viết lại thành tích: $\left(n - \dfrac{2}{n}\right) \cdot \dfrac{1}{1 + \dfrac{5}{n^2}}$.`,
        r`$\lim \left(n - \dfrac{2}{n}\right) = +\infty$ và $\lim \dfrac{1}{1 + \dfrac{5}{n^2}} = 1 > 0$.`,
        r`Vậy giới hạn bằng $+\infty$.`,
      ],
    },
    {
      kind: "short",
      q: r`Tính tổng $S = 9 - 3 + 1 - \dfrac{1}{3} + \dfrac{1}{9} - \ldots$ (tổng của một cấp số nhân lùi vô hạn).`,
      answer: "6,75",
      steps: [
        r`Số hạng đầu $u_1 = 9$. Công bội $q = \dfrac{-3}{9} = -\dfrac{1}{3}$.`,
        r`Vì $|q| = \dfrac{1}{3} < 1$ nên dùng được công thức $S = \dfrac{u_1}{1 - q}$.`,
        r`$S = \dfrac{9}{1 + \dfrac{1}{3}} = \dfrac{9}{\dfrac{4}{3}} = \dfrac{27}{4}$.`,
        r`Vậy $S = 6{,}75$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một quả bóng được thả rơi từ độ cao $6$ m xuống sàn. Sau mỗi lần chạm sàn, bóng nảy lên đến độ cao bằng $\dfrac{2}{3}$ độ cao của lần rơi ngay trước đó. Coi như bóng nảy mãi không dừng. Tính tổng quãng đường bóng đi được (tính cả lúc rơi xuống và lúc nảy lên), theo đơn vị mét.`,
      answer: "30",
      steps: [
        r`Lần rơi đầu tiên bóng đi $6$ m.`,
        r`Các độ cao bóng nảy lên lần lượt là $4$; $\dfrac{8}{3}$; $\dfrac{16}{9}$; ... Đây là cấp số nhân lùi vô hạn có $u_1 = 6 \cdot \dfrac{2}{3} = 4$ và $q = \dfrac{2}{3}$.`,
        r`Tổng các độ cao nảy lên: $\dfrac{4}{1 - \dfrac{2}{3}} = 12$ (m).`,
        r`Mỗi lần nảy, bóng đi lên rồi rơi xuống đúng độ cao đó, nên quãng đường của các lần nảy là $2 \cdot 12 = 24$ (m).`,
        r`Tổng quãng đường: $6 + 24 = 30$ (m).`,
      ],
    },
  ],
};
