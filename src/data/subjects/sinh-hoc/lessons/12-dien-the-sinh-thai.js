// Sinh học 12, chương 7 (Quần xã sinh vật và hệ sinh thái): Diễn thế sinh thái.
const r = String.raw;

const stages = `<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="10" y1="150" x2="390" y2="150" stroke-width="1.5"/>
<g stroke-width="1.3" fill="none">
<path d="M20 150 h50"/>
<path d="M95 150 q5 -12 10 0 q5 -10 10 0 q5 -12 10 0 q5 -10 10 0"/>
<path d="M170 150 v-18 M176 150 v-26 M182 150 v-20 M188 150 v-28 M194 150 v-22 M200 150 v-25 M206 150 v-18"/>
<path d="M250 150 v-30 M262 150 v-30"/><circle cx="250" cy="110" r="14"/><circle cx="262" cy="104" r="16"/>
<path d="M330 150 v-60 M360 150 v-70"/><path d="M330 90 l-20 30 h40 z M330 70 l-16 26 h32 z M360 80 l-22 34 h44 z M360 56 l-18 30 h36 z"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="45" y="168">Đá trần</text><text x="45" y="182">(1)</text>
<text x="118" y="168">Rêu, địa y</text><text x="118" y="182">(2)</text>
<text x="188" y="168">Cỏ</text><text x="188" y="182">(3)</text>
<text x="256" y="168">Cây bụi</text><text x="256" y="182">(4)</text>
<text x="345" y="168">Rừng</text><text x="345" y="182">(5)</text>
<text x="200" y="20" font-size="12">Diễn thế nguyên sinh: đất dày dần, quần xã ngày càng phức tạp</text>
</g>
<path d="M30 34 H370" stroke-width="1.2"/><path d="M370 34 l-8 -4 v8 z" stroke="none"/>
</svg>`;

