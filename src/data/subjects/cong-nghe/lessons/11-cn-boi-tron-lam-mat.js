// Công nghệ 11 (Công nghiệp), chương 6: Hệ thống bôi trơn và hệ thống làm mát.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const COOL = r`<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="40" width="110" height="90" rx="4"/>
<rect x="36" y="56" width="78" height="58" rx="2" stroke-dasharray="4 3"/>
<rect x="240" y="30" width="60" height="110"/>
<path d="M248 30V140M258 30V140M268 30V140M278 30V140M288 30V140" stroke-width="0.8"/>
<circle cx="182" cy="140" r="12"/>
<rect x="170" y="38" width="24" height="16"/>
<path d="M130 46H170M194 46H240M182 54V128M270 140V158H182V152M170 140H130"/>
<path d="M234 42L240 46L234 50M178 122L182 128L186 122M136 136L130 140L136 144"/>
<circle cx="318" cy="85" r="16" stroke-dasharray="3 3"/>
</g>
<g fill="currentColor">
<text x="42" y="30">thân máy</text><text x="40" y="90">áo nước</text>
<text x="236" y="20">két nước</text><text x="160" y="30">van hằng nhiệt</text>
<text x="150" y="166">bơm nước</text><text x="188" y="95">đường tắt</text>
<text x="306" y="116">quạt</text>
</g>
</svg>`;

export default {
  title: "Hệ thống bôi trơn và hệ thống làm mát",
  goals: [
    r`Nêu được nhiệm vụ của hệ thống bôi trơn và mô tả được đường đi của dầu trong hệ thống bôi trơn cưỡng bức.`,
    r`Nêu được nhiệm vụ của hệ thống làm mát; mô tả được hệ thống làm mát bằng nước tuần hoàn cưỡng bức và hệ thống làm mát bằng không khí.`,
    r`Giải thích được vai trò của van an toàn, van hằng nhiệt và hậu quả khi các hệ thống này hỏng.`,
  ],
  blocks: [
    { type: "heading", text: "1. Hệ thống bôi trơn" },
    {
      type: "text",
      text: r`Trong động cơ, nhiều bề mặt trượt lên nhau rất nhanh: piston trong xi lanh, cổ trục trong ổ đỡ, cam với con đội. Không có dầu bôi trơn, chúng nóng lên, mòn nhanh và có thể bó cứng chỉ sau ít phút.`,
    },
    {
      type: "key",
      title: "Nhiệm vụ của dầu bôi trơn",
      text: r`Giảm ma sát và mài mòn giữa các bề mặt. Ngoài ra dầu còn làm mát chi tiết, cuốn mạt kim loại, cặn bẩn đi (tẩy rửa), giúp bao kín khe hở giữa piston và xi lanh, và chống gỉ cho chi tiết.`,
    },
    {
      type: "table",
      table: {
        head: ["Cách bôi trơn", "Cách làm", "Dùng ở"],
        rows: [
          ["Vung té", "Chi tiết quay (như đầu to thanh truyền) té dầu trong các-te lên các bề mặt", "Động cơ nhỏ, đơn giản"],
          ["Pha dầu vào nhiên liệu", "Dầu trộn sẵn trong xăng, theo hoà khí đi vào các-te và xi lanh", "Động cơ xăng 2 kì cỡ nhỏ"],
          ["Cưỡng bức", "Bơm dầu đẩy dầu có áp suất tới từng bề mặt ma sát", "Hầu hết động cơ ô tô, xe máy 4 kì"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Đường đi của dầu khi bôi trơn cưỡng bức: dầu trong các-te → lưới lọc → bơm dầu → bầu lọc dầu → đường dầu chính → các ổ trục khuỷu, chốt khuỷu, trục cam và các bề mặt ma sát khác → chảy về các-te.`,
        r`Van an toàn của bơm dầu: khi áp suất dầu quá cao (dầu đặc lúc nguội, đường dầu bị tắc), van mở cho một phần dầu chảy ngược về, bảo vệ bơm và đường ống.`,
        r`Một số động cơ có két làm mát dầu; khi dầu quá nóng, dầu được đưa qua két cho nguội bớt.`,
        r`Đèn hoặc đồng hồ báo áp suất dầu cho người lái biết hệ thống có làm việc bình thường không.`,
      ],
    },

    { type: "heading", text: "2. Hệ thống làm mát" },
    {
      type: "text",
      text: r`Khí cháy trong xi lanh rất nóng. Nếu không được làm mát, piston và xi lanh giãn nở quá mức, dầu bôi trơn cháy hỏng, piston có thể bị bó kẹt trong xi lanh. Nhưng làm mát quá mức cũng không tốt: động cơ nguội thì nhiên liệu cháy kém, tốn nhiên liệu.`,
    },
    {
      type: "key",
      title: "Nhiệm vụ",
      text: r`Hệ thống làm mát giữ nhiệt độ các chi tiết của động cơ không vượt quá giới hạn cho phép, để động cơ làm việc bình thường và bền.`,
    },
    { type: "figure", svg: COOL, caption: "Sơ đồ đơn giản hệ thống làm mát bằng nước tuần hoàn cưỡng bức." },
    {
      type: "list",
      items: [
        r`Làm mát bằng nước tuần hoàn cưỡng bức: bơm nước đẩy nước vào áo nước quanh xi lanh, nước nhận nhiệt rồi lên két nước. Quạt gió thổi qua các ống mỏng của két, nước nguội đi rồi lại được bơm về động cơ.`,
        r`Van hằng nhiệt: khi nước còn nguội (mới nổ máy), van đóng đường lên két, nước đi theo đường tắt về bơm để động cơ nhanh nóng. Khi nước đủ nóng, van mở cho nước qua két để toả nhiệt.`,
        r`Làm mát bằng không khí: mặt ngoài xi lanh, nắp máy có nhiều cánh tản nhiệt để tăng diện tích toả nhiệt. Khi xe chạy, gió thổi qua mang nhiệt đi; nhiều xe có thêm quạt gió và tấm hướng gió. Hay gặp ở xe máy, máy nhỏ.`,
      ],
    },
    {
      type: "example",
      q: r`Trong một động cơ ô tô, mỗi giây bơm đẩy 1,2 kg nước qua két. Nước vào két ở 90 °C và ra khỏi két ở 82 °C. Nhiệt dung riêng của nước là 4 200 J/(kg·K). Mỗi giây két nước toả ra bao nhiêu nhiệt lượng?`,
      steps: [
        r`Nhiệt độ nước giảm: $\Delta t = 90 - 82 = 8$ °C.`,
        r`Nhiệt lượng toả ra mỗi giây: $Q = m c \Delta t = 1{,}2 \times 4\,200 \times 8$.`,
        r`$Q = 40\,320$ J, tức khoảng 40 kJ mỗi giây.`,
        r`Kết luận: mỗi giây két toả ra khoảng 40 kJ, tương đương một công suất toả nhiệt khoảng 40 kW. Nếu quạt hỏng hay két tắc, lượng nhiệt này không thoát được và động cơ sẽ quá nóng.`,
      ],
    },
    {
      type: "example",
      q: r`Một ô tô mới nổ máy buổi sáng, chạy 20 phút mà kim nhiệt độ nước vẫn ở mức thấp, xe tốn xăng hơn bình thường. Hãy đoán nguyên nhân.`,
      steps: [
        r`Nhiệt độ nước thấp mãi nghĩa là nước luôn bị làm mát quá mức.`,
        r`Bình thường, lúc máy nguội, van hằng nhiệt đóng để nước đi đường tắt, không qua két.`,
        r`Nếu van hằng nhiệt bị kẹt ở trạng thái mở, nước luôn qua két nên động cơ khó đạt nhiệt độ làm việc.`,
        r`Động cơ nguội thì nhiên liệu cháy kém, tốn nhiên liệu. Kết luận: nhiều khả năng van hằng nhiệt bị kẹt mở, cần kiểm tra và thay.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ thống bôi trơn cưỡng bức, khi áp suất dầu quá cao thì bộ phận nào làm việc để bảo vệ bơm và đường ống?`,
      options: [r`Van hằng nhiệt.`, r`Van an toàn của bơm dầu.`, r`Két nước.`, r`Quạt gió.`],
      answer: 1,
      explain: r`Van an toàn mở cho một phần dầu chảy ngược về khi áp suất vượt mức. Van hằng nhiệt, két nước và quạt gió thuộc hệ thống làm mát.`,
    },
    {
      kind: "choice",
      q: r`Xe máy làm mát bằng không khí có đặc điểm nhận biết nào?`,
      options: [
        r`Có két nước lớn phía trước.`,
        r`Có bơm nước và van hằng nhiệt.`,
        r`Mặt ngoài xi lanh và nắp máy có nhiều cánh tản nhiệt.`,
        r`Có áo nước bao quanh xi lanh.`,
      ],
      answer: 2,
      explain: r`Cánh tản nhiệt làm tăng diện tích tiếp xúc với không khí để toả nhiệt. Két nước, bơm nước, van hằng nhiệt, áo nước là của hệ thống làm mát bằng nước.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về hệ thống bôi trơn và làm mát.`,
      statements: [
        {
          text: r`Ngoài giảm ma sát, dầu bôi trơn còn giúp làm mát và tẩy rửa bề mặt chi tiết.`,
          answer: true,
          explain: r`Dầu chảy qua các bề mặt mang nhiệt và mạt kim loại về các-te; bầu lọc giữ lại cặn bẩn.`,
        },
        {
          text: r`Khi nước làm mát còn nguội, van hằng nhiệt mở hoàn toàn đường lên két nước.`,
          answer: false,
          explain: r`Lúc nước nguội, van đóng đường lên két, nước đi đường tắt để động cơ nhanh đạt nhiệt độ làm việc.`,
        },
        {
          text: r`Động cơ càng được làm mát mạnh thì càng tiết kiệm nhiên liệu.`,
          answer: false,
          explain: r`Làm mát quá mức khiến động cơ nguội, nhiên liệu cháy kém, tốn nhiên liệu và tăng mài mòn. Cần giữ nhiệt độ ở mức phù hợp.`,
        },
        {
          text: r`Mỗi giây, 1 kg nước làm mát nguội đi 10 °C khi qua két thì toả ra 42 000 J (nhiệt dung riêng của nước 4 200 J/(kg·K)).`,
          answer: true,
          steps: [r`$Q = m c \Delta t = 1 \times 4\,200 \times 10$.`, r`$Q = 42\,000$ J. Phát biểu đúng.`],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Đèn báo áp suất dầu trên bảng đồng hồ ô tô bật sáng khi xe đang chạy. Người lái nên làm gì?`,
      options: [
        r`Dừng xe ở nơi an toàn, tắt máy và kiểm tra mức dầu.`,
        r`Tăng tốc để về nhà cho nhanh.`,
        r`Đổ thêm nước vào két nước.`,
        r`Không cần quan tâm vì đèn hay báo nhầm.`,
      ],
      answer: 0,
      explain: r`Đèn sáng báo áp suất dầu thấp: thiếu dầu hoặc hệ thống bôi trơn hỏng. Chạy tiếp có thể làm bó máy, hỏng nặng. Phải dừng xe, tắt máy, kiểm tra.`,
    },
    {
      kind: "choice",
      q: r`Trong hệ thống bôi trơn cưỡng bức, dầu đi qua bầu lọc dầu ở vị trí nào?`,
      options: [
        r`Trước lưới lọc, ngay trong các-te.`,
        r`Sau khi bôi trơn các ổ trục, trước khi về các-te.`,
        r`Trong két nước.`,
        r`Sau bơm dầu, trước khi vào đường dầu chính.`,
      ],
      answer: 3,
      explain: r`Bơm hút dầu từ các-te qua lưới lọc, đẩy qua bầu lọc để lọc sạch rồi mới đưa vào đường dầu chính tới các bề mặt ma sát.`,
    },
  ],
};
