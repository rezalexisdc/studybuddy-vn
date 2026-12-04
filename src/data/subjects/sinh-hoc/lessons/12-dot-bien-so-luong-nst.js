// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Đột biến số lượng nhiễm sắc thể.
const r = String.raw;

const nondisjunctionFigure = `<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<rect x="40" y="8" width="280" height="34" rx="4" fill="none" stroke-width="1.2"/>
<text x="180" y="30" stroke="none" text-anchor="middle">Giảm phân: một cặp NST không phân li</text>
<g stroke-width="1.2"><line x1="110" y1="42" x2="76" y2="76"/><line x1="250" y1="42" x2="284" y2="76"/>
<line x1="70" y1="112" x2="100" y2="158"/><line x1="170" y1="112" x2="126" y2="158"/><line x1="190" y1="112" x2="234" y2="158"/><line x1="290" y1="112" x2="260" y2="158"/></g>
<g fill="none" stroke-width="1.2"><rect x="34" y="78" width="72" height="34" rx="17"/><rect x="144" y="78" width="72" height="34" rx="17"/><rect x="254" y="78" width="72" height="34" rx="17"/>
<rect x="56" y="160" width="114" height="44" rx="4"/><rect x="190" y="160" width="114" height="44" rx="4"/></g>
<g stroke="none" text-anchor="middle"><text x="70" y="100">n + 1</text><text x="180" y="100">n</text><text x="290" y="100">n − 1</text>
<text x="180" y="68">giao tử thường</text>
<text x="113" y="178">2n + 1</text><text x="113" y="196">thể ba</text><text x="247" y="178">2n − 1</text><text x="247" y="196">thể một</text></g>
</svg>`;

