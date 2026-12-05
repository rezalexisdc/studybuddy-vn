// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Đột biến cấu trúc nhiễm sắc thể.
const r = String.raw;

// Vẽ một nhiễm sắc thể thành dãy ô chữ. "|" là tâm động, "*X" là ô được tô nhạt (đoạn bị thay đổi).
function chromosome(x, y, spec) {
  let out = "";
  for (const token of spec.split(" ")) {
    if (token === "|") {
      out += `<circle cx="${x + 6}" cy="${y + 9}" r="4.5" stroke="none"/>`;
      x += 12;
      continue;
    }
    const marked = token.startsWith("*");
    const letter = marked ? token.slice(1) : token;
    out += `<rect x="${x}" y="${y}" width="18" height="18" fill="currentColor" fill-opacity="${marked ? 0.22 : 0}" stroke-width="1"/>`;
    out += `<text x="${x + 9}" y="${y + 13.5}" stroke="none" text-anchor="middle">${letter}</text>`;
    x += 18;
  }
  return out;
}
const label = (y, text) => `<text x="4" y="${y + 13.5}" stroke="none">${text}</text>`;

const typesFigure = `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
${label(6, "Ban đầu")}${chromosome(84, 6, "A B C D E | F G H")}
${label(36, "Mất đoạn")}${chromosome(84, 36, "A B C E | F G H")}
${label(66, "Lặp đoạn")}${chromosome(84, 66, "A B C *B *C D E | F G H")}
${label(96, "Đảo đoạn")}${chromosome(84, 96, "A *D *C *B E | F G H")}
<line x1="4" y1="128" x2="356" y2="128" stroke-width="0.5" stroke-dasharray="3 3"/>
<text x="4" y="148" stroke="none">Chuyển đoạn tương hỗ giữa hai NST không tương đồng</text>
${label(160, "Trước")}${chromosome(84, 160, "A B C D E | F G H")}${chromosome(254, 160, "M N | P Q")}
${label(196, "Sau")}${chromosome(84, 196, "*M C D E | F G H")}${chromosome(254, 196, "*A *B N | P Q")}
</svg>`;

