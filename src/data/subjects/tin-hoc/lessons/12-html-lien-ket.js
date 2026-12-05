// Tin học 12, chủ đề 4 (chung): Tạo liên kết trong trang web.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Tạo liên kết",
  goals: [
    r`Tạo được liên kết bằng thẻ $\texttt{a}$ và thuộc tính $\texttt{href}$.`,
    r`Phân biệt đường dẫn tuyệt đối với đường dẫn tương đối, viết đúng đường dẫn tương đối có $\texttt{../}$.`,
    r`Cho liên kết mở ở thẻ mới, nhảy tới một vị trí trong trang và mở ứng dụng thư điện tử.`,
  ],
  blocks: [
    { type: "heading", text: "Thẻ a và thuộc tính href" },
    {
      type: "text",
      text: r`Liên kết (siêu liên kết) là phần chữ hoặc hình mà người dùng bấm vào để chuyển tới một trang khác, một vị trí khác trong trang hay một tệp. Liên kết được tạo bằng thẻ $\texttt{a}$. Thuộc tính $\texttt{href}$ cho biết địa chỉ đích. Phần nằm giữa thẻ mở và thẻ đóng là phần người dùng nhìn thấy và bấm vào.`,
    },
    {
      type: "figure",
      svg: code(`<a href="https://vi.wikipedia.org">
  Mở Wikipedia tiếng Việt
</a>`),
      caption: "Người dùng thấy dòng chữ “Mở Wikipedia tiếng Việt”, bấm vào thì trình duyệt mở địa chỉ ghi trong href.",
    },
    { type: "heading", text: "Đường dẫn tuyệt đối và tương đối" },
    {
      type: "key",
      title: "Hai loại đường dẫn",
      text: r`Đường dẫn tuyệt đối ghi đầy đủ địa chỉ, có cả giao thức và tên miền, ví dụ $\texttt{https://example.com/tin.html}$. Dùng nó để liên kết tới trang của website khác. Đường dẫn tương đối được tính từ thư mục chứa trang hiện tại, ví dụ $\texttt{bai-hoc/css.html}$. Dùng nó cho các trang trong cùng website: khi chuyển cả thư mục website sang máy khác, các liên kết vẫn đúng.`,
    },
    {
      type: "text",
      text: r`Giả sử website có các thư mục và tệp như hình dưới. Thư mục ngoài cùng là $\texttt{web}$.`,
    },
    {
      type: "figure",
      svg: output(`web/
  index.html
  anh/
    logo.png
  bai-hoc/
    html.html
    css.html`),
      caption: "Cây thư mục của một website nhỏ: mỗi mức thụt vào là một thư mục con.",
    },
    {
      type: "list",
      items: [
        r`Tệp cùng thư mục: chỉ ghi tên tệp. Từ $\texttt{html.html}$ tới $\texttt{css.html}$: $\texttt{href="css.html"}$.`,
        r`Đi vào thư mục con: ghi tên thư mục, dấu $\texttt{/}$, rồi tên tệp. Từ $\texttt{index.html}$ tới $\texttt{html.html}$: $\texttt{href="bai-hoc/html.html"}$.`,
        r`Lùi ra thư mục cha một cấp: viết $\texttt{../}$. Từ $\texttt{css.html}$ về $\texttt{index.html}$: $\texttt{href="../index.html"}$.`,
        r`Lùi hai cấp thì viết $\texttt{../../}$, cứ thế tiếp tục.`,
      ],
    },
    {
      type: "example",
      q: r`Trong website ở trên, trang $\texttt{bai-hoc/css.html}$ cần hiện ảnh $\texttt{logo.png}$. Đường dẫn tương đối nào đúng?`,
      steps: [
        r`Trang hiện tại nằm trong thư mục $\texttt{bai-hoc}$. Mọi đường dẫn tương đối được tính từ thư mục này.`,
        r`Ảnh nằm trong thư mục $\texttt{anh}$, không nằm trong $\texttt{bai-hoc}$. Phải lùi ra thư mục cha $\texttt{web}$ trước: viết $\texttt{../}$.`,
        r`Từ $\texttt{web}$ đi vào thư mục $\texttt{anh}$ rồi tới tệp: $\texttt{anh/logo.png}$.`,
        r`Ghép lại: $\texttt{../anh/logo.png}$. Nếu chỉ viết $\texttt{anh/logo.png}$, trình duyệt sẽ tìm $\texttt{bai-hoc/anh/logo.png}$ và không thấy ảnh.`,
      ],
    },
    { type: "heading", text: "Mở ở thẻ mới, nhảy trong trang, gửi thư" },
    {
      type: "list",
      items: [
        r`$\texttt{target="\_blank"}$: mở trang đích ở một thẻ (tab) mới, trang đang xem vẫn còn. Không có thuộc tính này thì trang đích mở ngay trong thẻ hiện tại.`,
        r`Liên kết tới một vị trí trong trang: đặt định danh cho phần tử đích, ví dụ $\texttt{<h2 id="bai-tap">}$, rồi viết $\texttt{href="\#bai-tap"}$. Bấm vào, trang cuộn tới phần tử đó.`,
        r`Tới một vị trí ở trang khác: ghép tên trang với dấu $\texttt{\#}$, ví dụ $\texttt{href="css.html\#bai-tap"}$.`,
        r`Liên kết thư điện tử: $\texttt{href="mailto:lop12a@example.com"}$. Bấm vào, máy mở ứng dụng thư với sẵn địa chỉ người nhận.`,
      ],
    },
    {
      type: "example",
      q: r`Đoạn mã sau nằm trong trang $\texttt{index.html}$ của website ở trên. Bấm vào mỗi liên kết thì điều gì xảy ra?`,
      figure: code(`<a href="#lien-he">Liên hệ</a>
<a href="bai-hoc/css.html" target="_blank">
  Bài CSS
</a>
<a href="https://example.com">Ví dụ</a>
...
<h2 id="lien-he">Liên hệ</h2>
<a href="mailto:gv@example.com">Gửi thư</a>`),
      steps: [
        r`Dòng 1: $\texttt{href}$ bắt đầu bằng $\texttt{\#}$, nên trang cuộn tới phần tử có $\texttt{id="lien-he"}$, chính là tiêu đề ở dòng 6.`,
        r`Dòng 2: đường dẫn tương đối đi vào thư mục con $\texttt{bai-hoc}$. Có $\texttt{target="\_blank"}$ nên trang bài CSS mở ở một thẻ mới.`,
        r`Dòng 5: đường dẫn tuyệt đối tới website khác. Không có $\texttt{target}$ nên trang đó thay trang hiện tại trong cùng thẻ.`,
        r`Dòng 7: $\texttt{mailto:}$ mở ứng dụng thư điện tử, ô người nhận điền sẵn $\texttt{gv@example.com}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong website ở bài học, trang $\texttt{bai-hoc/html.html}$ cần liên kết về trang chủ $\texttt{index.html}$. Giá trị $\texttt{href}$ nào đúng?`,
      options: [r`$\texttt{index.html}$`, r`$\texttt{bai-hoc/index.html}$`, r`$\texttt{../index.html}$`, r`$\texttt{index.html/..}$`],
      answer: 2,
      steps: [
        r`Trang hiện tại nằm trong thư mục $\texttt{bai-hoc}$, còn $\texttt{index.html}$ nằm ở thư mục cha $\texttt{web}$.`,
        r`Lùi ra thư mục cha một cấp bằng $\texttt{../}$, rồi ghi tên tệp.`,
        r`Đáp án: $\texttt{../index.html}$. Viết $\texttt{index.html}$ thì trình duyệt tìm trong $\texttt{bai-hoc}$ và không thấy.`,
      ],
    },
    {
      kind: "choice",
      q: r`Muốn trang đích mở ở một thẻ mới của trình duyệt, ta thêm vào thẻ $\texttt{a}$ thuộc tính nào?`,
      options: [r`$\texttt{target="\_blank"}$`, r`$\texttt{href="\_blank"}$`, r`$\texttt{new="tab"}$`, r`$\texttt{open="\_new"}$`],
      answer: 0,
      explain: r`Thuộc tính $\texttt{target}$ cho biết trang đích mở ở đâu. Giá trị $\texttt{\_blank}$ nghĩa là mở ở một thẻ mới. Các thuộc tính $\texttt{new}$, $\texttt{open}$ không có trong HTML.`,
    },
    {
      kind: "choice",
      q: r`Ở cuối trang có tiêu đề “Ôn tập”, viết bằng thẻ $\texttt{<h2 id="on-tap">}$. Liên kết nào ở đầu trang giúp nhảy xuống tiêu đề đó?`,
      options: [r`$\texttt{<a href="on-tap">}$`, r`$\texttt{<a href=".on-tap">}$`, r`$\texttt{<a id="\#on-tap">}$`, r`$\texttt{<a href="\#on-tap">}$`],
      answer: 3,
      explain: r`Địa chỉ đích ghi trong $\texttt{href}$, gồm dấu $\texttt{\#}$ và định danh của phần tử: $\texttt{href="\#on-tap"}$. Viết $\texttt{href="on-tap"}$ thì trình duyệt hiểu là một tệp tên $\texttt{on-tap}$.`,
    },
    {
      kind: "tf",
      q: r`Cho đoạn mã sau, nằm trong tệp $\texttt{web/bai-hoc/html.html}$.`,
      figure: code(`<a href="css.html">Bài tiếp</a>
<a href="../anh/logo.png">Xem logo</a>
<a href="mailto:hs@example.com">Hỏi bài</a>
<a href="https://example.com/de.html"
   target="_blank">Đề thi</a>`),
      statements: [
        {
          text: r`Liên kết ở dòng 1 mở tệp $\texttt{web/bai-hoc/css.html}$.`,
          answer: true,
          explain: r`Đường dẫn chỉ có tên tệp nên trình duyệt tìm trong cùng thư mục với trang hiện tại, tức là $\texttt{web/bai-hoc}$.`,
        },
        {
          text: r`Liên kết ở dòng 2 mở tệp $\texttt{web/bai-hoc/anh/logo.png}$.`,
          answer: false,
          explain: r`$\texttt{../}$ lùi từ $\texttt{bai-hoc}$ ra $\texttt{web}$, rồi vào $\texttt{anh}$. Tệp được mở là $\texttt{web/anh/logo.png}$.`,
        },
        {
          text: r`Bấm vào liên kết ở dòng 3, trình duyệt mở một trang web có tên $\texttt{hs@example.com}$.`,
          answer: false,
          explain: r`$\texttt{mailto:}$ không mở trang web mà mở ứng dụng thư điện tử, với sẵn địa chỉ người nhận $\texttt{hs@example.com}$.`,
        },
        {
          text: r`Liên kết ở dòng 4 và 5 dùng đường dẫn tuyệt đối và mở ở một thẻ mới.`,
          answer: true,
          explain: r`Địa chỉ có đủ giao thức $\texttt{https}$ và tên miền nên là đường dẫn tuyệt đối. Thuộc tính $\texttt{target="\_blank"}$ làm trang mở ở thẻ mới.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao các trang trong cùng một website nên liên kết với nhau bằng đường dẫn tương đối?`,
      options: [
        r`Vì đường dẫn tương đối làm trang tải nhanh gấp đôi`,
        r`Vì khi chuyển cả thư mục website sang máy chủ khác, các liên kết vẫn đúng`,
        r`Vì đường dẫn tuyệt đối không dùng được trong thẻ $\texttt{a}$`,
        r`Vì đường dẫn tương đối tự mở trang ở thẻ mới`,
      ],
      answer: 1,
      explain: r`Đường dẫn tương đối chỉ phụ thuộc vị trí các tệp so với nhau, không phụ thuộc tên miền. Đổi tên miền hay chuyển máy chủ mà giữ nguyên cây thư mục thì liên kết không phải sửa. Đường dẫn tuyệt đối vẫn dùng được trong thẻ $\texttt{a}$, nhất là để liên kết tới website khác.`,
    },
  ],
};
