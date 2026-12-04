// Sinh học 10, chương 3 (Cấu trúc tế bào): Màng sinh chất, thành tế bào và bộ khung tế bào.
const r = String.raw;

const memModel = `<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke="none"><circle cx="20" cy="67" r="5"/><circle cx="20" cy="133" r="5"/><circle cx="34" cy="67" r="5"/><circle cx="34" cy="133" r="5"/><circle cx="48" cy="67" r="5"/><circle cx="48" cy="133" r="5"/><circle cx="62" cy="67" r="5"/><circle cx="62" cy="133" r="5"/><circle cx="76" cy="67" r="5"/><circle cx="76" cy="133" r="5"/><circle cx="146" cy="67" r="5"/><circle cx="146" cy="133" r="5"/><circle cx="160" cy="67" r="5"/><circle cx="160" cy="133" r="5"/><circle cx="174" cy="67" r="5"/><circle cx="174" cy="133" r="5"/><circle cx="188" cy="67" r="5"/><circle cx="188" cy="133" r="5"/><circle cx="202" cy="67" r="5"/><circle cx="202" cy="133" r="5"/><circle cx="272" cy="67" r="5"/><circle cx="272" cy="133" r="5"/><circle cx="286" cy="67" r="5"/><circle cx="286" cy="133" r="5"/><circle cx="300" cy="67" r="5"/><circle cx="300" cy="133" r="5"/><circle cx="314" cy="67" r="5"/><circle cx="314" cy="133" r="5"/><circle cx="328" cy="67" r="5"/><circle cx="328" cy="133" r="5"/><circle cx="342" cy="67" r="5"/><circle cx="342" cy="133" r="5"/><circle cx="356" cy="67" r="5"/><circle cx="356" cy="133" r="5"/><circle cx="370" cy="67" r="5"/><circle cx="370" cy="133" r="5"/><circle cx="384" cy="67" r="5"/><circle cx="384" cy="133" r="5"/></g>
<path fill="none" stroke-width="1" d="M18 72V97M22 72V97M18 103V128M22 103V128M32 72V97M36 72V97M32 103V128M36 103V128M46 72V97M50 72V97M46 103V128M50 103V128M60 72V97M64 72V97M60 103V128M64 103V128M74 72V97M78 72V97M74 103V128M78 103V128M144 72V97M148 72V97M144 103V128M148 103V128M158 72V97M162 72V97M158 103V128M162 103V128M172 72V97M176 72V97M172 103V128M176 103V128M186 72V97M190 72V97M186 103V128M190 103V128M200 72V97M204 72V97M200 103V128M204 103V128M270 72V97M274 72V97M270 103V128M274 103V128M284 72V97M288 72V97M284 103V128M288 103V128M298 72V97M302 72V97M298 103V128M302 103V128M312 72V97M316 72V97M312 103V128M316 103V128M326 72V97M330 72V97M326 103V128M330 103V128M340 72V97M344 72V97M340 103V128M344 103V128M354 72V97M358 72V97M354 103V128M358 103V128M368 72V97M372 72V97M368 103V128M372 103V128M382 72V97M386 72V97M382 103V128M386 103V128"/>
<rect x="179" y="76" width="5" height="18" rx="2" stroke="none"/>
<g fill="none" stroke-width="1.4"><ellipse cx="110" cy="100" rx="18" ry="42"/><ellipse cx="219" cy="100" rx="11" ry="40"/><ellipse cx="245" cy="100" rx="11" ry="40"/><ellipse cx="300" cy="148" rx="20" ry="9"/>
<path d="M110 58V40M110 40L101 32M110 40L119 32M342 62V46M342 46L335 38M342 46L349 38"/></g>
<g stroke="none"><circle cx="110" cy="40" r="3"/><circle cx="101" cy="32" r="3"/><circle cx="119" cy="32" r="3"/><circle cx="342" cy="46" r="3"/><circle cx="335" cy="38" r="3"/><circle cx="349" cy="38" r="3"/></g>
<g fill="none" stroke-width="1"><line x1="232" y1="28" x2="232" y2="62"/><line x1="110" y1="170" x2="110" y2="144"/><line x1="200" y1="170" x2="183" y2="95"/><line x1="300" y1="170" x2="300" y2="158"/><line x1="368" y1="186" x2="363" y2="138"/></g>
<g stroke="none" text-anchor="middle"><text x="110" y="22">Glycoprotein</text><text x="232" y="22">Kênh protein</text><text x="342" y="22">Glycolipid</text>
<text x="110" y="182">Protein xuyên màng</text><text x="200" y="182">Cholesterol</text><text x="300" y="182">Protein bám màng</text><text x="396" y="199" text-anchor="end">Lớp kép phospholipid</text></g>
<g stroke="none" font-size="11" font-style="italic"><text x="4" y="48">Ngoài tế bào</text><text x="4" y="160">Bào tương</text></g>
</svg>`;

