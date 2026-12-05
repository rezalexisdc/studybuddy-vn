// Vật lí 12, chương 3: Máy phát điện xoay chiều. Máy biến áp. Truyền tải điện năng.
const r = String.raw;

export default {
  title: "Máy phát điện xoay chiều. Máy biến áp",
  goals: [
    r`Mô tả được cấu tạo và nguyên tắc hoạt động của máy phát điện xoay chiều.`,
    r`Nêu được cấu tạo, nguyên tắc của máy biến áp và dùng được công thức $\dfrac{U_2}{U_1} = \dfrac{N_2}{N_1}$.`,
    r`Giải thích được vì sao phải tăng điện áp khi truyền tải điện năng đi xa, và tính được công suất hao phí $\Delta P = \dfrac{P^2R}{U^2}$.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Máy phát ở các nhà máy điện lớn tạo ra điện áp cỡ chục nghìn vôn, đường dây 500 kV Bắc – Nam truyền điện ở 500 000 V, còn ổ điện nhà em chỉ có 220 V. Ở mỗi chặng, điện áp được đổi bằng máy biến áp. Bài này giải thích máy phát điện và máy biến áp làm việc thế nào.`,
    },
    { type: "heading", text: "Máy phát điện xoay chiều" },
    {
      type: "list",
      items: [
        r`Phần cảm: nam châm (vĩnh cửu hoặc nam châm điện), tạo ra từ trường.`,
        r`Phần ứng: các cuộn dây, nơi xuất hiện suất điện động cảm ứng.`,
        r`Một trong hai phần quay, phần kia đứng yên. Phần quay gọi là rotor, phần đứng yên gọi là stator. Ở máy phát công suất lớn, nam châm quay còn cuộn dây đứng yên, nhờ vậy điện được lấy ra trực tiếp mà không cần vành khuyên và chổi quét.`,
      ],
    },
    {
      type: "key",
      title: "Nguyên tắc hoạt động",
      text: r`Máy phát điện xoay chiều hoạt động dựa trên hiện tượng cảm ứng điện từ: khi rotor quay, từ thông qua các cuộn dây biến thiên tuần hoàn, trong cuộn dây xuất hiện suất điện động xoay chiều. Nếu rotor có $p$ cặp cực quay với tốc độ $n$ vòng/giây thì tần số dòng điện là $f = pn$.`,
    },
    {
      type: "example",
      q: r`Rotor của một máy phát điện xoay chiều có 4 cặp cực. Để dòng điện phát ra có tần số $50\ \mathrm{Hz}$, rotor phải quay với tốc độ bao nhiêu vòng/phút?`,
      steps: [
        r`Từ $f = pn$ suy ra $n = \dfrac{f}{p} = \dfrac{50}{4} = 12{,}5$ vòng/giây.`,
        r`Đổi sang vòng/phút: $12{,}5 \cdot 60 = 750$ vòng/phút.`,
      ],
    },
    { type: "heading", text: "Máy biến áp" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 180" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="90" y="30" width="140" height="120"/><rect x="115" y="55" width="90" height="70"/><g stroke="#38b6ff" stroke-width="2"><path d="M80 50 h20 M80 62 h20 M80 74 h20 M80 86 h20 M80 98 h20 M80 110 h20 M80 122 h20"/></g><g stroke-width="2"><path d="M220 60 h20 M220 72 h20 M220 84 h20 M220 96 h20 M220 108 h20 M220 120 h20"/></g><line x1="40" y1="50" x2="80" y2="50"/><line x1="40" y1="122" x2="80" y2="122"/><line x1="240" y1="60" x2="280" y2="60"/><line x1="240" y1="120" x2="280" y2="120"/><g fill="currentColor" stroke="none"><circle cx="40" cy="50" r="3"/><circle cx="40" cy="122" r="3"/><circle cx="280" cy="60" r="3"/><circle cx="280" cy="120" r="3"/><text x="30" y="92" font-size="13" text-anchor="middle">U₁</text><text x="292" y="94" font-size="13" text-anchor="middle">U₂</text><text x="70" y="170" font-size="12" text-anchor="middle">cuộn sơ cấp N₁</text><text x="250" y="170" font-size="12" text-anchor="middle">cuộn thứ cấp N₂</text><text x="160" y="20" font-size="12" text-anchor="middle">lõi thép</text></g></svg>`,
      caption: r`Máy biến áp: hai cuộn dây quấn trên cùng một lõi thép kín. Cuộn sơ cấp nối với nguồn xoay chiều, cuộn thứ cấp nối với tải.`,
    },
    {
      type: "text",
      text: r`Dòng điện xoay chiều trong cuộn sơ cấp tạo ra từ trường biến thiên. Lõi thép dẫn gần như toàn bộ đường sức từ qua cuộn thứ cấp, nên từ thông qua mỗi vòng của hai cuộn bằng nhau và biến thiên cùng tần số. Theo định luật Faraday, trong cuộn thứ cấp xuất hiện suất điện động xoay chiều. Máy biến áp không làm việc với dòng điện không đổi, vì khi đó từ thông không biến thiên.`,
    },
    {
      type: "key",
      title: "Công thức máy biến áp",
      text: r`Máy biến áp lí tưởng (bỏ qua mọi hao phí): $\dfrac{U_2}{U_1} = \dfrac{N_2}{N_1} = \dfrac{I_1}{I_2}$. Nếu $N_2 > N_1$: máy tăng áp; nếu $N_2 < N_1$: máy hạ áp. Máy biến áp không làm thay đổi tần số của dòng điện. Lõi thép được ghép từ nhiều lá mỏng cách điện để giảm dòng điện Foucault.`,
    },
    {
      type: "example",
      q: r`Một máy biến áp lí tưởng có cuộn sơ cấp 2 200 vòng, mắc vào điện áp hiệu dụng $220\ \mathrm{V}$. Cần dùng nó để thắp sáng một bóng đèn $12\ \mathrm{V} - 24\ \mathrm{W}$ bình thường. Tính số vòng của cuộn thứ cấp và cường độ dòng điện trong cuộn sơ cấp.`,
      steps: [
        r`Đèn sáng bình thường nên $U_2 = 12\ \mathrm{V}$.`,
        r`$N_2 = N_1\dfrac{U_2}{U_1} = 2\,200 \cdot \dfrac{12}{220} = 120$ vòng.`,
        r`Dòng điện thứ cấp: $I_2 = \dfrac{P}{U_2} = \dfrac{24}{12} = 2\ \mathrm{A}$.`,
        r`Dòng điện sơ cấp: $I_1 = I_2\dfrac{U_2}{U_1} = 2 \cdot \dfrac{12}{220} \approx 0{,}11\ \mathrm{A}$.`,
      ],
    },
    { type: "heading", text: "Truyền tải điện năng đi xa" },
    {
      type: "text",
      text: r`Nhà máy truyền công suất $P$ ở điện áp $U$ qua đường dây có điện trở tổng $R$. Cường độ dòng điện trên dây là $I = \dfrac{P}{U}$ (coi hệ số công suất bằng 1), nên công suất toả nhiệt trên dây là $\Delta P = I^2R = \dfrac{P^2R}{U^2}$.`,
    },
    {
      type: "key",
      title: "Giảm hao phí trên đường dây",
      text: r`$\Delta P = \dfrac{P^2R}{U^2}$. Tăng điện áp truyền tải lên $k$ lần thì công suất hao phí giảm $k^2$ lần. Vì vậy ở đầu đường dây đặt máy tăng áp, ở nơi tiêu thụ đặt máy hạ áp. Hiệu suất truyền tải: $H = \dfrac{P - \Delta P}{P}$.`,
    },
    {
      type: "example",
      q: r`Một trạm phát điện truyền đi công suất $500\ \mathrm{kW}$ ở điện áp hiệu dụng $10\ \mathrm{kV}$, đường dây có điện trở tổng $8\ \Omega$. Coi hệ số công suất bằng 1. Tính công suất hao phí và hiệu suất truyền tải. Nếu tăng điện áp lên $20\ \mathrm{kV}$ thì hao phí là bao nhiêu?`,
      steps: [
        r`$I = \dfrac{P}{U} = \dfrac{500\,000}{10\,000} = 50\ \mathrm{A}$.`,
        r`$\Delta P = I^2R = 50^2 \cdot 8 = 20\,000\ \mathrm{W} = 20\ \mathrm{kW}$.`,
        r`$H = \dfrac{500 - 20}{500} = 0{,}96 = 96\%$.`,
        r`Điện áp tăng 2 lần thì hao phí giảm 4 lần: $\Delta P' = 5\ \mathrm{kW}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Máy phát điện: cảm ứng điện từ, $f = pn$. Máy biến áp lí tưởng: $\dfrac{U_2}{U_1} = \dfrac{N_2}{N_1} = \dfrac{I_1}{I_2}$, không đổi tần số, chỉ dùng với dòng điện xoay chiều. Truyền tải: $\Delta P = \dfrac{P^2R}{U^2}$, tăng $U$ lên $k$ lần thì hao phí giảm $k^2$ lần.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: viết $\dfrac{I_2}{I_1} = \dfrac{N_2}{N_1}$. Cường độ dòng điện tỉ lệ nghịch với số vòng dây: cuộn nhiều vòng có điện áp cao nhưng dòng điện nhỏ.`,
        r`Lỗi hay gặp: nghĩ tăng điện áp $k$ lần thì hao phí giảm $k$ lần. Hao phí tỉ lệ với $\dfrac{1}{U^2}$.`,
        r`Lỗi hay gặp: quên đổi kW, kV sang W, V trước khi tính.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Máy biến áp là thiết bị`,
      options: [
        r`biến đổi tần số của dòng điện xoay chiều.`,
        r`biến đổi điện áp xoay chiều mà không làm thay đổi tần số.`,
        r`biến đổi dòng điện xoay chiều thành dòng điện một chiều.`,
        r`làm tăng công suất của dòng điện xoay chiều.`,
      ],
      answer: 1,
      explain: r`Máy biến áp hoạt động nhờ cảm ứng điện từ, đổi điện áp xoay chiều nhưng giữ nguyên tần số. Máy biến áp lí tưởng không làm tăng công suất: $U_1I_1 = U_2I_2$.`,
    },
    {
      kind: "choice",
      q: r`Một máy biến áp lí tưởng có cuộn sơ cấp 1 000 vòng và cuộn thứ cấp 50 vòng. Đặt vào cuộn sơ cấp điện áp hiệu dụng $220\ \mathrm{V}$ thì điện áp hiệu dụng giữa hai đầu cuộn thứ cấp để hở là`,
      options: [r`$4\ 400\ \mathrm{V}$.`, r`$22\ \mathrm{V}$.`, r`$44\ \mathrm{V}$.`, r`$11\ \mathrm{V}$.`],
      answer: 3,
      steps: [r`$U_2 = U_1\dfrac{N_2}{N_1} = 220 \cdot \dfrac{50}{1\,000}$.`, r`$U_2 = 11\ \mathrm{V}$.`],
    },
    {
      kind: "tf",
      q: r`Một nhà máy điện truyền đi công suất không đổi $P$ đến nơi tiêu thụ bằng đường dây có điện trở $R$ không đổi. Coi hệ số công suất bằng 1.`,
      statements: [
        { text: r`Công suất hao phí trên đường dây tỉ lệ nghịch với bình phương điện áp truyền đi.`, answer: true, explain: r`$\Delta P = \dfrac{P^2R}{U^2}$, với $P$, $R$ không đổi thì $\Delta P \sim \dfrac{1}{U^2}$.` },
        { text: r`Nếu tăng điện áp truyền đi lên 10 lần thì công suất hao phí giảm 10 lần.`, answer: false, explain: r`Hao phí giảm $10^2 = 100$ lần.` },
        {
          text: r`Với $P = 1\ \mathrm{MW}$, $U = 25\ \mathrm{kV}$, $R = 20\ \Omega$ thì hiệu suất truyền tải là $96{,}8\%$.`,
          answer: true,
          steps: [
            r`$I = \dfrac{P}{U} = \dfrac{10^6}{25\,000} = 40\ \mathrm{A}$.`,
            r`$\Delta P = I^2R = 40^2 \cdot 20 = 32\,000\ \mathrm{W}$.`,
            r`$H = \dfrac{10^6 - 32\,000}{10^6} = 0{,}968 = 96{,}8\%$. Phát biểu đúng.`,
          ],
        },
        { text: r`Ở nơi tiêu thụ người ta đặt máy tăng áp để có điện áp phù hợp với các thiết bị trong nhà.`, answer: false, explain: r`Điện áp truyền tải rất cao, nên ở nơi tiêu thụ phải đặt máy hạ áp để đưa về $220\ \mathrm{V}$.` },
      ],
    },
    {
      kind: "short",
      q: r`Rotor của một máy phát điện xoay chiều có 6 cặp cực, quay với tốc độ 600 vòng/phút. Tần số của dòng điện do máy phát ra bằng bao nhiêu héc?`,
      answer: "60",
      steps: [r`Đổi $n = 600$ vòng/phút $= 10$ vòng/giây.`, r`$f = pn = 6 \cdot 10 = 60\ \mathrm{Hz}$.`],
    },
    {
      kind: "short",
      q: r`Một máy biến áp lí tưởng có cuộn sơ cấp 500 vòng, mắc vào điện áp hiệu dụng $220\ \mathrm{V}$. Cuộn thứ cấp nối với một điện trở $R = 110\ \Omega$ thì dòng điện qua điện trở có cường độ hiệu dụng $0{,}5\ \mathrm{A}$. Cuộn thứ cấp có bao nhiêu vòng?`,
      answer: "125",
      steps: [
        r`Điện áp thứ cấp: $U_2 = I_2R = 0{,}5 \cdot 110 = 55\ \mathrm{V}$.`,
        r`$N_2 = N_1\dfrac{U_2}{U_1} = 500 \cdot \dfrac{55}{220}$.`,
        r`$N_2 = 125$ vòng.`,
      ],
    },
  ],
};
