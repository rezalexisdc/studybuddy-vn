// Sinh học 10, chương 6 (Sinh học vi sinh vật): Khái quát về vi sinh vật và phương pháp nghiên cứu.
const r = String.raw;

const kqNutrition = `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3"><rect x="96" y="52" width="148" height="80" rx="6"/><rect x="250" y="52" width="148" height="80" rx="6"/>
<rect x="96" y="138" width="148" height="80" rx="6"/><rect x="250" y="138" width="148" height="80" rx="6"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="170" y="22">Nguồn carbon: CO₂</text><text x="324" y="22">Nguồn carbon:</text><text x="324" y="38">chất hữu cơ</text>
<text x="170" y="76">Quang tự dưỡng</text><text x="324" y="76">Quang dị dưỡng</text><text x="170" y="162">Hoá tự dưỡng</text><text x="324" y="162">Hoá dị dưỡng</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="170" y="98">vi khuẩn lam,</text><text x="170" y="114">vi tảo</text>
<text x="324" y="98">vi khuẩn tía, lục không</text><text x="324" y="114">chứa lưu huỳnh</text>
<text x="170" y="184">vi khuẩn nitrate hoá,</text><text x="170" y="200">vi khuẩn oxi hoá lưu huỳnh</text>
<text x="324" y="184">nấm, động vật nguyên sinh,</text><text x="324" y="200">phần lớn vi khuẩn</text></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="46" y="84">Năng lượng:</text><text x="46" y="100">ánh sáng</text><text x="46" y="170">Năng lượng:</text><text x="46" y="186">hoá học</text></g>
</svg>`;