export default {
  title: "Màng sinh chất, thành tế bào và bộ khung tế bào",
  goals: [
    r`Mô tả được cấu tạo màng sinh chất theo mô hình khảm động và nêu được chức năng của từng thành phần.`,
    r`Trình bày được cấu tạo, chức năng của thành tế bào, chất nền ngoại bào và bộ khung tế bào.`,
    r`Giải thích được các thí nghiệm cho thấy màng là lớp kép phospholipid và có tính động.`,
  ],
  blocks: [
    { type: "heading", text: "Mô hình khảm động" },
    {
      type: "text",
      text: r`Theo mô hình khảm động (Singer và Nicolson, 1972), màng sinh chất là một lớp kép phospholipid, trong đó có các phân tử protein nằm xen kẽ như những mảnh khảm. Các phân tử phospholipid và nhiều protein có thể dịch chuyển trong màng, nên màng có tính "động" (lỏng), không cứng.`,
    },
    {
      type: "figure",
      svg: memModel,
      caption: r`Đầu phospholipid ưa nước quay ra hai phía tiếp xúc với nước; đuôi kị nước quay vào trong. Carbohydrate chỉ gắn ở mặt ngoài màng.`,
    },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Đặc điểm", "Vai trò"],
        rows: [
          ["Phospholipid", "Đầu ưa nước, hai đuôi acid béo kị nước; xếp thành lớp kép", "Khung cơ bản của màng; chỉ cho chất nhỏ, không phân cực đi qua dễ dàng"],
          ["Protein xuyên màng", "Đi xuyên qua lớp kép", "Làm kênh, chất mang vận chuyển chất; làm thụ thể nhận tín hiệu"],
          ["Protein bám màng", "Bám ở mặt trong hoặc mặt ngoài màng", "Làm enzyme, neo màng vào bộ khung tế bào"],
          ["Cholesterol", "Xen giữa các phân tử phospholipid (tế bào động vật)", "Ổn định độ lỏng của màng khi nhiệt độ thay đổi"],
          ["Glycoprotein, glycolipid", "Chuỗi carbohydrate gắn vào protein hoặc lipid, ở mặt ngoài", "Làm dấu chuẩn giúp các tế bào nhận biết nhau, nhận biết tế bào lạ"],
        ],
      },
    },
    {
      type: "key",
      title: "Chức năng của màng sinh chất",
      text: r`Màng có tính bán thấm: kiểm soát chọn lọc các chất ra vào tế bào. Ngoài ra màng tiếp nhận và truyền thông tin (qua thụ thể), giúp tế bào nhận biết nhau (qua glycoprotein), là nơi gắn của enzyme và giúp các tế bào liên kết với nhau.`,
    },
    {
      type: "example",
      q: r`Người ta dung hợp một tế bào chuột với một tế bào người. Protein màng của chuột được đánh dấu màu xanh, của người màu đỏ. Ngay sau khi dung hợp, hai màu nằm ở hai nửa riêng. Sau 40 phút ở 37 °C, hai màu trộn đều khắp màng. Nếu giữ ở 15 °C, hai màu hầu như vẫn tách riêng. Rút ra kết luận gì?`,
      steps: [
        r`Hai màu trộn đều sau một thời gian: protein đã di chuyển trong màng.`,
        r`Vậy màng không cứng mà có tính lỏng, protein có thể dịch chuyển trong lớp phospholipid.`,
        r`Ở nhiệt độ thấp, lớp phospholipid kém lỏng hơn nên protein gần như không di chuyển.`,
        r`Kết luận: màng có cấu trúc khảm động, và độ lỏng của màng phụ thuộc nhiệt độ.`,
      ],
    },
    {
      type: "example",
      q: r`Tách hết lipid từ màng của một mẫu hồng cầu (hồng cầu người không có nhân và bào quan có màng), trải lên mặt nước thành một lớp đơn phân tử thì phủ được $1{,}08$ m². Tổng diện tích bề mặt của các hồng cầu đó là $0{,}54$ m². Rút ra điều gì về cấu tạo màng?`,
      steps: [
        r`Hồng cầu người chỉ có màng sinh chất, nên toàn bộ lipid tách ra là lipid của màng sinh chất.`,
        r`Tỉ số diện tích: $\dfrac{1{,}08}{0{,}54} = 2$.`,
        r`Lớp lipid đơn phủ được diện tích gấp đôi bề mặt tế bào, tức lipid đủ xếp thành 2 lớp quanh tế bào.`,
        r`Kết luận: màng sinh chất là lớp kép lipid.`,
      ],
    },
    { type: "heading", text: "Thành tế bào và chất nền ngoại bào" },
    {
      type: "list",
      items: [
        r`Thực vật: thành tế bào bằng cellulose, giữ hình dạng, bảo vệ tế bào, chống vỡ khi tế bào hút nhiều nước. Các tế bào cạnh nhau thông với nhau qua cầu sinh chất xuyên qua thành.`,
        r`Nấm: thành tế bào bằng chitin. Vi khuẩn: thành bằng peptidoglycan.`,
        r`Tế bào động vật không có thành, nhưng bên ngoài màng có chất nền ngoại bào gồm glycoprotein (như collagen) và các chất khác. Chất nền ngoại bào giúp các tế bào liên kết thành mô và tham gia thu nhận thông tin.`,
      ],
    },
    { type: "heading", text: "Bộ khung tế bào" },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Cấu tạo", "Vai trò nổi bật"],
        rows: [
          ["Vi ống", "Ống rỗng từ protein tubulin, lớn nhất (đường kính khoảng 25 nm)", "Tạo thoi phân bào, roi và lông; làm đường ray vận chuyển bào quan"],
          ["Vi sợi", "Sợi từ protein actin, mảnh nhất (khoảng 7 nm)", "Tham gia co cơ, chuyển động kiểu amip, phân chia tế bào chất"],
          ["Sợi trung gian", "Sợi protein bền, trung bình (khoảng 8 - 12 nm)", "Nâng đỡ, chịu lực kéo, giữ nhân và bào quan ở vị trí"],
        ],
      },
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đuôi phospholipid kị nước quay vào giữa màng, đầu ưa nước quay ra hai phía. Đừng vẽ ngược.`,
        r`Cholesterol có trong màng tế bào động vật, gần như không có ở màng tế bào thực vật và vi khuẩn.`,
        r`Carbohydrate của màng chỉ ở mặt ngoài, nên hai mặt của màng không giống nhau.`,
        r`Thành tế bào thực vật là cellulose; thành nấm là chitin. Tế bào động vật không có thành tế bào.`,
        r`"Bộ khung" không cứng cố định: vi ống và vi sợi liên tục được lắp ráp và tháo rời.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhờ thành phần nào trên màng mà tế bào của cùng một cơ thể nhận biết nhau và nhận biết tế bào lạ?`,
      options: [r`Glycoprotein.`, r`Cholesterol.`, r`Đuôi kị nước của phospholipid.`, r`Sợi trung gian.`],
      answer: 0,
      explain: r`Chuỗi carbohydrate của glycoprotein ở mặt ngoài màng là "dấu chuẩn" đặc trưng cho từng loại tế bào, giúp tế bào nhận biết nhau. Đây cũng là lí do cơ thể có thể đào thải mô ghép lạ.`,
    },
    {
      kind: "choice",
      q: r`Thành tế bào của nấm được cấu tạo chủ yếu từ`,
      options: [r`cellulose.`, r`peptidoglycan.`, r`chitin.`, r`phospholipid.`],
      answer: 2,
      explain: r`Thành tế bào nấm bằng chitin. Cellulose là của thực vật; peptidoglycan là của vi khuẩn; phospholipid là thành phần chính của màng, không phải thành tế bào.`,
    },
    {
      kind: "tf",
      q: r`Lặp lại thí nghiệm dung hợp tế bào chuột và tế bào người (protein màng chuột màu xanh, người màu đỏ) trong ba điều kiện, quan sát sau 40 phút. Lô 1 (37 °C): màu trộn đều. Lô 2 (15 °C): màu gần như tách riêng. Lô 3 (37 °C, thêm chất ức chế tổng hợp ATP): màu vẫn trộn đều.`,
      statements: [
        {
          text: r`Kết quả lô 1 cho thấy protein màng có thể dịch chuyển trong màng.`,
          answer: true,
          explain: r`Protein của hai tế bào đã lan ra và trộn lẫn, chứng tỏ chúng di chuyển được trong lớp kép phospholipid.`,
        },
        {
          text: r`So sánh lô 1 và lô 2 cho thấy nhiệt độ thấp làm màng kém lỏng.`,
          answer: true,
          explain: r`Chỉ khác nhiệt độ mà ở 15 °C protein gần như không di chuyển: màng kém lỏng hơn khi lạnh.`,
        },
        {
          text: r`Kết quả lô 3 cho thấy sự dịch chuyển của protein màng cần năng lượng ATP.`,
          answer: false,
          explain: r`Không có ATP mà màu vẫn trộn đều: sự dịch chuyển này là chuyển động tự phát do tính lỏng của màng, không cần ATP.`,
        },
        {
          text: r`Thí nghiệm ủng hộ quan điểm màng là một lớp cứng, các protein nằm cố định.`,
          answer: false,
          explain: r`Ngược lại, thí nghiệm ủng hộ mô hình khảm động: các protein khảm trong lớp lipid lỏng và dịch chuyển được.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thành phần nào của bộ khung tế bào tạo nên thoi phân bào khi tế bào phân chia?`,
      options: [r`Vi sợi actin.`, r`Vi ống.`, r`Sợi trung gian.`, r`Chất nền ngoại bào.`],
      answer: 1,
      explain: r`Thoi phân bào được tạo từ vi ống (tubulin). Vi sợi actin tham gia co cơ và phân chia tế bào chất ở tế bào động vật.`,
    },
    {
      kind: "short",
      q: r`Tách toàn bộ lipid màng của một mẫu hồng cầu người rồi trải thành lớp đơn phân tử trên mặt nước, phủ được $1{,}3$ m². Biết màng sinh chất là lớp kép lipid. Tổng diện tích bề mặt của các hồng cầu trong mẫu là bao nhiêu m²? (Làm tròn đến hàng phần trăm.)`,
      answer: "0,65",
      steps: [
        r`Hồng cầu người chỉ có màng sinh chất, nên lipid tách ra đều từ màng này.`,
        r`Màng là lớp kép: diện tích lớp đơn gấp 2 lần diện tích bề mặt tế bào.`,
        r`Diện tích bề mặt $= 1{,}3 : 2 = 0{,}65$ m².`,
      ],
    },
  ],
};
