// Tin học 11, chủ đề 6 (Tin học ứng dụng): Làm phim và biên tập video.
const r = String.raw;

// Dòng thời gian với hai rãnh video và một rãnh âm thanh.
const dongThoiGian = `<svg viewBox="0 0 340 150" role="img" aria-label="Dòng thời gian của phần mềm biên tập video" fill="none" stroke="currentColor" font-family="Be Vietnam Pro, sans-serif" font-size="11">
<g fill="currentColor" stroke="none" opacity="0.7" text-anchor="middle">
<text x="28" y="14">0s</text><text x="118" y="14">10s</text><text x="208" y="14">20s</text><text x="298" y="14">30s</text>
</g>
<g fill="currentColor" stroke="none">
<text x="4" y="43">V2</text><text x="4" y="78">V1</text><text x="4" y="113">A1</text>
</g>
<g stroke-width="1.3">
<rect x="70" y="28" width="80" height="22" rx="3" fill="currentColor" fill-opacity="0.12"/>
<rect x="28" y="63" width="120" height="22" rx="3" fill="currentColor" fill-opacity="0.2"/>
<rect x="148" y="63" width="150" height="22" rx="3" fill="currentColor" fill-opacity="0.2"/>
<rect x="28" y="98" width="270" height="22" rx="3" fill="currentColor" fill-opacity="0.08"/>
</g>
<path d="M136 63 L160 85 M160 63 L136 85" stroke-width="1" stroke-opacity="0.7"/>
<g fill="currentColor" stroke="none">
<text x="76" y="43">Chữ tiêu đề</text><text x="34" y="78">Đoạn phim 1</text><text x="170" y="78">Đoạn phim 2</text><text x="34" y="113">Nhạc nền</text>
</g>
<line x1="262" y1="20" x2="262" y2="128" stroke-width="1.6"/>
<path d="M256 20 L268 20 L262 27 Z" fill="currentColor" stroke="none"/>
<g fill="currentColor" stroke="none" font-size="10">
<text x="266" y="142">Đầu phát</text><text x="166" y="58">Chuyển cảnh</text>
</g>
</svg>`;

