// Tin học 11, chủ đề 6 (Tin học ứng dụng): Chỉnh sửa ảnh với GIMP: lớp ảnh, vùng chọn và công cụ.
const r = String.raw;

// Ba lớp ảnh chồng lên nhau, nhìn nghiêng.
const lopAnh = `<svg viewBox="0 0 380 175" role="img" aria-label="Ba lớp ảnh chồng lên nhau" fill="none" stroke="currentColor" font-family="Be Vietnam Pro, sans-serif" font-size="13">
<g stroke-width="1.5">
<path d="M40 150 L170 150 L230 115 L100 115 Z" fill="currentColor" fill-opacity="0.18"/>
<path d="M40 105 L170 105 L230 70 L100 70 Z" fill="currentColor" fill-opacity="0.08" stroke-dasharray="5 3"/>
<path d="M40 60 L170 60 L230 25 L100 25 Z" fill="currentColor" fill-opacity="0.04" stroke-dasharray="5 3"/>
</g>
<circle cx="135" cy="88" r="9" fill="currentColor" fill-opacity="0.45" stroke="none"/>
<text x="118" y="47" fill="currentColor" stroke="none">Chữ</text>
<g fill="currentColor" stroke="none">
<text x="240" y="46">Lớp chữ (trên cùng)</text>
<text x="240" y="91">Lớp logo</text>
<text x="240" y="136">Lớp nền (ảnh chụp)</text>
</g>
</svg>`;