export default {
  title: "Đột biến cấu trúc nhiễm sắc thể",
  goals: [
    r`Nhận ra được bốn dạng đột biến cấu trúc nhiễm sắc thể (mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn) từ trình tự gene.`,
    r`Giải thích được cơ chế phát sinh và hậu quả của từng dạng, nêu được ví dụ và ứng dụng.`,
    r`Tính được tỉ lệ giao tử bình thường và giao tử mang nhiễm sắc thể đột biến của một cơ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Đột biến cấu trúc nhiễm sắc thể là gì?" },
    {
      type: "text",
      text: r`Đột biến cấu trúc nhiễm sắc thể (NST) là những biến đổi trong cấu trúc của NST: số lượng gene, trình tự sắp xếp các gene hoặc hình dạng của NST bị thay đổi. Khác với đột biến gene (chỉ thay đổi một vài cặp nucleotide trong một gene), đột biến cấu trúc NST liên quan đến cả một đoạn NST chứa nhiều gene.`,
    },
    {
      type: "text",
      text: r`Nguyên nhân chung: các tác nhân vật lí (tia phóng xạ, tia tử ngoại), hoá học hoặc sinh học (một số virus) làm NST bị đứt gãy, sau đó các đoạn đứt nối lại không đúng như cũ. Ngoài ra, trao đổi chéo không cân giữa hai chromatid của cặp NST tương đồng ở kì đầu giảm phân I cũng tạo ra đột biến.`,
    },
    {
      type: "key",
      title: "Bốn dạng đột biến cấu trúc NST",
      text: r`Mất đoạn: NST mất đi một đoạn. Lặp đoạn: một đoạn NST được lặp lại một hoặc nhiều lần. Đảo đoạn: một đoạn NST đứt ra, quay $180^\circ$ rồi nối lại vào chỗ cũ. Chuyển đoạn: một đoạn NST chuyển sang vị trí khác trên cùng NST hoặc sang một NST khác không tương đồng.`,
    },
    {
      type: "figure",
      svg: typesFigure,
      caption: "Các dạng đột biến cấu trúc nhiễm sắc thể. Mỗi chữ cái là một đoạn NST, chấm tròn là tâm động, ô tô nhạt là đoạn bị thay đổi.",
    },
    { type: "heading", text: "Cơ chế và hậu quả của từng dạng" },
    {
      type: "text",
      text: r`Mất đoạn làm mất gene nên gây mất cân bằng hệ gene. Mất đoạn lớn thường gây chết hoặc làm giảm sức sống. Ví dụ ở người: mất một phần cánh ngắn của NST số $5$ gây hội chứng mèo kêu (trẻ có tiếng khóc như tiếng mèo kêu, chậm phát triển trí tuệ).`,
    },
    {
      type: "text",
      text: r`Lặp đoạn làm tăng số bản sao của gene trên NST, nên thường làm tăng hoặc giảm cường độ biểu hiện của tính trạng. Ví dụ: ở đại mạch, lặp đoạn làm tăng hoạt tính của enzyme amylase; ở ruồi giấm, lặp đoạn trên NST X làm mắt lồi thành mắt dẹt. Lặp đoạn thường ít gây hại hơn mất đoạn vì không làm mất gene.`,
    },
    {
      type: "text",
      text: r`Trao đổi chéo không cân: khi hai chromatid của hai NST tương đồng bắt chéo lệch nhau rồi trao đổi đoạn, một chromatid nhận thêm một đoạn (lặp đoạn), chromatid kia thiếu đúng đoạn đó (mất đoạn).`,
    },
    {
      type: "text",
      text: r`Đảo đoạn không làm thay đổi số lượng gene mà chỉ đổi trình tự các gene trên NST. Vì vị trí của gene thay đổi nên mức độ hoạt động của gene có thể thay đổi: một gene đang hoạt động có thể bị giảm hoặc ngừng hoạt động và ngược lại. Cơ thể dị hợp về đảo đoạn có thể giảm khả năng sinh sản, vì trao đổi chéo trong vùng đảo đoạn tạo ra một số giao tử không bình thường.`,
    },
    {
      type: "text",
      text: r`Chuyển đoạn giữa hai NST không tương đồng làm một số gene chuyển từ nhóm gene liên kết này sang nhóm gene liên kết khác. Trong chuyển đoạn tương hỗ, hai NST trao đổi đoạn cho nhau. Cơ thể mang chuyển đoạn thường giảm khả năng sinh sản. Ví dụ ở người: chuyển đoạn giữa NST số $9$ và NST số $22$ liên quan đến một dạng ung thư bạch cầu.`,
    },
    {
      type: "table",
      table: {
        head: ["Dạng", "Số gene trên NST", "Trình tự gene", "Hậu quả thường gặp"],
        rows: [
          ["Mất đoạn", "Giảm", "Thiếu một đoạn", "Mất cân bằng gene, thường gây chết hoặc giảm sức sống"],
          ["Lặp đoạn", "Tăng", "Có đoạn lặp lại", "Tăng hoặc giảm cường độ biểu hiện tính trạng"],
          ["Đảo đoạn", "Không đổi", "Một đoạn bị đảo ngược", "Có thể đổi mức hoạt động của gene, giảm sinh sản ở thể dị hợp"],
          ["Chuyển đoạn giữa hai NST", "Thay đổi trên từng NST", "Gene sang nhóm liên kết khác", "Thường giảm khả năng sinh sản"],
        ],
      },
    },
    {
      type: "key",
      title: "Dạng nào làm thay đổi gì?",
      text: r`Thay đổi số lượng gene trên một NST: mất đoạn, lặp đoạn, chuyển đoạn giữa hai NST. Không thay đổi số lượng gene trên NST: đảo đoạn và chuyển đoạn trong cùng một NST. Thay đổi nhóm gene liên kết: chỉ chuyển đoạn giữa hai NST không tương đồng.`,
    },
    { type: "heading", text: "Vai trò và ứng dụng" },
    {
      type: "list",
      items: [
        r`Trong tiến hoá: đột biến cấu trúc NST sắp xếp lại các gene, góp phần tạo nguồn nguyên liệu cho tiến hoá. Lặp đoạn tạo thêm bản sao của gene; bản sao này có thể tích luỹ đột biến và trở thành gene mới. Đảo đoạn và chuyển đoạn góp phần hình thành loài mới.`,
        r`Mất đoạn nhỏ: dùng để loại bỏ gene không mong muốn khỏi NST ở một số giống cây trồng, và để xác định vị trí của gene trên NST.`,
        r`Lặp đoạn: tạo giống có năng suất hoặc hoạt tính enzyme cao hơn (đại mạch dùng trong sản xuất bia).`,
        r`Chuyển đoạn: chuyển gene mong muốn từ NST này sang NST khác; tạo các dòng côn trùng mang chuyển đoạn, giảm khả năng sinh sản, dùng để phòng trừ sâu hại.`,
      ],
    },
    { type: "heading", text: "Các dạng câu hỏi trong đề thi" },
    {
      type: "text",
      text: r`Đề thi tốt nghiệp thường hỏi ba kiểu: nhận dạng đột biến từ trình tự gene trước và sau đột biến; so sánh hậu quả của các dạng (dạng nào đổi số gene, đổi nhóm liên kết); và tính tỉ lệ giao tử của cơ thể mang NST đột biến.`,
    },
    {
      type: "key",
      title: "Tỉ lệ giao tử của cơ thể mang NST đột biến",
      text: r`Nếu một cặp NST tương đồng có một chiếc bình thường và một chiếc đột biến thì khi giảm phân bình thường, $\dfrac{1}{2}$ số giao tử nhận chiếc bình thường, $\dfrac{1}{2}$ nhận chiếc đột biến. Với $k$ cặp như vậy phân li độc lập, tỉ lệ giao tử hoàn toàn bình thường là $\left(\dfrac{1}{2}\right)^k$, tỉ lệ giao tử mang ít nhất một NST đột biến là $1 - \left(\dfrac{1}{2}\right)^k$.`,
    },
    {
      type: "example",
      q: r`Ở một loài côn trùng, người ta tìm thấy ba dòng có trình tự các đoạn trên cùng một nhiễm sắc thể như sau. Dòng 1: A B C D E F G H. Dòng 2: A B F E D C G H. Dòng 3: A B F E H G C D. Biết dòng 1 là dòng gốc và mỗi dòng mới phát sinh từ một dòng trước đó bằng một lần đảo đoạn. Xác định thứ tự phát sinh các dòng.`,
      steps: [
        r`So sánh dòng 1 với dòng 2: đoạn C D E F của dòng 1 quay ngược thành F E D C. Vậy dòng 2 sinh ra từ dòng 1 bằng một lần đảo đoạn.`,
        r`So sánh dòng 2 với dòng 3: đoạn D C G H của dòng 2 quay ngược thành H G C D. Vậy dòng 3 sinh ra từ dòng 2 bằng một lần đảo đoạn.`,
        r`So sánh dòng 1 với dòng 3: không có một đoạn nào của dòng 1 đảo ngược mà cho ngay dòng 3, nên dòng 3 không sinh ra trực tiếp từ dòng 1.`,
        r`Thứ tự phát sinh: dòng 1 $\to$ dòng 2 $\to$ dòng 3.`,
      ],
    },
    {
      type: "example",
      q: r`Một cơ thể có một chiếc của cặp nhiễm sắc thể số $1$ bị mất đoạn và một chiếc của cặp nhiễm sắc thể số $3$ bị đảo đoạn, các nhiễm sắc thể khác bình thường. Cơ thể này giảm phân bình thường, không có trao đổi chéo. Theo lí thuyết, giao tử mang nhiễm sắc thể đột biến chiếm tỉ lệ bao nhiêu?`,
      steps: [
        r`Cặp số $1$: $\frac{1}{2}$ số giao tử nhận chiếc bình thường, $\frac{1}{2}$ nhận chiếc mất đoạn.`,
        r`Cặp số $3$: $\frac{1}{2}$ số giao tử nhận chiếc bình thường, $\frac{1}{2}$ nhận chiếc đảo đoạn.`,
        r`Hai cặp phân li độc lập nên giao tử bình thường về cả hai cặp chiếm $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.`,
        r`Giao tử mang đột biến (một hoặc cả hai NST đột biến) chiếm $1 - \frac{1}{4} = \frac{3}{4}$.`,
        r`Vậy giao tử mang nhiễm sắc thể đột biến chiếm $\frac{3}{4}$, tức $75\%$.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đảo đoạn không làm mất gene nhưng vẫn có thể gây hại, vì gene đổi vị trí có thể đổi mức hoạt động.`,
        r`Chuyển đoạn tương hỗ không làm thay đổi tổng số gene của tế bào, chỉ đổi chỗ các đoạn giữa hai NST.`,
        r`Trao đổi chéo cân giữa hai NST tương đồng là hiện tượng bình thường (hoán vị gene), không phải đột biến. Chỉ trao đổi chéo không cân mới gây lặp đoạn và mất đoạn.`,
        r`"Giao tử mang đột biến" gồm cả giao tử mang một NST đột biến và giao tử mang nhiều NST đột biến. Tính phần bù của giao tử bình thường là nhanh nhất.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dạng đột biến cấu trúc nhiễm sắc thể nào sau đây không làm thay đổi số lượng gene trên nhiễm sắc thể?`,
      options: [r`Mất đoạn.`, r`Lặp đoạn.`, r`Đảo đoạn.`, r`Chuyển đoạn không tương hỗ giữa hai nhiễm sắc thể.`],
      answer: 2,
      explain: r`Đảo đoạn chỉ quay ngược một đoạn NST nên số gene giữ nguyên, chỉ trình tự gene thay đổi. Mất đoạn làm giảm, lặp đoạn làm tăng số gene; chuyển đoạn không tương hỗ làm một NST mất gene và NST kia thêm gene.`,
    },
    {
      kind: "choice",
      q: r`Hội chứng mèo kêu ở người là hậu quả của dạng đột biến nào sau đây?`,
      options: [
        r`Lặp đoạn trên nhiễm sắc thể X.`,
        r`Thừa một nhiễm sắc thể số $21$.`,
        r`Đảo đoạn trên nhiễm sắc thể số $9$.`,
        r`Mất một đoạn trên nhiễm sắc thể số $5$.`,
      ],
      answer: 3,
      explain: r`Hội chứng mèo kêu do mất một phần cánh ngắn của NST số $5$. Thừa một NST số $21$ gây hội chứng Down, đó là đột biến số lượng NST chứ không phải đột biến cấu trúc.`,
    },
    {
      kind: "tf",
      q: r`Một nhiễm sắc thể có trình tự các đoạn là M N O P Q $\bullet$ R S T (dấu $\bullet$ là tâm động). Sau đột biến, nhiễm sắc thể này có trình tự M N Q P O $\bullet$ R S T.`,
      statements: [
        {
          text: r`Số lượng gene trên nhiễm sắc thể này giảm đi so với trước đột biến.`,
          answer: false,
          explain: r`Trước và sau đột biến đều có đủ $8$ đoạn M, N, O, P, Q, R, S, T. Không có đoạn nào bị mất nên số gene không đổi.`,
        },
        {
          text: r`Đây là đột biến đảo đoạn, đoạn bị đảo không chứa tâm động.`,
          answer: true,
          explain: r`Đoạn O P Q quay $180^\circ$ thành Q P O. Đoạn này nằm hoàn toàn ở một phía của tâm động.`,
        },
        {
          text: r`Đột biến này có thể làm thay đổi mức độ hoạt động của một số gene trên nhiễm sắc thể.`,
          answer: true,
          explain: r`Đảo đoạn làm thay đổi vị trí của gene trên NST, nên hoạt động của gene có thể tăng, giảm hoặc ngừng.`,
        },
        {
          text: r`Đột biến này làm một số gene chuyển sang nhóm gene liên kết khác.`,
          answer: false,
          explain: r`Các gene vẫn nằm trên NST cũ, chỉ đổi thứ tự. Chỉ chuyển đoạn giữa hai NST không tương đồng mới làm thay đổi nhóm gene liên kết.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ba dòng ruồi có trình tự các đoạn trên cùng một nhiễm sắc thể như sau. Dòng 1: M N O P Q R S T. Dòng 2: M N R Q P O S T. Dòng 3: M Q R N P O S T. Biết dòng 1 là dòng gốc, mỗi dòng mới phát sinh từ một dòng trước đó bằng một lần đảo đoạn. Nhận định nào sau đây đúng?`,
      options: [
        r`Dòng 3 phát sinh trực tiếp từ dòng 1 do đảo đoạn N O P Q R.`,
        r`Dòng 2 phát sinh từ dòng 1 do đảo đoạn O P Q R, dòng 3 phát sinh từ dòng 2 do đảo đoạn N R Q.`,
        r`Dòng 2 phát sinh từ dòng 1 do đảo đoạn P Q R S, dòng 3 phát sinh từ dòng 2 do đảo đoạn N R Q.`,
        r`Dòng 2 phát sinh từ dòng 1 do đảo đoạn N O P Q, dòng 3 phát sinh từ dòng 2 do đảo đoạn R Q P.`,
      ],
      answer: 1,
      steps: [
        r`Dòng 1 so với dòng 2: O P Q R quay ngược thành R Q P O, các đoạn khác giữ nguyên. Vậy dòng 1 $\to$ dòng 2 nhờ đảo đoạn O P Q R.`,
        r`Dòng 2 so với dòng 3: N R Q quay ngược thành Q R N, các đoạn khác giữ nguyên. Vậy dòng 2 $\to$ dòng 3 nhờ đảo đoạn N R Q.`,
        r`Dòng 1 không thể thành dòng 3 chỉ bằng một lần đảo đoạn: đảo N O P Q R của dòng 1 cho M R Q P O N S T, khác dòng 3.`,
        r`Vậy thứ tự là dòng 1 $\to$ dòng 2 $\to$ dòng 3.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các nhận định sau về đột biến cấu trúc nhiễm sắc thể.`,
      statements: [
        {
          text: r`Trao đổi chéo không cân giữa hai chromatid của cặp nhiễm sắc thể tương đồng có thể tạo ra một nhiễm sắc thể lặp đoạn và một nhiễm sắc thể mất đoạn.`,
          answer: true,
          explain: r`Khi bắt chéo lệch, một chromatid nhận thêm một đoạn (lặp đoạn), chromatid kia thiếu đoạn đó (mất đoạn).`,
        },
        {
          text: r`Lặp đoạn tạo thêm bản sao của gene, là điều kiện để hình thành gene mới trong quá trình tiến hoá.`,
          answer: true,
          explain: r`Bản sao thừa có thể tích luỹ đột biến gene mà không làm mất chức năng của gene gốc, dần dần có thể trở thành gene có chức năng mới.`,
        },
        {
          text: r`Đột biến cấu trúc nhiễm sắc thể chỉ xảy ra ở nhiễm sắc thể thường, không xảy ra ở nhiễm sắc thể giới tính.`,
          answer: false,
          explain: r`NST nào cũng có thể bị đứt gãy và nối sai. Ví dụ: lặp đoạn trên NST X của ruồi giấm gây mắt dẹt.`,
        },
        {
          text: r`Chuyển đoạn tương hỗ giữa hai nhiễm sắc thể làm tăng tổng số gene trong tế bào.`,
          answer: false,
          explain: r`Hai NST chỉ đổi đoạn cho nhau. Tổng số gene của tế bào không đổi, chỉ có vị trí của gene thay đổi.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cơ thể có cặp nhiễm sắc thể số $2$ gồm một chiếc bình thường và một chiếc mất đoạn, cặp số $4$ gồm một chiếc bình thường và một chiếc đảo đoạn, cặp số $5$ gồm một chiếc bình thường và một chiếc lặp đoạn; các cặp khác bình thường. Cơ thể này giảm phân bình thường, không có trao đổi chéo. Theo lí thuyết, giao tử mang đúng một nhiễm sắc thể đột biến chiếm bao nhiêu phần trăm?`,
      answer: "37,5",
      steps: [
        r`Với mỗi cặp trong ba cặp trên, giao tử nhận chiếc bình thường với xác suất $\frac{1}{2}$, nhận chiếc đột biến với xác suất $\frac{1}{2}$.`,
        r`Giao tử mang đúng một NST đột biến: đột biến ở một cặp, bình thường ở hai cặp còn lại. Mỗi trường hợp có xác suất $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8}$.`,
        r`Có $3$ trường hợp (NST đột biến thuộc cặp số $2$, số $4$ hoặc số $5$).`,
        r`Tỉ lệ cần tìm: $3 \cdot \frac{1}{8} = \frac{3}{8} = 37{,}5\%$.`,
      ],
    },
  ],
};
