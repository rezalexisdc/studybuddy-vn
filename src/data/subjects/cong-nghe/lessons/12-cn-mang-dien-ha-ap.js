// Công nghệ 12 (Công nghiệp), chương 2: Mạng điện hạ áp dùng trong sinh hoạt.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const LV = r`<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-size="11"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="40" width="70" height="60" rx="6"/><path d="M76 50 H340 M76 65 H340 M76 80 H340"/><path d="M76 95 H340" stroke-dasharray="6 4"/><path d="M130 50 V130 M130 95 V130"/><path d="M220 65 V130 M220 95 V130"/><path d="M310 80 V130 M310 95 V130"/><rect x="110" y="130" width="40" height="22" rx="3"/><rect x="200" y="130" width="40" height="22" rx="3"/><rect x="290" y="130" width="40" height="22" rx="3"/><path d="M118 152 V170 M142 152 V170 M208 152 V170 M232 152 V170 M298 152 V170 M322 152 V170"/></g><g fill="currentColor"><circle cx="130" cy="50" r="2.5"/><circle cx="220" cy="65" r="2.5"/><circle cx="310" cy="80" r="2.5"/><circle cx="130" cy="95" r="2.5"/><circle cx="220" cy="95" r="2.5"/><circle cx="310" cy="95" r="2.5"/><text x="41" y="66" text-anchor="middle">Trạm</text><text x="41" y="80" text-anchor="middle">22/0,4 kV</text><text x="344" y="54">A</text><text x="344" y="69">B</text><text x="344" y="84">C</text><text x="344" y="99">O</text><text x="130" y="145" text-anchor="middle">công tơ</text><text x="220" y="145" text-anchor="middle">công tơ</text><text x="310" y="145" text-anchor="middle">công tơ</text><text x="130" y="186" text-anchor="middle">nhà 1 (pha A)</text><text x="220" y="186" text-anchor="middle">nhà 2 (pha B)</text><text x="310" y="186" text-anchor="middle">nhà 3 (pha C)</text><text x="180" y="30" text-anchor="middle">đường dây trục chính ba pha bốn dây</text></g></svg>`;

