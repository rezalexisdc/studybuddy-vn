// Công nghệ 11 (Công nghiệp), chương 2: Vật liệu kim loại và hợp kim.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Vật liệu kim loại và hợp kim",
  goals: [
    r`Phân biệt được gang và thép theo hàm lượng carbon, nêu được tính chất và công dụng của chúng.`,
    r`Nêu được tính chất, công dụng của nhôm, đồng và hợp kim của chúng.`,
    r`Chọn được kim loại phù hợp cho một chi tiết dựa vào tính chất của nó.`,
  ],
  blocks: [
    { type: "heading", text: "Kim loại đen: gang và thép" },
    {
      type: "text",
      text: r`Kim loại đen là sắt và hợp kim của sắt với carbon (thêm một ít nguyên tố khác). Hai loại chính là gang và thép. Chúng khác nhau trước hết ở lượng carbon.`,
    },
    {
      type: "key",
      title: "Gang hay thép? Nhìn vào lượng carbon",
      text: r`Thép: hàm lượng carbon không quá 2,14%. Gang: hàm lượng carbon lớn hơn 2,14%. Carbon càng nhiều thì hợp kim càng cứng và càng giòn.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại", "Đặc điểm", "Công dụng"],
        rows: [
          ["Gang xám", "Carbon chủ yếu ở dạng graphite, dễ đúc, chịu nén tốt, giảm rung, nhưng giòn", "Thân máy, bệ máy, vỏ hộp số, nắp cống"],
          ["Gang trắng", "Rất cứng, rất giòn, khó cắt gọt", "Chi tiết cần chống mài mòn như bi nghiền; làm nguyên liệu luyện thép"],
          ["Thép carbon", "Bền, dẻo hơn gang, rèn, hàn được; ít carbon thì dẻo, nhiều carbon thì cứng", "Thép xây dựng, ống, tấm, trục, bánh răng, dụng cụ"],
          ["Thép hợp kim", "Thêm crom, niken, mangan... để bền hơn, chống gỉ, chịu nhiệt", "Thép không gỉ (inox), lò xo, dao cắt, chi tiết máy quan trọng"],
        ],
      },
    },

    { type: "heading", text: "Kim loại màu: nhôm, đồng và hợp kim" },
    {
      type: "table",
      table: {
        head: ["Vật liệu", "Tính chất nổi bật", "Công dụng"],
        rows: [
          ["Nhôm", "Nhẹ (khoảng 2,7 g/cm³), dẫn điện, dẫn nhiệt tốt, chống ăn mòn trong không khí, dẻo, dễ gia công", "Dây điện cao thế, nồi, khung cửa, vỏ lon"],
          ["Hợp kim nhôm (ví dụ duralumin: nhôm với đồng, magnesium...)", "Nhẹ mà bền hơn nhôm nguyên chất nhiều", "Thân máy bay, vành xe, piston động cơ"],
          ["Đồng", "Dẫn điện rất tốt, dẫn nhiệt tốt, dẻo, chống ăn mòn; nặng (khoảng 8,9 g/cm³)", "Dây điện, cuộn dây động cơ, ống trao đổi nhiệt"],
          ["Đồng thau (đồng với kẽm)", "Bền, cứng hơn đồng, dễ gia công, màu vàng", "Vòi nước, van, chi tiết trang trí, ổ khoá"],
          ["Đồng thanh (đồng với thiếc hoặc nguyên tố khác)", "Chịu mài mòn, chống ăn mòn, dễ đúc", "Bạc lót trục, bánh vít, tượng đúc"],
        ],
      },
    },
    {
      type: "text",
      text: r`Kim loại màu thường đắt hơn thép, nên chỉ dùng khi cần những tính chất mà thép không có: nhẹ, dẫn điện tốt hoặc không gỉ.`,
    },
    {
      type: "key",
      title: "Khối lượng chi tiết",
      text: r`Khối lượng $m = D \times V$, với $D$ là khối lượng riêng, $V$ là thể tích. Lấy khoảng: thép 7,85 g/cm³, nhôm 2,7 g/cm³, đồng 8,9 g/cm³.`,
    },
    {
      type: "example",
      q: r`Một tấm đỡ có thể tích $400$ cm³. Tính khối lượng nếu làm bằng thép (7,85 g/cm³) và nếu làm bằng nhôm (2,7 g/cm³). Dùng nhôm thì nhẹ đi bao nhiêu?`,
      steps: [
        r`Bằng thép: $m = 7{,}85 \times 400 = 3\,140$ g $= 3{,}14$ kg.`,
        r`Bằng nhôm: $m = 2{,}7 \times 400 = 1\,080$ g $= 1{,}08$ kg.`,
        r`Nhẹ đi: $3{,}14 - 1{,}08 = 2{,}06$ kg.`,
        r`Kết luận: thép 3,14 kg, nhôm 1,08 kg; dùng nhôm nhẹ đi 2,06 kg, tức chỉ còn khoảng một phần ba. Vì vậy máy bay, xe đua dùng nhiều hợp kim nhôm.`,
      ],
    },
    {
      type: "example",
      q: r`Chọn vật liệu: (a) bệ máy tiện nặng, cần đứng vững và ít rung; (b) lõi dây dẫn điện trong nhà; (c) dao inox nhà bếp.`,
      steps: [
        r`(a) Bệ máy có hình dạng phức tạp, cần chịu nén và giảm rung: gang xám, đúc ra rất phù hợp.`,
        r`(b) Lõi dây điện cần dẫn điện thật tốt và dẻo để uốn: đồng.`,
        r`(c) Dao cần cứng, sắc và không gỉ khi gặp nước, muối: thép hợp kim không gỉ có crom.`,
        r`Kết luận: (a) gang xám, (b) đồng, (c) thép không gỉ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một hợp kim sắt và carbon có 3,2% carbon. Đó là`,
      options: [r`thép carbon thấp.`, r`gang.`, r`đồng thau.`, r`thép hợp kim.`],
      answer: 1,
      explain: r`3,2% lớn hơn 2,14% nên đó là gang. Thép có hàm lượng carbon không quá 2,14%. Đồng thau là hợp kim của đồng và kẽm, không phải hợp kim sắt.`,
    },
    {
      kind: "choice",
      q: r`Vì sao thân máy, bệ máy thường được đúc bằng gang xám?`,
      options: [
        r`Vì gang xám rất dẻo, dễ dát mỏng.`,
        r`Vì gang xám nhẹ hơn nhôm.`,
        r`Vì gang xám dẫn điện tốt nhất.`,
        r`Vì gang xám dễ đúc, chịu nén tốt và giảm rung.`,
      ],
      answer: 3,
      explain: r`Gang xám chảy loãng, điền đầy khuôn tốt nên đúc được hình dạng phức tạp; nó chịu nén và giảm rung tốt. Gang giòn chứ không dẻo, và nặng hơn nhôm nhiều.`,
    },
    {
      kind: "choice",
      q: r`Một chi tiết bằng đồng có thể tích 50 cm³. Lấy khối lượng riêng của đồng là 8,9 g/cm³. Khối lượng chi tiết là`,
      options: [r`5,6 g.`, r`445 g.`, r`58,9 g.`, r`4 450 g.`],
      answer: 1,
      steps: [r`$m = D \times V = 8{,}9 \times 50$.`, r`$m = 445$ g.`],
    },
    {
      kind: "tf",
      q: r`Nhận định về kim loại và hợp kim.`,
      statements: [
        {
          text: r`Hợp kim nhôm được dùng nhiều trong chế tạo máy bay vì nhẹ mà vẫn bền.`,
          answer: true,
          explain: r`Khối lượng riêng của nhôm chỉ khoảng một phần ba thép, còn hợp kim nhôm bền hơn nhôm nguyên chất nhiều.`,
        },
        {
          text: r`Đồng thau là hợp kim của đồng với thiếc.`,
          answer: false,
          explain: r`Đồng thau là đồng với kẽm. Hợp kim của đồng với thiếc là đồng thanh, dùng làm bạc lót, tượng đúc.`,
        },
        {
          text: r`Thép có hàm lượng carbon càng cao thì càng dẻo.`,
          answer: false,
          explain: r`Carbon càng nhiều thì thép càng cứng nhưng càng giòn, kém dẻo.`,
        },
        {
          text: r`Thép không gỉ có thêm crom để chống ăn mòn.`,
          answer: true,
          explain: r`Crom tạo lớp màng oxide mỏng, bền trên bề mặt, ngăn thép bị gỉ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vật liệu nào phù hợp nhất để làm cuộn dây trong động cơ điện?`,
      options: [r`Gang xám.`, r`Thép carbon cao.`, r`Đồng.`, r`Gang trắng.`],
      answer: 2,
      explain: r`Cuộn dây cần dẫn điện thật tốt và dẻo để quấn, nên dùng đồng. Gang, thép dẫn điện kém hơn nhiều; gang lại giòn, không kéo thành dây được.`,
    },
  ],
};
