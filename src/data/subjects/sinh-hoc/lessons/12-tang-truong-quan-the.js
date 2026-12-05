// Sinh học 12, chương 6 (Môi trường và sinh thái học quần thể): Tăng trưởng và biến động số lượng cá thể của quần thể.
const r = String.raw;

const growthCurves = `<svg viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="50" y1="180" x2="348" y2="180" stroke-width="1.5"/>
<line x1="50" y1="180" x2="50" y2="14" stroke-width="1.5"/>
<line x1="50" y1="60" x2="345" y2="60" stroke-width="1" stroke-dasharray="2 3"/>
<line x1="50" y1="120" x2="144.9" y2="120" stroke-width="1" stroke-dasharray="2 3"/>
<polyline fill="none" stroke-width="2" stroke-dasharray="7 4" points="50,174 52.6,173.5 55.3,172.9 57.9,172.3 60.6,171.7 63.2,171 65.9,170.2 68.5,169.3 71.2,168.4 73.8,167.4 76.4,166.4 79.1,165.2 81.7,163.9 84.4,162.6 87,161.1 89.7,159.4 92.3,157.7 95,155.8 97.6,153.7 100.3,151.5 102.9,149 105.5,146.4 108.2,143.5 110.8,140.4 113.5,137 116.1,133.3 118.8,129.3 121.4,125 124.1,120.3 126.7,115.1 129.3,109.6 132,103.6 134.6,97 137.3,89.9 139.9,82.2 142.6,73.9 145.2,64.8 147.9,54.9 150.5,44.2 153.2,32.6 155.8,20"/>
<polyline fill="none" stroke-width="2" points="50,174 53.6,173.3 57.3,172.6 60.9,171.8 64.5,170.9 68.1,169.9 71.8,168.8 75.4,167.6 79,166.2 82.6,164.8 86.3,163.3 89.9,161.6 93.5,159.7 97.1,157.8 100.8,155.7 104.4,153.4 108,151 111.6,148.5 115.3,145.8 118.9,143 122.5,140 126.1,137 129.8,133.8 133.4,130.6 137,127.3 140.6,124 144.3,120.6 147.9,117.2 151.5,113.9 155.1,110.5 158.8,107.3 162.4,104.1 166,101 169.6,98 173.3,95.2 176.9,92.4 180.5,89.8 184.1,87.4 187.8,85.1 191.4,82.9 195,80.9 198.6,79 202.3,77.3 205.9,75.7 209.5,74.2 213.1,72.9 216.8,71.6 220.4,70.5 224,69.5 227.6,68.5 231.3,67.7 234.9,66.9 238.5,66.2 242.1,65.6 245.8,65 249.4,64.5 253,64 256.6,63.6 260.3,63.3 263.9,62.9 267.5,62.6 271.1,62.3 274.8,62.1 278.4,61.9 282,61.7 285.6,61.5 289.3,61.3 292.9,61.2 296.5,61.1 300.1,61 303.8,60.9 307.4,60.8 311,60.7 314.6,60.6 318.3,60.6 321.9,60.5 325.5,60.4 329.1,60.4 332.8,60.4 336.4,60.3 340,60.3"/>
<circle cx="144.9" cy="120" r="3.5" stroke="none"/>
<g stroke="none"><text x="44" y="64" text-anchor="end">K</text><text x="44" y="124" text-anchor="end">K/2</text><text x="163.8" y="28">Kiểu chữ J</text><text x="250" y="80">Kiểu chữ S</text><text x="153.9" y="128">điểm uốn</text><text x="199" y="200" text-anchor="middle">Thời gian</text></g>
<text x="14" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 14 100)">Số cá thể</text>
</svg>`; // SVG:JS

