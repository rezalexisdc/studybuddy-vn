// Tin học 11, chủ đề 1 (chung): Kết nối máy tính với các thiết bị số.
const r = String.raw;

export default {
  title: "Kết nối máy tính với các thiết bị số",
  goals: [
    r`Hiểu trình điều khiển (driver) là gì và vì sao thiết bị cần nó; biết cách cài và kiểm tra driver.`,
    r`Biết các bước cài đặt và dùng máy in, máy chiếu với máy tính.`,
    r`Nối được điện thoại với máy tính để chép dữ liệu và biết tháo thiết bị lưu trữ an toàn.`,
  ],
  blocks: [
    { type: "heading", text: "Thiết bị số quanh máy tính" },
    {
      type: "text",
      text: r`Máy in, máy chiếu, máy quét, loa, webcam, điện thoại, máy ảnh số, USB nhớ... đều là thiết bị số: chúng xử lí hoặc lưu dữ liệu dưới dạng các bit. Nối được với máy tính, chúng mở rộng thêm việc máy làm được: in ra giấy, chiếu lên tường, chép ảnh từ điện thoại.
Nối thiết bị có hai phần. Phần cứng: cắm đúng cổng (USB, HDMI...) hoặc bật kết nối không dây. Phần mềm: máy tính phải có trình điều khiển để "nói chuyện" được với thiết bị.`,
    },
    { type: "heading", text: "Trình điều khiển (driver)" },
    {
      type: "key",
      title: "Driver là gì?",
      text: r`Trình điều khiển là một phần mềm nhỏ giúp hệ điều hành điều khiển một loại thiết bị cụ thể. Nó "phiên dịch" lệnh chung của hệ điều hành (ví dụ "in trang này") thành tín hiệu riêng mà đúng loại thiết bị đó hiểu. Thiếu driver hoặc sai driver, thiết bị không chạy hoặc chạy không đủ chức năng.`,
    },
    {
      type: "list",
      items: [
        r`Cắm và chạy (Plug and Play): với chuột, bàn phím, USB nhớ và nhiều máy in phổ biến, hệ điều hành tự nhận thiết bị và tự cài driver có sẵn. Bạn cắm vào là dùng được.`,
        r`Cài từ trang web của hãng: với thiết bị mới hoặc nhiều chức năng (máy in màu, máy quét), vào trang hỗ trợ của hãng, tìm đúng tên mẫu máy và đúng hệ điều hành (ví dụ Windows 11, 64 bit), tải và chạy bộ cài.`,
        r`Kiểm tra: trên Windows, mở Device Manager (Trình quản lí thiết bị). Thiết bị có dấu chấm than màu vàng là đang thiếu hoặc lỗi driver.`,
        r`Chỉ tải driver từ trang chính thức của hãng hoặc qua bản cập nhật của hệ điều hành. Driver từ trang lạ có thể chứa mã độc.`,
      ],
    },
    { type: "heading", text: "Cài đặt và dùng máy in" },
    {
      type: "list",
      items: [
        r`Nối máy in với máy tính (cáp USB, hoặc cùng mạng Wi-Fi), bật nguồn máy in.`,
        r`Thêm máy in trong phần cài đặt của hệ điều hành (Printers & scanners trên Windows). Cài driver nếu máy không tự cài.`,
        r`In thử một trang (Print a test page) để chắc máy in chạy đúng.`,
        r`Khi in, mở hộp thoại In (Ctrl + P) và chọn: đúng máy in, số bản, trang cần in, khổ giấy, in một mặt hay hai mặt, in màu hay đen trắng.`,
        r`Nếu lệnh in bị kẹt, mở hàng đợi in (print queue) để xem và huỷ lệnh lỗi.`,
      ],
    },
    { type: "heading", text: "Máy chiếu" },
    {
      type: "text",
      text: r`Máy chiếu là một màn hình phụ. Nối cáp hình (HDMI hoặc VGA) từ máy tính sang máy chiếu, rồi trên máy chiếu chọn đúng nguồn vào (Input / Source) là cổng vừa cắm. Nếu hình bị méo hoặc thiếu mép, chỉnh độ phân giải màn hình của máy tính cho hợp với máy chiếu. Chỉnh tiêu cự (focus) trên máy chiếu cho chữ nét.`,
    },
    { type: "heading", text: "Điện thoại thông minh" },
    {
      type: "list",
      items: [
        r`Chép ảnh, tài liệu: nối điện thoại với máy tính bằng cáp USB. Trên điện thoại Android, chọn chế độ "Truyền tệp" thay cho "Chỉ sạc"; trên iPhone, chọn "Tin cậy máy tính này". Điện thoại hiện ra như một ổ đĩa trên máy tính.`,
        r`Chia sẻ Internet: điện thoại có thể làm điểm phát Wi-Fi (hotspot) để laptop vào mạng bằng dữ liệu di động.`,
        r`Điện thoại cũng có thể làm webcam, điều khiển trình chiếu, hoặc in tài liệu qua máy in Wi-Fi.`,
      ],
    },
    {
      type: "key",
      title: "Tháo thiết bị lưu trữ an toàn",
      text: r`Trước khi rút USB nhớ, ổ cứng gắn ngoài hay cáp điện thoại đang chép dữ liệu, hãy chờ chép xong và chọn "Eject" (Tháo thiết bị an toàn). Rút ngang lúc máy đang ghi có thể làm hỏng tệp, thậm chí hỏng cả dữ liệu trên thiết bị.`,
    },
    {
      type: "example",
      q: r`Nhà Mai mua máy in màu mới, cắm cáp USB vào laptop. Máy in hiện trong danh sách nhưng in thử thì báo lỗi, và trong Device Manager máy in có dấu chấm than vàng. Mai nên làm gì?`,
      steps: [
        r`Dấu chấm than vàng cho biết hệ điều hành nhận ra có thiết bị nhưng thiếu hoặc lỗi driver.`,
        r`Ghi lại tên mẫu máy in (in trên thân máy) và phiên bản hệ điều hành của laptop.`,
        r`Vào trang hỗ trợ chính thức của hãng máy in, tìm đúng mẫu máy và đúng hệ điều hành, tải bộ cài driver và chạy.`,
        r`Mở lại phần cài đặt máy in, in một trang thử. Nếu in được và dấu chấm than mất, việc cài đặt đã xong.`,
        r`Kết luận: cài đúng driver từ trang chính thức của hãng rồi in thử.`,
      ],
    },
    {
      type: "example",
      q: r`Tuấn cắm điện thoại Android vào máy tính bằng cáp USB để chép video. Điện thoại báo đang sạc, nhưng trên máy tính không thấy điện thoại đâu. Giải thích và nêu cách làm.`,
      steps: [
        r`Điện thoại Android mặc định thường chỉ sạc khi cắm USB, để bảo vệ dữ liệu.`,
        r`Kéo thanh thông báo trên điện thoại, chạm vào thông báo USB, chọn "Truyền tệp".`,
        r`Máy tính sẽ hiện điện thoại như một thiết bị lưu trữ; mở và chép video sang máy.`,
        r`Nếu vẫn không thấy, thử cáp khác: có loại cáp chỉ để sạc, không truyền dữ liệu.`,
        r`Chép xong, chọn tháo thiết bị an toàn rồi mới rút cáp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trình điều khiển thiết bị (driver) có vai trò gì?`,
      options: [
        r`Giúp hệ điều hành điều khiển và trao đổi dữ liệu với một loại thiết bị cụ thể`,
        r`Tăng dung lượng bộ nhớ của thiết bị`,
        r`Diệt virus trên thiết bị trước khi dùng`,
        r`Cung cấp điện cho thiết bị qua cổng USB`,
      ],
      answer: 0,
      explain: r`Driver là phần mềm "phiên dịch" lệnh của hệ điều hành thành tín hiệu riêng mà thiết bị hiểu. Nó không làm tăng bộ nhớ, không diệt virus, không cấp điện.`,
    },
    {
      kind: "tf",
      q: r`Lớp em nối laptop với máy chiếu bằng cáp HDMI, nhưng màn chiếu vẫn hiện "No signal" (không có tín hiệu). Xét các phát biểu sau.`,
      statements: [
        {
          text: r`Nên kiểm tra máy chiếu đã chọn đúng nguồn vào là cổng HDMI vừa cắm chưa.`,
          answer: true,
          explain: r`Máy chiếu có nhiều cổng vào. Nếu đang chọn nguồn VGA thì tín hiệu từ cổng HDMI không hiện lên.`,
        },
        {
          text: r`Nguyên nhân chắc chắn là máy chiếu chưa cài phần mềm diệt virus.`,
          answer: false,
          explain: r`"No signal" là máy chiếu không nhận được tín hiệu hình: thường do chọn sai nguồn, cáp lỏng hoặc máy tính chưa xuất hình ra màn hình ngoài. Không liên quan đến diệt virus.`,
        },
        {
          text: r`Nếu hình hiện ra nhưng bị mất mép, có thể chỉnh độ phân giải màn hình trên máy tính.`,
          answer: true,
          explain: r`Độ phân giải không hợp với máy chiếu có thể làm hình bị méo hoặc thiếu mép. Chỉnh lại trong phần cài đặt màn hình.`,
        },
        {
          text: r`Chữ trên màn chiếu bị nhoè thì phải cài lại hệ điều hành cho laptop.`,
          answer: false,
          explain: r`Chữ nhoè thường do máy chiếu chưa chỉnh tiêu cự (focus). Chỉnh vòng hoặc nút focus trên máy chiếu là đủ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khi in bài tập, bạn muốn in trang 3 đến trang 5, mỗi trang 2 bản, in cả hai mặt giấy. Các lựa chọn này đặt ở đâu?`,
      options: [
        r`Trong Device Manager`,
        r`Trên nút nguồn của máy in`,
        r`Trong hộp thoại In (Ctrl + P) của phần mềm đang dùng`,
        r`Trong phần cài đặt Wi-Fi`,
      ],
      answer: 2,
      explain: r`Hộp thoại In cho chọn máy in, trang cần in, số bản, in một hay hai mặt, khổ giấy, màu. Device Manager chỉ dùng để xem và cài driver.`,
    },
    {
      kind: "choice",
      q: r`Bạn đang chép một thư mục ảnh lớn vào USB nhớ. Việc nào sau đây có thể làm hỏng dữ liệu trên USB?`,
      options: [
        r`Chờ chép xong rồi chọn tháo thiết bị an toàn (Eject)`,
        r`Mở thư mục trên USB để xem ảnh sau khi chép xong`,
        r`Đổi tên một tệp trên USB sau khi chép xong`,
        r`Rút USB ra khi máy vẫn đang chép`,
      ],
      answer: 3,
      explain: r`Rút ngang khi đang ghi làm tệp bị ghi dở, có thể hỏng cả cấu trúc lưu trữ trên USB. Luôn chờ chép xong và chọn Eject trước khi rút.`,
    },
  ],
};
