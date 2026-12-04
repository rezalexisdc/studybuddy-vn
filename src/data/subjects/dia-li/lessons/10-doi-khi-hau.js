// Địa lí 10, chương 4: Các đới khí hậu và cách đọc biểu đồ khí hậu. Số liệu trạm Z là số liệu giả định.
const T = [10, 11, 13, 15, 19, 23, 26, 26, 23, 19, 14, 11];
const R = [95, 80, 65, 45, 25, 8, 2, 5, 30, 75, 100, 110];

// Biểu đồ khí hậu: cột = lượng mưa (trục phải, 0 - 150 mm), đường = nhiệt độ (trục trái, 0 - 30°C).
function climograph() {
  const L = 34, Rt = 286, top = 24, bot = 186;
  const yT = (v) => bot - (v / 30) * (bot - top);
  const yR = (v) => bot - (v / 150) * (bot - top);
  const step = (Rt - L) / 12;
  const x = (i) => L + step * i + step / 2;
  let s = '<svg viewBox="0 0 320 214" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="10" fill="currentColor">';
  s += '<text x="2" y="14">°C</text><text x="318" y="14" text-anchor="end">mm</text>';
  for (let k = 0; k <= 5; k++) {
    const y = bot - (k / 5) * (bot - top);
    s += '<line x1="' + L + '" x2="' + Rt + '" y1="' + y + '" y2="' + y + '" stroke="currentColor" stroke-opacity="' + (k ? 0.15 : 0.8) + '"/>';
    s += '<text x="' + (L - 4) + '" y="' + (y + 4) + '" text-anchor="end">' + k * 6 + "</text>";
    s += '<text x="' + (Rt + 4) + '" y="' + (y + 4) + '">' + k * 30 + "</text>";
  }
  R.forEach((v, i) => {
    s += '<rect x="' + (x(i) - 7) + '" y="' + yR(v) + '" width="14" height="' + (bot - yR(v)) + '" fill="currentColor" fill-opacity="0.3" stroke="currentColor"/>';
    s += '<text x="' + x(i) + '" y="' + (bot + 14) + '" text-anchor="middle">' + (i + 1) + "</text>";
  });
  s += '<polyline fill="none" stroke="currentColor" stroke-width="2" points="' + T.map((v, i) => x(i) + "," + yT(v)).join(" ") + '"/>';
  T.forEach((v, i) => (s += '<circle cx="' + x(i) + '" cy="' + yT(v) + '" r="2.5"/>'));
  s += '<text x="160" y="212" text-anchor="middle">Tháng</text>';
  return s + "</svg>";
}

