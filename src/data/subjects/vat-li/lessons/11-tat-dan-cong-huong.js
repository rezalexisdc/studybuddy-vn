// Vật lí 11, chương 1: Dao động tắt dần, dao động cưỡng bức và hiện tượng cộng hưởng.
const r = String.raw;

export default {
  title: "Dao động tắt dần, dao động cưỡng bức và hiện tượng cộng hưởng",
  goals: [
    r`Nêu được dao động riêng, dao động tắt dần và nguyên nhân làm dao động tắt dần.`,
    r`Nêu được đặc điểm của dao động cưỡng bức.`,
    r`Nêu được điều kiện xảy ra cộng hưởng: tần số ngoại lực bằng tần số riêng $f = f_0$.`,
    r`Nêu được ví dụ về lợi ích và tác hại của dao động tắt dần và của cộng hưởng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Năm 1940, cây cầu treo Tacoma Narrows ở Mỹ bị gió thổi đung đưa ngày một mạnh rồi đổ sập, chỉ vài tháng sau khi khánh thành. Cũng hiện tượng đó giúp em đẩy xích đu cho bạn lên rất cao mà chỉ tốn chút sức. Bài này giải thích vì sao.`,
    },
    { type: "heading", text: "Dao động riêng và dao động tắt dần" },
    {
      type: "text",
      text: r`Khi kích thích một hệ rồi để nó tự dao động, hệ dao động với tần số riêng $f_0$, chỉ phụ thuộc vào cấu tạo của hệ. Ví dụ: con lắc lò xo có $f_0 = \dfrac{1}{2\pi}\sqrt{\dfrac{k}{m}}$. Trong thực tế luôn có lực cản của không khí, ma sát, nên dao động không kéo dài mãi.`,
    },
    {
      type: "key",
      title: "Dao động tắt dần",
      text: r`Dao động tắt dần là dao động có biên độ giảm dần theo thời gian. Nguyên nhân: lực cản của môi trường và lực ma sát sinh công âm, làm cơ năng của vật chuyển dần thành nhiệt năng. Lực cản càng lớn thì dao động tắt càng nhanh.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 165" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="85" x2="315" y2="85"/><line x1="40" y1="155" x2="40" y2="12"/><g stroke-width="1" stroke-dasharray="4 3"><polyline  points="40,25 46.6,28.5 53.2,31.8 59.9,34.9 66.5,37.8 73.1,40.6 79.8,43.2 86.4,45.6 93,47.9 99.6,50.1 106.2,52.1 112.9,54.1 119.5,55.9 126.1,57.6 132.8,59.2 139.4,60.7 146,62.1 152.6,63.4 159.2,64.7 165.9,65.9 172.5,67 179.1,68.1 185.8,69.1 192.4,70 199,70.9 205.6,71.7 212.2,72.5 218.9,73.2 225.5,73.9 232.1,74.5 238.8,75.1 245.4,75.7 252,76.3 258.6,76.8 265.2,77.3 271.9,77.7 278.5,78.1 285.1,78.5 291.8,78.9 298.4,79.3 305,79.6"/><polyline  points="40,145 46.6,141.5 53.2,138.2 59.9,135.1 66.5,132.2 73.1,129.4 79.8,126.8 86.4,124.4 93,122.1 99.6,119.9 106.2,117.9 112.9,115.9 119.5,114.1 126.1,112.4 132.8,110.8 139.4,109.3 146,107.9 152.6,106.6 159.2,105.3 165.9,104.1 172.5,103 179.1,101.9 185.8,100.9 192.4,100 199,99.1 205.6,98.3 212.2,97.5 218.9,96.8 225.5,96.1 232.1,95.5 238.8,94.9 245.4,94.3 252,93.7 258.6,93.2 265.2,92.7 271.9,92.3 278.5,91.9 285.1,91.5 291.8,91.1 298.4,90.7 305,90.4"/></g><polyline stroke="#38b6ff" stroke-width="2.4" points="40,25 41.7,27.2 43.3,31.8 45,38.5 46.6,47 48.3,56.9 49.9,67.7 51.6,78.9 53.2,90 54.9,100.6 56.6,110.2 58.2,118.5 59.9,125 61.5,129.7 63.2,132.3 64.8,132.9 66.5,131.3 68.2,127.8 69.8,122.6 71.5,116 73.1,108.2 74.8,99.7 76.4,90.7 78.1,81.8 79.8,73.3 81.4,65.6 83.1,58.9 84.7,53.5 86.4,49.7 88,47.4 89.7,46.8 91.3,47.9 93,50.5 94.7,54.6 96.3,59.8 98,65.9 99.6,72.7 101.3,79.8 102.9,86.9 104.6,93.7 106.2,99.9 107.9,105.3 109.6,109.7 111.2,112.9 112.9,114.8 114.5,115.4 116.2,114.7 117.8,112.7 119.5,109.6 121.2,105.5 122.8,100.7 124.5,95.3 126.1,89.7 127.8,84 129.4,78.6 131.1,73.6 132.8,69.2 134.4,65.6 136.1,63 137.7,61.3 139.4,60.8 141,61.3 142.7,62.7 144.3,65.1 146,68.3 147.7,72.1 149.3,76.3 151,80.8 152.6,85.3 154.3,89.7 155.9,93.8 157.6,97.3 159.2,100.2 160.9,102.4 162.6,103.8 164.2,104.3 165.9,104 167.5,102.9 169.2,101 170.8,98.6 172.5,95.6 174.2,92.2 175.8,88.7 177.5,85.1 179.1,81.6 180.8,78.3 182.4,75.4 184.1,73.1 185.8,71.3 187.4,70.1 189.1,69.6 190.7,69.8 192.4,70.6 194,72.1 195.7,74 197.3,76.3 199,79 200.7,81.8 202.3,84.7 204,87.5 205.6,90.1 207.3,92.4 208.9,94.3 210.6,95.8 212.2,96.8 213.9,97.2 215.6,97.1 217.2,96.5 218.9,95.4 220.5,93.9 222.2,92.1 223.8,90 225.5,87.8 227.2,85.5 228.8,83.2 230.5,81.1 232.1,79.3 233.8,77.7 235.4,76.5 237.1,75.7 238.8,75.3 240.4,75.3 242.1,75.8 243.7,76.6 245.4,77.8 247,79.2 248.7,80.9 250.3,82.6 252,84.5 253.7,86.2 255.3,87.9 257,89.4 258.6,90.7 260.3,91.7 261.9,92.4 263.6,92.7 265.2,92.7 266.9,92.4 268.6,91.8 270.2,90.9 271.9,89.7 273.5,88.4 275.2,87 276.8,85.6 278.5,84.1 280.2,82.8 281.8,81.6 283.5,80.5 285.1,79.7 286.8,79.1 288.4,78.9 290.1,78.8 291.8,79.1 293.4,79.5 295.1,80.3 296.7,81.1 298.4,82.2 300,83.3 301.7,84.4 303.3,85.6 305,86.7"/><g fill="currentColor" stroke="none"><path d="M322 85 l-10 -4.5 v9 z"/><path d="M40 5 l-4.5 10 h9 z"/><text x="312" y="105" font-size="12" text-anchor="end">t</text><text x="50" y="14" font-size="12" text-anchor="start">x</text></g></svg>`,
      caption: r`Đồ thị li độ của một dao động tắt dần: biên độ (đường nét đứt) giảm dần theo thời gian.`,
    },
    {
      type: "list",
      items: [
        r`Có lợi: bộ giảm xóc của ô tô, xe máy dùng lò xo kèm ống dầu nhớt. Khi xe qua ổ gà, khung xe dao động nhưng tắt rất nhanh, người ngồi đỡ bị xóc.`,
        r`Có lợi: cửa có tay co thuỷ lực đóng lại êm, không đập mạnh.`,
        r`Có hại: con lắc đồng hồ dao động tắt dần, nên đồng hồ phải có dây cót hoặc pin để bù lại năng lượng đã mất.`,
      ],
    },
    {
      type: "example",
      q: r`Một con lắc dao động tắt dần chậm. Sau mỗi chu kì, biên độ giảm $5\%$ so với biên độ ngay trước đó. Hỏi sau mỗi chu kì, cơ năng của con lắc giảm bao nhiêu phần trăm?`,
      steps: [
        r`Biên độ sau một chu kì: $A' = 0{,}95A$.`,
        r`Cơ năng tỉ lệ với bình phương biên độ: $\dfrac{W'}{W} = \left(\dfrac{A'}{A}\right)^2 = 0{,}95^2 = 0{,}9025$.`,
        r`Phần cơ năng mất đi: $1 - 0{,}9025 = 0{,}0975$.`,
        r`Cơ năng giảm khoảng $9{,}75\%$ sau mỗi chu kì.`,
      ],
    },
    { type: "heading", text: "Dao động cưỡng bức" },
    {
      type: "text",
      text: r`Muốn dao động không tắt, ta có thể tác dụng vào hệ một ngoại lực biến thiên tuần hoàn theo thời gian, gọi là lực cưỡng bức, có tần số $f$. Ví dụ: tay em đẩy xích đu theo nhịp, động cơ máy giặt rung làm cả vỏ máy rung theo.`,
    },
    {
      type: "key",
      title: "Đặc điểm của dao động cưỡng bức",
      text: r`Sau một giai đoạn chuyển tiếp ngắn, dao động cưỡng bức có biên độ không đổi và có tần số bằng tần số $f$ của lực cưỡng bức (không phải tần số riêng $f_0$). Biên độ dao động cưỡng bức phụ thuộc biên độ của lực cưỡng bức, lực cản của môi trường và độ chênh lệch giữa $f$ và $f_0$.`,
    },
    { type: "heading", text: "Hiện tượng cộng hưởng" },
    {
      type: "key",
      title: "Cộng hưởng",
      text: r`Cộng hưởng là hiện tượng biên độ dao động cưỡng bức tăng đến giá trị cực đại khi tần số của lực cưỡng bức bằng tần số riêng của hệ: $f = f_0$. Lực cản càng nhỏ thì biên độ cộng hưởng càng lớn, cộng hưởng càng rõ.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 180" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="160" x2="315" y2="160"/><line x1="40" y1="160" x2="40" y2="12"/><line x1="190" y1="25" x2="190" y2="160" stroke-width="1" stroke-dasharray="4 3"/><polyline stroke="#38b6ff" stroke-width="2.4" points="40,127.5 43,127.5 46,127.4 49,127.4 52,127.3 55,127.2 58,127 61,126.9 64,126.7 67,126.4 70,126.2 73,125.9 76,125.6 79,125.2 82,124.8 85,124.4 88,123.9 91,123.4 94,122.9 97,122.2 100,121.6 103,120.9 106,120.1 109,119.2 112,118.3 115,117.3 118,116.1 121,114.9 124,113.6 127,112.2 130,110.6 133,108.8 136,106.9 139,104.7 142,102.4 145,99.7 148,96.8 151,93.5 154,89.8 157,85.7 160,81.1 163,75.9 166,70.1 169,63.8 172,56.9 175,49.6 178,42.5 181,36.1 184,31.3 187,29 190,30 193,34.1 196,40.7 199,48.9 202,57.5 205,66.1 208,74.1 211,81.4 214,88 217,93.8 220,99 223,103.6 226,107.6 229,111.3 232,114.5 235,117.4 238,120 241,122.4 244,124.5 247,126.4 250,128.2 253,129.8 256,131.3 259,132.7 262,133.9 265,135.1 268,136.2 271,137.2 274,138.1 277,139 280,139.8 283,140.6 286,141.3 289,142 292,142.6 295,143.2 298,143.8 301,144.3 304,144.8 307,145.3 310,145.8"/><polyline stroke-width="2" points="40,127.5 43,127.5 46,127.5 49,127.4 52,127.4 55,127.3 58,127.2 61,127.1 64,126.9 67,126.8 70,126.6 73,126.4 76,126.2 79,126 82,125.7 85,125.5 88,125.2 91,124.9 94,124.6 97,124.2 100,123.8 103,123.5 106,123.1 109,122.6 112,122.2 115,121.8 118,121.3 121,120.8 124,120.3 127,119.9 130,119.4 133,118.9 136,118.4 139,117.9 142,117.5 145,117.1 148,116.7 151,116.4 154,116.1 157,115.9 160,115.7 163,115.7 166,115.7 169,115.8 172,116 175,116.4 178,116.8 181,117.3 184,117.9 187,118.6 190,119.4 193,120.2 196,121.1 199,122.1 202,123.1 205,124.1 208,125.1 211,126.1 214,127.2 217,128.2 220,129.2 223,130.2 226,131.2 229,132.1 232,133.1 235,134 238,134.8 241,135.7 244,136.5 247,137.2 250,138 253,138.7 256,139.4 259,140 262,140.6 265,141.2 268,141.8 271,142.4 274,142.9 277,143.4 280,143.9 283,144.4 286,144.8 289,145.2 292,145.6 295,146 298,146.4 301,146.8 304,147.1 307,147.5 310,147.8"/><g fill="currentColor" stroke="none"><path d="M322 160 l-10 -4.5 v9 z"/><path d="M40 5 l-4.5 10 h9 z"/><text x="190" y="176" font-size="12" text-anchor="middle">f₀</text><text x="312" y="176" font-size="12" text-anchor="end">f</text><text x="50" y="14" font-size="12" text-anchor="start">A</text><text x="206" y="40" font-size="11" text-anchor="start" fill="#38b6ff">lực cản nhỏ</text><text x="240" y="108" font-size="11" text-anchor="start">lực cản lớn</text></g></svg>`,
      caption: r`Biên độ dao động cưỡng bức A theo tần số f của ngoại lực. Lực cản nhỏ cho đỉnh cao và nhọn, nằm sát f = f₀; lực cản lớn cho đỉnh thấp, tù và hơi lệch về phía tần số nhỏ hơn f₀.`,
    },
    {
      type: "text",
      text: r`Khi $f = f_0$, ngoại lực luôn đẩy vật đúng lúc vật đang chuyển động cùng chiều với lực. Hệ nhận thêm năng lượng nhiều nhất, biên độ tăng cho đến khi phần năng lượng nhận vào bằng phần năng lượng mất đi do lực cản.`,
    },
    {
      type: "list",
      items: [
        r`Có lợi: hộp đàn ghi-ta, đàn bầu cộng hưởng với dây đàn, làm âm to hơn. Hộp cộng hưởng của âm thoa cũng làm âm thoa kêu to hơn nhiều.`,
        r`Có hại: cầu, nhà cao tầng, cánh máy bay có thể gãy nếu bị lực tuần hoàn (gió, động cơ, bước chân) có tần số gần tần số riêng. Vì vậy đoàn quân không được đi đều bước khi qua cầu.`,
      ],
    },
    {
      type: "example",
      q: r`Một xe ô tô chạy trên đường bê tông có các khe nối cách đều nhau $12\ \mathrm{m}$. Mỗi lần qua khe nối, xe bị xóc một cái. Khung xe trên bộ giảm xóc có chu kì dao động riêng $1{,}5\ \mathrm{s}$. Xe rung mạnh nhất khi chạy với tốc độ bao nhiêu?`,
      steps: [
        r`Các cú xóc là lực cưỡng bức tuần hoàn, chu kì bằng thời gian xe đi hết $12\ \mathrm{m}$: $T = \dfrac{12}{v}$.`,
        r`Xe rung mạnh nhất khi cộng hưởng: $T = T_0 = 1{,}5\ \mathrm{s}$.`,
        r`$v = \dfrac{12}{1{,}5} = 8\ \mathrm{m/s}$.`,
        r`Đổi: $v = 8 \cdot 3{,}6 = 28{,}8\ \mathrm{km/h}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Dao động tắt dần: biên độ giảm dần do lực cản, cơ năng chuyển thành nhiệt. Dao động cưỡng bức: tần số bằng tần số ngoại lực, biên độ không đổi sau giai đoạn chuyển tiếp. Cộng hưởng: biên độ cưỡng bức cực đại khi $f = f_0$; lực cản càng nhỏ, cộng hưởng càng rõ.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ dao động cưỡng bức có tần số bằng tần số riêng. Nó luôn có tần số của ngoại lực; chỉ khi cộng hưởng hai tần số mới bằng nhau.`,
        r`Lỗi hay gặp: nghĩ dao động tắt dần thì chu kì cũng giảm. Khi lực cản nhỏ, chu kì gần như không đổi, chỉ biên độ giảm.`,
        r`Lỗi hay gặp: cho rằng cộng hưởng lúc nào cũng có hại. Hộp đàn của nhạc cụ dùng chính cộng hưởng để làm âm to hơn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dao động tắt dần là dao động có`,
      options: [r`biên độ giảm dần theo thời gian.`, r`tần số tăng dần theo thời gian.`, r`cơ năng không đổi theo thời gian.`, r`biên độ không đổi nhưng tốc độ giảm dần.`],
      answer: 0,
      explain: r`Lực cản và ma sát làm cơ năng giảm dần, chuyển thành nhiệt năng. Cơ năng tỉ lệ với $A^2$ nên biên độ giảm dần.`,
    },
    {
      kind: "choice",
      q: r`Hiện tượng cộng hưởng xảy ra khi`,
      options: [
        r`lực cản của môi trường bằng 0.`,
        r`biên độ của ngoại lực lớn nhất.`,
        r`tần số của ngoại lực bằng tần số riêng của hệ.`,
        r`tần số của ngoại lực lớn hơn rất nhiều tần số riêng của hệ.`,
      ],
      answer: 2,
      explain: r`Biên độ dao động cưỡng bức cực đại khi $f = f_0$. Lực cản nhỏ chỉ làm cộng hưởng rõ hơn, không phải điều kiện để cộng hưởng xảy ra.`,
    },
    {
      kind: "tf",
      q: r`Xét dao động cưỡng bức của một hệ dưới tác dụng của ngoại lực biến thiên tuần hoàn.`,
      statements: [
        { text: r`Sau giai đoạn chuyển tiếp, tần số dao động của hệ bằng tần số của ngoại lực.`, answer: true, explain: r`Đây là đặc điểm của dao động cưỡng bức: hệ dao động theo nhịp của ngoại lực.` },
        { text: r`Biên độ dao động cưỡng bức không phụ thuộc vào biên độ của ngoại lực.`, answer: false, explain: r`Ngoại lực càng mạnh thì biên độ dao động cưỡng bức càng lớn.` },
        { text: r`Lực cản của môi trường càng nhỏ thì biên độ khi cộng hưởng càng lớn.`, answer: true, explain: r`Lực cản nhỏ, năng lượng mất đi ít, nên đỉnh cộng hưởng cao và nhọn.` },
        { text: r`Bộ giảm xóc của ô tô là một ứng dụng của hiện tượng cộng hưởng.`, answer: false, explain: r`Bộ giảm xóc làm dao động của khung xe tắt nhanh: đó là ứng dụng của dao động tắt dần.` },
      ],
    },
    {
      kind: "short",
      q: r`Một con lắc lò xo gồm vật $100\ \mathrm{g}$ và lò xo có độ cứng $40\ \mathrm{N/m}$ chịu tác dụng của ngoại lực tuần hoàn có tần số thay đổi được. Biên độ dao động lớn nhất khi tần số ngoại lực bằng bao nhiêu héc? (Lấy $\pi \approx 3{,}14$, làm tròn đến hàng phần mười.)`,
      answer: "3,2",
      steps: [
        r`Biên độ lớn nhất khi cộng hưởng: $f = f_0$.`,
        r`$\omega_0 = \sqrt{\dfrac{k}{m}} = \sqrt{\dfrac{40}{0{,}1}} = 20\ \mathrm{rad/s}$.`,
        r`$f_0 = \dfrac{\omega_0}{2\pi} = \dfrac{20}{6{,}28} \approx 3{,}18\ \mathrm{Hz}$.`,
        r`Làm tròn: $f \approx 3{,}2\ \mathrm{Hz}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một người xách xô nước đi trên đường, mỗi bước dài $60\ \mathrm{cm}$. Nước trong xô có chu kì dao động riêng $0{,}8\ \mathrm{s}$. Nước trong xô sóng sánh mạnh nhất khi người đó đi với tốc độ bao nhiêu km/h? (Làm tròn đến hàng phần mười.)`,
      answer: "2,7",
      steps: [
        r`Mỗi bước chân tác dụng một lực lên xô, chu kì của lực bằng thời gian đi một bước.`,
        r`Cộng hưởng khi thời gian một bước bằng $T_0 = 0{,}8\ \mathrm{s}$.`,
        r`$v = \dfrac{0{,}6}{0{,}8} = 0{,}75\ \mathrm{m/s}$.`,
        r`Đổi: $v = 0{,}75 \cdot 3{,}6 = 2{,}7\ \mathrm{km/h}$.`,
      ],
    },
  ],
};
