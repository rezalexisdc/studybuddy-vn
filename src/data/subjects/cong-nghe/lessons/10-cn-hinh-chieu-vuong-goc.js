// Công nghệ 10 (Công nghiệp), chương 2: Hình chiếu vuông góc (phương pháp góc chiếu thứ nhất).
// Hình vẽ khối bậc: dài 60, rộng 40, cao 40; phần thấp dài 30, cao 20. Toạ độ ba hình chiếu đã kiểm tra bằng script.
const r = String.raw;

const ISO = r`<svg viewBox="0 0 230 184" xmlns="http://www.w3.org/2000/svg" font-size="12">
<polygon points="110,172 47.6,136 47.6,100 110,136" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<polygon points="110,172 203.5,118 203.5,46 156.8,73 156.8,109 110,136" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<polygon points="110,136 156.8,109 94.4,73 47.6,100" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<polygon points="156.8,109 94.4,73 94.4,37 156.8,73" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<polygon points="156.8,73 203.5,46 141.2,10 94.4,37" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<line x1="42" y1="40" x2="42" y2="18" stroke="currentColor" stroke-width="1"/>
<text x="45" y="18" fill="currentColor">Z'</text>
<line x1="42" y1="40" x2="61.0526" y2="29" stroke="currentColor" stroke-width="1"/>
<text x="63.0526" y="29" fill="currentColor">X'</text>
<line x1="42" y1="40" x2="22.9474" y2="29" stroke="currentColor" stroke-width="1"/>
<text x="8.94744" y="29" fill="currentColor">Y'</text>
<text x="42" y="52" fill="currentColor" text-anchor="middle">O'</text>
</svg>`;

const VIEWS = r`<svg viewBox="0 0 310 248" xmlns="http://www.w3.org/2000/svg" font-size="12">
<polygon points="40,110 160,110 160,30 100,30 100,70 40,70" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<polygon points="40,220 160,220 160,140 40,140" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<line x1="100" y1="220" x2="100" y2="140" stroke="currentColor" stroke-width="2"/>
<polygon points="270,110 190,110 190,30 270,30" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<line x1="270" y1="70" x2="190" y2="70" stroke="currentColor" stroke-width="2"/>
<line x1="100" y1="113" x2="100" y2="137" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/>
<line x1="163" y1="70" x2="187" y2="70" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="100" y="22" fill="currentColor" text-anchor="middle">Hình chiếu đứng</text>
<text x="100" y="238" fill="currentColor" text-anchor="middle">Hình chiếu bằng</text>
<text x="230" y="22" fill="currentColor" text-anchor="middle">Hình chiếu cạnh</text>
</svg>`;

