// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Di truyền giới tính và di truyền liên kết với giới tính.
const r = String.raw;

export default {
  title: "Di truyền giới tính và di truyền liên kết với giới tính",
  goals: [
    r`Nêu được các kiểu cặp nhiễm sắc thể giới tính (XX/XY, ZZ/ZW, XX/XO) và giải thích được vì sao tỉ lệ đực : cái xấp xỉ $1 : 1$.`,
    r`Trình bày được thí nghiệm của Morgan về màu mắt ruồi giấm và cách ông giải thích kết quả.`,
    r`Viết được sơ đồ lai, tính được xác suất cho gene nằm trên nhiễm sắc thể X; nhận ra được gene trên X, trên Y qua lai thuận nghịch.`,
  ],
  blocks: [
    { type: "heading", text: "Nhiễm sắc thể giới tính và sự xác định giới tính" },
    {
      type: "text",
      text: r`Ở nhiều loài, bộ nhiễm sắc thể gồm các cặp nhiễm sắc thể thường (giống nhau ở hai giới) và một cặp nhiễm sắc thể giới tính (khác nhau giữa hai giới). Nhiễm sắc thể giới tính mang gene quy định giới tính và cả những gene quy định tính trạng thường.`,
    },
    {
      type: "table",
      table: {
        head: ["Kiểu", "Giới cái", "Giới đực", "Ví dụ"],
        rows: [
          ["XX/XY", "XX", "XY", "Người, thú, ruồi giấm"],
          ["ZZ/ZW", "ZW", "ZZ", "Chim (gà, vịt), bướm, tằm"],
          ["XX/XO", "XX", "XO (chỉ có một X)", "Châu chấu"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở kiểu ZZ/ZW, giới cái mới là giới mang hai nhiễm sắc thể khác nhau. Một số sách vẫn viết chim trống là XX, chim mái là XY: ý nghĩa giống hệt, chỉ khác kí hiệu. Ngoài ra còn có loài xác định giới tính theo cách khác, ví dụ ở ong mật: trứng được thụ tinh ($2n$) nở thành ong cái, trứng không được thụ tinh ($n$) nở thành ong đực.`,
    },
    {
      type: "text",
      text: r`Vì sao tỉ lệ đực : cái xấp xỉ $1 : 1$? Ở người, mẹ (XX) chỉ cho một loại trứng mang X. Bố (XY) cho hai loại tinh trùng với số lượng bằng nhau: một nửa mang X, một nửa mang Y. Trứng gặp tinh trùng X thành con gái, gặp tinh trùng Y thành con trai, nên mỗi lần sinh xác suất con trai và con gái đều là $\dfrac{1}{2}$.`,
    },
    {
      type: "text",
      text: r`X và Y có một đoạn nhỏ giống nhau gọi là vùng tương đồng, nhờ đó chúng bắt cặp được trong giảm phân. Phần còn lại là vùng không tương đồng: gene nằm ở vùng này trên X thì không có allele tương ứng trên Y, và ngược lại. Bài này chỉ xét gene ở vùng không tương đồng.`,
    },
    { type: "heading", text: "Thí nghiệm của Morgan trên ruồi giấm" },
    {
      type: "text",
      text: r`Ruồi giấm bình thường có mắt đỏ. Morgan phát hiện một con ruồi đực mắt trắng và đem lai với ruồi cái mắt đỏ thuần chủng (lai thuận). Sau đó ông làm phép lai nghịch: đổi vai trò, cho ruồi cái mắt trắng lai với ruồi đực mắt đỏ.`,
    },
    {
      type: "table",
      table: {
        head: ["Phép lai", "Lai thuận", "Lai nghịch"],
        rows: [
          [r`$P$`, "♀ mắt đỏ × ♂ mắt trắng", "♀ mắt trắng × ♂ mắt đỏ"],
          [r`$F_1$`, "100% mắt đỏ", "Tất cả ♀ mắt đỏ, tất cả ♂ mắt trắng"],
          [r`$F_2$`, "3 đỏ : 1 trắng, mắt trắng chỉ có ở ♂", "1 ♀ đỏ : 1 ♀ trắng : 1 ♂ đỏ : 1 ♂ trắng"],
        ],
      },
    },
    {
      type: "text",
      text: r`Nếu gene nằm trên nhiễm sắc thể thường thì lai thuận và lai nghịch phải cho kết quả giống nhau, và mắt trắng phải có ở cả hai giới như nhau. Kết quả lại khác hẳn. Morgan giải thích: gene quy định màu mắt nằm trên nhiễm sắc thể X, không có allele tương ứng trên Y. Kí hiệu $A$: mắt đỏ (trội), $a$: mắt trắng (lặn).`,
    },
    {
      type: "list",
      items: [
        r`Lai thuận: $X^AX^A \times X^aY \to F_1$: $X^AX^a$ và $X^AY$ (đều mắt đỏ). $F_1 \times F_1 \to F_2$: $1X^AX^A : 1X^AX^a : 1X^AY : 1X^aY$. Ruồi mắt trắng duy nhất là $X^aY$, là ruồi đực.`,
        r`Lai nghịch: $X^aX^a \times X^AY \to F_1$: $X^AX^a$ (cái, mắt đỏ) và $X^aY$ (đực, mắt trắng). $F_1 \times F_1 \to F_2$: $1X^AX^a : 1X^aX^a : 1X^AY : 1X^aY$.`,
      ],
    },
    {
      type: "key",
      title: "Di truyền liên kết với giới tính",
      text: r`Là sự di truyền của tính trạng thường do gene nằm trên nhiễm sắc thể giới tính quy định. Dấu hiệu nhận biết: kết quả lai thuận khác lai nghịch và tính trạng biểu hiện không đều ở hai giới.`,
    },
    { type: "heading", text: "Đặc điểm di truyền của gene trên X và gene trên Y" },
    {
      type: "text",
      text: r`Gene trên X (vùng không tương đồng). Giới XY chỉ có một X nên chỉ cần một allele lặn là đã biểu hiện kiểu hình lặn ($X^aY$). Giới XX cần hai allele lặn ($X^aX^a$). Vì vậy tính trạng lặn gặp ở giới XY nhiều hơn. Ở người, bệnh mù màu đỏ - lục và bệnh máu khó đông gặp ở nam nhiều hơn nữ vì lí do này.`,
    },
    {
      type: "text",
      text: r`Gene trên X di truyền chéo. Bố truyền X cho tất cả con gái và truyền Y cho con trai, nên con trai không bao giờ nhận gene trên X từ bố. Con trai nhận X từ mẹ. Một người đàn ông mắc bệnh do gene lặn trên X thường nhận gene bệnh từ mẹ, rồi truyền cho con gái; con gái (thường không bệnh nhưng mang gene) lại truyền cho cháu trai.`,
    },
    {
      type: "text",
      text: r`Gene trên Y (vùng không tương đồng). Chỉ giới XY mới có gene này, và gene được truyền thẳng từ bố cho tất cả con trai. Ví dụ ở người: gene $SRY$ trên nhiễm sắc thể Y khởi động sự phát triển tinh hoàn, quyết định giới tính nam.`,
    },
    {
      type: "key",
      title: "Nhớ ba câu",
      text: r`Con trai nhận X từ mẹ, nhận Y từ bố. Con gái nhận một X từ bố và một X từ mẹ. Gene lặn trên X: bố bệnh thì mẹ phải mang gene bệnh con gái mới bệnh; mẹ bệnh ($X^aX^a$) thì tất cả con trai đều bệnh.`,
    },
    {
      type: "example",
      q: r`Bệnh máu khó đông ở người do allele lặn $h$ nằm ở vùng không tương đồng trên nhiễm sắc thể X quy định, allele $H$ quy định máu đông bình thường. Một người phụ nữ bình thường có bố bị máu khó đông, lấy chồng bình thường. Tính xác suất để đứa con đầu lòng của họ là con trai và bị máu khó đông.`,
      steps: [
        r`Bố của người phụ nữ bị bệnh: $X^hY$. Ông truyền $X^h$ cho con gái, nên người phụ nữ (không bệnh) có kiểu gene $X^HX^h$.`,
        r`Người chồng bình thường: $X^HY$.`,
        r`Sơ đồ lai: $X^HX^h \times X^HY$. Mẹ cho $\dfrac{1}{2}X^H : \dfrac{1}{2}X^h$; bố cho $\dfrac{1}{2}X^H : \dfrac{1}{2}Y$.`,
        r`Đời con: $\dfrac{1}{4}X^HX^H : \dfrac{1}{4}X^HX^h : \dfrac{1}{4}X^HY : \dfrac{1}{4}X^hY$.`,
        r`Con trai bị bệnh là $X^hY$: xác suất $\dfrac{1}{4}$.`,
        r`Lưu ý: nếu đề hỏi "trong số con trai" hoặc "biết đứa con là con trai" thì xác suất bị bệnh là $\dfrac{1}{2}$. Hãy đọc kĩ đề hỏi gì.`,
      ],
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`Phân biệt sớm đực, cái ở vật nuôi để nuôi riêng giới cho năng suất cao hơn. Ví dụ dùng một gene quy định màu lông nằm trên nhiễm sắc thể giới tính để nhận ra gà trống, gà mái ngay khi mới nở; dùng gene quy định màu trứng để chọn tằm đực (cho nhiều tơ hơn).`,
        r`Tư vấn di truyền: dự đoán xác suất con mắc các bệnh do gene trên X như mù màu đỏ - lục, máu khó đông.`,
        r`Hiểu cơ chế xác định giới tính giúp chủ động điều khiển tỉ lệ đực : cái trong chăn nuôi (ví dụ nuôi nhiều bò cái để lấy sữa).`,
      ],
    },
    {
      type: "example",
      q: r`Ở gà, gà trống có cặp nhiễm sắc thể giới tính ZZ, gà mái là ZW. Allele $B$ nằm ở vùng không tương đồng trên Z quy định lông vằn, trội hoàn toàn so với allele $b$ quy định lông đen. Người ta muốn nhìn màu lông gà con mới nở là biết ngay trống hay mái. Nên chọn gà bố mẹ như thế nào?`,
      steps: [
        r`Gà mái chỉ có một Z, nhận từ gà bố (W nhận từ gà mẹ). Gà trống con nhận một Z từ bố và một Z từ mẹ.`,
        r`Muốn hai giới khác màu, cho gà mái con nhận $Z^b$ từ bố, còn gà trống con nhận $Z^B$ từ mẹ. Vậy chọn bố lông đen $Z^bZ^b$, mẹ lông vằn $Z^BW$.`,
        r`Sơ đồ lai: $Z^bZ^b \times Z^BW \to 1Z^BZ^b : 1Z^bW$.`,
        r`Đời con: tất cả gà trống lông vằn ($Z^BZ^b$), tất cả gà mái lông đen ($Z^bW$).`,
        r`Phép lai ngược lại (bố vằn $Z^BZ^B$ $\times$ mẹ đen $Z^bW$) cho toàn gà con lông vằn, không phân biệt được.`,
        r`Vậy chọn gà trống lông đen lai với gà mái lông vằn: gà con lông vằn là trống, lông đen là mái.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`"Xác suất sinh con trai bị bệnh" khác "xác suất con trai bị bệnh". Câu đầu tính trên tất cả các con (có nhân thêm $\dfrac{1}{2}$ là con trai), câu sau chỉ tính trong số con trai.`,
        r`Bố không truyền gene trên X cho con trai. Con trai mù màu thì gene bệnh đến từ mẹ, dù bố có mù màu hay không.`,
        r`Nhiễm sắc thể giới tính không chỉ mang gene quy định giới tính. Gene màu mắt ruồi giấm, gene mù màu ở người là gene quy định tính trạng thường nằm trên X.`,
        r`Không phải loài nào con đực cũng là XY. Ở chim, bướm, giới đực là ZZ. Phải đọc kĩ đề cho loài nào.`,
        r`Khi viết kiểu gene, luôn viết cả nhiễm sắc thể: $X^AX^a$, $X^aY$. Không viết $Aa$ cho gene trên X.`,
      ],
    },
    {
      type: "text",
      text: r`Đề thi tốt nghiệp thường hỏi: xác suất sinh con mắc bệnh do gene lặn trên X, kiểu gene của bố mẹ khi biết kiểu hình của con, nhận biết vị trí của gene từ kết quả lai thuận nghịch, và bài kết hợp một gene trên nhiễm sắc thể thường với một gene trên X (tách riêng từng gene rồi nhân như ở bài Quy luật phân li độc lập).`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở loài nào sau đây, giới cái mang cặp nhiễm sắc thể giới tính gồm hai chiếc khác nhau?`,
      options: [r`Ruồi giấm.`, r`Người.`, r`Châu chấu.`, r`Gà.`],
      answer: 3,
      explain: r`Ở chim (trong đó có gà), con mái là ZW, con trống là ZZ. Ở ruồi giấm và người, giới cái là XX. Ở châu chấu, con cái là XX, con đực chỉ có một X (XO).`,
    },
    {
      kind: "choice",
      q: r`Ở người, một gene nằm ở vùng không tương đồng trên nhiễm sắc thể Y. Gene này được truyền`,
      options: [
        r`từ bố cho tất cả con trai.`,
        r`từ bố cho tất cả con gái.`,
        r`từ mẹ cho tất cả con trai.`,
        r`từ bố cho một nửa số con trai và một nửa số con gái.`,
      ],
      answer: 0,
      explain: r`Chỉ nam giới có nhiễm sắc thể Y, và mọi con trai đều nhận Y từ bố. Vì vậy gene trên Y di truyền thẳng từ bố cho tất cả con trai, con gái không bao giờ có.`,
    },
    {
      kind: "choice",
      q: r`Ở một loài thú, khi lai thuận và lai nghịch giữa hai dòng thuần chủng, người ta thu được $F_1$ có kết quả khác nhau; ở $F_2$ của phép lai thuận, kiểu hình lặn chỉ xuất hiện ở con đực. Gene quy định tính trạng này nhiều khả năng nằm ở`,
      options: [
        r`nhiễm sắc thể thường.`,
        r`vùng không tương đồng trên nhiễm sắc thể X.`,
        r`vùng không tương đồng trên nhiễm sắc thể Y.`,
        r`ti thể.`,
      ],
      answer: 1,
      explain: r`Lai thuận nghịch khác nhau nên gene không nằm trên nhiễm sắc thể thường. Tính trạng có ở cả hai giới (con cái mang kiểu hình trội) nên không phải gene trên Y. Nếu gene ở ti thể thì con luôn giống mẹ, không có sự phân li theo giới ở $F_2$. Kiểu hình lặn chỉ gặp ở con đực (XY) là đặc điểm của gene lặn trên X.`,
    },
    {
      kind: "tf",
      q: r`Ở ruồi giấm, allele $A$ quy định mắt đỏ trội hoàn toàn so với allele $a$ quy định mắt trắng, gene nằm ở vùng không tương đồng trên nhiễm sắc thể X. Cho phép lai ♀ $X^AX^a$ × ♂ $X^aY$.`,
      statements: [
        {
          text: r`Ruồi đực mắt trắng ở đời con nhận allele $a$ từ ruồi bố.`,
          answer: false,
          explain: r`Ruồi đực con nhận Y từ bố và nhận X từ mẹ. Allele $a$ của nó đến từ ruồi mẹ $X^AX^a$.`,
        },
        {
          text: r`Đời con có 4 loại kiểu gene.`,
          answer: true,
          explain: r`Đời con gồm $X^AX^a$, $X^aX^a$, $X^AY$, $X^aY$, mỗi loại $\dfrac{1}{4}$.`,
        },
        {
          text: r`Ruồi cái mắt trắng chiếm $\dfrac{1}{4}$ đời con.`,
          answer: true,
          explain: r`Ruồi cái mắt trắng là $X^aX^a$, nhận $X^a$ từ mẹ ($\dfrac{1}{2}$) và $X^a$ từ bố ($\dfrac{1}{2}$): $\dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{4}$.`,
        },
        {
          text: r`Tất cả ruồi đực ở đời con đều có mắt đỏ.`,
          answer: false,
          explain: r`Ruồi đực con gồm $X^AY$ (mắt đỏ) và $X^aY$ (mắt trắng) với tỉ lệ $1 : 1$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Bệnh mù màu đỏ - lục ở người do allele lặn nằm ở vùng không tương đồng trên nhiễm sắc thể X quy định. Một cặp vợ chồng đều nhìn màu bình thường, bố của người vợ bị mù màu. Họ sinh hai người con ở hai lần sinh khác nhau. Xác suất để cả hai người con đều không bị mù màu là bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,56",
      steps: [
        r`Gọi $A$: bình thường, $a$: mù màu. Bố của vợ là $X^aY$ nên người vợ (bình thường) là $X^AX^a$. Người chồng là $X^AY$.`,
        r`$X^AX^a \times X^AY \to \dfrac{1}{4}X^AX^A : \dfrac{1}{4}X^AX^a : \dfrac{1}{4}X^AY : \dfrac{1}{4}X^aY$.`,
        r`Mỗi lần sinh, xác suất con bị mù màu ($X^aY$) là $\dfrac{1}{4}$, không bị là $\dfrac{3}{4}$.`,
        r`Hai lần sinh độc lập: $\dfrac{3}{4} \cdot \dfrac{3}{4} = \dfrac{9}{16} = 0{,}5625$.`,
        r`Làm tròn: $0{,}56$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở ruồi giấm, allele $A$ (thân xám) trội hoàn toàn so với $a$ (thân đen), gene nằm trên nhiễm sắc thể thường; allele $B$ (mắt đỏ) trội hoàn toàn so với $b$ (mắt trắng), gene nằm ở vùng không tương đồng trên nhiễm sắc thể X. Cho phép lai ♀ $AaX^BX^b$ × ♂ $aaX^BY$. Theo lí thuyết, ruồi cái thân xám, mắt đỏ chiếm bao nhiêu phần trăm đời con?`,
      answer: "25",
      steps: [
        r`Tách riêng từng gene. Gene màu thân: $Aa \times aa \to \dfrac{1}{2}$ thân xám : $\dfrac{1}{2}$ thân đen.`,
        r`Gene màu mắt: $X^BX^b \times X^BY \to \dfrac{1}{4}X^BX^B : \dfrac{1}{4}X^BX^b : \dfrac{1}{4}X^BY : \dfrac{1}{4}X^bY$.`,
        r`Ruồi cái đều nhận $X^B$ từ bố nên tất cả ruồi cái đều mắt đỏ: ruồi cái mắt đỏ chiếm $\dfrac{1}{2}$ đời con.`,
        r`Ruồi cái thân xám, mắt đỏ: $\dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{4} = 25\%$.`,
        r`Đáp số: $25$.`,
      ],
    },
  ],
};
