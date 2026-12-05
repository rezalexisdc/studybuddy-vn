// Tin học 10, chủ đề 4 (chung): Đối tượng đồ hoạ, đường và văn bản trong bản vẽ vectơ (Inkscape).
const r = String.raw;

// Một đường Bezier có 3 nút (ô vuông) và các tay nắm (đoạn thẳng có chấm tròn ở đầu).
const bezierFigure =
  `<svg viewBox="0 0 320 200" role="img" aria-label="Đường cong Bezier với ba nút và các tay nắm" font-size="12" fill="currentColor">` +
  `<path d="M 30 120 C 60 30, 140 30, 170 100 S 260 160, 290 70" fill="none" stroke="currentColor" stroke-width="3"/>` +
  `<g stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.7">` +
  `<line x1="30" y1="120" x2="60" y2="30"/><line x1="140" y1="30" x2="200" y2="170"/><line x1="290" y1="70" x2="260" y2="160"/>` +
  `</g>` +
  `<g fill="currentColor" fill-opacity="0.7"><circle cx="60" cy="30" r="4"/><circle cx="140" cy="30" r="4"/><circle cx="200" cy="170" r="4"/><circle cx="260" cy="160" r="4"/></g>` +
  `<g fill="none" stroke="currentColor" stroke-width="2"><rect x="25" y="115" width="10" height="10"/><rect x="165" y="95" width="10" height="10"/><rect x="285" y="65" width="10" height="10"/></g>` +
  `<text x="20" y="145">nút 1</text><text x="180" y="96">nút 2</text><text x="280" y="55">nút 3</text>` +
  `<text x="70" y="26">tay nắm</text><text x="210" y="185">tay nắm</text>` +
  `</svg>`;

