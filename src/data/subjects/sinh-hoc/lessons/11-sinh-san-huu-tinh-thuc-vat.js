// Sinh học 11, chương 5 (Sinh sản ở sinh vật): Sinh sản hữu tính ở thực vật có hoa.
const r = String.raw;

const sshtTuiPhoi = `<svg viewBox="0 0 380 280" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<defs><marker id="ssht-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<path d="M112 238 C 30 230, 22 150, 30 100 C 40 40, 90 12, 120 12 C 150 12, 200 40, 210 100 C 218 150, 210 230, 128 238" fill="none" stroke-width="1.2"/>
<ellipse cx="120" cy="125" rx="52" ry="92" fill="none" stroke-width="1.6"/>
<g fill="none" stroke-width="1.2"><circle cx="102" cy="52" r="10"/><circle cx="120" cy="44" r="10"/><circle cx="138" cy="52" r="10"/></g>
<g stroke="none"><circle cx="102" cy="52" r="2.5"/><circle cx="120" cy="44" r="2.5"/><circle cx="138" cy="52" r="2.5"/></g>
<g fill="none" stroke-width="1.4"><circle cx="110" cy="120" r="7"/><circle cx="130" cy="120" r="7"/></g>
<g stroke="none" opacity="0.7"><circle cx="110" cy="120" r="3"/><circle cx="130" cy="120" r="3"/></g>
<g fill="none" stroke-width="1.2"><ellipse cx="100" cy="196" rx="9" ry="14"/><ellipse cx="140" cy="196" rx="9" ry="14"/></g>
<circle cx="120" cy="176" r="13" fill="currentColor" opacity="0.3" stroke-width="1.4"/>
<path d="M114 276 L114 222 Q114 212 120 210 Q126 212 126 222 L126 276" fill="none" stroke-width="1.2"/>
<g stroke="none"><ellipse cx="120" cy="228" rx="3.5" ry="5"/><ellipse cx="120" cy="248" rx="3.5" ry="5"/></g>
<g stroke-width="1.1" fill="none" stroke-dasharray="3 2" marker-end="url(#ssht-arrow)"><path d="M117 224 Q106 206 114 190"/><path d="M124 244 Q156 200 132 128"/></g>
<g stroke-width="0.7" fill="none"><line x1="148" y1="52" x2="226" y2="40"/><line x1="138" y1="120" x2="226" y2="104"/><line x1="151" y1="138" x2="226" y2="140"/><line x1="134" y1="178" x2="226" y2="176"/><line x1="149" y1="200" x2="226" y2="212"/><line x1="127" y1="252" x2="226" y2="252"/><line x1="82" y1="254" x2="110" y2="240"/></g>
<g stroke="none">
<text x="230" y="44">3 tế bào đối cực (n)</text>
<text x="230" y="102">2 nhân cực (n + n)</text><text x="230" y="115">trong tế bào trung tâm</text>
<text x="230" y="144">túi phôi</text>
<text x="230" y="180">tế bào trứng (n)</text>
<text x="230" y="216">2 tế bào kèm (n)</text>
<text x="230" y="248">ống phấn mang</text><text x="230" y="261">2 giao tử đực (n)</text>
<text x="40" y="262">lỗ noãn</text><text x="160" y="22" font-size="10">vỏ noãn</text>
</g>
</svg>`;

