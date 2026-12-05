// Hóa học 11, chương 2: Oxide của nitrogen (NOx), mưa acid, nitric acid (tính acid, tính oxi hóa, sản xuất), hiện tượng phú dưỡng.
const r = String.raw;

export default {
  title: "Oxide của nitrogen và nitric acid",
  goals: [
    r`Nêu được nguồn gốc và tác hại của các oxide của nitrogen ($\mathrm{NO_x}$), giải thích được sự hình thành mưa acid.`,
    r`Nêu được tính chất của nitric acid: tính acid mạnh và tính oxi hóa mạnh.`,
    r`Viết được các phản ứng sản xuất nitric acid từ ammonia và giải thích được hiện tượng phú dưỡng.`,
  ],
  blocks: [
    { type: "heading", text: "Oxide của nitrogen" },
    {
      type: "text",
      text: r`Nitrogen tạo nhiều oxide. Hai oxide quan trọng nhất với môi trường là $\mathrm{NO}$ và $\mathrm{NO_2}$, gọi chung là $\mathrm{NO_x}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Oxide", r`$\mathrm{NO}$`, r`$\mathrm{NO_2}$`],
        rows: [
          ["Tên gọi", "nitrogen monoxide", "nitrogen dioxide"],
          ["Màu", "không màu", "nâu đỏ"],
          ["Đặc điểm", r`Gặp không khí bị oxi hóa ngay: $\mathrm{2NO + O_2 \to 2NO_2}$`, "Mùi hắc, rất độc, tan trong nước tạo acid"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Nguồn tự nhiên: sấm sét, núi lửa, hoạt động của vi khuẩn.`,
        r`Nguồn nhân tạo: khí thải động cơ xe, nhà máy nhiệt điện, lò đốt. Ở nhiệt độ cao trong động cơ, $\mathrm{N_2}$ và $\mathrm{O_2}$ của không khí phản ứng tạo $\mathrm{NO}$.`,
        r`Khí $\mathrm{NO_2}$ gây hại cho đường hô hấp và góp phần tạo khói mù quang hóa ở các thành phố đông xe.`,
      ],
    },
    {
      type: "key",
      title: "Mưa acid",
      text: r`Nước mưa bình thường có pH khoảng 5,6 do hòa tan $\mathrm{CO_2}$. Mưa có pH nhỏ hơn 5,6 gọi là mưa acid. Nguyên nhân chính là $\mathrm{NO_x}$ và $\mathrm{SO_2}$ trong không khí bị chuyển thành nitric acid và sulfuric acid, ví dụ: $\mathrm{4NO_2 + O_2 + 2H_2O \to 4HNO_3}$. Mưa acid làm chua đất, hồ nước, hại cây cối, ăn mòn công trình bằng đá vôi và kim loại.`,
    },
    { type: "heading", text: "Nitric acid" },
    {
      type: "text",
      text: r`Nitric acid $\mathrm{HNO_3}$ tinh khiết là chất lỏng không màu, bốc khói mạnh trong không khí ẩm. Khi có ánh sáng, nitric acid bị phân hủy một phần: $\mathrm{4HNO_3 \to 4NO_2 + O_2 + 2H_2O}$. Khí $\mathrm{NO_2}$ tan vào làm acid có màu vàng, nên nitric acid được đựng trong chai tối màu.`,
    },
    {
      type: "key",
      title: "Tính acid mạnh",
      text: r`$\mathrm{HNO_3}$ là acid mạnh, phân li hoàn toàn: $\mathrm{HNO_3 \to H^+ + NO_3^-}$. Nó làm quỳ tím hóa đỏ, tác dụng với basic oxide, base và muối của acid yếu hơn. Ví dụ: $\mathrm{CaCO_3 + 2HNO_3 \to Ca(NO_3)_2 + CO_2 + H_2O}$.`,
    },
    {
      type: "key",
      title: "Tính oxi hóa mạnh",
      text: r`N trong $\mathrm{HNO_3}$ có số oxi hóa $+5$, cao nhất. Nitric acid oxi hóa được hầu hết kim loại (trừ vàng, platinum), kể cả kim loại đứng sau hydrogen như đồng, bạc. Khi đó kim loại lên số oxi hóa cao, và không có khí $\mathrm{H_2}$ thoát ra. Sản phẩm khử thường là $\mathrm{NO_2}$ (acid đặc) hoặc $\mathrm{NO}$ (acid loãng).`,
    },
    {
      type: "list",
      items: [
        r`Với acid đặc: $\mathrm{Cu + 4HNO_3 \to Cu(NO_3)_2 + 2NO_2 + 2H_2O}$ (khí nâu đỏ).`,
        r`Với acid loãng: $\mathrm{3Cu + 8HNO_3 \to 3Cu(NO_3)_2 + 2NO + 4H_2O}$ (khí không màu, hóa nâu trong không khí).`,
        r`Nhôm, sắt, chromium bị thụ động trong nitric acid đặc, nguội: bề mặt kim loại có lớp oxide bền bảo vệ nên không phản ứng tiếp.`,
        r`Nitric acid đặc, nóng còn oxi hóa được một số phi kim: $\mathrm{C + 4HNO_3 \to CO_2 + 4NO_2 + 2H_2O}$.`,
      ],
    },
    { type: "heading", text: "Sản xuất và ứng dụng" },
    {
      type: "text",
      text: r`Trong công nghiệp, nitric acid được sản xuất từ ammonia qua ba giai đoạn: $\mathrm{4NH_3 + 5O_2 \to 4NO + 6H_2O}$ (xúc tác Pt, 850 – 900 °C); $\mathrm{2NO + O_2 \to 2NO_2}$; $\mathrm{4NO_2 + O_2 + 2H_2O \to 4HNO_3}$. Nitric acid dùng chủ yếu để sản xuất phân bón như ammonium nitrate, ngoài ra để sản xuất thuốc nổ, phẩm nhuộm, dược phẩm.`,
    },
    {
      type: "key",
      title: "Hiện tượng phú dưỡng",
      text: r`Phân bón, nước thải sinh hoạt và chăn nuôi chứa nhiều ion nitrate, phosphate chảy xuống ao hồ. Nguồn dinh dưỡng dư thừa làm tảo và rong phát triển rất nhanh, phủ kín mặt nước. Khi tảo chết và bị phân hủy, oxygen hòa tan trong nước cạn dần, cá và các sinh vật khác chết. Đó là hiện tượng phú dưỡng.`,
    },
    {
      type: "example",
      q: r`Hòa tan hoàn toàn 1,92 g Cu trong dung dịch $\mathrm{HNO_3}$ loãng dư, sản phẩm khử duy nhất là $\mathrm{NO}$. Tính thể tích khí $\mathrm{NO}$ ở điều kiện chuẩn (làm tròn đến hàng phần trăm). Cho Cu = 64; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      steps: [
        r`Số mol Cu: $1{,}92 : 64 = 0{,}03$ mol.`,
        r`$\mathrm{3Cu + 8HNO_3 \to 3Cu(NO_3)_2 + 2NO + 4H_2O}$: cứ 3 mol Cu tạo 2 mol $\mathrm{NO}$.`,
        r`$n_{\mathrm{NO}} = 0{,}03 \cdot \dfrac{2}{3} = 0{,}02$ mol.`,
        r`$V = 0{,}02 \cdot 24{,}79 = 0{,}4958$ L, làm tròn: $0{,}50$ L.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kim loại nào sau đây bị thụ động trong dung dịch $\mathrm{HNO_3}$ đặc, nguội?`,
      options: [r`Cu.`, r`Ag.`, r`Al.`, r`Mg.`],
      answer: 2,
      explain: r`Nhôm, sắt, chromium bị thụ động trong $\mathrm{HNO_3}$ đặc, nguội vì có lớp oxide bền phủ bề mặt. Cu, Ag, Mg đều tan trong $\mathrm{HNO_3}$ đặc, nguội.`,
    },
    {
      kind: "choice",
      q: r`Nguyên nhân chính gây ra hiện tượng phú dưỡng ở ao hồ là`,
      options: [
        r`nước hồ chứa nhiều ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$.`,
        r`nước hồ chứa quá nhiều ion nitrate và phosphate.`,
        r`nước mưa acid làm pH của hồ giảm mạnh.`,
        r`khí $\mathrm{CO_2}$ trong không khí tan vào nước hồ.`,
      ],
      answer: 1,
      explain: r`Nitrate và phosphate từ phân bón, nước thải là nguồn dinh dưỡng cho tảo. Dư thừa chúng làm tảo phát triển quá mức, khi tảo chết thì phân hủy làm cạn oxygen trong nước.`,
    },
    {
      kind: "tf",
      q: r`Các phát biểu sau về oxide của nitrogen và nitric acid.`,
      statements: [
        {
          text: r`Nitrogen monoxide ($\mathrm{NO}$) là chất khí màu nâu đỏ.`,
          answer: false,
          explain: r`$\mathrm{NO}$ là khí không màu. Khí màu nâu đỏ là $\mathrm{NO_2}$, tạo ra khi $\mathrm{NO}$ gặp oxygen trong không khí.`,
        },
        {
          text: r`Nước mưa có pH nhỏ hơn 5,6 được gọi là mưa acid.`,
          answer: true,
          explain: r`Nước mưa bình thường có pH khoảng 5,6 do hòa tan $\mathrm{CO_2}$. Khi có thêm acid tạo từ $\mathrm{NO_x}$, $\mathrm{SO_2}$ thì pH nhỏ hơn 5,6, gọi là mưa acid.`,
        },
        {
          text: r`Nitric acid đặc được đựng trong chai tối màu vì nó bị ánh sáng phân hủy.`,
          answer: true,
          explain: r`Dưới ánh sáng: $\mathrm{4HNO_3 \to 4NO_2 + O_2 + 2H_2O}$. Chai tối màu hạn chế ánh sáng, giữ acid ít bị phân hủy.`,
        },
        {
          text: r`Cho sắt vào dung dịch $\mathrm{HNO_3}$ loãng thì có khí $\mathrm{H_2}$ thoát ra.`,
          answer: false,
          explain: r`Trong $\mathrm{HNO_3}$, chất oxi hóa là N có số oxi hóa $+5$, không phải $\mathrm{H^+}$. Sắt bị oxi hóa lên $+3$, sản phẩm khử là $\mathrm{NO}$ (hoặc các hợp chất khác của nitrogen), không có $\mathrm{H_2}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Hòa tan hoàn toàn 4,8 g Cu trong dung dịch $\mathrm{HNO_3}$ đặc dư, sản phẩm khử duy nhất là $\mathrm{NO_2}$. Thể tích khí $\mathrm{NO_2}$ thu được ở điều kiện chuẩn là bao nhiêu lít? (Làm tròn kết quả đến hàng phần trăm.) Cho Cu = 64; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      answer: "3,72",
      steps: [
        r`Số mol Cu: $4{,}8 : 64 = 0{,}075$ mol.`,
        r`$\mathrm{Cu + 4HNO_3 \to Cu(NO_3)_2 + 2NO_2 + 2H_2O}$, nên $n_{\mathrm{NO_2}} = 2 \cdot 0{,}075 = 0{,}15$ mol.`,
        r`$V = 0{,}15 \cdot 24{,}79 = 3{,}7185$ L.`,
        r`Làm tròn đến hàng phần trăm: $V \approx 3{,}72$ L.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nhà máy sản xuất nitric acid từ 3,4 tấn ammonia, hiệu suất của cả quá trình là 80%. Khối lượng dung dịch $\mathrm{HNO_3}$ 63% thu được là bao nhiêu tấn? Cho H = 1; N = 14; O = 16.`,
      answer: "16",
      steps: [
        r`Mỗi phân tử $\mathrm{NH_3}$ cuối cùng cho một phân tử $\mathrm{HNO_3}$ (bảo toàn N): $\mathrm{NH_3 \to NO \to NO_2 \to HNO_3}$.`,
        r`Cứ 17 tấn $\mathrm{NH_3}$ cho 63 tấn $\mathrm{HNO_3}$, nên 3,4 tấn cho theo lí thuyết $3{,}4 \cdot \dfrac{63}{17} = 12{,}6$ tấn.`,
        r`Hiệu suất 80%: $12{,}6 \cdot 0{,}8 = 10{,}08$ tấn $\mathrm{HNO_3}$.`,
        r`Khối lượng dung dịch 63%: $10{,}08 : 0{,}63 = 16$ tấn.`,
      ],
    },
  ],
};
