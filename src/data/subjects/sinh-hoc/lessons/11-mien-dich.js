// Sinh học 11, chương 2 (Trao đổi chất và chuyển hoá năng lượng ở động vật): Miễn dịch ở người và động vật.
const r = String.raw;

const response = `<svg viewBox="0 0 380 236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<defs><marker id="md-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1"><path d="M40 14 V190 H366"/></g>
<g stroke="none" font-weight="bold"><text x="46" y="14">Nồng độ kháng thể</text></g>
<g stroke-width="1"><line x1="40" y1="190" x2="40" y2="194"/><line x1="80" y1="190" x2="80" y2="194"/><line x1="120" y1="190" x2="120" y2="194"/><line x1="160" y1="190" x2="160" y2="194"/><line x1="200" y1="190" x2="200" y2="194"/><line x1="240" y1="190" x2="240" y2="194"/><line x1="280" y1="190" x2="280" y2="194"/><line x1="320" y1="190" x2="320" y2="194"/><line x1="360" y1="190" x2="360" y2="194"/></g>
<g stroke="none" text-anchor="middle" font-size="10"><text x="40" y="206">0</text><text x="80" y="206">7</text><text x="120" y="206">14</text><text x="160" y="206">21</text><text x="200" y="206">28</text><text x="240" y="206">35</text><text x="280" y="206">42</text><text x="320" y="206">49</text><text x="360" y="206">56</text>
<text x="200" y="226" font-size="11">Thời gian (ngày)</text></g>
<path fill="none" stroke-width="2" d="M40 188 L72 186 C 92 170, 102 152, 120 152 C 140 152, 165 176, 200 180 C 212 180, 220 110, 240 50 C 256 30, 300 36, 362 62"/>
<g stroke-width="1.2" marker-end="url(#md-a)"><line x1="200" y1="124" x2="200" y2="172"/></g>
<g stroke="none" font-size="10"><text x="48" y="164">Tiếp xúc</text><text x="48" y="176">lần 1</text>
<text x="196" y="118" text-anchor="end">Tiếp xúc lần 2</text></g>
<g stroke="none" font-size="10" text-anchor="middle"><text x="118" y="140">Đáp ứng nguyên phát</text><text x="300" y="96">Đáp ứng thứ phát:</text><text x="300" y="109">nhanh, mạnh, kéo dài</text></g>
</svg>`;

