// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Nhiễm sắc thể: cấu trúc và chức năng.
const r = String.raw;

const chromosomeFigure = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<rect x="62" y="35" width="16" height="130" rx="8" fill="none" stroke-width="1.5"/>
<circle cx="70" cy="80" r="6" stroke="none"/>
<line x1="98" y1="100" x2="158" y2="100" stroke-width="1.5"/>
<path d="M158 100 l-8 -4 v8 z" stroke="none"/>
<text x="128" y="92" stroke="none" text-anchor="middle">nhân đôi</text>
<rect x="180" y="35" width="16" height="130" rx="8" fill="none" stroke-width="1.5"/>
<rect x="204" y="35" width="16" height="130" rx="8" fill="none" stroke-width="1.5"/>
<circle cx="200" cy="80" r="8" stroke="none"/>
<g stroke-width="1"><line x1="222" y1="42" x2="258" y2="42"/><line x1="209" y1="80" x2="258" y2="80"/><line x1="222" y1="130" x2="258" y2="130"/></g>
<g stroke="none"><text x="262" y="46">Đầu mút</text><text x="262" y="84">Tâm động</text><text x="262" y="134">Chromatid</text>
<text x="70" y="188" text-anchor="middle">NST đơn</text><text x="70" y="204" text-anchor="middle">(1 phân tử DNA)</text>
<text x="200" y="188" text-anchor="middle">NST kép</text><text x="200" y="204" text-anchor="middle">(2 chromatid chị em)</text></g>
</svg>`;

export default {
  title: "Nhiễm sắc thể: cấu trúc và chức năng",
  goals: [
    r`Mô tả được cấu trúc của nhiễm sắc thể ở sinh vật nhân thực, từ nucleosome đến chromatid.`,
    r`Phân biệt được bộ nhiễm sắc thể đơn bội $n$ và lưỡng bội $2n$, cặp nhiễm sắc thể tương đồng, nhiễm sắc thể đơn và kép.`,
    r`Giải thích được vì sao sự vận động của nhiễm sắc thể trong nguyên phân, giảm phân và thụ tinh là cơ sở của sự di truyền.`,
    r`Đếm được số nhiễm sắc thể, chromatid, tâm động ở từng kì và tính được các bài toán về nguyên phân, số loại giao tử.`,
  ],
  blocks: [
    { type: "heading", text: "Nhiễm sắc thể được cấu tạo như thế nào?" },
    {
      type: "text",
      text: r`Ở sinh vật nhân thực, mỗi nhiễm sắc thể (viết tắt: NST) gồm một phân tử DNA mạch kép rất dài liên kết với các protein, chủ yếu là protein histone. Nếu duỗi thẳng, DNA trong một tế bào người dài khoảng $2$ m, trong khi nhân tế bào chỉ rộng vài phần nghìn milimét. Vì vậy DNA phải được cuộn xoắn lại qua nhiều mức.`,
    },
    {
      type: "text",
      text: r`Đơn vị cuộn xoắn đầu tiên là nucleosome: một đoạn DNA dài khoảng $146$ đến $147$ cặp nucleotide quấn gần $2$ vòng quanh một lõi gồm $8$ phân tử histone. Các nucleosome nối với nhau bằng các đoạn DNA nối, trông như một chuỗi hạt. Chuỗi hạt này tiếp tục cuộn xoắn thành các sợi to dần.`,
    },
    {
      type: "table",
      table: {
        head: ["Mức cấu trúc", "Đường kính khoảng", "Đặc điểm"],
        rows: [
          ["Phân tử DNA", r`$2$ nm`, "Chuỗi xoắn kép"],
          ["Sợi cơ bản", r`$10$ nm`, "Chuỗi nucleosome"],
          ["Sợi nhiễm sắc", r`$30$ nm`, "Chuỗi nucleosome cuộn xoắn lại"],
          ["Sợi siêu xoắn", r`$300$ nm`, "Sợi nhiễm sắc tạo các vòng xoắn"],
          ["Chromatid", r`$700$ nm`, "Xoắn cực đại, thấy rõ ở kì giữa"],
        ],
      },
    },
    {
      type: "text",
      text: r`Nhờ cuộn xoắn, NST ngắn lại rất nhiều lần nên xếp gọn được trong nhân và dễ di chuyển khi tế bào phân chia. Mức cuộn xoắn còn ảnh hưởng đến hoạt động của gene: vùng xoắn chặt thì enzyme khó tiếp cận DNA nên gene ít được phiên mã, vùng dãn xoắn thì gene dễ được phiên mã.`,
    },
    {
      type: "figure",
      svg: chromosomeFigure,
      caption: "Nhiễm sắc thể đơn và nhiễm sắc thể kép. Sau khi DNA tái bản, NST gồm hai chromatid chị em dính nhau ở tâm động.",
    },
    {
      type: "list",
      items: [
        r`Tâm động: vùng thắt lại của NST, là nơi gắn với thoi phân bào để NST di chuyển về các cực của tế bào. Vị trí tâm động quyết định hình dạng NST.`,
        r`Đầu mút: hai đầu tận cùng của NST, bảo vệ NST và giữ cho các NST không dính vào nhau.`,
        r`Các trình tự khởi đầu tái bản: những điểm mà từ đó DNA bắt đầu được nhân đôi.`,
      ],
    },
    {
      type: "key",
      title: "NST đơn và NST kép",
      text: r`NST đơn chứa $1$ phân tử DNA. Sau khi DNA tái bản ở pha S của kì trung gian, NST trở thành NST kép gồm $2$ chromatid chị em giống hệt nhau, dính nhau ở tâm động. Một NST kép vẫn chỉ tính là $1$ NST vì chỉ có $1$ tâm động. Muốn đếm NST, hãy đếm tâm động.`,
    },
    { type: "heading", text: "Bộ nhiễm sắc thể của loài" },
    {
      type: "text",
      text: r`Mỗi loài có một bộ NST đặc trưng về số lượng, hình dạng và cấu trúc. Tế bào sinh dưỡng mang bộ lưỡng bội $2n$, trong đó các NST xếp thành từng cặp tương đồng. Giao tử mang bộ đơn bội $n$, mỗi cặp chỉ còn một chiếc. Ví dụ: người có $2n = 46$, ruồi giấm $2n = 8$, đậu Hà Lan $2n = 14$, lúa $2n = 24$.`,
    },
    {
      type: "key",
      title: "Cặp nhiễm sắc thể tương đồng",
      text: r`Hai NST của một cặp tương đồng giống nhau về hình dạng, kích thước và trình tự các locus gene, một chiếc nhận từ bố, một chiếc nhận từ mẹ. Tại cùng một locus, hai chiếc có thể mang hai allele giống nhau hoặc khác nhau. Đừng nhầm với hai chromatid chị em: chúng là hai bản sao của cùng một NST.`,
    },
    {
      type: "text",
      text: r`Ở nhiều loài, bộ NST gồm các cặp NST thường và một cặp NST giới tính. Ở người, nữ có cặp XX, nam có cặp XY. Số lượng NST không nói lên mức độ tiến hoá của loài: nhiều loài thực vật có số NST lớn hơn của người.`,
    },
    { type: "heading", text: "Chức năng của nhiễm sắc thể và cơ sở của sự di truyền" },
    {
      type: "list",
      items: [
        r`Mang gene: mỗi NST chứa nhiều gene, mỗi gene nằm ở một vị trí xác định gọi là locus.`,
        r`Bảo quản thông tin di truyền: DNA được quấn quanh histone và cuộn xoắn nên ít bị đứt gãy.`,
        r`Truyền đạt thông tin di truyền: NST nhân đôi rồi phân li về các tế bào con trong nguyên phân, giảm phân.`,
        r`Điều hoà hoạt động của gene thông qua mức độ cuộn xoắn của từng vùng trên NST.`,
      ],
    },
    {
      type: "text",
      text: r`Vì gene nằm trên NST nên NST đi đâu, gene đi theo đó. Trong nguyên phân, mỗi NST kép tách thành hai NST đơn đi về hai cực, nên hai tế bào con có bộ NST giống hệt tế bào mẹ. Trong giảm phân, hai NST của mỗi cặp tương đồng phân li về hai tế bào khác nhau, nên giao tử chỉ mang $n$ NST. Thụ tinh kết hợp hai giao tử, khôi phục lại bộ $2n$.`,
    },
    {
      type: "list",
      items: [
        r`Các NST tương đồng phân li trong giảm phân nên hai allele của một gene cũng phân li về các giao tử khác nhau (cơ sở của quy luật phân li).`,
        r`Các cặp NST khác nhau phân li độc lập với nhau, tạo nhiều tổ hợp NST khác nhau trong giao tử (cơ sở của quy luật phân li độc lập).`,
        r`Ở kì đầu I, các NST tương đồng tiếp hợp và có thể trao đổi chéo các đoạn chromatid, tạo tổ hợp allele mới (cơ sở của hoán vị gene).`,
      ],
    },
    {
      type: "key",
      title: "Ba quá trình giữ bộ NST ổn định qua các thế hệ",
      text: r`Ở loài sinh sản hữu tính, bộ NST $2n$ được duy trì nhờ sự kết hợp của nguyên phân (giữ nguyên $2n$ qua các thế hệ tế bào), giảm phân (giảm còn $n$ trong giao tử) và thụ tinh ($n + n = 2n$).`,
    },
    { type: "heading", text: "Đếm nhiễm sắc thể qua các kì phân bào" },
    {
      type: "text",
      text: r`Đề thi thường cho bộ NST $2n$ rồi hỏi số NST, số chromatid hoặc số tâm động của một tế bào ở một kì nào đó. Chỉ cần nhớ hai mốc: NST nhân đôi ở kì trung gian (đơn thành kép) và tâm động tách ở kì sau của nguyên phân, kì sau II của giảm phân (kép thành đơn).`,
    },
    {
      type: "table",
      table: {
        head: ["Thời điểm (trong một tế bào)", "Số NST", "Số chromatid", "Số tâm động"],
        rows: [
          ["Nguyên phân: kì đầu, kì giữa", r`$2n$ kép`, r`$4n$`, r`$2n$`],
          ["Nguyên phân: kì sau", r`$4n$ đơn`, r`$0$`, r`$4n$`],
          ["Mỗi tế bào con của nguyên phân", r`$2n$ đơn`, r`$0$`, r`$2n$`],
          ["Giảm phân I: kì đầu, kì giữa, kì sau", r`$2n$ kép`, r`$4n$`, r`$2n$`],
          ["Giảm phân II: kì đầu, kì giữa", r`$n$ kép`, r`$2n$`, r`$n$`],
          ["Giảm phân II: kì sau", r`$2n$ đơn`, r`$0$`, r`$2n$`],
          ["Mỗi giao tử", r`$n$ đơn`, r`$0$`, r`$n$`],
        ],
      },
    },
    {
      type: "key",
      title: "Các công thức hay dùng",
      text: r`Một tế bào nguyên phân $k$ lần liên tiếp tạo ra $2^k$ tế bào con. Số NST đơn mà môi trường cung cấp là $2n \cdot (2^k - 1)$. Một loài có $n$ cặp NST, mỗi cặp gồm hai chiếc khác nhau về nguồn gốc, khi không có trao đổi chéo và đột biến thì tạo tối đa $2^n$ loại giao tử khác nhau về tổ hợp NST.`,
    },
    {
      type: "example",
      q: r`Lúa có bộ nhiễm sắc thể $2n = 24$. Một tế bào rễ lúa đang nguyên phân. Xác định số NST, số chromatid và số tâm động của tế bào này ở kì giữa và ở kì sau.`,
      steps: [
        r`Trước khi nguyên phân, $24$ NST đơn đã nhân đôi thành $24$ NST kép.`,
        r`Kì giữa: $24$ NST kép xếp một hàng trên mặt phẳng xích đạo. Mỗi NST kép có $2$ chromatid nên có $24 \cdot 2 = 48$ chromatid. Số tâm động bằng số NST: $24$.`,
        r`Kì sau: mỗi NST kép tách ở tâm động thành $2$ NST đơn, nên tế bào có $24 \cdot 2 = 48$ NST đơn.`,
        r`NST đơn không còn gọi là chromatid nên số chromatid là $0$. Số tâm động là $48$.`,
        r`Vậy kì giữa: $24$ NST kép, $48$ chromatid, $24$ tâm động. Kì sau: $48$ NST đơn, $0$ chromatid, $48$ tâm động.`,
      ],
    },
    {
      type: "example",
      q: r`Có $5$ tế bào sinh dưỡng của ruồi giấm ($2n = 8$) cùng nguyên phân liên tiếp $3$ lần. Tính số tế bào con tạo ra và số NST đơn mà môi trường nội bào phải cung cấp cho cả quá trình.`,
      steps: [
        r`Mỗi tế bào nguyên phân $3$ lần tạo $2^3 = 8$ tế bào con.`,
        r`$5$ tế bào tạo ra $5 \cdot 8 = 40$ tế bào con.`,
        r`Tổng số NST trong các tế bào con: $40 \cdot 8 = 320$.`,
        r`Số NST có sẵn trong $5$ tế bào ban đầu: $5 \cdot 8 = 40$.`,
        r`Số NST môi trường cung cấp: $320 - 40 = 280$. Kiểm tra bằng công thức: $5 \cdot 8 \cdot (2^3 - 1) = 280$.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đếm NST theo số tâm động, không theo số chromatid. Ở kì giữa, tế bào $2n = 24$ có $24$ NST chứ không phải $48$.`,
        r`Ở kì sau của nguyên phân, số NST trong tế bào tạm thời tăng gấp đôi ($4n$ đơn) vì tế bào chưa chia đôi.`,
        r`Ở kì sau I của giảm phân, tâm động chưa tách: các NST vẫn ở trạng thái kép. Chỉ ở kì sau II chromatid mới tách nhau.`,
        r`Hai chromatid chị em là bản sao của nhau. Hai NST tương đồng thì có nguồn gốc khác nhau (bố và mẹ) và có thể mang các allele khác nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mỗi nucleosome trong nhiễm sắc thể của sinh vật nhân thực gồm`,
      options: [
        r`một đoạn RNA quấn quanh $8$ phân tử histone.`,
        r`một đoạn DNA quấn quanh $8$ phân tử histone.`,
        r`$8$ phân tử DNA quấn quanh một phân tử histone.`,
        r`hai chromatid dính nhau ở tâm động.`,
      ],
      answer: 1,
      explain: r`Nucleosome là đơn vị cấu trúc của NST: một đoạn DNA (khoảng $146$ đến $147$ cặp nucleotide) quấn quanh lõi gồm $8$ phân tử protein histone.`,
    },
    {
      kind: "choice",
      q: r`Thứ tự nào sau đây xếp đúng các mức cấu trúc của nhiễm sắc thể theo đường kính tăng dần?`,
      options: [
        r`Sợi nhiễm sắc $\to$ sợi cơ bản $\to$ sợi siêu xoắn $\to$ chromatid.`,
        r`Sợi cơ bản $\to$ sợi siêu xoắn $\to$ sợi nhiễm sắc $\to$ chromatid.`,
        r`Chromatid $\to$ sợi siêu xoắn $\to$ sợi nhiễm sắc $\to$ sợi cơ bản.`,
        r`Sợi cơ bản $\to$ sợi nhiễm sắc $\to$ sợi siêu xoắn $\to$ chromatid.`,
      ],
      answer: 3,
      explain: r`Chuỗi nucleosome tạo sợi cơ bản (khoảng $10$ nm), cuộn xoắn thành sợi nhiễm sắc ($30$ nm), rồi sợi siêu xoắn ($300$ nm) và cuối cùng là chromatid ($700$ nm).`,
    },
    {
      kind: "choice",
      q: r`Đậu Hà Lan có bộ nhiễm sắc thể $2n = 14$. Một tế bào của loài này đang ở kì sau của nguyên phân có bao nhiêu nhiễm sắc thể đơn?`,
      options: [r`$28$.`, r`$14$.`, r`$7$.`, r`$56$.`],
      answer: 0,
      steps: [
        r`Sau khi nhân đôi, tế bào có $14$ NST kép.`,
        r`Ở kì sau, mỗi NST kép tách thành $2$ NST đơn đi về hai cực.`,
        r`Tế bào chưa chia đôi nên có $14 \cdot 2 = 28$ NST đơn.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một tế bào sinh tinh của một loài động vật có bộ nhiễm sắc thể $2n = 20$ tiến hành giảm phân bình thường.`,
      statements: [
        {
          text: r`Ở kì giữa I, tế bào có $20$ nhiễm sắc thể kép xếp thành hai hàng trên mặt phẳng xích đạo.`,
          answer: true,
          explain: r`Các NST đã nhân đôi từ kì trung gian. Ở kì giữa I, $10$ cặp NST kép tương đồng xếp thành hai hàng.`,
        },
        {
          text: r`Ở kì sau I, tế bào có $40$ nhiễm sắc thể đơn.`,
          answer: false,
          explain: r`Ở kì sau I, hai NST kép của mỗi cặp tương đồng đi về hai cực, tâm động chưa tách. Tế bào vẫn có $20$ NST kép.`,
        },
        {
          text: r`Ở kì sau II, mỗi tế bào có $10$ nhiễm sắc thể đơn.`,
          answer: false,
          explain: r`Mỗi tế bào bước vào giảm phân II có $10$ NST kép. Ở kì sau II, mỗi NST kép tách thành $2$ NST đơn nên có $20$ NST đơn.`,
        },
        {
          text: r`Ở kì giữa II, mỗi tế bào có $10$ nhiễm sắc thể kép với tổng cộng $20$ chromatid.`,
          answer: true,
          explain: r`Sau giảm phân I, mỗi tế bào nhận $n = 10$ NST kép, mỗi NST kép gồm $2$ chromatid: $10 \cdot 2 = 20$ chromatid.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một tế bào sinh dưỡng của một loài có bộ nhiễm sắc thể $2n = 16$ nguyên phân liên tiếp $4$ lần. Môi trường nội bào phải cung cấp bao nhiêu nhiễm sắc thể đơn cho cả quá trình?`,
      answer: "240",
      steps: [
        r`Số tế bào con: $2^4 = 16$.`,
        r`Tổng số NST trong các tế bào con: $16 \cdot 16 = 256$.`,
        r`Tế bào ban đầu đã có sẵn $16$ NST.`,
        r`Số NST môi trường cung cấp: $256 - 16 = 240$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một loài có bộ nhiễm sắc thể $2n = 12$, mỗi cặp nhiễm sắc thể tương đồng gồm hai chiếc có nguồn gốc khác nhau. Nếu giảm phân không có trao đổi chéo và không có đột biến thì loài này tạo ra tối đa bao nhiêu loại giao tử khác nhau về tổ hợp nhiễm sắc thể?`,
      answer: "64",
      steps: [
        r`$2n = 12$ nên có $n = 6$ cặp NST tương đồng.`,
        r`Mỗi giao tử nhận một trong hai chiếc của mỗi cặp: mỗi cặp có $2$ cách.`,
        r`Các cặp phân li độc lập nên nhân số cách: $2^6 = 64$.`,
        r`Vậy có tối đa $64$ loại giao tử.`,
      ],
    },
  ],
};
