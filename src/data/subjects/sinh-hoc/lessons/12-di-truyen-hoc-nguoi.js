// Sinh học 12, chương 4 (Di truyền quần thể và di truyền học người): Di truyền học người và phân tích phả hệ.
const r = String.raw;

// Vẽ một phả hệ thành SVG.
// people: [số thứ tự, x, hàng (0 = thế hệ I), giới ("M" nam, "F" nữ, "?" chưa biết), bị bệnh (true/false)]
// unions: [số của chồng, số của vợ, [số của các con]]
function pedigree(people, unions) {
  const S = 13;
  const rowY = (row) => 34 + row * 76;
  const by = Object.fromEntries(people.map((p) => [p[0], p]));
  const rows = Math.max(...people.map((p) => p[2])) + 1;
  const height = rowY(rows - 1) + 72;
  const line = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  let lines = "";
  for (const [a, b, kids] of unions) {
    const xa = by[a][1];
    const xb = by[b][1];
    const y = rowY(by[a][2]);
    const mid = (xa + xb) / 2;
    lines += line(Math.min(xa, xb) + S, y, Math.max(xa, xb) - S, y);
    if (!kids.length) continue;
    const bar = y + 38;
    const xs = kids.map((k) => by[k][1]);
    lines += line(mid, y, mid, bar) + line(Math.min(mid, ...xs), bar, Math.max(mid, ...xs), bar);
    for (const x of xs) lines += line(x, bar, x, y + 76 - S);
  }
  const symbol = (x, y, sex, sick) => {
    const fill = sick ? "currentColor" : "none";
    if (sex === "M") return '<rect x="' + (x - S) + '" y="' + (y - S) + '" width="' + 2 * S + '" height="' + 2 * S + '" fill="' + fill + '"/>';
    if (sex === "F") return '<circle cx="' + x + '" cy="' + y + '" r="' + S + '" fill="' + fill + '"/>';
    const pts = [x, y - S, x + S, y, x, y + S, x - S, y].join(" ");
    return '<polygon points="' + pts + '" fill="none"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" stroke="none">?</text>';
  };
  let shapes = "";
  let labels = "";
  for (const [id, x, row, sex, sick] of people) {
    shapes += symbol(x, rowY(row), sex, sick);
    labels += '<text x="' + x + '" y="' + (rowY(row) + S + 14) + '" text-anchor="middle">' + id + "</text>";
  }
  for (let row = 0; row < rows; row += 1) {
    labels += '<text x="14" y="' + (rowY(row) + 4) + '" text-anchor="middle" font-weight="bold">' + ["I", "II", "III", "IV"][row] + "</text>";
  }
  const ly = height - 16;
  const legend =
    symbol(52, ly, "M", false) + symbol(84, ly, "F", false) + symbol(206, ly, "M", true) + symbol(238, ly, "F", true);
  labels += '<text x="104" y="' + (ly + 4) + '">Bình thường</text><text x="258" y="' + (ly + 4) + '">Bị bệnh</text>';
  return (
    '<svg viewBox="0 0 360 ' + height + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor" stroke-width="1.5">' +
    lines + shapes + legend + '<g stroke="none">' + labels + "</g></svg>"
  );
}

// Ví dụ 1: bệnh do allele lặn trên nhiễm sắc thể thường.
const pedigreeRecessive = pedigree(
  [
    [1, 70, 0, "M", false], [2, 130, 0, "F", false], [3, 240, 0, "M", true], [4, 300, 0, "F", false],
    [5, 60, 1, "F", true], [6, 140, 1, "M", false], [7, 230, 1, "F", false],
    [8, 185, 2, "?", false],
  ],
  [[1, 2, [5, 6]], [3, 4, [7]], [6, 7, [8]]],
);

// Ví dụ 2: bệnh máu khó đông (allele lặn trên X).
const pedigreeXLinked = pedigree(
  [
    [1, 100, 0, "M", false], [2, 160, 0, "F", false],
    [3, 90, 1, "M", true], [4, 170, 1, "F", false], [5, 250, 1, "M", false],
    [6, 210, 2, "?", false],
  ],
  [[1, 2, [3, 4]], [5, 4, [6]]],
);