export default {
  title: "Mạng điện hạ áp dùng trong sinh hoạt",
  goals: [
    r`Nêu được cấu trúc của mạng điện hạ áp cấp điện cho khu dân cư.`,
    r`Giải thích được vì sao mỗi nhà nhận 220 V và vì sao phải chia đều các hộ cho ba pha.`,
    r`Tính được công suất, dòng điện trên mỗi pha và sụt áp đơn giản trên đường dây.`,
  ],
  blocks: [
    { type: "heading", text: "Điện đến nhà em như thế nào?" },
    {
      type: "text",
      text: r`Lưới trung áp (thường 22 kV) đưa điện đến trạm biến áp phân phối đặt trong khu dân cư. Trạm hạ điện áp xuống 0,4 kV, tức lưới 380/220 V. Từ trạm, mạng điện hạ áp đưa điện đến từng hộ gia đình, trường học, cửa hàng.`,
    },
    {
      type: "key",
      title: "Cấu trúc mạng điện hạ áp sinh hoạt",
      text: r`Trạm biến áp phân phối (22/0,4 kV) → tủ điện của trạm (đóng cắt, bảo vệ, đo lường) → đường dây trục chính ba pha bốn dây → đường dây nhánh → hộp công tơ → dây dẫn vào nhà (một dây pha và dây trung tính, 220 V).`,
    },
    { type: "figure", svg: LV, caption: "Mạng hạ áp ba pha bốn dây: mỗi nhà nối vào một dây pha và dây trung tính." },
    { type: "heading", text: "Đặc điểm" },
    {
      type: "list",
      items: [
        r`Điện áp 380/220 V, kiểu ba pha bốn dây (ba dây pha A, B, C và dây trung tính O).`,
        r`Hộ gia đình thường dùng điện một pha 220 V: một dây pha và dây trung tính. Một số nơi cần điện ba pha (xưởng nhỏ, cửa hàng lớn) thì kéo đủ bốn dây.`,
        r`Đường dây có thể đi trên cột (dây bọc cách điện, cáp vặn xoắn) hoặc đi ngầm dưới đất ở nhiều khu đô thị.`,
        r`Công tơ của các hộ thường đặt tập trung trong hộp công tơ trên cột hoặc ở chân tường, để dễ kiểm tra, ghi chỉ số.`,
        r`Trạm biến áp nên đặt gần trung tâm khu tiêu thụ để đường dây đến các nhà không quá dài, giảm sụt áp và hao phí.`,
      ],
    },
    {
      type: "key",
      title: "Chia đều tải cho ba pha",
      text: r`Các hộ phải được chia đều cho ba pha A, B, C. Nếu dồn nhiều hộ vào một pha, pha đó quá tải, dây và máy biến áp nóng lên, điện áp ở pha đó bị sụt, trong khi hai pha kia lại non tải.`,
    },
    {
      type: "example",
      q: r`Một trạm biến áp cấp điện cho 90 hộ gia đình, chia đều cho ba pha. Giờ cao điểm, mỗi hộ dùng trung bình 1,5 kW. Tính số hộ mỗi pha, công suất mỗi pha, tổng công suất và dòng điện trên mỗi dây pha (coi hệ số công suất bằng 1).`,
      steps: [
        r`Số hộ mỗi pha: $90 : 3 = 30$ hộ.`,
        r`Công suất mỗi pha: $30 \times 1{,}5 = 45$ kW. Tổng ba pha: $3 \times 45 = 135$ kW.`,
        r`Mỗi hộ mắc vào điện áp pha 220 V, nên dòng điện trên mỗi dây pha: $I = 45\,000 : 220 \approx 204{,}5$ A.`,
        r`Kết luận: 30 hộ mỗi pha, 45 kW mỗi pha, tổng 135 kW, dòng mỗi dây pha khoảng 204,5 A.`,
      ],
    },
    {
      type: "example",
      q: r`Dây dẫn từ cột điện vào một ngôi nhà ở xa có điện trở tổng (cả dây đi và dây về) là $0{,}5\ \Omega$. Khi nhà dùng dòng điện 10 A, điện áp đầu dây ở cột là 220 V. Điện áp đến nhà còn bao nhiêu?`,
      steps: [
        r`Sụt áp trên dây: $\Delta U = I \cdot R = 10 \times 0{,}5 = 5$ V.`,
        r`Điện áp đến nhà: $U = 220 - 5 = 215$ V.`,
        r`Dây càng dài, càng nhỏ hoặc dòng càng lớn thì sụt áp càng nhiều.`,
        r`Kết luận: nhà nhận khoảng 215 V. Vì vậy trạm biến áp nên đặt gần trung tâm khu dân cư.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mạng điện hạ áp sinh hoạt ở nước ta có điện áp`,
      options: [r`220/110 V.`, r`22 kV.`, r`380/220 V.`, r`500 kV.`],
      answer: 2,
      explain: r`Mạng hạ áp ba pha bốn dây có điện áp dây 380 V và điện áp pha 220 V. 22 kV là lưới trung áp; 500 kV là lưới truyền tải.`,
    },
    {
      kind: "choice",
      q: r`Một hộ gia đình dùng điện một pha được nối vào mạng hạ áp bằng`,
      options: [
        r`hai dây pha bất kì.`,
        r`một dây pha và dây trung tính.`,
        r`ba dây pha.`,
        r`chỉ dây trung tính.`,
      ],
      answer: 1,
      explain: r`Điện áp giữa một dây pha và dây trung tính là điện áp pha 220 V, đúng điện áp định mức của đồ điện gia đình. Giữa hai dây pha là 380 V.`,
    },
    {
      kind: "choice",
      q: r`Vì sao các hộ phải được chia đều cho ba pha của mạng hạ áp?`,
      options: [
        r`Để dòng điện trên ba pha gần bằng nhau, tránh một pha quá tải và sụt áp.`,
        r`Để mỗi hộ có điện áp 380 V.`,
        r`Để không cần dây trung tính.`,
        r`Để công tơ quay chậm lại.`,
      ],
      answer: 0,
      explain: r`Chia đều tải giữ cho ba pha cân bằng. Dồn tải vào một pha làm pha đó quá tải, dây và máy biến áp nóng, điện áp ở pha đó bị sụt.`,
    },
    {
      kind: "tf",
      q: r`Một trạm biến áp 22/0,4 kV cấp điện cho 120 hộ. Giờ cao điểm mỗi hộ dùng trung bình 1,1 kW. Coi hệ số công suất bằng 1.`,
      statements: [
        {
          text: r`Nếu chia đều thì mỗi pha có 30 hộ.`,
          answer: false,
          steps: [r`Ba pha chia đều: $120 : 3 = 40$ hộ mỗi pha.`, r`Không phải 30 hộ. Phát biểu sai.`],
        },
        {
          text: r`Công suất mỗi pha khi chia đều là 44 kW.`,
          answer: true,
          steps: [r`$40 \times 1{,}1 = 44$ kW. Phát biểu đúng.`],
        },
        {
          text: r`Dòng điện trên mỗi dây pha khi chia đều khoảng 115,8 A.`,
          answer: false,
          steps: [
            r`Mỗi pha 44 kW $= 44\,000$ W, các hộ mắc vào 220 V.`,
            r`$I = 44\,000 : 220 = 200$ A.`,
            r`Con số 115,8 A là $44\,000 : 380$, chia nhầm cho điện áp dây. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu dồn 60 hộ vào pha A thì dòng trên pha A gấp rưỡi so với khi chia đều.`,
          answer: true,
          steps: [
            r`Dòng điện tỉ lệ với số hộ trên pha (cùng mức dùng điện mỗi hộ).`,
            r`$60 : 40 = 1{,}5$, tức dòng pha A tăng 1,5 lần, lên $1{,}5 \times 200 = 300$ A. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Đường dây từ cột vào một nhà có điện trở tổng $0{,}4\ \Omega$. Nhà dùng dòng 15 A, điện áp ở cột là 220 V. Điện áp đến nhà là`,
      options: [r`226 V.`, r`220 V.`, r`205 V.`, r`214 V.`],
      answer: 3,
      steps: [
        r`Sụt áp: $\Delta U = I \cdot R = 15 \times 0{,}4 = 6$ V.`,
        r`Điện áp đến nhà: $220 - 6 = 214$ V.`,
        r`Vậy nhà nhận 214 V.`,
      ],
    },
  ],
};