export default {
  title: "Các đới khí hậu và cách đọc biểu đồ khí hậu",
  goals: [
    "Kể được 7 đới khí hậu trên mỗi bán cầu và đặc điểm của một số kiểu khí hậu tiêu biểu.",
    "Đọc được biểu đồ nhiệt độ và lượng mưa, tính được nhiệt độ trung bình năm, biên độ nhiệt, tổng lượng mưa.",
    "Từ biểu đồ, nhận ra được kiểu khí hậu của một trạm.",
  ],
  blocks: [
    { type: "heading", text: "Các đới khí hậu" },
    {
      type: "text",
      text: "Do lượng bức xạ Mặt Trời giảm dần từ xích đạo về cực, mỗi bán cầu có 7 đới khí hậu: xích đạo, cận xích đạo, nhiệt đới, cận nhiệt, ôn đới, cận cực và cực. Trong một đới, vị trí gần hay xa biển, gió và địa hình lại chia ra các kiểu khí hậu khác nhau.",
    },
    {
      type: "table",
      table: {
        head: ["Kiểu khí hậu", "Nhiệt độ", "Lượng mưa"],
        rows: [
          ["Xích đạo", "Nóng quanh năm, biên độ nhiệt rất nhỏ", "Mưa nhiều quanh năm"],
          ["Nhiệt đới gió mùa", "Nóng, có tháng nhiệt độ hạ thấp vào mùa đông", "Mưa nhiều vào mùa hạ, mùa đông khô"],
          ["Nhiệt đới lục địa", "Rất nóng, chênh lệch ngày đêm lớn", "Mưa rất ít, nhiều hoang mạc"],
          ["Cận nhiệt địa trung hải", "Mùa hạ nóng, mùa đông ấm", "Mưa vào thu đông, mùa hạ khô"],
          ["Cận nhiệt gió mùa", "Mùa hạ nóng, mùa đông khá lạnh", "Mưa nhiều vào mùa hạ"],
          ["Ôn đới hải dương", "Mùa hạ mát, mùa đông không quá lạnh", "Mưa nhiều, khá đều quanh năm"],
          ["Ôn đới lục địa", "Mùa đông rất lạnh, biên độ nhiệt lớn", "Mưa ít, chủ yếu vào mùa hạ"],
        ],
      },
    },
    { type: "heading", text: "Đọc biểu đồ khí hậu" },
    {
      type: "key",
      title: "Cột là mưa, đường là nhiệt",
      text: "Biểu đồ khí hậu có cột thể hiện lượng mưa (đọc trục mm) và đường thể hiện nhiệt độ (đọc trục °C). Đọc lần lượt: nhiệt độ cao nhất, thấp nhất, biên độ; tổng lượng mưa và mưa tập trung vào những tháng nào; mùa nóng có trùng mùa mưa không. Nếu tháng nóng nhất là tháng 6 - 8 thì trạm ở bán cầu Bắc, là tháng 12 - 2 thì ở bán cầu Nam.",
    },
    {
      type: "example",
      q: "Biểu đồ dưới đây thể hiện nhiệt độ và lượng mưa của trạm Z. Tính nhiệt độ trung bình năm, biên độ nhiệt năm, tổng lượng mưa, và cho biết trạm Z thuộc kiểu khí hậu nào.",
      figure: climograph(),
      table: {
        head: ["Tháng", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
        rows: [
          ["Nhiệt độ (°C)", ...T.map(String)],
          ["Lượng mưa (mm)", ...R.map(String)],
        ],
      },
      steps: [
        "Nhiệt độ trung bình năm: (10 + 11 + 13 + 15 + 19 + 23 + 26 + 26 + 23 + 19 + 14 + 11) : 12 = 210 : 12 = 17,5°C.",
        "Biên độ nhiệt năm: 26 − 10 = 16°C. Tháng nóng nhất là tháng 7, 8 nên trạm ở bán cầu Bắc.",
        "Tổng lượng mưa: 95 + 80 + 65 + 45 + 25 + 8 + 2 + 5 + 30 + 75 + 100 + 110 = 640 mm.",
        "Mưa tập trung từ tháng 10 đến tháng 3 (thu đông); tháng 6 - 8 nóng nhất nhưng gần như không mưa.",
        "Mùa hạ nóng khô, mùa đông ấm và mưa: trạm Z thuộc kiểu khí hậu cận nhiệt địa trung hải.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Dựa vào bảng số liệu của trạm Z ở trên, tính tỉ lệ lượng mưa từ tháng 10 đến tháng 3 năm sau so với tổng lượng mưa năm (%, làm tròn đến hàng đơn vị).",
      answer: "82",
      steps: [
        "Lượng mưa tháng 10 - 3: 75 + 100 + 110 + 95 + 80 + 65 = 525 mm.",
        "Tổng lượng mưa năm: 640 mm.",
        "Tỉ lệ: 525 : 640 × 100 ≈ 82,03%.",
        "Làm tròn đến hàng đơn vị: 82.",
      ],
    },
    {
      kind: "choice",
      q: "Một trạm có nhiệt độ các tháng đều từ 25°C đến 28°C và tháng nào cũng mưa trên 150 mm. Trạm đó thuộc kiểu khí hậu nào?",
      options: ["Ôn đới lục địa.", "Cận nhiệt địa trung hải.", "Nhiệt đới lục địa.", "Xích đạo."],
      answer: 3,
      explain: "Nóng quanh năm, biên độ nhiệt rất nhỏ và mưa nhiều quanh năm là đặc điểm của khí hậu xích đạo.",
    },
    {
      kind: "choice",
      q: "Một trạm có tháng nóng nhất là tháng 1 và tháng lạnh nhất là tháng 7. Trạm đó nằm ở",
      options: ["bán cầu Bắc.", "bán cầu Nam.", "đúng trên xích đạo.", "vùng cực Bắc."],
      answer: 1,
      explain: "Ở bán cầu Nam, mùa hạ rơi vào khoảng tháng 12 - 2, mùa đông vào khoảng tháng 6 - 8, ngược với bán cầu Bắc.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về các đới và kiểu khí hậu.",
      statements: [
        {
          text: "Mỗi bán cầu có 7 đới khí hậu.",
          answer: true,
          explain: "Gồm xích đạo, cận xích đạo, nhiệt đới, cận nhiệt, ôn đới, cận cực và cực.",
        },
        {
          text: "Kiểu khí hậu cận nhiệt địa trung hải có mưa nhiều vào mùa hạ.",
          answer: false,
          explain: "Khí hậu địa trung hải có mùa hạ nóng khô, mưa tập trung vào thu đông.",
        },
        {
          text: "Khí hậu ôn đới lục địa có biên độ nhiệt năm lớn hơn khí hậu ôn đới hải dương.",
          answer: true,
          explain: "Nằm sâu trong lục địa, xa ảnh hưởng điều hoà của biển, nên mùa đông rất lạnh, mùa hạ khá nóng.",
        },
        {
          text: "Trên biểu đồ khí hậu, lượng mưa thường được thể hiện bằng đường, nhiệt độ bằng cột.",
          answer: false,
          explain: "Thông thường lượng mưa thể hiện bằng cột, nhiệt độ thể hiện bằng đường.",
        },
      ],
    },
  ],
};
