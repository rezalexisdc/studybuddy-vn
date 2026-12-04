// Toán 10, chương 1: Mệnh đề (mệnh đề, phủ định, kéo theo, đảo, tương đương, kí hiệu ∀ và ∃).
const r = String.raw;

export default {
  title: "Mệnh đề",
  goals: [
    r`Nhận biết được một câu có phải là mệnh đề hay không và xác định được tính đúng sai của nó.`,
    r`Lập được mệnh đề phủ định, mệnh đề kéo theo, mệnh đề đảo, mệnh đề tương đương.`,
    r`Dùng đúng các cụm "điều kiện cần", "điều kiện đủ" và các kí hiệu $\forall$, $\exists$; phủ định được mệnh đề chứa chúng.`,
  ],
  blocks: [
    { type: "heading", text: "Mệnh đề là gì?" },
    {
      type: "text",
      text: r`Trong toán học, ta cần những câu nói rõ ràng: hoặc đúng, hoặc sai, không có kiểu "tuỳ người nghe". Những câu như vậy gọi là mệnh đề. Câu hỏi, câu cảm thán, câu mệnh lệnh không phải là mệnh đề.`,
    },
    {
      type: "key",
      title: "Mệnh đề",
      text: r`Mệnh đề là một câu khẳng định đúng hoặc sai. Một mệnh đề không thể vừa đúng vừa sai. Ta thường kí hiệu mệnh đề bằng chữ in hoa: $P$, $Q$, $R$...`,
    },
    {
      type: "list",
      items: [
        r`"Hà Nội là thủ đô của Việt Nam." là mệnh đề đúng.`,
        r`"$7$ là số chẵn." là mệnh đề sai.`,
        r`"Bài này khó quá!" không phải là mệnh đề (câu cảm thán, không có đúng sai).`,
        r`"Số $2^{100} + 1$ là số nguyên tố." là mệnh đề, dù ta chưa biết ngay nó đúng hay sai.`,
      ],
    },
    {
      type: "key",
      title: "Mệnh đề chứa biến",
      text: r`Câu "$x + 3 > 5$" chưa phải là mệnh đề vì chưa biết $x$ bằng bao nhiêu. Nhưng khi thay $x$ bằng một số cụ thể thì ta được mệnh đề: $x = 4$ cho mệnh đề đúng, $x = 1$ cho mệnh đề sai. Câu như vậy gọi là mệnh đề chứa biến, kí hiệu $P(x)$.`,
    },
    { type: "heading", text: "Mệnh đề phủ định" },
    {
      type: "key",
      title: "Phủ định",
      text: r`Mệnh đề phủ định của $P$, kí hiệu $\overline{P}$, là mệnh đề "không phải $P$". Nếu $P$ đúng thì $\overline{P}$ sai, nếu $P$ sai thì $\overline{P}$ đúng. Ví dụ: $P$: "$\sqrt{2}$ là số hữu tỉ" (sai); $\overline{P}$: "$\sqrt{2}$ không phải là số hữu tỉ" (đúng).`,
    },
    { type: "heading", text: "Kéo theo, đảo và tương đương" },
    {
      type: "key",
      title: "Mệnh đề kéo theo",
      text: r`Mệnh đề "Nếu $P$ thì $Q$", kí hiệu $P \Rightarrow Q$. Nó chỉ sai trong đúng một trường hợp: $P$ đúng mà $Q$ sai. Khi định lí có dạng $P \Rightarrow Q$ đúng, ta nói: $P$ là điều kiện đủ để có $Q$, và $Q$ là điều kiện cần để có $P$.`,
    },
    {
      type: "key",
      title: "Mệnh đề đảo và mệnh đề tương đương",
      text: r`Mệnh đề $Q \Rightarrow P$ gọi là mệnh đề đảo của $P \Rightarrow Q$. Mệnh đề đảo của một mệnh đề đúng chưa chắc đúng. Nếu cả $P \Rightarrow Q$ và $Q \Rightarrow P$ đều đúng thì ta có mệnh đề tương đương $P \Leftrightarrow Q$, đọc là "$P$ khi và chỉ khi $Q$" hoặc "$P$ là điều kiện cần và đủ để có $Q$".`,
    },
    {
      type: "example",
      q: r`Cho $P$: "Tứ giác $ABCD$ là hình chữ nhật" và $Q$: "Tứ giác $ABCD$ có hai đường chéo bằng nhau". Phát biểu $P \Rightarrow Q$, mệnh đề đảo của nó và xét tính đúng sai.`,
      steps: [
        r`$P \Rightarrow Q$: "Nếu tứ giác $ABCD$ là hình chữ nhật thì nó có hai đường chéo bằng nhau." Đây là tính chất của hình chữ nhật, nên mệnh đề đúng.`,
        r`Mệnh đề đảo $Q \Rightarrow P$: "Nếu tứ giác $ABCD$ có hai đường chéo bằng nhau thì nó là hình chữ nhật."`,
        r`Hình thang cân có hai đường chéo bằng nhau nhưng không phải là hình chữ nhật. Vậy mệnh đề đảo sai.`,
        r`Kết luận: "là hình chữ nhật" là điều kiện đủ để tứ giác có hai đường chéo bằng nhau; "có hai đường chéo bằng nhau" là điều kiện cần (nhưng chưa đủ) để tứ giác là hình chữ nhật.`,
      ],
    },
    { type: "heading", text: "Kí hiệu với mọi và tồn tại" },
    {
      type: "key",
      title: "Kí hiệu ∀ và ∃",
      text: r`$\forall$ đọc là "với mọi", $\exists$ đọc là "tồn tại" (có ít nhất một). Ví dụ: "$\forall x \in \mathbb{R},\ x^2 \ge 0$" là mệnh đề đúng; "$\exists n \in \mathbb{N},\ n^2 = 5$" là mệnh đề sai.`,
    },
    {
      type: "key",
      title: "Phủ định mệnh đề có ∀ và ∃",
      text: r`Phủ định của "$\forall x \in X,\ P(x)$" là "$\exists x \in X,\ \overline{P(x)}$". Phủ định của "$\exists x \in X,\ P(x)$" là "$\forall x \in X,\ \overline{P(x)}$". Nói gọn: đổi $\forall$ thành $\exists$ (hoặc ngược lại) rồi phủ định phần tính chất phía sau.`,
    },
    {
      type: "example",
      q: r`Lập mệnh đề phủ định của mệnh đề $P$: "$\forall x \in \mathbb{R},\ x^2 - x + 1 > 0$" và cho biết mệnh đề phủ định đúng hay sai.`,
      steps: [
        r`Đổi $\forall$ thành $\exists$.`,
        r`Phủ định phần tính chất: phủ định của "$> 0$" là "$\le 0$" (không phải "$< 0$").`,
        r`$\overline{P}$: "$\exists x \in \mathbb{R},\ x^2 - x + 1 \le 0$".`,
        r`Ta có $x^2 - x + 1 = \left(x - \dfrac{1}{2}\right)^2 + \dfrac{3}{4} > 0$ với mọi $x$, nên $P$ đúng.`,
        r`Vậy $\overline{P}$ sai.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Phủ định của "$a > b$" là "$a \le b$", phủ định của "$a < b$" là "$a \ge b$". Nhiều bạn viết thành "$a < b$" là thiếu trường hợp bằng nhau. Lỗi thứ hai: khi phủ định quên đổi $\forall$ thành $\exists$ (hoặc ngược lại).`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Câu nào sau đây là một mệnh đề?`,
      options: [
        r`"Hôm nay trời đẹp quá!"`,
        r`"$x + 2 > 5$."`,
        r`"Số $2027$ là số nguyên tố."`,
        r`"Bạn đã làm bài tập chưa?"`,
      ],
      answer: 2,
      explain: r`Câu cảm thán và câu hỏi không có tính đúng sai. Câu "$x + 2 > 5$" là mệnh đề chứa biến, chưa biết đúng hay sai khi chưa biết $x$. Câu "Số $2027$ là số nguyên tố" là câu khẳng định, chắc chắn hoặc đúng hoặc sai, nên là mệnh đề (và nó đúng).`,
    },
    {
      kind: "choice",
      q: r`Mệnh đề phủ định của mệnh đề "$\exists x \in \mathbb{N},\ x^2 = 2x$" là`,
      options: [
        r`"$\forall x \in \mathbb{N},\ x^2 \ne 2x$"`,
        r`"$\exists x \in \mathbb{N},\ x^2 \ne 2x$"`,
        r`"$\forall x \in \mathbb{N},\ x^2 = 2x$"`,
        r`"$\exists x \notin \mathbb{N},\ x^2 = 2x$"`,
      ],
      answer: 0,
      steps: [
        r`Phủ định của "$\exists x \in X,\ P(x)$" là "$\forall x \in X,\ \overline{P(x)}$".`,
        r`Đổi $\exists$ thành $\forall$, giữ nguyên tập $\mathbb{N}$.`,
        r`Phủ định của "$x^2 = 2x$" là "$x^2 \ne 2x$".`,
        r`Đáp án: "$\forall x \in \mathbb{N},\ x^2 \ne 2x$".`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho định lí: "Nếu tứ giác $ABCD$ là hình vuông thì $ABCD$ có hai đường chéo bằng nhau." Phát biểu nào sau đây đúng?`,
      options: [
        r`Tứ giác là hình vuông là điều kiện cần để tứ giác có hai đường chéo bằng nhau.`,
        r`Tứ giác có hai đường chéo bằng nhau là điều kiện đủ để tứ giác là hình vuông.`,
        r`Tứ giác là hình vuông khi và chỉ khi tứ giác có hai đường chéo bằng nhau.`,
        r`Tứ giác có hai đường chéo bằng nhau là điều kiện cần để tứ giác là hình vuông.`,
      ],
      answer: 3,
      steps: [
        r`Định lí có dạng $P \Rightarrow Q$ với $P$: "là hình vuông", $Q$: "có hai đường chéo bằng nhau".`,
        r`Khi đó $P$ là điều kiện đủ để có $Q$, còn $Q$ là điều kiện cần để có $P$.`,
        r`Mệnh đề đảo sai: hình chữ nhật không vuông vẫn có hai đường chéo bằng nhau. Nên không có "khi và chỉ khi".`,
        r`Phát biểu đúng: "có hai đường chéo bằng nhau là điều kiện cần để tứ giác là hình vuông".`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét tính đúng sai của các mệnh đề sau.`,
      statements: [
        {
          text: r`"$\exists x \in \mathbb{R},\ x^2 < 0$".`,
          answer: false,
          explain: r`Bình phương của mọi số thực đều không âm: $x^2 \ge 0$ với mọi $x \in \mathbb{R}$. Không có số thực nào để $x^2 < 0$, nên mệnh đề sai.`,
        },
        {
          text: r`"$\forall n \in \mathbb{N},\ n^2 + n$ chia hết cho $2$".`,
          answer: true,
          steps: [
            r`Viết $n^2 + n = n(n + 1)$.`,
            r`$n$ và $n + 1$ là hai số tự nhiên liên tiếp, nên có một số chẵn.`,
            r`Tích của chúng chia hết cho $2$ với mọi $n$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Mệnh đề "Nếu $a$ và $b$ cùng chia hết cho $3$ thì $a + b$ chia hết cho $3$" có mệnh đề đảo đúng.`,
          answer: false,
          steps: [
            r`Mệnh đề đảo: "Nếu $a + b$ chia hết cho $3$ thì $a$ và $b$ cùng chia hết cho $3$".`,
            r`Thử $a = 1$, $b = 2$: $a + b = 3$ chia hết cho $3$.`,
            r`Nhưng $1$ và $2$ đều không chia hết cho $3$. Mệnh đề đảo sai.`,
          ],
        },
        {
          text: r`"$x = 2$" là điều kiện đủ để "$x^2 = 4$".`,
          answer: true,
          explain: r`Mệnh đề "Nếu $x = 2$ thì $x^2 = 4$" đúng, nên "$x = 2$" là điều kiện đủ. (Nó không phải điều kiện cần, vì $x = -2$ cũng cho $x^2 = 4$.)`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho mệnh đề chứa biến $P(n)$: "$2^n > n^2 + 10$" với $n$ là số nguyên dương. Tìm số nguyên dương $n$ nhỏ nhất để $P(n)$ là mệnh đề đúng.`,
      answer: "6",
      steps: [
        r`Thử lần lượt từ $n = 1$, so sánh $2^n$ với $n^2 + 10$.`,
        r`$n = 1$: $2$ và $11$. $n = 2$: $4$ và $14$. $n = 3$: $8$ và $19$. Đều sai.`,
        r`$n = 4$: $16$ và $26$. $n = 5$: $32$ và $35$. Vẫn sai.`,
        r`$n = 6$: $64 > 46$. Mệnh đề đúng.`,
        r`Vậy $n$ nhỏ nhất là $6$.`,
      ],
    },
  ],
};
