// Công nghệ 12 (Công nghiệp), chương 3: Thiết bị điện trong hệ thống điện gia đình.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const RCD = r`<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" font-size="11"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 50 H330 M10 110 H330"/><ellipse cx="120" cy="80" rx="22" ry="48"/><rect x="200" y="62" width="60" height="36" rx="6"/><path d="M142 80 H200"/><path d="M290 50 V70 M290 90 V110"/><rect x="280" y="70" width="20" height="20"/></g><g fill="currentColor"><text x="10" y="42">dây pha: I₁</text><text x="10" y="128">dây trung tính: I₂</text><text x="230" y="84" text-anchor="middle">bộ cắt</text><text x="120" y="150" text-anchor="middle">lõi cảm biến</text><text x="290" y="150" text-anchor="middle">thiết bị</text><text x="230" y="150" text-anchor="middle">I₁ ≠ I₂ thì cắt</text></g></svg>`;

export default {
  title: "Thiết bị điện trong hệ thống điện gia đình",
  goals: [
    r`Nêu được công dụng, thông số chính của công tơ, aptomat, cầu chì, thiết bị chống giật, công tắc, ổ cắm và dây dẫn.`,
    r`Giải thích được cách aptomat và thiết bị chống giật bảo vệ mạch điện, bảo vệ người.`,
    r`Đọc được chỉ số công tơ và kiểm tra được thiết bị có bị quá tải không.`,
  ],
  blocks: [
    { type: "heading", text: "Ba nhóm thiết bị" },
    {
      type: "list",
      items: [
        r`Thiết bị đo lường: công tơ điện.`,
        r`Thiết bị đóng cắt và bảo vệ: aptomat, cầu chì, cầu dao, thiết bị chống dòng rò (chống giật).`,
        r`Thiết bị điều khiển và lấy điện: công tắc, ổ cắm, phích cắm. Cùng với đó là dây dẫn nối mọi thứ lại.`,
      ],
    },
    { type: "heading", text: "Công tơ điện" },
    {
      type: "text",
      text: r`Công tơ đo điện năng mà cả nhà đã dùng, đơn vị kilôoát giờ (kWh), người dân quen gọi là "số điện". Có công tơ cơ (đĩa quay, bộ số lăn) và công tơ điện tử (màn hình số, nhiều loại đọc từ xa được). Số điện dùng trong một kì bằng chỉ số cuối kì trừ chỉ số đầu kì.`,
    },
    { type: "heading", text: "Aptomat và cầu chì" },
    {
      type: "key",
      title: "Aptomat (cầu dao tự động, CB)",
      text: r`Aptomat dùng để đóng cắt mạch điện bằng tay và tự động cắt điện khi quá tải hoặc ngắn mạch. Quá tải kéo dài làm thanh lưỡng kim nóng, cong lại và tác động cho aptomat nhảy. Ngắn mạch làm dòng điện tăng vọt, cuộn dây điện từ hút cơ cấu ngắt ngay. Sau khi sửa xong chỉ cần gạt lên để dùng lại. Thông số chính: dòng điện định mức (ví dụ 10 A, 16 A, 20 A...), điện áp định mức, số cực.`,
    },
    {
      type: "text",
      text: r`Cầu chì có một dây chảy mắc nối tiếp trên dây pha. Khi dòng điện quá lớn, dây chảy nóng chảy và đứt, mạch bị ngắt. Cầu chì rẻ nhưng mỗi lần đứt phải thay dây chảy, và nếu thay bằng dây to hơn thì mất tác dụng bảo vệ. Vì vậy ngày nay nhà ở chủ yếu dùng aptomat.`,
    },
    { type: "heading", text: "Thiết bị chống giật (RCD, ELCB)" },
    { type: "figure", svg: RCD, caption: "Thiết bị chống dòng rò so sánh dòng đi trên dây pha và dòng về trên dây trung tính." },
    {
      type: "key",
      title: "Nguyên lí chống giật",
      text: r`Bình thường dòng điện đi trên dây pha bằng dòng về trên dây trung tính. Nếu có rò điện (qua người hoặc qua vỏ máy xuống đất) thì dòng về nhỏ hơn dòng đi. Phần chênh lệch là dòng rò: $I_{ro} = I_1 - I_2$. Khi dòng rò vượt ngưỡng tác động thì thiết bị cắt điện trong khoảng thời gian rất ngắn. Loại dùng để bảo vệ người thường có ngưỡng 30 mA. Nên bấm nút TEST định kì để kiểm tra thiết bị còn hoạt động.`,
    },
    {
      type: "text",
      text: r`Aptomat thường không phát hiện được dòng rò nhỏ cỡ vài chục mA, vì dòng này quá nhỏ so với dòng định mức. Đó là lí do cần thêm thiết bị chống giật. Loại RCBO gộp cả hai chức năng: chống quá tải, ngắn mạch và chống dòng rò.`,
    },
    { type: "heading", text: "Công tắc, ổ cắm, dây dẫn" },
    {
      type: "list",
      items: [
        r`Công tắc: đóng, ngắt mạch cho đèn, quạt; lắp trên dây pha. Có công tắc hai cực, công tắc ba cực (dùng để bật, tắt một đèn ở hai nơi, ví dụ đầu và cuối cầu thang).`,
        r`Ổ cắm, phích cắm: lấy điện cho đồ dùng điện. Mỗi ổ có dòng điện định mức (ví dụ 10 A, 16 A); cắm nhiều đồ công suất lớn vào một ổ dễ gây nóng, chảy ổ.`,
        r`Dây dẫn: lõi đồng (hoặc nhôm), bọc vỏ cách điện. Thông số chính là tiết diện lõi (mm²): tiết diện càng lớn, dây chịu được dòng điện càng lớn. Màu vỏ giúp phân biệt dây pha, dây trung tính, dây tiếp đất.`,
      ],
    },
    {
      type: "example",
      q: r`Chỉ số công tơ nhà An ngày 1/10 là 2 345,6 kWh, ngày 1/11 là 2 563,1 kWh. Tháng 10 nhà An dùng bao nhiêu số điện? Trung bình mỗi ngày bao nhiêu (tháng 10 có 31 ngày)?`,
      steps: [
        r`Điện năng dùng trong tháng = chỉ số cuối − chỉ số đầu.`,
        r`$2\,563{,}1 - 2\,345{,}6 = 217{,}5$ kWh.`,
        r`Trung bình mỗi ngày: $217{,}5 : 31 \approx 7{,}02$ kWh.`,
        r`Kết luận: tháng 10 dùng 217,5 số điện, khoảng 7 số mỗi ngày.`,
      ],
    },
    {
      type: "example",
      q: r`Đo dòng điện ở một bình nóng lạnh bị rò điện: dòng trên dây pha là 6,25 A, dòng trên dây trung tính là 6,20 A. Thiết bị chống giật có ngưỡng 30 mA có cắt điện không?`,
      steps: [
        r`Dòng rò: $I_{ro} = 6{,}25 - 6{,}20 = 0{,}05$ A.`,
        r`Đổi đơn vị: $0{,}05$ A $= 50$ mA.`,
        r`So sánh: 50 mA lớn hơn ngưỡng 30 mA.`,
        r`Kết luận: thiết bị chống giật cắt điện. Một aptomat 16 A thông thường thì không nhảy, vì dòng 6,25 A vẫn nhỏ hơn 16 A.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Aptomat tự động cắt điện trong những trường hợp nào?`,
      options: [
        r`Khi điện áp lưới giảm xuống 210 V.`,
        r`Khi tắt công tắc đèn.`,
        r`Khi quá tải hoặc ngắn mạch.`,
        r`Khi công tơ quay nhanh.`,
      ],
      answer: 2,
      explain: r`Aptomat có cơ cấu nhiệt (thanh lưỡng kim) để cắt khi quá tải và cơ cấu điện từ để cắt ngay khi ngắn mạch.`,
    },
    {
      kind: "choice",
      q: r`Chỉ số công tơ đầu tháng là 1 208,4 kWh, cuối tháng là 1 386,9 kWh. Số điện đã dùng trong tháng là`,
      options: [r`2 595,3 kWh.`, r`178,5 kWh.`, r`188,5 kWh.`, r`168,5 kWh.`],
      answer: 1,
      steps: [r`Số điện = chỉ số cuối − chỉ số đầu.`, r`$1\,386{,}9 - 1\,208{,}4 = 178{,}5$ kWh.`, r`Vậy đã dùng 178,5 kWh.`],
    },
    {
      kind: "choice",
      q: r`Một ổ cắm có dòng điện định mức 10 A, điện áp 220 V. Cắm cùng lúc ấm siêu tốc 1 800 W và máy sấy tóc 1 200 W vào ổ này thì`,
      options: [
        r`dòng điện khoảng 8,2 A, ổ cắm dùng bình thường.`,
        r`dòng điện khoảng 5,5 A, ổ cắm dùng bình thường.`,
        r`dòng điện bằng đúng 10 A.`,
        r`dòng điện khoảng 13,6 A, vượt định mức, ổ cắm bị quá tải.`,
      ],
      answer: 3,
      steps: [
        r`Tổng công suất: $1\,800 + 1\,200 = 3\,000$ W.`,
        r`Dòng điện: $I = 3\,000 : 220 \approx 13{,}6$ A.`,
        r`$13{,}6$ A lớn hơn 10 A, ổ cắm bị quá tải, dễ nóng chảy. Không nên dùng cùng lúc.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một mạch điện phòng tắm có aptomat 20 A và thiết bị chống giật ngưỡng 30 mA. Bình nóng lạnh trong phòng đang chạy.`,
      statements: [
        {
          text: r`Nếu dòng trên dây pha là 9,10 A và trên dây trung tính là 9,08 A thì thiết bị chống giật cắt điện.`,
          answer: false,
          steps: [
            r`Dòng rò: $9{,}10 - 9{,}08 = 0{,}02$ A $= 20$ mA.`,
            r`20 mA nhỏ hơn ngưỡng 30 mA nên thiết bị chưa cắt. Phát biểu sai. (Tuy vậy rò 20 mA là dấu hiệu bất thường, cần kiểm tra bình.)`,
          ],
        },
        {
          text: r`Thiết bị chống giật hoạt động bằng cách so sánh dòng điện trên dây pha và dây trung tính.`,
          answer: true,
          explain: r`Khi không rò, hai dòng bằng nhau. Chênh lệch giữa chúng chính là dòng rò; vượt ngưỡng thì thiết bị cắt.`,
        },
        {
          text: r`Aptomat 20 A sẽ nhảy ngay khi có dòng rò 40 mA qua người.`,
          answer: false,
          explain: r`Dòng rò 40 mA rất nhỏ so với 20 A, aptomat thường không phát hiện được. Chính thiết bị chống giật mới cắt điện trong trường hợp này.`,
        },
        {
          text: r`Nên bấm nút TEST trên thiết bị chống giật định kì để kiểm tra nó còn hoạt động.`,
          answer: true,
          explain: r`Nút TEST tạo ra một dòng rò giả; nếu thiết bị nhảy là còn tốt. Nếu không nhảy, cần thay thiết bị.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khi dây chảy của cầu chì bị đứt, cách xử lí đúng là`,
      options: [
        r`tìm và sửa nguyên nhân gây quá dòng, rồi thay dây chảy đúng loại.`,
        r`thay bằng dây đồng to hơn để không bị đứt nữa.`,
        r`nối tắt hai đầu cầu chì bằng dây điện.`,
        r`bỏ cầu chì đi vì nhà đã có công tắc.`,
      ],
      answer: 0,
      explain: r`Dây chảy đứt là do quá tải hoặc ngắn mạch. Phải tìm nguyên nhân trước, sau đó thay dây chảy đúng loại. Dùng dây to hơn hay nối tắt làm mất tác dụng bảo vệ, dễ gây cháy.`,
    },
  ],
};
