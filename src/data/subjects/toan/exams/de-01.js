// Đề luyện thi tốt nghiệp THPT môn Toán, số 1. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

export default {
  part1: [
    {
      q: r`Họ nguyên hàm của hàm số $f(x) = 3x^2 + 2x$ là`,
      options: [r`$x^3 + x^2 + C$`, r`$6x + 2 + C$`, r`$3x^3 + 2x^2 + C$`, r`$x^3 + 2x^2 + C$`],
      answer: 0,
      explain: r`$\int (3x^2 + 2x)\,dx = x^3 + x^2 + C$.`,
    },
    {
      q: r`Hàm số $y = x^3 - 3x + 1$ nghịch biến trên khoảng nào dưới đây?`,
      options: [r`$(-\infty; -1)$`, r`$(1; +\infty)$`, r`$(-1; 1)$`, r`$(-\infty; +\infty)$`],
      answer: 2,
      explain: r`$y' = 3x^2 - 3 < 0 \Leftrightarrow -1 < x < 1$.`,
    },
    {
      q: r`Tiệm cận đứng của đồ thị hàm số $y = \dfrac{2x + 1}{x - 3}$ là đường thẳng`,
      options: [r`$y = 2$`, r`$x = 3$`, r`$x = -\dfrac{1}{2}$`, r`$y = 3$`],
      answer: 1,
      explain: r`$\lim\limits_{x \to 3^+} y = +\infty$ nên $x = 3$ là tiệm cận đứng.`,
    },
    {
      q: r`Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và công sai $d = 3$. Số hạng $u_{10}$ bằng`,
      options: [r`$32$`, r`$30$`, r`$27$`, r`$29$`],
      answer: 3,
      explain: r`$u_{10} = u_1 + 9d = 2 + 27 = 29$.`,
    },
    {
      q: r`Nghiệm của phương trình $\log_2 (x - 1) = 3$ là`,
      options: [r`$x = 7$`, r`$x = 9$`, r`$x = 10$`, r`$x = 8$`],
      answer: 1,
      explain: r`$x - 1 = 2^3 = 8$ nên $x = 9$.`,
    },
    {
      q: r`Trong không gian $Oxyz$, một vectơ pháp tuyến của mặt phẳng $(P)\colon 2x - y + 3z - 5 = 0$ là`,
      options: [r`$\vec{n} = (2; 1; 3)$`, r`$\vec{n} = (2; -1; -5)$`, r`$\vec{n} = (2; -1; 3)$`, r`$\vec{n} = (-1; 3; -5)$`],
      answer: 2,
      explain: r`Mặt phẳng $Ax + By + Cz + D = 0$ có vectơ pháp tuyến $(A; B; C) = (2; -1; 3)$.`,
    },
    {
      q: r`Trong không gian $Oxyz$, mặt cầu $(S)\colon (x - 1)^2 + (y + 2)^2 + z^2 = 9$ có tâm $I$ và bán kính $R$ là`,
      options: [
        r`$I(1; -2; 0),\ R = 3$`,
        r`$I(-1; 2; 0),\ R = 3$`,
        r`$I(1; -2; 0),\ R = 9$`,
        r`$I(-1; 2; 0),\ R = 9$`,
      ],
      answer: 0,
      explain: r`Mặt cầu $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$ có tâm $(a; b; c)$, ở đây $R^2 = 9$ nên $R = 3$.`,
    },
    {
      q: r`Biết $\displaystyle\int_0^2 f(x)\,dx = 3$ và $\displaystyle\int_0^2 g(x)\,dx = -1$. Giá trị của $\displaystyle\int_0^2 \big[2f(x) - g(x)\big]\,dx$ bằng`,
      options: [r`$5$`, r`$4$`, r`$7$`, r`$2$`],
      answer: 2,
      explain: r`$2 \cdot 3 - (-1) = 7$.`,
    },
    {
      q: r`Tập nghiệm của bất phương trình $2^x > 8$ là`,
      options: [r`$(-\infty; 3)$`, r`$(4; +\infty)$`, r`$[3; +\infty)$`, r`$(3; +\infty)$`],
      answer: 3,
      explain: r`$2^x > 2^3 \Leftrightarrow x > 3$ (cơ số $2 > 1$).`,
    },
    {
      q: r`Điểm kiểm tra của một lớp được ghép thành các nhóm $[40; 50)$, $[50; 60)$, $[60; 70)$, $[70; 80)$, $[80; 90)$, nhóm nào cũng có học sinh. Khoảng biến thiên của mẫu số liệu ghép nhóm này là`,
      options: [r`$10$`, r`$50$`, r`$40$`, r`$90$`],
      answer: 1,
      explain: r`Khoảng biến thiên $R = 90 - 40 = 50$ (đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu).`,
    },
    {
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$, $SA$ vuông góc với mặt phẳng đáy và $SA = 3a$. Thể tích khối chóp $S.ABCD$ bằng`,
      options: [r`$a^3$`, r`$3a^3$`, r`$\dfrac{a^3}{3}$`, r`$\dfrac{3a^3}{2}$`],
      answer: 0,
      explain: r`$V = \dfrac{1}{3} \cdot a^2 \cdot 3a = a^3$.`,
    },
    {
      q: r`Giá trị nhỏ nhất của hàm số $y = x^3 - 3x^2 + 2$ trên đoạn $[0; 3]$ bằng`,
      options: [r`$2$`, r`$0$`, r`$-4$`, r`$-2$`],
      answer: 3,
      explain: r`$y' = 3x^2 - 6x = 0 \Leftrightarrow x = 0$ hoặc $x = 2$. Ta có $y(0) = 2$, $y(2) = -2$, $y(3) = 2$ nên giá trị nhỏ nhất là $-2$.`,
    },
  ],

  part2: [
    {
      q: r`Cho hàm số $f(x) = \dfrac{x^2 - x + 1}{x - 1}$.`,
      statements: [
        {
          text: r`$f'(x) = \dfrac{x^2 - 2x}{(x - 1)^2}$ với mọi $x \ne 1$.`,
          answer: true,
          explain: r`$f(x) = x + \dfrac{1}{x - 1}$ nên $f'(x) = 1 - \dfrac{1}{(x - 1)^2} = \dfrac{x^2 - 2x}{(x - 1)^2}$.`,
        },
        {
          text: r`Hàm số đồng biến trên khoảng $(0; 2)$.`,
          answer: false,
          explain: r`Trên $(0; 1)$ và $(1; 2)$ ta có $f'(x) < 0$ nên hàm số nghịch biến trên từng khoảng đó; hơn nữa hàm số không xác định tại $x = 1$.`,
        },
        {
          text: r`Giá trị cực tiểu của hàm số bằng $3$.`,
          answer: true,
          explain: r`$f'$ đổi dấu từ âm sang dương tại $x = 2$ nên hàm số đạt cực tiểu tại $x = 2$, $f(2) = 3$.`,
        },
        {
          text: r`Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = x + 1$.`,
          answer: false,
          explain: r`$f(x) = x + \dfrac{1}{x - 1}$ và $\dfrac{1}{x - 1} \to 0$ khi $x \to \pm\infty$, nên tiệm cận xiên là $y = x$.`,
        },
      ],
    },
    {
      q: r`Một ô tô đang chạy với vận tốc $20$ m/s thì người lái đạp phanh. Từ lúc đó ô tô chuyển động chậm dần đều với vận tốc $v(t) = 20 - 4t$ (m/s), trong đó $t$ là thời gian tính bằng giây kể từ lúc đạp phanh.`,
      statements: [
        {
          text: r`Ô tô dừng hẳn sau $5$ giây kể từ lúc đạp phanh.`,
          answer: true,
          explain: r`$v(t) = 0 \Leftrightarrow t = 5$.`,
        },
        {
          text: r`Quãng đường ô tô đi được sau $t$ giây ($0 \le t \le 5$) kể từ lúc đạp phanh là $s(t) = 20t - 2t^2$ (m).`,
          answer: true,
          explain: r`$s(t) = \displaystyle\int_0^t (20 - 4u)\,du = 20t - 2t^2$.`,
        },
        {
          text: r`Từ lúc đạp phanh đến khi dừng hẳn, ô tô đi được $50$ m.`,
          answer: true,
          explain: r`$s(5) = 100 - 50 = 50$ (m).`,
        },
        {
          text: r`Trong $2$ giây cuối cùng trước khi dừng hẳn, ô tô đi được $10$ m.`,
          answer: false,
          explain: r`$\displaystyle\int_3^5 (20 - 4t)\,dt = s(5) - s(3) = 50 - 42 = 8$ (m).`,
        },
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho hai điểm $A(1; 0; 2)$, $B(3; 2; 0)$ và mặt phẳng $(P)\colon x + y - z - 3 = 0$.`,
      statements: [
        {
          text: r`$\overrightarrow{AB} = (2; 2; -2)$.`,
          answer: true,
          explain: r`$\overrightarrow{AB} = (3 - 1; 2 - 0; 0 - 2) = (2; 2; -2)$.`,
        },
        {
          text: r`Đường thẳng $AB$ song song với mặt phẳng $(P)$.`,
          answer: false,
          explain: r`$\overrightarrow{AB} = 2(1; 1; -1)$ cùng phương với vectơ pháp tuyến $\vec{n} = (1; 1; -1)$ của $(P)$, nên $AB$ vuông góc với $(P)$.`,
        },
        {
          text: r`Khoảng cách từ điểm $A$ đến mặt phẳng $(P)$ bằng $\dfrac{4\sqrt{3}}{3}$.`,
          answer: true,
          explain: r`$d(A, (P)) = \dfrac{|1 + 0 - 2 - 3|}{\sqrt{1 + 1 + 1}} = \dfrac{4}{\sqrt{3}} = \dfrac{4\sqrt{3}}{3}$.`,
        },
        {
          text: r`Mặt cầu đường kính $AB$ có phương trình $(x - 2)^2 + (y - 1)^2 + (z - 1)^2 = 12$.`,
          answer: false,
          explain: r`Tâm là trung điểm $I(2; 1; 1)$ của $AB$, bán kính $R = \dfrac{AB}{2} = \dfrac{2\sqrt{3}}{2} = \sqrt{3}$, nên vế phải là $R^2 = 3$.`,
        },
      ],
    },
    {
      q: r`Một nhà máy có hai dây chuyền I và II, lần lượt làm ra $60\%$ và $40\%$ tổng số sản phẩm. Tỉ lệ phế phẩm của dây chuyền I là $2\%$, của dây chuyền II là $3\%$. Chọn ngẫu nhiên một sản phẩm của nhà máy.`,
      statements: [
        {
          text: r`Xác suất để sản phẩm được chọn do dây chuyền II làm ra là $0{,}4$.`,
          answer: true,
          explain: r`Dây chuyền II làm ra $40\%$ tổng số sản phẩm.`,
        },
        {
          text: r`Biết sản phẩm được chọn do dây chuyền I làm ra, xác suất để nó là phế phẩm bằng $0{,}02$.`,
          answer: true,
          explain: r`Đây chính là tỉ lệ phế phẩm $2\%$ của dây chuyền I.`,
        },
        {
          text: r`Xác suất để sản phẩm được chọn là phế phẩm bằng $0{,}025$.`,
          answer: false,
          explain: r`Theo công thức xác suất toàn phần: $0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}03 = 0{,}024$.`,
        },
        {
          text: r`Biết sản phẩm được chọn là phế phẩm, xác suất để nó do dây chuyền I làm ra bằng $0{,}5$.`,
          answer: true,
          explain: r`Theo công thức Bayes: $\dfrac{0{,}6 \cdot 0{,}02}{0{,}024} = \dfrac{0{,}012}{0{,}024} = 0{,}5$.`,
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2$, $SA$ vuông góc với mặt phẳng đáy và $SA = 2$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(SBD)$ (làm tròn kết quả đến hàng phần trăm).`,
      answer: "1,15",
      explain: r`Gọi $O$ là tâm đáy, $AO = \sqrt{2}$. Kẻ $AH \perp SO$ thì $AH \perp (SBD)$ và $AH = \dfrac{SA \cdot AO}{\sqrt{SA^2 + AO^2}} = \dfrac{2\sqrt{2}}{\sqrt{6}} = \dfrac{2}{\sqrt{3}} \approx 1{,}15$.`,
    },
    {
      q: r`Từ một tấm bìa hình vuông cạnh $12$ cm, bạn Lan cắt bỏ ở bốn góc bốn hình vuông bằng nhau rồi gấp lên thành một chiếc hộp không nắp. Thể tích lớn nhất của chiếc hộp là bao nhiêu centimét khối?`,
      answer: "128",
      steps: [
        r`Gọi cạnh hình vuông cắt bỏ là $x$ (cm), điều kiện $0 < x < 6$.`,
        r`Hộp có đáy là hình vuông cạnh $12 - 2x$ và chiều cao $x$, nên $V(x) = x(12 - 2x)^2$.`,
        r`Tính đạo hàm: $V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x)$.`,
        r`Trên $(0; 6)$: $V'(x) = 0 \Leftrightarrow x = 2$. $V'$ đổi dấu từ dương sang âm tại $x = 2$ nên $V$ đạt giá trị lớn nhất tại đó.`,
        r`$V(2) = 2 \cdot 8^2 = 128$ (cm³).`,
      ],
    },
    {
      q: r`Một cổng chào có dạng hình parabol, cao $4$ m và hai chân cổng cách nhau $4$ m. Diện tích phần mặt phẳng nằm trong cổng là bao nhiêu mét vuông (làm tròn kết quả đến hàng phần mười)?`,
      answer: "10,7",
      explain: r`Chọn hệ trục có gốc tại trung điểm hai chân cổng: parabol $y = 4 - x^2$ với $-2 \le x \le 2$. $S = \displaystyle\int_{-2}^{2} (4 - x^2)\,dx = \dfrac{32}{3} \approx 10{,}7$.`,
    },
    {
      q: r`Một hộp có $5$ viên bi đỏ và $4$ viên bi xanh. Lấy ngẫu nhiên đồng thời $3$ viên bi. Xác suất để lấy được đúng $2$ viên bi đỏ là bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,
      answer: "0,48",
      explain: r`$P = \dfrac{C_5^2 \cdot C_4^1}{C_9^3} = \dfrac{10 \cdot 4}{84} = \dfrac{10}{21} \approx 0{,}48$.`,
    },
    {
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là kilômét), một trạm phát sóng đặt tại gốc toạ độ $O$ và phủ sóng trong phạm vi $5$ km. Một flycam bay theo đường thẳng đi qua điểm $A(-5; -1; 3)$ và có vectơ chỉ phương $\vec{u} = (1; 1; 0)$. Đoạn đường flycam bay trong vùng phủ sóng dài bao nhiêu kilômét (làm tròn kết quả đến hàng phần mười)?`,
      answer: "5,7",
      explain: r`Điểm trên đường bay: $M(-5 + t; -1 + t; 3)$. $OM \le 5 \Leftrightarrow (t - 5)^2 + (t - 1)^2 + 9 \le 25 \Leftrightarrow t^2 - 6t + 5 \le 0 \Leftrightarrow 1 \le t \le 5$. Hai đầu mút là $(-4; 0; 3)$ và $(0; 4; 3)$, cách nhau $4\sqrt{2} \approx 5{,}7$.`,
    },
    {
      q: r`Thời gian đi từ nhà đến trường của $20$ học sinh được cho trong bảng dưới. Độ lệch chuẩn của mẫu số liệu ghép nhóm này là bao nhiêu phút (làm tròn kết quả đến hàng phần mười)?`,
      table: {
        head: ["Thời gian (phút)", r`$[20; 30)$`, r`$[30; 40)$`, r`$[40; 50)$`, r`$[50; 60)$`, r`$[60; 70)$`],
        rows: [["Số học sinh", "2", "5", "8", "4", "1"]],
      },
      answer: "10,1",
      explain: r`Giá trị đại diện: $25, 35, 45, 55, 65$. Số trung bình $\bar{x} = \dfrac{2 \cdot 25 + 5 \cdot 35 + 8 \cdot 45 + 4 \cdot 55 + 65}{20} = 43{,}5$. Phương sai $s^2 = \dfrac{2 \cdot 18{,}5^2 + 5 \cdot 8{,}5^2 + 8 \cdot 1{,}5^2 + 4 \cdot 11{,}5^2 + 21{,}5^2}{20} = 102{,}75$, nên $s = \sqrt{102{,}75} \approx 10{,}1$.`,
    },
  ],
};