const deerGraph = `<svg viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="50" y1="180" x2="345" y2="180" stroke-width="1.5"/>
<line x1="50" y1="180" x2="50" y2="15" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="50" y1="142.5" x2="340" y2="142.5"/><line x1="50" y1="105" x2="340" y2="105"/><line x1="50" y1="67.5" x2="340" y2="67.5"/><line x1="50" y1="30" x2="340" y2="30"/></g>
<g stroke="none" text-anchor="end"><text x="44" y="184">0</text><text x="44" y="146.5">40</text><text x="44" y="109">80</text><text x="44" y="71.5">120</text><text x="44" y="34">160</text></g>
<g stroke="none" text-anchor="middle"><text x="50" y="196">0</text><text x="81" y="196">1</text><text x="112" y="196">2</text><text x="143" y="196">3</text><text x="174" y="196">4</text><text x="205" y="196">5</text><text x="236" y="196">6</text><text x="267" y="196">7</text><text x="298" y="196">8</text><text x="329" y="196">9</text><text x="195" y="212">Năm</text></g>
<text x="12" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 12 100)">Số cá thể</text>
<polyline fill="none" stroke-width="2" points="50,170.6 81,161.3 112,144.4 143,116.3 174,81.6 205,52.5 236,37.5 267,31.9 298,30 329,30"/>
<g stroke="none"><circle cx="50" cy="170.6" r="3.5"/><circle cx="81" cy="161.3" r="3.5"/><circle cx="112" cy="144.4" r="3.5"/><circle cx="143" cy="116.3" r="3.5"/><circle cx="174" cy="81.6" r="3.5"/><circle cx="205" cy="52.5" r="3.5"/><circle cx="236" cy="37.5" r="3.5"/><circle cx="267" cy="31.9" r="3.5"/><circle cx="298" cy="30" r="3.5"/><circle cx="329" cy="30" r="3.5"/></g>
</svg>`; // SVG:DEER

