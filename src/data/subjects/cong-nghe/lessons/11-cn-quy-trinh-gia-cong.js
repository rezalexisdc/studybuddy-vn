// Công nghệ 11 (Công nghiệp), chương 3: Quy trình công nghệ gia công chi tiết.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const SHAFT = r`<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M30 40H150V30H290V90H150V80H30Z"/>
<path d="M20 60H300" stroke-dasharray="10 3 2 3" stroke-width="1"/>
<path d="M30 105H150M30 100V110M150 100V110M150 105H290M290 100V110" stroke-width="1"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="90" y="34">Ø32</text><text x="220" y="24">Ø48</text>
<text x="90" y="118">60</text><text x="220" y="118">70</text>
</g>
</svg>`;

export default {
  title: "Quy trình công nghệ gia công chi tiết",
  goals: [
    r`Nêu được các bước lập quy trình công nghệ gia công một chi tiết.`,
    r`Sắp xếp được trình tự gia công một chi tiết đơn giản như trục bậc.`,
    r`Tính được chiều sâu cắt và số lần cắt khi tiện từ phôi đến kích thước yêu cầu.`,
  ],
  blocks: [
    { type: "heading", text: "Quy trình công nghệ là gì?" },
    {
      type: "text",
      text: r`Cùng một chi tiết có thể làm theo nhiều cách. Quy trình công nghệ là bản kế hoạch ghi rõ: dùng phôi gì, gia công những bước nào theo thứ tự nào, trên máy nào, bằng dao gì, kiểm tra ra sao. Có quy trình thì ai làm cũng ra sản phẩm giống nhau và đúng bản vẽ.`,
    },
    {
      type: "key",
      title: "Các bước lập và thực hiện quy trình",
      text: r`(1) Đọc bản vẽ chi tiết: hình dạng, kích thước, vật liệu, yêu cầu kĩ thuật. (2) Chọn phôi: loại phôi (thanh, đúc, rèn) và kích thước phôi có lượng dư. (3) Lập trình tự gia công: bước nào trước, bước nào sau. (4) Chọn máy, dao cắt, đồ gá, dụng cụ đo. (5) Gia công theo trình tự đã lập. (6) Kiểm tra kích thước, độ nhẵn, sửa lỗi nếu cần.`,
    },
    {
      type: "list",
      items: [
        r`Gia công thô trước, gia công tinh sau: cắt nhanh lớp dư dày trước, cắt mỏng sau cùng để đạt kích thước chính xác và bề mặt nhẵn.`,
        r`Gia công các mặt dùng làm chuẩn trước (như mặt đầu, lỗ tâm) để gá đặt các bước sau cho chính xác.`,
        r`Vát mép, làm sạch bavia ở cuối để chi tiết không sắc cạnh, dễ lắp.`,
      ],
    },

    { type: "heading", text: "Ví dụ: gia công một trục bậc" },
    { type: "figure", svg: SHAFT, caption: "Trục bậc bằng thép: đoạn Ø32 dài 60 mm, đoạn Ø48 dài 70 mm (kích thước tính bằng mm)." },
    {
      type: "table",
      table: {
        head: ["Thứ tự", "Việc làm", "Máy, dụng cụ"],
        rows: [
          ["1", "Cắt phôi thép thanh Ø50, dài khoảng 135 mm", "Máy cưa, thước"],
          ["2", "Khoả hai mặt đầu cho đủ chiều dài 130 mm, khoan lỗ tâm hai đầu", "Máy tiện, dao tiện mặt đầu, mũi khoan tâm"],
          ["3", "Tiện thô và tiện tinh đoạn lớn xuống Ø48", "Máy tiện, dao tiện ngoài"],
          ["4", "Đổi đầu, tiện thô rồi tiện tinh đoạn nhỏ xuống Ø32, dài 60 mm", "Máy tiện, dao tiện ngoài"],
          ["5", "Vát mép các cạnh", "Dao vát mép"],
          ["6", "Kiểm tra đường kính, chiều dài", "Thước cặp, panme"],
        ],
      },
    },

    { type: "heading", text: "Chiều sâu cắt khi tiện" },
    {
      type: "key",
      title: "Công thức",
      text: r`Tiện từ đường kính $D$ xuống đường kính $d$ thì tổng lượng dư mỗi phía là $t = \dfrac{D - d}{2}$. Mỗi lần dao cắt sâu thêm một lượng $t_1$ thì đường kính giảm $2t_1$. Số lần cắt = tổng lượng dư mỗi phía : chiều sâu mỗi lần (làm tròn lên).`,
    },
    {
      type: "example",
      q: r`Tiện đoạn trục từ phôi Ø40 xuống Ø32. Tiện thô 2 lần, mỗi lần cắt sâu 1,5 mm; phần còn lại tiện tinh, mỗi lần cắt sâu 0,5 mm. Tính lượng dư, đường kính sau mỗi lần cắt và số lần tiện tinh.`,
      steps: [
        r`Lượng dư mỗi phía: $t = \dfrac{40 - 32}{2} = 4$ mm.`,
        r`Tiện thô lần 1: đường kính giảm $2 \times 1{,}5 = 3$ mm, còn $40 - 3 = 37$ mm. Lần 2: còn $37 - 3 = 34$ mm.`,
        r`Lượng dư còn lại mỗi phía: $4 - 2 \times 1{,}5 = 1$ mm.`,
        r`Số lần tiện tinh: $1 : 0{,}5 = 2$ lần, đường kính lần lượt $34 - 1 = 33$ mm rồi $33 - 1 = 32$ mm.`,
        r`Kết luận: lượng dư mỗi phía 4 mm; sau các lần cắt đường kính là 37, 34, 33, 32 mm; cần 2 lần tiện tinh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bước đầu tiên khi lập quy trình công nghệ gia công một chi tiết là`,
      options: [
        r`chọn máy tiện.`,
        r`kiểm tra kích thước chi tiết.`,
        r`đọc và tìm hiểu bản vẽ chi tiết.`,
        r`vát mép chi tiết.`,
      ],
      answer: 2,
      explain: r`Phải hiểu bản vẽ (hình dạng, kích thước, vật liệu, yêu cầu kĩ thuật) mới chọn được phôi, máy, dao và trình tự gia công.`,
    },
    {
      kind: "choice",
      q: r`Tiện phôi Ø30 xuống Ø24, mỗi lần cắt sâu 1 mm. Cần bao nhiêu lần cắt?`,
      options: [r`2 lần.`, r`6 lần.`, r`4 lần.`, r`3 lần.`],
      answer: 3,
      steps: [
        r`Lượng dư mỗi phía: $\dfrac{30 - 24}{2} = 3$ mm.`,
        r`Số lần cắt: $3 : 1 = 3$ lần.`,
        r`Đáp án 3 lần. Con số 6 là lấy hiệu đường kính mà quên chia 2.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nhận định về trình tự gia công.`,
      statements: [
        {
          text: r`Nên tiện tinh trước rồi mới tiện thô để bề mặt nhẵn ngay từ đầu.`,
          answer: false,
          explain: r`Phải tiện thô trước để bỏ nhanh lớp dư dày, tiện tinh sau cùng để đạt kích thước và độ nhẵn. Làm ngược thì lần tiện thô sẽ phá hỏng bề mặt đã tinh.`,
        },
        {
          text: r`Khoả mặt đầu và khoan lỗ tâm thường làm sớm để làm chuẩn gá đặt cho các bước sau.`,
          answer: true,
          explain: r`Lỗ tâm dùng để gá trục giữa hai mũi tâm, giúp các đoạn trục đồng tâm với nhau.`,
        },
        {
          text: r`Phôi phải có kích thước lớn hơn chi tiết để còn lượng dư gia công.`,
          answer: true,
          explain: r`Lượng dư là lớp vật liệu sẽ bị cắt đi để đạt kích thước và độ nhẵn yêu cầu.`,
        },
        {
          text: r`Chi tiết đã gia công xong thì không cần kiểm tra.`,
          answer: false,
          explain: r`Kiểm tra là bước bắt buộc, để chắc chắn chi tiết đúng kích thước, đúng yêu cầu kĩ thuật trước khi lắp ráp.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Dụng cụ nào thường dùng để kiểm tra đường kính trục sau khi tiện tinh?`,
      options: [r`Thước cặp hoặc panme.`, r`Thước dây.`, r`Ê ke gỗ.`, r`Cân đồng hồ.`],
      answer: 0,
      explain: r`Thước cặp đo chính xác tới vài phần trăm milimét, panme còn chính xác hơn. Thước dây, ê ke không đủ chính xác; cân dùng để đo khối lượng.`,
    },
    {
      kind: "choice",
      q: r`Đang tiện một trục có đường kính 37 mm, người thợ cho dao cắt sâu thêm 1,5 mm. Đường kính sau lần cắt này là`,
      options: [r`35,5 mm.`, r`34 mm.`, r`38,5 mm.`, r`40 mm.`],
      answer: 1,
      steps: [
        r`Dao cắt sâu $1{,}5$ mm ở mỗi phía nên đường kính giảm $2 \times 1{,}5 = 3$ mm.`,
        r`Đường kính mới: $37 - 3 = 34$ mm.`,
      ],
    },
  ],
};