export default {
  title: "Đột biến số lượng nhiễm sắc thể",
  goals: [
    r`Phân biệt được đột biến lệch bội (thể một, thể ba) với đột biến đa bội (tự đa bội, dị đa bội).`,
    r`Giải thích được cơ chế phát sinh do nhiễm sắc thể không phân li trong phân bào.`,
    r`Nêu được hậu quả, ví dụ ở người (Down, Turner, Klinefelter) và vai trò của đa bội trong chọn giống, tiến hoá.`,
    r`Tính được số nhiễm sắc thể của các thể đột biến và tỉ lệ giao tử, tỉ lệ kiểu hình ở thể tứ bội.`,
  ],
  blocks: [
    { type: "heading", text: "Hai nhóm đột biến số lượng nhiễm sắc thể" },
    {
      type: "text",
      text: r`Đột biến số lượng nhiễm sắc thể (NST) làm thay đổi số NST trong tế bào, còn cấu trúc của từng NST vẫn giữ nguyên. Có hai nhóm. Lệch bội: thay đổi số NST ở một hoặc một vài cặp. Đa bội: tăng cả bộ NST, tế bào có từ ba bộ đơn bội trở lên.`,
    },
    {
      type: "table",
      table: {
        head: ["Thể đột biến", "Bộ NST", r`Ví dụ với loài $2n = 24$`],
        rows: [
          ["Thể một (lệch bội)", r`$2n - 1$`, r`$23$`],
          ["Thể ba (lệch bội)", r`$2n + 1$`, r`$25$`],
          ["Thể tam bội (đa bội lẻ)", r`$3n$`, r`$36$`],
          ["Thể tứ bội (đa bội chẵn)", r`$4n$`, r`$48$`],
        ],
      },
    },
    {
      type: "key",
      title: "Đừng nhầm thể ba với thể tam bội",
      text: r`Thể ba ($2n + 1$): chỉ một cặp NST có $3$ chiếc, các cặp khác vẫn có $2$ chiếc. Thể tam bội ($3n$): cặp NST nào cũng có $3$ chiếc. Tương tự, thể một ($2n - 1$) thiếu một chiếc ở một cặp, còn thể đơn bội ($n$) thì mỗi cặp chỉ còn một chiếc.`,
    },
    {
      type: "text",
      text: r`Vì NST thừa hoặc thiếu có thể thuộc bất kì cặp nào, một loài có $n$ cặp NST sẽ có tối đa $n$ loại thể ba khác nhau và $n$ loại thể một khác nhau. Ví dụ loài $2n = 24$ có $12$ loại thể ba.`,
    },
    { type: "heading", text: "Đột biến lệch bội" },
    {
      type: "text",
      text: r`Cơ chế: trong giảm phân, một cặp NST không phân li, tạo ra giao tử thừa một NST ($n + 1$) và giao tử thiếu một NST ($n - 1$). Khi các giao tử này kết hợp với giao tử bình thường ($n$), hợp tử phát triển thành thể ba hoặc thể một.`,
    },
    {
      type: "figure",
      svg: nondisjunctionFigure,
      caption: "Một cặp nhiễm sắc thể không phân li trong giảm phân tạo giao tử n + 1 và n − 1. Thụ tinh với giao tử thường (n) tạo thể ba và thể một.",
    },
    {
      type: "text",
      text: r`Lệch bội cũng có thể xảy ra trong nguyên phân của tế bào sinh dưỡng. Khi đó chỉ một phần cơ thể mang tế bào đột biến, gọi là thể khảm.`,
    },
    {
      type: "text",
      text: r`Hậu quả: thừa hoặc thiếu cả một NST làm mất cân bằng hệ gene, nên thể lệch bội thường chết sớm, giảm sức sống hoặc giảm khả năng sinh sản. Ở người, phần lớn thai lệch bội bị sẩy sớm. Một số trường hợp sống được:`,
    },
    {
      type: "table",
      table: {
        head: ["Hội chứng", "Bộ NST", "Số NST", "Giới tính"],
        rows: [
          ["Down", r`Ba NST số $21$`, r`$47$`, "Nam hoặc nữ"],
          ["Turner", "Chỉ có một NST X (XO)", r`$45$`, "Nữ"],
          ["Klinefelter", "XXY", r`$47$`, "Nam"],
        ],
      },
    },
    {
      type: "text",
      text: r`Người mắc hội chứng Down thường thấp bé, mắt xếch, lưỡi dày, chậm phát triển trí tuệ. Tuổi mẹ càng cao thì nguy cơ sinh con mắc hội chứng Down càng lớn. Trong nghiên cứu, thể lệch bội được dùng để xác định vị trí của gene trên NST.`,
    },
    { type: "heading", text: "Đột biến đa bội" },
    {
      type: "list",
      items: [
        r`Tự đa bội: tăng số bộ NST đơn bội của cùng một loài lên một số nguyên lần lớn hơn $2$, gồm đa bội lẻ ($3n$, $5n$...) và đa bội chẵn ($4n$, $6n$...).`,
        r`Dị đa bội: tế bào chứa bộ NST của hai loài khác nhau, hình thành nhờ lai xa kèm theo đa bội hoá. Thể mang hai bộ NST lưỡng bội của hai loài gọi là thể song nhị bội.`,
      ],
    },
    {
      type: "text",
      text: r`Cơ chế tự đa bội: trong giảm phân, tất cả các cặp NST không phân li tạo giao tử lưỡng bội ($2n$). Giao tử $2n$ kết hợp với giao tử $n$ cho thể tam bội $3n$; hai giao tử $2n$ kết hợp cho thể tứ bội $4n$. Thể tứ bội cũng xuất hiện khi trong lần nguyên phân đầu tiên của hợp tử $2n$, các NST đã nhân đôi nhưng không phân li. Trong chọn giống, người ta dùng colchicine để cản trở sự hình thành thoi phân bào, gây đa bội.`,
    },
    {
      type: "text",
      text: r`Cơ chế dị đa bội: lai hai loài $A$ và $B$ cho con lai mang một bộ đơn bội của mỗi loài ($n_A + n_B$). Con lai này thường bất thụ vì các NST không có chiếc tương đồng để bắt cặp trong giảm phân. Nếu bộ NST của con lai được nhân đôi thì tạo thể song nhị bội ($2n_A + 2n_B$), hữu thụ. Ví dụ: lai cải củ ($2n = 18$) với cải bắp ($2n = 18$) được con lai có $18$ NST, bất thụ; sau khi đa bội hoá thu được cây có $36$ NST, hữu thụ.`,
    },
    {
      type: "key",
      title: "Đặc điểm và vai trò của thể đa bội",
      text: r`Tế bào đa bội có lượng DNA tăng gấp bội nên tổng hợp chất hữu cơ mạnh: tế bào to, cơ quan sinh dưỡng lớn, cây phát triển khoẻ, chống chịu tốt. Thể đa bội lẻ ($3n$) hầu như không tạo được giao tử bình thường nên thường không có hạt: chuối nhà, dưa hấu không hạt. Đa bội khá phổ biến ở thực vật, hiếm gặp ở động vật, và là một con đường hình thành loài mới nhanh ở thực vật (lúa mì trồng là thể dị đa bội $6n = 42$).`,
    },
    { type: "heading", text: "Giao tử của thể tứ bội" },
    {
      type: "text",
      text: r`Dạng bài quen thuộc: cho cây tứ bội, ví dụ $AAaa$, hỏi tỉ lệ giao tử và tỉ lệ kiểu hình đời con. Đề luôn cho giả thiết: thể tứ bội giảm phân chỉ tạo giao tử lưỡng bội ($2n$) có khả năng thụ tinh. Khi đó mỗi giao tử nhận $2$ trong $4$ allele, có $6$ cách chọn.`,
    },
    {
      type: "text",
      text: r`Với $AAaa$, đánh số bốn allele là $A_1, A_2, a_1, a_2$. Sáu cách chọn hai allele: $A_1A_2$ (cho $AA$); $A_1a_1$, $A_1a_2$, $A_2a_1$, $A_2a_2$ (cho $Aa$); $a_1a_2$ (cho $aa$).`,
    },
    {
      type: "key",
      title: "Tỉ lệ giao tử của thể tứ bội",
      text: r`$AAaa$ cho $\dfrac{1}{6}AA : \dfrac{4}{6}Aa : \dfrac{1}{6}aa$. $AAAa$ cho $\dfrac{1}{2}AA : \dfrac{1}{2}Aa$. $Aaaa$ cho $\dfrac{1}{2}Aa : \dfrac{1}{2}aa$. Kiểu hình lặn ở đời con chỉ xuất hiện khi hai giao tử toàn allele lặn gặp nhau, nên hãy tính tỉ lệ kiểu hình lặn trước rồi lấy $1$ trừ đi.`,
    },
    {
      type: "example",
      q: r`Một loài thực vật có bộ nhiễm sắc thể $2n = 18$. Xác định: (a) số NST trong tế bào sinh dưỡng của thể một, thể ba, thể tam bội, thể tứ bội; (b) số loại thể ba tối đa của loài; (c) số NST đơn trong một tế bào của thể ba đang ở kì sau của nguyên phân.`,
      steps: [
        r`$2n = 18$ nên $n = 9$.`,
        r`Thể một: $2n - 1 = 17$. Thể ba: $2n + 1 = 19$.`,
        r`Thể tam bội: $3n = 3 \cdot 9 = 27$. Thể tứ bội: $4n = 4 \cdot 9 = 36$.`,
        r`NST thừa có thể thuộc một trong $9$ cặp, nên có tối đa $9$ loại thể ba.`,
        r`Tế bào thể ba có $19$ NST. Ở kì sau nguyên phân, mỗi NST kép tách thành $2$ NST đơn: $19 \cdot 2 = 38$ NST đơn.`,
        r`Vậy: (a) $17$, $19$, $27$, $36$; (b) $9$ loại; (c) $38$ NST đơn.`,
      ],
    },
    {
      type: "example",
      q: r`Ở một loài thực vật, allele $A$ quy định quả đỏ trội hoàn toàn so với allele $a$ quy định quả vàng. Cho cây tứ bội $AAaa$ tự thụ phấn. Biết cây tứ bội giảm phân chỉ tạo giao tử lưỡng bội có khả năng thụ tinh. Tính tỉ lệ kiểu hình ở đời con.`,
      steps: [
        r`Cây $AAaa$ cho giao tử: $\frac{1}{6}AA : \frac{4}{6}Aa : \frac{1}{6}aa$.`,
        r`Quả vàng có kiểu gene $aaaa$, chỉ tạo ra khi giao tử $aa$ gặp giao tử $aa$.`,
        r`Tỉ lệ quả vàng: $\frac{1}{6} \cdot \frac{1}{6} = \frac{1}{36}$.`,
        r`Tỉ lệ quả đỏ: $1 - \frac{1}{36} = \frac{35}{36}$.`,
        r`Vậy đời con có tỉ lệ kiểu hình $35$ quả đỏ : $1$ quả vàng.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Thể ba là $2n + 1$, không phải $3n$. Thể một là $2n - 1$, không phải $n$.`,
        r`Hội chứng Down không liên quan đến NST giới tính nên gặp ở cả nam và nữ. Turner chỉ gặp ở nữ, Klinefelter chỉ gặp ở nam.`,
        r`Con lai giữa hai loài có số NST chẵn vẫn có thể bất thụ: điều quyết định là các NST có chiếc tương đồng để bắt cặp hay không.`,
        r`Giao tử của $AAaa$ không phải $1AA : 2Aa : 1aa$. Phải đếm đủ $6$ cách chọn: $1AA : 4Aa : 1aa$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Người mắc hội chứng Klinefelter có bộ nhiễm sắc thể giới tính là`,
      options: [r`XO.`, r`XXY.`, r`XXX.`, r`XYY.`],
      answer: 1,
      explain: r`Hội chứng Klinefelter gặp ở nam, tế bào có $47$ NST với cặp giới tính XXY. XO là hội chứng Turner (nữ, $45$ NST).`,
    },
    {
      kind: "choice",
      q: r`Một loài thực vật có bộ nhiễm sắc thể $2n = 20$. Một tế bào sinh dưỡng của thể một thuộc loài này đang ở kì giữa của nguyên phân có số chromatid là`,
      options: [r`$19$.`, r`$40$.`, r`$38$.`, r`$42$.`],
      answer: 2,
      steps: [
        r`Thể một có $2n - 1 = 19$ NST.`,
        r`Ở kì giữa, cả $19$ NST đều ở trạng thái kép, mỗi NST kép gồm $2$ chromatid.`,
        r`Số chromatid: $19 \cdot 2 = 38$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Loài thực vật $A$ có bộ nhiễm sắc thể $2n = 14$, loài $B$ có $2n = 22$. Lai hai loài này thu được con lai $F_1$. Từ $F_1$, người ta gây đa bội hoá và thu được thể song nhị bội.`,
      statements: [
        {
          text: r`Tế bào sinh dưỡng của con lai $F_1$ có $18$ nhiễm sắc thể.`,
          answer: true,
          explain: r`$F_1$ nhận $n_A = 7$ NST từ loài $A$ và $n_B = 11$ NST từ loài $B$: $7 + 11 = 18$.`,
        },
        {
          text: r`Con lai $F_1$ sinh sản hữu tính bình thường vì có số nhiễm sắc thể chẵn.`,
          answer: false,
          explain: r`$7$ NST của loài $A$ và $11$ NST của loài $B$ không tương đồng với nhau nên không bắt cặp được trong giảm phân. $F_1$ thường bất thụ.`,
        },
        {
          text: r`Tế bào sinh dưỡng của thể song nhị bội có $36$ nhiễm sắc thể.`,
          answer: true,
          explain: r`Đa bội hoá làm gấp đôi bộ NST của $F_1$: $18 \cdot 2 = 36$, gồm $14$ NST của loài $A$ và $22$ NST của loài $B$.`,
        },
        {
          text: r`Thể song nhị bội này là một thể dị đa bội.`,
          answer: true,
          explain: r`Tế bào của nó chứa bộ NST lưỡng bội của hai loài khác nhau, nên là dị đa bội. Tự đa bội chỉ gồm các bộ NST của một loài.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở một cơ thể đực, có $1\,000$ tế bào sinh tinh tiến hành giảm phân. Trong đó $40$ tế bào có cặp nhiễm sắc thể số $3$ không phân li trong giảm phân I, giảm phân II diễn ra bình thường; các tế bào còn lại giảm phân bình thường. Theo lí thuyết, giao tử thừa một nhiễm sắc thể ($n + 1$) chiếm bao nhiêu phần trăm tổng số giao tử?`,
      answer: "2",
      steps: [
        r`Mỗi tế bào sinh tinh tạo $4$ giao tử, nên tổng số giao tử là $1\,000 \cdot 4 = 4\,000$.`,
        r`Tế bào có cặp số $3$ không phân li ở giảm phân I: một tế bào con nhận cả hai chiếc của cặp, tế bào con kia không nhận chiếc nào.`,
        r`Sau giảm phân II, mỗi tế bào như vậy cho $2$ giao tử $n + 1$ và $2$ giao tử $n - 1$.`,
        r`Số giao tử $n + 1$: $40 \cdot 2 = 80$.`,
        r`Tỉ lệ: $\dfrac{80}{4\,000} = 0{,}02 = 2\%$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Từ một giống cây lưỡng bội có $2n = 24$, người ta xử lí colchicine để tạo cây tứ bội, rồi lai cây tứ bội với cây lưỡng bội để tạo cây tam bội.`,
      statements: [
        {
          text: r`Cây tứ bội có $48$ nhiễm sắc thể và thuộc dạng đột biến lệch bội.`,
          answer: false,
          explain: r`Cây tứ bội có $4n = 48$ NST là đúng, nhưng đây là đột biến đa bội (tăng cả bộ NST), không phải lệch bội.`,
        },
        {
          text: r`Colchicine gây đa bội vì cản trở sự hình thành thoi phân bào, làm các nhiễm sắc thể đã nhân đôi không phân li.`,
          answer: true,
          explain: r`Không có thoi phân bào, các NST đã nhân đôi vẫn nằm trong một tế bào, nên số NST của tế bào tăng gấp đôi.`,
        },
        {
          text: r`Cây tam bội tạo ra từ phép lai trên có $36$ nhiễm sắc thể.`,
          answer: true,
          explain: r`Cây tứ bội cho giao tử $2n = 24$, cây lưỡng bội cho giao tử $n = 12$. Hợp tử có $24 + 12 = 36$ NST ($3n$).`,
        },
        {
          text: r`Cây tam bội giảm phân bình thường nên cho quả có nhiều hạt.`,
          answer: false,
          explain: r`Mỗi nhóm tương đồng có $3$ NST nên phân li không đều trong giảm phân, hầu như không tạo được giao tử bình thường. Cây tam bội thường không có hạt.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài thực vật, allele $A$ quy định hoa đỏ trội hoàn toàn so với allele $a$ quy định hoa trắng. Cho cây tứ bội $AAaa$ giao phấn với cây tứ bội $Aaaa$. Biết các cây tứ bội giảm phân chỉ tạo giao tử lưỡng bội có khả năng thụ tinh. Theo lí thuyết, đời con có tỉ lệ kiểu hình là $k$ hoa đỏ : $1$ hoa trắng. Tìm $k$.`,
      answer: "11",
      steps: [
        r`Cây $AAaa$ cho giao tử $\frac{1}{6}AA : \frac{4}{6}Aa : \frac{1}{6}aa$.`,
        r`Cây $Aaaa$ cho giao tử $\frac{1}{2}Aa : \frac{1}{2}aa$.`,
        r`Hoa trắng ($aaaa$) tạo ra khi giao tử $aa$ gặp giao tử $aa$: $\frac{1}{6} \cdot \frac{1}{2} = \frac{1}{12}$.`,
        r`Hoa đỏ: $1 - \frac{1}{12} = \frac{11}{12}$.`,
        r`Tỉ lệ kiểu hình là $11$ đỏ : $1$ trắng, vậy $k = 11$.`,
      ],
    },
  ],
};
