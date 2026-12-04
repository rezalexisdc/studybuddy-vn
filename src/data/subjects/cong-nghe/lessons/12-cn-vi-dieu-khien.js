// Công nghệ 12 (Công nghiệp), chương 9: Khái quát về vi điều khiển.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const MCU = r`<svg viewBox="0 0 330 175" xmlns="http://www.w3.org/2000/svg" font-size="12" text-anchor="middle">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="4" y="4" width="322" height="150" rx="8" stroke-dasharray="6 4"/>
<rect x="125" y="16" width="80" height="36" rx="4"/>
<path d="M165 52V78M30 78H300M50 78V96M126 78V96M202 78V96M278 78V96"/>
<rect x="13" y="96" width="74" height="42" rx="4"/><rect x="89" y="96" width="74" height="42" rx="4"/>
<rect x="165" y="96" width="74" height="42" rx="4"/><rect x="241" y="96" width="74" height="42" rx="4"/>
</g>
<g fill="currentColor"><text x="165" y="39">CPU</text>
<g font-size="11"><text x="50" y="114">Bộ nhớ</text><text x="50" y="129">chương trình</text>
<text x="126" y="114">Bộ nhớ</text><text x="126" y="129">dữ liệu</text>
<text x="202" y="114">Cổng vào/ra</text><text x="202" y="129">(I/O)</text>
<text x="278" y="114">Định thời,</text><text x="278" y="129">ADC...</text></g>
<text x="250" y="72" font-size="11">đường truyền (bus)</text>
<text x="165" y="170" font-size="11">Tất cả nằm trong một con chip</text></g>
</svg>`;

export default {
  title: "Khái quát về vi điều khiển",
  goals: [
    r`Nêu được vi điều khiển là gì và các khối chính bên trong một vi điều khiển.`,
    r`Phân biệt được vi điều khiển với vi xử lí của máy tính.`,
    r`Kể được ứng dụng của vi điều khiển và chỉ ra đầu vào, đầu ra trong một thiết bị dùng vi điều khiển.`,
  ],
  blocks: [
    { type: "heading", text: "Vi điều khiển là gì?" },
    {
      type: "text",
      text: r`Vi điều khiển (microcontroller, viết tắt MCU) là một máy tính rất nhỏ được chế tạo trên một con chip duy nhất. Nó chạy một chương trình do người lập trình viết sẵn và nạp vào, để đọc tín hiệu từ nút bấm, cảm biến rồi điều khiển đèn, còi, motor, màn hình. Vi điều khiển có trong máy giặt, điều hoà, lò vi sóng, đồ chơi, ô tô và rất nhiều thiết bị khác.`,
    },
    { type: "figure", svg: MCU, caption: "Các khối chính bên trong một vi điều khiển." },
    {
      type: "list",
      items: [
        r`CPU (bộ xử lí trung tâm): đọc và thực hiện từng lệnh của chương trình, làm các phép tính và ra quyết định.`,
        r`Bộ nhớ chương trình (ROM, thường là bộ nhớ Flash): chứa chương trình đã nạp; tắt điện vẫn không mất.`,
        r`Bộ nhớ dữ liệu (RAM): chứa dữ liệu tạm thời khi chương trình đang chạy; tắt điện thì mất.`,
        r`Cổng vào/ra (I/O): các chân để nối với bên ngoài. Cổng vào nhận tín hiệu từ nút bấm, cảm biến; cổng ra xuất tín hiệu điều khiển đèn, còi, rơ le, motor.`,
        r`Các khối phụ thường có: bộ định thời (đếm thời gian), bộ chuyển đổi tương tự sang số (ADC) để đọc cảm biến tương tự, cổng giao tiếp nối tiếp để trao đổi dữ liệu với máy tính và thiết bị khác.`,
      ],
    },
    {
      type: "key",
      title: "Vi điều khiển khác vi xử lí thế nào?",
      text: r`Vi xử lí (như CPU của máy tính) chủ yếu chỉ có phần xử lí; muốn chạy phải ghép thêm RAM, ổ nhớ, mạch vào ra ở bên ngoài. Vi điều khiển gom CPU, bộ nhớ và cổng vào/ra vào cùng một chip, nhỏ, rẻ, ít tốn điện, rất hợp để điều khiển một thiết bị cụ thể.`,
    },
    {
      type: "text",
      text: r`Người ta thường phân loại vi điều khiển theo số bit mà CPU xử lí trong một lần: 8 bit, 16 bit, 32 bit. Loại nhiều bit hơn tính nhanh hơn, xử lí được số lớn hơn, dùng cho việc phức tạp hơn. Một số $n$ bit có $2^n$ giá trị khác nhau.`,
    },

    { type: "heading", text: "Vi điều khiển làm việc thế nào?" },
    {
      type: "list",
      items: [
        r`Bước 1: viết chương trình trên máy tính (bằng ngôn ngữ như C/C++ hoặc dùng các khối lệnh kéo thả).`,
        r`Bước 2: dịch và nạp chương trình vào bộ nhớ chương trình của vi điều khiển.`,
        r`Bước 3: khi cấp điện, vi điều khiển chạy chương trình lặp đi lặp lại: đọc đầu vào, xử lí, điều khiển đầu ra.`,
        r`Muốn thiết bị làm việc khác đi, chỉ cần sửa và nạp lại chương trình, không phải thay mạch.`,
      ],
    },
    {
      type: "example",
      q: r`Một nồi cơm điện tử dùng vi điều khiển: người dùng chọn chế độ bằng nút bấm, nồi có cảm biến nhiệt độ ở đáy, mâm nhiệt được bật tắt qua rơ le, có màn hình hiện thời gian và còi báo cơm chín. Chỉ ra đầu vào và đầu ra của vi điều khiển.`,
      steps: [
        r`Đầu vào là những gì đưa thông tin vào vi điều khiển: các nút bấm chọn chế độ và cảm biến nhiệt độ.`,
        r`Cảm biến nhiệt độ cho tín hiệu tương tự, nên vi điều khiển dùng bộ ADC để đổi nó thành số.`,
        r`Đầu ra là những gì vi điều khiển điều khiển: rơ le bật tắt mâm nhiệt, màn hình, còi.`,
        r`Chương trình trong bộ nhớ quyết định: nhiệt độ còn thấp thì cấp nhiệt, đạt mức thì chuyển sang giữ ấm và báo còi.`,
        r`Kết luận: đầu vào là nút bấm và cảm biến nhiệt độ; đầu ra là rơ le (mâm nhiệt), màn hình và còi.`,
      ],
    },
    {
      type: "example",
      q: r`Một vi điều khiển 8 bit xử lí mỗi lần một số 8 bit. Một số 8 bit có bao nhiêu giá trị khác nhau, từ bao nhiêu đến bao nhiêu? Nếu bộ ADC của nó là 10 bit thì chia điện áp vào thành bao nhiêu mức?`,
      steps: [
        r`Mỗi bit có 2 giá trị (0 hoặc 1). 8 bit có $2^8$ tổ hợp.`,
        r`$2^8 = 256$ giá trị, từ 0 (00000000) đến 255 (11111111).`,
        r`ADC 10 bit cho $2^{10} = 1\,024$ mức, đánh số từ 0 đến 1 023.`,
        r`Kết luận: số 8 bit có 256 giá trị (0 đến 255); ADC 10 bit chia thành 1 024 mức (0 đến 1 023).`,
      ],
    },

    { type: "heading", text: "Ứng dụng của vi điều khiển" },
    {
      type: "list",
      items: [
        r`Đồ gia dụng: máy giặt, điều hoà, tủ lạnh, lò vi sóng, nồi cơm điện tử, điều khiển từ xa.`,
        r`Công nghiệp: điều khiển máy móc, dây chuyền, đo và ghi số liệu.`,
        r`Giao thông: các bộ điều khiển trên ô tô, xe máy (phun xăng điện tử, túi khí), đèn tín hiệu.`,
        r`Y tế: máy đo huyết áp, máy đo đường huyết, nhiệt kế điện tử.`,
        r`Nhà thông minh, Internet vạn vật (IoT), robot, đồ chơi, các dự án học tập STEM.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong vi điều khiển, chương trình đã nạp được lưu ở đâu để tắt điện vẫn không mất?`,
      options: [r`Bộ nhớ dữ liệu RAM.`, r`Cổng vào/ra.`, r`Bộ nhớ chương trình (ROM, Flash).`, r`Bộ định thời.`],
      answer: 2,
      explain: r`Chương trình nằm trong bộ nhớ chương trình (ROM, thường là Flash), không mất khi tắt điện. RAM chỉ chứa dữ liệu tạm thời và mất khi tắt điện.`,
    },
    {
      kind: "choice",
      q: r`Một vi điều khiển 16 bit xử lí mỗi lần một số 16 bit. Một số 16 bit có bao nhiêu giá trị khác nhau?`,
      options: [r`65 536.`, r`256.`, r`32.`, r`1 024.`],
      answer: 0,
      steps: [
        r`Một số $n$ bit có $2^n$ giá trị.`,
        r`$2^{16} = 65\,536$.`,
        r`Vậy có 65 536 giá trị (từ 0 đến 65 535). Số 256 là của số 8 bit.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về vi điều khiển.`,
      statements: [
        {
          text: r`Vi điều khiển gồm CPU, bộ nhớ và cổng vào/ra được tích hợp trên cùng một chip.`,
          answer: true,
          explain: r`Đây chính là định nghĩa của vi điều khiển: một máy tính nhỏ trên một chip.`,
        },
        {
          text: r`Dữ liệu trong RAM của vi điều khiển vẫn còn sau khi tắt điện.`,
          answer: false,
          explain: r`RAM mất dữ liệu khi tắt điện. Bộ nhớ chương trình (Flash) mới giữ được khi tắt điện.`,
        },
        {
          text: r`Muốn đọc một cảm biến cho tín hiệu tương tự, vi điều khiển cần bộ chuyển đổi tương tự sang số (ADC).`,
          answer: true,
          explain: r`CPU chỉ xử lí số, nên tín hiệu tương tự phải qua ADC để đổi thành số trước.`,
        },
        {
          text: r`Muốn thiết bị dùng vi điều khiển làm việc khác đi thì bắt buộc phải thay vi điều khiển khác.`,
          answer: false,
          explain: r`Chỉ cần sửa chương trình và nạp lại vào bộ nhớ chương trình, không phải thay chip.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong một chiếc quạt điện tự bật khi phòng nóng, bộ phận nào được nối vào cổng vào của vi điều khiển?`,
      options: [r`Rơ le cấp điện cho động cơ quạt.`, r`Cảm biến nhiệt độ.`, r`Đèn báo quạt đang chạy.`, r`Động cơ quạt.`],
      answer: 1,
      explain: r`Cảm biến nhiệt độ đưa thông tin vào nên nối vào cổng vào. Rơ le, đèn báo, động cơ là những thứ được điều khiển, thuộc đầu ra.`,
    },
    {
      kind: "choice",
      q: r`Vì sao vi điều khiển được dùng rất nhiều trong đồ gia dụng?`,
      options: [
        r`Vì nó chạy được hệ điều hành của máy tính để bàn.`,
        r`Vì nó tạo ra điện năng cho thiết bị.`,
        r`Vì nó không cần chương trình để hoạt động.`,
        r`Vì nó nhỏ, rẻ, ít tốn điện và có sẵn CPU, bộ nhớ, cổng vào/ra trên một chip.`,
      ],
      answer: 3,
      explain: r`Một con chip vi điều khiển đủ để điều khiển cả thiết bị, nên mạch gọn, giá rẻ, tiết kiệm điện. Nó vẫn cần chương trình và không tạo ra điện năng.`,
    },
  ],
};