export default {
  title: "Diễn thế sinh thái",
  goals: [
    r`Phát biểu được khái niệm diễn thế sinh thái và phân biệt diễn thế nguyên sinh với diễn thế thứ sinh.`,
    r`Nêu được nguyên nhân bên ngoài và bên trong gây ra diễn thế.`,
    r`Giải thích được xu hướng biến đổi của quần xã trong diễn thế và vận dụng vào bảo vệ, khai thác tài nguyên.`,
  ],
  blocks: [
    { type: "heading", text: "Khái niệm" },
    {
      type: "key",
      title: "Diễn thế sinh thái",
      text: r`Diễn thế sinh thái là quá trình biến đổi tuần tự của quần xã qua các giai đoạn, tương ứng với sự biến đổi của môi trường. Mỗi quần xã trung gian làm thay đổi môi trường và tạo điều kiện cho quần xã sau thay thế nó.`,
    },
    {
      type: "text",
      text: r`Ví dụ: một ao bỏ hoang dần bị bồi lấp. Bùn và xác thực vật tích tụ, nước nông dần, thực vật thuỷ sinh được thay bằng cỏ, rồi cây bụi, cuối cùng có thể thành một khu rừng. Song song với thay đổi về loài, đất, độ ẩm, ánh sáng cũng thay đổi.`,
    },
    { type: "heading", text: "Các loại diễn thế" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Diễn thế nguyên sinh", "Diễn thế thứ sinh"],
        rows: [
          ["Khởi đầu", "Môi trường chưa có sinh vật (đá trần, dung nham mới nguội, cồn cát mới)", "Môi trường đã có quần xã nhưng bị phá huỷ (rừng bị chặt, đốt; ruộng bỏ hoang)"],
          ["Quần xã tiên phong", "Sinh vật chịu được điều kiện khắc nghiệt: rêu, địa y", "Thường là cỏ, cây bụi mọc từ hạt, rễ còn lại trong đất"],
          ["Kết quả", "Thường hình thành quần xã tương đối ổn định (quần xã đỉnh cực)", "Có thể thành quần xã ổn định, hoặc quần xã bị suy thoái nếu tác động của con người quá mạnh"],
          ["Tốc độ", "Chậm, vì phải hình thành đất", "Nhanh hơn, vì đất và hạt giống đã có sẵn"],
        ],
      },
    },
    {
      type: "figure",
      svg: stages,
      caption: r`Các giai đoạn của diễn thế nguyên sinh trên đá trần. Địa y tiết acid phong hoá đá; xác sinh vật tạo lớp đất đầu tiên cho cỏ mọc.`,
    },
    { type: "heading", text: "Nguyên nhân và xu hướng" },
    {
      type: "list",
      items: [
        r`Nguyên nhân bên ngoài: thay đổi lớn của khí hậu, thiên tai (núi lửa, cháy rừng, lũ lụt) và tác động của con người (chặt phá rừng, xây đập).`,
        r`Nguyên nhân bên trong: chính hoạt động của các loài trong quần xã làm thay đổi môi trường, nhất là nhóm loài ưu thế. Khi môi trường đổi, loài ưu thế cũ không còn phù hợp và bị thay bằng loài khác. Đây là nguyên nhân quan trọng nhất.`,
      ],
    },
    {
      type: "text",
      text: r`Trong diễn thế nguyên sinh dẫn tới quần xã đỉnh cực, quần xã thường biến đổi theo xu hướng: số loài tăng, lưới thức ăn phức tạp hơn, sinh khối tăng, kích thước và tuổi thọ của các loài tăng, quan hệ giữa các loài chặt chẽ hơn. Ở giai đoạn đầu, sản lượng sơ cấp lớn hơn hô hấp nên sinh khối tích luỹ; ở quần xã đỉnh cực, sản lượng gần cân bằng với hô hấp.`,
    },
    {
      type: "example",
      q: r`Cho các giai đoạn trong diễn thế ở một đầm nước nông: (1) cây bụi và cây gỗ nhỏ mọc trên đất đã khô; (2) đầm có nhiều tảo và thực vật thuỷ sinh; (3) bùn tích tụ, nước nông dần, cỏ và cây ưa ẩm phát triển; (4) rừng cây gỗ lớn. Sắp xếp các giai đoạn theo đúng trình tự, viết thành một số có 4 chữ số.`,
      steps: [
        r`Giai đoạn đầu là đầm nước còn sâu, có tảo và thực vật thuỷ sinh: (2).`,
        r`Xác sinh vật và bùn tích tụ làm nước nông dần, cỏ và cây ưa ẩm mọc: (3).`,
        r`Đất khô hơn, cây bụi và cây gỗ nhỏ thay thế cỏ: (1).`,
        r`Cuối cùng là rừng cây gỗ lớn: (4).`,
        r`Trình tự: $2 \to 3 \to 1 \to 4$, viết là $2314$.`,
      ],
    },
    { type: "heading", text: "Ý nghĩa" },
    {
      type: "text",
      text: r`Hiểu quy luật diễn thế giúp dự đoán quần xã sẽ biến đổi ra sao, từ đó chủ động khai thác hợp lí tài nguyên, phục hồi rừng và hệ sinh thái bị suy thoái (ví dụ trồng cây tiên phong trên đất trống đồi trọc), và phòng tránh những biến đổi bất lợi như bồi lấp hồ chứa.`,
    },
    {
      type: "list",
      items: [
        r`Chỗ dễ nhầm: "nguyên sinh" hay "thứ sinh" phân biệt theo môi trường lúc bắt đầu (có hay chưa có sinh vật), không theo nguyên nhân.`,
        r`Diễn thế thứ sinh không nhất thiết dẫn tới quần xã đỉnh cực; nhiều nơi kết thúc bằng trảng cỏ hoặc cây bụi nghèo nàn.`,
        r`Các sinh vật biến đổi môi trường, môi trường biến đổi lại tác động lên quần xã: diễn thế là kết quả của tác động qua lại này.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Diễn thế nguyên sinh khác diễn thế thứ sinh chủ yếu ở điểm nào?`,
      options: [
        r`Diễn thế nguyên sinh luôn do con người gây ra.`,
        r`Diễn thế nguyên sinh bắt đầu từ môi trường chưa có sinh vật.`,
        r`Diễn thế nguyên sinh không trải qua quần xã trung gian.`,
        r`Diễn thế nguyên sinh luôn kết thúc bằng quần xã suy thoái.`,
      ],
      answer: 1,
      explain: r`Diễn thế nguyên sinh khởi đầu từ môi trường trống trơn (đá trần, dung nham), còn diễn thế thứ sinh khởi đầu từ môi trường đã có quần xã nhưng bị phá huỷ.`,
    },
    {
      kind: "choice",
      q: r`Sau khi một khu rừng bị cháy, cỏ và cây bụi mọc lên rồi dần dần được thay bằng rừng thứ sinh. Đây là ví dụ về`,
      options: [r`diễn thế nguyên sinh.`, r`diễn thế thứ sinh.`, r`biến động số lượng theo chu kì.`, r`sự phân tầng của quần xã.`],
      answer: 1,
      explain: r`Diễn thế bắt đầu trên đất đã có quần xã (rừng) bị phá huỷ, đất và hạt giống vẫn còn: đó là diễn thế thứ sinh.`,
    },
    {
      kind: "tf",
      q: r`Xét một quá trình diễn thế nguyên sinh trên một đảo núi lửa mới hình thành, kết thúc bằng một khu rừng ổn định.`,
      statements: [
        {
          text: r`Quần xã tiên phong thường gồm rêu và địa y.`,
          answer: true,
          explain: r`Rêu và địa y chịu được nắng, khô và thiếu đất; chúng góp phần phong hoá đá và tạo lớp đất đầu tiên.`,
        },
        {
          text: r`Trong quá trình diễn thế, số loài của quần xã có xu hướng giảm dần.`,
          answer: false,
          explain: r`Đất dày dần, nhiều nơi ở và nguồn sống mới xuất hiện, nên số loài có xu hướng tăng.`,
        },
        {
          text: r`Hoạt động của nhóm loài ưu thế làm thay đổi môi trường là nguyên nhân bên trong của diễn thế.`,
          answer: true,
          explain: r`Loài ưu thế làm đổi đất, ánh sáng, độ ẩm, tạo điều kiện cho loài khác cạnh tranh thắng thế và thay thế chính nó.`,
        },
        {
          text: r`Lưới thức ăn ở quần xã đỉnh cực đơn giản hơn ở các quần xã trung gian.`,
          answer: false,
          explain: r`Quần xã đỉnh cực có nhiều loài, quan hệ dinh dưỡng chằng chịt, nên lưới thức ăn phức tạp hơn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho các giai đoạn của diễn thế nguyên sinh trên một bãi dung nham đã nguội: (1) cây bụi chiếm ưu thế; (2) địa y bám trên đá; (3) rừng cây gỗ; (4) cỏ mọc trên lớp đất mỏng. Viết số thứ tự các giai đoạn theo trình tự đúng thành một số có 4 chữ số.`,
      answer: "2413",
      steps: [
        r`Đầu tiên là sinh vật tiên phong trên đá trần: địa y (2).`,
        r`Lớp đất mỏng hình thành, cỏ mọc (4).`,
        r`Đất dày hơn, cây bụi thay thế cỏ (1).`,
        r`Cuối cùng là rừng cây gỗ (3). Trình tự: $2413$.`,
      ],
    },
  ],
};