const cycleGraph = `<svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="45" y1="175" x2="348" y2="175" stroke-width="1.5"/>
<line x1="45" y1="175" x2="45" y2="20" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="94" y1="175" x2="94" y2="25"/><line x1="143" y1="175" x2="143" y2="25"/><line x1="192" y1="175" x2="192" y2="25"/><line x1="241" y1="175" x2="241" y2="25"/><line x1="290" y1="175" x2="290" y2="25"/><line x1="339" y1="175" x2="339" y2="25"/><line x1="45" y1="127" x2="339" y2="127"/><line x1="45" y1="79" x2="339" y2="79"/><line x1="45" y1="31" x2="339" y2="31"/></g>
<g stroke="none" text-anchor="end"><text x="39" y="179">0</text><text x="39" y="131">40</text><text x="39" y="83">80</text><text x="39" y="35">120</text></g>
<g stroke="none" text-anchor="middle"><text x="45" y="191">0</text><text x="94" y="191">5</text><text x="143" y="191">10</text><text x="192" y="191">15</text><text x="241" y="191">20</text><text x="290" y="191">25</text><text x="339" y="191">30</text><text x="195" y="206">Năm thứ</text></g>
<text x="12" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 12 100)">Số cá thể (nghìn)</text>
<polyline fill="none" stroke-width="2" points="45,163 47.5,162.3 49.9,160.1 52.4,156.5 54.8,151.5 57.3,145.4 59.7,138.3 62.2,130.2 64.6,121.5 67.1,112.4 69.5,103 72,93.6 74.4,84.5 76.9,75.8 79.3,67.7 81.8,60.6 84.2,54.5 86.7,49.5 89.1,45.9 91.6,43.7 94,43 96.5,43.7 98.9,45.9 101.4,49.5 103.8,54.5 106.3,60.6 108.7,67.7 111.2,75.8 113.6,84.5 116.1,93.6 118.5,103 121,112.4 123.4,121.5 125.9,130.2 128.3,138.3 130.8,145.4 133.2,151.5 135.7,156.5 138.1,160.1 140.6,162.3 143,163 145.5,162.3 147.9,160.1 150.4,156.5 152.8,151.5 155.3,145.4 157.7,138.3 160.2,130.2 162.6,121.5 165.1,112.4 167.5,103 170,93.6 172.4,84.5 174.9,75.8 177.3,67.7 179.8,60.6 182.2,54.5 184.7,49.5 187.1,45.9 189.6,43.7 192,43 194.5,43.7 196.9,45.9 199.4,49.5 201.8,54.5 204.3,60.6 206.7,67.7 209.2,75.8 211.6,84.5 214.1,93.6 216.5,103 219,112.4 221.4,121.5 223.9,130.2 226.3,138.3 228.8,145.4 231.2,151.5 233.7,156.5 236.1,160.1 238.6,162.3 241,163 243.5,162.3 245.9,160.1 248.4,156.5 250.8,151.5 253.3,145.4 255.7,138.3 258.2,130.2 260.6,121.5 263.1,112.4 265.5,103 268,93.6 270.4,84.5 272.9,75.8 275.3,67.7 277.8,60.6 280.2,54.5 282.7,49.5 285.1,45.9 287.6,43.7 290,43 292.5,43.7 294.9,45.9 297.4,49.5 299.8,54.5 302.3,60.6 304.7,67.7 307.2,75.8 309.6,84.5 312.1,93.6 314.5,103 317,112.4 319.4,121.5 321.9,130.2 324.3,138.3 326.8,145.4 329.2,151.5 331.7,156.5 334.1,160.1 336.6,162.3 339,163"/>
<polyline fill="none" stroke-width="2" stroke-dasharray="6 4" points="45,139 47.5,142.8 49.9,146.4 52.4,149.9 54.8,153.1 57.3,156 59.7,158.4 62.2,160.4 64.6,161.8 67.1,162.7 69.5,163 72,162.7 74.4,161.8 76.9,160.4 79.3,158.4 81.8,156 84.2,153.1 86.7,149.9 89.1,146.4 91.6,142.8 94,139 96.5,135.2 98.9,131.6 101.4,128.1 103.8,124.9 106.3,122 108.7,119.6 111.2,117.6 113.6,116.2 116.1,115.3 118.5,115 121,115.3 123.4,116.2 125.9,117.6 128.3,119.6 130.8,122 133.2,124.9 135.7,128.1 138.1,131.6 140.6,135.2 143,139 145.5,142.8 147.9,146.4 150.4,149.9 152.8,153.1 155.3,156 157.7,158.4 160.2,160.4 162.6,161.8 165.1,162.7 167.5,163 170,162.7 172.4,161.8 174.9,160.4 177.3,158.4 179.8,156 182.2,153.1 184.7,149.9 187.1,146.4 189.6,142.8 192,139 194.5,135.2 196.9,131.6 199.4,128.1 201.8,124.9 204.3,122 206.7,119.6 209.2,117.6 211.6,116.2 214.1,115.3 216.5,115 219,115.3 221.4,116.2 223.9,117.6 226.3,119.6 228.8,122 231.2,124.9 233.7,128.1 236.1,131.6 238.6,135.2 241,139 243.5,142.8 245.9,146.4 248.4,149.9 250.8,153.1 253.3,156 255.7,158.4 258.2,160.4 260.6,161.8 263.1,162.7 265.5,163 268,162.7 270.4,161.8 272.9,160.4 275.3,158.4 277.8,156 280.2,153.1 282.7,149.9 285.1,146.4 287.6,142.8 290,139 292.5,135.2 294.9,131.6 297.4,128.1 299.8,124.9 302.3,122 304.7,119.6 307.2,117.6 309.6,116.2 312.1,115.3 314.5,115 317,115.3 319.4,116.2 321.9,117.6 324.3,119.6 326.8,122 329.2,124.9 331.7,128.1 334.1,131.6 336.6,135.2 339,139"/>
<g stroke-width="2"><line x1="70" y1="218" x2="100" y2="218"/><line x1="200" y1="218" x2="230" y2="218" stroke-dasharray="6 4"/></g>
<g stroke="none"><text x="106" y="222">Thỏ</text><text x="236" y="222">Mèo rừng</text></g>
</svg>`; // SVG:CYCLE

