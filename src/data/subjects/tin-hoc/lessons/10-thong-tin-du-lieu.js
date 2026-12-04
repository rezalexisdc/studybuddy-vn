// Tin học 10, chủ đề 1 (chung): Thông tin, dữ liệu và xử lí thông tin.
const r = String.raw;

export default {
  title: "Thông tin, dữ liệu và xử lí thông tin",
  goals: [
    r`Phân biệt được thông tin với dữ liệu, cho được ví dụ của từng loại.`,
    r`Kể được các bước của quá trình xử lí thông tin: thu nhận, lưu trữ, xử lí, truyền.`,
    r`Biết vật mang tin là gì và nêu được những ưu thế của máy tính khi xử lí thông tin.`,
  ],
  blocks: [
    { type: "heading", text: "Thông tin và dữ liệu" },
    {
      type: "text",
      text: r`Sáng nay bạn xem dự báo thời tiết: "Hà Nội, $32^\circ\mathrm{C}$, khả năng mưa 80%". Những con số và chữ trên màn hình là dữ liệu. Điều bạn hiểu ra từ chúng, "chiều nay dễ mưa, nhớ mang áo mưa", là thông tin.`,
    },
    {
      type: "key",
      title: "Phân biệt",
      text: r`Dữ liệu là những gì được ghi lại: chữ, số, hình ảnh, âm thanh, video. Thông tin là ý nghĩa con người rút ra từ dữ liệu, giúp ta hiểu biết thêm hoặc ra quyết định. Cùng một dữ liệu, người khác nhau có thể rút ra thông tin khác nhau.`,
    },
    {
      type: "list",
      items: [
        r`Bảng điểm của lớp là dữ liệu. "Mình đứng thứ 5 lớp môn Toán" là thông tin bạn rút ra từ bảng điểm.`,
        r`Tiếng còi xe phía sau là dữ liệu (âm thanh). "Có xe sắp vượt, cần đi sát lề" là thông tin.`,
        r`Một dãy số 0 và 1 trong máy tính là dữ liệu. Máy hiển thị nó thành một bức ảnh, người xem nhận ra đó là ảnh lớp mình: đó là thông tin.`,
      ],
    },
    {
      type: "text",
      text: r`Máy tính chỉ làm việc với dữ liệu. Nó không "hiểu" nội dung như con người. Trong máy tính, mọi dữ liệu (văn bản, số, hình, tiếng) đều được biểu diễn bằng các dãy bit 0 và 1. Các bài sau sẽ cho thấy cách làm điều đó.`,
    },
    { type: "heading", text: "Vật mang tin" },
    {
      type: "text",
      text: r`Dữ liệu cần được ghi lên một vật nào đó để lưu giữ và trao đổi. Vật đó gọi là vật mang tin. Ví dụ: tờ giấy, quyển vở, tấm ảnh, đĩa quang, thẻ nhớ, ổ đĩa cứng, USB. Ngày nay phần lớn dữ liệu được lưu trên các vật mang tin số như ổ đĩa và máy chủ trên Internet.`,
    },
    { type: "heading", text: "Quá trình xử lí thông tin" },
    {
      type: "text",
      text: r`Dù là con người hay máy tính, việc xử lí thông tin đều gồm các hoạt động sau:`,
    },
    {
      type: "table",
      table: {
        head: ["Hoạt động", "Ở con người", "Ở máy tính"],
        rows: [
          ["Thu nhận", "Mắt nhìn, tai nghe", "Bàn phím, chuột, máy ảnh, micro, cảm biến"],
          ["Lưu trữ", "Ghi nhớ, ghi chép vào vở", "Bộ nhớ trong (RAM), ổ đĩa, thẻ nhớ"],
          ["Xử lí", "Suy nghĩ, tính toán, so sánh", "Bộ xử lí (CPU) thực hiện các lệnh của chương trình"],
          ["Truyền (xuất ra)", "Nói, viết, ra hiệu", "Màn hình, loa, máy in, gửi qua mạng"],
        ],
      },
    },
    {
      type: "key",
      title: "Mô hình xử lí thông tin",
      text: r`Dữ liệu vào (thu nhận) được xử lí để cho ra dữ liệu ra (kết quả). Trong suốt quá trình, dữ liệu có thể được lưu trữ để dùng lại, và được truyền đi cho người hoặc máy khác.`,
    },
    { type: "heading", text: "Ưu thế của máy tính" },
    {
      type: "list",
      items: [
        r`Tính toán rất nhanh: hàng tỉ phép tính mỗi giây.`,
        r`Chính xác: làm đúng theo chương trình, không mệt, không nhầm vì mất tập trung.`,
        r`Lưu trữ được lượng dữ liệu rất lớn trong một thiết bị nhỏ.`,
        r`Làm việc liên tục nhiều giờ, nhiều ngày không nghỉ.`,
        r`Kết nối mạng để truyền dữ liệu đi xa gần như tức thì.`,
      ],
    },
    {
      type: "text",
      text: r`Máy tính vẫn có giới hạn: nó chỉ làm được những gì con người đã lập trình cho nó. Nếu dữ liệu vào sai hoặc chương trình sai thì kết quả cũng sai.`,
    },
    {
      type: "example",
      q: r`Bạn Minh dùng điện thoại chụp ảnh tờ hoá đơn tiền điện, ứng dụng tự đọc số tiền và lưu vào sổ chi tiêu của gia đình, cuối tháng gửi báo cáo cho mẹ. Hãy chỉ ra các hoạt động xử lí thông tin trong tình huống này.`,
      steps: [
        r`Thu nhận: máy ảnh của điện thoại chụp tờ hoá đơn, tạo ra dữ liệu ảnh.`,
        r`Xử lí: ứng dụng nhận dạng chữ số trong ảnh để lấy ra số tiền, rồi cộng vào tổng chi tiêu của tháng.`,
        r`Lưu trữ: số tiền được ghi vào bộ nhớ của điện thoại (hoặc lưu trên mạng) trong sổ chi tiêu.`,
        r`Truyền: cuối tháng, báo cáo được gửi qua mạng tới điện thoại của mẹ.`,
        r`Mẹ đọc báo cáo và biết "tháng này nhà mình tiêu nhiều hơn tháng trước": đó là thông tin mẹ rút ra từ dữ liệu.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trường hợp nào sau đây là thông tin chứ không chỉ là dữ liệu?`,
      options: [
        r`Dãy số 36,5; 37,2; 38,4 ghi trên một tờ giấy`,
        r`Tệp ảnh chụp bảng điểm, lưu trong điện thoại`,
        r`Bác sĩ đọc các số đo nhiệt độ và kết luận bệnh nhân đang sốt cao dần`,
        r`Một dãy bit 0 và 1 trong ổ đĩa cứng`,
      ],
      answer: 2,
      explain: r`Dãy số, tệp ảnh, dãy bit đều là dữ liệu: chúng chỉ được ghi lại. Kết luận "đang sốt cao dần" là ý nghĩa bác sĩ rút ra từ dữ liệu, nên đó là thông tin.`,
    },
    {
      kind: "choice",
      q: r`Vật nào sau đây là vật mang tin?`,
      options: [r`Thẻ nhớ của máy ảnh`, r`Bộ xử lí (CPU)`, r`Bàn phím`, r`Loa`],
      answer: 0,
      explain: r`Vật mang tin là vật dùng để ghi và lưu giữ dữ liệu, như giấy, thẻ nhớ, ổ đĩa. CPU dùng để xử lí, bàn phím để nhập, loa để xuất âm thanh: chúng không dùng để lưu giữ dữ liệu lâu dài.`,
    },
    {
      kind: "tf",
      q: r`Một trạm quan trắc đặt cảm biến đo bụi mịn trong không khí. Cứ mỗi giờ, máy tính ở trạm ghi số đo, tính chỉ số chất lượng không khí và gửi lên trang web cho người dân xem. Xét các phát biểu sau.`,
      statements: [
        {
          text: r`Cảm biến đo bụi mịn thực hiện hoạt động thu nhận dữ liệu.`,
          answer: true,
          explain: r`Cảm biến lấy số đo từ môi trường và đưa vào máy tính: đó là thu nhận.`,
        },
        {
          text: r`Việc gửi chỉ số lên trang web là hoạt động lưu trữ.`,
          answer: false,
          explain: r`Gửi kết quả đi cho người khác xem là hoạt động truyền (xuất) thông tin. Lưu trữ là ghi lại để dùng sau.`,
        },
        {
          text: r`Tính chỉ số chất lượng không khí từ các số đo là hoạt động xử lí.`,
          answer: true,
          explain: r`Máy tính dùng các số đo (dữ liệu vào) để tính ra một kết quả mới: đó là xử lí.`,
        },
        {
          text: r`Nếu cảm biến bị hỏng và đo sai, máy tính vẫn luôn tính ra chỉ số đúng vì máy tính rất chính xác.`,
          answer: false,
          explain: r`Máy tính chỉ làm đúng theo chương trình với dữ liệu nó nhận được. Dữ liệu vào sai thì kết quả cũng sai.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Điều nào sau đây KHÔNG phải là ưu thế của máy tính?`,
      options: [
        r`Tính toán nhanh, hàng tỉ phép tính mỗi giây`,
        r`Lưu trữ được lượng dữ liệu rất lớn`,
        r`Làm việc liên tục trong thời gian dài`,
        r`Tự hiểu ý nghĩa của mọi dữ liệu mà không cần ai lập trình`,
      ],
      answer: 3,
      explain: r`Máy tính chỉ làm những việc đã được lập trình. Nó xử lí dữ liệu chứ không tự hiểu ý nghĩa như con người. Ba phương án còn lại đều là ưu thế thật của máy tính.`,
    },
    {
      kind: "choice",
      q: r`Trong máy tính, thiết bị nào làm nhiệm vụ thu nhận dữ liệu?`,
      options: [r`Màn hình`, r`Micro`, r`Máy in`, r`Loa`],
      answer: 1,
      explain: r`Micro thu âm thanh và đưa vào máy tính, nên là thiết bị thu nhận (thiết bị vào). Màn hình, máy in, loa là thiết bị đưa kết quả ra.`,
    },
  ],
};
