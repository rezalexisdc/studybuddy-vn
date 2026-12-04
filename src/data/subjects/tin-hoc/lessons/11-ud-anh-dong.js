// Tin học 11, chủ đề 6 (Tin học ứng dụng): Tạo ảnh động GIF với GIMP.
const r = String.raw;

// Năm khung hình của quả bóng nảy, mỗi khung là một lớp.
const bongNay = `<svg viewBox="0 0 340 120" role="img" aria-label="Năm khung hình quả bóng nảy" fill="none" stroke="currentColor" font-family="Be Vietnam Pro, sans-serif" font-size="12">
<g stroke-width="1.2" stroke-opacity="0.6">
<rect x="5" y="10" width="60" height="80" rx="3"/>
<rect x="72" y="10" width="60" height="80" rx="3"/>
<rect x="139" y="10" width="60" height="80" rx="3"/>
<rect x="206" y="10" width="60" height="80" rx="3"/>
<rect x="273" y="10" width="60" height="80" rx="3"/>
</g>
<g stroke-width="1.5">
<line x1="10" y1="82" x2="60" y2="82"/><line x1="77" y1="82" x2="127" y2="82"/><line x1="144" y1="82" x2="194" y2="82"/><line x1="211" y1="82" x2="261" y2="82"/><line x1="278" y1="82" x2="328" y2="82"/>
</g>
<g fill="currentColor" fill-opacity="0.5" stroke="none">
<circle cx="35" cy="26" r="8"/><circle cx="102" cy="50" r="8"/><circle cx="169" cy="74" r="8"/><circle cx="236" cy="50" r="8"/><circle cx="303" cy="26" r="8"/>
</g>
<g fill="currentColor" stroke="none" text-anchor="middle">
<text x="35" y="108">Khung 1</text><text x="102" y="108">Khung 2</text><text x="169" y="108">Khung 3</text><text x="236" y="108">Khung 4</text><text x="303" y="108">Khung 5</text>
</g>
</svg>`;

