// Tin học 10, chủ đề 1 (chung): Đơn vị lưu trữ dữ liệu.
const r = String.raw;

export default {
  title: "Đơn vị lưu trữ dữ liệu",
  goals: [
    r`Biết bit là đơn vị nhỏ nhất, 1 byte = 8 bit, và các bội của byte: KB, MB, GB, TB, PB.`,
    r`Đổi được giữa các đơn vị lưu trữ.`,
    r`Tính được một thiết bị chứa được bao nhiêu tệp, hay một tệp chiếm bao nhiêu dung lượng.`,
  ],
  blocks: [
    { type: "heading", text: "Bit và byte" },
    {
      type: "text",
      text: r`Trong máy tính, mọi dữ liệu được ghi bằng các kí hiệu 0 và 1. Mỗi kí hiệu như vậy là một bit (binary digit, chữ số nhị phân). Bit là đơn vị nhỏ nhất để đo lượng dữ liệu. Một bit chỉ có 2 giá trị, quá ít để ghi một chữ cái, nên người ta gom 8 bit thành 1 byte. Một byte có $2^8 = 256$ cách sắp xếp 0 và 1 khác nhau.`,
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`1 byte (B) = 8 bit (b). Viết tắt: B hoa là byte, b thường là bit. Tốc độ mạng thường đo bằng bit/giây (Mbps), còn dung lượng tệp đo bằng byte (MB).`,
    },
    { type: "heading", text: "Các bội của byte" },
    {
      type: "text",
      text: r`Máy tính dùng hệ nhị phân, nên các đơn vị lớn hơn byte tăng theo lũy thừa của 2: mỗi đơn vị gấp $2^{10} = 1024$ lần đơn vị liền trước. Sách giáo khoa Tin học dùng cách tính này.`,
    },
    {
      type: "table",
      table: {
        head: ["Đơn vị", "Đọc là", "Bằng"],
        rows: [
          ["1 KB", "ki-lô-bai (kilobyte)", "1024 B"],
          ["1 MB", "mê-ga-bai (megabyte)", "1024 KB"],
          ["1 GB", "gi-ga-bai (gigabyte)", "1024 MB"],
          ["1 TB", "tê-ra-bai (terabyte)", "1024 GB"],
          ["1 PB", "pê-ta-bai (petabyte)", "1024 TB"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chú ý: nhiều nhà sản xuất ổ đĩa, thẻ nhớ lại tính 1 KB = 1000 B, 1 GB = 1000 MB. Vì vậy một ổ ghi "500 GB" khi cắm vào máy tính chỉ hiện khoảng 465 GB: hai bên dùng hai cách đếm khác nhau, không phải bị mất dung lượng. Trong bài này và trong các bài tập, ta dùng 1024.`,
    },
    {
      type: "key",
      title: "Cách đổi",
      text: r`Đổi từ đơn vị lớn sang đơn vị nhỏ liền sau: nhân với 1024. Đổi từ đơn vị nhỏ sang đơn vị lớn liền trước: chia cho 1024. Giữa byte và bit: nhân hoặc chia cho 8.`,
    },
    {
      type: "example",
      q: r`Đổi 2 GB ra MB và 1,5 KB ra byte.`,
      steps: [
        r`GB lớn hơn MB một bậc, nên nhân với 1024.`,
        r`$2 \text{ GB} = 2 \times 1024 = 2048$ MB.`,
        r`KB lớn hơn byte một bậc: $1{,}5 \text{ KB} = 1{,}5 \times 1024 = 1536$ byte.`,
        r`Kết quả: 2 GB = 2048 MB; 1,5 KB = 1536 B.`,
      ],
    },
    {
      type: "example",
      q: r`Một thẻ nhớ 64 GB còn trống hoàn toàn. Mỗi ảnh chụp bằng điện thoại chiếm khoảng 3 MB. Thẻ chứa được nhiều nhất bao nhiêu ảnh?`,
      steps: [
        r`Đưa về cùng một đơn vị: $64 \text{ GB} = 64 \times 1024 = 65\,536$ MB.`,
        r`Số ảnh là $65\,536 : 3 \approx 21\,845{,}3$.`,
        r`Không thể lưu một phần ba bức ảnh, nên lấy phần nguyên.`,
        r`Thẻ chứa được nhiều nhất 21 845 ảnh.`,
      ],
    },
    {
      type: "text",
      text: r`Để dễ hình dung: một trang văn bản thuần chữ chiếm vài KB, một bức ảnh điện thoại vài MB, một bộ phim vài GB, ổ cứng máy tính cá nhân khoảng vài trăm GB đến vài TB. Các trung tâm dữ liệu lớn lưu tới hàng nghìn TB, tức hàng PB.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị nhỏ nhất dùng để đo lượng dữ liệu là gì?`,
      options: [r`Byte`, r`Kilobyte`, r`Kí tự`, r`Bit`],
      answer: 3,
      explain: r`Bit là một chữ số nhị phân 0 hoặc 1, đơn vị nhỏ nhất. 1 byte = 8 bit.`,
    },
    {
      kind: "short",
      q: r`Một tệp có dung lượng 3 KB. Tệp đó gồm bao nhiêu byte?`,
      answer: "3072",
      steps: [
        r`1 KB = 1024 byte.`,
        r`$3 \text{ KB} = 3 \times 1024$ byte.`,
        r`$3 \times 1024 = 3072$. Đáp án: 3072.`,
      ],
    },
    {
      kind: "choice",
      q: r`Sắp xếp các dung lượng sau theo thứ tự tăng dần: 2048 KB, 1 GB, 3 MB, 1000 byte.`,
      options: [
        r`1000 byte; 2048 KB; 3 MB; 1 GB`,
        r`1000 byte; 3 MB; 2048 KB; 1 GB`,
        r`2048 KB; 1000 byte; 3 MB; 1 GB`,
        r`1000 byte; 2048 KB; 1 GB; 3 MB`,
      ],
      answer: 0,
      steps: [
        r`Đổi về MB để so sánh: $2048 \text{ KB} = 2048 : 1024 = 2$ MB.`,
        r`1000 byte chưa tới 1 KB, rất nhỏ so với 1 MB.`,
        r`1 GB = 1024 MB, lớn nhất.`,
        r`Thứ tự tăng dần: 1000 byte; 2048 KB (2 MB); 3 MB; 1 GB.`,
      ],
    },
    {
      kind: "short",
      q: r`Một USB 32 GB còn trống hoàn toàn. Mỗi bài hát chiếm 4 MB. USB chứa được nhiều nhất bao nhiêu bài hát?`,
      answer: "8192",
      steps: [
        r`Đổi dung lượng USB ra MB: $32 \times 1024 = 32\,768$ MB.`,
        r`Số bài hát: $32\,768 : 4 = 8192$.`,
        r`Phép chia hết nên không cần làm tròn. Đáp án: 8192.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bạn Lan mua một ổ cứng ngoài ghi "1 TB". Xét các phát biểu sau (tính theo 1 KB = 1024 B, trừ khi phát biểu nói khác).`,
      statements: [
        {
          text: r`1 TB = 1024 GB.`,
          answer: true,
          explain: r`Mỗi đơn vị gấp 1024 lần đơn vị liền trước, nên 1 TB = 1024 GB.`,
        },
        {
          text: r`Ổ cứng chứa được 1000 bộ phim, mỗi phim 1 GB, và khi đó vẫn còn trống 24 GB.`,
          answer: true,
          steps: [
            r`Theo cách tính 1024: 1 TB = 1024 GB.`,
            r`1000 phim chiếm 1000 GB.`,
            r`Còn trống $1024 - 1000 = 24$ GB. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu nhà sản xuất tính 1 TB = 1000 GB và 1 GB = 1000 MB, thì khi cắm vào máy tính (tính theo 1024) ổ sẽ hiện nhiều hơn 1 TB.`,
          answer: false,
          explain: r`Nhà sản xuất đếm theo 1000 nên con số của họ là số byte nhỏ hơn cách đếm 1024. Máy tính chia số byte đó cho 1024 nhiều lần nên hiện ít hơn 1 TB (khoảng 931 GB), không phải nhiều hơn.`,
        },
        {
          text: r`1 TB bằng 1024 MB.`,
          answer: false,
          explain: r`1 TB = 1024 GB = $1024 \times 1024 = 1\,048\,576$ MB. 1024 MB chỉ bằng 1 GB.`,
        },
      ],
    },
  ],
};
