// Tin học 12, chủ đề 2 (chung): Giao thức mạng, địa chỉ IP và tên miền.
const r = String.raw;

export default {
  title: "Giao thức mạng, địa chỉ IP và tên miền",
  goals: [
    r`Nói được giao thức mạng là gì, vai trò của TCP, IP, HTTP và HTTPS.`,
    r`Nhận ra một địa chỉ IPv4 viết đúng hay sai, và biết vì sao cần IPv6.`,
    r`Dùng mặt nạ mạng con $\texttt{255.255.255.0}$ để biết hai máy có cùng một mạng hay không.`,
    r`Giải thích được tên miền và hệ thống DNS giúp ta mở trang web thế nào.`,
  ],
  blocks: [
    { type: "heading", text: "Giao thức mạng" },
    {
      type: "text",
      text: r`Hai người chỉ hiểu nhau khi cùng nói một thứ tiếng. Máy tính cũng vậy: hai máy chỉ trao đổi được khi cùng tuân theo một bộ quy tắc, gọi là giao thức. Giao thức quy định dữ liệu được đóng gói thế nào, gửi đi ra sao, nhận được thì trả lời thế nào, gặp lỗi thì xử lí ra sao.`,
    },
    {
      type: "key",
      title: "Giao thức mạng",
      text: r`Giao thức mạng là tập hợp các quy tắc mà các thiết bị phải tuân theo khi trao đổi dữ liệu với nhau qua mạng.`,
    },
    {
      type: "text",
      text: r`Internet dùng bộ giao thức TCP/IP. Dữ liệu lớn (một bức ảnh, một trang web) không gửi đi một lần mà được chia nhỏ thành nhiều gói tin. Hai giao thức chính chia nhau công việc như sau.`,
    },
    {
      type: "table",
      table: {
        head: ["Giao thức", "Làm gì"],
        rows: [
          ["IP (Internet Protocol)", "Gắn địa chỉ máy gửi và máy nhận vào mỗi gói tin, nhờ đó các router chuyển gói tin tới đúng máy nhận"],
          ["TCP (Transmission Control Protocol)", "Chia dữ liệu thành các gói và đánh số. Bên nhận kiểm tra đủ chưa, xin gửi lại gói bị mất, rồi ghép lại đúng thứ tự"],
          ["HTTP", "Quy tắc trình duyệt và máy chủ web dùng để yêu cầu và gửi trang web"],
          ["HTTPS", "HTTP có mã hoá dữ liệu. Người khác chặn được gói tin cũng không đọc được nội dung. Trình duyệt hiện biểu tượng ổ khoá"],
        ],
      },
    },
    {
      type: "text",
      text: r`Hãy hình dung gửi một cuốn sách qua bưu điện bằng nhiều phong bì. IP giống như địa chỉ ghi trên phong bì, giúp từng phong bì tới đúng nhà. TCP giống như việc đánh số trang trên từng phong bì: người nhận biết thiếu phong bì nào để xin gửi lại, và xếp lại đúng thứ tự.`,
    },
    { type: "heading", text: "Địa chỉ IP" },
    {
      type: "text",
      text: r`Mỗi thiết bị khi tham gia mạng được cấp một địa chỉ IP để các máy khác tìm tới nó. Loại phổ biến nhất là IPv4.`,
    },
    {
      type: "key",
      title: "Địa chỉ IPv4",
      text: r`Gồm 32 bit, viết thành 4 số thập phân ngăn cách bởi dấu chấm. Mỗi số nằm trong khoảng từ 0 đến 255 (vì mỗi số ứng với 8 bit). Ví dụ: $\texttt{192.168.1.10}$. Hai thiết bị trong cùng một mạng không được trùng địa chỉ IP.`,
    },
    {
      type: "text",
      text: r`32 bit chỉ tạo ra được $2^{32}$, khoảng 4,3 tỉ địa chỉ, không đủ cho số thiết bị trên thế giới ngày nay. Vì vậy người ta tạo ra IPv6: địa chỉ dài 128 bit, viết thành 8 nhóm chữ số hệ mười sáu ngăn cách bởi dấu hai chấm, ví dụ $\texttt{2001:0db8:0000:0000:0000:0000:0000:0001}$. Các nhóm toàn số 0 liền nhau được viết gọn bằng hai dấu hai chấm: $\texttt{2001:db8::1}$. Số địa chỉ IPv6 lớn đến mức gần như không thể dùng hết.`,
    },
    { type: "heading", text: "Mặt nạ mạng con" },
    {
      type: "text",
      text: r`Một địa chỉ IP có hai phần: phần đầu cho biết máy thuộc mạng nào, phần sau cho biết là máy nào trong mạng đó. Mặt nạ mạng con (subnet mask) cho biết ranh giới giữa hai phần. Mạng gia đình và mạng trường học thường dùng mặt nạ $\texttt{255.255.255.0}$.`,
    },
    {
      type: "key",
      title: "Với mặt nạ 255.255.255.0",
      text: r`Ba số đầu là phần mạng, số cuối là phần máy. Hai máy cùng một mạng khi ba số đầu của chúng giống hệt nhau. Số cuối bằng 0 dùng để chỉ cả mạng, bằng 255 dùng để gửi cho mọi máy trong mạng, nên máy chỉ được nhận số cuối từ 1 đến 254: mỗi mạng có 254 địa chỉ dùng được cho thiết bị.`,
    },
    {
      type: "example",
      q: r`Địa chỉ nào sau đây là địa chỉ IPv4 viết đúng: $\texttt{192.168.1.256}$, $\texttt{10.0.300.1}$, $\texttt{172.16.5.4}$, $\texttt{192.168.1}$?`,
      steps: [
        r`Một địa chỉ IPv4 đúng có đủ 4 số, mỗi số từ 0 đến 255.`,
        r`$\texttt{192.168.1.256}$ sai: số cuối 256 lớn hơn 255.`,
        r`$\texttt{10.0.300.1}$ sai: số thứ ba là 300.`,
        r`$\texttt{192.168.1}$ sai: chỉ có 3 số.`,
        r`$\texttt{172.16.5.4}$ đúng: đủ 4 số và số nào cũng nằm trong khoảng 0 đến 255.`,
      ],
    },
    {
      type: "example",
      q: r`Các máy dùng mặt nạ $\texttt{255.255.255.0}$. Máy A có địa chỉ $\texttt{192.168.10.5}$, máy B là $\texttt{192.168.10.250}$, máy C là $\texttt{192.168.11.5}$. Máy nào cùng mạng với máy A?`,
      steps: [
        r`Với mặt nạ $\texttt{255.255.255.0}$, ta so ba số đầu.`,
        r`Ba số đầu của A là $\texttt{192.168.10}$.`,
        r`Ba số đầu của B cũng là $\texttt{192.168.10}$: B cùng mạng với A.`,
        r`Ba số đầu của C là $\texttt{192.168.11}$: khác số thứ ba, nên C thuộc mạng khác. Muốn A trao đổi với C phải đi qua router.`,
        r`Kết quả: chỉ B cùng mạng với A. Chú ý số cuối của A và C giống nhau (đều là 5) nhưng điều đó không quan trọng.`,
      ],
    },
    { type: "heading", text: "Tên miền và DNS" },
    {
      type: "text",
      text: r`Địa chỉ IP là một dãy số, rất khó nhớ. Vì vậy các trang web có tên miền, ví dụ $\texttt{thptmau.edu.vn}$. Tên miền gồm nhiều phần ngăn cách bởi dấu chấm, đọc từ phải sang trái là từ cấp cao xuống cấp thấp: $\texttt{vn}$ là tên miền quốc gia Việt Nam, $\texttt{edu}$ cho biết thuộc lĩnh vực giáo dục, $\texttt{thptmau}$ là tên riêng của trường. Một số tên miền cấp cao khác: $\texttt{com}$ (thương mại), $\texttt{org}$ (tổ chức), $\texttt{gov}$ (chính phủ).`,
    },
    {
      type: "key",
      title: "Hệ thống tên miền (DNS)",
      text: r`DNS (Domain Name System) là hệ thống chuyển tên miền thành địa chỉ IP. Máy tính chỉ kết nối được bằng địa chỉ IP, nên trước khi mở một trang web, máy phải hỏi máy chủ DNS địa chỉ IP của tên miền đó.`,
    },
    {
      type: "list",
      items: [
        r`Bạn gõ tên miền vào thanh địa chỉ của trình duyệt.`,
        r`Máy tính hỏi máy chủ DNS: "Tên miền này có địa chỉ IP là gì?"`,
        r`Máy chủ DNS trả lời một địa chỉ IP.`,
        r`Trình duyệt kết nối tới máy chủ web có địa chỉ IP đó và gửi yêu cầu bằng HTTP hoặc HTTPS.`,
        r`Máy chủ web gửi trang về, trình duyệt hiển thị cho bạn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Địa chỉ nào sau đây là địa chỉ IPv4 viết đúng?`,
      options: [r`$\texttt{203.113.0.256}$`, r`$\texttt{10.0.0}$`, r`$\texttt{203.113.0.25}$`, r`$\texttt{10.500.1.1}$`],
      answer: 2,
      steps: [
        r`Địa chỉ IPv4 phải có đủ 4 số, mỗi số từ 0 đến 255.`,
        r`$\texttt{203.113.0.256}$ có số 256, $\texttt{10.500.1.1}$ có số 500: cả hai đều vượt quá 255.`,
        r`$\texttt{10.0.0}$ chỉ có 3 số.`,
        r`Đáp án: $\texttt{203.113.0.25}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong bộ giao thức TCP/IP, giao thức nào chia dữ liệu thành các gói, kiểm tra các gói đến đủ chưa và ghép lại đúng thứ tự?`,
      options: [r`IP`, r`HTTP`, r`DNS`, r`TCP`],
      answer: 3,
      explain: r`TCP chia dữ liệu thành các gói có đánh số, xin gửi lại gói bị mất và ghép lại đúng thứ tự. IP lo việc đưa từng gói tới đúng địa chỉ. HTTP là giao thức của trang web, còn DNS chuyển tên miền thành địa chỉ IP.`,
    },
    {
      kind: "tf",
      q: r`Phòng máy của trường dùng mặt nạ mạng con $\texttt{255.255.255.0}$. Máy của giáo viên có địa chỉ $\texttt{10.20.30.1}$. Máy của Nam là $\texttt{10.20.30.254}$, máy của Hà là $\texttt{10.20.31.1}$.`,
      statements: [
        {
          text: r`Máy của Nam cùng mạng với máy của giáo viên.`,
          answer: true,
          explain: r`Ba số đầu của hai máy đều là $\texttt{10.20.30}$, nên chúng cùng một mạng.`,
        },
        {
          text: r`Máy của Hà cùng mạng với máy của giáo viên vì số cuối của hai máy đều là 1.`,
          answer: false,
          explain: r`Với mặt nạ này phải so ba số đầu. Máy của Hà có $\texttt{10.20.31}$, khác $\texttt{10.20.30}$ ở số thứ ba, nên thuộc mạng khác. Số cuối chỉ là phần máy.`,
        },
        {
          text: r`Có thể đặt địa chỉ $\texttt{10.20.30.255}$ cho một máy mới trong phòng.`,
          answer: false,
          explain: r`Số cuối 255 dùng để gửi cho mọi máy trong mạng, không cấp cho một máy. Máy chỉ được nhận số cuối từ 1 đến 254.`,
        },
        {
          text: r`Nếu một máy mới được đặt trùng địa chỉ $\texttt{10.20.30.254}$ với máy của Nam thì sẽ xảy ra xung đột.`,
          answer: true,
          explain: r`Hai thiết bị trong cùng một mạng không được trùng địa chỉ IP. Trùng địa chỉ thì gói tin không biết tới máy nào, hai máy sẽ bị lỗi kết nối.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một mạng dùng mặt nạ $\texttt{255.255.255.0}$, ba số đầu là $\texttt{192.168.5}$. Mạng này có nhiều nhất bao nhiêu địa chỉ có thể cấp cho thiết bị?`,
      answer: "254",
      steps: [
        r`Ba số đầu cố định, chỉ số cuối thay đổi được, từ 0 đến 255: có 256 giá trị.`,
        r`Số cuối bằng 0 dùng để chỉ cả mạng, nên không cấp cho thiết bị.`,
        r`Số cuối bằng 255 dùng để gửi cho mọi máy trong mạng, cũng không cấp cho thiết bị.`,
        r`Còn lại $256 - 2 = 254$ địa chỉ.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bạn gõ một tên miền vào trình duyệt. Hệ thống nào cho máy tính biết địa chỉ IP của trang web đó?`,
      options: [r`HTTPS`, r`DNS`, r`Router`, r`IPv6`],
      answer: 1,
      explain: r`DNS (hệ thống tên miền) chuyển tên miền thành địa chỉ IP. Có địa chỉ IP rồi trình duyệt mới kết nối tới máy chủ web được.`,
    },
    {
      kind: "choice",
      q: r`Vì sao khi đăng nhập tài khoản hay nhập mật khẩu, ta nên kiểm tra trang web dùng HTTPS chứ không phải HTTP?`,
      options: [
        r`Vì HTTPS mã hoá dữ liệu, người khác chặn được gói tin cũng không đọc được mật khẩu`,
        r`Vì HTTPS luôn tải trang nhanh gấp đôi HTTP`,
        r`Vì HTTPS không cần địa chỉ IP`,
        r`Vì HTTPS không cần tên miền`,
      ],
      answer: 0,
      explain: r`Chữ S trong HTTPS là "Secure": dữ liệu giữa trình duyệt và máy chủ được mã hoá. Với HTTP, ai chặn được gói tin trên đường đi sẽ đọc được mật khẩu. HTTPS vẫn cần địa chỉ IP và vẫn dùng được tên miền như bình thường.`,
    },
  ],
};
