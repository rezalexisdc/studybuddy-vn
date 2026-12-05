// Vật lí 11, chương 2: Thực hành: đo tốc độ truyền âm.
const r = String.raw;

export default {
  title: "Thực hành: đo tốc độ truyền âm",
  goals: [
    r`Nêu được cơ sở của phép đo: sóng dừng trong cột không khí và hệ thức $v = \lambda f$.`,
    r`Mô tả được dụng cụ và các bước đo tốc độ truyền âm bằng ống cộng hưởng.`,
    r`Tính được tốc độ truyền âm từ hai vị trí cộng hưởng liên tiếp: $v = 2f(l_2 - l_1)$.`,
    r`Tính được sai số và viết đúng kết quả đo.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Âm trong không khí đi nhanh tới mức em không thể đo bằng đồng hồ bấm giây trong phòng học. Nhưng có một mẹo: cho âm tạo sóng dừng trong một cái ống, đo bước sóng bằng thước, rồi nhân với tần số. Chỉ cần một ống nhựa, một cái loa và một cây thước.`,
    },
    { type: "heading", text: "Cơ sở lí thuyết" },
    {
      type: "text",
      text: r`Đặt một loa phát âm có tần số $f$ ở miệng một ống, đầu kia của ống bị bịt bởi pit-tông (hoặc mặt nước). Sóng âm đi vào ống, phản xạ ở pit-tông rồi quay lại, tạo sóng dừng trong cột không khí. Tại pit-tông, không khí không dịch chuyển được nên đó là một nút. Ở miệng ống, không khí dao động mạnh nhất, gần như là một bụng.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 172" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="70" y1="60" x2="300" y2="60"/><line x1="70" y1="120" x2="300" y2="120"/><rect x="280" y="62" width="8" height="56" fill="currentColor"/><line x1="288" y1="90" x2="310" y2="90" stroke-width="3"/><path d="M30 75 h14 l14 -14 v58 l-14 -14 h-14 z"/><polyline stroke="#38b6ff" stroke-width="2.4" points="70,66 72.9,66.1 75.8,66.2 78.8,66.5 81.7,66.8 84.6,67.3 87.5,67.8 90.4,68.5 93.3,69.2 96.2,70 99.2,71 102.1,72 105,73 107.9,74.2 110.8,75.4 113.8,76.7 116.7,78 119.6,79.4 122.5,80.8 125.4,82.3 128.3,83.8 131.2,85.3 134.2,86.9 137.1,88.4 140,90 142.9,91.6 145.8,93.1 148.8,94.7 151.7,96.2 154.6,97.7 157.5,99.2 160.4,100.6 163.3,102 166.2,103.3 169.2,104.6 172.1,105.8 175,107 177.9,108 180.8,109 183.8,110 186.7,110.8 189.6,111.5 192.5,112.2 195.4,112.7 198.3,113.2 201.2,113.5 204.2,113.8 207.1,113.9 210,114 212.9,113.9 215.8,113.8 218.8,113.5 221.7,113.2 224.6,112.7 227.5,112.2 230.4,111.5 233.3,110.8 236.2,110 239.2,109 242.1,108 245,107 247.9,105.8 250.8,104.6 253.8,103.3 256.7,102 259.6,100.6 262.5,99.2 265.4,97.7 268.3,96.2 271.2,94.7 274.2,93.1 277.1,91.6 280,90"/><polyline stroke-width="1.4" stroke-dasharray="5 4" points="70,114 72.9,113.9 75.8,113.8 78.8,113.5 81.7,113.2 84.6,112.7 87.5,112.2 90.4,111.5 93.3,110.8 96.2,110 99.2,109 102.1,108 105,107 107.9,105.8 110.8,104.6 113.8,103.3 116.7,102 119.6,100.6 122.5,99.2 125.4,97.7 128.3,96.2 131.2,94.7 134.2,93.1 137.1,91.6 140,90 142.9,88.4 145.8,86.9 148.8,85.3 151.7,83.8 154.6,82.3 157.5,80.8 160.4,79.4 163.3,78 166.2,76.7 169.2,75.4 172.1,74.2 175,73 177.9,72 180.8,71 183.8,70 186.7,69.2 189.6,68.5 192.5,67.8 195.4,67.3 198.3,66.8 201.2,66.5 204.2,66.2 207.1,66.1 210,66 212.9,66.1 215.8,66.2 218.8,66.5 221.7,66.8 224.6,67.3 227.5,67.8 230.4,68.5 233.3,69.2 236.2,70 239.2,71 242.1,72 245,73 247.9,74.2 250.8,75.4 253.8,76.7 256.7,78 259.6,79.4 262.5,80.8 265.4,82.3 268.3,83.8 271.2,85.3 274.2,86.9 277.1,88.4 280,90"/><line x1="74" y1="145" x2="276" y2="145" stroke-width="1.2"/><g fill="currentColor" stroke="none"><path d="M70 145 l10 -4.5 v9 z"/><path d="M280 145 l-10 -4.5 v9 z"/><text x="175" y="162" font-size="13" text-anchor="middle">l</text><text x="44" y="140" font-size="11" text-anchor="middle">loa</text><text x="284" y="46" font-size="11" text-anchor="middle">pit-tông</text><text x="274" y="108" font-size="11" text-anchor="end">N</text><text x="210" y="108" font-size="11" text-anchor="middle">B</text><text x="140" y="108" font-size="11" text-anchor="middle">N</text><text x="76" y="52" font-size="11" text-anchor="start">miệng ống (gần bụng)</text></g></svg>`,
      caption: r`Ống cộng hưởng: loa ở miệng ống, pit-tông chặn đầu kia. Khi cột khí dài l = 3λ/4, trong ống có sóng dừng với nút ở pit-tông và bụng gần miệng ống, âm nghe to nhất.`,
    },
    {
      type: "key",
      title: "Điều kiện âm to nhất",
      text: r`Âm nghe to nhất (cộng hưởng) khi chiều dài cột khí $l = (2k + 1)\dfrac{\lambda}{4}$, tức là $\dfrac{\lambda}{4}, \dfrac{3\lambda}{4}, \dfrac{5\lambda}{4}, \ldots$ Hai vị trí cộng hưởng liên tiếp cách nhau $\dfrac{\lambda}{2}$: $l_2 - l_1 = \dfrac{\lambda}{2}$. Từ đó $\lambda = 2(l_2 - l_1)$ và tốc độ truyền âm $v = \lambda f = 2f(l_2 - l_1)$.`,
    },
    {
      type: "text",
      text: r`Thực tế bụng sóng nằm hơi nhô ra ngoài miệng ống một chút, nên $l_1$ đo được hơi nhỏ hơn $\dfrac{\lambda}{4}$. Lấy hiệu $l_2 - l_1$ thì phần sai lệch này bị triệt tiêu. Vì vậy ta luôn dùng hai vị trí cộng hưởng liên tiếp.`,
    },
    { type: "heading", text: "Dụng cụ và cách làm" },
    {
      type: "list",
      items: [
        r`Dụng cụ: máy phát tần số và loa nhỏ (hoặc âm thoa đã biết tần số), ống nhựa trong có pit-tông di chuyển được, thước đo chiều dài gắn dọc ống.`,
        r`Bước 1: đặt loa sát miệng ống, chọn tần số $f$ (ví dụ $500\ \mathrm{Hz}$), để âm lượng vừa phải.`,
        r`Bước 2: đẩy pit-tông từ sát miệng ống vào sâu dần. Lắng nghe, dừng lại ở vị trí âm to nhất lần đầu, đọc $l_1$.`,
        r`Bước 3: tiếp tục đẩy pit-tông vào tới vị trí âm to nhất lần thứ hai, đọc $l_2$.`,
        r`Bước 4: lặp lại phép đo ít nhất 3 lần, ghi số liệu vào bảng, tính giá trị trung bình và sai số.`,
      ],
    },
    {
      type: "example",
      q: r`Với tần số $f = 500\ \mathrm{Hz}$, một nhóm học sinh đo được hai vị trí cộng hưởng liên tiếp $l_1 = 16{,}5\ \mathrm{cm}$ và $l_2 = 50{,}5\ \mathrm{cm}$. Tính bước sóng và tốc độ truyền âm.`,
      steps: [
        r`$l_2 - l_1 = 50{,}5 - 16{,}5 = 34\ \mathrm{cm} = \dfrac{\lambda}{2}$.`,
        r`$\lambda = 2 \cdot 34 = 68\ \mathrm{cm} = 0{,}68\ \mathrm{m}$.`,
        r`$v = \lambda f = 0{,}68 \cdot 500 = 340\ \mathrm{m/s}$.`,
        r`Nhận xét: $\dfrac{\lambda}{4} = 17\ \mathrm{cm}$, lớn hơn $l_1 = 16{,}5\ \mathrm{cm}$ một chút, đúng như phân tích về bụng sóng ở miệng ống.`,
      ],
    },
    { type: "heading", text: "Xử lí số liệu và sai số" },
    {
      type: "text",
      text: r`Với mỗi lần đo, tính $\Delta l = l_2 - l_1$. Giá trị trung bình $\overline{\Delta l}$ là trung bình cộng các lần đo. Sai số tuyệt đối trung bình là trung bình cộng của các độ lệch $|\Delta l_i - \overline{\Delta l}|$. Nếu coi tần số của máy phát là chính xác thì sai số tỉ đối của $v$ bằng sai số tỉ đối của $\Delta l$: $\dfrac{\Delta v}{v} = \dfrac{\Delta(\Delta l)}{\overline{\Delta l}}$. Nếu tần số cũng có sai số thì cộng thêm $\dfrac{\Delta f}{f}$.`,
    },
    {
      type: "example",
      q: r`Với $f = 500\ \mathrm{Hz}$ (coi là chính xác), ba lần đo cho kết quả trong bảng. Tính tốc độ truyền âm và sai số, rồi viết kết quả.`,
      table: {
        head: ["Lần đo", "1", "2", "3"],
        rows: [[r`$l_2 - l_1$ (cm)`, "34,2", "33,8", "34,0"]],
      },
      steps: [
        r`Trung bình: $\overline{\Delta l} = \dfrac{34{,}2 + 33{,}8 + 34{,}0}{3} = 34{,}0\ \mathrm{cm}$.`,
        r`Độ lệch: $0{,}2$; $0{,}2$; $0$. Sai số trung bình: $\dfrac{0{,}2 + 0{,}2 + 0}{3} \approx 0{,}13\ \mathrm{cm}$.`,
        r`$\overline{v} = 2f\overline{\Delta l} = 2 \cdot 500 \cdot 0{,}340 = 340\ \mathrm{m/s}$.`,
        r`$\Delta v = \overline{v} \cdot \dfrac{0{,}13}{34{,}0} \approx 340 \cdot 0{,}0038 \approx 1{,}3\ \mathrm{m/s}$.`,
        r`Kết quả: $v = 340 \pm 1\ \mathrm{m/s}$ (làm tròn sai số đến một chữ số có nghĩa).`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Cột khí một đầu kín: nút ở đầu kín, bụng ở miệng ống; âm to nhất khi $l = (2k + 1)\dfrac{\lambda}{4}$. Hai vị trí cộng hưởng liên tiếp cách nhau $\dfrac{\lambda}{2}$, nên $v = 2f(l_2 - l_1)$. Sai số tỉ đối: $\dfrac{\Delta v}{v} = \dfrac{\Delta\lambda}{\lambda} + \dfrac{\Delta f}{f}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: dùng $\lambda = 4l_1$. Cách này mắc sai số do bụng sóng nằm ngoài miệng ống; nên dùng $\lambda = 2(l_2 - l_1)$.`,
        r`Lỗi hay gặp: lấy $\lambda = l_2 - l_1$. Hai vị trí cộng hưởng liên tiếp chỉ cách nhau nửa bước sóng.`,
        r`Lỗi hay gặp: để âm lượng quá to. Tai khó nhận ra vị trí âm to nhất, lại dễ bị đau tai.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong thí nghiệm đo tốc độ truyền âm bằng ống cộng hưởng có một đầu bịt kín bởi pit-tông, âm nghe to nhất khi`,
      options: [
        r`pit-tông nằm đúng tại một bụng sóng.`,
        r`chiều dài cột khí bằng một số nguyên lần bước sóng.`,
        r`chiều dài cột khí bằng nửa bước sóng.`,
        r`trong cột khí có sóng dừng với nút ở pit-tông và bụng ở gần miệng ống.`,
      ],
      answer: 3,
      explain: r`Pit-tông chặn không khí nên luôn là nút. Âm to nhất khi miệng ống là bụng, tức là $l = (2k + 1)\dfrac{\lambda}{4}$, không phải một số nguyên lần $\lambda$ hay $\dfrac{\lambda}{2}$.`,
    },
    {
      kind: "choice",
      q: r`Dùng nguồn âm tần số $850\ \mathrm{Hz}$, hai vị trí liên tiếp của pit-tông cho âm to nhất cách nhau $20\ \mathrm{cm}$. Tốc độ truyền âm đo được là`,
      options: [r`$170\ \mathrm{m/s}$.`, r`$340\ \mathrm{m/s}$.`, r`$680\ \mathrm{m/s}$.`, r`$17\ \mathrm{m/s}$.`],
      answer: 1,
      steps: [r`$\dfrac{\lambda}{2} = 20\ \mathrm{cm}$, nên $\lambda = 0{,}4\ \mathrm{m}$.`, r`$v = \lambda f = 0{,}4 \cdot 850 = 340\ \mathrm{m/s}$.`],
    },
    {
      kind: "tf",
      q: r`Xét thí nghiệm đo tốc độ truyền âm bằng ống cộng hưởng, với loa phát âm tần số $f$ đặt ở miệng ống và pit-tông chặn đầu kia.`,
      statements: [
        { text: r`Hai vị trí liên tiếp của pit-tông cho âm to nhất cách nhau nửa bước sóng.`, answer: true, explain: r`Các vị trí cộng hưởng ứng với $l = \dfrac{\lambda}{4}, \dfrac{3\lambda}{4}, \ldots$, hai vị trí liên tiếp hơn kém nhau $\dfrac{\lambda}{2}$.` },
        { text: r`Tại pit-tông luôn là một bụng sóng.`, answer: false, explain: r`Không khí sát pit-tông không dịch chuyển được, nên đó luôn là nút sóng.` },
        { text: r`Nếu tăng tần số của loa thì khoảng cách giữa hai vị trí âm to nhất liên tiếp tăng lên.`, answer: false, explain: r`Tốc độ âm không đổi, $f$ tăng thì $\lambda = \dfrac{v}{f}$ giảm, nên khoảng cách $\dfrac{\lambda}{2}$ giảm.` },
        { text: r`Tốc độ truyền âm có thể tính bằng $v = 2f(l_2 - l_1)$.`, answer: true, explain: r`$\lambda = 2(l_2 - l_1)$, nên $v = \lambda f = 2f(l_2 - l_1)$.` },
      ],
    },
    {
      kind: "short",
      q: r`Dùng âm thoa có tần số $440\ \mathrm{Hz}$, một học sinh đo được hai vị trí cộng hưởng liên tiếp $l_1 = 19\ \mathrm{cm}$ và $l_2 = 58\ \mathrm{cm}$. Tốc độ truyền âm đo được bằng bao nhiêu m/s? (Làm tròn đến hàng đơn vị.)`,
      answer: "343",
      steps: [
        r`$l_2 - l_1 = 58 - 19 = 39\ \mathrm{cm}$.`,
        r`$\lambda = 2 \cdot 39 = 78\ \mathrm{cm} = 0{,}78\ \mathrm{m}$.`,
        r`$v = \lambda f = 0{,}78 \cdot 440 = 343{,}2\ \mathrm{m/s}$.`,
        r`Làm tròn: $343\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong một lần đo, học sinh xác định được bước sóng $\lambda = 0{,}680 \pm 0{,}004\ \mathrm{m}$ với tần số $f = 500 \pm 5\ \mathrm{Hz}$, tính ra $\overline{v} = 340\ \mathrm{m/s}$. Sai số tuyệt đối $\Delta v$ bằng bao nhiêu m/s? (Làm tròn đến hàng phần mười.)`,
      answer: "5,4",
      steps: [
        r`Sai số tỉ đối: $\dfrac{\Delta v}{v} = \dfrac{\Delta\lambda}{\lambda} + \dfrac{\Delta f}{f} = \dfrac{0{,}004}{0{,}680} + \dfrac{5}{500}$.`,
        r`$\dfrac{\Delta v}{v} \approx 0{,}00588 + 0{,}01 = 0{,}01588$.`,
        r`$\Delta v \approx 340 \cdot 0{,}01588 \approx 5{,}4\ \mathrm{m/s}$.`,
      ],
    },
  ],
};