export default {
  title: "Tạo ảnh động",
  goals: [
    r`Hiểu ảnh động GIF là một dãy khung hình hiện lần lượt, và đặc điểm của định dạng GIF.`,
    r`Tạo được ảnh động trong GIMP: mỗi lớp là một khung, đặt thời gian hiện từng khung, cho lặp và xuất ra GIF.`,
    r`Tính được độ dài một vòng và số khung hình mỗi giây.`,
  ],
  blocks: [
    { type: "heading", text: "Ảnh động là gì?" },
    {
      type: "text",
      text: r`Ảnh động là một dãy ảnh tĩnh (khung hình) hiện lần lượt, khung này nối tiếp khung kia. Mỗi khung chỉ khác khung trước một chút, nên khi hiện đủ nhanh mắt ta thấy hình chuyển động, giống như lật nhanh một cuốn sổ vẽ ở góc trang. Định dạng ảnh động phổ biến nhất là GIF: trình duyệt, ứng dụng nhắn tin, mạng xã hội đều tự phát được, không cần trình phát video.`,
    },
    {
      type: "key",
      title: "Đặc điểm của ảnh GIF",
      text: r`Một tệp GIF chứa được nhiều khung hình, mỗi khung có thời gian hiện riêng và có thể lặp lại mãi. Mỗi khung chỉ dùng tối đa 256 màu, và một điểm ảnh chỉ có thể trong suốt hẳn hoặc không trong suốt (không có mờ một nửa). GIF hợp với hình vẽ ít màu, chữ, biểu tượng, hoạt hình ngắn; ảnh chụp nhiều màu chuyển sang GIF dễ bị loang màu. GIF không có âm thanh.`,
    },
    { type: "heading", text: "Trong GIMP: mỗi lớp là một khung hình" },
    { type: "figure", svg: bongNay, caption: "Quả bóng rơi xuống chạm đất rồi nảy lên: 5 khung, 5 lớp" },
    {
      type: "list",
      items: [
        r`Thứ tự phát: lớp dưới cùng trong bảng Lớp là khung đầu tiên, lớp trên cùng là khung cuối cùng.`,
        r`Cách làm nhanh: vẽ khung 1, nhân đôi lớp (Duplicate Layer), dời hoặc sửa hình một chút để được khung 2, cứ thế tiếp tục.`,
        r`Thời gian hiện của từng khung ghi trong tên lớp, theo mili giây (ms), ví dụ $\texttt{Khung 3 (300ms)}$. Khung nào không ghi thì dùng thời gian mặc định chọn lúc xuất.`,
        r`Xem thử trước khi xuất: Filters, Animation, Playback.`,
      ],
    },
    {
      type: "key",
      title: "Xuất ảnh động",
      text: r`Chọn File, Export As, đặt tên có đuôi $\texttt{.gif}$. Trong hộp thoại xuất: tích As animation (ảnh động), tích Loop forever nếu muốn lặp mãi, đặt thời gian mặc định giữa các khung (Delay between frames) và cách hiện khung. Nếu không tích As animation, các lớp bị gộp lại và chỉ được một ảnh tĩnh.`,
    },
    {
      type: "text",
      text: r`Cách hiện khung (Frame disposal) có hai lựa chọn chính. Gộp lớp (combine): khung sau vẽ chồng lên khung trước, hợp khi mỗi lớp chỉ chứa phần thay đổi trên nền trong suốt. Thay thế (replace): khung sau thay hẳn khung trước, hợp khi mỗi lớp đã là một hình đầy đủ.`,
    },
    { type: "heading", text: "Tính thời gian" },
    {
      type: "key",
      title: "Công thức",
      text: r`Độ dài một vòng = tổng thời gian hiện của các khung. Nếu mọi khung hiện $t$ ms thì một giây có $1000 : t$ khung hình. Nhớ đổi $1000$ ms $= 1$ giây.`,
    },
    {
      type: "example",
      q: r`Ảnh động quả bóng nảy ở hình trên có 5 khung, đặt thời gian mặc định 100 ms, riêng khung 3 (lúc chạm đất) ghi tên lớp là $\texttt{Khung 3 (300ms)}$. Một vòng dài bao nhiêu? Trong 1 phút ảnh chạy bao nhiêu vòng?`,
      steps: [
        r`Khung 1, 2, 4, 5 dùng thời gian mặc định: $4 \cdot 100 = 400$ ms.`,
        r`Khung 3 hiện 300 ms. Một vòng: $400 + 300 = 700$ ms $= 0{,}7$ giây.`,
        r`1 phút $= 60$ giây $= 60\,000$ ms.`,
        r`Số vòng: $60\,000 : 700 \approx 85{,}7$, tức ảnh chạy trọn 85 vòng (và đang dở vòng thứ 86).`,
      ],
    },
    {
      type: "example",
      q: r`Làm ảnh động chữ "CHÀO 11A3" hiện dần từng chữ cái rồi đứng yên một lúc, lặp mãi, để đăng lên nhóm lớp.`,
      steps: [
        r`Tạo ảnh mới nền trắng: đây là lớp dưới cùng, khung 1 (chỉ có nền).`,
        r`Nhân đôi lớp, gõ thêm chữ C: khung 2. Lại nhân đôi, thêm chữ H: khung 3. Cứ thế đến khi đủ cả dòng chữ. Mỗi lớp mới nằm trên lớp trước.`,
        r`Đổi tên lớp cuối cùng (đủ cả dòng chữ) thêm $\texttt{(1500ms)}$ để dòng chữ đứng yên 1,5 giây trước khi lặp lại.`,
        r`Xem thử bằng Filters, Animation, Playback.`,
        r`Export As tệp $\texttt{chao.gif}$, tích As animation và Loop forever, đặt thời gian mặc định 200 ms. Lưu thêm bản XCF để sửa sau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bảng Lớp của một ảnh động trong GIMP liệt kê từ trên xuống: lớp A, lớp B, lớp C, lớp D. Khi xuất ra GIF, khung nào hiện ra đầu tiên?`,
      options: [r`Lớp C`, r`Lớp D`, r`Lớp A`, r`Lớp B`],
      answer: 1,
      explain: r`GIMP phát các lớp từ dưới lên trên. Lớp D nằm dưới cùng nên là khung đầu tiên; lớp A trên cùng là khung cuối.`,
    },
    {
      kind: "short",
      q: r`Một ảnh động có 12 khung, tên mỗi lớp đều có $\texttt{(80ms)}$. Một vòng của ảnh động dài bao nhiêu mili giây?`,
      answer: "960",
      steps: [r`Mỗi khung hiện 80 ms.`, r`Một vòng gồm 12 khung: $12 \cdot 80 = 960$ ms.`],
    },
    {
      kind: "tf",
      q: r`Ảnh động của Tú có 5 khung. Bốn khung đầu ghi $\texttt{(200ms)}$, khung cuối ghi $\texttt{(1000ms)}$. Tú xuất GIF, tích As animation.`,
      statements: [
        {
          text: r`Một vòng của ảnh động dài 1,8 giây.`,
          answer: true,
          steps: [r`Bốn khung đầu: $4 \cdot 200 = 800$ ms.`, r`Cộng khung cuối: $800 + 1000 = 1800$ ms $= 1{,}8$ giây. Phát biểu đúng.`],
        },
        {
          text: r`Khung hiện ra đầu tiên là lớp nằm trên cùng của bảng Lớp.`,
          answer: false,
          explain: r`Khung đầu tiên là lớp dưới cùng. Lớp trên cùng là khung cuối.`,
        },
        {
          text: r`Nếu lặp mãi, trong 9 giây ảnh chạy đúng 5 vòng.`,
          answer: true,
          explain: r`Mỗi vòng 1,8 giây, $9 : 1{,}8 = 5$ vòng.`,
        },
        {
          text: r`Muốn ảnh chỉ chạy một lần rồi dừng ở khung cuối, Tú phải tích chọn Loop forever.`,
          answer: false,
          explain: r`Loop forever làm ảnh lặp mãi. Muốn chạy một lần thì bỏ tích ô này.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ngọc ghép 10 ảnh chụp hoàng hôn thành ảnh động GIF. Bầu trời trong GIF bị loang thành từng mảng màu, không mịn như ảnh gốc. Nguyên nhân chính là gì?`,
      options: [
        r`GIF không lưu được ảnh có kích thước lớn`,
        r`Thời gian hiện mỗi khung quá ngắn`,
        r`Mỗi khung GIF chỉ dùng tối đa 256 màu, nên các sắc độ chuyển dần bị gom lại`,
        r`Ngọc chưa tích chọn Loop forever`,
      ],
      answer: 2,
      explain: r`Ảnh chụp bầu trời có hàng nghìn sắc độ chuyển dần. GIF chỉ có tối đa 256 màu mỗi khung, nên nhiều sắc độ gần nhau bị thay bằng cùng một màu, tạo thành các mảng loang.`,
    },
    {
      kind: "choice",
      q: r`Mọi khung của một ảnh động đều hiện 50 ms. Mỗi giây ảnh hiện bao nhiêu khung hình?`,
      options: [r`20 khung`, r`50 khung`, r`5 khung`, r`2 khung`],
      answer: 0,
      steps: [r`1 giây $= 1000$ ms.`, r`Số khung mỗi giây: $1000 : 50 = 20$.`],
    },
  ],
};
