// Tin học 12, chủ đề 4 (chung): Chèn ảnh, âm thanh, video và khung nội tuyến.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Chèn ảnh, âm thanh, video và khung nội tuyến",
  goals: [
    r`Chèn được ảnh bằng thẻ $\texttt{img}$, hiểu vai trò của $\texttt{src}$, $\texttt{alt}$, $\texttt{width}$, $\texttt{height}$.`,
    r`Chèn được âm thanh và video bằng thẻ $\texttt{audio}$, $\texttt{video}$, biết các thuộc tính $\texttt{controls}$, $\texttt{autoplay}$, $\texttt{loop}$, $\texttt{muted}$.`,
    r`Nhúng một trang khác vào trang web bằng thẻ $\texttt{iframe}$.`,
  ],
  blocks: [
    { type: "heading", text: "Chèn ảnh: thẻ img" },
    {
      type: "text",
      text: r`Thẻ $\texttt{img}$ là thẻ rỗng: nó không có thẻ đóng. Ảnh không nằm trong tệp HTML. Tệp HTML chỉ ghi đường dẫn tới tệp ảnh, trình duyệt đọc đường dẫn đó rồi tải ảnh về hiển thị.`,
    },
    {
      type: "figure",
      svg: code(`<img src="anh/truong.jpg"
     alt="Cổng trường vào buổi sáng"
     width="300">`),
      caption: "Một ảnh rộng 300 pixel. Chiều cao tự tính theo đúng tỉ lệ của ảnh.",
    },
    {
      type: "table",
      table: {
        head: ["Thuộc tính", "Ý nghĩa"],
        rows: [
          [r`$\texttt{src}$`, "Đường dẫn tới tệp ảnh (tuyệt đối hoặc tương đối, như ở bài Tạo liên kết)."],
          [r`$\texttt{alt}$`, "Văn bản thay thế: hiện ra khi ảnh không tải được, và được phần mềm đọc màn hình đọc cho người khiếm thị."],
          [r`$\texttt{width}$, $\texttt{height}$`, "Chiều rộng, chiều cao của ảnh, tính bằng pixel, chỉ ghi số."],
        ],
      },
    },
    {
      type: "key",
      title: "Giữ đúng tỉ lệ ảnh",
      text: r`Chỉ đặt một trong hai thuộc tính $\texttt{width}$ hoặc $\texttt{height}$ thì chiều còn lại tự tính theo tỉ lệ gốc của ảnh. Đặt cả hai với tỉ lệ khác ảnh gốc thì ảnh bị kéo méo.`,
    },
    { type: "heading", text: "Âm thanh và video" },
    {
      type: "text",
      text: r`Thẻ $\texttt{audio}$ chèn âm thanh, thẻ $\texttt{video}$ chèn video. Cả hai đều có thẻ đóng và dùng $\texttt{src}$ để ghi đường dẫn tệp. Các định dạng được hầu hết trình duyệt hỗ trợ là MP3 cho âm thanh và MP4 cho video.`,
    },
    {
      type: "table",
      table: {
        head: ["Thuộc tính", "Tác dụng"],
        rows: [
          [r`$\texttt{controls}$`, "Hiện thanh điều khiển: nút phát, tạm dừng, thanh thời gian, âm lượng. Thiếu nó thì người xem không có nút để bấm."],
          [r`$\texttt{autoplay}$`, "Tự phát ngay khi trang tải xong."],
          [r`$\texttt{loop}$`, "Phát hết thì tự phát lại từ đầu."],
          [r`$\texttt{muted}$`, "Tắt tiếng khi bắt đầu."],
        ],
      },
    },
    {
      type: "text",
      text: r`Bốn thuộc tính này là thuộc tính logic: chỉ cần ghi tên, không cần giá trị. Nhiều trình duyệt chặn video có tiếng tự phát, vì nó làm phiền người xem. Muốn video tự phát, nên ghi cả $\texttt{autoplay}$ và $\texttt{muted}$.`,
    },
    {
      type: "example",
      q: r`Đoạn mã sau hiển thị gì, và video chạy như thế nào?`,
      figure: code(`<video src="video/thi-nghiem.mp4"
       width="400" controls
       autoplay muted loop>
  Trình duyệt không hỗ trợ video.
</video>`),
      steps: [
        r`$\texttt{src}$ chỉ tới tệp $\texttt{thi-nghiem.mp4}$ trong thư mục $\texttt{video}$. Khung video rộng 400 pixel.`,
        r`Có $\texttt{controls}$ nên bên dưới video có thanh điều khiển để tạm dừng, tua, bật tiếng.`,
        r`Có $\texttt{autoplay}$ và $\texttt{muted}$ nên video tự phát khi mở trang, không có tiếng cho tới khi người xem bật.`,
        r`Có $\texttt{loop}$ nên phát hết video lại tự phát lại từ đầu.`,
        r`Dòng chữ ở dòng 4 chỉ hiện ra trên trình duyệt không hiểu thẻ $\texttt{video}$.`,
      ],
    },
    { type: "heading", text: "Khung nội tuyến: thẻ iframe" },
    {
      type: "text",
      text: r`Thẻ $\texttt{iframe}$ tạo một khung trong trang và hiển thị một trang web khác bên trong khung đó. Người ta dùng nó để nhúng bản đồ, video từ trang chia sẻ video, biểu mẫu khảo sát... Các trang này thường có nút “Nhúng” (Embed) cho sẵn đoạn mã $\texttt{iframe}$ để dán vào trang của mình.`,
    },
    {
      type: "figure",
      svg: code(`<iframe src="https://example.com/ban-do"
        width="600" height="400">
</iframe>`),
      caption: "Một khung rộng 600, cao 400 pixel, bên trong hiện trang ghi ở src.",
    },
    {
      type: "list",
      items: [
        r`$\texttt{src}$ của $\texttt{iframe}$ là địa chỉ của cả một trang web, không phải một tệp ảnh hay video.`,
        r`Một số website không cho trang khác nhúng mình. Khi đó khung hiện trống hoặc báo lỗi.`,
        r`Người xem có thể cuộn, bấm bên trong khung như đang mở trang đó.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thuộc tính $\texttt{alt}$ của thẻ $\texttt{img}$ dùng để làm gì?`,
      options: [
        r`Đặt chiều cao cho ảnh`,
        r`Ghi đường dẫn tới tệp ảnh`,
        r`Ghi văn bản thay thế, hiện khi ảnh không tải được và được đọc cho người khiếm thị`,
        r`Làm ảnh đổi sang ảnh khác khi rê chuột lên`,
      ],
      answer: 2,
      explain: r`$\texttt{alt}$ là văn bản thay thế cho ảnh. Đường dẫn ghi ở $\texttt{src}$, kích thước ghi ở $\texttt{width}$ và $\texttt{height}$.`,
    },
    {
      kind: "choice",
      q: r`Một ảnh gốc rộng 800 pixel, cao 600 pixel. Thẻ $\texttt{<img src="a.png" width="400">}$ hiển thị ảnh cao bao nhiêu?`,
      options: [r`300 pixel`, r`600 pixel`, r`400 pixel`, r`200 pixel`],
      answer: 0,
      steps: [
        r`Chỉ có $\texttt{width}$, không có $\texttt{height}$, nên chiều cao tự tính theo tỉ lệ gốc.`,
        r`Chiều rộng giảm từ 800 xuống 400, tức là còn một nửa.`,
        r`Chiều cao cũng còn một nửa: $600 : 2 = 300$ pixel.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho đoạn mã sau.`,
      figure: code(`<audio src="nhac/bai-hat.mp3" loop>
</audio>
<video src="bai-giang.mp4" controls>
</video>
<iframe src="https://example.com/khao-sat"
        width="500" height="300"></iframe>`),
      statements: [
        {
          text: r`Trang hiện thanh điều khiển cho tệp âm thanh, người xem bấm được nút phát.`,
          answer: false,
          explain: r`Thẻ $\texttt{audio}$ không có $\texttt{controls}$ nên không hiện thanh điều khiển nào.`,
        },
        {
          text: r`Video có thanh điều khiển để người xem tự bấm phát.`,
          answer: true,
          explain: r`Thẻ $\texttt{video}$ có $\texttt{controls}$. Video không có $\texttt{autoplay}$ nên chỉ phát khi người xem bấm.`,
        },
        {
          text: r`Video phát xong sẽ tự phát lại từ đầu.`,
          answer: false,
          explain: r`Thuộc tính $\texttt{loop}$ nằm ở thẻ $\texttt{audio}$, không nằm ở thẻ $\texttt{video}$. Video phát hết thì dừng.`,
        },
        {
          text: r`Thẻ ở dòng 5 và 6 hiển thị trang khảo sát trong một khung rộng 500, cao 300 pixel.`,
          answer: true,
          explain: r`$\texttt{iframe}$ nhúng trang ghi ở $\texttt{src}$ vào trang hiện tại, với kích thước theo $\texttt{width}$ và $\texttt{height}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn Minh muốn video quảng cáo câu lạc bộ tự phát khi trang mở, nhưng trình duyệt chặn không cho tự phát. Minh nên sửa thế nào?`,
      options: [
        r`Bỏ thuộc tính $\texttt{controls}$`,
        r`Thêm thuộc tính $\texttt{loop}$`,
        r`Đổi thẻ $\texttt{video}$ thành thẻ $\texttt{img}$`,
        r`Thêm thuộc tính $\texttt{muted}$ bên cạnh $\texttt{autoplay}$`,
      ],
      answer: 3,
      explain: r`Nhiều trình duyệt chặn video có tiếng tự phát nhưng cho phép video tắt tiếng tự phát. Thêm $\texttt{muted}$ là cách thường dùng. $\texttt{controls}$ và $\texttt{loop}$ không liên quan tới việc tự phát.`,
    },
    {
      kind: "choice",
      q: r`Thẻ nào dùng để hiển thị bản đồ của một website bản đồ ngay bên trong trang web của trường?`,
      options: [r`$\texttt{img}$`, r`$\texttt{iframe}$`, r`$\texttt{audio}$`, r`$\texttt{a}$`],
      answer: 1,
      explain: r`$\texttt{iframe}$ tạo khung hiển thị một trang web khác bên trong trang hiện tại. Thẻ $\texttt{a}$ chỉ tạo liên kết để chuyển sang trang bản đồ, không hiển thị nó trong trang.`,
    },
  ],
};
