// Công nghệ 11 (Công nghiệp), chương 7: Hệ thống phanh và trang bị điện của ô tô.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const BRAKE = r`<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M20 20L44 80M38 80H52"/>
<rect x="56" y="64" width="60" height="32"/><path d="M48 80H76M76 66V94"/>
<path d="M116 80H200V40H240M200 80V120H240"/>
<rect x="240" y="28" width="40" height="24"/><rect x="240" y="108" width="40" height="24"/>
<path d="M280 40H300M280 120H300"/>
<rect x="300" y="26" width="8" height="28"/><rect x="300" y="106" width="8" height="28"/>
</g>
<g fill="currentColor">
<text x="2" y="14">bàn đạp</text>
<text x="56" y="114">xi lanh chính</text>
<text x="122" y="74">dầu phanh</text>
<text x="226" y="20">xi lanh bánh xe</text>
<text x="226" y="148">xi lanh bánh xe</text>
<text x="300" y="84">má</text><text x="300" y="98">phanh</text>
</g>
</svg>`;

export default {
  title: "Hệ thống phanh và trang bị điện của ô tô",
  goals: [
    r`Nêu được nhiệm vụ của hệ thống phanh; phân biệt phanh tang trống và phanh đĩa; mô tả được dẫn động phanh thuỷ lực.`,
    r`Tính được lực phanh nhờ dẫn động thuỷ lực và năng lượng phanh phải biến thành nhiệt.`,
    r`Kể được các nhóm thiết bị trong trang bị điện ô tô và nhiệm vụ của chúng.`,
  ],
  blocks: [
    { type: "heading", text: "1. Hệ thống phanh" },
    {
      type: "key",
      title: "Nhiệm vụ",
      text: r`Hệ thống phanh dùng để giảm tốc độ xe, dừng xe khi cần, và giữ xe đứng yên khi đỗ, kể cả trên dốc. Khi phanh, động năng của xe biến thành nhiệt ở cơ cấu phanh nhờ ma sát.`,
    },
    {
      type: "table",
      table: {
        head: ["Phần", "Các loại", "Đặc điểm"],
        rows: [
          ["Cơ cấu phanh (ở bánh xe)", "Phanh tang trống", "Guốc phanh có má phanh bung ra ép vào mặt trong của trống phanh quay cùng bánh xe"],
          ["Cơ cấu phanh (ở bánh xe)", "Phanh đĩa", "Má phanh kẹp hai mặt đĩa phanh quay cùng bánh xe; toả nhiệt tốt, phanh ổn định; hay dùng ở bánh trước"],
          ["Dẫn động phanh", "Cơ khí (dây cáp, đòn)", "Thường dùng cho phanh tay (phanh đỗ xe)"],
          ["Dẫn động phanh", "Thuỷ lực (dầu phanh)", "Dùng ở xe con, xe tải nhỏ"],
          ["Dẫn động phanh", "Khí nén", "Dùng ở xe tải lớn, xe khách"],
        ],
      },
    },
    { type: "figure", svg: BRAKE, caption: "Dẫn động phanh thuỷ lực: lực đạp đẩy piston xi lanh chính, áp suất dầu truyền tới các xi lanh bánh xe, ép má phanh." },
    {
      type: "text",
      text: r`Khi người lái đạp phanh, piston trong xi lanh chính ép dầu phanh. Theo định luật Pascal, áp suất được truyền nguyên vẹn qua đường ống tới các xi lanh bánh xe. Piston xi lanh bánh xe to hơn nên lực sinh ra lớn hơn, đẩy má phanh ép vào trống hoặc đĩa. Xe con còn có bộ trợ lực phanh giúp đạp nhẹ chân hơn.`,
    },
    {
      type: "text",
      text: r`Hệ thống chống bó cứng bánh xe khi phanh (ABS) tự nhả và ép phanh liên tục khi thấy bánh sắp bị khoá cứng. Nhờ vậy khi phanh gấp bánh xe vẫn lăn, người lái vẫn đánh lái tránh được chướng ngại vật.`,
    },
    {
      type: "key",
      title: "Hai công thức dùng khi tính phanh",
      text: r`Dẫn động thuỷ lực: áp suất như nhau nên $\dfrac{F_2}{A_2} = \dfrac{F_1}{A_1}$, suy ra $F_2 = F_1 \cdot \dfrac{A_2}{A_1}$. Động năng của xe: $W = \dfrac{1}{2} m v^2$ (J), với $m$ tính bằng kg, $v$ tính bằng m/s. Phanh đến khi dừng thì gần như toàn bộ $W$ biến thành nhiệt.`,
    },
    {
      type: "example",
      q: r`Piston xi lanh chính có diện tích 4 cm², chịu lực 500 N. Piston xi lanh bánh xe có diện tích 12 cm². Tính áp suất dầu và lực ép lên má phanh ở một xi lanh bánh xe.`,
      steps: [
        r`Áp suất dầu: $p = F_1 : A_1 = 500 : 4 = 125$ N/cm².`,
        r`Áp suất này truyền nguyên vẹn tới xi lanh bánh xe.`,
        r`Lực ở xi lanh bánh xe: $F_2 = p \cdot A_2 = 125 \times 12 = 1\,500$ N.`,
        r`Kết luận: áp suất 125 N/cm², lực ép 1 500 N, gấp 3 lần lực ở xi lanh chính vì diện tích gấp 3 lần.`,
      ],
    },
    {
      type: "example",
      q: r`Một ô tô khối lượng 1 200 kg đang chạy 72 km/h thì phanh đến khi dừng. Cơ cấu phanh phải biến bao nhiêu năng lượng thành nhiệt?`,
      steps: [
        r`Đổi tốc độ: $72$ km/h $= 72 : 3{,}6 = 20$ m/s.`,
        r`Động năng: $W = \dfrac{1}{2} \times 1\,200 \times 20^2 = 600 \times 400$.`,
        r`$W = 240\,000$ J $= 240$ kJ.`,
        r`Kết luận: khoảng 240 kJ biến thành nhiệt ở các cơ cấu phanh. Phanh liên tục khi xuống dốc dài làm phanh rất nóng và kém ăn, nên phải về số thấp để dùng phanh động cơ hỗ trợ.`,
      ],
    },

    { type: "heading", text: "2. Trang bị điện của ô tô" },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Thiết bị", "Nhiệm vụ"],
        rows: [
          ["Nguồn điện", "Ắc quy (thường 12 V ở xe con, 24 V ở xe tải lớn), máy phát điện", "Cấp điện cho mọi thiết bị; khi động cơ chạy, máy phát cấp điện và nạp lại ắc quy"],
          ["Khởi động", "Động cơ điện khởi động", "Quay trục khuỷu khi khởi động động cơ"],
          ["Đánh lửa (xe chạy xăng)", "Bô bin, bugi, bộ điều khiển", "Tạo tia lửa đốt hoà khí"],
          ["Chiếu sáng, tín hiệu", "Đèn pha, đèn cốt, đèn xi nhan, đèn phanh, còi", "Chiếu sáng đường, báo hiệu cho người khác"],
          ["Đo lường, thông tin", "Đồng hồ tốc độ, nhiên liệu, nhiệt độ; các đèn báo", "Cho người lái biết tình trạng xe"],
          ["Điều khiển điện tử", "Bộ điều khiển động cơ, ABS, túi khí, các cảm biến", "Điều khiển tự động các hệ thống của xe"],
          ["Tiện nghi", "Điều hoà, gạt mưa, kính điện, hệ thống âm thanh", "Giúp người trên xe thoải mái, an toàn hơn"],
        ],
      },
    },
    {
      type: "example",
      q: r`Ắc quy 12 V, dung lượng 60 Ah. Người lái tắt máy nhưng quên tắt hai đèn pha, mỗi đèn 55 W. Theo lí thuyết, sau bao lâu ắc quy cạn?`,
      steps: [
        r`Tổng công suất hai đèn: $2 \times 55 = 110$ W.`,
        r`Dòng điện lấy từ ắc quy: $I = P : U = 110 : 12 \approx 9{,}17$ A.`,
        r`Thời gian: $t = 60 : 9{,}17 \approx 6{,}5$ giờ.`,
        r`Kết luận: khoảng 6,5 giờ là cạn hẳn; thực tế chỉ sau vài giờ ắc quy đã yếu đến mức không khởi động nổi động cơ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở phanh đĩa, bộ phận nào quay cùng bánh xe?`,
      options: [r`Má phanh.`, r`Xi lanh chính.`, r`Đĩa phanh.`, r`Bàn đạp phanh.`],
      answer: 2,
      explain: r`Đĩa phanh gắn với moay ơ, quay cùng bánh xe. Má phanh nằm trong cụm kẹp đứng yên, ép vào hai mặt đĩa khi phanh.`,
    },
    {
      kind: "choice",
      q: r`Tác dụng chính của hệ thống ABS là`,
      options: [
        r`chống bó cứng bánh xe khi phanh gấp để người lái vẫn điều khiển được hướng xe.`,
        r`làm xe tăng tốc nhanh hơn.`,
        r`giúp quay vô lăng nhẹ hơn.`,
        r`nạp điện cho ắc quy.`,
      ],
      answer: 0,
      explain: r`Bánh bị khoá cứng sẽ trượt lết, xe không đổi hướng được. ABS nhả, ép phanh liên tục để bánh vẫn lăn, người lái vẫn lái được xe.`,
    },
    {
      kind: "choice",
      q: r`Trong dẫn động phanh thuỷ lực, piston xi lanh chính có diện tích 3 cm², chịu lực 600 N; piston xi lanh bánh xe có diện tích 15 cm². Lực ép ở xi lanh bánh xe là`,
      options: [r`120 N.`, r`600 N.`, r`9 000 N.`, r`3 000 N.`],
      answer: 3,
      steps: [
        r`Áp suất dầu: $600 : 3 = 200$ N/cm².`,
        r`Lực ở xi lanh bánh xe: $200 \times 15 = 3\,000$ N.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nhận định về hệ thống phanh và trang bị điện ô tô.`,
      statements: [
        {
          text: r`Khi động cơ đang chạy, máy phát điện cấp điện cho xe và nạp lại ắc quy.`,
          answer: true,
          explain: r`Ắc quy chủ yếu dùng lúc khởi động và khi máy tắt; khi máy chạy, máy phát gánh phần lớn việc cấp điện.`,
        },
        {
          text: r`Xe tải lớn, xe khách thường dùng dẫn động phanh khí nén.`,
          answer: true,
          explain: r`Khí nén tạo được lực phanh rất lớn mà người lái chỉ cần đạp nhẹ, hợp với xe nặng.`,
        },
        {
          text: r`Một xe 1 500 kg chạy 54 km/h, khi phanh đến dừng thì khoảng 337,5 kJ biến thành nhiệt.`,
          answer: false,
          steps: [
            r`$54$ km/h $= 15$ m/s.`,
            r`$W = \dfrac{1}{2} \times 1\,500 \times 15^2 = 750 \times 225 = 168\,750$ J $\approx 168{,}75$ kJ.`,
            r`Con số 337,5 kJ là do quên nhân $\dfrac{1}{2}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Đèn phanh và đèn xi nhan thuộc nhóm thiết bị tiện nghi.`,
          answer: false,
          explain: r`Đây là đèn tín hiệu, thuộc nhóm chiếu sáng – tín hiệu, giúp báo cho người khác biết xe đang phanh hay chuyển hướng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khi xuống dốc dài, vì sao người lái nên về số thấp thay vì đạp phanh liên tục?`,
      options: [
        r`Vì về số thấp làm xe chạy nhanh hơn.`,
        r`Vì phanh liên tục làm cơ cấu phanh quá nóng, kém ăn; số thấp cho động cơ hãm bớt tốc độ.`,
        r`Vì ở số thấp xe không cần phanh nữa.`,
        r`Vì về số thấp giúp nạp điện cho ắc quy.`,
      ],
      answer: 1,
      explain: r`Động năng phải biến thành nhiệt ở phanh; phanh liên tục sẽ quá nóng và mất hiệu quả. Về số thấp, động cơ hãm bớt tốc độ xe, phanh chỉ cần dùng khi cần thiết. Vẫn phải dùng phanh khi cần dừng hoặc giảm tốc mạnh.`,
    },
  ],
};
