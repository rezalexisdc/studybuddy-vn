// Tin học 10, chủ đề 6 (chung): Nghề thiết kế đồ hoạ máy tính và nghề phát triển phần mềm.
const r = String.raw;

export default {
  title: "Nghề thiết kế đồ hoạ máy tính và nghề phát triển phần mềm",
  goals: [
    r`Kể được công việc chính, kĩ năng cần có và nơi làm việc của nghề thiết kế đồ hoạ máy tính.`,
    r`Kể được các bước và các vị trí công việc trong nghề phát triển phần mềm.`,
    r`Biết muốn theo mỗi nghề thì nên học những ngành nào, và tự đánh giá nghề nào hợp với mình.`,
  ],
  blocks: [
    { type: "heading", text: "Nghề thiết kế đồ hoạ máy tính" },
    {
      type: "text",
      text: r`Logo trên bao bì sữa, poster một buổi hoà nhạc, giao diện ứng dụng trên điện thoại, nhân vật trong trò chơi: tất cả đều do người làm thiết kế đồ hoạ tạo ra. Họ dùng máy tính và phần mềm đồ hoạ để truyền tải một thông điệp bằng hình ảnh, màu sắc, chữ và bố cục.`,
    },
    {
      type: "list",
      items: [
        r`Thiết kế nhận diện thương hiệu: logo, bảng màu, phông chữ, danh thiếp cho một công ty.`,
        r`Thiết kế ấn phẩm: poster, tờ rơi, bìa sách, bao bì sản phẩm, ảnh cho mạng xã hội.`,
        r`Thiết kế giao diện (UI): màn hình của trang web và ứng dụng, sao cho đẹp và dễ dùng.`,
        r`Minh hoạ, hoạt hình, đồ hoạ 3D: vẽ tranh minh hoạ, làm phim hoạt hình, dựng nhân vật và cảnh vật cho trò chơi.`,
      ],
    },
    {
      type: "key",
      title: "Kĩ năng của người thiết kế đồ hoạ",
      text: r`Có óc thẩm mĩ và hiểu về màu sắc, bố cục, phông chữ; sáng tạo; dùng thành thạo phần mềm vectơ (Illustrator, Inkscape), phần mềm điểm ảnh (Photoshop, GIMP), công cụ thiết kế giao diện (Figma); biết lắng nghe khách hàng và trình bày ý tưởng của mình.`,
    },
    {
      type: "text",
      text: r`Nơi làm việc: công ty quảng cáo, truyền thông, in ấn, nhà xuất bản, báo chí, công ty làm trò chơi và phần mềm, phòng truyền thông của các doanh nghiệp. Nhiều người làm tự do (freelancer), nhận dự án qua mạng.
Ngành học: Thiết kế đồ hoạ (thường thuộc nhóm ngành mĩ thuật ứng dụng), Công nghệ đa phương tiện. Một số trường xét tuyển ngành thiết kế có thi năng khiếu vẽ.`,
    },
    { type: "heading", text: "Nghề phát triển phần mềm" },
    {
      type: "text",
      text: r`Ứng dụng ngân hàng, trang web bán hàng, phần mềm quản lí điểm của trường, trò chơi trên điện thoại đều là phần mềm. Nghề phát triển phần mềm làm ra chúng. Một phần mềm lớn thường đi qua nhiều bước và do một nhóm nhiều người làm.`,
    },
    {
      type: "table",
      table: {
        head: ["Bước", "Làm gì", "Ai làm chính"],
        rows: [
          ["1. Tìm hiểu yêu cầu", "Gặp khách hàng, người dùng; ghi lại phần mềm cần làm được gì", "Người phân tích nghiệp vụ"],
          ["2. Thiết kế", "Chia phần mềm thành các phần, chọn cách lưu dữ liệu, vẽ giao diện", "Kĩ sư phần mềm, người thiết kế giao diện"],
          ["3. Lập trình", "Viết mã nguồn cho từng phần", "Lập trình viên"],
          ["4. Kiểm thử", "Chạy thử nhiều trường hợp để tìm lỗi trước khi giao cho người dùng", "Kiểm thử viên (tester)"],
          ["5. Triển khai và bảo trì", "Đưa phần mềm vào dùng, sửa lỗi phát sinh, nâng cấp tính năng", "Cả nhóm"],
        ],
      },
    },
    {
      type: "key",
      title: "Kĩ năng của người phát triển phần mềm",
      text: r`Tư duy lôgic và kĩ năng giải quyết vấn đề; thành thạo ít nhất một ngôn ngữ lập trình (Python, Java, JavaScript, C++...); kiên nhẫn tìm và sửa lỗi; làm việc nhóm; đọc được tài liệu kĩ thuật bằng tiếng Anh; luôn tự học vì công nghệ đổi rất nhanh.`,
    },
    {
      type: "text",
      text: r`Nơi làm việc: công ty phần mềm, công ty công nghệ, ngân hàng, bệnh viện, cơ quan nhà nước, công ty làm trò chơi; cũng có thể làm tự do hoặc khởi nghiệp. Lập trình viên thường chia theo mảng: giao diện (front-end), phía máy chủ (back-end), ứng dụng di động, trò chơi.
Ngành học: Kĩ thuật phần mềm, Khoa học máy tính, Công nghệ thông tin, Hệ thống thông tin.`,
    },
    {
      type: "text",
      text: r`Hai nghề gặp nhau ở nhiều chỗ: một ứng dụng cần người thiết kế giao diện cho đẹp, dễ dùng, và cần lập trình viên làm cho giao diện đó chạy được. Học tốt Tin học ở phổ thông (đồ hoạ vectơ, lập trình Python, làm trang web) là bước đầu để thử sức với cả hai.`,
    },
    {
      type: "example",
      q: r`Một công ty muốn làm ứng dụng đặt món ăn. Hãy xếp các việc sau vào đúng nghề và đúng bước: (a) vẽ logo và các màn hình của ứng dụng; (b) gặp chủ nhà hàng để hỏi họ cần quản lí những gì; (c) viết mã để khi bấm "Đặt món" thì đơn được gửi đi; (d) thử đặt 100 đơn cùng lúc xem ứng dụng có bị treo không.`,
      steps: [
        r`(b) là bước tìm hiểu yêu cầu, phải làm đầu tiên, thuộc nghề phát triển phần mềm (người phân tích nghiệp vụ).`,
        r`(a) là việc của người thiết kế đồ hoạ: logo là nhận diện thương hiệu, các màn hình là thiết kế giao diện. Việc này nằm ở bước thiết kế.`,
        r`(c) là bước lập trình, do lập trình viên làm.`,
        r`(d) là bước kiểm thử, do kiểm thử viên làm.`,
        r`Thứ tự hợp lí: (b), (a), (c), (d).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Công việc nào sau đây thuộc nghề thiết kế đồ hoạ máy tính?`,
      options: [
        r`Lắp đặt dây mạng cho phòng máy`,
        r`Thiết kế bao bì cho một hộp bánh`,
        r`Viết mã để trang web lưu đơn hàng vào cơ sở dữ liệu`,
        r`Sửa chữa máy in bị kẹt giấy`,
      ],
      answer: 1,
      explain: r`Thiết kế bao bì là thiết kế ấn phẩm, việc của người làm đồ hoạ. Viết mã là lập trình; lắp dây mạng và sửa máy in thuộc nhóm nghề quản trị, bảo trì.`,
    },
    {
      kind: "choice",
      q: r`Thứ tự hợp lí của các bước phát triển một phần mềm là gì?`,
      options: [
        r`Lập trình, tìm hiểu yêu cầu, kiểm thử, thiết kế`,
        r`Kiểm thử, lập trình, thiết kế, tìm hiểu yêu cầu`,
        r`Tìm hiểu yêu cầu, thiết kế, lập trình, kiểm thử`,
        r`Thiết kế, kiểm thử, tìm hiểu yêu cầu, lập trình`,
      ],
      answer: 2,
      explain: r`Phải biết phần mềm cần làm gì trước, rồi mới thiết kế, viết mã, và chỉ kiểm thử được khi đã có mã để chạy. Sau đó là triển khai và bảo trì.`,
    },
    {
      kind: "tf",
      q: r`Bạn Hà rất thích vẽ, hay tự làm poster cho các sự kiện của lớp bằng Canva và Inkscape. Hà học Toán bình thường và chưa từng lập trình.`,
      statements: [
        {
          text: r`Nghề thiết kế đồ hoạ máy tính khá hợp với sở thích hiện tại của Hà.`,
          answer: true,
          explain: r`Hà thích vẽ, đã quen phần mềm vectơ và có sản phẩm thật: đó là những điểm mạnh của người làm thiết kế.`,
        },
        {
          text: r`Người thiết kế đồ hoạ chỉ cần vẽ đẹp, không cần giao tiếp với khách hàng.`,
          answer: false,
          explain: r`Người thiết kế phải hiểu khách hàng muốn gì và trình bày được ý tưởng của mình; sản phẩm đẹp mà sai ý khách vẫn phải làm lại.`,
        },
        {
          text: r`Thiết kế đồ hoạ và Công nghệ đa phương tiện là những ngành học có thể giúp Hà theo nghề này.`,
          answer: true,
          explain: r`Hai ngành này dạy về hình ảnh, màu sắc, bố cục và phần mềm đồ hoạ.`,
        },
        {
          text: r`Vì Hà chưa từng lập trình nên Hà không bao giờ có thể làm thiết kế giao diện cho ứng dụng.`,
          answer: false,
          explain: r`Thiết kế giao diện (UI) chủ yếu cần thẩm mĩ và hiểu người dùng, thường làm bằng công cụ như Figma; lập trình viên mới là người làm cho giao diện chạy. Biết thêm một chút về lập trình là lợi thế, không phải điều kiện bắt buộc.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn Phong muốn sau này làm lập trình viên cho một công ty phần mềm. Ngành học nào phù hợp nhất?`,
      options: [r`Thiết kế thời trang`, r`Quản trị khách sạn`, r`Kế toán`, r`Kĩ thuật phần mềm`],
      answer: 3,
      explain: r`Kĩ thuật phần mềm dạy cách xây dựng phần mềm: lập trình, thiết kế, kiểm thử. Khoa học máy tính, Công nghệ thông tin cũng là lựa chọn tốt.`,
    },
    {
      kind: "choice",
      q: r`Kiểm thử viên (tester) trong một nhóm phát triển phần mềm làm công việc chính nào?`,
      options: [
        r`Chạy thử phần mềm với nhiều trường hợp khác nhau để tìm lỗi trước khi giao cho người dùng`,
        r`Vẽ logo cho phần mềm`,
        r`Bán phần mềm cho khách hàng`,
        r`Lắp ráp máy chủ để chạy phần mềm`,
      ],
      answer: 0,
      explain: r`Kiểm thử viên tìm lỗi bằng cách chạy thử phần mềm trong nhiều tình huống, kể cả tình huống khó, rồi báo lại để lập trình viên sửa.`,
    },
  ],
};