export default {
  title: "Khái quát về vi sinh vật và phương pháp nghiên cứu",
  goals: [
    r`Nêu được khái niệm, đặc điểm chung và các nhóm vi sinh vật.`,
    r`Phân biệt được bốn kiểu dinh dưỡng của vi sinh vật dựa vào nguồn năng lượng và nguồn carbon, xác định được kiểu dinh dưỡng từ kết quả thí nghiệm.`,
    r`Trình bày được các phương pháp nghiên cứu vi sinh vật (quan sát, nuôi cấy, phân lập, định danh) và tính được mật độ vi khuẩn bằng cách đếm khuẩn lạc.`,
  ],
  blocks: [
    { type: "heading", text: "Vi sinh vật là gì?" },
    {
      type: "text",
      text: r`Trên một đầu ngón tay có thể có hàng nghìn vi khuẩn, một thìa đất màu mỡ có hàng tỉ tế bào vi sinh vật. Chúng quá nhỏ để nhìn bằng mắt thường, nhưng có mặt ở khắp nơi: trong đất, nước, không khí, cả suối nước nóng và băng tuyết.`,
    },
    {
      type: "key",
      title: "Vi sinh vật",
      text: r`Vi sinh vật là những sinh vật có kích thước rất nhỏ, thường chỉ quan sát được bằng kính hiển vi. Phần lớn là cơ thể đơn bào nhân sơ hoặc nhân thực, một số là tập hợp đơn bào hoặc đa bào đơn giản (nấm sợi). Đặc điểm chung: hấp thụ và chuyển hoá chất rất nhanh, sinh trưởng và sinh sản rất nhanh, phân bố rộng, thích nghi tốt với môi trường.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Loại tế bào", "Ví dụ"],
        rows: [
          ["Vi khuẩn", "Nhân sơ", "Vi khuẩn lactic, E. coli, vi khuẩn lam"],
          ["Vi khuẩn cổ", "Nhân sơ", "Vi khuẩn cổ sinh methane, vi khuẩn cổ ưa mặn"],
          ["Vi tảo", "Nhân thực", "Tảo lục đơn bào (Chlorella), tảo silic"],
          ["Vi nấm", "Nhân thực", "Nấm men, nấm mốc"],
          ["Động vật nguyên sinh", "Nhân thực", "Trùng giày, trùng roi, trùng biến hình"],
        ],
      },
    },
    {
      type: "text",
      text: r`Virus không có cấu tạo tế bào nên không được xếp vào các nhóm trên; chúng được học riêng ở chương Virus.`,
    },
    { type: "heading", text: "Các kiểu dinh dưỡng" },
    {
      type: "text",
      text: r`Để sống, vi sinh vật cần một nguồn năng lượng và một nguồn carbon để tạo chất hữu cơ cho cơ thể. Năng lượng lấy từ ánh sáng (quang) hoặc từ phản ứng hoá học (hoá). Carbon lấy từ $\mathrm{CO_2}$ (tự dưỡng) hoặc từ chất hữu cơ có sẵn (dị dưỡng). Ghép hai tiêu chí được bốn kiểu dinh dưỡng.`,
    },
    {
      type: "figure",
      svg: kqNutrition,
      caption: r`Bốn kiểu dinh dưỡng của vi sinh vật. Hàng cho biết nguồn năng lượng, cột cho biết nguồn carbon.`,
    },
    {
      type: "key",
      title: "Cách gọi tên kiểu dinh dưỡng",
      text: r`Tiếng đầu theo nguồn năng lượng: "quang" (ánh sáng) hoặc "hoá" (chất hoá học). Tiếng sau theo nguồn carbon: "tự dưỡng" ($\mathrm{CO_2}$) hoặc "dị dưỡng" (chất hữu cơ). Ví dụ vi khuẩn nitrate hoá lấy năng lượng từ oxi hoá chất vô cơ chứa nitrogen và dùng $\mathrm{CO_2}$, nên là hoá tự dưỡng.`,
    },
    { type: "heading", text: "Phương pháp nghiên cứu vi sinh vật" },
    {
      type: "list",
      items: [
        r`Quan sát: làm tiêu bản, nhuộm màu rồi soi dưới kính hiển vi để xem hình dạng, kích thước, cách sắp xếp tế bào. Ví dụ nhuộm Gram: vi khuẩn Gram dương bắt màu tím, Gram âm bắt màu đỏ.`,
        r`Nuôi cấy: cho vi sinh vật vào môi trường dinh dưỡng phù hợp. Theo thành phần có môi trường tự nhiên (chất chưa rõ thành phần như nước thịt, dịch khoai tây), tổng hợp (đã biết rõ thành phần) và bán tổng hợp. Theo trạng thái có môi trường lỏng và môi trường đặc (thêm thạch agar).`,
        r`Phân lập: tách riêng từng loài từ một hỗn hợp. Thường pha loãng mẫu rồi cấy trên môi trường đặc; mỗi tế bào riêng lẻ phát triển thành một khuẩn lạc. Lấy một khuẩn lạc cấy tiếp được chủng thuần.`,
        r`Định danh: xác định tên loài dựa vào hình thái, đặc điểm sinh hoá (dùng được chất nào, tạo ra chất gì) và phương pháp sinh học phân tử (giải trình tự gene).`,
      ],
    },
    {
      type: "text",
      text: r`Mọi thao tác đều phải vô trùng: dụng cụ và môi trường được khử trùng trước (hấp ở nhiệt độ và áp suất cao, hơ que cấy trên ngọn lửa đèn cồn), để chỉ có vi sinh vật cần nghiên cứu phát triển.`,
    },
    {
      type: "key",
      title: "Đếm vi khuẩn bằng khuẩn lạc",
      text: r`Pha loãng mẫu nhiều lần, trải một thể tích $V$ (mL) lên đĩa thạch và đếm số khuẩn lạc $C$. Mật độ vi khuẩn trong mẫu ban đầu $= \dfrac{C}{V} \cdot$ (hệ số pha loãng). Ví dụ mẫu pha loãng $10^{-5}$ thì hệ số pha loãng là $10^5$.`,
    },
    {
      type: "example",
      q: r`Một mẫu sữa chua được pha loãng đến $10^{-5}$. Trải $0{,}1$ mL dịch pha loãng lên đĩa thạch, sau 2 ngày đếm được 48 khuẩn lạc. Tính mật độ vi khuẩn trong mẫu ban đầu.`,
      steps: [
        r`Mỗi khuẩn lạc phát triển từ một tế bào, nên $0{,}1$ mL dịch pha loãng chứa khoảng 48 tế bào.`,
        r`1 mL dịch pha loãng chứa $48 : 0{,}1 = 480$ tế bào.`,
        r`Mẫu ban đầu đặc gấp $10^5$ lần: $480 \cdot 10^5 = 4{,}8 \cdot 10^7$ tế bào/mL.`,
      ],
    },
    {
      type: "example",
      q: r`Vi sinh vật Y được nuôi trong bình kín, trong tối, môi trường chỉ có muối khoáng, $\mathrm{CO_2}$ và $\mathrm{NH_4^+}$ (không có chất hữu cơ). Y sinh trưởng tốt và môi trường xuất hiện $\mathrm{NO_2^-}$. Xác định kiểu dinh dưỡng của Y.`,
      steps: [
        r`Trong tối nên Y không dùng năng lượng ánh sáng: năng lượng từ phản ứng hoá học ("hoá").`,
        r`Môi trường xuất hiện $\mathrm{NO_2^-}$: Y oxi hoá $\mathrm{NH_4^+}$ để lấy năng lượng.`,
        r`Không có chất hữu cơ, nguồn carbon duy nhất là $\mathrm{CO_2}$ ("tự dưỡng").`,
        r`Vậy Y là vi sinh vật hoá tự dưỡng (một loại vi khuẩn nitrate hoá).`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Vi sinh vật không phải một đơn vị phân loại: nó gồm cả nhân sơ và nhân thực, thuộc nhiều giới khác nhau.`,
        r`"Hoá tự dưỡng" vẫn dùng $\mathrm{CO_2}$ làm nguồn carbon; chữ "hoá" chỉ nói về nguồn năng lượng.`,
        r`Vi khuẩn lam là vi khuẩn (nhân sơ), không phải tảo, dù quang hợp giống tảo.`,
        r`Một khuẩn lạc là cả một quần thể hàng triệu tế bào, nhưng xuất phát từ một tế bào ban đầu.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vi khuẩn lam quang hợp, dùng năng lượng ánh sáng và tổng hợp chất hữu cơ từ $\mathrm{CO_2}$. Kiểu dinh dưỡng của vi khuẩn lam là`,
      options: [r`quang tự dưỡng.`, r`quang dị dưỡng.`, r`hoá tự dưỡng.`, r`hoá dị dưỡng.`],
      answer: 0,
      explain: r`Năng lượng từ ánh sáng nên là "quang"; nguồn carbon là $\mathrm{CO_2}$ nên là "tự dưỡng". Vậy vi khuẩn lam là quang tự dưỡng.`,
    },
    {
      kind: "choice",
      q: r`Nhóm vi sinh vật nào sau đây có cấu tạo tế bào nhân sơ?`,
      options: [r`Nấm men.`, r`Trùng giày.`, r`Vi khuẩn cổ.`, r`Tảo lục đơn bào.`],
      answer: 2,
      explain: r`Vi khuẩn và vi khuẩn cổ là nhân sơ. Nấm men (vi nấm), trùng giày (động vật nguyên sinh) và tảo lục đơn bào (vi tảo) đều là nhân thực.`,
    },
    {
      kind: "choice",
      q: r`Để phân lập một loài vi khuẩn từ mẫu đất, người ta pha loãng mẫu rồi cấy lên môi trường đặc chứ không cấy vào môi trường lỏng, vì trên môi trường đặc`,
      options: [
        r`vi khuẩn không cần chất dinh dưỡng.`,
        r`chỉ vi khuẩn có lợi mới mọc được.`,
        r`vi khuẩn không thể sinh sản.`,
        r`mỗi tế bào riêng lẻ mọc thành một khuẩn lạc tách biệt, dễ lấy riêng.`,
      ],
      answer: 3,
      explain: r`Trên thạch, tế bào không trôi đi nên mỗi tế bào phát triển thành một khuẩn lạc riêng. Lấy một khuẩn lạc cấy tiếp sẽ được chủng thuần. Trong môi trường lỏng, các loài trộn lẫn vào nhau.`,
    },
    {
      kind: "tf",
      q: r`Chủng vi khuẩn X được nuôi trong 4 bình có cùng muối khoáng và $\mathrm{CO_2}$, kết quả sau 3 ngày: Bình 1 (chiếu sáng, không có chất hữu cơ): không mọc. Bình 2 (để tối, không có chất hữu cơ): không mọc. Bình 3 (chiếu sáng, có thêm glucose): mọc tốt. Bình 4 (để tối, có thêm glucose): không mọc.`,
      statements: [
        {
          text: r`X sinh trưởng được trong tối nếu có glucose.`,
          answer: false,
          explain: r`Bình 4 để tối, có glucose nhưng X không mọc.`,
        },
        {
          text: r`X cần ánh sáng làm nguồn năng lượng.`,
          answer: true,
          explain: r`So sánh bình 3 và bình 4: chỉ khác ánh sáng, và X chỉ mọc khi được chiếu sáng.`,
        },
        {
          text: r`X là vi khuẩn quang dị dưỡng.`,
          answer: true,
          explain: r`Bình 1 có ánh sáng và $\mathrm{CO_2}$ nhưng X không mọc, nên X không tự dưỡng; X cần chất hữu cơ (glucose) làm nguồn carbon. Năng lượng ánh sáng cùng nguồn carbon hữu cơ: quang dị dưỡng.`,
        },
        {
          text: r`X có thể là vi khuẩn lam.`,
          answer: false,
          explain: r`Vi khuẩn lam là quang tự dưỡng, sẽ mọc được ở bình 1. X không mọc ở bình 1 nên không phải vi khuẩn lam.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Pha loãng một mẫu nước đến $10^{-4}$, trải $0{,}1$ mL dịch pha loãng lên mỗi đĩa thạch. Ba đĩa lặp lại đếm được 62, 55 và 59 khuẩn lạc. Mật độ vi khuẩn trong mẫu nước là $a \cdot 10^6$ tế bào/mL. Tìm $a$ (làm tròn đến một chữ số thập phân).`,
      answer: "5,9",
      steps: [
        r`Số khuẩn lạc trung bình $= (62 + 55 + 59) : 3 = 176 : 3 \approx 58{,}67$.`,
        r`Mật độ $= \dfrac{58{,}67}{0{,}1} \cdot 10^4 \approx 5{,}867 \cdot 10^6$ tế bào/mL.`,
        r`Làm tròn: $a \approx 5{,}9$.`,
      ],
    },
  ],
};
