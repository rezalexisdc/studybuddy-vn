// Công nghệ 10 (Công nghiệp), chương 2: Hình chiếu trục đo (vuông góc đều, xiên góc cân).
// Mọi con số trong bài đã được tính lại bằng script riêng. Hình vẽ dựng theo p = q = r = 1, toạ độ tính bằng script.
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

export default {
  title: "Hình chiếu trục đo",
  goals: [
    r`Nêu được khái niệm hình chiếu trục đo, góc trục đo và hệ số biến dạng.`,
    r`Nhớ được thông số của hình chiếu trục đo vuông góc đều và xiên góc cân.`,
    r`Tính được độ dài cần vẽ theo mỗi trục và vẽ được hình chiếu trục đo của vật thể đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Hình chiếu trục đo là gì?" },
    {
      type: "text",
      text: r`Ba hình chiếu vuông góc cho kích thước chính xác nhưng khó hình dung vật. Hình chiếu trục đo vẽ vật thể trên một mặt phẳng mà vẫn thấy được cả ba chiều, giống như nhìn một khối hộp từ góc chéo. Nó thường được vẽ kèm ba hình chiếu để người đọc dễ tưởng tượng hình dạng vật.`,
    },
    {
      type: "text",
      text: r`Cách tạo: gắn vào vật một hệ trục toạ độ vuông góc $Oxyz$ theo ba chiều dài, rộng, cao. Chiếu vật cùng hệ trục lên một mặt phẳng hình chiếu bằng phép chiếu song song, với hướng chiếu không song song với trục nào. Ảnh của ba trục là $O'X'$, $O'Y'$, $O'Z'$, gọi là các trục đo.`,
    },
    {
      type: "key",
      title: "Hai thông số cơ bản",
      text: r`Góc trục đo: các góc $X'O'Y'$, $Y'O'Z'$, $X'O'Z'$. Hệ số biến dạng: tỉ số giữa độ dài hình chiếu của một đoạn trên trục đo và độ dài thật của đoạn đó trên trục toạ độ: $p$ theo trục $O'X'$, $q$ theo $O'Y'$, $r$ theo $O'Z'$. Độ dài cần vẽ = độ dài thật × hệ số biến dạng.`,
    },

    { type: "heading", text: "Hai loại hình chiếu trục đo thường dùng" },
    {
      type: "table",
      table: {
        head: ["Thông số", "Vuông góc đều", "Xiên góc cân"],
        rows: [
          ["Hướng chiếu", "Vuông góc với mặt phẳng hình chiếu", r`Xiên góc với mặt phẳng hình chiếu; mặt $xOz$ song song với mặt phẳng hình chiếu`],
          ["Góc trục đo", r`Ba góc đều bằng $120^\circ$`, r`$X'O'Z' = 90^\circ$, $X'O'Y' = Y'O'Z' = 135^\circ$`],
          ["Hệ số biến dạng (quy ước)", r`$p = q = r = 1$`, r`$p = r = 1$, $q = 0{,}5$`],
          ["Đường tròn", "Thành hình elip trên cả ba mặt", r`Giữ nguyên hình tròn trên mặt song song với $X'O'Z'$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Với vuông góc đều, hệ số biến dạng thật là khoảng $0{,}82$, nhưng để dễ vẽ người ta quy ước lấy bằng 1, tức là vẽ đúng kích thước thật theo cả ba trục (hình to hơn một chút nhưng hình dạng không đổi). Trục $O'Z'$ luôn vẽ thẳng đứng.`,
    },
    { type: "figure", svg: ISO, caption: "Hình chiếu trục đo vuông góc đều của khối bậc dài 60, rộng 40, cao 40, vẽ với p = q = r = 1." },

    { type: "heading", text: "Các bước vẽ" },
    {
      type: "list",
      items: [
        r`Chọn loại hình chiếu trục đo và vẽ ba trục đo $O'X'$, $O'Y'$, $O'Z'$ đúng góc.`,
        r`Vẽ hình hộp bao ngoài vật thể theo ba kích thước dài, rộng, cao (đã nhân với hệ số biến dạng).`,
        r`Vẽ các phần chi tiết bên trong hình hộp: cắt bỏ phần bậc, phần vát, vẽ lỗ, rãnh.`,
        r`Tẩy nét thừa, tô đậm các cạnh thấy. Hình chiếu trục đo thường không vẽ cạnh khuất.`,
      ],
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Một hộp dài 60 mm (theo trục $x$), rộng 40 mm (theo trục $y$), cao 30 mm (theo trục $z$). Tính độ dài cần vẽ theo mỗi trục đo khi vẽ hình chiếu trục đo xiên góc cân, tỉ lệ 1 : 1.`,
      steps: [
        r`Xiên góc cân có $p = r = 1$ và $q = 0{,}5$.`,
        r`Theo $O'X'$: $60 \times 1 = 60$ mm.`,
        r`Theo $O'Y'$: $40 \times 0{,}5 = 20$ mm.`,
        r`Theo $O'Z'$: $30 \times 1 = 30$ mm.`,
        r`Kết luận: vẽ 60 mm theo $O'X'$, 20 mm theo $O'Y'$ (nghiêng $45^\circ$ so với phương nằm ngang), 30 mm theo $O'Z'$.`,
      ],
    },
    {
      type: "example",
      q: r`Vẫn hộp trên nhưng vẽ hình chiếu trục đo vuông góc đều. Độ dài vẽ theo mỗi trục thay đổi thế nào?`,
      steps: [
        r`Vuông góc đều quy ước $p = q = r = 1$.`,
        r`Ba độ dài vẽ đúng bằng kích thước thật: 60 mm, 40 mm, 30 mm.`,
        r`So với xiên góc cân, chỉ chiều rộng thay đổi: từ 20 mm thành 40 mm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hình chiếu trục đo vuông góc đều, góc giữa hai trục đo bất kì bằng`,
      options: [r`$90^\circ$.`, r`$135^\circ$.`, r`$120^\circ$.`, r`$45^\circ$.`],
      answer: 2,
      explain: r`Ba trục đo của hình chiếu vuông góc đều chia đều $360^\circ$ thành ba góc bằng nhau: $360^\circ : 3 = 120^\circ$.`,
    },
    {
      kind: "choice",
      q: r`Trong hình chiếu trục đo xiên góc cân, hệ số biến dạng theo trục $O'Y'$ là`,
      options: [r`$q = 0{,}5$.`, r`$q = 1$.`, r`$q = 0{,}82$.`, r`$q = 2$.`],
      answer: 0,
      explain: r`Xiên góc cân có $p = r = 1$ và $q = 0{,}5$. Con số $0{,}82$ là hệ số thật của vuông góc đều.`,
    },
    {
      kind: "choice",
      q: r`Một tấm đế dài 80 mm, rộng 50 mm, dày 12 mm. Vẽ hình chiếu trục đo xiên góc cân, chiều rộng đặt theo trục $O'Y'$. Chiều rộng cần vẽ là`,
      options: [r`50 mm.`, r`100 mm.`, r`12 mm.`, r`25 mm.`],
      answer: 3,
      steps: [r`Chiều rộng nằm theo $O'Y'$, hệ số $q = 0{,}5$.`, r`$50 \times 0{,}5 = 25$ mm.`],
    },
    {
      kind: "tf",
      q: r`Vẽ hình chiếu trục đo của một khối trụ đặt đứng, đáy là hình tròn đường kính 40 mm.`,
      statements: [
        {
          text: r`Với hình chiếu trục đo vuông góc đều, đáy tròn của khối trụ được vẽ thành hình elip.`,
          answer: true,
          explain: r`Trong vuông góc đều, mọi đường tròn nằm trên mặt song song với các mặt toạ độ đều thành elip.`,
        },
        {
          text: r`Trục $O'Z'$ được vẽ nằm ngang.`,
          answer: false,
          explain: r`Trục $O'Z'$ biểu diễn chiều cao, luôn vẽ thẳng đứng.`,
        },
        {
          text: r`Nếu đặt khối trụ nằm ngang để đáy tròn song song với mặt $xOz$ rồi vẽ xiên góc cân, đáy vẫn là hình tròn đường kính 40 mm.`,
          answer: true,
          explain: r`Trong xiên góc cân, mặt $xOz$ song song với mặt phẳng hình chiếu và $p = r = 1$, nên hình tròn trên mặt đó giữ nguyên.`,
        },
        {
          text: r`Hình chiếu trục đo thường phải vẽ đầy đủ các cạnh khuất bằng nét đứt.`,
          answer: false,
          explain: r`Hình chiếu trục đo dùng để hình dung vật thể, thường chỉ vẽ cạnh thấy cho hình rõ ràng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`So với ba hình chiếu vuông góc, ưu điểm chính của hình chiếu trục đo là`,
      options: [
        r`thể hiện chính xác mọi kích thước mà không cần ghi số.`,
        r`giúp người đọc dễ hình dung hình dạng ba chiều của vật thể.`,
        r`không cần dùng thước khi vẽ.`,
        r`thay thế hoàn toàn bản vẽ chế tạo.`,
      ],
      answer: 1,
      explain: r`Hình chiếu trục đo cho thấy cả ba chiều trên một hình nên dễ hình dung. Muốn chế tạo vẫn cần các hình chiếu vuông góc có ghi kích thước.`,
    },
  ],
};
