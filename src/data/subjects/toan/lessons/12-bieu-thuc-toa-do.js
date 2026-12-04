// Toán 12, chương 2: Biểu thức toạ độ của các phép toán vectơ.
const r = String.raw;

export default {
  title: "Biểu thức toạ độ của các phép toán vectơ",
  goals: [
    r`Tính được tổng, hiệu, tích với một số, tích vô hướng, độ dài và góc của các vectơ bằng toạ độ.`,
    r`Tìm được khoảng cách giữa hai điểm, toạ độ trung điểm của đoạn thẳng và trọng tâm của tam giác.`,
    r`Dùng tích có hướng để tìm một vectơ vuông góc với hai vectơ cho trước, và giải được bài toán thực tế có gắn toạ độ.`,
  ],
  blocks: [
    { type: "heading", text: "Cộng, trừ, nhân với một số" },
    {
      type: "text",
      text: r`Khi đã có toạ độ, mọi phép toán vectơ trở thành phép tính trên các con số: làm riêng từng toạ độ, hoành độ với hoành độ, tung độ với tung độ, cao độ với cao độ.`,
    },
    {
      type: "key",
      title: "Tính theo từng toạ độ",
      text: r`Cho $\vec{a} = (a_1; a_2; a_3)$, $\vec{b} = (b_1; b_2; b_3)$ và số $k$. Khi đó $\vec{a} + \vec{b} = (a_1 + b_1; a_2 + b_2; a_3 + b_3)$, $\vec{a} - \vec{b} = (a_1 - b_1; a_2 - b_2; a_3 - b_3)$, $k\vec{a} = (ka_1; ka_2; ka_3)$. Với $\vec{b} \ne \vec{0}$: $\vec{a}$ cùng phương với $\vec{b}$ khi có số $k$ để $\vec{a} = k\vec{b}$.`,
    },
    {
      type: "example",
      q: r`Cho $\vec{a} = (2; -1; 3)$ và $\vec{b} = (1; 4; -2)$. Tìm toạ độ của vectơ $\vec{u} = 2\vec{a} - 3\vec{b}$.`,
      steps: [
        r`$2\vec{a} = (4; -2; 6)$.`,
        r`$3\vec{b} = (3; 12; -6)$.`,
        r`Trừ từng toạ độ: $\vec{u} = (4 - 3; -2 - 12; 6 - (-6))$.`,
        r`Vậy $\vec{u} = (1; -14; 12)$.`,
      ],
    },
    {
      type: "key",
      title: "Trung điểm và trọng tâm",
      text: r`Trung điểm $I$ của đoạn thẳng $AB$: $I\left(\dfrac{x_A + x_B}{2}; \dfrac{y_A + y_B}{2}; \dfrac{z_A + z_B}{2}\right)$. Trọng tâm $G$ của tam giác $ABC$: $G\left(\dfrac{x_A + x_B + x_C}{3}; \dfrac{y_A + y_B + y_C}{3}; \dfrac{z_A + z_B + z_C}{3}\right)$. Nói gọn: lấy trung bình cộng các toạ độ.`,
    },
    { type: "heading", text: "Tích vô hướng, độ dài, góc" },
    {
      type: "key",
      title: "Tích vô hướng và các hệ quả",
      text: r`$\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2 + a_3b_3$. Độ dài: $|\vec{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}$. Khoảng cách: $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$. Góc: $\cos(\vec{a}, \vec{b}) = \dfrac{\vec{a} \cdot \vec{b}}{|\vec{a}| \cdot |\vec{b}|}$ (với $\vec{a}, \vec{b} \ne \vec{0}$). Vuông góc: $\vec{a} \perp \vec{b} \Leftrightarrow a_1b_1 + a_2b_2 + a_3b_3 = 0$.`,
    },
    {
      type: "example",
      q: r`Cho tam giác $ABC$ với $A(1; 2; 0)$, $B(2; 2; 1)$, $C(1; 3; 1)$. Tính độ dài cạnh $AB$ và số đo góc $\widehat{BAC}$.`,
      steps: [
        r`Góc $\widehat{BAC}$ là góc giữa hai vectơ chung gốc $A$: $\overrightarrow{AB}$ và $\overrightarrow{AC}$.`,
        r`$\overrightarrow{AB} = (1; 0; 1)$, $\overrightarrow{AC} = (0; 1; 1)$.`,
        r`$AB = \sqrt{1^2 + 0^2 + 1^2} = \sqrt{2}$, $AC = \sqrt{0^2 + 1^2 + 1^2} = \sqrt{2}$.`,
        r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 1 \cdot 0 + 0 \cdot 1 + 1 \cdot 1 = 1$.`,
        r`$\cos\widehat{BAC} = \dfrac{1}{\sqrt{2} \cdot \sqrt{2}} = \dfrac{1}{2}$.`,
        r`Vậy $AB = \sqrt{2}$ và $\widehat{BAC} = 60^\circ$.`,
      ],
    },
    { type: "heading", text: "Tích có hướng: tìm vectơ vuông góc với hai vectơ" },
    {
      type: "text",
      text: r`Nhiều bài toán cần một vectơ vuông góc với cả hai vectơ cho trước (ở chương sau, đó là vectơ pháp tuyến của mặt phẳng). Tích có hướng cho ngay một vectơ như vậy.`,
    },
    {
      type: "key",
      title: "Tích có hướng",
      text: r`Tích có hướng của $\vec{a} = (a_1; a_2; a_3)$ và $\vec{b} = (b_1; b_2; b_3)$ là vectơ $[\vec{a}, \vec{b}] = (a_2b_3 - a_3b_2;\ a_3b_1 - a_1b_3;\ a_1b_2 - a_2b_1)$. Vectơ này vuông góc với cả $\vec{a}$ và $\vec{b}$. Nếu $\vec{a}$ và $\vec{b}$ cùng phương thì $[\vec{a}, \vec{b}] = \vec{0}$.`,
    },
    {
      type: "example",
      q: r`Tìm một vectơ vuông góc với cả hai vectơ $\vec{a} = (1; 2; -1)$ và $\vec{b} = (2; 0; 3)$.`,
      steps: [
        r`Tính $\vec{n} = [\vec{a}, \vec{b}]$ theo công thức, với $a_1 = 1, a_2 = 2, a_3 = -1$ và $b_1 = 2, b_2 = 0, b_3 = 3$.`,
        r`Toạ độ thứ nhất: $a_2b_3 - a_3b_2 = 2 \cdot 3 - (-1) \cdot 0 = 6$.`,
        r`Toạ độ thứ hai: $a_3b_1 - a_1b_3 = (-1) \cdot 2 - 1 \cdot 3 = -5$.`,
        r`Toạ độ thứ ba: $a_1b_2 - a_2b_1 = 1 \cdot 0 - 2 \cdot 2 = -4$.`,
        r`Thử lại: $\vec{n} \cdot \vec{a} = 6 - 10 + 4 = 0$ và $\vec{n} \cdot \vec{b} = 12 + 0 - 12 = 0$.`,
        r`Vậy $\vec{n} = (6; -5; -4)$ vuông góc với cả $\vec{a}$ và $\vec{b}$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: sai dấu ở toạ độ thứ hai của tích có hướng (viết nhầm thành $a_1b_3 - a_3b_1$). Luôn thử lại bằng tích vô hướng: kết quả phải cho $\vec{n} \cdot \vec{a} = 0$ và $\vec{n} \cdot \vec{b} = 0$.`,
    },
    { type: "heading", text: "Bài toán thực tế" },
    {
      type: "example",
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là kilômét), một máy bay đang bay thẳng đều. Lúc 9 giờ máy bay ở điểm $A(100; 50; 8)$, lúc 9 giờ 10 phút ở điểm $B(160; 130; 8)$. Tính tốc độ của máy bay và vị trí của nó lúc 9 giờ 20 phút.`,
      steps: [
        r`$\overrightarrow{AB} = (160 - 100; 130 - 50; 8 - 8) = (60; 80; 0)$.`,
        r`Quãng đường bay trong $10$ phút: $AB = \sqrt{60^2 + 80^2 + 0^2} = \sqrt{10\,000} = 100$ km.`,
        r`$10$ phút bằng $\dfrac{1}{6}$ giờ nên tốc độ là $100 : \dfrac{1}{6} = 600$ km/h.`,
        r`Bay thẳng đều nên trong $10$ phút tiếp theo máy bay dịch chuyển thêm đúng một vectơ $\overrightarrow{AB}$. Gọi $C$ là vị trí lúc 9 giờ 20 phút thì $\overrightarrow{BC} = \overrightarrow{AB}$.`,
        r`$C = (160 + 60; 130 + 80; 8 + 0) = (220; 210; 8)$.`,
        r`Vậy tốc độ của máy bay là $600$ km/h và lúc 9 giờ 20 phút nó ở điểm $C(220; 210; 8)$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong không gian $Oxyz$, cho $\vec{a} = (1; -2; 2)$ và $\vec{b} = (3; 0; -4)$. Tích vô hướng $\vec{a} \cdot \vec{b}$ bằng`,
      options: [r`$11$`, r`$5$`, r`$-5$`, r`$-11$`],
      answer: 2,
      steps: [
        r`Nhân từng cặp toạ độ tương ứng rồi cộng lại.`,
        r`$\vec{a} \cdot \vec{b} = 1 \cdot 3 + (-2) \cdot 0 + 2 \cdot (-4)$.`,
        r`$= 3 + 0 - 8 = -5$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong không gian $Oxyz$, cho $\vec{a} = (1; 1; 0)$ và $\vec{b} = (0; 1; 2)$. Tích có hướng $[\vec{a}, \vec{b}]$ là vectơ nào dưới đây?`,
      options: [r`$(2; 2; 1)$`, r`$(0; 1; 0)$`, r`$(-2; 2; -1)$`, r`$(2; -2; 1)$`],
      answer: 3,
      steps: [
        r`Toạ độ thứ nhất: $a_2b_3 - a_3b_2 = 1 \cdot 2 - 0 \cdot 1 = 2$.`,
        r`Toạ độ thứ hai: $a_3b_1 - a_1b_3 = 0 \cdot 0 - 1 \cdot 2 = -2$.`,
        r`Toạ độ thứ ba: $a_1b_2 - a_2b_1 = 1 \cdot 1 - 1 \cdot 0 = 1$.`,
        r`Vậy $[\vec{a}, \vec{b}] = (2; -2; 1)$. Thử lại: $2 - 2 + 0 = 0$ và $0 - 2 + 2 = 0$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong không gian $Oxyz$, cho ba điểm $A(1; -1; 2)$, $B(3; 1; 1)$, $C(2; -1; 4)$.`,
      statements: [
        {
          text: r`$\overrightarrow{AB} = (2; 2; -1)$.`,
          answer: true,
          explain: r`$\overrightarrow{AB} = (3 - 1; 1 - (-1); 1 - 2) = (2; 2; -1)$.`,
        },
        {
          text: r`Độ dài đoạn thẳng $AB$ bằng $9$.`,
          answer: false,
          steps: [
            r`$\overrightarrow{AB} = (2; 2; -1)$.`,
            r`$AB = \sqrt{2^2 + 2^2 + (-1)^2} = \sqrt{9}$.`,
            r`$AB = 3$, không phải $9$ (quên lấy căn). Mệnh đề sai.`,
          ],
        },
        {
          text: r`Tam giác $ABC$ vuông tại $A$.`,
          answer: true,
          steps: [
            r`$\overrightarrow{AB} = (2; 2; -1)$, $\overrightarrow{AC} = (2 - 1; -1 + 1; 4 - 2) = (1; 0; 2)$.`,
            r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 2 \cdot 1 + 2 \cdot 0 + (-1) \cdot 2 = 0$.`,
            r`Vậy $AB \perp AC$: tam giác $ABC$ vuông tại $A$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Diện tích tam giác $ABC$ bằng $3\sqrt{5}$.`,
          answer: false,
          steps: [
            r`Tam giác vuông tại $A$ nên diện tích bằng $\dfrac{1}{2} \cdot AB \cdot AC$.`,
            r`$AB = 3$ và $AC = \sqrt{1^2 + 0^2 + 2^2} = \sqrt{5}$.`,
            r`Diện tích bằng $\dfrac{1}{2} \cdot 3 \cdot \sqrt{5} = \dfrac{3\sqrt{5}}{2}$, không phải $3\sqrt{5}$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(5; 1; -2)$. Điểm $M(m; 0; 0)$ trên trục $Ox$ cách đều hai điểm $A$ và $B$. Tìm $m$.`,
      answer: "2",
      steps: [
        r`$MA^2 = (m - 1)^2 + 2^2 + 3^2 = m^2 - 2m + 14$.`,
        r`$MB^2 = (m - 5)^2 + 1^2 + (-2)^2 = m^2 - 10m + 30$.`,
        r`$MA = MB \Leftrightarrow m^2 - 2m + 14 = m^2 - 10m + 30$.`,
        r`$\Leftrightarrow 8m = 16 \Leftrightarrow m = 2$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vật đứng yên dưới tác dụng của ba lực $\overrightarrow{F_1}, \overrightarrow{F_2}, \overrightarrow{F_3}$. Trong hệ trục $Oxyz$ (đơn vị trên mỗi trục là niutơn), $\overrightarrow{F_1} = (3; -2; 1)$ và $\overrightarrow{F_2} = (-1; 5; 2)$. Độ lớn của lực $\overrightarrow{F_3}$ bằng bao nhiêu niutơn? Làm tròn kết quả đến hàng phần mười.`,
      answer: "4,7",
      steps: [
        r`Vật đứng yên nên $\overrightarrow{F_1} + \overrightarrow{F_2} + \overrightarrow{F_3} = \vec{0}$, tức $\overrightarrow{F_3} = -(\overrightarrow{F_1} + \overrightarrow{F_2})$.`,
        r`$\overrightarrow{F_1} + \overrightarrow{F_2} = (3 - 1; -2 + 5; 1 + 2) = (2; 3; 3)$.`,
        r`$\overrightarrow{F_3} = (-2; -3; -3)$.`,
        r`$|\overrightarrow{F_3}| = \sqrt{(-2)^2 + (-3)^2 + (-3)^2} = \sqrt{22} \approx 4{,}69$.`,
        r`Làm tròn đến hàng phần mười: $4{,}7$ N.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một flycam bay thẳng đều ở độ cao không đổi. Chọn hệ trục $Oxyz$ có gốc $O$ là vị trí người điều khiển trên mặt đất, mặt phẳng $(Oxy)$ là mặt đất, trục $Oz$ hướng thẳng lên trên, đơn vị trên mỗi trục là mét. Flycam bay từ điểm $A(20; -10; 30)$ đến điểm $B(50; 30; 30)$ hết $10$ giây, rồi bay tiếp theo hướng cũ với tốc độ cũ.`,
      statements: [
        {
          text: r`$\overrightarrow{AB} = (-30; -40; 0)$.`,
          answer: false,
          explain: r`Lấy toạ độ $B$ trừ toạ độ $A$: $\overrightarrow{AB} = (50 - 20; 30 - (-10); 30 - 30) = (30; 40; 0)$. Vectơ $(-30; -40; 0)$ là $\overrightarrow{BA}$.`,
        },
        {
          text: r`Tốc độ của flycam là $5$ m/s.`,
          answer: true,
          steps: [
            r`$\overrightarrow{AB} = (30; 40; 0)$.`,
            r`$AB = \sqrt{30^2 + 40^2 + 0^2} = \sqrt{2500} = 50$ m.`,
            r`Tốc độ: $50 : 10 = 5$ m/s. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Sau khi qua $B$ được $10$ giây, flycam ở điểm $C(80; 70; 30)$.`,
          answer: true,
          steps: [
            r`Hướng và tốc độ không đổi nên trong $10$ giây tiếp theo flycam dịch chuyển thêm đúng vectơ $\overrightarrow{AB}$: $\overrightarrow{BC} = \overrightarrow{AB} = (30; 40; 0)$.`,
            r`$C = (50 + 30; 30 + 40; 30 + 0)$.`,
            r`$C(80; 70; 30)$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Bộ điều khiển chỉ giữ được tín hiệu khi flycam cách người điều khiển không quá $100$ m. Khi ở điểm $C$ nói trên, flycam vẫn còn tín hiệu.`,
          answer: false,
          steps: [
            r`Người điều khiển ở $O(0; 0; 0)$, flycam ở $C(80; 70; 30)$.`,
            r`$OC = \sqrt{80^2 + 70^2 + 30^2} = \sqrt{12\,200}$.`,
            r`$OC \approx 110{,}5$ m, lớn hơn $100$ m.`,
            r`Flycam đã ra ngoài tầm điều khiển. Mệnh đề sai.`,
          ],
        },
      ],
    },
  ],
};
