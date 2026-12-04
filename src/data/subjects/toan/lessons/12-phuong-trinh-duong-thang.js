// Toán 12, chương 5: Phương trình đường thẳng trong không gian.
const r = String.raw;

export default {
  title: "Phương trình đường thẳng trong không gian",
  goals: [
    r`Viết được phương trình tham số và phương trình chính tắc của đường thẳng.`,
    r`Xét được vị trí tương đối của hai đường thẳng.`,
    r`Tìm được giao điểm của đường thẳng và mặt phẳng.`,
  ],
  blocks: [
    { type: "heading", text: "Vectơ chỉ phương" },
    {
      type: "text",
      text: r`Một chiếc máy bay bay thẳng: ta biết nó đang ở đâu và bay theo hướng nào thì biết được cả đường bay. Đường thẳng trong không gian cũng vậy: chỉ cần một điểm và một hướng.`,
    },
    {
      type: "key",
      title: "Vectơ chỉ phương",
      text: r`Vectơ $\vec{u} \ne \vec{0}$ có giá song song hoặc trùng với đường thẳng $d$ gọi là một vectơ chỉ phương của $d$. Nếu $\vec{u}$ là vectơ chỉ phương thì $k\vec{u}$ (với $k \ne 0$) cũng là vectơ chỉ phương của $d$.`,
    },
    { type: "heading", text: "Phương trình tham số và chính tắc" },
    {
      type: "key",
      title: "Phương trình tham số",
      text: r`Đường thẳng $d$ đi qua $M_0(x_0; y_0; z_0)$ và có vectơ chỉ phương $\vec{u} = (a; b; c)$ có phương trình tham số $\begin{cases} x = x_0 + at \\ y = y_0 + bt \\ z = z_0 + ct \end{cases}$ ($t \in \mathbb{R}$). Mỗi giá trị của $t$ cho một điểm trên $d$.`,
    },
    {
      type: "key",
      title: "Phương trình chính tắc",
      text: r`Nếu $a$, $b$, $c$ đều khác $0$ thì $d$ còn có phương trình chính tắc $\dfrac{x - x_0}{a} = \dfrac{y - y_0}{b} = \dfrac{z - z_0}{c}$.`,
    },
    {
      type: "text",
      text: r`Đường thẳng đi qua hai điểm $A$, $B$ nhận $\overrightarrow{AB}$ làm vectơ chỉ phương. Đường thẳng vuông góc với mặt phẳng $(P)$ nhận vectơ pháp tuyến của $(P)$ làm vectơ chỉ phương.`,
    },
    {
      type: "example",
      q: r`Viết phương trình tham số và phương trình chính tắc của đường thẳng đi qua hai điểm $A(1; -2; 3)$ và $B(3; 1; -1)$.`,
      steps: [
        r`Vectơ chỉ phương: $\overrightarrow{AB} = (3 - 1; 1 + 2; -1 - 3) = (2; 3; -4)$.`,
        r`Đường thẳng đi qua $A(1; -2; 3)$.`,
        r`Phương trình tham số: $\begin{cases} x = 1 + 2t \\ y = -2 + 3t \\ z = 3 - 4t \end{cases}$`,
        r`Thử lại: với $t = 1$ ta được $(3; 1; -1)$, đúng là điểm $B$.`,
        r`Phương trình chính tắc: $\dfrac{x - 1}{2} = \dfrac{y + 2}{3} = \dfrac{z - 3}{-4}$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: đọc sai dấu toạ độ điểm từ phương trình chính tắc. Với $\dfrac{x + 1}{2} = \dfrac{y - 3}{5} = \dfrac{z}{-1}$, đường thẳng đi qua điểm $(-1; 3; 0)$ chứ không phải $(1; -3; 0)$. Vectơ chỉ phương nằm ở mẫu: $(2; 5; -1)$.`,
    },
    { type: "heading", text: "Vị trí tương đối của hai đường thẳng" },
    {
      type: "text",
      text: r`Cho $d_1$ đi qua $M_1$, có vectơ chỉ phương $\vec{u}_1$ và $d_2$ đi qua $M_2$, có vectơ chỉ phương $\vec{u}_2$. Trong không gian, hai đường thẳng có bốn khả năng.`,
    },
    {
      type: "table",
      table: {
        head: [r`$\vec{u}_1$ và $\vec{u}_2$`, "Kiểm tra thêm", "Kết luận"],
        rows: [
          ["Cùng phương", r`$M_1$ thuộc $d_2$`, "Trùng nhau"],
          ["Cùng phương", r`$M_1$ không thuộc $d_2$`, "Song song"],
          ["Không cùng phương", "Hệ phương trình giao điểm có nghiệm", "Cắt nhau"],
          ["Không cùng phương", "Hệ phương trình giao điểm vô nghiệm", "Chéo nhau"],
        ],
      },
    },
    {
      type: "key",
      title: "Hai đường thẳng vuông góc",
      text: r`$d_1 \perp d_2$ khi và chỉ khi $\vec{u}_1 \cdot \vec{u}_2 = 0$. Hai đường thẳng vuông góc có thể cắt nhau hoặc chéo nhau.`,
    },
    {
      type: "example",
      q: r`Xét vị trí tương đối của $d_1$: $\begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3 + 2t \end{cases}$ và $d_2$: $\begin{cases} x = 1 + s \\ y = -1 + 2s \\ z = 6 - s \end{cases}$`,
      steps: [
        r`$\vec{u}_1 = (1; -1; 2)$, $\vec{u}_2 = (1; 2; -1)$. Vì $\dfrac{1}{1} \ne \dfrac{-1}{2}$ nên hai vectơ không cùng phương.`,
        r`Tìm điểm chung: cho hoành độ và tung độ bằng nhau: $1 + t = 1 + s$ và $2 - t = -1 + 2s$.`,
        r`Từ phương trình đầu: $t = s$. Thay vào phương trình sau: $2 - s = -1 + 2s \Leftrightarrow s = 1$, nên $t = 1$.`,
        r`Kiểm tra cao độ: $3 + 2 \cdot 1 = 5$ và $6 - 1 = 5$. Bằng nhau, nên hệ có nghiệm.`,
        r`Vậy $d_1$ và $d_2$ cắt nhau tại điểm $(2; 1; 5)$.`,
      ],
    },
    {
      type: "text",
      text: r`Nhớ dùng hai chữ tham số khác nhau ($t$ và $s$) cho hai đường thẳng. Nếu ở bước kiểm tra, phương trình thứ ba không thoả mãn thì hệ vô nghiệm và hai đường thẳng chéo nhau.`,
    },
    { type: "heading", text: "Giao điểm của đường thẳng và mặt phẳng" },
    {
      type: "list",
      items: [
        r`Viết đường thẳng ở dạng tham số.`,
        r`Thay $x$, $y$, $z$ theo $t$ vào phương trình mặt phẳng, được một phương trình ẩn $t$.`,
        r`Có đúng một nghiệm $t$: đường thẳng cắt mặt phẳng. Thay $t$ vào để tìm giao điểm.`,
        r`Vô nghiệm: đường thẳng song song với mặt phẳng. Đúng với mọi $t$: đường thẳng nằm trong mặt phẳng.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm giao điểm của đường thẳng $d$: $\begin{cases} x = 1 + 2t \\ y = -1 + t \\ z = 3 - t \end{cases}$ và mặt phẳng $(P)$: $x + 2y - z - 6 = 0$.`,
      steps: [
        r`Thay vào $(P)$: $(1 + 2t) + 2(-1 + t) - (3 - t) - 6 = 0$.`,
        r`Rút gọn: $5t - 10 = 0$.`,
        r`Suy ra $t = 2$.`,
        r`Thay $t = 2$ vào $d$: $x = 5$, $y = 1$, $z = 1$.`,
        r`Vậy $d$ cắt $(P)$ tại điểm $(5; 1; 1)$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đường thẳng $d$: $\dfrac{x - 2}{3} = \dfrac{y + 1}{-2} = \dfrac{z}{4}$ đi qua điểm nào dưới đây?`,
      options: [r`$M(-2; 1; 0)$`, r`$N(3; -2; 4)$`, r`$P(2; 1; 0)$`, r`$Q(2; -1; 0)$`],
      answer: 3,
      explain: r`Thay $Q(2; -1; 0)$: cả ba tỉ số đều bằng $0$ nên $Q$ thuộc $d$. Điểm $N(3; -2; 4)$ là toạ độ của vectơ chỉ phương, không phải điểm thuộc $d$: thay vào được $\dfrac{1}{3} \ne \dfrac{1}{2}$. Với $M$ và $P$, các tỉ số cũng không bằng nhau.`,
    },
    {
      kind: "choice",
      q: r`Đường thẳng đi qua $M(1; 0; -2)$ và vuông góc với mặt phẳng $(P)$: $2x - y + 3z - 1 = 0$ có phương trình tham số là`,
      options: [
        r`$\begin{cases} x = 2 + t \\ y = -1 \\ z = 3 - 2t \end{cases}$`,
        r`$\begin{cases} x = 1 + 2t \\ y = -t \\ z = -2 + 3t \end{cases}$`,
        r`$\begin{cases} x = 1 + 2t \\ y = t \\ z = -2 + 3t \end{cases}$`,
        r`$\begin{cases} x = -1 + 2t \\ y = -t \\ z = 2 + 3t \end{cases}$`,
      ],
      answer: 1,
      steps: [
        r`Đường thẳng vuông góc với $(P)$ nên nhận vectơ pháp tuyến $\vec{n} = (2; -1; 3)$ làm vectơ chỉ phương.`,
        r`Đường thẳng đi qua $M(1; 0; -2)$.`,
        r`Phương trình tham số: $x = 1 + 2t$, $y = -t$, $z = -2 + 3t$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hai đường thẳng $d_1$: $\begin{cases} x = 1 + 2t \\ y = -1 + t \\ z = 3 - t \end{cases}$ và $d_2$: $\dfrac{x - 3}{-4} = \dfrac{y}{-2} = \dfrac{z - 2}{2}$.`,
      statements: [
        {
          text: r`$\vec{u} = (2; 1; -1)$ là một vectơ chỉ phương của $d_1$.`,
          answer: true,
          explain: r`Đó là các hệ số của $t$ trong phương trình tham số của $d_1$.`,
        },
        {
          text: r`Điểm $N(5; 1; 2)$ thuộc $d_1$.`,
          answer: false,
          steps: [
            r`Từ $x = 5$: $1 + 2t = 5 \Leftrightarrow t = 2$.`,
            r`Với $t = 2$: $y = -1 + 2 = 1$ (khớp), $z = 3 - 2 = 1$.`,
            r`Cao độ của $N$ là $2 \ne 1$ nên $N$ không thuộc $d_1$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$d_1$ song song với $d_2$.`,
          answer: false,
          steps: [
            r`$d_2$ có vectơ chỉ phương $\vec{u}_2 = (-4; -2; 2) = -2 \cdot (2; 1; -1)$, cùng phương với vectơ chỉ phương của $d_1$.`,
            r`$d_2$ đi qua $M_2(3; 0; 2)$. Kiểm tra $M_2$ có thuộc $d_1$ không: $1 + 2t = 3 \Leftrightarrow t = 1$.`,
            r`Với $t = 1$: $y = -1 + 1 = 0$ và $z = 3 - 1 = 2$. Cả hai đều khớp, nên $M_2$ thuộc $d_1$.`,
            r`Vậy $d_1$ và $d_2$ trùng nhau, không phải song song. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$d_1$ vuông góc với đường thẳng $d_3$: $\begin{cases} x = t \\ y = 1 - 3t \\ z = 2 - t \end{cases}$`,
          answer: true,
          steps: [
            r`$\vec{u}_1 = (2; 1; -1)$ và $\vec{u}_3 = (1; -3; -1)$.`,
            r`$\vec{u}_1 \cdot \vec{u}_3 = 2 \cdot 1 + 1 \cdot (-3) + (-1) \cdot (-1) = 0$.`,
            r`Tích vô hướng bằng $0$ nên $d_1 \perp d_3$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Đường thẳng $d$: $\dfrac{x - 1}{2} = \dfrac{y + 2}{1} = \dfrac{z}{-1}$ cắt mặt phẳng $(P)$: $2x - y + z - 10 = 0$ tại điểm $M(a; b; c)$. Tính $a + b + c$.`,
      answer: "5",
      steps: [
        r`Dạng tham số của $d$: $x = 1 + 2t$, $y = -2 + t$, $z = -t$.`,
        r`Thay vào $(P)$: $2(1 + 2t) - (-2 + t) + (-t) - 10 = 0$.`,
        r`Rút gọn: $2t - 6 = 0 \Leftrightarrow t = 3$.`,
        r`Giao điểm: $M(7; 1; -3)$.`,
        r`Vậy $a + b + c = 7 + 1 - 3 = 5$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong không gian $Oxyz$, cho hai điểm $A(1; 2; -1)$, $B(3; 0; 1)$ và mặt phẳng $(P)$: $x - y + 2z - 3 = 0$.`,
      statements: [
        {
          text: r`$\vec{u} = (1; -1; 1)$ là một vectơ chỉ phương của đường thẳng $AB$.`,
          answer: true,
          explain: r`$\overrightarrow{AB} = (2; -2; 2) = 2 \cdot (1; -1; 1)$.`,
        },
        {
          text: r`Đường thẳng $AB$ có phương trình tham số $\begin{cases} x = 1 + t \\ y = 2 - t \\ z = -1 + t \end{cases}$`,
          answer: true,
          explain: r`Đường thẳng đi qua $A(1; 2; -1)$ và có vectơ chỉ phương $(1; -1; 1)$. Thử lại: $t = 2$ cho điểm $B(3; 0; 1)$.`,
        },
        {
          text: r`Đường thẳng $AB$ song song với $(P)$.`,
          answer: false,
          steps: [
            r`$(P)$ có vectơ pháp tuyến $\vec{n} = (1; -1; 2)$.`,
            r`$\vec{u} \cdot \vec{n} = 1 \cdot 1 + (-1) \cdot (-1) + 1 \cdot 2 = 4 \ne 0$.`,
            r`$\vec{u}$ không vuông góc với $\vec{n}$ nên $AB$ cắt $(P)$, không song song. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Đường thẳng $AB$ cắt $(P)$ tại điểm có hoành độ bằng $2$.`,
          answer: false,
          steps: [
            r`Thay $x = 1 + t$, $y = 2 - t$, $z = -1 + t$ vào $(P)$: $(1 + t) - (2 - t) + 2(-1 + t) - 3 = 0$.`,
            r`Rút gọn: $4t - 6 = 0 \Leftrightarrow t = 1{,}5$.`,
            r`Hoành độ giao điểm: $x = 1 + 1{,}5 = 2{,}5 \ne 2$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét), một flycam xuất phát từ điểm $A(1; 2; 0)$ và bay thẳng theo hướng của vectơ $\vec{u} = (2; 1; 2)$ với tốc độ không đổi $6$ m/s. Phía trước có một tấm lưới chắn phẳng nằm trong mặt phẳng $(P)$: $x + 2y + 2z - 85 = 0$. Sau bao nhiêu giây kể từ lúc xuất phát thì flycam chạm lưới?`,
      answer: "5",
      steps: [
        r`$|\vec{u}| = \sqrt{2^2 + 1^2 + 2^2} = 3$. Tốc độ $6$ m/s nên vectơ vận tốc là $\vec{v} = \dfrac{6}{3}\vec{u} = (4; 2; 4)$.`,
        r`Sau $t$ giây, flycam ở vị trí $(1 + 4t;\ 2 + 2t;\ 4t)$.`,
        r`Thay vào $(P)$: $(1 + 4t) + 2(2 + 2t) + 2 \cdot 4t - 85 = 0$.`,
        r`Rút gọn: $16t - 80 = 0 \Leftrightarrow t = 5$.`,
        r`Vậy flycam chạm lưới sau $5$ giây.`,
      ],
    },
  ],
};