export default {
  title: "Hình chiếu vuông góc",
  goals: [
    r`Trình bày được phương pháp chiếu góc thứ nhất: các mặt phẳng hình chiếu, hướng chiếu và vị trí ba hình chiếu trên bản vẽ.`,
    r`Nêu được mỗi hình chiếu thể hiện những kích thước nào của vật thể.`,
    r`Vẽ và đọc được ba hình chiếu vuông góc của vật thể đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Phép chiếu vuông góc" },
    {
      type: "text",
      text: r`Chiếu vuông góc là chiếu vật thể lên một mặt phẳng bằng các tia chiếu song song với nhau và vuông góc với mặt phẳng đó. Hình nhận được gọi là hình chiếu vuông góc. Một hình chiếu chỉ cho thấy hai chiều của vật, nên người ta thường dùng ba hình chiếu từ ba hướng khác nhau để biểu diễn đủ hình dạng.`,
    },

    { type: "heading", text: "Phương pháp góc chiếu thứ nhất" },
    {
      type: "text",
      text: r`Theo TCVN, bản vẽ ở nước ta dùng phương pháp góc chiếu thứ nhất. Vật thể được đặt giữa người quan sát và các mặt phẳng hình chiếu. Ba mặt phẳng hình chiếu vuông góc với nhau từng đôi một.`,
    },
    {
      type: "table",
      table: {
        head: ["Hình chiếu", "Hướng chiếu", "Mặt phẳng hình chiếu", "Vị trí trên bản vẽ"],
        rows: [
          ["Hình chiếu đứng", "Từ trước ra sau", "Mặt phẳng thẳng đứng, ở phía sau vật", "Góc trên bên trái, là hình chiếu chính"],
          ["Hình chiếu bằng", "Từ trên xuống", "Mặt phẳng nằm ngang, ở phía dưới vật", "Ở dưới hình chiếu đứng"],
          ["Hình chiếu cạnh", "Từ trái sang phải", "Mặt phẳng thẳng đứng, ở bên phải vật", "Ở bên phải hình chiếu đứng"],
        ],
      },
    },
    {
      type: "text",
      text: r`Sau khi chiếu, mặt phẳng hình chiếu bằng được xoay xuống dưới, mặt phẳng hình chiếu cạnh được xoay sang phải để cả ba cùng nằm trên mặt phẳng tờ giấy. Vì vậy hình chiếu bằng nằm dưới, hình chiếu cạnh nằm bên phải hình chiếu đứng. Trên bản vẽ không vẽ đường bao của các mặt phẳng hình chiếu.`,
    },

    { type: "heading", text: "Ví dụ: khối bậc" },
    { type: "figure", svg: ISO, caption: "Khối bậc: dài 60, rộng 40, cao 40. Phần thấp bên trái dài 30, cao 20." },
    { type: "figure", svg: VIEWS, caption: "Ba hình chiếu vuông góc của khối bậc, bố trí theo phương pháp góc chiếu thứ nhất." },
    {
      type: "key",
      title: "Mỗi hình chiếu cho hai kích thước",
      text: r`Hình chiếu đứng: chiều dài và chiều cao. Hình chiếu bằng: chiều dài và chiều rộng. Hình chiếu cạnh: chiều rộng và chiều cao. Từ đó: hình chiếu đứng và hình chiếu bằng thẳng hàng theo chiều dài; hình chiếu đứng và hình chiếu cạnh ngang hàng theo chiều cao; hình chiếu bằng và hình chiếu cạnh có cùng chiều rộng.`,
    },

    { type: "heading", text: "Các bước vẽ ba hình chiếu" },
    {
      type: "list",
      items: [
        r`Quan sát vật thể, chọn hướng chiếu đứng sao cho hình chiếu đứng thể hiện rõ nhất hình dạng đặc trưng của vật.`,
        r`Bố trí ba hình chiếu cân đối trên khổ giấy, chừa chỗ ghi kích thước.`,
        r`Vẽ mờ bằng nét mảnh từng hình chiếu, dùng đường dóng để giữ đúng quan hệ thẳng hàng, ngang hàng.`,
        r`Kiểm tra rồi tô đậm: cạnh thấy nét liền đậm, cạnh khuất nét đứt mảnh, trục đối xứng và đường tâm nét gạch chấm mảnh.`,
        r`Ghi kích thước và hoàn thiện khung tên.`,
      ],
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Đọc ba hình chiếu của khối bậc ở trên. Hình chiếu nào cho biết chiều rộng 40? Vì sao hình chiếu bằng có một đường thẳng đứng ở giữa?`,
      steps: [
        r`Chiều rộng là kích thước theo hướng từ trước ra sau. Hình chiếu đứng nhìn từ trước nên không thấy chiều này.`,
        r`Hình chiếu bằng (nhìn từ trên) và hình chiếu cạnh (nhìn từ trái) đều thấy chiều rộng 40.`,
        r`Nhìn từ trên xuống, ta thấy mặt trên của phần thấp (cao 20) và mặt trên của phần cao (cao 40). Chỗ hai mặt này gặp bậc thang là một cạnh thấy.`,
        r`Cạnh đó nằm cách mép trái 30, đúng bằng vị trí bậc trên hình chiếu đứng. Hai hình chiếu thẳng hàng theo chiều dài.`,
        r`Kết luận: hình chiếu bằng và hình chiếu cạnh cho chiều rộng 40; đường thẳng đứng trên hình chiếu bằng là cạnh bậc, vẽ nét liền đậm.`,
      ],
    },
    {
      type: "text",
      text: r`Một số nước như Mỹ dùng phương pháp góc chiếu thứ ba: mặt phẳng hình chiếu đặt giữa người quan sát và vật, hình chiếu bằng nằm trên hình chiếu đứng. Khi đọc bản vẽ nước ngoài, hãy xem kí hiệu phương pháp chiếu trong khung tên.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo phương pháp góc chiếu thứ nhất, hình chiếu bằng được đặt ở đâu?`,
      options: [
        r`Bên phải hình chiếu đứng.`,
        r`Trên hình chiếu đứng.`,
        r`Bên trái hình chiếu đứng.`,
        r`Dưới hình chiếu đứng.`,
      ],
      answer: 3,
      explain: r`Mặt phẳng hình chiếu bằng nằm dưới vật, khi xoay xuống cùng mặt phẳng bản vẽ thì hình chiếu bằng nằm dưới hình chiếu đứng.`,
    },
    {
      kind: "choice",
      q: r`Hình chiếu cạnh có hướng chiếu`,
      options: [r`từ trái sang phải.`, r`từ trên xuống.`, r`từ trước ra sau.`, r`từ phải sang trái.`],
      answer: 0,
      explain: r`Hình chiếu cạnh nhận được khi nhìn vật từ bên trái. Mặt phẳng hình chiếu cạnh ở bên phải vật nên hình chiếu cạnh đặt bên phải hình chiếu đứng.`,
    },
    {
      kind: "choice",
      q: r`Hình chiếu đứng thể hiện những kích thước nào của vật thể?`,
      options: [
        r`Chiều dài và chiều rộng.`,
        r`Chiều dài và chiều cao.`,
        r`Chiều rộng và chiều cao.`,
        r`Cả ba chiều.`,
      ],
      answer: 1,
      explain: r`Nhìn từ trước, ta thấy chiều dài (trái sang phải) và chiều cao (dưới lên trên). Chiều rộng (trước ra sau) trùng với hướng nhìn nên không thấy.`,
    },
    {
      kind: "tf",
      q: r`Một hộp hình chữ nhật đặc dài 80 mm, rộng 50 mm, cao 30 mm, đặt nằm ngang với chiều dài theo hướng trái sang phải. Vẽ ba hình chiếu theo phương pháp góc chiếu thứ nhất.`,
      statements: [
        {
          text: r`Hình chiếu đứng là hình chữ nhật 80 × 30.`,
          answer: true,
          explain: r`Hình chiếu đứng cho chiều dài 80 và chiều cao 30.`,
        },
        {
          text: r`Hình chiếu bằng là hình chữ nhật 80 × 30.`,
          answer: false,
          explain: r`Hình chiếu bằng cho chiều dài 80 và chiều rộng 50, nên là hình chữ nhật 80 × 50.`,
        },
        {
          text: r`Hình chiếu cạnh là hình chữ nhật 50 × 30, đặt bên phải hình chiếu đứng.`,
          answer: true,
          explain: r`Hình chiếu cạnh cho chiều rộng 50 và chiều cao 30, đặt ngang hàng, bên phải hình chiếu đứng.`,
        },
        {
          text: r`Chiều cao của hình chiếu cạnh khác chiều cao của hình chiếu đứng.`,
          answer: false,
          explain: r`Hai hình chiếu này ngang hàng và cùng thể hiện chiều cao 30 của vật.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trên hình chiếu, cạnh bị che khuất được vẽ bằng nét gì?`,
      options: [r`Nét liền đậm.`, r`Nét gạch chấm mảnh.`, r`Nét đứt mảnh.`, r`Nét lượn sóng.`],
      answer: 2,
      explain: r`Cạnh khuất vẽ nét đứt mảnh. Cạnh thấy vẽ nét liền đậm, đường tâm vẽ nét gạch chấm mảnh.`,
    },
  ],
};
