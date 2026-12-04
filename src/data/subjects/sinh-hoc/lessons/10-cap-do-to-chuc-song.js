// Sinh học 10, chương 1 (Mở đầu): Các cấp độ tổ chức của thế giới sống.
const r = String.raw;

const cdtcThang = `<svg viewBox="0 0 360 372" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="cdtc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke-width="1.2">
<rect x="100" y="10" width="180" height="24" rx="5" fill="none"/>
<rect x="100" y="40" width="180" height="24" rx="5" fill="currentColor" fill-opacity="0.15"/>
<rect x="100" y="70" width="180" height="24" rx="5" fill="currentColor" fill-opacity="0.15"/>
<rect x="100" y="100" width="180" height="24" rx="5" fill="currentColor" fill-opacity="0.15"/>
<rect x="100" y="130" width="180" height="24" rx="5" fill="currentColor" fill-opacity="0.15"/>
<rect x="100" y="160" width="180" height="24" rx="5" fill="none"/>
<rect x="100" y="190" width="180" height="24" rx="5" fill="none"/>
<rect x="100" y="220" width="180" height="24" rx="5" fill="none"/>
<rect x="100" y="250" width="180" height="24" rx="5" fill="currentColor" fill-opacity="0.15"/>
<rect x="100" y="280" width="180" height="24" rx="5" fill="none"/>
<rect x="100" y="310" width="180" height="24" rx="5" fill="none"/>
<rect x="100" y="350" width="22" height="14" rx="3" fill="currentColor" fill-opacity="0.15"/>
</g>
<g fill="none" stroke-width="1.1">
<path d="M290 12 h8 v110 h-8"/><path d="M290 132 h8 v200 h-8"/>
</g>
<line x1="60" y1="330" x2="60" y2="16" stroke-width="1.4" marker-end="url(#cdtc-arr)"/>
<g stroke="none" text-anchor="middle">
<text x="190" y="27">Sinh quyển</text>
<text x="190" y="57" font-weight="bold">Hệ sinh thái</text>
<text x="190" y="87" font-weight="bold">Quần xã</text>
<text x="190" y="117" font-weight="bold">Quần thể</text>
<text x="190" y="147" font-weight="bold">Cơ thể</text>
<text x="190" y="177">Hệ cơ quan</text>
<text x="190" y="207">Cơ quan</text>
<text x="190" y="237">Mô</text>
<text x="190" y="267" font-weight="bold">Tế bào</text>
<text x="190" y="297">Bào quan</text>
<text x="190" y="327">Phân tử</text>
<text x="0" y="0" font-size="11" transform="translate(48 173) rotate(-90)">từ thấp đến cao</text>
<text x="0" y="0" font-size="11" transform="translate(318 67) rotate(90)">trên cơ thể</text>
<text x="0" y="0" font-size="11" transform="translate(318 232) rotate(90)">trong một cơ thể</text>
</g>
<text x="130" y="361" font-size="11" stroke="none">cấp độ tổ chức sống cơ bản</text>
</svg>`;