export default {
  title: "Chỉnh sửa ảnh: lớp ảnh, vùng chọn và công cụ",
  goals: [
    r`Hiểu lớp ảnh (layer), độ trong suốt và cách các lớp chồng lên nhau.`,
    r`Dùng đúng các công cụ chọn: chữ nhật, elip, tự do, chọn theo màu.`,
    r`Biết cắt, xoay, chỉnh độ sáng và màu, xoá vết bằng công cụ nhân bản và chữa vết; lưu và xuất ảnh đúng định dạng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Bài này dùng GIMP, một phần mềm chỉnh sửa ảnh miễn phí, nguồn mở, chạy trên Windows, macOS và Linux. Các phần mềm khác cũng có lớp, vùng chọn và các công cụ tương tự, chỉ khác tên gọi.`,
    },
    { type: "heading", text: "Lớp ảnh" },
    {
      type: "text",
      text: r`Hãy hình dung mỗi lớp là một tấm phim trong suốt có vẽ hình. Các lớp xếp chồng lên nhau: chỗ có hình của lớp trên che lớp dưới, chỗ trong suốt thì nhìn xuyên xuống lớp dưới. Nhờ vậy có thể sửa chữ, dời logo, thay nền mà không làm hỏng ảnh gốc.`,
    },
    { type: "figure", svg: lopAnh, caption: "Ảnh nhìn thấy là kết quả chồng các lớp từ dưới lên" },
    {
      type: "list",
      items: [
        r`Bảng Lớp (Layers) liệt kê các lớp, lớp trên cùng của danh sách nằm trên cùng của ảnh. Kéo để đổi thứ tự, bấm biểu tượng con mắt để ẩn hoặc hiện một lớp.`,
        r`Độ mờ đục (Opacity) của lớp đặt từ 0 đến 100: 100 là che hẳn lớp dưới, 50 là nhìn xuyên được một nửa, 0 là trong suốt hoàn toàn.`,
        r`Kênh alpha lưu độ trong suốt của từng điểm ảnh. Ảnh JPG mở ra chưa có kênh alpha: xoá một vùng thì vùng đó bị tô màu nền (thường là trắng). Muốn xoá thành trong suốt, thêm kênh alpha cho lớp (Layer, Transparency, Add Alpha Channel) trước.`,
        r`Công cụ Văn bản (Text) tự tạo một lớp chữ riêng, sửa chữ lúc nào cũng được.`,
      ],
    },
    { type: "heading", text: "Vùng chọn" },
    {
      type: "text",
      text: r`Vùng chọn được viền bằng đường nét đứt nhấp nháy. Khi có vùng chọn, các thao tác như tô màu, xoá, chỉnh độ sáng chỉ tác động bên trong vùng đó, phần còn lại giữ nguyên.`,
    },
    {
      type: "table",
      table: {
        head: ["Công cụ", "Chọn như thế nào", "Dùng khi"],
        rows: [
          ["Chọn chữ nhật (Rectangle Select)", "Kéo chuột thành hình chữ nhật", "Chọn một khung, chuẩn bị cắt ảnh"],
          ["Chọn elip (Ellipse Select)", "Kéo chuột thành hình elip hoặc hình tròn", "Chọn khuôn mặt, đồng hồ, quả bóng"],
          ["Chọn tự do (Free Select)", "Kéo tay hoặc bấm nhiều điểm nối thành đường viền khép kín", "Vật có hình dạng bất kì"],
          ["Chọn mờ (Fuzzy Select)", "Bấm một điểm: chọn vùng liền kề có màu gần giống", "Nền trời, bức tường một màu"],
          ["Chọn theo màu (Select by Color)", "Bấm một điểm: chọn mọi chỗ trong lớp có màu gần giống, kể cả không liền nhau", "Đổi màu tất cả chữ cùng màu"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Ngưỡng (Threshold) của hai công cụ chọn theo màu: càng lớn thì càng chọn được nhiều màu khác xa điểm bấm.`,
        r`Ở phần tuỳ chọn công cụ có các chế độ thêm vào hoặc bớt đi vùng đang chọn, để ghép nhiều vùng nhỏ thành vùng cần chọn.`,
        r`Đảo vùng chọn (Select, Invert) chọn phần còn lại của ảnh. Ví dụ chọn người rồi đảo vùng chọn là được phần nền.`,
      ],
    },
    { type: "heading", text: "Các công cụ chỉnh sửa hay dùng" },
    {
      type: "list",
      items: [
        r`Cắt ảnh (Crop): giữ lại một khung, bỏ phần thừa xung quanh. Thay đổi kích thước ảnh: Image, Scale Image.`,
        r`Xoay (Rotate), lật (Flip): làm thẳng ảnh bị nghiêng, xoay ảnh dọc thành ngang.`,
        r`Chỉnh màu trong menu Colors: độ sáng và tương phản (Brightness-Contrast), sắc độ và độ bão hoà (Hue-Saturation), mức sáng (Levels), đường cong (Curves).`,
        r`Nhân bản (Clone): giữ Ctrl và bấm vào vùng lành để lấy làm nguồn, rồi tô lên vết bẩn; điểm ảnh của vùng nguồn được chép sang.`,
        r`Chữa vết (Heal): cũng lấy nguồn như Clone, nhưng hoà màu và độ sáng với vùng xung quanh chỗ tô, nên vết sửa khó nhận ra hơn. Hợp với vết mụn, vết xước nhỏ.`,
      ],
    },
    {
      type: "key",
      title: "Lưu và xuất ảnh",
      text: r`Lưu (Save) tạo tệp XCF: định dạng riêng của GIMP, giữ đủ các lớp để sửa tiếp. Xuất (Export As) tạo tệp để dùng ở nơi khác; các lớp được gộp thành một ảnh. PNG nén không mất dữ liệu và giữ được độ trong suốt, hợp với logo, hình vẽ, ảnh chụp màn hình. JPG nén có mất dữ liệu, tệp nhỏ, hợp với ảnh chụp, nhưng không có độ trong suốt.`,
    },
    {
      type: "example",
      q: r`Dũng có ảnh chân dung bị nghiêng, hơi tối và có một vết bụi trên má. Bạn ấy cần ảnh chân dung thẳng, sáng hơn, không vết bụi, khung vừa nửa người để in. Làm thế nào trong GIMP?`,
      steps: [
        r`Mở ảnh, dùng công cụ Xoay để làm thẳng ảnh.`,
        r`Dùng công cụ Cắt, kéo khung vừa nửa người rồi nhấn Enter để bỏ phần thừa.`,
        r`Chọn công cụ Chữa vết (Heal), giữ Ctrl và bấm vào một chỗ da lành gần đó để lấy nguồn, rồi tô lên vết bụi.`,
        r`Vào Colors, Brightness-Contrast, tăng độ sáng vừa đủ. Không có vùng chọn nên cả ảnh được chỉnh.`,
        r`Lưu bản XCF để sửa sau, rồi xuất (Export As) ra JPG để in, vì đây là ảnh chụp và không cần nền trong suốt.`,
      ],
    },
    {
      type: "example",
      q: r`Lớp 11A1 muốn đặt logo lớp (một hình tròn trên nền trắng) vào góc ảnh tập thể, logo hơi mờ để không che người, và ghi chữ "11A1 - 2026" lên ảnh. Logo phải không còn nền trắng.`,
      steps: [
        r`Mở ảnh tập thể. Mở logo thành một lớp mới: File, Open as Layers. Giờ có hai lớp: ảnh tập thể ở dưới, logo ở trên.`,
        r`Ở lớp logo, thêm kênh alpha, dùng Chọn mờ (Fuzzy Select) bấm vào nền trắng rồi nhấn Delete: nền trắng thành trong suốt.`,
        r`Bỏ vùng chọn (Select, None), thu nhỏ logo bằng công cụ Scale, dời vào góc ảnh.`,
        r`Đặt Opacity của lớp logo khoảng 70 để logo hơi mờ, thấy được ảnh bên dưới.`,
        r`Dùng công cụ Văn bản gõ "11A1 - 2026": GIMP tạo thêm một lớp chữ ở trên cùng.`,
        r`Lưu XCF (giữ ba lớp), rồi xuất ra JPG để đăng lên nhóm lớp. Khi xuất, ba lớp được gộp thành một ảnh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong ảnh poster, chữ màu đỏ nằm rải rác ở nhiều chỗ không liền nhau. Muốn chọn tất cả chữ đỏ chỉ bằng một lần bấm, dùng công cụ nào?`,
      options: [r`Chọn mờ (Fuzzy Select)`, r`Chọn tự do (Free Select)`, r`Chọn theo màu (Select by Color)`, r`Chọn elip (Ellipse Select)`],
      answer: 2,
      explain: r`Chọn theo màu chọn mọi điểm ảnh trong lớp có màu gần giống điểm bấm, dù chúng nằm rời nhau. Chọn mờ chỉ chọn vùng liền kề với điểm bấm, nên chỉ được một chữ.`,
    },
    {
      kind: "choice",
      q: r`Mai làm xong poster gồm 5 lớp và muốn lưu lại để tuần sau sửa tiếp từng lớp. Mai nên lưu ở định dạng nào?`,
      options: [r`JPG`, r`PNG`, r`GIF`, r`XCF`],
      answer: 3,
      explain: r`XCF là định dạng riêng của GIMP, giữ nguyên các lớp. Xuất ra JPG, PNG hay GIF đều gộp các lớp thành một ảnh, không tách ra sửa riêng được nữa.`,
    },
    {
      kind: "tf",
      q: r`Nam ghép ảnh trong GIMP: lớp dưới là ảnh phong cảnh, lớp trên là ảnh một bạn đã xoá nền thành trong suốt, trên cùng là lớp chữ.`,
      statements: [
        {
          text: r`Ở chỗ lớp trên trong suốt, ta nhìn thấy ảnh phong cảnh của lớp dưới.`,
          answer: true,
          explain: r`Phần trong suốt của lớp trên để lộ lớp dưới, nên ảnh bạn kia trông như đứng giữa phong cảnh.`,
        },
        {
          text: r`Giảm Opacity của lớp chữ xuống 50 thì chữ mờ đi, nhìn xuyên thấy được phần ảnh bên dưới.`,
          answer: true,
          explain: r`Opacity 50 nghĩa là lớp chữ chỉ che một nửa, phần ảnh bên dưới hiện qua được.`,
        },
        {
          text: r`Xuất ảnh ra JPG thì vẫn giữ được ba lớp riêng để sửa lại sau.`,
          answer: false,
          explain: r`Khi xuất, các lớp bị gộp thành một ảnh. Muốn giữ các lớp phải lưu tệp XCF.`,
        },
        {
          text: r`Nam chọn vùng bầu trời rồi tăng độ sáng thì toàn bộ ảnh đều sáng lên.`,
          answer: false,
          explain: r`Khi có vùng chọn, chỉnh sửa chỉ tác động bên trong vùng chọn: chỉ bầu trời sáng lên, phần còn lại giữ nguyên.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Hoa dùng Chọn elip khoanh quanh khuôn mặt, rồi vào Select, Invert, rồi nhấn Delete. Điều gì xảy ra?`,
      options: [
        r`Khuôn mặt bị xoá, phần còn lại giữ nguyên`,
        r`Phần bên ngoài hình elip bị xoá, khuôn mặt giữ nguyên`,
        r`Toàn bộ ảnh bị xoá`,
        r`Không có gì thay đổi vì vùng chọn đã bị huỷ`,
      ],
      answer: 1,
      explain: r`Invert đảo vùng chọn: từ khuôn mặt thành mọi thứ bên ngoài khuôn mặt. Nhấn Delete xoá phần đang chọn, nên chỉ còn lại khuôn mặt.`,
    },
    {
      kind: "choice",
      q: r`Lan mở một ảnh JPG, dùng Chọn mờ chọn nền rồi nhấn Delete, nhưng nền chỉ chuyển thành màu trắng chứ không trong suốt. Vì sao?`,
      options: [
        r`Lớp ảnh chưa có kênh alpha, nên vùng bị xoá được tô bằng màu nền`,
        r`Công cụ Chọn mờ không xoá được nền`,
        r`Ảnh JPG không mở được trong GIMP`,
        r`Phải giảm Opacity của lớp về 100`,
      ],
      answer: 0,
      explain: r`Lớp chưa có kênh alpha thì không lưu được độ trong suốt; xoá một vùng sẽ tô nó bằng màu nền. Thêm kênh alpha (Layer, Transparency, Add Alpha Channel) rồi xoá lại. Muốn giữ nền trong suốt khi xuất, chọn PNG chứ không chọn JPG.`,
    },
  ],
};