export default {
  title: "Đối tượng đồ hoạ, đường và văn bản trong bản vẽ vectơ",
  goals: [
    r`Vẽ được các hình cơ bản trong Inkscape và đặt màu tô, nét viền cho chúng.`,
    r`Hiểu đường Bezier gồm các nút và tay nắm; biết sửa hình dạng bằng cách kéo nút.`,
    r`Biết nhóm, ghép đối tượng, thay đổi thứ tự lớp trên dưới, tạo chữ và đặt chữ theo đường.`,
  ],
  blocks: [
    { type: "heading", text: "Hình cơ bản, màu tô và nét viền" },
    {
      type: "text",
      text: r`Trong Inkscape, mỗi thứ vẽ ra là một đối tượng riêng: chọn được, kéo đi được, đổi màu được mà không ảnh hưởng đến đối tượng khác. Thanh công cụ bên trái có sẵn các công cụ vẽ hình cơ bản: hình chữ nhật, hình elip (kéo đều hai chiều thì thành hình tròn), đa giác và ngôi sao (chọn số góc, độ nhọn của cánh sao).`,
    },
    {
      type: "key",
      title: "Màu tô (Fill) và nét viền (Stroke)",
      text: r`Mỗi đối tượng có hai phần màu. Fill là màu tô bên trong hình. Stroke là đường viền bao quanh hình, có màu, độ dày và kiểu nét (liền, đứt). Fill có thể là một màu đơn, màu chuyển (gradient), hoa văn, hoặc để trống. Cả hai chỉnh trong hộp thoại Fill and Stroke (menu Object).`,
    },
    {
      type: "text",
      text: r`Ví dụ: một hình tròn có Fill màu vàng, Stroke màu cam dày 4 px trông như một đồng xu. Bỏ Fill (để trống) thì chỉ còn chiếc vòng cam; bỏ Stroke thì chỉ còn hình tròn vàng không viền.`,
    },
    { type: "heading", text: "Đường Bezier, nút và tay nắm" },
    {
      type: "text",
      text: r`Hình cơ bản chưa đủ để vẽ một chiếc lá hay một nét chữ uốn lượn. Khi đó ta dùng công cụ bút vẽ đường Bezier (Pen). Mỗi lần bấm chuột là đặt một nút; giữ chuột và kéo thì nút sinh ra tay nắm, làm đoạn đường bị uốn cong.`,
    },
    {
      type: "figure",
      svg: bezierFigure,
      caption: "Đường Bezier đi qua các nút (ô vuông). Tay nắm (nét đứt) ở mỗi nút quyết định đường cong uốn theo hướng nào và cong nhiều hay ít.",
    },
    {
      type: "list",
      items: [
        r`Nút (node): điểm mà đường đi qua. Giữa hai nút liền nhau là một đoạn thẳng hoặc đoạn cong.`,
        r`Tay nắm: kéo đầu tay nắm thì đường cong đổi hướng; tay nắm càng dài thì đoạn cong càng phình.`,
        r`Nút trơn: hai tay nắm nằm trên một đường thẳng, đường đi qua nút mềm mại (như nút 2 trong hình). Nút góc: hai tay nắm độc lập, đường gãy tại nút tạo thành góc nhọn.`,
        r`Công cụ sửa nút (Node) dùng để chọn, kéo, thêm, xoá nút và đổi kiểu nút. Muốn sửa nút của hình chữ nhật hay ngôi sao, trước hết phải đổi hình đó thành đường (Path, Object to Path).`,
      ],
    },
    { type: "heading", text: "Nhóm, ghép và thứ tự lớp" },
    {
      type: "table",
      table: {
        head: ["Thao tác", "Ở đâu", "Kết quả"],
        rows: [
          ["Nhóm (Group)", "Object, Group (Ctrl+G)", "Các đối tượng di chuyển, co giãn cùng nhau nhưng vẫn là những đối tượng riêng; tách nhóm (Ungroup) thì trở lại như cũ"],
          ["Hợp (Union)", "Path, Union", "Các hình gộp thành một hình mới theo đường bao chung"],
          ["Hiệu (Difference)", "Path, Difference", "Hình nằm dưới bị khoét đi phần trùng với hình nằm trên"],
          ["Giao (Intersection)", "Path, Intersection", "Chỉ giữ lại phần chung của các hình"],
        ],
      },
    },
    {
      type: "key",
      title: "Thứ tự lớp trên dưới",
      text: r`Đối tượng vẽ sau nằm đè lên đối tượng vẽ trước. Muốn đổi thứ tự, chọn đối tượng rồi dùng menu Object: Raise to Top (lên trên cùng), Lower to Bottom (xuống dưới cùng), Raise (lên một lớp), Lower (xuống một lớp).`,
    },
    { type: "heading", text: "Đối tượng văn bản" },
    {
      type: "text",
      text: r`Công cụ văn bản (Text) cho phép gõ chữ vào bản vẽ. Chữ cũng là một đối tượng: đổi phông, cỡ chữ, màu tô, nét viền như các hình khác. Muốn chữ chạy theo một đường cong (ví dụ chữ xếp vòng quanh logo), chọn cả đối tượng chữ lẫn đường rồi dùng Text, Put on Path. Sửa đường thì chữ chạy theo đường mới.`,
    },
    {
      type: "example",
      q: r`Vẽ một mặt trăng khuyết màu vàng từ hai hình tròn bằng nhau. Nêu các bước trong Inkscape.`,
      steps: [
        r`Dùng công cụ elip, giữ phím Ctrl khi kéo để được hình tròn A. Đặt Fill vàng, bỏ Stroke.`,
        r`Nhân đôi A (Edit, Duplicate) được hình tròn B, kéo B sang phải một chút để hai hình chồng lên nhau một phần. B là bản sao nên nằm trên A.`,
        r`Chọn cả hai hình, dùng Path, Difference: hình nằm dưới (A) bị khoét đi phần trùng với hình nằm trên (B), và B biến mất.`,
        r`Còn lại một hình lưỡi liềm màu vàng: mặt trăng khuyết. Đây là một đối tượng duy nhất, sửa nút được bằng công cụ Node.`,
      ],
    },
    {
      type: "example",
      q: r`Lan vẽ một bức tranh theo thứ tự: bầu trời xanh (hình chữ nhật phủ cả trang), mặt trời, ngôi nhà. Sau đó Lan vẽ thêm một đám mây to, đám mây che mất mặt trời. Lan muốn mặt trời hiện ra trước đám mây nhưng bầu trời vẫn ở dưới cùng. Lan nên làm gì?`,
      steps: [
        r`Thứ tự lớp hiện tại, từ dưới lên: bầu trời, mặt trời, ngôi nhà, đám mây. Đám mây vẽ sau cùng nên ở trên cùng.`,
        r`Chọn mặt trời rồi dùng Object, Raise to Top: mặt trời lên trên cùng, đè lên đám mây.`,
        r`Bầu trời không bị chọn nên vẫn ở dưới cùng.`,
        r`Thứ tự mới từ dưới lên: bầu trời, ngôi nhà, đám mây, mặt trời.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong Inkscape, muốn kéo từng nút để sửa hình dạng của một đường cong, ta dùng công cụ nào?`,
      options: [r`Công cụ văn bản (Text)`, r`Công cụ hình chữ nhật`, r`Công cụ sửa nút (Node)`, r`Công cụ elip`],
      answer: 2,
      explain: r`Công cụ Node cho phép chọn, kéo, thêm, xoá nút và kéo tay nắm. Các công cụ còn lại dùng để tạo đối tượng mới.`,
    },
    {
      kind: "choice",
      q: r`Một hình tròn có bên trong màu đỏ và đường viền màu xanh dương dày 3 px. Phát biểu nào đúng?`,
      options: [
        r`Fill màu đỏ, Stroke màu xanh dương`,
        r`Fill màu xanh dương, Stroke màu đỏ`,
        r`Fill và Stroke đều màu đỏ`,
        r`Hình không có Stroke`,
      ],
      answer: 0,
      explain: r`Fill là màu tô bên trong, Stroke là đường viền. Bên trong đỏ, viền xanh dương nên Fill đỏ, Stroke xanh dương.`,
    },
    {
      kind: "choice",
      q: r`Bạn Duy muốn dòng chữ "CÂU LẠC BỘ TIN HỌC" xếp cong theo nửa vòng tròn phía trên logo. Duy nên dùng chức năng nào?`,
      options: [r`Object, Group`, r`Text, Put on Path`, r`Path, Union`, r`Object, Lower to Bottom`],
      answer: 1,
      explain: r`Put on Path đặt chữ chạy dọc theo một đường. Group chỉ gom các đối tượng; Union gộp hình; Lower to Bottom đổi thứ tự lớp.`,
    },
    {
      kind: "tf",
      q: r`Trong một bản vẽ Inkscape có một hình vuông màu xanh và một hình tròn màu vàng chồng lên nhau một phần. Hình tròn được vẽ sau.`,
      statements: [
        {
          text: r`Ở phần chồng nhau, ta nhìn thấy màu vàng của hình tròn.`,
          answer: true,
          explain: r`Đối tượng vẽ sau nằm trên. Hình tròn vẽ sau nên che phần chồng lên hình vuông (khi Fill của nó không trong suốt).`,
        },
        {
          text: r`Sau khi nhóm (Group) hai hình, chúng trở thành một hình duy nhất và không tách lại được.`,
          answer: false,
          explain: r`Nhóm chỉ gom các đối tượng để thao tác cùng nhau; mỗi hình vẫn là đối tượng riêng. Ungroup là tách ra như cũ.`,
        },
        {
          text: r`Chọn cả hai hình rồi dùng Path, Union thì được một hình mới có đường bao chung của cả hai.`,
          answer: true,
          explain: r`Union (hợp) gộp các hình thành một đường duy nhất theo đường bao ngoài cùng.`,
        },
        {
          text: r`Muốn hình vuông nằm trên hình tròn, phải xoá hình tròn rồi vẽ lại.`,
          answer: false,
          explain: r`Chỉ cần chọn hình vuông và dùng Object, Raise to Top (hoặc Raise), hoặc chọn hình tròn rồi dùng Lower to Bottom.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn My vẽ lần lượt ba hình chồng lên nhau: hình A, rồi hình B, rồi hình C. Sau đó My chọn hình A và dùng Object, Raise to Top. Thứ tự các hình từ trên xuống dưới là gì?`,
      options: [r`C, B, A`, r`A, B, C`, r`B, A, C`, r`A, C, B`],
      answer: 3,
      steps: [
        r`Hình vẽ sau nằm trên. Lúc đầu, từ trên xuống: C, B, A.`,
        r`Raise to Top đưa hình A lên trên cùng.`,
        r`Thứ tự của B và C với nhau không đổi: C vẫn trên B.`,
        r`Từ trên xuống: A, C, B.`,
      ],
    },
  ],
};