export default {
  title: "Miễn dịch ở người và động vật",
  goals: [
    r`Nêu được khái niệm miễn dịch, kháng nguyên, kháng thể và các tác nhân gây bệnh.`,
    r`Phân biệt được miễn dịch không đặc hiệu với miễn dịch đặc hiệu; miễn dịch thể dịch với miễn dịch tế bào; đáp ứng nguyên phát với đáp ứng thứ phát.`,
    r`Giải thích được cơ sở của tiêm vaccine, vì sao HIV làm suy giảm miễn dịch, và đọc được đồ thị nồng độ kháng thể.`,
  ],
  blocks: [
    { type: "heading", text: "Bệnh và miễn dịch" },
    {
      type: "text",
      text: r`Tác nhân gây bệnh gồm các mầm bệnh (virus, vi khuẩn, nấm, động vật nguyên sinh, giun sán...) và các tác nhân không phải sinh vật (chất độc, tia phóng xạ, chế độ ăn thiếu chất...). Miễn dịch là khả năng của cơ thể chống lại các tác nhân gây bệnh, giúp cơ thể không mắc bệnh hoặc mau khỏi bệnh.`,
    },
    {
      type: "key",
      title: "Kháng nguyên và kháng thể",
      text: r`Kháng nguyên (antigen) là chất lạ, thường là protein hoặc polysaccharide trên bề mặt mầm bệnh, có khả năng kích thích cơ thể tạo đáp ứng miễn dịch. Kháng thể (antibody) là protein do tế bào lympho B (dạng tương bào) tiết ra, liên kết đặc hiệu với kháng nguyên giống như chìa khoá với ổ khoá.`,
    },
    { type: "heading", text: "Miễn dịch không đặc hiệu" },
    {
      type: "text",
      text: r`Miễn dịch không đặc hiệu (miễn dịch bẩm sinh) có sẵn từ khi sinh ra, chống lại mọi mầm bệnh như nhau và phản ứng ngay. Mọi động vật đều có miễn dịch không đặc hiệu; động vật không xương sống chỉ có loại miễn dịch này.`,
    },
    {
      type: "list",
      items: [
        r`Hàng rào bảo vệ bên ngoài: da, niêm mạc, lông mũi, chất nhầy, lông rung đường hô hấp; nước mắt và nước bọt có lysozyme phá vỡ thành vi khuẩn; dịch dạ dày có acid mạnh diệt khuẩn.`,
        r`Thực bào: bạch cầu trung tính và đại thực bào nuốt và tiêu hoá mầm bệnh đã lọt vào trong.`,
        r`Phản ứng viêm: vùng bị thương sưng, nóng, đỏ, đau; mạch máu dãn, bạch cầu kéo đến nhiều để tiêu diệt mầm bệnh.`,
        r`Protein kháng khuẩn và kháng virus (như interferon), tế bào giết tự nhiên (NK) tiêu diệt tế bào bị nhiễm virus; sốt nhẹ làm chậm sự sinh sản của nhiều mầm bệnh.`,
      ],
    },
    { type: "heading", text: "Miễn dịch đặc hiệu" },
    {
      type: "text",
      text: r`Miễn dịch đặc hiệu (miễn dịch thích ứng) chỉ có ở động vật có xương sống. Nó được hình thành sau khi cơ thể tiếp xúc với kháng nguyên, chỉ chống lại đúng kháng nguyên đó, và có trí nhớ miễn dịch. Hai loại tế bào chính là tế bào lympho B (trưởng thành ở tuỷ xương) và tế bào lympho T (trưởng thành ở tuyến ức).`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Miễn dịch thể dịch", "Miễn dịch tế bào"],
        rows: [
          ["Tế bào chính", "Tế bào lympho B", "Tế bào T độc (T gây độc)"],
          ["Cách hoạt động", "B được hoạt hoá, phân chia thành tương bào tiết kháng thể vào máu và dịch mô", "T độc nhận ra và tiêu diệt tế bào bị nhiễm virus, tế bào ung thư"],
          ["Hiệu quả với", "Mầm bệnh và độc tố ở trong máu, dịch mô", "Mầm bệnh đã chui vào bên trong tế bào"],
        ],
      },
    },
    {
      type: "key",
      title: "Tế bào T hỗ trợ là trung tâm",
      text: r`Đại thực bào bắt mầm bệnh và trình diện kháng nguyên cho tế bào T hỗ trợ. T hỗ trợ được hoạt hoá, tiết các chất truyền tin (cytokine) kích thích cả tế bào B và tế bào T độc. Vì vậy mất tế bào T hỗ trợ thì cả miễn dịch thể dịch lẫn miễn dịch tế bào đều suy yếu.`,
    },
    { type: "heading", text: "Trí nhớ miễn dịch và vaccine" },
    {
      type: "figure",
      svg: response,
      caption: r`Nồng độ kháng thể trong máu sau hai lần tiếp xúc với cùng một kháng nguyên (đồ thị minh hoạ). Lần đầu cơ thể cần khoảng một tuần mới tạo kháng thể, lượng ít. Lần sau tế bào nhớ phản ứng ngay, kháng thể tăng nhanh, nhiều hơn hẳn và giữ lâu hơn.`,
    },
    {
      type: "text",
      text: r`Sau lần tiếp xúc đầu, ngoài tương bào, cơ thể còn giữ lại tế bào B nhớ và T nhớ sống rất lâu. Vaccine chứa mầm bệnh đã chết hoặc làm yếu, hoặc một phần của mầm bệnh (protein, mRNA mã hoá protein kháng nguyên). Vaccine không gây bệnh nhưng tạo ra tế bào nhớ; khi mầm bệnh thật xâm nhập, cơ thể đáp ứng thứ phát ngay.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Miễn dịch chủ động", "Miễn dịch thụ động"],
        rows: [
          ["Cách có được", "Cơ thể tự tạo kháng thể và tế bào nhớ", "Nhận kháng thể có sẵn từ bên ngoài"],
          ["Tự nhiên", "Sau khi khỏi bệnh", "Kháng thể từ mẹ qua nhau thai, qua sữa mẹ"],
          ["Nhân tạo", "Tiêm vaccine", "Tiêm huyết thanh (chứa kháng thể)"],
          ["Tác dụng", "Chậm hình thành, kéo dài", "Có tác dụng ngay, ngắn hạn, không có tế bào nhớ"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một người được tiêm mũi vaccine thứ nhất vào ngày 0 và mũi nhắc lại (cùng loại) vào ngày 28. Nồng độ kháng thể (đơn vị tương đối) đo được như sau: ngày 0: 0; ngày 7: 5; ngày 14: 40; ngày 28: 12; ngày 35: 960; ngày 56: 600. Hãy nhận xét và tính xem đỉnh kháng thể sau mũi 2 gấp bao nhiêu lần đỉnh sau mũi 1.`,
      steps: [
        r`Sau mũi 1, 7 ngày đầu kháng thể tăng rất ít, đạt đỉnh 40 vào ngày 14 rồi giảm còn 12: đáp ứng nguyên phát, chậm và yếu.`,
        r`Sau mũi 2, chỉ 7 ngày đã đạt 960: tế bào nhớ tạo đáp ứng thứ phát nhanh và mạnh.`,
        r`Đến ngày 56, kháng thể vẫn còn 600, giảm chậm hơn nhiều so với sau mũi 1.`,
        r`Tỉ số hai đỉnh: $960 : 40 = 24$.`,
        r`Vậy đỉnh sau mũi 2 gấp 24 lần đỉnh sau mũi 1. Đây là lí do nhiều vaccine cần tiêm nhắc lại.`,
      ],
    },
    { type: "heading", text: "Khi hệ miễn dịch hoạt động sai" },
    {
      type: "list",
      items: [
        r`Dị ứng: hệ miễn dịch phản ứng quá mức với chất vô hại như phấn hoa, bụi nhà, hải sản. Sốc phản vệ là dạng dị ứng nặng, có thể gây tử vong.`,
        r`Bệnh tự miễn: hệ miễn dịch tấn công chính tế bào của cơ thể, ví dụ lupus ban đỏ, viêm khớp dạng thấp.`,
        r`Suy giảm miễn dịch: bẩm sinh hoặc mắc phải. HIV xâm nhập và phá huỷ tế bào T hỗ trợ; khi số tế bào này giảm mạnh, người bệnh chuyển sang giai đoạn AIDS và dễ chết vì các bệnh cơ hội.`,
      ],
    },
    {
      type: "text",
      text: r`Để tăng cường miễn dịch: tiêm vaccine đủ và đúng lịch, ăn uống đủ chất, ngủ đủ giấc, tập thể dục; giữ vệ sinh, rửa tay; không dùng chung kim tiêm, quan hệ tình dục an toàn để phòng HIV.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Kháng thể do tương bào (tế bào B đã biệt hoá) tiết ra, không phải do tế bào T.`,
        r`Thực bào và phản ứng viêm thuộc miễn dịch không đặc hiệu, dù xảy ra bên trong cơ thể.`,
        r`Tiêm vaccine là miễn dịch chủ động; tiêm huyết thanh là miễn dịch thụ động. Huyết thanh dùng khi cần tác dụng ngay (ví dụ bị rắn độc cắn).`,
        r`HIV không trực tiếp giết người bệnh; người bệnh chết vì các bệnh cơ hội do hệ miễn dịch đã suy yếu.`,
        r`Đáp ứng thứ phát chỉ xảy ra khi gặp lại đúng kháng nguyên đó; gặp kháng nguyên mới thì vẫn là đáp ứng nguyên phát.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tế bào nào sau đây trực tiếp tiết ra kháng thể?`,
      options: [r`Đại thực bào.`, r`Tế bào T độc.`, r`Tương bào.`, r`Bạch cầu trung tính.`],
      answer: 2,
      explain: r`Tế bào lympho B khi được hoạt hoá sẽ phân chia và biệt hoá thành tương bào; tương bào tiết kháng thể. Đại thực bào và bạch cầu trung tính thực bào, T độc tiêu diệt tế bào bị nhiễm.`,
    },
    {
      kind: "choice",
      q: r`Cơ chế nào sau đây thuộc miễn dịch không đặc hiệu?`,
      options: [
        r`Tương bào tiết kháng thể chống virus cúm.`,
        r`Lysozyme trong nước mắt phá vỡ thành tế bào vi khuẩn.`,
        r`Tế bào T độc tiêu diệt tế bào gan bị nhiễm virus viêm gan B.`,
        r`Tế bào B nhớ phản ứng nhanh khi gặp lại vi khuẩn bạch hầu.`,
      ],
      answer: 1,
      explain: r`Lysozyme có sẵn trong nước mắt, tác động lên mọi vi khuẩn như nhau: miễn dịch không đặc hiệu. Ba phương án còn lại đều nhắm vào một kháng nguyên cụ thể nên là miễn dịch đặc hiệu.`,
    },
    {
      kind: "choice",
      q: r`HIV làm suy giảm cả miễn dịch thể dịch và miễn dịch tế bào vì virus này phá huỷ chủ yếu loại tế bào nào?`,
      options: [r`Tế bào T hỗ trợ.`, r`Hồng cầu.`, r`Tế bào B nhớ.`, r`Tiểu cầu.`],
      answer: 0,
      explain: r`HIV xâm nhập và phá huỷ tế bào T hỗ trợ. Tế bào này tiết cytokine hoạt hoá cả tế bào B (miễn dịch thể dịch) lẫn tế bào T độc (miễn dịch tế bào), nên mất nó thì cả hai đều suy yếu.`,
    },
    {
      kind: "tf",
      q: r`Người ta làm thí nghiệm trên ba nhóm chuột cùng giống, chưa từng tiếp xúc với vi khuẩn X. Nhóm 1 tiêm nước muối sinh lí; nhóm 2 tiêm vi khuẩn X đã bị giết chết; nhóm 3 tiêm huyết thanh lấy từ chuột đã khỏi bệnh do X. Sau 3 tuần, cả ba nhóm được tiêm vi khuẩn X sống: nhóm 1 phần lớn chết, nhóm 2 gần như sống hết. Nhóm 3 chỉ sống sót nhiều khi được tiêm X sống ngay trong vài ngày sau khi tiêm huyết thanh, còn nếu đợi 3 tuần thì phần lớn chết.`,
      statements: [
        {
          text: r`Nhóm 1 là nhóm đối chứng.`,
          answer: true,
          explain: r`Nhóm 1 không nhận gì liên quan đến vi khuẩn X, dùng để so sánh với hai nhóm còn lại.`,
        },
        {
          text: r`Nhóm 2 sống sót nhờ có tế bào nhớ, đây là miễn dịch chủ động nhân tạo.`,
          answer: true,
          explain: r`Vi khuẩn đã chết đóng vai trò vaccine: chuột tự tạo kháng thể và tế bào nhớ, nên khi gặp X sống thì đáp ứng thứ phát nhanh.`,
        },
        {
          text: r`Huyết thanh ở nhóm 3 tạo ra tế bào nhớ nên bảo vệ chuột lâu dài.`,
          answer: false,
          explain: r`Huyết thanh chỉ chứa kháng thể có sẵn (miễn dịch thụ động). Kháng thể bị phân huỷ dần sau vài tuần và không có tế bào nhớ, nên đợi 3 tuần thì chuột không còn được bảo vệ.`,
        },
        {
          text: r`Nếu cần cứu ngay một con chuột vừa nhiễm vi khuẩn X, nên tiêm vi khuẩn X đã chết thay vì huyết thanh.`,
          answer: false,
          explain: r`Vaccine cần khoảng 1 - 2 tuần mới tạo đủ kháng thể (đáp ứng nguyên phát). Cần tác dụng ngay thì phải dùng huyết thanh chứa kháng thể có sẵn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một người nhiễm HIV có số tế bào T hỗ trợ là 1000 tế bào/$\mu$L máu khi mới phát hiện. Vài năm sau, con số này còn 200 tế bào/$\mu$L. Số tế bào T hỗ trợ đã giảm bao nhiêu phần trăm?`,
      answer: "80",
      steps: [
        r`Lượng giảm: $1000 - 200 = 800$ tế bào/$\mu$L.`,
        r`Phần trăm giảm: $\dfrac{800}{1000} \cdot 100\% = 80\%$.`,
        r`Đáp số: $80$.`,
      ],
    },
  ],
};
