// Vật lí 11, chương 2: Sóng điện từ.
const r = String.raw;

export default {
  title: "Sóng điện từ",
  goals: [
    r`Nêu được sóng điện từ là điện từ trường lan truyền, là sóng ngang và truyền được trong chân không.`,
    r`Nêu được tốc độ của sóng điện từ trong chân không $c = 3 \cdot 10^8\ \mathrm{m/s}$ và dùng được $\lambda = \dfrac{c}{f}$.`,
    r`Kể được các vùng của thang sóng điện từ theo thứ tự bước sóng và vài ứng dụng của mỗi vùng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ánh sáng Mặt Trời đi qua 150 triệu kilômét chân không để tới Trái Đất, trong khi tiếng sấm không thể vượt qua một khoảng chân không nhỏ. Sóng wifi, sóng điện thoại, ánh sáng và tia X trong bệnh viện là cùng một loại sóng. Bài này giới thiệu loại sóng đó.`,
    },
    { type: "heading", text: "Sóng điện từ là gì" },
    {
      type: "text",
      text: r`Khi một điện trường biến thiên theo thời gian, nó sinh ra một từ trường biến thiên. Từ trường biến thiên này lại sinh ra điện trường biến thiên, và cứ thế. Hai trường gắn bó với nhau thành điện từ trường, lan truyền ra xa mà không cần môi trường vật chất.`,
    },
    {
      type: "key",
      title: "Sóng điện từ",
      text: r`Sóng điện từ là điện từ trường lan truyền trong không gian. Tại mỗi điểm, vectơ cường độ điện trường $\vec{E}$ và vectơ cảm ứng từ $\vec{B}$ dao động cùng pha, vuông góc với nhau và vuông góc với phương truyền sóng. Vì vậy sóng điện từ là sóng ngang.`,
    },
    {
      type: "key",
      title: "Tốc độ và bước sóng",
      text: r`Sóng điện từ truyền được trong chân không với tốc độ $c = 3 \cdot 10^8\ \mathrm{m/s}$, là tốc độ lớn nhất trong tự nhiên. Bước sóng trong chân không: $\lambda = \dfrac{c}{f}$. Trong các môi trường khác (nước, thuỷ tinh), sóng điện từ truyền chậm hơn.`,
    },
    {
      type: "text",
      text: r`Giống sóng cơ, sóng điện từ cũng phản xạ, khúc xạ, giao thoa và mang năng lượng. Khác sóng cơ, nó không cần môi trường vật chất để truyền.`,
    },
    {
      type: "example",
      q: r`Một đài phát thanh FM phát sóng có tần số $99{,}9\ \mathrm{MHz}$. Tính bước sóng của sóng này trong không khí (coi như trong chân không).`,
      steps: [
        r`Đổi $f = 99{,}9\ \mathrm{MHz} = 99{,}9 \cdot 10^6\ \mathrm{Hz}$.`,
        r`$\lambda = \dfrac{c}{f} = \dfrac{3 \cdot 10^8}{99{,}9 \cdot 10^6}$.`,
        r`$\lambda \approx 3{,}0\ \mathrm{m}$.`,
      ],
    },
    { type: "heading", text: "Thang sóng điện từ" },
    {
      type: "text",
      text: r`Sóng điện từ có bước sóng trải từ hàng kilômét đến nhỏ hơn kích thước hạt nhân. Người ta chia chúng thành các vùng. Ranh giới giữa các vùng chỉ là gần đúng; mắt người chỉ thấy được một vùng rất hẹp.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 132" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="20" y="50" width="50" height="30"/><rect x="70" y="50" width="52" height="30"/><rect x="122" y="50" width="58" height="30"/><rect x="180" y="50" width="22" height="30" fill="#38b6ff" stroke="#38b6ff"/><rect x="202" y="50" width="60" height="30"/><rect x="262" y="50" width="56" height="30"/><line x1="20" y1="105" x2="310" y2="105" stroke-width="1.2"/><line x1="191" y1="28" x2="191" y2="48" stroke-width="1"/><g fill="currentColor" stroke="none"><text x="45" y="70" font-size="10" text-anchor="middle">tia γ</text><text x="96" y="70" font-size="10" text-anchor="middle">tia X</text><text x="151" y="70" font-size="10" text-anchor="middle">tử ngoại</text><text x="232" y="70" font-size="10" text-anchor="middle">hồng ngoại</text><text x="290" y="70" font-size="10" text-anchor="middle">vô tuyến</text><text x="191" y="22" font-size="11" text-anchor="middle">ánh sáng nhìn thấy (380–760 nm)</text><path d="M318 105 l-10 -4.5 v9 z"/><text x="165" y="122" font-size="11" text-anchor="middle">bước sóng tăng, tần số giảm</text></g></svg>`,
      caption: r`Thang sóng điện từ, xếp theo bước sóng tăng dần từ trái sang phải. Ánh sáng nhìn thấy chỉ là một khoảng hẹp từ khoảng 380 nm (tím) đến 760 nm (đỏ). Hình không vẽ theo tỉ lệ.`,
    },
    {
      type: "table",
      table: {
        head: ["Vùng", "Bước sóng (gần đúng)", "Ứng dụng"],
        rows: [
          ["Sóng vô tuyến", r`từ khoảng $1\ \mathrm{mm}$ trở lên`, "phát thanh, truyền hình, điện thoại, wifi, radar, lò vi sóng"],
          ["Tia hồng ngoại", r`$760\ \mathrm{nm}$ đến $1\ \mathrm{mm}$`, "điều khiển từ xa, sưởi, camera nhìn đêm"],
          ["Ánh sáng nhìn thấy", r`$380\ \mathrm{nm}$ đến $760\ \mathrm{nm}$`, "chiếu sáng, quang hợp, nhìn thấy mọi vật"],
          ["Tia tử ngoại", r`$10\ \mathrm{nm}$ đến $380\ \mathrm{nm}$`, "khử trùng nước và dụng cụ, soi tiền giả"],
          ["Tia X", r`$10^{-11}\ \mathrm{m}$ đến $10^{-8}\ \mathrm{m}$`, "chụp X quang, kiểm tra hành lí ở sân bay"],
          ["Tia gamma", r`dưới $10^{-11}\ \mathrm{m}$`, "xạ trị ung thư, khử trùng thực phẩm"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một bức xạ có tần số $6 \cdot 10^{14}\ \mathrm{Hz}$ truyền trong chân không. Tính bước sóng và cho biết bức xạ này thuộc vùng nào.`,
      steps: [
        r`$\lambda = \dfrac{c}{f} = \dfrac{3 \cdot 10^8}{6 \cdot 10^{14}} = 5 \cdot 10^{-7}\ \mathrm{m}$.`,
        r`Đổi: $\lambda = 500\ \mathrm{nm}$.`,
        r`$380\ \mathrm{nm} < 500\ \mathrm{nm} < 760\ \mathrm{nm}$: đây là ánh sáng nhìn thấy (màu lục lam).`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Sóng điện từ là điện từ trường lan truyền; $\vec{E} \perp \vec{B}$ và cùng vuông góc với phương truyền, nên là sóng ngang. Truyền được trong chân không với $c = 3 \cdot 10^8\ \mathrm{m/s}$, $\lambda = \dfrac{c}{f}$. Bước sóng tăng dần: tia gamma, tia X, tử ngoại, ánh sáng nhìn thấy, hồng ngoại, sóng vô tuyến.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên đổi MHz, GHz ra Hz. $1\ \mathrm{MHz} = 10^6\ \mathrm{Hz}$, $1\ \mathrm{GHz} = 10^9\ \mathrm{Hz}$.`,
        r`Lỗi hay gặp: nghĩ tia hồng ngoại có bước sóng ngắn hơn ánh sáng đỏ. "Hồng ngoại" là ngoài vùng đỏ, bước sóng dài hơn; "tử ngoại" là ngoài vùng tím, bước sóng ngắn hơn.`,
        r`Lỗi hay gặp: cho rằng sóng điện từ cũng cần môi trường như sóng âm. Sóng điện từ truyền tốt nhất trong chân không.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong chân không, sóng điện từ truyền với tốc độ`,
      options: [r`$340\ \mathrm{m/s}$.`, r`$3 \cdot 10^5\ \mathrm{m/s}$.`, r`$1\,500\ \mathrm{m/s}$.`, r`$3 \cdot 10^8\ \mathrm{m/s}$.`],
      answer: 3,
      explain: r`Mọi sóng điện từ, từ sóng vô tuyến đến tia gamma, đều truyền trong chân không với cùng tốc độ $c = 3 \cdot 10^8\ \mathrm{m/s}$. $340\ \mathrm{m/s}$ là tốc độ âm trong không khí.`,
    },
    {
      kind: "choice",
      q: r`Dãy nào sau đây xếp các bức xạ theo thứ tự bước sóng tăng dần?`,
      options: [
        r`Tia X, tia gamma, ánh sáng nhìn thấy, tia hồng ngoại.`,
        r`Tia gamma, tia tử ngoại, ánh sáng nhìn thấy, sóng vô tuyến.`,
        r`Sóng vô tuyến, tia hồng ngoại, tia tử ngoại, tia X.`,
        r`Tia tử ngoại, tia X, tia hồng ngoại, sóng vô tuyến.`,
      ],
      answer: 1,
      explain: r`Bước sóng tăng dần: tia gamma, tia X, tử ngoại, ánh sáng nhìn thấy, hồng ngoại, sóng vô tuyến. Chỉ dãy thứ hai giữ đúng thứ tự này. Dãy thứ ba xếp theo bước sóng giảm dần.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về sóng điện từ.`,
      statements: [
        { text: r`Tại mỗi điểm, vectơ cường độ điện trường và vectơ cảm ứng từ vuông góc với nhau và vuông góc với phương truyền sóng.`, answer: true, explain: r`Đây là đặc điểm của sóng điện từ, cho thấy nó là sóng ngang.` },
        { text: r`Sóng điện từ không truyền được trong chân không.`, answer: false, explain: r`Sóng điện từ truyền được trong chân không, ví dụ ánh sáng từ Mặt Trời tới Trái Đất.` },
        { text: r`Tia hồng ngoại có bước sóng ngắn hơn ánh sáng tím.`, answer: false, explain: r`Tia hồng ngoại có bước sóng dài hơn ánh sáng đỏ, nên càng dài hơn ánh sáng tím.` },
        { text: r`Lò vi sóng dùng sóng thuộc vùng sóng vô tuyến để làm nóng thức ăn.`, answer: true, explain: r`Vi sóng (vi ba) có bước sóng cỡ vài xentimét, thuộc vùng sóng vô tuyến.` },
      ],
    },
    {
      kind: "short",
      q: r`Một bức xạ có tần số $5 \cdot 10^{14}\ \mathrm{Hz}$ truyền trong chân không. Bước sóng của bức xạ này bằng bao nhiêu nanômét?`,
      answer: "600",
      steps: [
        r`$\lambda = \dfrac{c}{f} = \dfrac{3 \cdot 10^8}{5 \cdot 10^{14}} = 6 \cdot 10^{-7}\ \mathrm{m}$.`,
        r`Đổi: $1\ \mathrm{nm} = 10^{-9}\ \mathrm{m}$, nên $\lambda = 600\ \mathrm{nm}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một trạm radar phát sóng điện từ tới một máy bay rồi nhận sóng phản xạ trở về sau $0{,}4\ \mathrm{ms}$ kể từ lúc phát. Lấy tốc độ sóng $c = 3 \cdot 10^8\ \mathrm{m/s}$. Máy bay cách trạm bao nhiêu kilômét?`,
      answer: "60",
      steps: [
        r`Đổi $t = 0{,}4\ \mathrm{ms} = 4 \cdot 10^{-4}\ \mathrm{s}$.`,
        r`Sóng đi đến máy bay rồi quay lại, quãng đường bằng $2d$: $2d = ct = 3 \cdot 10^8 \cdot 4 \cdot 10^{-4} = 1{,}2 \cdot 10^5\ \mathrm{m}$.`,
        r`$d = 6 \cdot 10^4\ \mathrm{m} = 60\ \mathrm{km}$.`,
      ],
    },
  ],
};