export default {
  title: "Các cấp độ tổ chức của thế giới sống",
  goals: [
    r`Sắp xếp được các cấp độ tổ chức của thế giới sống từ thấp đến cao và nêu được các cấp độ tổ chức sống cơ bản.`,
    r`Trình bày được các đặc điểm chung của thế giới sống: tổ chức theo nguyên tắc thứ bậc, là hệ thống mở và tự điều chỉnh, liên tục tiến hoá.`,
    r`Giải thích được đặc tính nổi trội và đọc được số liệu cho thấy khả năng tự điều chỉnh của cơ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Các cấp độ tổ chức" },
    {
      type: "text",
      text: r`Thế giới sống được tổ chức thành nhiều cấp, cấp nhỏ hợp thành cấp lớn hơn. Các phân tử (như protein, DNA) tạo nên bào quan; bào quan hợp thành tế bào; nhiều tế bào cùng chức năng thành mô; các mô thành cơ quan, hệ cơ quan rồi cơ thể. Cơ thể cùng loài sống chung tạo quần thể; nhiều quần thể khác loài tạo quần xã; quần xã cùng môi trường sống tạo hệ sinh thái; tất cả hệ sinh thái trên Trái Đất là sinh quyển.`,
    },
    {
      type: "figure",
      svg: cdtcThang,
      caption: r`Các cấp độ tổ chức từ phân tử đến sinh quyển. Cơ thể đơn bào (vi khuẩn, trùng giày) chỉ gồm một tế bào nên không có cấp mô, cơ quan.`,
    },
    {
      type: "key",
      title: "Cấp độ tổ chức sống cơ bản",
      text: r`Các cấp độ tổ chức sống cơ bản là: tế bào, cơ thể, quần thể, quần xã và hệ sinh thái. Tế bào là cấp thấp nhất có đủ các đặc trưng của sự sống (trao đổi chất, sinh trưởng, sinh sản, cảm ứng). Phân tử và bào quan tách khỏi tế bào thì không thực hiện được các chức năng sống, nên chưa phải là cấp độ sống.`,
    },
    { type: "heading", text: "Đặc điểm 1: tổ chức theo nguyên tắc thứ bậc" },
    {
      type: "text",
      text: r`Cấp tổ chức thấp làm nền tảng cho cấp cao hơn. Khi các bộ phận kết hợp và tương tác với nhau, cấp cao xuất hiện những đặc điểm mà từng bộ phận riêng lẻ không có.`,
    },
    {
      type: "key",
      title: "Đặc tính nổi trội",
      text: r`Là đặc tính chỉ có ở một cấp tổ chức, sinh ra từ sự tương tác giữa các bộ phận cấu thành, mà không có ở từng bộ phận riêng lẻ. Ví dụ: một neuron không có trí nhớ, nhưng bộ não gồm hàng chục tỉ neuron liên kết với nhau thì có trí nhớ, cảm xúc, tư duy.`,
    },
    { type: "heading", text: "Đặc điểm 2: hệ thống mở và tự điều chỉnh" },
    {
      type: "list",
      items: [
        r`Hệ thống mở: mọi cấp tổ chức sống luôn trao đổi vật chất và năng lượng với môi trường. Cơ thể lấy thức ăn, oxygen, thải $\mathrm{CO_2}$ và chất thải. Ngừng trao đổi chất thì sự sống chấm dứt.`,
        r`Tự điều chỉnh: các cấp tổ chức sống có cơ chế giữ cho trạng thái bên trong ổn định dù môi trường thay đổi. Ví dụ thân nhiệt người luôn ở khoảng 37 °C, nồng độ glucose trong máu được giữ trong một giới hạn hẹp.`,
      ],
    },
    {
      type: "example",
      q: r`Đo nồng độ glucose trong máu của một người khoẻ mạnh sau bữa sáng, thu được bảng dưới. Số liệu cho thấy điều gì về khả năng tự điều chỉnh của cơ thể?`,
      table: {
        head: ["Thời gian sau ăn (phút)", "0", "30", "60", "120", "180"],
        rows: [["Glucose máu (mmol/L)", "5,0", "7,6", "6,8", "5,2", "5,0"]],
      },
      steps: [
        r`Sau ăn, glucose máu tăng, cao nhất ở phút 30: $7{,}6$ mmol/L.`,
        r`Mức tăng so với lúc đầu: $\dfrac{7{,}6 - 5{,}0}{5{,}0} = 0{,}52$, tức tăng $52\%$.`,
        r`Sau đó glucose giảm dần, đến phút 120 đã gần mức ban đầu, phút 180 trở về $5{,}0$ mmol/L.`,
        r`Cơ thể không để glucose tăng mãi mà đưa về mức ổn định (nhờ hormone insulin giúp tế bào lấy glucose và gan dự trữ glucose).`,
        r`Kết luận: cơ thể là một hệ thống tự điều chỉnh, giữ nồng độ glucose máu ổn định.`,
      ],
    },
    { type: "heading", text: "Đặc điểm 3: thế giới sống liên tục tiến hoá" },
    {
      type: "text",
      text: r`Sinh vật sinh sản, truyền thông tin di truyền (DNA) cho đời sau. Trong quá trình đó phát sinh các biến dị; chọn lọc tự nhiên giữ lại những biến dị có lợi. Nhờ vậy sinh giới ngày càng đa dạng và thích nghi. Mọi sinh vật đều có chung nguồn gốc, nên chúng có nhiều điểm giống nhau (cùng cấu tạo từ tế bào, cùng dùng DNA và mã di truyền).`,
    },
    {
      type: "example",
      q: r`Cho các đối tượng trong một hồ: (1) một con cá chép; (2) tất cả cá chép trong hồ; (3) hồ cùng mọi sinh vật và môi trường nước, đất đáy; (4) lá gan của một con cá; (5) một ti thể; (6) tất cả các loài sinh vật trong hồ. Sắp xếp theo thứ tự từ thấp đến cao và cho biết đối tượng nào là cấp độ tổ chức sống cơ bản.`,
      steps: [
        r`Xác định cấp: (5) bào quan; (4) cơ quan; (1) cơ thể; (2) quần thể; (6) quần xã; (3) hệ sinh thái.`,
        r`Thứ tự từ thấp đến cao: (5) → (4) → (1) → (2) → (6) → (3).`,
        r`Cấp độ cơ bản là tế bào, cơ thể, quần thể, quần xã, hệ sinh thái.`,
        r`Vậy các đối tượng là cấp độ cơ bản: (1), (2), (6), (3). Ti thể và lá gan không phải.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Phân tử DNA và bào quan có trong mọi tế bào, nhưng không phải là cấp độ tổ chức sống: tách riêng ra thì chúng không sống được.`,
        r`Quần thể gồm các cá thể cùng loài; quần xã gồm nhiều loài. "Tất cả cá trong hồ" (nhiều loài cá) không phải là một quần thể.`,
        r`Hệ sinh thái gồm quần xã và cả môi trường vô sinh (nước, đất, ánh sáng), không chỉ có sinh vật.`,
        r`Đặc tính nổi trội không phải là tổng các đặc tính của bộ phận, mà là đặc tính mới sinh ra từ sự tương tác giữa chúng.`,
        r`"Hệ thống mở" nghĩa là trao đổi chất với môi trường, không có nghĩa là hệ thống dễ bị phá vỡ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cấp độ tổ chức sống cơ bản nhỏ nhất là`,
      options: [r`phân tử.`, r`bào quan.`, r`mô.`, r`tế bào.`],
      answer: 3,
      explain: r`Tế bào là cấp thấp nhất có đủ các đặc trưng sống. Phân tử và bào quan chưa phải cấp độ sống; mô không thuộc nhóm cấp độ cơ bản.`,
    },
    {
      kind: "choice",
      q: r`Ví dụ nào thể hiện đặc tính nổi trội?`,
      options: [
        r`Mỗi tế bào thần kinh đều có màng sinh chất.`,
        r`Đàn kiến cùng nhau xây được tổ phức tạp, điều mà không con kiến nào làm được một mình.`,
        r`Mọi tế bào trong cơ thể đều chứa DNA.`,
        r`Tế bào lá cây có lục lạp.`,
      ],
      answer: 1,
      explain: r`Đặc tính nổi trội chỉ xuất hiện khi các bộ phận (ở đây là các con kiến) tương tác với nhau, và không có ở từng bộ phận riêng lẻ. Các phương án còn lại là đặc điểm có sẵn ở từng tế bào.`,
    },
    {
      kind: "tf",
      q: r`Một người đi bộ ngoài trời nắng. Người ta đo nhiệt độ môi trường, thân nhiệt và lượng mồ hôi tiết ra tại bốn thời điểm.`,
      table: {
        head: ["Thời điểm", "8 giờ", "10 giờ", "12 giờ", "14 giờ"],
        rows: [
          ["Nhiệt độ môi trường (°C)", "26", "31", "36", "38"],
          ["Thân nhiệt (°C)", "36,8", "37,0", "37,2", "37,1"],
          ["Lượng mồ hôi (mL/giờ)", "60", "250", "520", "640"],
        ],
      },
      statements: [
        {
          text: r`Nhiệt độ môi trường tăng 12 °C nhưng thân nhiệt chỉ dao động trong khoảng dưới 0,5 °C.`,
          answer: true,
          explain: r`Đúng. Môi trường tăng $38 - 26 = 12$ °C; thân nhiệt chỉ từ $36{,}8$ đến $37{,}2$ °C, chênh $0{,}4$ °C.`,
        },
        {
          text: r`Tăng tiết mồ hôi là một cơ chế giúp cơ thể tự điều chỉnh thân nhiệt.`,
          answer: true,
          explain: r`Đúng. Mồ hôi bay hơi lấy nhiệt của cơ thể. Môi trường càng nóng, mồ hôi tiết càng nhiều (từ 60 lên 640 mL/giờ), giữ thân nhiệt ổn định.`,
        },
        {
          text: r`Số liệu cho thấy cơ thể người là một hệ thống kín, không trao đổi với môi trường.`,
          answer: false,
          explain: r`Sai. Cơ thể thải nước và nhiệt ra môi trường qua mồ hôi: đó là trao đổi chất và năng lượng của một hệ thống mở.`,
        },
        {
          text: r`Thân nhiệt tăng đúng bằng mức tăng của nhiệt độ môi trường.`,
          answer: false,
          explain: r`Sai. Môi trường tăng 12 °C, thân nhiệt chỉ tăng nhiều nhất $0{,}4$ °C. Thân nhiệt được giữ ổn định chứ không theo môi trường.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho các đối tượng: (1) phân tử DNA; (2) ti thể; (3) một tế bào biểu bì lá; (4) một con ếch đồng; (5) tất cả ếch đồng trong một ruộng lúa; (6) một chiếc lá; (7) rừng quốc gia Cúc Phương; (8) quả tim của một con chó. Có bao nhiêu đối tượng là cấp độ tổ chức sống cơ bản?`,
      answer: "4",
      steps: [
        r`Cấp độ cơ bản: tế bào, cơ thể, quần thể, quần xã, hệ sinh thái.`,
        r`(1) phân tử và (2) bào quan: không phải cấp độ sống. (6) lá và (8) tim: cơ quan, không thuộc cấp cơ bản.`,
        r`(3) tế bào; (4) cơ thể; (5) quần thể (cùng loài, cùng nơi); (7) hệ sinh thái rừng.`,
        r`Vậy có 4 đối tượng: (3), (4), (5), (7). Đáp số: $4$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Sinh giới ngày nay rất đa dạng nhưng các loài lại có nhiều điểm chung (cùng cấu tạo từ tế bào, cùng dùng DNA). Điều này được giải thích chủ yếu bằng đặc điểm nào của thế giới sống?`,
      options: [
        r`Thế giới sống là hệ thống tự điều chỉnh.`,
        r`Các cấp tổ chức sống đều trao đổi chất với môi trường.`,
        r`Thế giới sống liên tục tiến hoá từ một nguồn gốc chung.`,
        r`Cấp tổ chức cao có đặc tính nổi trội.`,
      ],
      answer: 2,
      explain: r`Các loài có chung nguồn gốc nên giữ nhiều đặc điểm chung; qua tiến hoá, biến dị và chọn lọc tự nhiên tạo ra sự đa dạng và thích nghi.`,
    },
    {
      kind: "choice",
      q: r`"Mọi cấp tổ chức sống là hệ thống mở" có nghĩa là`,
      options: [
        r`chúng luôn trao đổi vật chất và năng lượng với môi trường.`,
        r`chúng không có ranh giới với môi trường xung quanh.`,
        r`chúng dễ bị môi trường phá huỷ.`,
        r`chúng có thể sống mà không cần năng lượng.`,
      ],
      answer: 0,
      explain: r`Hệ thống mở nghĩa là luôn nhận vật chất, năng lượng từ môi trường và thải ra môi trường. Tế bào vẫn có ranh giới là màng sinh chất.`,
    },
  ],
};
