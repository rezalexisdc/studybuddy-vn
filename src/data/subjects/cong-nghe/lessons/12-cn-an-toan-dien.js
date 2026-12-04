// Công nghệ 12 (Công nghiệp), chương 4: An toàn điện.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const EARTH = r`<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg" font-size="11"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="40" y="30" width="110" height="80" rx="6"/><path d="M95 110 V150"/><path d="M10 150 H330"/><path d="M95 150 V178" stroke-width="3"/><path d="M150 50 H200 V60"/><path d="M188 60 L200 75 L212 60"/><circle cx="250" cy="55" r="10"/><path d="M250 65 V110 M250 80 L230 70 M250 110 L238 150 M250 110 L262 150"/><path d="M230 70 L152 70" stroke-dasharray="4 3"/></g><g fill="currentColor"><text x="95" y="65" text-anchor="middle">vỏ máy</text><text x="95" y="80" text-anchor="middle">bằng kim loại</text><text x="100" y="135">dây nối đất</text><text x="102" y="176">cọc tiếp đất</text><text x="160" y="40">chỗ rò điện</text><text x="250" y="170" text-anchor="middle">người chạm vỏ</text><text x="300" y="145">đất</text></g></svg>`;

export default {
  title: "An toàn điện",
  goals: [
    r`Nêu được tác hại của dòng điện qua cơ thể người và các nguyên nhân gây tai nạn điện.`,
    r`Trình bày được các biện pháp an toàn điện: cách điện, nối đất bảo vệ, thiết bị chống giật, dụng cụ an toàn.`,
    r`Thực hiện được đúng trình tự sơ cứu người bị điện giật.`,
  ],
  blocks: [
    { type: "heading", text: "Dòng điện gây hại thế nào?" },
    {
      type: "text",
      text: r`Khi người chạm vào vật mang điện và đồng thời chạm đất (hoặc chạm vật mang điện khác), dòng điện đi qua cơ thể. Dòng điện làm co giật cơ, khiến người bị nạn không tự buông ra được; có thể làm rối loạn nhịp tim, ngừng tim, ngừng thở; gây bỏng ở chỗ dòng điện đi vào và đi ra. Người bị giật trên cao còn có thể bị ngã.`,
    },
    {
      type: "key",
      title: "Mức độ nguy hiểm phụ thuộc vào",
      text: r`Cường độ dòng điện qua người (quan trọng nhất; với điện xoay chiều, chỉ vài chục mA đã có thể nguy hiểm đến tính mạng), thời gian dòng điện chạy qua, đường đi của dòng điện (đi qua tim, qua não là nguy hiểm nhất) và tình trạng cơ thể. Da ướt, đứng chân trần trên nền ẩm làm điện trở cơ thể giảm, dòng điện qua người tăng.`,
    },
    { type: "heading", text: "Nguyên nhân gây tai nạn điện" },
    {
      type: "list",
      items: [
        r`Chạm trực tiếp vào vật mang điện: dây trần, chỗ hở cách điện, cắm tay hoặc vật kim loại vào ổ điện, sửa điện khi chưa cắt nguồn.`,
        r`Chạm vào vỏ kim loại của thiết bị bị rò điện (dây bên trong bị hỏng cách điện, chạm vào vỏ).`,
        r`Đến quá gần đường dây cao áp: điện có thể phóng qua không khí vào người hoặc vật cầm tay (thả diều, câu cá, dựng cột gần đường dây).`,
        r`Đến gần chỗ dây điện bị đứt rơi xuống đất: giữa hai chân có điện áp (điện áp bước) gây giật.`,
      ],
    },
    { type: "heading", text: "Biện pháp an toàn điện" },
    {
      type: "list",
      items: [
        r`Cách điện tốt: dây dẫn có vỏ bọc nguyên vẹn, mối nối được bọc kín; thiết bị điện đặt nơi khô ráo.`,
        r`Che chắn và đặt cao: bảng điện, ổ cắm đặt xa tầm với của trẻ nhỏ; có nắp che.`,
        r`Nối đất bảo vệ: nối vỏ kim loại của thiết bị với cọc tiếp đất. Khi có rò điện, phần lớn dòng điện đi qua dây nối đất (điện trở rất nhỏ) chứ không qua người, đồng thời làm aptomat hoặc thiết bị chống giật cắt điện.`,
        r`Lắp thiết bị chống giật (RCD, ELCB): cắt điện rất nhanh khi có dòng rò.`,
        r`Giữ khoảng cách an toàn với đường dây và trạm điện cao áp; không trèo cột điện, không xây nhà sát đường dây.`,
        r`Cắt điện trước khi sửa chữa, kiểm tra lại bằng bút thử điện, treo biển báo ở chỗ đã cắt điện.`,
      ],
    },
    { type: "figure", svg: EARTH, caption: "Nối đất bảo vệ: dòng rò đi qua dây nối đất có điện trở nhỏ, người chạm vỏ chỉ chịu một phần rất nhỏ." },
    {
      type: "table",
      table: {
        head: ["Dụng cụ an toàn", "Công dụng"],
        rows: [
          ["Găng tay, ủng cách điện", "Ngăn dòng điện đi qua tay, qua chân người."],
          ["Thảm, ghế, giá cách điện", "Cách li người với đất khi làm việc gần vật mang điện."],
          ["Sào cách điện", "Đóng cắt, thao tác hoặc gạt dây điện từ xa."],
          ["Bút thử điện", "Kiểm tra dây, thiết bị có điện hay không."],
          ["Kìm, tua vít có chuôi cách điện", "Lắp đặt, sửa chữa mà tay không chạm phần kim loại."],
        ],
      },
    },
    { type: "heading", text: "Sơ cứu người bị điện giật" },
    {
      type: "key",
      title: "Việc đầu tiên: tách người bị nạn ra khỏi nguồn điện",
      text: r`Không được chạm tay trần vào người đang bị điện giật. Cắt nguồn điện ngay: rút phích cắm, ngắt công tắc, aptomat hoặc cầu dao. Nếu không cắt được, đứng trên vật khô cách điện (tấm gỗ khô, dép cao su khô) và dùng vật khô không dẫn điện (gậy tre, gỗ khô) gạt dây điện ra khỏi người bị nạn.`,
    },
    {
      type: "list",
      items: [
        r`Sau khi đã tách khỏi nguồn điện: gọi cấp cứu 115.`,
        r`Kiểm tra người bị nạn còn thở, còn tỉnh không. Nếu ngừng thở, ngừng tim: làm hô hấp nhân tạo và ép tim ngoài lồng ngực ngay, làm liên tục cho đến khi nhân viên y tế tới.`,
        r`Nếu còn tỉnh: đặt nằm nơi thoáng, theo dõi, xử lí vết bỏng và vẫn đưa đến cơ sở y tế kiểm tra.`,
        r`Nếu dây điện đứt rơi xuống đất: không lại gần, cảnh báo người khác và báo ngay cho ngành điện.`,
      ],
    },
    {
      type: "example",
      q: r`Một người đi chân trần trên nền nhà ướt, tay chạm vào dây pha 220 V bị hở cách điện. Giả sử điện trở cơ thể và chỗ tiếp xúc tổng cộng là $1\,000\ \Omega$. Tính dòng điện qua người. Nếu người đó đi ủng cách điện, làm điện trở tổng tăng thêm $1\,000\,000\ \Omega$, dòng điện còn bao nhiêu?`,
      steps: [
        r`Chân trần: $I_1 = U : R = 220 : 1\,000 = 0{,}22$ A $= 220$ mA.`,
        r`220 mA lớn gấp nhiều lần mức vài chục mA đã có thể gây nguy hiểm: rất nguy hiểm đến tính mạng.`,
        r`Đi ủng: điện trở tổng $1\,000 + 1\,000\,000 = 1\,001\,000\ \Omega$.`,
        r`$I_2 = 220 : 1\,001\,000 \approx 0{,}00022$ A $\approx 0{,}22$ mA.`,
        r`Kết luận: ủng cách điện làm dòng điện giảm khoảng 1 000 lần, từ 220 mA còn khoảng 0,22 mA.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi thấy một người đang bị điện giật, việc làm đầu tiên là`,
      options: [
        r`chạy đến kéo tay người bị nạn ra.`,
        r`dội nước vào người bị nạn.`,
        r`làm hô hấp nhân tạo ngay khi người đó vẫn đang chạm dây điện.`,
        r`cắt nguồn điện bằng cách rút phích cắm, ngắt aptomat hoặc cầu dao.`,
      ],
      answer: 3,
      explain: r`Phải tách người bị nạn khỏi nguồn điện trước, cách nhanh và an toàn nhất là cắt nguồn. Chạm tay trần hay dội nước thì người cứu cũng bị giật.`,
    },
    {
      kind: "choice",
      q: r`Nối đất bảo vệ cho vỏ kim loại của máy giặt nhằm mục đích gì?`,
      options: [
        r`Khi có rò điện, dòng điện chủ yếu đi qua dây nối đất thay vì qua người chạm vào vỏ.`,
        r`Làm máy giặt chạy êm hơn.`,
        r`Giảm số điện tiêu thụ.`,
        r`Tăng điện áp cho máy giặt.`,
      ],
      answer: 0,
      explain: r`Dây nối đất có điện trở rất nhỏ so với cơ thể người, nên dòng rò chủ yếu đi xuống đất qua dây này. Dòng rò lớn còn làm aptomat hoặc thiết bị chống giật cắt điện.`,
    },
    {
      kind: "choice",
      q: r`Giả sử điện trở tổng giữa tay và chân của một người là $2\,000\ \Omega$. Người này chạm vào dây pha 220 V. Dòng điện qua người là`,
      options: [r`11 mA.`, r`440 mA.`, r`110 mA.`, r`9,1 mA.`],
      answer: 2,
      steps: [
        r`$I = U : R = 220 : 2\,000 = 0{,}11$ A.`,
        r`Đổi: $0{,}11$ A $= 110$ mA.`,
        r`Vậy dòng điện qua người là 110 mA, mức rất nguy hiểm.`,
      ],
    },
    {
      kind: "tf",
      q: r`Về các tình huống an toàn điện thường gặp.`,
      statements: [
        {
          text: r`Thả diều gần đường dây điện cao áp có thể gây tai nạn điện dù diều không chạm vào dây.`,
          answer: true,
          explain: r`Điện áp rất cao có thể phóng điện qua không khí sang dây diều khi ở quá gần, nhất là dây diều ẩm hoặc có kim loại.`,
        },
        {
          text: r`Dùng bút thử điện để kiểm tra lại sau khi đã cắt điện là bước thừa.`,
          answer: false,
          explain: r`Có thể ngắt nhầm aptomat hoặc mạch còn nguồn khác. Kiểm tra bằng bút thử điện giúp chắc chắn chỗ làm việc đã hết điện.`,
        },
        {
          text: r`Thấy dây điện đứt rơi xuống đất, nên lại gần để nhặt dây lên bằng tay đi găng vải.`,
          answer: false,
          explain: r`Đến gần dây đứt có thể bị giật do điện áp bước, và găng vải không cách điện. Phải tránh xa, cảnh báo người khác và báo ngành điện.`,
        },
        {
          text: r`Dòng điện đi qua tim là một trong những đường đi nguy hiểm nhất.`,
          answer: true,
          explain: r`Dòng điện qua tim có thể làm rối loạn nhịp tim, ngừng tim. Đường tay – tay hoặc tay – chân đều có thể đi qua vùng tim.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Dụng cụ nào sau đây dùng để kiểm tra dây dẫn có điện hay không?`,
      options: [r`Thảm cách điện.`, r`Bút thử điện.`, r`Ủng cách điện.`, r`Sào cách điện.`],
      answer: 1,
      explain: r`Bút thử điện sáng đèn khi chạm vào vật có điện. Thảm, ủng cách điện để cách li người; sào cách điện để thao tác từ xa.`,
    },
  ],
};