export default {
  title: "Tăng trưởng và biến động số lượng cá thể của quần thể",
  goals: [
    r`Tính được kích thước và tốc độ tăng trưởng của quần thể từ mức sinh sản, tử vong, nhập cư, xuất cư.`,
    r`Phân biệt được tăng trưởng theo tiềm năng sinh học (chữ J) với tăng trưởng trong môi trường có giới hạn (chữ S) và đọc được sức chứa của môi trường trên đồ thị.`,
    r`Phân biệt được biến động theo chu kì và không theo chu kì, giải thích được cách quần thể tự điều chỉnh số lượng.`,
    r`Nêu được đặc điểm tăng trưởng của quần thể người và vài ứng dụng trong sản xuất, bảo tồn.`,
  ],
  blocks: [
    { type: "heading", text: "Bốn yếu tố làm thay đổi kích thước quần thể" },
    {
      type: "text",
      text: r`Số cá thể của quần thể tăng thêm nhờ sinh sản và nhập cư, giảm đi do tử vong và xuất cư. Muốn biết quần thể tăng hay giảm, chỉ cần so hai nhóm này với nhau.`,
    },
    {
      type: "list",
      items: [
        r`Mức sinh sản: số cá thể được sinh ra trong một đơn vị thời gian.`,
        r`Mức tử vong: số cá thể chết đi trong một đơn vị thời gian.`,
        r`Nhập cư: cá thể từ nơi khác chuyển đến sống trong quần thể.`,
        r`Xuất cư: cá thể rời quần thể đến nơi khác sống.`,
      ],
    },
    {
      type: "key",
      title: "Công thức tính",
      text: r`Gọi $N_0$ là số cá thể ban đầu, $B$ là số sinh ra, $D$ là số chết, $I$ là số nhập cư, $E$ là số xuất cư trong một khoảng thời gian. Khi đó $N_t = N_0 + B - D + I - E$. Nếu đề cho theo tỉ lệ phần trăm so với $N_0$ thì tốc độ tăng trưởng là $r = (b - d) + (i - e)$ và $N_t = N_0 \times (1 + r)$.`,
    },
    {
      type: "example",
      q: r`Đầu năm, một quần thể chim trên hòn đảo rộng $50$ ha có $2\,000$ cá thể. Trong năm, tỉ lệ sinh sản là $12\%$, tỉ lệ tử vong là $8\%$, tỉ lệ nhập cư là $3\%$, tỉ lệ xuất cư là $2\%$ (đều tính so với số cá thể đầu năm). Tính số cá thể và mật độ của quần thể vào cuối năm.`,
      steps: [
        r`Tốc độ tăng trưởng trong năm: $r = (12\% - 8\%) + (3\% - 2\%) = 5\%$.`,
        r`Số cá thể tăng thêm: $2\,000 \times 5\% = 100$ cá thể.`,
        r`Số cá thể cuối năm: $2\,000 + 100 = 2\,100$ cá thể.`,
        r`Mật độ cuối năm: $\dfrac{2\,100}{50} = 42$ cá thể/ha (đầu năm là $40$ cá thể/ha).`,
        r`Vậy cuối năm quần thể có $2\,100$ cá thể, mật độ $42$ cá thể/ha.`,
      ],
    },

    { type: "heading", text: "Hai kiểu tăng trưởng của quần thể" },
    {
      type: "text",
      text: r`Nếu nguồn sống dồi dào, không gian rộng, không có kẻ thù và dịch bệnh, quần thể sinh sản hết khả năng của loài. Số cá thể tăng ngày càng nhanh, đường biểu diễn có dạng chữ J. Đó là tăng trưởng theo tiềm năng sinh học.`,
    },
    {
      type: "text",
      text: r`Trong thực tế, nguồn sống có hạn. Khi quần thể đông lên, thức ăn và nơi ở thiếu dần, cạnh tranh tăng, sinh sản giảm, tử vong tăng. Quần thể tăng chậm lại rồi dừng ở quanh một mức gọi là sức chứa của môi trường, kí hiệu $K$. Đường biểu diễn có dạng chữ S.`,
    },
    {
      type: "figure",
      svg: growthCurves,
      caption: r`Nét đứt: tăng trưởng theo tiềm năng sinh học (chữ J). Nét liền: tăng trưởng trong môi trường có nguồn sống giới hạn (chữ S). Ở đường chữ S, quần thể tăng nhanh nhất tại điểm uốn, khi số cá thể khoảng $\dfrac{K}{2}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Theo tiềm năng sinh học", "Trong môi trường có giới hạn"],
        rows: [
          ["Điều kiện", "Nguồn sống không giới hạn, môi trường hoàn toàn thuận lợi", "Nguồn sống có hạn, có cạnh tranh, kẻ thù, dịch bệnh"],
          ["Đường cong", "Chữ J", "Chữ S"],
          ["Số cá thể", "Tăng liên tục, ngày càng nhanh", r`Tăng chậm, rồi nhanh, rồi chậm lại và cân bằng quanh $K$`],
          ["Gặp ở đâu?", "Thời gian ngắn: vi khuẩn mới cấy vào môi trường giàu dinh dưỡng, loài mới đến nơi ở mới", "Hầu hết quần thể trong tự nhiên"],
        ],
      },
    },
    {
      type: "key",
      title: "Sức chứa của môi trường",
      text: r`Sức chứa của môi trường ($K$) là số cá thể lớn nhất của quần thể mà môi trường có thể nuôi sống lâu dài. Khi số cá thể còn xa $K$, quần thể tăng nhanh. Càng gần $K$, quần thể tăng càng chậm. Vượt quá $K$, số cá thể sẽ giảm xuống.`,
    },
    {
      type: "example",
      q: r`Người ta thả $10$ con hươu vào một khu bảo tồn và đếm số hươu vào cuối mỗi năm (số liệu giả định). Kết quả cho trong bảng và đồ thị. Xác định kiểu tăng trưởng, sức chứa của môi trường và khoảng thời gian quần thể tăng nhanh nhất.`,
      table: {
        head: ["Năm", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
        rows: [["Số hươu", "10", "20", "38", "68", "105", "136", "152", "158", "160", "160"]],
      },
      figure: deerGraph,
      steps: [
        r`Nhìn hình dạng đồ thị: lúc đầu tăng chậm, giữa tăng nhanh, cuối đi ngang. Đây là đường chữ S, tăng trưởng trong môi trường có giới hạn.`,
        r`Từ năm 8, số hươu dừng ở $160$ con. Vậy sức chứa của môi trường là $K \approx 160$ con.`,
        r`Tính số hươu tăng thêm mỗi năm: $10$, $18$, $30$, $37$, $31$, $16$, $6$, $2$, $0$.`,
        r`Mức tăng lớn nhất là $37$ con, từ năm 3 đến năm 4 ($68 \to 105$).`,
        r`Trong năm đó số hươu đi qua mức $\dfrac{K}{2} = 80$ con, đúng với quy luật: đường chữ S dốc nhất quanh $\dfrac{K}{2}$.`,
        r`Kết luận: tăng trưởng kiểu chữ S, $K \approx 160$ con, tăng nhanh nhất từ năm 3 đến năm 4.`,
      ],
    },

    { type: "heading", text: "Đường cong sống sót" },
    {
      type: "text",
      text: r`Mức tử vong không giống nhau ở mọi lứa tuổi. Đường cong sống sót cho biết trong một lứa cá thể cùng sinh ra, còn lại bao nhiêu cá thể sống đến từng độ tuổi. Có ba kiểu chính.`,
    },
    {
      type: "table",
      table: {
        head: ["Kiểu", "Tử vong chủ yếu ở", "Đặc điểm sinh sản", "Ví dụ"],
        rows: [
          ["I", "Tuổi già", "Đẻ ít, chăm sóc con tốt", "Người, voi và nhiều loài thú lớn"],
          ["II", "Đều ở mọi lứa tuổi", "Trung gian", "Một số loài chim, thằn lằn"],
          ["III", "Giai đoạn còn non", "Đẻ rất nhiều, hầu như không chăm sóc con", "Cá, hàu, nhiều loài côn trùng"],
        ],
      },
    },

    { type: "heading", text: "Biến động số lượng cá thể" },
    {
      type: "text",
      text: r`Số cá thể của quần thể luôn tăng giảm quanh mức cân bằng. Sự tăng giảm đó gọi là biến động số lượng cá thể. Có hai kiểu.`,
    },
    {
      type: "list",
      items: [
        r`Biến động theo chu kì: lặp lại đều đặn theo ngày đêm, theo mùa, theo năm hoặc nhiều năm. Ví dụ: muỗi nhiều vào mùa hè, ếch nhái nhiều vào mùa mưa. Thỏ rừng và mèo rừng ở Canada cùng tăng giảm với chu kì khoảng 9 đến 10 năm.`,
        r`Biến động không theo chu kì: tăng hoặc giảm đột ngột do các tác động bất thường như bão, lũ lụt, cháy rừng, rét hại, dịch bệnh, ô nhiễm, khai thác quá mức. Ví dụ: số bò sát và ếch nhái giảm mạnh sau một đợt rét hại kéo dài.`,
      ],
    },
    {
      type: "key",
      title: "Quần thể tự điều chỉnh số lượng",
      text: r`Khi mật độ quá cao: cạnh tranh gay gắt, thiếu thức ăn và nơi ở, dịch bệnh dễ lây, nên sinh sản giảm, tử vong và xuất cư tăng, số cá thể giảm xuống. Khi mật độ thấp và nguồn sống dồi dào thì ngược lại: sinh sản tăng, tử vong giảm, nhập cư tăng, số cá thể tăng lên. Nhờ vậy quần thể giữ được trạng thái cân bằng, phù hợp với sức chứa của môi trường.`,
    },

    { type: "heading", text: "Quần thể người và ứng dụng" },
    {
      type: "text",
      text: r`Dân số thế giới tăng chậm trong suốt thời gian dài, rồi tăng rất nhanh trong vài thế kỉ gần đây: khoảng $1$ tỉ người vào đầu thế kỉ 19 và $8$ tỉ người vào năm 2022. Nguyên nhân chính là tiến bộ về y tế, lương thực và điều kiện sống làm mức tử vong giảm mạnh, nhất là ở trẻ em, trong khi mức sinh giảm chậm hơn.`,
    },
    {
      type: "text",
      text: r`Dân số tăng quá nhanh gây sức ép lên tài nguyên, môi trường, việc làm, y tế và giáo dục. Vì vậy mỗi nước cần chính sách dân số phù hợp để phát triển bền vững.`,
    },
    {
      type: "list",
      items: [
        r`Chăn nuôi, trồng trọt: nuôi trồng ở mật độ vừa phải để giảm cạnh tranh, cho năng suất cao.`,
        r`Khai thác thuỷ sản, lâm sản: chỉ khai thác ở mức quần thể kịp phục hồi, không đánh bắt cá thể còn non.`,
        r`Phòng trừ sinh vật gây hại: theo dõi biến động số lượng để dự báo và ngăn dịch sâu, chuột trước khi bùng phát.`,
        r`Bảo tồn: giữ kích thước quần thể loài quý hiếm trên mức tối thiểu, bảo vệ nơi sống để giữ sức chứa của môi trường.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Tốc độ tăng trưởng phải tính đủ bốn yếu tố. Quên nhập cư và xuất cư là lỗi hay gặp nhất khi làm câu trả lời ngắn.`,
        r`$K$ không phải là số cá thể mà quần thể không bao giờ vượt qua. Quần thể có thể vượt $K$ trong thời gian ngắn rồi giảm xuống.`,
        r`Trên đường chữ S, quần thể tăng nhanh nhất ở khoảng $\dfrac{K}{2}$, không phải khi số cá thể lớn nhất. Gần $K$ thì mức tăng gần bằng $0$.`,
        r`Biến động theo mùa (muỗi tăng mỗi mùa hè) là có chu kì. Giảm mạnh sau một trận cháy rừng là không theo chu kì.`,
        r`Trong đề thi, phần này thường cho bảng hoặc đồ thị số cá thể theo thời gian và hỏi: kiểu tăng trưởng, sức chứa, giai đoạn tăng nhanh nhất, số cá thể sau một năm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi mật độ cá thể của một quần thể động vật tăng quá cao so với sức chứa của môi trường, hiện tượng nào sau đây thường xảy ra?`,
      options: [
        r`Mức sinh sản tăng, mức tử vong giảm.`,
        r`Các cá thể hỗ trợ nhau nhiều hơn nên nguồn sống tăng lên.`,
        r`Mức nhập cư tăng, mức xuất cư giảm.`,
        r`Cạnh tranh cùng loài tăng, mức tử vong và xuất cư tăng.`,
      ],
      answer: 3,
      explain: r`Mật độ quá cao làm thiếu thức ăn và nơi ở, cạnh tranh gay gắt, dịch bệnh dễ lây. Vì thế sinh sản giảm, tử vong và xuất cư tăng, kéo số cá thể giảm về mức cân bằng. Các phương án còn lại mô tả điều xảy ra khi mật độ thấp, hoặc không đúng.`,
    },
    {
      kind: "choice",
      q: r`Một loài hàu mỗi lần sinh sản đẻ hàng triệu trứng và không chăm sóc con. Hầu hết ấu trùng chết trong những ngày đầu, số ít sống sót thì sống được nhiều năm. Đường cong sống sót của loài này thuộc`,
      options: [
        r`kiểu III: tử vong rất cao ở giai đoạn còn non.`,
        r`kiểu I: tử vong chủ yếu ở tuổi già.`,
        r`kiểu II: tử vong đều ở mọi lứa tuổi.`,
        r`kiểu chữ J: số cá thể tăng ngày càng nhanh.`,
      ],
      answer: 0,
      explain: r`Đẻ rất nhiều, không chăm con, phần lớn chết khi còn non là đặc điểm của đường cong sống sót kiểu III. Kiểu I gặp ở loài đẻ ít và chăm con tốt như người, voi. Chữ J là tên một kiểu tăng trưởng, không phải đường cong sống sót.`,
    },
    {
      kind: "short",
      q: r`Đầu năm, một quần thể sóc trong khu rừng có $1\,500$ cá thể. Trong năm, tỉ lệ sinh sản là $20\%$, tỉ lệ tử vong là $12\%$, tỉ lệ nhập cư là $2\%$, tỉ lệ xuất cư là $4\%$ (đều tính so với số cá thể đầu năm). Cuối năm quần thể có bao nhiêu cá thể?`,
      answer: "1590",
      steps: [
        r`Tăng do sinh sản và tử vong: $20\% - 12\% = 8\%$.`,
        r`Thay đổi do di cư: $2\% - 4\% = -2\%$ (xuất cư nhiều hơn nhập cư).`,
        r`Tốc độ tăng trưởng: $r = 8\% - 2\% = 6\%$.`,
        r`Số cá thể tăng thêm: $1\,500 \times 6\% = 90$.`,
        r`Số cá thể cuối năm: $1\,500 + 90 = 1\,590$. Đáp số: $1590$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Hai quần thể A và B của cùng một loài động vật phù du được nuôi trong hai bể khác nhau, ban đầu mỗi bể có $50$ cá thể. Số cá thể đếm được sau mỗi tuần cho trong bảng (số liệu giả định).`,
      table: {
        head: ["Tuần", "0", "1", "2", "3", "4", "5"],
        rows: [
          ["Quần thể A", "50", "100", "200", "400", "800", "1600"],
          ["Quần thể B", "50", "95", "160", "190", "200", "200"],
        ],
      },
      statements: [
        {
          text: r`Quần thể B tăng nhanh nhất trong khoảng từ tuần 4 đến tuần 5.`,
          answer: false,
          steps: [
            r`Tính số cá thể tăng thêm mỗi tuần của B: $45$, $65$, $30$, $10$, $0$.`,
            r`Mức tăng lớn nhất là $65$ cá thể, từ tuần 1 đến tuần 2.`,
            r`Từ tuần 4 đến tuần 5 quần thể B không tăng ($200 \to 200$). Phát biểu sai.`,
          ],
        },
        {
          text: r`Trong 5 tuần đầu, quần thể A tăng trưởng theo kiểu chữ J.`,
          answer: true,
          explain: r`Mỗi tuần số cá thể của A gấp đôi tuần trước ($50$, $100$, $200$, $400$, $800$, $1\,600$): tăng ngày càng nhanh, chưa có dấu hiệu chậm lại. Đó là tăng trưởng theo tiềm năng sinh học, đường cong chữ J.`,
        },
        {
          text: r`Sức chứa của bể nuôi quần thể B vào khoảng $200$ cá thể.`,
          answer: true,
          explain: r`Số cá thể của B tăng chậm dần rồi dừng ở $200$ từ tuần 4. Mức mà quần thể cân bằng chính là sức chứa của môi trường.`,
        },
        {
          text: r`Nếu tiếp tục nuôi trong bể đó, quần thể A sẽ tăng mãi theo kiểu này.`,
          answer: false,
          explain: r`Bể nuôi có thể tích và lượng thức ăn giới hạn. Khi quần thể quá đông, nguồn sống thiếu, chất thải tích tụ, nên A sẽ tăng chậm lại rồi dừng hoặc giảm. Tăng trưởng chữ J chỉ kéo dài trong thời gian ngắn.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Đồ thị dưới đây biểu diễn số lượng thỏ (nét liền) và mèo rừng (nét đứt) ở một vùng trong $30$ năm (số liệu giả định). Mèo rừng ăn thịt thỏ.`,
      figure: cycleGraph,
      statements: [
        {
          text: r`Số lượng thỏ biến động theo chu kì khoảng $10$ năm.`,
          answer: true,
          explain: r`Số thỏ đạt đỉnh ở các năm thứ $5$, $15$ và $25$. Hai đỉnh liên tiếp cách nhau $10$ năm.`,
        },
        {
          text: r`Số lượng mèo rừng đạt đỉnh trước khi số lượng thỏ đạt đỉnh.`,
          answer: false,
          explain: r`Trên đồ thị, mỗi đỉnh của mèo rừng nằm sau đỉnh của thỏ vài năm. Thỏ nhiều lên trước, mèo rừng có nhiều thức ăn nên tăng theo sau.`,
        },
        {
          text: r`Đây là kiểu biến động số lượng không theo chu kì.`,
          answer: false,
          explain: r`Số lượng của cả hai loài tăng giảm lặp lại đều đặn sau mỗi $10$ năm, nên là biến động theo chu kì (chu kì nhiều năm).`,
        },
        {
          text: r`Khi số thỏ giảm mạnh, mèo rừng thiếu thức ăn, và đó là một nguyên nhân làm số mèo rừng giảm sau đó.`,
          answer: true,
          explain: r`Thỏ là thức ăn của mèo rừng. Thỏ ít đi thì mèo rừng thiếu thức ăn, sinh sản giảm và tử vong tăng, nên số mèo rừng giảm theo, chậm hơn thỏ vài năm.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Bảng dưới ghi số liệu theo dõi một quần thể chim trong một năm. Tính tốc độ tăng trưởng của quần thể trong năm đó, theo phần trăm so với số cá thể đầu năm (đơn vị: %, chỉ ghi số).`,
      table: {
        head: ["Chỉ tiêu", "Số cá thể"],
        rows: [
          ["Có mặt đầu năm", "800"],
          ["Sinh ra trong năm", "180"],
          ["Chết trong năm", "120"],
          ["Nhập cư", "30"],
          ["Xuất cư", "10"],
        ],
      },
      answer: "10",
      steps: [
        r`Số cá thể tăng thêm do sinh sản và tử vong: $180 - 120 = 60$.`,
        r`Số cá thể tăng thêm do di cư: $30 - 10 = 20$.`,
        r`Tổng số cá thể tăng thêm trong năm: $60 + 20 = 80$ (cuối năm có $880$ cá thể).`,
        r`Tốc độ tăng trưởng: $\dfrac{80}{800} = 0{,}1 = 10\%$.`,
        r`Đáp số: $10$.`,
      ],
    },
  ],
};
