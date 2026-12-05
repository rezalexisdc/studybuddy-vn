// Công nghệ 11 (Công nghiệp), chương 1: Khái quát về cơ khí chế tạo.
const r = String.raw;

const FLOW = r`<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="6" y="10" width="96" height="40" rx="6"/><rect x="122" y="10" width="96" height="40" rx="6"/><rect x="238" y="10" width="96" height="40" rx="6"/>
<rect x="64" y="96" width="96" height="40" rx="6"/><rect x="180" y="96" width="96" height="40" rx="6"/>
<path d="M102 30H118M218 30H234M286 50V70H112V92M160 116H176"/>
<path d="M114 26L118 30L114 34M230 26L234 30L230 34M108 88L112 92L116 88M172 112L176 116L172 120"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="54" y="27">Thiết kế</text><text x="54" y="42">bản vẽ</text>
<text x="170" y="27">Chế tạo</text><text x="170" y="42">phôi</text>
<text x="286" y="27">Gia công</text><text x="286" y="42">chi tiết</text>
<text x="112" y="113">Lắp ráp</text><text x="112" y="128">sản phẩm</text>
<text x="228" y="113">Kiểm tra,</text><text x="228" y="128">đóng gói</text>
</g>
</svg>`;

export default {
  title: "Khái quát về cơ khí chế tạo",
  goals: [
    r`Nêu được cơ khí chế tạo là gì và vai trò của nó trong sản xuất và đời sống.`,
    r`Kể được các bước chính của quy trình chế tạo cơ khí theo đúng thứ tự.`,
    r`Nhận ra được những sản phẩm quanh ta là kết quả của cơ khí chế tạo.`,
  ],
  blocks: [
    { type: "heading", text: "Cơ khí chế tạo là gì?" },
    {
      type: "text",
      text: r`Chiếc xe đạp, cái kéo, bản lề cửa, máy bơm nước hay động cơ ô tô đều được làm từ những chi tiết bằng kim loại, nhựa và nhiều vật liệu khác. Lĩnh vực biến vật liệu thành các chi tiết, rồi lắp các chi tiết thành máy móc và sản phẩm, gọi là cơ khí chế tạo.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cơ khí chế tạo là lĩnh vực dùng các phương pháp gia công (đúc, rèn, hàn, cắt gọt...) để tạo ra chi tiết từ vật liệu, rồi lắp ráp các chi tiết thành máy, thiết bị và sản phẩm có ích cho con người.`,
    },

    { type: "heading", text: "Vai trò của cơ khí chế tạo" },
    {
      type: "list",
      items: [
        r`Tạo ra máy móc, thiết bị cho mọi ngành khác: máy cày cho nông nghiệp, tua bin cho nhà máy điện, máy dệt cho ngành may, tàu thuyền cho ngành giao thông.`,
        r`Thay con người làm những việc nặng nhọc, nguy hiểm hoặc cần độ chính xác cao. Nhờ vậy năng suất lao động tăng lên.`,
        r`Làm ra đồ dùng hằng ngày: dụng cụ nhà bếp, xe đạp, quạt điện, khoá cửa...`,
        r`Góp phần vào quốc phòng, y tế (dụng cụ phẫu thuật, máy chụp chiếu), xây dựng và khám phá vũ trụ.`,
      ],
    },
    {
      type: "text",
      text: r`Người ta hay gọi cơ khí là "xương sống" của công nghiệp. Một nước muốn công nghiệp hoá thì phải tự làm được máy móc, không chỉ mua máy của nước khác.`,
    },

    { type: "heading", text: "Quy trình chế tạo cơ khí" },
    {
      type: "text",
      text: r`Dù làm một cái bulông hay một chiếc máy lớn, quá trình chế tạo đều đi qua các bước giống nhau. Bước sau dùng kết quả của bước trước.`,
    },
    { type: "figure", svg: FLOW, caption: "Các bước chính của quy trình chế tạo một sản phẩm cơ khí." },
    {
      type: "table",
      table: {
        head: ["Bước", "Việc làm chính"],
        rows: [
          ["1. Thiết kế", "Tính toán, vẽ bản vẽ chi tiết và bản vẽ lắp, chọn vật liệu"],
          ["2. Chế tạo phôi", "Tạo ra phôi có hình dạng gần giống chi tiết bằng đúc, rèn, dập, cắt từ thanh, tấm"],
          ["3. Gia công chi tiết", "Cắt gọt, xử lí nhiệt, xử lí bề mặt để chi tiết đúng hình dạng, kích thước, độ nhẵn"],
          ["4. Lắp ráp", "Ghép các chi tiết thành bộ phận rồi thành sản phẩm hoàn chỉnh"],
          ["5. Kiểm tra, đóng gói", "Chạy thử, kiểm tra chất lượng, sơn, bao gói để đưa ra thị trường"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ thứ tự",
      text: r`Thiết kế → chế tạo phôi → gia công chi tiết → lắp ráp → kiểm tra, đóng gói. Phôi là vật liệu đã có hình dạng gần với chi tiết, còn chừa một lớp vật liệu dư để gia công tiếp.`,
    },

    {
      type: "example",
      q: r`Một xưởng làm bản lề cửa bằng thép. Hãy sắp xếp các việc sau theo đúng thứ tự: (a) dập tấm thép thành hai lá bản lề; (b) vẽ bản vẽ bản lề; (c) lồng chốt, ghép hai lá thành bản lề; (d) khoan lỗ bắt vít và mài bavia; (e) mạ chống gỉ, đóng hộp.`,
      steps: [
        r`Việc nào cũng cần bản vẽ trước, nên bước đầu là (b) thiết kế.`,
        r`Dập tấm thép thành hai lá bản lề là tạo ra phôi: (a).`,
        r`Khoan lỗ, mài bavia là gia công để lá bản lề đúng kích thước và nhẵn: (d).`,
        r`Lồng chốt, ghép hai lá là lắp ráp: (c). Mạ chống gỉ, đóng hộp là khâu hoàn thiện, đóng gói: (e).`,
        r`Thứ tự đúng: (b) → (a) → (d) → (c) → (e).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về cơ khí chế tạo?`,
      options: [
        r`Chỉ là việc sửa chữa máy móc đã hỏng.`,
        r`Là lĩnh vực dùng các phương pháp gia công để tạo chi tiết từ vật liệu rồi lắp thành sản phẩm.`,
        r`Chỉ làm ra các sản phẩm bằng gỗ.`,
        r`Là việc khai thác quặng kim loại từ mỏ.`,
      ],
      answer: 1,
      explain: r`Cơ khí chế tạo biến vật liệu thành chi tiết bằng đúc, rèn, hàn, cắt gọt... rồi lắp ráp thành máy, thiết bị. Khai thác quặng là việc của ngành mỏ, sửa chữa chỉ là một phần nhỏ của cơ khí.`,
    },
    {
      kind: "choice",
      q: r`Trong quy trình chế tạo cơ khí, bước nào đứng ngay sau bước chế tạo phôi?`,
      options: [r`Thiết kế.`, r`Lắp ráp.`, r`Kiểm tra, đóng gói.`, r`Gia công chi tiết.`],
      answer: 3,
      explain: r`Thứ tự là thiết kế → chế tạo phôi → gia công chi tiết → lắp ráp → kiểm tra, đóng gói. Phôi còn lớp vật liệu dư nên phải gia công thành chi tiết rồi mới lắp ráp được.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây thể hiện rõ nhất vai trò của cơ khí chế tạo đối với nông nghiệp?`,
      options: [
        r`Lai tạo giống lúa mới cho năng suất cao.`,
        r`Làm ra máy cày, máy gặt đập liên hợp, máy bơm nước.`,
        r`Bón phân hữu cơ cho ruộng.`,
        r`Phun thuốc trừ sâu đúng liều lượng.`,
      ],
      answer: 1,
      explain: r`Cơ khí chế tạo cung cấp máy móc, thiết bị cho các ngành khác. Lai tạo giống, bón phân, dùng thuốc là việc của ngành trồng trọt.`,
    },
    {
      kind: "tf",
      q: r`Bạn Minh tìm hiểu về quá trình làm ra chiếc xe đạp ở một nhà máy.`,
      statements: [
        {
          text: r`Khung xe phải được thiết kế, có bản vẽ trước rồi mới cắt ống thép làm khung.`,
          answer: true,
          explain: r`Thiết kế luôn là bước đầu tiên. Mọi bước sau đều dựa vào bản vẽ.`,
        },
        {
          text: r`Ống thép đã cắt đúng chiều dài nhưng chưa hàn, chưa khoan lỗ là chi tiết đã hoàn chỉnh.`,
          answer: false,
          explain: r`Đó mới là phôi: có hình dạng gần đúng, còn phải gia công (khoan, hàn, mài, sơn...) mới thành chi tiết hoàn chỉnh.`,
        },
        {
          text: r`Ghép khung, bánh, xích, yên thành chiếc xe là bước lắp ráp.`,
          answer: true,
          explain: r`Lắp ráp là ghép các chi tiết, bộ phận thành sản phẩm hoàn chỉnh.`,
        },
        {
          text: r`Chạy thử xe trước khi xuất xưởng là việc thừa, có thể bỏ qua.`,
          answer: false,
          explain: r`Kiểm tra, chạy thử giúp phát hiện lỗi trước khi sản phẩm đến tay người dùng. Đây là bước bắt buộc để bảo đảm chất lượng và an toàn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Phôi là gì?`,
      options: [
        r`Sản phẩm đã lắp ráp xong, chờ đóng gói.`,
        r`Bản vẽ của chi tiết.`,
        r`Vật liệu đã có hình dạng gần giống chi tiết, còn lớp vật liệu dư để gia công tiếp.`,
        r`Phế liệu thải ra sau khi cắt gọt.`,
      ],
      answer: 2,
      explain: r`Phôi được tạo ra bằng đúc, rèn, dập hoặc cắt từ thanh, tấm. Phế liệu dạng vụn sinh ra khi cắt gọt gọi là phoi, đừng nhầm với phôi.`,
    },
  ],
};
