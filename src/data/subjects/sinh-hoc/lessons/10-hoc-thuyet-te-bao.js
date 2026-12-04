// Sinh học 10, chương 2 (Thành phần hoá học của tế bào): Khái quát về tế bào và học thuyết tế bào.
const r = String.raw;

const htbKhoi = `<svg viewBox="0 0 400 232" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<text x="200" y="18" text-anchor="middle" font-weight="bold" stroke="none">Cạnh tăng thì tỉ lệ S/V giảm</text>
<g stroke-width="1.3" fill="none">
<rect x="40" y="130" width="20" height="20"/><path d="M40 130 L48 122 L68 122 L60 130 M60 150 L68 142 L68 122"/>
<rect x="140" y="110" width="40" height="40"/><path d="M140 110 L156 94 L196 94 L180 110 M180 150 L196 134 L196 94"/>
<rect x="260" y="70" width="80" height="80"/><path d="M260 70 L292 38 L372 38 L340 70 M340 150 L372 118 L372 38"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="54" y="172">cạnh 1 µm</text><text x="54" y="188">S = 6 µm²</text><text x="54" y="204">V = 1 µm³</text><text x="54" y="222" font-weight="bold">S/V = 6</text>
<text x="168" y="172">cạnh 2 µm</text><text x="168" y="188">S = 24 µm²</text><text x="168" y="204">V = 8 µm³</text><text x="168" y="222" font-weight="bold">S/V = 3</text>
<text x="316" y="172">cạnh 4 µm</text><text x="316" y="188">S = 96 µm²</text><text x="316" y="204">V = 64 µm³</text><text x="316" y="222" font-weight="bold">S/V = 1,5</text>
</g>
</svg>`;