export default {
  title: "Làm phim và biên tập video",
  goals: [
    r`Biết các bước làm một video: chuẩn bị tư liệu, sắp xếp trên dòng thời gian, thêm chuyển cảnh, chữ, âm thanh rồi xuất ra tệp.`,
    r`Hiểu các thông số của video: độ phân giải, tỉ lệ khung hình, tốc độ khung hình, định dạng MP4.`,
    r`Tính được số khung hình và ước lượng dung lượng của một video.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Có nhiều phần mềm biên tập video miễn phí, ví dụ các phần mềm nguồn mở Shotcut, OpenShot, Kdenlive, cùng nhiều ứng dụng trên điện thoại. Tên nút khác nhau nhưng cách làm gần như giống nhau. Bài này mô tả cách làm chung.`,
    },
    { type: "heading", text: "Dự án và dòng thời gian" },
    {
      type: "list",
      items: [
        r`Dự án (project): nơi làm việc của một video. Tệp dự án chỉ lưu cách sắp xếp và tham chiếu tới các tệp ảnh, phim, nhạc gốc, nên không được xoá hay di chuyển tệp gốc khi dự án chưa xong.`,
        r`Thư viện tư liệu: nơi đưa (nhập) ảnh, đoạn phim, nhạc vào dự án.`,
        r`Dòng thời gian (timeline): kéo tư liệu vào đây và xếp theo thứ tự thời gian, từ trái sang phải. Có rãnh video và rãnh âm thanh. Ở cùng một thời điểm, rãnh video ở trên che rãnh video ở dưới, nên chữ, logo thường đặt ở rãnh trên.`,
        r`Đầu phát (playhead): vạch dọc chỉ thời điểm đang xem; khung xem trước hiện đúng hình tại thời điểm đó.`,
      ],
    },
    { type: "figure", svg: dongThoiGian, caption: "Chữ ở rãnh V2 hiện đè lên đoạn phim ở rãnh V1; nhạc nền ở rãnh âm thanh A1" },
    { type: "heading", text: "Các thao tác biên tập" },
    {
      type: "table",
      table: {
        head: ["Thao tác", "Làm gì"],
        rows: [
          ["Cắt bớt đầu, cuối (trim)", "Kéo mép trái hoặc phải của đoạn phim để bỏ phần thừa. Tệp gốc không bị thay đổi, kéo ra lại được."],
          ["Tách (split)", "Đặt đầu phát ở một chỗ rồi tách đoạn thành hai. Muốn bỏ một khúc giữa: tách ở đầu khúc, tách ở cuối khúc, rồi xoá khúc giữa."],
          ["Ghép, sắp xếp", "Kéo các đoạn đặt nối nhau trên dòng thời gian, đổi thứ tự bằng cách kéo thả."],
          ["Chuyển cảnh (transition)", "Đặt ở chỗ nối giữa hai đoạn: mờ dần, hoà tan, trượt... để cảnh đổi mượt hơn."],
          ["Hiệu ứng (filter)", "Chỉnh độ sáng, màu, làm chậm hoặc tua nhanh, xoay, phóng to một đoạn."],
          ["Chữ và phụ đề", "Chữ tiêu đề, chữ chạy cuối phim; phụ đề là lời thoại hiện ở cuối màn hình, mỗi câu có thời điểm bắt đầu và kết thúc."],
          ["Âm thanh", "Thêm nhạc nền, lời thuyết minh; chỉnh âm lượng từng rãnh; làm nhạc to dần ở đầu (fade in), nhỏ dần ở cuối (fade out)."],
        ],
      },
    },
    { type: "heading", text: "Thông số của video" },
    {
      type: "list",
      items: [
        r`Độ phân giải: số điểm ảnh theo chiều ngang $\times$ chiều dọc của mỗi khung hình. HD là $1280 \times 720$, Full HD là $1920 \times 1080$, 4K là $3840 \times 2160$.`,
        r`Tỉ lệ khung hình: $16:9$ cho video ngang (tivi, máy tính), $9:16$ cho video dọc xem trên điện thoại, ví dụ $1080 \times 1920$.`,
        r`Tốc độ khung hình (fps, frames per second): số khung hình mỗi giây, thường gặp 24, 25, 30 hoặc 60. Càng cao thì chuyển động càng mượt nhưng tệp càng lớn.`,
        r`Tốc độ bit (bitrate): số bit dữ liệu cho mỗi giây video, ví dụ 8 Mbps (megabit mỗi giây). Bitrate càng cao, hình càng nét và tệp càng lớn.`,
      ],
    },
    {
      type: "key",
      title: "Hai phép tính cần nhớ",
      text: r`Số khung hình = thời lượng (giây) $\times$ tốc độ khung hình. Dung lượng xấp xỉ = bitrate $\times$ thời lượng (giây), rồi đổi bit sang byte bằng cách chia 8 (1 byte = 8 bit).`,
    },
    {
      type: "text",
      text: r`Vì sao video phải nén? Một khung Full HD có $1920 \cdot 1080 = 2\,073\,600$ điểm ảnh, mỗi điểm 3 byte màu, tức khoảng $6{,}2$ MB. Với 25 khung mỗi giây, một giây video chưa nén đã cần khoảng 155 MB. Khi xuất, phần mềm nén video (thường theo chuẩn H.264) và đóng gói vào tệp MP4, nhờ đó tệp nhỏ đi rất nhiều mà vẫn xem tốt.`,
    },
    {
      type: "key",
      title: "Lưu dự án khác với xuất video",
      text: r`Lưu dự án để mở lại và sửa tiếp trong phần mềm biên tập. Xuất (export, render) mới tạo ra tệp video như MP4 để xem trên mọi thiết bị và chia sẻ. Khi xuất, chọn độ phân giải, tốc độ khung hình và chất lượng (bitrate).`,
    },
    {
      type: "example",
      q: r`Nhóm của Hằng làm video giới thiệu câu lạc bộ khoảng 1 phút để chiếu ở buổi chào cờ. Tư liệu: 6 đoạn phim quay bằng điện thoại, 10 ảnh hoạt động, một bản nhạc không lời có giấy phép dùng tự do. Nêu các bước làm.`,
      steps: [
        r`Viết kịch bản ngắn: mở đầu, giới thiệu hoạt động, lời mời tham gia. Chép tư liệu vào một thư mục riêng.`,
        r`Tạo dự án mới (Full HD, 16:9, 25 fps), nhập tư liệu vào thư viện.`,
        r`Kéo các đoạn phim và ảnh vào rãnh video theo kịch bản, cắt bớt phần thừa, đặt mỗi ảnh hiện vài giây.`,
        r`Thêm chuyển cảnh mờ dần giữa các đoạn; thêm chữ tiêu đề ở rãnh video phía trên đoạn mở đầu.`,
        r`Kéo bản nhạc vào rãnh âm thanh, cắt cho vừa độ dài video, làm nhỏ dần ở cuối.`,
        r`Xem lại toàn bộ, lưu dự án, rồi xuất ra tệp MP4 để chiếu.`,
      ],
    },
    {
      type: "example",
      q: r`Một video dài 1 phút 20 giây, xuất với 30 khung hình/giây, bitrate 6 Mbps. Video có bao nhiêu khung hình, và dung lượng xấp xỉ bao nhiêu MB (bỏ qua âm thanh)?`,
      steps: [
        r`Thời lượng: $60 + 20 = 80$ giây.`,
        r`Số khung hình: $80 \cdot 30 = 2400$ khung.`,
        r`Số bit: $6 \cdot 80 = 480$ megabit.`,
        r`Đổi sang byte: $480 : 8 = 60$ MB. Video có 2400 khung hình, dung lượng khoảng 60 MB.`,
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: r`Một đoạn video dài 45 giây, tốc độ 30 khung hình/giây. Đoạn video có bao nhiêu khung hình?`,
      answer: "1350",
      steps: [r`Số khung hình = thời lượng $\times$ tốc độ khung hình.`, r`$45 \cdot 30 = 1350$ khung hình.`],
    },
    {
      kind: "choice",
      q: r`Vy làm video để đăng ở chế độ xem dọc, kín màn hình điện thoại. Nên chọn độ phân giải nào khi tạo dự án?`,
      options: [r`$1920 \times 1080$`, r`$1280 \times 720$`, r`$3840 \times 2160$`, r`$1080 \times 1920$`],
      answer: 3,
      explain: r`Video dọc có chiều dọc lớn hơn chiều ngang, tỉ lệ $9:16$: $1080 \times 1920$. Ba lựa chọn còn lại đều là video ngang $16:9$.`,
    },
    {
      kind: "tf",
      q: r`Lớp 11A2 làm video kỉ niệm từ 20 ảnh, mỗi ảnh hiện 3 giây, nối liền nhau trên rãnh V1 (không có khoảng trống).`,
      statements: [
        {
          text: r`Phần ảnh của video dài đúng 1 phút.`,
          answer: true,
          explain: r`$20 \cdot 3 = 60$ giây, tức 1 phút.`,
        },
        {
          text: r`Chữ "11A2 - Mãi bên nhau" đặt ở rãnh V2, phía trên rãnh ảnh, sẽ hiện đè lên ảnh.`,
          answer: true,
          explain: r`Ở cùng một thời điểm, rãnh video ở trên che rãnh ở dưới. Chữ có nền trong suốt nên hiện đè lên ảnh.`,
        },
        {
          text: r`Nếu xuất 1 phút đó với 30 khung hình/giây thì được 1500 khung hình.`,
          answer: false,
          steps: [r`1 phút $= 60$ giây.`, r`$60 \cdot 30 = 1800$ khung hình, không phải 1500. Phát biểu sai.`],
        },
        {
          text: r`Làm nhạc nền nhỏ dần ở cuối (fade out) sẽ cắt bớt mấy giây cuối của phần ảnh.`,
          answer: false,
          explain: r`Fade out chỉ giảm dần âm lượng của rãnh âm thanh, không đụng tới rãnh video. Phần ảnh vẫn dài 60 giây.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Đoạn phim phỏng vấn dài 2 phút có một khúc nói nhầm ở giữa, từ giây 50 đến giây 58. Cách nào bỏ được khúc này mà giữ phần trước và sau?`,
      options: [
        r`Kéo mép phải của đoạn phim vào đến giây 50`,
        r`Tách đoạn ở giây 50 và ở giây 58, rồi xoá khúc ở giữa và kéo hai phần còn lại nối nhau`,
        r`Thêm chuyển cảnh mờ dần từ giây 50 đến giây 58`,
        r`Giảm âm lượng của đoạn phim xuống 0`,
      ],
      answer: 1,
      explain: r`Kéo mép phải chỉ bỏ phần cuối, mất luôn đoạn từ giây 58 trở đi. Tách hai lần tạo ra khúc riêng từ giây 50 đến 58, xoá khúc đó là xong. Chuyển cảnh hay tắt tiếng đều không bỏ được hình.`,
    },
    {
      kind: "choice",
      q: r`Một video dài 2 phút được xuất với bitrate 8 Mbps. Bỏ qua âm thanh, dung lượng tệp xấp xỉ bao nhiêu?`,
      options: [r`120 MB`, r`960 MB`, r`16 MB`, r`1,6 GB`],
      answer: 0,
      steps: [
        r`2 phút $= 120$ giây.`,
        r`Số bit: $8 \cdot 120 = 960$ megabit.`,
        r`Chia 8 để đổi sang byte: $960 : 8 = 120$ MB.`,
      ],
    },
  ],
};
