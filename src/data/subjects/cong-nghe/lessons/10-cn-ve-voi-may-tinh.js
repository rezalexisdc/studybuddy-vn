// Công nghệ 10 (Công nghiệp), chương 2: Vẽ kĩ thuật với sự hỗ trợ của máy tính (CAD).
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Vẽ kĩ thuật với sự hỗ trợ của máy tính",
  goals: [
    r`Nêu được khái niệm và ưu điểm của vẽ kĩ thuật có máy tính hỗ trợ (CAD) so với vẽ tay.`,
    r`Kể được các thành phần của một hệ thống CAD: phần cứng và phần mềm.`,
    r`Nêu được các bước lập một bản vẽ 2D và dựng một mô hình 3D đơn giản bằng phần mềm.`,
  ],
  blocks: [
    { type: "heading", text: "CAD là gì?" },
    {
      type: "text",
      text: r`CAD (Computer Aided Design) là thiết kế và vẽ kĩ thuật với sự hỗ trợ của máy tính. Người vẽ dùng phần mềm để tạo hình vẽ 2D hoặc mô hình 3D, ghi kích thước, rồi in ra hay chia sẻ dưới dạng tệp. Ngày nay phần lớn bản vẽ trong nhà máy, công ty xây dựng đều được lập bằng CAD.`,
    },

    { type: "heading", text: "Hệ thống CAD gồm những gì?" },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Ví dụ", "Nhiệm vụ"],
        rows: [
          ["Máy tính", "Máy tính để bàn, máy trạm có card đồ hoạ tốt", "Chạy phần mềm, xử lí và lưu trữ bản vẽ"],
          ["Thiết bị nhập", "Chuột, bàn phím, bảng vẽ điện tử, máy quét 3D", "Đưa lệnh và dữ liệu vào máy"],
          ["Thiết bị xuất", "Màn hình, máy in, máy vẽ khổ lớn (plotter), máy in 3D", "Hiển thị, in bản vẽ, tạo mẫu vật"],
          ["Phần mềm", "Phần mềm vẽ 2D; phần mềm dựng mô hình 3D", "Cung cấp lệnh vẽ, sửa, ghi kích thước, dựng khối"],
        ],
      },
    },

    { type: "heading", text: "Ưu điểm so với vẽ tay" },
    {
      type: "list",
      items: [
        r`Nhanh và chính xác: máy vẽ đúng kích thước đến phần nhỏ của milimét, đường nét đều theo tiêu chuẩn.`,
        r`Dễ sửa: thay một kích thước không phải vẽ lại cả tờ.`,
        r`Dễ lưu trữ, sao chép, gửi qua mạng; dùng lại các chi tiết đã vẽ (bu lông, đai ốc có sẵn trong thư viện).`,
        r`Từ một mô hình 3D, phần mềm tự tạo các hình chiếu, hình cắt, hình chiếu trục đo cho bản vẽ 2D.`,
        r`Liên kết với CAE để mô phỏng, với CAM để gia công trên máy CNC hay in 3D.`,
      ],
    },
    {
      type: "key",
      title: "Máy giúp vẽ, người vẫn phải hiểu vẽ",
      text: r`Phần mềm chỉ làm theo lệnh. Người dùng vẫn phải nắm chắc tiêu chuẩn bản vẽ, hình chiếu, hình cắt, cách ghi kích thước thì bản vẽ mới đúng.`,
    },

    { type: "heading", text: "Các bước lập bản vẽ 2D" },
    {
      type: "list",
      items: [
        r`Thiết lập bản vẽ: chọn đơn vị (mm), khổ giấy, tạo các lớp (layer) cho từng loại nét: nét liền đậm, nét mảnh, nét đứt, nét gạch chấm, kích thước.`,
        r`Vẽ hình biểu diễn bằng các lệnh: đường thẳng, đường tròn, cung, hình chữ nhật; dùng lệnh sao chép, đối xứng, cắt xén để vẽ nhanh.`,
        r`Ghi kích thước, kẻ đường gạch gạch cho hình cắt, viết yêu cầu kĩ thuật.`,
        r`Chèn khung vẽ, khung tên; chọn tỉ lệ in rồi in hoặc xuất tệp.`,
      ],
    },

    { type: "heading", text: "Dựng mô hình 3D" },
    {
      type: "text",
      text: r`Phần mềm 3D thường đi theo trình tự: vẽ phác một hình 2D (biên dạng) trên một mặt phẳng, rồi dùng lệnh đùn (kéo hình 2D thành khối theo chiều dày) hoặc xoay (quay hình 2D quanh một trục để tạo khối tròn xoay). Sau đó thêm chi tiết như khoét lỗ, vát mép, bo tròn cạnh. Cuối cùng tạo bản vẽ 2D từ mô hình.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Dựng mô hình 3D của ống lót dài 50 mm, đường kính ngoài 40 mm, đường kính lỗ 20 mm bằng phần mềm CAD. Nêu các bước.`,
      steps: [
        r`Chọn mặt phẳng vẽ phác, vẽ hai đường tròn đồng tâm đường kính 40 mm và 20 mm.`,
        r`Dùng lệnh đùn kéo vùng giữa hai đường tròn (hình vành khăn) dài 50 mm. Được khối ống rỗng.`,
        r`Vát mép hai đầu ống nếu bản vẽ yêu cầu làm tù cạnh sắc.`,
        r`Tạo bản vẽ 2D: chọn khổ giấy, đặt hình cắt dọc trục, phần mềm tự kẻ gạch gạch; ghi kích thước 50, Ø40, Ø20; điền khung tên.`,
        r`Kết luận: phác thảo 2D, đùn thành khối, sửa chi tiết, rồi xuất bản vẽ 2D.`,
      ],
    },
    {
      type: "text",
      text: r`Cũng có thể vẽ nửa mặt cắt dọc của ống (một hình chữ nhật rộng 10 mm, dài 50 mm, cách trục 10 mm) rồi dùng lệnh xoay quanh trục ống. Hai cách cho cùng một khối.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thiết bị nào sau đây là thiết bị xuất của hệ thống CAD?`,
      options: [r`Chuột.`, r`Bàn phím.`, r`Máy vẽ khổ lớn (plotter).`, r`Bảng vẽ điện tử.`],
      answer: 2,
      explain: r`Máy vẽ khổ lớn in bản vẽ ra giấy nên là thiết bị xuất. Chuột, bàn phím, bảng vẽ điện tử dùng để nhập lệnh, dữ liệu.`,
    },
    {
      kind: "choice",
      q: r`Muốn tạo một khối trụ rỗng từ hình vành khăn vẽ phác, nên dùng lệnh nào?`,
      options: [r`Lệnh đùn (kéo theo chiều dày).`, r`Lệnh ghi kích thước.`, r`Lệnh in.`, r`Lệnh kẻ gạch gạch.`],
      answer: 0,
      explain: r`Đùn hình vành khăn theo phương vuông góc với mặt vẽ sẽ được ống trụ rỗng. Các lệnh còn lại không tạo khối.`,
    },
    {
      kind: "choice",
      q: r`Một chi tiết dài 240 mm được vẽ trong phần mềm đúng kích thước thật, sau đó in ra theo tỉ lệ 1 : 2. Trên giấy, chiều dài chi tiết đo được bao nhiêu, và con số kích thước in ra là bao nhiêu?`,
      options: [
        r`Đo được 240 mm, con số 120.`,
        r`Đo được 480 mm, con số 240.`,
        r`Đo được 120 mm, con số 120.`,
        r`Đo được 120 mm, con số 240.`,
      ],
      answer: 3,
      steps: [
        r`In theo tỉ lệ 1 : 2: độ dài trên giấy $= 240 : 2 = 120$ mm.`,
        r`Con số kích thước luôn là kích thước thật: vẫn là 240.`,
        r`Vậy đo được 120 mm, con số ghi 240.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nói về vẽ kĩ thuật bằng phần mềm CAD.`,
      statements: [
        {
          text: r`Tạo các lớp (layer) riêng cho từng loại nét giúp quản lí và in đúng chiều rộng nét theo tiêu chuẩn.`,
          answer: true,
          explain: r`Mỗi lớp gán một loại nét, chiều rộng nét, màu riêng; nhờ đó bản vẽ gọn và đúng tiêu chuẩn.`,
        },
        {
          text: r`Từ mô hình 3D, phần mềm có thể tự tạo các hình chiếu vuông góc và hình cắt.`,
          answer: true,
          explain: r`Đây là một ưu điểm lớn của CAD 3D: sửa mô hình thì các hình chiếu cũng tự cập nhật.`,
        },
        {
          text: r`Có phần mềm CAD thì người vẽ không cần biết tiêu chuẩn bản vẽ kĩ thuật.`,
          answer: false,
          explain: r`Phần mềm chỉ thực hiện lệnh; người vẽ phải hiểu tiêu chuẩn để chọn hình biểu diễn, nét vẽ, ghi kích thước đúng.`,
        },
        {
          text: r`Bản vẽ CAD không thể dùng để điều khiển máy gia công.`,
          answer: false,
          explain: r`Mô hình CAD có thể chuyển sang CAM để tạo chương trình cho máy CNC, hoặc chuyển sang máy in 3D.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ưu điểm nào sau đây không phải của vẽ bằng máy tính so với vẽ tay?`,
      options: [
        r`Dễ sửa chữa, chỉnh kích thước.`,
        r`Không cần người vẽ hiểu hình chiếu và tiêu chuẩn.`,
        r`Dễ lưu trữ, sao chép, gửi qua mạng.`,
        r`Đường nét chính xác, đồng đều.`,
      ],
      answer: 1,
      explain: r`Dù vẽ bằng máy, người vẽ vẫn phải hiểu hình chiếu và tiêu chuẩn. Ba phương án còn lại đều là ưu điểm thật của CAD.`,
    },
  ],
};