export default {
  title: "Khái quát về tế bào và học thuyết tế bào",
  goals: [
    r`Trình bày được quá trình hình thành học thuyết tế bào và ba nội dung chính của học thuyết tế bào hiện đại.`,
    r`Giải thích được vì sao tế bào là đơn vị cấu trúc và chức năng của cơ thể sống.`,
    r`Tính được tỉ lệ diện tích bề mặt trên thể tích (S/V) và dùng nó giải thích vì sao tế bào thường rất nhỏ.`,
  ],
  blocks: [
    { type: "heading", text: "Học thuyết tế bào ra đời thế nào?" },
    {
      type: "text",
      text: r`Tế bào quá nhỏ để thấy bằng mắt thường, nên chỉ khi có kính hiển vi con người mới biết đến chúng. Học thuyết tế bào hình thành dần qua gần hai thế kỉ, nhờ đóng góp của nhiều nhà khoa học.`,
    },
    {
      type: "table",
      table: {
        head: ["Thời gian", "Nhà khoa học", "Đóng góp"],
        rows: [
          ["1665", "Robert Hooke (Anh)", "Quan sát lát mỏng vỏ bần dưới kính hiển vi tự chế, thấy nhiều ô nhỏ và gọi là cell (tế bào). Thực ra đó là thành của các tế bào đã chết."],
          ["Những năm 1670", "Antonie van Leeuwenhoek (Hà Lan)", "Tự mài thấu kính, lần đầu quan sát được tế bào sống: vi sinh vật trong giọt nước, tinh trùng, hồng cầu."],
          ["1838", "Matthias Schleiden (Đức)", "Kết luận: mọi thực vật đều được cấu tạo từ tế bào."],
          ["1839", "Theodor Schwann (Đức)", "Kết luận: động vật cũng được cấu tạo từ tế bào. Cùng Schleiden đề xuất học thuyết tế bào."],
          ["1855", "Rudolf Virchow (Đức)", "Bổ sung: tế bào chỉ được sinh ra từ tế bào có trước."],
        ],
      },
    },
    {
      type: "key",
      title: "Học thuyết tế bào hiện đại",
      text: r`(1) Tất cả sinh vật đều được cấu tạo từ một hoặc nhiều tế bào. (2) Tế bào là đơn vị cấu trúc và chức năng cơ bản của cơ thể sống. (3) Tế bào chỉ được sinh ra từ tế bào có trước bằng cách phân chia.`,
    },
    {
      type: "text",
      text: r`Ngày nay người ta còn biết thêm: mọi tế bào đều chứa vật chất di truyền là DNA, được truyền từ tế bào mẹ sang tế bào con khi phân chia; các tế bào có thành phần hoá học và các hoạt động trao đổi chất cơ bản giống nhau. Đây là bằng chứng các sinh vật có chung nguồn gốc.`,
    },
    { type: "heading", text: "Tế bào là đơn vị cấu trúc và chức năng" },
    {
      type: "list",
      items: [
        r`Đơn vị cấu trúc: mọi cơ thể đều được xây từ tế bào. Sinh vật đơn bào (vi khuẩn, trùng giày, nấm men) chỉ có một tế bào; cơ thể người có hàng chục nghìn tỉ tế bào.`,
        r`Đơn vị chức năng: mọi hoạt động sống (trao đổi chất, sinh trưởng, sinh sản, cảm ứng) đều diễn ra trong tế bào. Cơ co được là nhờ tế bào cơ co; ta suy nghĩ được là nhờ hoạt động của các tế bào thần kinh.`,
        r`Mọi tế bào đều có ba thành phần cơ bản: màng sinh chất bao bọc; tế bào chất chứa ribosome và các bào quan; nhân hoặc vùng nhân chứa DNA. Dựa vào cấu trúc nhân, có tế bào nhân sơ và tế bào nhân thực (học ở chương sau).`,
      ],
    },
    {
      type: "text",
      text: r`Virus không có cấu tạo tế bào và chỉ nhân lên được khi ở trong tế bào chủ. Vì vậy virus không mâu thuẫn với học thuyết tế bào: nó không tự sống được bên ngoài tế bào.`,
    },
    { type: "heading", text: "Vì sao tế bào thường rất nhỏ?" },
    {
      type: "text",
      text: r`Phần lớn tế bào có kích thước khoảng $1 - 100$ µm: vi khuẩn chỉ vài µm, tế bào động vật và thực vật thường $10 - 100$ µm. Tế bào lấy chất dinh dưỡng, oxygen và thải chất thải qua bề mặt là màng sinh chất. Nhu cầu trao đổi chất thì tỉ lệ với thể tích.`,
    },
    {
      type: "figure",
      svg: htbKhoi,
      caption: r`Mô hình tế bào hình lập phương cạnh $a$: $S = 6a^2$, $V = a^3$, nên $S/V = \dfrac{6}{a}$. Cạnh tăng gấp đôi thì S/V giảm một nửa.`,
    },
    {
      type: "key",
      title: "Tỉ lệ S/V",
      text: r`Khi tế bào lớn lên, thể tích ($V$) tăng nhanh hơn diện tích bề mặt ($S$), nên tỉ lệ $S/V$ giảm. Tế bào nhỏ có $S/V$ lớn: mỗi đơn vị thể tích có nhiều bề mặt để trao đổi chất, các chất cũng khuếch tán đến mọi nơi trong tế bào nhanh hơn.`,
    },
    {
      type: "example",
      q: r`Coi một tế bào là hình lập phương. Tính tỉ lệ $S/V$ của tế bào cạnh $2$ µm và tế bào cạnh $10$ µm. Tế bào nào trao đổi chất với môi trường hiệu quả hơn?`,
      steps: [
        r`Tế bào cạnh $2$ µm: $S = 6 \cdot 2^2 = 24$ µm², $V = 2^3 = 8$ µm³, $S/V = \dfrac{24}{8} = 3$.`,
        r`Tế bào cạnh $10$ µm: $S = 6 \cdot 10^2 = 600$ µm², $V = 10^3 = 1000$ µm³, $S/V = \dfrac{600}{1000} = 0{,}6$.`,
        r`Tỉ lệ của tế bào nhỏ gấp $\dfrac{3}{0{,}6} = 5$ lần tế bào lớn (đúng bằng tỉ số cạnh $\dfrac{10}{2}$).`,
        r`Vậy tế bào cạnh $2$ µm trao đổi chất hiệu quả hơn vì mỗi µm³ thể tích có nhiều diện tích màng hơn.`,
      ],
    },
    {
      type: "example",
      q: r`Một khối lập phương cạnh $4$ µm được chia thành các khối nhỏ cạnh $1$ µm. Tổng thể tích không đổi. Tổng diện tích bề mặt tăng bao nhiêu lần?`,
      steps: [
        r`Số khối nhỏ: $\left(\dfrac{4}{1}\right)^3 = 64$ khối.`,
        r`Diện tích khối lớn: $6 \cdot 4^2 = 96$ µm².`,
        r`Tổng diện tích các khối nhỏ: $64 \cdot 6 \cdot 1^2 = 384$ µm².`,
        r`$\dfrac{384}{96} = 4$. Tổng diện tích tăng $4$ lần. Đó là lí do cơ thể lớn được tạo từ rất nhiều tế bào nhỏ, chứ không phải từ vài tế bào khổng lồ.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Robert Hooke đặt tên "tế bào" nhưng chỉ thấy thành tế bào chết của vỏ bần. Leeuwenhoek mới là người đầu tiên thấy tế bào sống.`,
        r`Schleiden và Schwann đề xuất học thuyết tế bào; ý "tế bào sinh ra từ tế bào có trước" là của Virchow.`,
        r`Khi tế bào lớn lên, $S/V$ giảm chứ không tăng.`,
        r`Một số tế bào rất lớn (trứng chim, tế bào thần kinh dài cả mét) là ngoại lệ: trứng chứa chủ yếu chất dự trữ ít hoạt động, còn tế bào thần kinh dài nhưng rất mảnh.`,
        r`Virus không có cấu tạo tế bào nên không phải là ví dụ bác bỏ học thuyết tế bào.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ai là người đầu tiên dùng từ "cell" (tế bào) khi mô tả những ô nhỏ thấy được trong lát vỏ bần?`,
      options: [r`Theodor Schwann.`, r`Rudolf Virchow.`, r`Robert Hooke.`, r`Antonie van Leeuwenhoek.`],
      answer: 2,
      explain: r`Năm 1665, Robert Hooke quan sát vỏ bần và gọi các ô nhỏ là cell. Leeuwenhoek thấy tế bào sống; Schwann cùng Schleiden đề xuất học thuyết; Virchow bổ sung ý tế bào sinh ra từ tế bào có trước.`,
    },
    {
      kind: "choice",
      q: r`Nội dung nào KHÔNG thuộc học thuyết tế bào hiện đại?`,
      options: [
        r`Tất cả sinh vật đều được cấu tạo từ một hoặc nhiều tế bào.`,
        r`Tế bào là đơn vị cấu trúc và chức năng cơ bản của cơ thể sống.`,
        r`Tế bào chỉ được sinh ra từ tế bào có trước.`,
        r`Tế bào có thể tự hình thành từ các chất vô cơ trong môi trường.`,
      ],
      answer: 3,
      explain: r`Học thuyết khẳng định tế bào chỉ sinh ra từ tế bào có trước bằng phân chia; tế bào không tự hình thành từ chất vô cơ.`,
    },
    {
      kind: "tf",
      q: r`Coi các tế bào là hình lập phương. Xét các nhận định về kích thước và khả năng trao đổi chất của tế bào.`,
      statements: [
        {
          text: r`Tế bào cạnh $5$ µm có tỉ lệ $S/V = 1{,}2$ µm⁻¹.`,
          answer: true,
          steps: [r`$S = 6 \cdot 25 = 150$ µm², $V = 125$ µm³.`, r`$S/V = \dfrac{150}{125} = 1{,}2$. Nhận định đúng.`],
        },
        {
          text: r`Khi cạnh tế bào tăng gấp đôi thì tỉ lệ $S/V$ cũng tăng gấp đôi.`,
          answer: false,
          explain: r`Sai. $S/V = \dfrac{6}{a}$ nên khi cạnh $a$ tăng gấp đôi, $S/V$ giảm một nửa.`,
        },
        {
          text: r`Với cùng tổng thể tích, nhiều tế bào nhỏ có tổng diện tích bề mặt lớn hơn một tế bào lớn.`,
          answer: true,
          explain: r`Đúng. Ví dụ chia khối cạnh $4$ µm thành 64 khối cạnh $1$ µm thì tổng diện tích tăng từ $96$ lên $384$ µm².`,
        },
        {
          text: r`Virus sống được nhưng không có cấu tạo tế bào, nên virus bác bỏ học thuyết tế bào.`,
          answer: false,
          explain: r`Sai. Virus chỉ nhân lên được bên trong tế bào chủ, ngoài tế bào nó không biểu hiện sự sống. Vì vậy nó không mâu thuẫn với học thuyết tế bào.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một khối lập phương cạnh $6$ µm được chia thành các khối nhỏ cạnh $2$ µm. Tổng diện tích bề mặt của các khối nhỏ gấp bao nhiêu lần diện tích bề mặt của khối ban đầu?`,
      answer: "3",
      steps: [
        r`Số khối nhỏ: $\left(\dfrac{6}{2}\right)^3 = 27$.`,
        r`Diện tích khối lớn: $6 \cdot 6^2 = 216$ µm².`,
        r`Tổng diện tích khối nhỏ: $27 \cdot 6 \cdot 2^2 = 648$ µm².`,
        r`$\dfrac{648}{216} = 3$. Đáp số: $3$.`,
      ],
    },
    {
      kind: "short",
      q: r`Coi một tế bào là hình lập phương cạnh $8$ µm. Tính tỉ lệ $S/V$ (đơn vị µm⁻¹, viết dưới dạng số thập phân).`,
      answer: "0,75",
      steps: [
        r`$S = 6 \cdot 8^2 = 384$ µm².`,
        r`$V = 8^3 = 512$ µm³.`,
        r`$S/V = \dfrac{384}{512} = 0{,}75$. Đáp số: $0{,}75$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trùng giày là sinh vật đơn bào nhưng vẫn tự lấy thức ăn, tiêu hoá, thải chất thải và sinh sản. Điều này chứng tỏ`,
      options: [
        r`trùng giày không có cấu tạo tế bào.`,
        r`tế bào là đơn vị chức năng cơ bản của sự sống.`,
        r`sinh vật đơn bào không cần trao đổi chất.`,
        r`chỉ sinh vật đa bào mới có đủ các đặc trưng sống.`,
      ],
      answer: 1,
      explain: r`Một tế bào duy nhất thực hiện được mọi hoạt động sống, chứng tỏ tế bào là đơn vị chức năng cơ bản của sự sống.`,
    },
  ],
};