// Luyện tập: bệnh do allele trội trên nhiễm sắc thể thường.
const pedigreeDominant = pedigree(
  [
    [1, 110, 0, "M", true], [2, 170, 0, "F", true],
    [3, 100, 1, "F", false], [4, 180, 1, "M", true], [5, 260, 1, "F", false],
    [6, 190, 2, "F", true], [7, 250, 2, "M", false],
  ],
  [[1, 2, [3, 4]], [4, 5, [6, 7]]],
);

// Luyện tập: cả vợ và chồng đều có anh chị em ruột bị bệnh.
const pedigreeTwoFamilies = pedigree(
  [
    [1, 50, 0, "M", false], [2, 110, 0, "F", false], [3, 250, 0, "M", false], [4, 310, 0, "F", false],
    [5, 40, 1, "M", true], [6, 120, 1, "F", false], [7, 240, 1, "M", false], [8, 320, 1, "F", true],
    [9, 180, 2, "?", false],
  ],
  [[1, 2, [5, 6]], [3, 4, [7, 8]], [7, 6, [9]]],
);

export default {
  title: "Di truyền học người và phân tích phả hệ",
  goals: [
    r`Nêu được vì sao nghiên cứu di truyền người cần phương pháp riêng và kể được một số phương pháp.`,
    r`Đọc được một sơ đồ phả hệ: bệnh do allele trội hay lặn, gene nằm trên nhiễm sắc thể thường hay nhiễm sắc thể X.`,
    r`Xác định được kiểu gene của từng người trong phả hệ.`,
    r`Tính được xác suất sinh con bị bệnh theo từng bước.`,
  ],
  blocks: [
    { type: "heading", text: "Nghiên cứu di truyền ở người bằng cách nào?" },
    {
      type: "text",
      text: r`Di truyền học người nghiên cứu sự di truyền các tính trạng và bệnh tật ở người. Con người cũng tuân theo các quy luật di truyền như mọi sinh vật khác. Nhưng không thể làm thí nghiệm lai trên người, người lại sinh ít con và mỗi thế hệ kéo dài hàng chục năm. Vì thế cần những phương pháp riêng.`,
    },
    {
      type: "list",
      items: [
        r`Nghiên cứu phả hệ: theo dõi một tính trạng qua nhiều thế hệ của một dòng họ. Đây là phương pháp trọng tâm của bài này.`,
        r`Nghiên cứu trẻ đồng sinh: so sánh trẻ đồng sinh cùng trứng (cùng kiểu gene) với nhau và với trẻ đồng sinh khác trứng, để biết một tính trạng phụ thuộc nhiều vào kiểu gene hay vào môi trường.`,
        r`Nghiên cứu tế bào: quan sát số lượng và cấu trúc bộ nhiễm sắc thể để phát hiện các hội chứng như Down.`,
        r`Nghiên cứu di truyền phân tử: phân tích trình tự DNA để tìm gene đột biến gây bệnh.`,
      ],
    },
    {
      type: "key",
      title: "Phả hệ và các kí hiệu",
      text: r`Phả hệ là sơ đồ ghi lại sự di truyền của một tính trạng qua các thế hệ trong một dòng họ. Hình vuông: nam. Hình tròn: nữ. Tô đậm: người mang tính trạng đang xét (bị bệnh). Đường ngang nối hai người: vợ chồng. Đường đi xuống: các con. Số La Mã I, II, III: thế hệ.`,
    },

    { type: "heading", text: "Đọc phả hệ: hai câu hỏi cần trả lời" },
    {
      type: "text",
      text: r`Câu hỏi 1: bệnh do allele trội hay allele lặn? Hãy tìm một cặp bố mẹ giống nhau về kiểu hình nhưng sinh con khác mình. Tính trạng mới xuất hiện ở con chính là tính trạng lặn, vì cả bố và mẹ đều phải mang allele đó ở trạng thái ẩn.`,
    },
    {
      type: "text",
      text: r`Câu hỏi 2: gene nằm trên nhiễm sắc thể thường hay trên X? Cách làm là thử giả thuyết "gene trên X" rồi tìm chỗ vô lí. Con trai nhận X từ mẹ và Y từ bố. Con gái nhận một X từ bố và một X từ mẹ. Nếu bệnh do allele lặn trên X thì con gái bị bệnh ($X^aX^a$) phải nhận $X^a$ từ bố, nên bố chắc chắn bị bệnh ($X^aY$). Gặp con gái bệnh mà bố bình thường, ta loại được giả thuyết này.`,
    },
    {
      type: "table",
      table: {
        head: ["Dấu hiệu trong phả hệ", "Kết luận"],
        rows: [
          ["Bố mẹ đều bình thường, có con bị bệnh", "Bệnh do allele lặn"],
          ["Bố mẹ đều bị bệnh, có con bình thường", "Bệnh do allele trội"],
          ["Bệnh lặn, con gái bị bệnh mà bố bình thường", "Gene trên nhiễm sắc thể thường"],
          ["Bệnh lặn, mẹ bị bệnh mà con trai bình thường", "Gene trên nhiễm sắc thể thường"],
          ["Bệnh trội, bố bị bệnh mà con gái bình thường", "Gene trên nhiễm sắc thể thường"],
          ["Bệnh trội, con trai bị bệnh mà mẹ bình thường", "Gene trên nhiễm sắc thể thường"],
        ],
      },
    },
    {
      type: "text",
      text: r`Bảng trên chỉ giúp loại trừ nhiễm sắc thể X. Một phả hệ nhỏ thường không đủ để khẳng định gene nằm trên X, nên đề thi hay cho sẵn điều này (ví dụ bệnh mù màu đỏ - lục, bệnh máu khó đông do allele lặn trên X). Dấu hiệu gợi ý của bệnh lặn trên X: nam mắc bệnh nhiều hơn nữ, mẹ mang gene truyền bệnh cho con trai.`,
    },

    { type: "heading", text: "Tính xác suất theo từng bước" },
    {
      type: "list",
      items: [
        r`Bước 1: xác định bệnh do allele trội hay lặn, gene nằm ở đâu, rồi quy ước allele.`,
        r`Bước 2: ghi kiểu gene của những người đã chắc chắn. Người mang tính trạng lặn luôn là đồng hợp lặn. Bố mẹ và con của người đó đều mang ít nhất một allele lặn.`,
        r`Bước 3: với người chưa chắc chắn, viết xác suất của từng kiểu gene.`,
        r`Bước 4: nhân các xác suất dọc theo "con đường" dẫn tới đứa con cần tính.`,
      ],
    },
    {
      type: "key",
      title: "Con số 2/3 phải thuộc",
      text: r`Bố mẹ $Aa \times Aa$ sinh con theo tỉ lệ $1AA : 2Aa : 1aa$. Một người con bình thường chắc chắn không phải $aa$, nên chỉ còn $1AA : 2Aa$. Vì vậy người con bình thường này có kiểu gene $Aa$ với xác suất $\dfrac{2}{3}$ và $AA$ với xác suất $\dfrac{1}{3}$ (không phải $\dfrac{1}{2}$).`,
    },
    {
      type: "example",
      q: r`Phả hệ dưới đây theo dõi một bệnh do một gene có hai allele quy định, không phát sinh đột biến mới. Tính xác suất để người số 8 (con đầu lòng của cặp vợ chồng 6 và 7) bị bệnh.`,
      figure: pedigreeRecessive,
      steps: [
        r`Bố mẹ số 1 và 2 bình thường nhưng con gái số 5 bị bệnh, nên bệnh do allele lặn. Con gái số 5 bị bệnh mà bố (số 1) bình thường, nên gene nằm trên nhiễm sắc thể thường. Quy ước: $A$ bình thường, $a$ bị bệnh.`,
        r`Số 5 là $aa$, nhận một allele $a$ từ mỗi bên. Vậy số 1 và số 2 đều là $Aa$.`,
        r`Số 6 bình thường, là con của $Aa \times Aa$, nên có kiểu gene $\dfrac{1}{3}AA : \dfrac{2}{3}Aa$.`,
        r`Số 3 bị bệnh ($aa$) nên chắc chắn truyền $a$ cho con. Số 7 bình thường, vậy số 7 chắc chắn là $Aa$.`,
        r`Số 8 chỉ bị bệnh khi số 6 là $Aa$ (xác suất $\dfrac{2}{3}$). Khi đó $Aa \times Aa$ cho con $aa$ với xác suất $\dfrac{1}{4}$.`,
        r`Xác suất số 8 bị bệnh: $\dfrac{2}{3} \cdot \dfrac{1}{4} = \dfrac{1}{6}$.`,
      ],
    },
    {
      type: "text",
      text: r`Với gene trên X, cách làm vẫn vậy, nhưng phải viết kiểu gene kèm nhiễm sắc thể giới tính và nhớ rằng con trai nhận X từ mẹ.`,
    },
    {
      type: "example",
      q: r`Bệnh máu khó đông ở người do allele lặn $a$ nằm trên vùng không tương đồng của nhiễm sắc thể X quy định, allele $A$ quy định máu đông bình thường. Cho phả hệ dưới đây, không phát sinh đột biến mới. Tính xác suất để người số 6 (con đầu lòng của cặp vợ chồng 4 và 5) là con trai bị bệnh.`,
      figure: pedigreeXLinked,
      steps: [
        r`Số 3 là nam bị bệnh: $X^aY$. Anh nhận Y từ bố và $X^a$ từ mẹ. Mẹ (số 2) bình thường nên có kiểu gene $X^AX^a$. Bố (số 1) bình thường: $X^AY$.`,
        r`Số 4 là con gái: nhận $X^A$ từ bố, và nhận $X^A$ hoặc $X^a$ từ mẹ với xác suất bằng nhau. Vậy số 4 là $\dfrac{1}{2}X^AX^A : \dfrac{1}{2}X^AX^a$.`,
        r`Số 5 là nam bình thường: $X^AY$.`,
        r`Con chỉ có thể bị bệnh khi số 4 là $X^AX^a$ (xác suất $\dfrac{1}{2}$). Khi đó $X^AX^a \times X^AY$ cho $\dfrac{1}{4}X^AX^A : \dfrac{1}{4}X^AX^a : \dfrac{1}{4}X^AY : \dfrac{1}{4}X^aY$.`,
        r`Con trai bị bệnh ($X^aY$) chiếm $\dfrac{1}{4}$ trong trường hợp này.`,
        r`Xác suất số 6 là con trai bị bệnh: $\dfrac{1}{2} \cdot \dfrac{1}{4} = \dfrac{1}{8}$. Không nhân thêm $\dfrac{1}{2}$ cho giới tính nữa, vì giới tính đã nằm sẵn trong kiểu gene $X^aY$.`,
      ],
    },

    { type: "heading", text: "Trong đề thi tốt nghiệp" },
    {
      type: "list",
      items: [
        r`Câu trắc nghiệm: nhìn phả hệ, chọn kết luận về trội, lặn hoặc vị trí gene; đếm số người chắc chắn biết kiểu gene.`,
        r`Câu đúng sai: một phả hệ và bốn nhận định, thường đi từ dễ (bệnh trội hay lặn) đến khó (xác suất sinh con).`,
        r`Câu trả lời ngắn: xác suất sinh con bị bệnh, sinh con trai bình thường, hoặc xác suất con mang allele bệnh.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Người bình thường có anh chị em ruột bị bệnh lặn (bố mẹ bình thường) mang allele bệnh với xác suất $\dfrac{2}{3}$, không phải $\dfrac{1}{2}$.`,
        r`Người bình thường có bố hoặc mẹ bị bệnh lặn thì chắc chắn dị hợp (xác suất $1$), không cần tính $\dfrac{2}{3}$.`,
        r`Gene trên nhiễm sắc thể thường: "xác suất sinh con trai bị bệnh" bằng xác suất con bị bệnh nhân với $\dfrac{1}{2}$. Gene trên X: đọc thẳng từ sơ đồ lai, không nhân thêm $\dfrac{1}{2}$.`,
        r`"Xác suất con trai bị bệnh" (tính trên tất cả các con) khác "trong số con trai, xác suất bị bệnh". Đọc kĩ đề hỏi kiểu nào.`,
        r`Với bệnh lặn trên X, bố không truyền bệnh cho con trai, vì bố cho con trai nhiễm sắc thể Y.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Để biết một bệnh ở người do allele trội hay allele lặn quy định và gene nằm trên nhiễm sắc thể thường hay nhiễm sắc thể giới tính, người ta thường dùng phương pháp`,
      options: [r`nghiên cứu trẻ đồng sinh.`, r`quan sát bộ nhiễm sắc thể dưới kính hiển vi.`, r`lai phân tích.`, r`nghiên cứu phả hệ.`],
      answer: 3,
      explain: r`Phả hệ cho thấy tính trạng truyền từ bố mẹ sang con cháu thế nào, từ đó suy ra trội hay lặn và vị trí của gene. Nghiên cứu trẻ đồng sinh dùng để đánh giá vai trò của kiểu gene và môi trường. Quan sát nhiễm sắc thể dùng để phát hiện đột biến nhiễm sắc thể. Không thể làm phép lai phân tích trên người.`,
    },
    {
      kind: "choice",
      q: r`Trong một phả hệ về một bệnh do một gene có hai allele quy định (không có đột biến mới), một cặp vợ chồng đều bình thường sinh được một con gái bị bệnh. Kết luận nào sau đây đúng?`,
      options: [
        r`Bệnh do allele trội trên nhiễm sắc thể thường quy định.`,
        r`Bệnh do allele lặn trên nhiễm sắc thể thường quy định.`,
        r`Bệnh do allele lặn trên vùng không tương đồng của nhiễm sắc thể X quy định.`,
        r`Bệnh do gene trên nhiễm sắc thể Y quy định.`,
      ],
      answer: 1,
      steps: [
        r`Bố mẹ bình thường sinh con bị bệnh, nên bệnh do allele lặn.`,
        r`Nếu gene nằm trên X thì con gái bị bệnh là $X^aX^a$, phải nhận $X^a$ từ bố, khi đó bố là $X^aY$ và bị bệnh. Điều này trái với đề bài.`,
        r`Người bệnh là nữ nên gene cũng không thể nằm trên Y.`,
        r`Vậy bệnh do allele lặn trên nhiễm sắc thể thường quy định.`,
      ],
    },
    {
      kind: "tf",
      q: r`Phả hệ dưới đây theo dõi một bệnh do một gene có hai allele ($A$, $a$) quy định, không phát sinh đột biến mới.`,
      figure: pedigreeDominant,
      statements: [
        {
          text: r`Bệnh do allele trội quy định.`,
          answer: true,
          explain: r`Số 1 và số 2 đều bị bệnh nhưng sinh con gái số 3 bình thường. Tính trạng bình thường "ẩn" trong bố mẹ nên là tính trạng lặn, còn bệnh là trội.`,
        },
        {
          text: r`Người số 4 có kiểu gene dị hợp.`,
          answer: true,
          explain: r`Số 4 bị bệnh nên có allele $A$. Con trai số 7 bình thường ($aa$) nhận một allele $a$ từ số 4. Vậy số 4 là $Aa$.`,
        },
        {
          text: r`Gene gây bệnh nằm trên vùng không tương đồng của nhiễm sắc thể X.`,
          answer: false,
          explain: r`Nếu allele trội gây bệnh nằm trên X thì bố số 1 ($X^AY$) truyền $X^A$ cho mọi con gái, nên con gái số 3 phải bị bệnh. Thực tế số 3 bình thường, vậy gene nằm trên nhiễm sắc thể thường.`,
        },
        {
          text: r`Nếu cặp vợ chồng 4 và 5 sinh thêm một con, xác suất đứa con này bình thường là $\dfrac{1}{4}$.`,
          answer: false,
          steps: [
            r`Số 4 là $Aa$ (vì có con số 7 bình thường). Số 5 bình thường nên là $aa$.`,
            r`$Aa \times aa$ cho $\dfrac{1}{2}Aa$ (bị bệnh) $: \dfrac{1}{2}aa$ (bình thường).`,
            r`Xác suất con bình thường là $\dfrac{1}{2}$, không phải $\dfrac{1}{4}$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Phả hệ dưới đây theo dõi một bệnh do một gene có hai allele quy định, không phát sinh đột biến mới. Tính xác suất để người số 9 (con đầu lòng của cặp vợ chồng 6 và 7) bị bệnh. (Làm tròn đến hai chữ số thập phân.)`,
      figure: pedigreeTwoFamilies,
      answer: "0,11",
      steps: [
        r`Số 3 và số 4 bình thường, con gái số 8 bị bệnh: bệnh do allele lặn trên nhiễm sắc thể thường. Quy ước $A$ bình thường, $a$ bị bệnh.`,
        r`Số 5 và số 8 là $aa$, nên cả bốn người số 1, 2, 3, 4 đều là $Aa$.`,
        r`Số 6 bình thường, con của $Aa \times Aa$: là $Aa$ với xác suất $\dfrac{2}{3}$. Số 7 cũng vậy: $\dfrac{2}{3}$.`,
        r`Số 9 chỉ bị bệnh khi cả số 6 và số 7 đều là $Aa$, và khi đó xác suất con $aa$ là $\dfrac{1}{4}$.`,
        r`Xác suất: $\dfrac{2}{3} \cdot \dfrac{2}{3} \cdot \dfrac{1}{4} = \dfrac{1}{9} \approx 0{,}11$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bệnh M ở người do allele lặn $a$ trên nhiễm sắc thể thường quy định, allele $A$ quy định bình thường. Anh Nam bình thường, có bố mẹ bình thường và em gái bị bệnh M. Vợ anh là chị Lan bình thường, có bố bị bệnh M. Con đầu lòng của họ không bị bệnh. Xác suất để đứa con này mang allele $a$ là`,
      options: [r`$\dfrac{1}{2}$.`, r`$\dfrac{2}{3}$.`, r`$\dfrac{3}{5}$.`, r`$\dfrac{5}{6}$.`],
      answer: 2,
      steps: [
        r`Em gái anh Nam là $aa$ nên bố mẹ anh đều là $Aa$. Anh Nam bình thường: $\dfrac{1}{3}AA : \dfrac{2}{3}Aa$.`,
        r`Giao tử của anh Nam: $a = \dfrac{2}{3} \cdot \dfrac{1}{2} = \dfrac{1}{3}$; $A = \dfrac{2}{3}$.`,
        r`Chị Lan nhận $a$ từ bố nên là $Aa$, cho giao tử $\dfrac{1}{2}A : \dfrac{1}{2}a$.`,
        r`Đời con: $AA = \dfrac{2}{3} \cdot \dfrac{1}{2} = \dfrac{1}{3}$; $aa = \dfrac{1}{3} \cdot \dfrac{1}{2} = \dfrac{1}{6}$; $Aa = 1 - \dfrac{1}{3} - \dfrac{1}{6} = \dfrac{1}{2}$.`,
        r`Đứa con đã biết là không bị bệnh, nên chỉ xét trong nhóm bình thường ($AA + Aa = \dfrac{5}{6}$).`,
        r`Xác suất mang allele $a$: $\dfrac{1}{2} : \dfrac{5}{6} = \dfrac{3}{5}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Bệnh máu khó đông ở người do allele lặn $a$ nằm trên vùng không tương đồng của nhiễm sắc thể X quy định. Một người phụ nữ bình thường có bố bị máu khó đông, lấy chồng bình thường. Họ dự định sinh hai con (hai lần sinh, mỗi lần một con). Xác suất để cả hai con đều không bị bệnh là bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hai chữ số thập phân.)`,
      answer: "0,56",
      steps: [
        r`Bố của người phụ nữ là $X^aY$, truyền $X^a$ cho con gái. Người phụ nữ bình thường nên chắc chắn là $X^AX^a$. Chồng: $X^AY$.`,
        r`$X^AX^a \times X^AY$ cho $\dfrac{1}{4}X^AX^A : \dfrac{1}{4}X^AX^a : \dfrac{1}{4}X^AY : \dfrac{1}{4}X^aY$.`,
        r`Chỉ $X^aY$ bị bệnh, nên mỗi lần sinh, xác suất con không bị bệnh là $\dfrac{3}{4}$.`,
        r`Hai lần sinh độc lập với nhau: $\dfrac{3}{4} \cdot \dfrac{3}{4} = \dfrac{9}{16} = 0{,}5625$.`,
        r`Làm tròn đến hai chữ số thập phân: $0{,}56$.`,
      ],
    },
  ],
};