export default {
  title: "Sinh sản hữu tính ở thực vật có hoa",
  goals: [
    r`Mô tả được cấu tạo của hoa và quá trình hình thành hạt phấn, túi phôi.`,
    r`Trình bày được thụ phấn, thụ tinh kép và sự hình thành hạt, quả.`,
    r`Tính được số nhiễm sắc thể trong các loại tế bào (phôi $2n$, nội nhũ $3n$) và số tế bào cần cho một số hạt.`,
  ],
  blocks: [
    { type: "heading", text: "Hoa: cơ quan sinh sản" },
    {
      type: "text",
      text: r`Sinh sản hữu tính là hình thức sinh sản có sự kết hợp giữa giao tử đực và giao tử cái tạo thành hợp tử, hợp tử phát triển thành cơ thể mới. Ở thực vật có hoa, cơ quan sinh sản là hoa.`,
    },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Cấu tạo", "Vai trò"],
        rows: [
          ["Đài, tràng (cánh hoa)", "Bao ngoài cùng", "Bảo vệ, thu hút côn trùng"],
          ["Nhị (cơ quan sinh sản đực)", "Chỉ nhị và bao phấn", "Bao phấn tạo hạt phấn"],
          ["Nhụy (cơ quan sinh sản cái)", "Đầu nhụy, vòi nhụy, bầu nhụy chứa noãn", "Noãn chứa túi phôi; bầu nhụy sau này thành quả"],
        ],
      },
    },
    { type: "heading", text: "Hình thành hạt phấn và túi phôi" },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Hạt phấn (trong bao phấn)", "Túi phôi (trong noãn)"],
        rows: [
          ["Giảm phân", "1 tế bào mẹ hạt phấn ($2n$) tạo 4 tiểu bào tử ($n$)", "1 tế bào mẹ đại bào tử ($2n$) tạo 4 đại bào tử ($n$); 3 cái tiêu biến, chỉ 1 cái sống"],
          ["Nguyên phân", "Mỗi tiểu bào tử nguyên phân 1 lần thành hạt phấn có 2 tế bào: tế bào ống phấn và tế bào sinh sản", "Đại bào tử còn lại nguyên phân 3 lần liên tiếp tạo túi phôi có 8 nhân"],
          ["Kết quả", "Tế bào sinh sản nguyên phân 1 lần nữa tạo 2 giao tử đực", "Túi phôi 7 tế bào: 1 trứng, 2 tế bào kèm, 3 tế bào đối cực, 1 tế bào trung tâm chứa 2 nhân cực"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`1 tế bào mẹ hạt phấn cho 4 hạt phấn; mỗi hạt phấn cho 2 giao tử đực. 1 tế bào mẹ đại bào tử chỉ cho 1 túi phôi (8 nhân, 7 tế bào), trong đó có 1 tế bào trứng.`,
    },
    { type: "heading", text: "Thụ phấn" },
    {
      type: "text",
      text: r`Thụ phấn là quá trình hạt phấn được chuyển từ bao phấn đến đầu nhụy. Tự thụ phấn là hạt phấn rơi lên đầu nhụy của chính hoa đó (hoặc hoa khác cùng cây). Thụ phấn chéo là hạt phấn của cây này đến đầu nhụy của cây khác cùng loài, nhờ gió, côn trùng, chim, nước hoặc con người.`,
    },
    {
      type: "text",
      text: r`Hạt phấn rơi trên đầu nhụy sẽ nảy mầm: tế bào ống phấn tạo ống phấn mọc xuyên qua vòi nhụy, mang 2 giao tử đực đến noãn và đi vào túi phôi qua lỗ noãn.`,
    },
    { type: "heading", text: "Thụ tinh kép" },
    {
      type: "figure",
      svg: sshtTuiPhoi,
      caption: r`Ống phấn đưa 2 giao tử đực vào túi phôi. Một giao tử hợp với trứng, giao tử kia hợp với 2 nhân cực.`,
    },
    {
      type: "key",
      title: "Thụ tinh kép (chỉ có ở thực vật hạt kín)",
      text: r`Giao tử đực thứ nhất $(n)$ + tế bào trứng $(n)$ tạo hợp tử $(2n)$, phát triển thành phôi. Giao tử đực thứ hai $(n)$ + 2 nhân cực $(n + n)$ tạo nhân tam bội $(3n)$, phát triển thành nội nhũ nuôi phôi.`,
    },
    {
      type: "text",
      text: r`Nhờ thụ tinh kép, nội nhũ chỉ được tạo ra khi có thụ tinh, nên cây không tốn chất dinh dưỡng cho những noãn không được thụ tinh.`,
    },
    {
      type: "example",
      q: r`Một loài thực vật có $2n = 20$. Quá trình hình thành giao tử và thụ tinh diễn ra bình thường. Cho biết số nhiễm sắc thể trong: tế bào ống phấn, giao tử đực, tế bào đối cực, hợp tử, tế bào nội nhũ.`,
      steps: [
        r`Hạt phấn và túi phôi đều sinh ra từ tế bào đơn bội sau giảm phân, rồi chỉ nguyên phân. Vậy mọi tế bào của chúng có $n = 10$.`,
        r`Tế bào ống phấn, giao tử đực, tế bào đối cực: đều $n = 10$.`,
        r`Hợp tử $= n + n = 2n = 20$.`,
        r`Nhân nội nhũ $= n + n + n = 3n = 30$, nên tế bào nội nhũ có 30 nhiễm sắc thể.`,
        r`Đáp số: 10; 10; 10; 20; 30.`,
      ],
    },
    { type: "heading", text: "Hình thành hạt và quả" },
    {
      type: "list",
      items: [
        r`Noãn đã thụ tinh phát triển thành hạt: hợp tử thành phôi, nhân tam bội thành nội nhũ, vỏ noãn thành vỏ hạt.`,
        r`Hạt của cây hai lá mầm thường không có nội nhũ vì chất dự trữ đã chuyển vào lá mầm (đậu, lạc). Cây một lá mầm có nội nhũ lớn (lúa, ngô).`,
        r`Bầu nhụy phát triển thành quả, bảo vệ hạt và giúp phát tán hạt.`,
        r`Quả không qua thụ tinh noãn gọi là quả đơn tính (quả giả không hạt). Có thể tạo bằng cách xử lí auxin hoặc gibberellin lên hoa (cà chua, nho không hạt).`,
        r`Khi quả chín, ethylene thúc đẩy quá trình chín: quả mềm, đổi màu, tăng đường, thơm.`,
      ],
    },
    {
      type: "example",
      q: r`Một cây hình thành được 50 hạt; mỗi hạt do một noãn được thụ tinh kép bình thường. Tính số hạt phấn, số tế bào mẹ hạt phấn và số tế bào mẹ đại bào tử tối thiểu cần dùng.`,
      steps: [
        r`Mỗi hạt cần 1 lần thụ tinh kép, dùng 2 giao tử đực của cùng 1 ống phấn. Vậy cần tối thiểu 50 hạt phấn.`,
        r`1 tế bào mẹ hạt phấn cho 4 hạt phấn: cần $\dfrac{50}{4} = 12{,}5$, làm tròn lên 13 tế bào mẹ hạt phấn.`,
        r`Mỗi túi phôi có 1 trứng và mỗi tế bào mẹ đại bào tử chỉ cho 1 túi phôi: cần 50 tế bào mẹ đại bào tử.`,
        r`Đáp số: 50 hạt phấn, 13 tế bào mẹ hạt phấn, 50 tế bào mẹ đại bào tử.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Quả do bầu nhụy phát triển thành; hạt do noãn phát triển thành. Không đảo ngược.`,
        r`Nội nhũ là $3n$, không phải $2n$. Phôi mới là $2n$.`,
        r`Cả hai giao tử đực đều tham gia thụ tinh (thụ tinh kép), không có giao tử nào bị bỏ.`,
        r`Thụ phấn (hạt phấn đến đầu nhụy) khác thụ tinh (giao tử hợp nhau trong túi phôi).`,
        r`Một tế bào mẹ hạt phấn cho 4 hạt phấn, nhưng một tế bào mẹ đại bào tử chỉ cho 1 túi phôi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong thụ tinh kép ở thực vật có hoa, giao tử đực thứ hai kết hợp với`,
      options: [r`tế bào trứng, tạo hợp tử $2n$.`, r`tế bào kèm, tạo tế bào $2n$.`, r`2 nhân cực, tạo nhân tam bội $3n$.`, r`tế bào đối cực, tạo nhân $2n$.`],
      answer: 2,
      explain: r`Một giao tử đực hợp với trứng tạo hợp tử $2n$, giao tử còn lại hợp với 2 nhân cực ở tế bào trung tâm tạo nhân $3n$, phát triển thành nội nhũ.`,
    },
    {
      kind: "choice",
      q: r`Quả của thực vật có hoa được phát triển từ`,
      options: [r`noãn đã thụ tinh.`, r`bầu nhụy.`, r`bao phấn.`, r`đầu nhụy.`],
      answer: 1,
      explain: r`Bầu nhụy phát triển thành quả. Noãn đã thụ tinh phát triển thành hạt nằm trong quả.`,
    },
    {
      kind: "choice",
      q: r`Người ta bao kín các nụ hoa cà chua (đã bỏ nhị) để chúng không được thụ phấn, rồi chia làm hai lô. Lô 1 phun nước cất lên hoa: hoa héo, rụng. Lô 2 phun dung dịch auxin lên hoa: bầu nhụy phát triển thành quả không có hạt. Kết luận nào sau đây hợp lí nhất?`,
      options: [
        r`Auxin làm noãn được thụ tinh mà không cần hạt phấn.`,
        r`Auxin làm hạt phấn nảy mầm nhanh hơn.`,
        r`Nước cất làm hoa bị ngộ độc và rụng.`,
        r`Bình thường hạt đang phát triển cung cấp auxin cho bầu nhụy; bổ sung auxin từ ngoài có thể thay vai trò đó để tạo quả.`,
      ],
      answer: 3,
      explain: r`Không có thụ phấn thì không có thụ tinh, nên không có hạt. Quả vẫn hình thành ở lô 2, chứng tỏ cái bầu nhụy cần để thành quả là auxin, thứ mà bình thường hạt cung cấp. Lô 1 là đối chứng: nước cất không có tác dụng gì.`,
    },
    {
      kind: "tf",
      q: r`Một loài thực vật hạt kín có $2n = 24$. Quá trình phát sinh giao tử và thụ tinh diễn ra bình thường.`,
      statements: [
        {
          text: r`Tế bào nội nhũ của hạt có 36 nhiễm sắc thể.`,
          answer: true,
          explain: r`Nội nhũ $3n = 3 \cdot 12 = 36$.`,
        },
        {
          text: r`Tế bào ống phấn có 24 nhiễm sắc thể.`,
          answer: false,
          explain: r`Hạt phấn hình thành từ tiểu bào tử đơn bội rồi nguyên phân, nên tế bào ống phấn có $n = 12$.`,
        },
        {
          text: r`Túi phôi trưởng thành có 8 nhân nhưng chỉ có 7 tế bào.`,
          answer: true,
          explain: r`2 nhân cực cùng nằm trong một tế bào trung tâm, nên 8 nhân thuộc 7 tế bào.`,
        },
        {
          text: r`Hạt phấn được tạo ra trực tiếp từ giảm phân, không qua nguyên phân.`,
          answer: false,
          explain: r`Giảm phân tạo tiểu bào tử. Tiểu bào tử phải nguyên phân một lần mới thành hạt phấn (tế bào ống phấn và tế bào sinh sản).`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cây tạo được 75 hạt, mỗi hạt từ một noãn được thụ tinh kép bình thường. Cần tối thiểu bao nhiêu tế bào mẹ hạt phấn giảm phân để cung cấp đủ hạt phấn? (Làm tròn lên số nguyên.)`,
      answer: "19",
      steps: [
        r`Mỗi hạt cần 1 hạt phấn (ống phấn mang 2 giao tử đực cho cả hai lần thụ tinh).`,
        r`Cần 75 hạt phấn.`,
        r`1 tế bào mẹ hạt phấn cho 4 hạt phấn: $\dfrac{75}{4} = 18{,}75$.`,
        r`Phải làm tròn lên: 19 tế bào mẹ hạt phấn.`,
      ],
    },
  ],
};
