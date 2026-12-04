// Hóa học 12, chương 6: Hợp kim: khái niệm, tính chất so với kim loại thành phần, một số hợp kim thông dụng.
const r = String.raw;

export default {
  title: "Hợp kim",
  goals: [
    r`Nêu được khái niệm hợp kim và vì sao trong thực tế người ta dùng hợp kim nhiều hơn kim loại nguyên chất.`,
    r`So sánh được tính chất của hợp kim với các kim loại thành phần.`,
    r`Nhận biết được thành phần và ứng dụng của gang, thép, thép không gỉ, duralumin, đồng thau, đồng thiếc.`,
  ],
  blocks: [
    { type: "heading", text: "Hợp kim là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Hợp kim là vật liệu kim loại có chứa một kim loại cơ bản và một số kim loại khác hoặc phi kim. Ví dụ: thép là hợp kim của sắt với carbon và một số nguyên tố khác; đồng thau là hợp kim của đồng với kẽm.`,
    },
    {
      type: "text",
      text: r`Hợp kim thường được tạo ra bằng cách nấu chảy các thành phần với nhau rồi để nguội. Kim loại nguyên chất thường mềm hoặc dễ bị ăn mòn. Chỉ cần thêm một lượng nhỏ nguyên tố khác là tính chất đã thay đổi nhiều. Vì vậy hầu hết đồ dùng "bằng kim loại" quanh ta thật ra là hợp kim.`,
    },
    { type: "heading", text: "Tính chất của hợp kim" },
    {
      type: "text",
      text: r`Trong hợp kim vẫn có liên kết kim loại và electron tự do. Vì vậy hợp kim vẫn dẫn điện, dẫn nhiệt, có ánh kim, và có tính chất hóa học tương tự các đơn chất thành phần. Tuy nhiên, tính chất vật lí và cơ học thì khác nhiều:`,
    },
    {
      type: "table",
      table: {
        head: ["So với kim loại thành phần", "Vì sao?", "Ví dụ"],
        rows: [
          [
            "Thường cứng và bền hơn",
            "Nguyên tử lạ có kích thước khác chen vào mạng tinh thể, làm các lớp ion khó trượt lên nhau.",
            "Thép cứng hơn sắt; vàng tây (vàng pha đồng, bạc) cứng hơn vàng ta.",
          ],
          [
            "Dẫn điện, dẫn nhiệt kém hơn",
            "Mạng tinh thể kém đều đặn hơn, electron tự do bị cản trở nhiều hơn.",
            "Đồng thau dẫn điện kém đồng nguyên chất, nên lõi dây điện dùng đồng tinh khiết.",
          ],
          [
            "Nhiệt độ nóng chảy thường thấp hơn",
            "Mạng tinh thể kém đều đặn nên dễ bị phá vỡ khi đun nóng.",
            "Thiếc hàn (hợp kim thiếc – chì) nóng chảy ở khoảng 183 °C, thấp hơn cả thiếc (232 °C) và chì (327 °C).",
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Cần nhớ",
      text: r`So với kim loại thành phần, hợp kim thường cứng hơn, dẫn điện và dẫn nhiệt kém hơn, nhiệt độ nóng chảy thường thấp hơn. Tính chất hóa học thì tương tự các đơn chất tạo nên nó. Một số hợp kim còn có tính chất đặc biệt, ví dụ thép không gỉ rất khó bị ăn mòn.`,
    },
    { type: "heading", text: "Hợp kim của sắt: gang và thép" },
    {
      type: "text",
      text: r`Gang và thép đều là hợp kim của sắt với carbon, cùng một lượng nhỏ Si, Mn, S, P... Khác nhau chủ yếu ở hàm lượng carbon.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Gang", "Thép"],
        rows: [
          ["Hàm lượng carbon (theo khối lượng)", "2% đến 5%", "Dưới 2%"],
          ["Tính chất", "Cứng nhưng giòn, không rèn, không kéo sợi được", "Cứng, dẻo, đàn hồi, rèn và cán được"],
          ["Ứng dụng", "Đúc bệ máy, nắp cống, chảo gang; làm nguyên liệu luyện thép", "Xây dựng, đường ray, khung xe, tàu thủy, dụng cụ"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Luyện thép từ gang: dùng oxygen oxi hóa bớt carbon và các tạp chất (Si, Mn, S, P) trong gang nóng chảy để hạ hàm lượng của chúng.`,
        r`Thép không gỉ (inox) là thép có thêm chromium và nickel (Fe – Cr – Ni). Chromium tạo lớp oxide rất mỏng, bền, tự phủ kín bề mặt nên thép khó bị gỉ. Dùng làm dụng cụ nhà bếp, dụng cụ y tế, bồn chứa hóa chất.`,
      ],
    },
    { type: "heading", text: "Một số hợp kim khác" },
    {
      type: "table",
      table: {
        head: ["Hợp kim", "Thành phần chính", "Đặc điểm", "Ứng dụng"],
        rows: [
          ["Duralumin", "Al – Cu – Mg – Mn (nhôm chiếm khoảng 94%)", "Nhẹ gần như nhôm, cứng và bền gần như thép", "Vỏ máy bay, tàu vũ trụ, khung xe đạp"],
          ["Đồng thau", "Cu – Zn", "Màu vàng, cứng hơn đồng, dễ đúc và gia công", "Vòi nước, chi tiết máy, kèn đồng, vỏ đạn"],
          ["Đồng thiếc (bronze)", "Cu – Sn", "Cứng, bền, khó bị ăn mòn", "Chuông, tượng, trống đồng, ổ trục"],
        ],
      },
    },
    {
      type: "text",
      text: r`Vàng trang sức cũng là hợp kim. Độ tinh khiết tính theo "kara" (K): vàng 24K là vàng gần như nguyên chất, vàng 18K chứa $\dfrac{18}{24} = 75\%$ vàng về khối lượng, phần còn lại là bạc, đồng... để tăng độ cứng.`,
    },
    {
      type: "example",
      q: r`Để phân loại một mẫu hợp kim sắt – carbon, phòng thí nghiệm đốt cháy hoàn toàn 10 g mẫu trong khí oxygen dư. Toàn bộ carbon trong mẫu chuyển thành $0{,}2479$ L khí $\mathrm{CO_2}$ ở điều kiện chuẩn (1 mol khí chiếm $24{,}79$ L). Tính phần trăm khối lượng carbon trong mẫu và cho biết mẫu là gang hay thép. Cho nguyên tử khối: C = 12.`,
      steps: [
        r`Số mol $\mathrm{CO_2}$: $n = \dfrac{0{,}2479}{24{,}79} = 0{,}01$ mol.`,
        r`$\mathrm{C + O_2 \xrightarrow{t^\circ} CO_2}$ nên $n_{\mathrm{C}} = n_{\mathrm{CO_2}} = 0{,}01$ mol.`,
        r`Khối lượng carbon: $0{,}01 \times 12 = 0{,}12$ g.`,
        r`Phần trăm carbon: $\dfrac{0{,}12}{10} \times 100\% = 1{,}2\%$.`,
        r`Vì $1{,}2\% < 2\%$ nên mẫu là thép.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phát biểu nào dưới đây về gang và thép là đúng?`,
      options: [
        r`Gang và thép đều là hợp kim của sắt với chromium và nickel.`,
        r`Gang chứa ít carbon hơn thép nên dẻo hơn thép.`,
        r`Thép là hợp kim của sắt với carbon, trong đó carbon chiếm dưới 2% khối lượng.`,
        r`Gang dễ rèn, dễ kéo sợi nên được dùng làm dây cáp cầu treo.`,
      ],
      answer: 2,
      explain: r`Gang và thép đều là hợp kim sắt – carbon; gang có 2% đến 5% carbon, thép có dưới 2% carbon. Gang nhiều carbon hơn nên cứng và giòn, không rèn hay kéo sợi được. Hợp kim Fe – Cr – Ni là thép không gỉ.`,
    },
    {
      kind: "choice",
      q: r`Vỏ máy bay cần vật liệu vừa nhẹ vừa bền. Hợp kim nào dưới đây thường được dùng cho mục đích này?`,
      options: [r`Gang.`, r`Duralumin.`, r`Đồng thau.`, r`Đồng thiếc.`],
      answer: 1,
      explain: r`Duralumin là hợp kim của nhôm với đồng, magnesium, manganese: nhẹ gần như nhôm nhưng cứng và bền hơn nhiều. Gang, đồng thau, đồng thiếc đều nặng (khối lượng riêng khoảng 7 đến 9 $\mathrm{g/cm^3}$).`,
    },
    {
      kind: "choice",
      q: r`Lõi dây điện trong nhà được làm bằng đồng tinh khiết mà không làm bằng đồng thau (hợp kim Cu – Zn), dù đồng thau cứng hơn. Lí do chính là`,
      options: [
        r`đồng thau dẫn điện kém hơn đồng tinh khiết.`,
        r`đồng thau không có electron tự do nên không dẫn điện.`,
        r`đồng thau có nhiệt độ nóng chảy cao hơn đồng.`,
        r`đồng thau phản ứng mạnh với nước ở nhiệt độ thường.`,
      ],
      answer: 0,
      explain: r`Hợp kim thường dẫn điện kém hơn kim loại thành phần, vì mạng tinh thể kém đều đặn nên electron tự do bị cản trở nhiều hơn. Đồng thau vẫn có electron tự do và vẫn dẫn điện, chỉ là kém hơn đồng. Nó không phản ứng với nước ở nhiệt độ thường.`,
    },
    {
      kind: "tf",
      q: r`Một cửa hàng bán hai loại dao làm bếp: dao bằng thép carbon thông thường và dao bằng thép không gỉ (inox, có thêm chromium và nickel). Người bán cho biết dao thép carbon nếu để ướt sẽ gỉ sau vài ngày, còn dao inox thì gần như không gỉ.`,
      statements: [
        {
          text: r`Cả hai loại thép trên đều có kim loại cơ bản là sắt.`,
          answer: true,
          explain: r`Thép là hợp kim của sắt. Thép không gỉ cũng là thép, có thêm Cr và Ni.`,
        },
        {
          text: r`Thép không gỉ khó bị ăn mòn vì chromium tạo lớp oxide mỏng, bền phủ kín bề mặt.`,
          answer: true,
          explain: r`Lớp chromium oxide rất mỏng và bền ngăn không khí, nước tiếp xúc với kim loại bên trong.`,
        },
        {
          text: r`Thép carbon thông thường chứa từ 2% đến 5% carbon về khối lượng.`,
          answer: false,
          explain: r`Hàm lượng carbon 2% đến 5% là của gang. Thép chứa dưới 2% carbon.`,
        },
        {
          text: r`Vì là hợp kim nên thép không gỉ không còn dẫn điện và dẫn nhiệt.`,
          answer: false,
          explain: r`Hợp kim vẫn có electron tự do nên vẫn dẫn điện, dẫn nhiệt, chỉ kém hơn kim loại nguyên chất. Nồi inox vẫn dùng để đun nấu được.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một tiệm kim hoàn có một chiếc nhẫn vàng 18K nặng $4{,}0$ g. Biết vàng 24K được coi là vàng nguyên chất, và phần còn lại trong vàng 18K là bạc và đồng.`,
      statements: [
        {
          text: r`Vàng 18K là một hợp kim.`,
          answer: true,
          explain: r`Vàng 18K gồm vàng (kim loại cơ bản) và các kim loại khác như bạc, đồng, nên là hợp kim.`,
        },
        {
          text: r`Người ta pha thêm bạc, đồng vào vàng chủ yếu để nhẫn mềm hơn, dễ uốn hơn.`,
          answer: false,
          explain: r`Vàng nguyên chất rất mềm, dễ móp và trầy xước. Pha thêm kim loại khác để hợp kim cứng hơn, giữ được hình dạng.`,
        },
        {
          text: r`Chiếc nhẫn chứa $3{,}0$ g vàng.`,
          answer: true,
          steps: [
            r`Vàng 18K chứa $\dfrac{18}{24} = 75\%$ vàng về khối lượng.`,
            r`Khối lượng vàng: $4{,}0 \times 75\% = 3{,}0$ g.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Ngâm chiếc nhẫn trong dung dịch HCl loãng thì vàng trong nhẫn tan dần.`,
          answer: false,
          explain: r`Tính chất hóa học của hợp kim tương tự các đơn chất thành phần. Vàng không phản ứng với dung dịch HCl.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Để kiểm tra thành phần một mẫu đồng thau (chỉ gồm đồng và kẽm), người ta hòa tan 10 g bột mẫu trong dung dịch HCl dư. Sau khi phản ứng kết thúc, thu được $1{,}2395$ L khí hydrogen ở điều kiện chuẩn (1 mol khí chiếm $24{,}79$ L). Phần trăm khối lượng của đồng trong mẫu là bao nhiêu? Cho nguyên tử khối: Cu = 64; Zn = 65. (Làm tròn kết quả đến hàng phần mười.)`,
      answer: "67,5",
      steps: [
        r`Chỉ kẽm phản ứng với HCl: $\mathrm{Zn + 2HCl \to ZnCl_2 + H_2}$. Đồng không phản ứng.`,
        r`Số mol khí: $n_{\mathrm{H_2}} = \dfrac{1{,}2395}{24{,}79} = 0{,}05$ mol.`,
        r`$n_{\mathrm{Zn}} = n_{\mathrm{H_2}} = 0{,}05$ mol, nên $m_{\mathrm{Zn}} = 0{,}05 \times 65 = 3{,}25$ g.`,
        r`Khối lượng đồng: $10 - 3{,}25 = 6{,}75$ g.`,
        r`Phần trăm khối lượng đồng: $\dfrac{6{,}75}{10} \times 100\% = 67{,}5\%$.`,
      ],
    },
  ],
};
