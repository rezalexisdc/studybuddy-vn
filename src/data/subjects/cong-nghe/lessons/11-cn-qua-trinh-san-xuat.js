// Công nghệ 11 (Công nghiệp), chương 4: Quá trình sản xuất cơ khí.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Quá trình sản xuất cơ khí",
  goals: [
    r`Nêu được quá trình sản xuất cơ khí gồm những giai đoạn nào và việc chính của mỗi giai đoạn.`,
    r`Phân biệt được sản xuất đơn chiếc, hàng loạt và hàng khối.`,
    r`Tính được nhịp sản xuất và năng suất của một dây chuyền đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Từ ý tưởng đến sản phẩm" },
    {
      type: "text",
      text: r`Quá trình sản xuất cơ khí là toàn bộ các hoạt động của một nhà máy để biến nguyên vật liệu thành sản phẩm cơ khí đem bán. Nó rộng hơn quy trình công nghệ gia công một chi tiết: còn có khâu chuẩn bị, lắp ráp, kiểm tra, đóng gói và quản lí.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Việc chính"],
        rows: [
          ["1. Chuẩn bị sản xuất", "Thiết kế sản phẩm, lập quy trình công nghệ, chuẩn bị vật tư, máy móc, nhân lực, lập kế hoạch"],
          ["2. Chế tạo phôi", "Đúc, rèn, dập, cắt phôi từ thanh, tấm"],
          ["3. Gia công chi tiết", "Cắt gọt; nhiệt luyện để tăng độ cứng, độ bền; xử lí bề mặt (mạ, sơn, nhuộm)"],
          ["4. Lắp ráp", "Lắp chi tiết thành cụm, thành sản phẩm"],
          ["5. Kiểm tra, hoàn thiện", "Chạy thử, kiểm tra chất lượng, sơn hoàn thiện, đóng gói, nhập kho"],
        ],
      },
    },
    {
      type: "text",
      text: r`Xuyên suốt các giai đoạn là việc vận chuyển vật liệu giữa các khâu, bảo quản và kiểm tra chất lượng. Một khâu chậm sẽ làm cả nhà máy chậm theo.`,
    },

    { type: "heading", text: "Các dạng sản xuất" },
    {
      type: "table",
      table: {
        head: ["Dạng", "Đặc điểm", "Ví dụ"],
        rows: [
          ["Đơn chiếc", "Làm một hoặc vài sản phẩm, ít lặp lại; dùng máy vạn năng, cần thợ giỏi", "Chế tạo máy đặc biệt, sửa chữa, làm mẫu thử"],
          ["Hàng loạt", "Làm theo từng lô, lặp lại theo chu kì", "Máy bơm, máy công cụ, quạt công nghiệp"],
          ["Hàng khối", "Số lượng rất lớn, làm liên tục một loại sản phẩm; dùng dây chuyền, máy chuyên dùng, tự động hoá cao", "Bulông, vòng bi, xe máy, ô tô phổ thông"],
        ],
      },
    },

    { type: "heading", text: "Nhịp sản xuất và năng suất" },
    {
      type: "key",
      title: "Hai đại lượng",
      text: r`Nhịp sản xuất là khoảng thời gian giữa hai sản phẩm liên tiếp ra khỏi dây chuyền: nhịp = thời gian làm việc : số sản phẩm cần làm. Năng suất là số sản phẩm làm được trong một đơn vị thời gian: năng suất = số sản phẩm : thời gian. Mỗi trạm trên dây chuyền phải làm xong việc của mình trong một nhịp, nếu không sẽ bị ùn tắc.`,
    },
    {
      type: "example",
      q: r`Một dây chuyền lắp quạt điện làm 1 ca 8 giờ mỗi ngày và phải làm được 960 chiếc quạt mỗi ca. Tính nhịp sản xuất (giây/chiếc) và năng suất (chiếc/giờ).`,
      steps: [
        r`Đổi thời gian: 8 giờ $= 8 \times 60 = 480$ phút $= 480 \times 60 = 28\,800$ giây.`,
        r`Nhịp sản xuất: $28\,800 : 960 = 30$ giây/chiếc.`,
        r`Năng suất: $960 : 8 = 120$ chiếc/giờ.`,
        r`Kết luận: cứ 30 giây có một chiếc quạt ra khỏi dây chuyền, năng suất 120 chiếc/giờ.`,
      ],
    },
    {
      type: "example",
      q: r`Dây chuyền trên có 4 trạm. Thời gian làm việc ở mỗi trạm là: trạm 1 lắp động cơ 25 giây, trạm 2 lắp cánh 28 giây, trạm 3 lắp lồng 36 giây, trạm 4 kiểm tra 20 giây. Dây chuyền có đạt nhịp 30 giây không? Cần sửa ở đâu?`,
      steps: [
        r`Mỗi trạm phải xong việc trong 30 giây.`,
        r`Trạm 1 (25 s), trạm 2 (28 s), trạm 4 (20 s) đều không quá 30 s.`,
        r`Trạm 3 mất 36 s, lâu hơn nhịp 6 s: sản phẩm sẽ ùn lại trước trạm 3.`,
        r`Thực tế nhịp chỉ đạt 36 s, năng suất chỉ còn $3\,600 : 36 = 100$ chiếc/giờ.`,
        r`Kết luận: không đạt. Cần cải tiến trạm 3: thêm người, thêm đồ gá, hoặc chuyển bớt việc sang trạm 4 đang rảnh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhiệt luyện, mạ, sơn chi tiết thuộc giai đoạn nào của quá trình sản xuất cơ khí?`,
      options: [r`Chuẩn bị sản xuất.`, r`Chế tạo phôi.`, r`Lắp ráp.`, r`Gia công chi tiết.`],
      answer: 3,
      explain: r`Sau khi cắt gọt, chi tiết được nhiệt luyện để tăng cơ tính và xử lí bề mặt để chống gỉ, đẹp. Đây vẫn là gia công chi tiết, làm trước khi lắp ráp.`,
    },
    {
      kind: "choice",
      q: r`Nhà máy sản xuất bulông với số lượng rất lớn, liên tục quanh năm. Đó là dạng sản xuất`,
      options: [r`đơn chiếc.`, r`hàng khối.`, r`thủ công gia đình.`, r`sửa chữa.`],
      answer: 1,
      explain: r`Số lượng rất lớn, một loại sản phẩm, làm liên tục là đặc điểm của sản xuất hàng khối.`,
    },
    {
      kind: "choice",
      q: r`Một dây chuyền làm việc 7 giờ, làm được 840 sản phẩm. Nhịp sản xuất là`,
      options: [r`30 giây/sản phẩm.`, r`2 giây/sản phẩm.`, r`120 giây/sản phẩm.`, r`8,3 giây/sản phẩm.`],
      answer: 0,
      steps: [
        r`7 giờ $= 7 \times 3\,600 = 25\,200$ giây.`,
        r`Nhịp: $25\,200 : 840 = 30$ giây/sản phẩm.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một xưởng có dây chuyền 3 trạm, nhịp yêu cầu 40 giây. Thời gian làm ở các trạm lần lượt là 35 giây, 48 giây, 30 giây.`,
      statements: [
        {
          text: r`Trạm 2 là trạm gây ùn tắc.`,
          answer: true,
          explain: r`Trạm 2 cần 48 giây, quá nhịp 40 giây; các trạm khác đều xong trong 40 giây.`,
        },
        {
          text: r`Dây chuyền vẫn đạt năng suất 90 sản phẩm/giờ như kế hoạch.`,
          answer: false,
          steps: [
            r`Kế hoạch: $3\,600 : 40 = 90$ sản phẩm/giờ.`,
            r`Thực tế nhịp bị kéo lên 48 giây nên chỉ đạt $3\,600 : 48 = 75$ sản phẩm/giờ. Phát biểu sai.`,
          ],
        },
        {
          text: r`Chuyển bớt việc từ trạm 2 sang trạm 3 là một cách cân bằng dây chuyền.`,
          answer: true,
          explain: r`Trạm 3 chỉ cần 30 giây, còn dư 10 giây trong mỗi nhịp nên nhận thêm việc được.`,
        },
        {
          text: r`Quá trình sản xuất cơ khí chỉ gồm khâu cắt gọt chi tiết.`,
          answer: false,
          explain: r`Quá trình sản xuất gồm chuẩn bị, chế tạo phôi, gia công, lắp ráp, kiểm tra và hoàn thiện.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Sản xuất đơn chiếc thường dùng loại máy nào?`,
      options: [
        r`Dây chuyền tự động chỉ làm được một loại sản phẩm.`,
        r`Máy chuyên dùng cho một nguyên công.`,
        r`Máy vạn năng làm được nhiều việc khác nhau.`,
        r`Không cần dùng máy.`,
      ],
      answer: 2,
      explain: r`Mỗi sản phẩm đơn chiếc một khác, nên dùng máy vạn năng và thợ giỏi linh hoạt. Đầu tư dây chuyền chuyên dùng chỉ có lợi khi làm số lượng rất lớn.`,
    },
  ],
};
