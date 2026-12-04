// Toán 11, chương 2: Cấp số cộng (định nghĩa, số hạng tổng quát, tổng n số hạng đầu, bài toán thực tế).
const r = String.raw;

export default {
  title: "Cấp số cộng",
  goals: [
    r`Nhận biết được cấp số cộng, tìm được số hạng đầu $u_1$ và công sai $d$.`,
    r`Dùng được công thức số hạng tổng quát và công thức tổng $n$ số hạng đầu.`,
    r`Giải được bài toán thực tế đưa về cấp số cộng (số ghế, tiền lương, xếp chồng).`,
  ],
  blocks: [
    { type: "heading", text: "Cấp số cộng là gì?" },
    {
      type: "text",
      text: r`Một hội trường có hàng ghế đầu gồm $12$ ghế, mỗi hàng sau nhiều hơn hàng ngay trước nó $2$ ghế. Số ghế của các hàng là $12, 14, 16, 18, \ldots$ Từ số thứ hai, mỗi số bằng số đứng trước cộng thêm đúng $2$. Dãy số như vậy gọi là cấp số cộng.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cấp số cộng là dãy số mà kể từ số hạng thứ hai, mỗi số hạng bằng số hạng đứng ngay trước nó cộng với một số không đổi $d$: $u_{n+1} = u_n + d$ với mọi $n \in \mathbb{N}^*$. Số $d$ gọi là công sai.`,
    },
    {
      type: "text",
      text: r`Muốn chứng minh $(u_n)$ là cấp số cộng, ta chỉ ra hiệu $u_{n+1} - u_n$ là một số không đổi (không phụ thuộc $n$). Số đó chính là $d$. Trong cấp số cộng, mỗi số hạng (trừ số hạng đầu và cuối) là trung bình cộng của hai số hạng kề nó: $u_k = \dfrac{u_{k-1} + u_{k+1}}{2}$.`,
    },
    {
      type: "example",
      q: r`Chứng minh dãy số $(u_n)$ với $u_n = 4n - 7$ là cấp số cộng. Tìm số hạng đầu và công sai.`,
      steps: [
        r`$u_{n+1} = 4(n + 1) - 7 = 4n - 3$.`,
        r`Xét hiệu: $u_{n+1} - u_n = (4n - 3) - (4n - 7) = 4$.`,
        r`Hiệu này không đổi với mọi $n$, nên $(u_n)$ là cấp số cộng với công sai $d = 4$.`,
        r`Số hạng đầu: $u_1 = 4 \cdot 1 - 7 = -3$.`,
        r`Vậy $(u_n)$ là cấp số cộng có $u_1 = -3$, $d = 4$.`,
      ],
    },
    { type: "heading", text: "Số hạng tổng quát" },
    {
      type: "text",
      text: r`Từ $u_1$ đi đến $u_n$ ta phải cộng $d$ đúng $n - 1$ lần: $u_2 = u_1 + d$, $u_3 = u_1 + 2d$, $u_4 = u_1 + 3d$, ...`,
    },
    {
      type: "key",
      title: "Công thức số hạng tổng quát",
      text: r`Cấp số cộng $(u_n)$ có số hạng đầu $u_1$ và công sai $d$ thì $u_n = u_1 + (n - 1)d$.`,
    },
    {
      type: "example",
      q: r`Cho cấp số cộng $(u_n)$ có $u_3 = 7$ và $u_{10} = 28$. Tìm $u_1$, $d$ và tính $u_{25}$.`,
      steps: [
        r`Viết theo $u_1$ và $d$: $u_3 = u_1 + 2d = 7$ và $u_{10} = u_1 + 9d = 28$.`,
        r`Trừ hai đẳng thức: $7d = 21$, suy ra $d = 3$.`,
        r`Thay lại: $u_1 = 7 - 2 \cdot 3 = 1$.`,
        r`$u_{25} = u_1 + 24d = 1 + 24 \cdot 3 = 73$.`,
        r`Vậy $u_1 = 1$, $d = 3$ và $u_{25} = 73$.`,
      ],
    },
    { type: "heading", text: "Tổng n số hạng đầu" },
    {
      type: "text",
      text: r`Đặt $S_n = u_1 + u_2 + \ldots + u_n$. Trong cấp số cộng, các cặp số hạng cách đều hai đầu có tổng bằng nhau: $u_1 + u_n = u_2 + u_{n-1} = u_3 + u_{n-2} = \ldots$ Viết tổng $S_n$ hai lần, một lần xuôi và một lần ngược, rồi cộng lại, ta được $n$ cặp, mỗi cặp có tổng $u_1 + u_n$. Vậy $2S_n = n(u_1 + u_n)$.`,
    },
    {
      type: "key",
      title: "Công thức tính tổng",
      text: r`$S_n = \dfrac{n(u_1 + u_n)}{2}$. Thay $u_n = u_1 + (n - 1)d$ ta có dạng thứ hai: $S_n = \dfrac{n\left[2u_1 + (n - 1)d\right]}{2}$. Dùng dạng thứ nhất khi biết số hạng cuối, dạng thứ hai khi biết $d$.`,
    },
    {
      type: "example",
      q: r`Hội trường ở đầu bài có $20$ hàng ghế: hàng đầu $12$ ghế, mỗi hàng sau nhiều hơn hàng ngay trước $2$ ghế. Hội trường có tất cả bao nhiêu ghế?`,
      steps: [
        r`Số ghế của các hàng lập thành cấp số cộng có $u_1 = 12$, $d = 2$.`,
        r`Hàng cuối: $u_{20} = 12 + 19 \cdot 2 = 50$ ghế.`,
        r`Tổng số ghế: $S_{20} = \dfrac{20(u_1 + u_{20})}{2} = \dfrac{20(12 + 50)}{2}$.`,
        r`$S_{20} = 10 \cdot 62 = 620$.`,
        r`Vậy hội trường có $620$ ghế.`,
      ],
    },
    {
      type: "example",
      q: r`Anh Minh kí hợp đồng làm việc với lương năm đầu là $120$ triệu đồng, mỗi năm sau lương tăng thêm $9$ triệu đồng so với năm ngay trước. Sau bao nhiêu năm làm việc thì tổng số lương anh nhận được là $1404$ triệu đồng?`,
      steps: [
        r`Lương các năm (triệu đồng) lập thành cấp số cộng có $u_1 = 120$, $d = 9$.`,
        r`Tổng lương sau $n$ năm: $S_n = \dfrac{n\left[2 \cdot 120 + (n - 1) \cdot 9\right]}{2} = \dfrac{n(9n + 231)}{2}$.`,
        r`Cho $S_n = 1404$: $9n^2 + 231n = 2808 \Leftrightarrow 3n^2 + 77n - 936 = 0$.`,
        r`$\Delta = 77^2 + 4 \cdot 3 \cdot 936 = 17161 = 131^2$, nên $n = \dfrac{-77 + 131}{6} = 9$ hoặc $n = \dfrac{-77 - 131}{6} < 0$ (loại).`,
        r`Vậy sau $9$ năm, tổng lương anh Minh nhận được là $1404$ triệu đồng.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: viết $u_n = u_1 + nd$ (đúng phải là $(n - 1)d$), và đếm thiếu số số hạng. Dãy $u_1, \ldots, u_n$ cách đều $d$ có số số hạng là $n = \dfrac{u_n - u_1}{d} + 1$. Ví dụ từ $5$ đến $92$ với $d = 3$ có $\dfrac{92 - 5}{3} + 1 = 30$ số hạng, không phải $29$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho cấp số cộng $(u_n)$ có $u_1 = -5$ và công sai $d = 3$. Số hạng $u_{12}$ bằng`,
      options: [r`$31$`, r`$28$`, r`$33$`, r`$25$`],
      answer: 1,
      steps: [
        r`Công thức: $u_n = u_1 + (n - 1)d$.`,
        r`$u_{12} = -5 + 11 \cdot 3 = -5 + 33$.`,
        r`Vậy $u_{12} = 28$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho cấp số cộng $(u_n)$ có $u_2 = 3$ và $u_7 = 23$. Tổng $10$ số hạng đầu của cấp số cộng bằng`,
      options: [r`$190$`, r`$150$`, r`$180$`, r`$170$`],
      answer: 3,
      steps: [
        r`$u_7 - u_2 = 5d = 23 - 3 = 20$, suy ra $d = 4$.`,
        r`$u_1 = u_2 - d = 3 - 4 = -1$.`,
        r`$S_{10} = \dfrac{10\left[2u_1 + 9d\right]}{2} = 5 \cdot (-2 + 36)$.`,
        r`Vậy $S_{10} = 5 \cdot 34 = 170$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho cấp số cộng $(u_n)$ có $u_5 = 18$ và $u_{12} = -10$. Gọi $S_n$ là tổng $n$ số hạng đầu.`,
      statements: [
        {
          text: r`Công sai của cấp số cộng là $d = 4$.`,
          answer: false,
          steps: [
            r`$u_{12} - u_5 = 7d$.`,
            r`$7d = -10 - 18 = -28$.`,
            r`Suy ra $d = -4$, không phải $4$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Số hạng đầu là $u_1 = 34$.`,
          answer: true,
          steps: [
            r`$u_5 = u_1 + 4d$ với $d = -4$.`,
            r`$u_1 = u_5 - 4d = 18 + 16$.`,
            r`Vậy $u_1 = 34$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Số $-62$ là số hạng thứ $25$ của cấp số cộng.`,
          answer: true,
          steps: [
            r`$u_n = 34 + (n - 1)(-4) = 38 - 4n$.`,
            r`Giải $38 - 4n = -62 \Leftrightarrow 4n = 100$.`,
            r`Suy ra $n = 25$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giá trị lớn nhất của $S_n$ bằng $162$.`,
          answer: true,
          steps: [
            r`$S_n$ còn tăng khi ta còn cộng thêm số hạng dương. Ta có $u_n = 38 - 4n > 0 \Leftrightarrow n < 9{,}5$.`,
            r`Vậy $u_1, \ldots, u_9$ dương ($u_9 = 2$), còn từ $u_{10} = -2$ trở đi các số hạng đều âm.`,
            r`Do đó $S_n$ lớn nhất khi $n = 9$.`,
            r`$S_9 = \dfrac{9(u_1 + u_9)}{2} = \dfrac{9(34 + 2)}{2} = 162$.`,
            r`Giá trị lớn nhất của $S_n$ là $162$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính tổng $S = 7 + 11 + 15 + \ldots + 99$ (các số hạng lập thành một cấp số cộng).`,
      answer: "1272",
      steps: [
        r`Cấp số cộng có $u_1 = 7$, $d = 4$, số hạng cuối $u_n = 99$.`,
        r`Số số hạng: $n = \dfrac{99 - 7}{4} + 1 = 24$.`,
        r`$S = \dfrac{n(u_1 + u_n)}{2} = \dfrac{24(7 + 99)}{2} = 12 \cdot 106$.`,
        r`Vậy $S = 1272$.`,
      ],
    },
    {
      kind: "short",
      q: r`Người ta xếp $216$ ống thép thành một chồng: hàng trên cùng có $6$ ống, mỗi hàng phía dưới nhiều hơn hàng ngay trên nó $1$ ống. Hỏi hàng dưới cùng có bao nhiêu ống?`,
      answer: "21",
      steps: [
        r`Đếm từ trên xuống, số ống mỗi hàng lập thành cấp số cộng có $u_1 = 6$, $d = 1$. Gọi $n$ là số hàng.`,
        r`$S_n = \dfrac{n\left[2 \cdot 6 + (n - 1) \cdot 1\right]}{2} = \dfrac{n(n + 11)}{2}$.`,
        r`Cho $S_n = 216$: $n^2 + 11n - 432 = 0$.`,
        r`$\Delta = 121 + 1728 = 1849 = 43^2$, nên $n = \dfrac{-11 + 43}{2} = 16$ (nghiệm còn lại âm, loại).`,
        r`Hàng dưới cùng là hàng thứ $16$: $u_{16} = 6 + 15 \cdot 1 = 21$.`,
        r`Vậy hàng dưới cùng có $21$ ống.`,
      ],
    },
    {
      kind: "short",
      q: r`Bạn Lan tập chạy bộ. Ngày đầu Lan chạy $1{,}2$ km, mỗi ngày sau Lan chạy nhiều hơn ngày ngay trước $0{,}15$ km. Đến hết ngày thứ bao nhiêu thì tổng quãng đường Lan đã chạy lần đầu tiên vượt quá $42$ km?`,
      answer: "18",
      steps: [
        r`Quãng đường mỗi ngày (km) lập thành cấp số cộng có $u_1 = 1{,}2$, $d = 0{,}15$.`,
        r`Tổng sau $n$ ngày: $S_n = \dfrac{n\left[2{,}4 + 0{,}15(n - 1)\right]}{2} = \dfrac{0{,}15n^2 + 2{,}25n}{2}$.`,
        r`$S_n > 42 \Leftrightarrow 0{,}15n^2 + 2{,}25n - 84 > 0 \Leftrightarrow n^2 + 15n - 560 > 0$.`,
        r`Phương trình $n^2 + 15n - 560 = 0$ có nghiệm dương $n = \dfrac{-15 + \sqrt{2465}}{2} \approx 17{,}3$. Vì $n$ nguyên dương nên cần $n \geq 18$.`,
        r`Kiểm tra: $S_{17} = \dfrac{17(2{,}4 + 2{,}4)}{2} = 40{,}8 < 42$ và $S_{18} = \dfrac{18(2{,}4 + 2{,}55)}{2} = 44{,}55 > 42$.`,
        r`Vậy đến hết ngày thứ $18$ thì tổng quãng đường lần đầu tiên vượt quá $42$ km.`,
      ],
    },
  ],
};
