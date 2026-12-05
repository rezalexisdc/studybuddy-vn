// Hóa học 12, chương 6: Sự ăn mòn kim loại (hóa học, điện hóa), cơ chế gỉ sắt và các cách chống ăn mòn.
const r = String.raw;

export default {
  title: "Sự ăn mòn kim loại và cách chống ăn mòn",
  goals: [
    r`Phân biệt được ăn mòn hóa học và ăn mòn điện hóa; nêu được 3 điều kiện của ăn mòn điện hóa.`,
    r`Viết được quá trình xảy ra ở anode và cathode khi thép bị gỉ trong không khí ẩm.`,
    r`Giải thích được các cách chống ăn mòn: phủ bề mặt và dùng kim loại hi sinh.`,
    r`So sánh được tôn (sắt tráng kẽm) và sắt tây (sắt tráng thiếc) khi lớp phủ bị xước.`,
  ],
  blocks: [
    { type: "heading", text: "Ăn mòn kim loại là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Ăn mòn kim loại là sự phá hủy kim loại hoặc hợp kim do tác dụng của các chất trong môi trường. Bản chất: kim loại bị oxi hóa thành ion dương, $\mathrm{M \to M^{n+}} + ne$.`,
    },
    {
      type: "text",
      text: r`Ăn mòn làm hỏng cầu, tàu thuyền, đường ống, máy móc và gây thiệt hại rất lớn mỗi năm. Có hai dạng ăn mòn chính, khác nhau ở cách electron rời khỏi kim loại.`,
    },
    { type: "heading", text: "Ăn mòn hóa học" },
    {
      type: "text",
      text: r`Kim loại phản ứng trực tiếp với chất oxi hóa trong môi trường. Electron chuyển thẳng từ kim loại sang chất oxi hóa, không tạo ra dòng điện. Dạng này thường gặp ở các chi tiết tiếp xúc với khí hoặc hơi nước ở nhiệt độ cao, như lò đốt, nồi hơi, động cơ đốt trong. Ví dụ: $\mathrm{3Fe + 2O_2 \xrightarrow{t^\circ} Fe_3O_4}$; $\mathrm{3Fe + 4H_2O \xrightarrow{t^\circ} Fe_3O_4 + 4H_2}$. Nhiệt độ càng cao, ăn mòn càng nhanh.`,
    },
    { type: "heading", text: "Ăn mòn điện hóa" },
    {
      type: "text",
      text: r`Kim loại tiếp xúc với dung dịch chất điện li và tạo thành pin điện hóa. Kim loại có tính khử mạnh hơn làm anode (cực âm) và bị oxi hóa. Electron chạy qua kim loại đến cathode (cực dương), ở đó chất oxi hóa trong dung dịch nhận electron. Đây là dạng ăn mòn phổ biến nhất trong tự nhiên, vì nước mưa, nước biển, hơi ẩm trong không khí đều hòa tan $\mathrm{O_2}$, $\mathrm{CO_2}$, muối... và trở thành dung dịch chất điện li.`,
    },
    {
      type: "key",
      title: "Ba điều kiện của ăn mòn điện hóa (phải có đủ cả ba)",
      text: r`(1) Có hai điện cực khác nhau về bản chất: hai kim loại khác nhau, hoặc kim loại với phi kim (như sắt với carbon trong thép). (2) Hai điện cực tiếp xúc trực tiếp với nhau hoặc nối với nhau qua dây dẫn. (3) Hai điện cực cùng tiếp xúc với một dung dịch chất điện li.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Ăn mòn hóa học", "Ăn mòn điện hóa"],
        rows: [
          ["Môi trường", "Khí, hơi nước ở nhiệt độ cao", "Dung dịch chất điện li (kể cả không khí ẩm)"],
          ["Electron", "Chuyển trực tiếp sang chất oxi hóa", "Di chuyển từ anode sang cathode, tạo dòng điện"],
          ["Điểm chung", "Đều là quá trình oxi hóa – khử, kim loại bị oxi hóa", "Đều là quá trình oxi hóa – khử, kim loại bị oxi hóa"],
        ],
      },
    },
    { type: "heading", text: "Vì sao thép bị gỉ trong không khí ẩm?" },
    {
      type: "text",
      text: r`Thép là hợp kim của sắt với carbon. Trong không khí ẩm, trên bề mặt thép có một màng nước mỏng hòa tan $\mathrm{O_2}$ và $\mathrm{CO_2}$. Thế là đủ ba điều kiện: sắt và carbon là hai điện cực, chúng tiếp xúc trực tiếp với nhau, và cùng tiếp xúc với dung dịch chất điện li. Vô số pin điện hóa rất nhỏ hình thành trên bề mặt thép.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<rect x="8" y="125" width="304" height="60" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M40 125 Q160 20 280 125" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="160" y="16" text-anchor="middle" fill="currentColor">không khí</text>
<text x="160" y="66" text-anchor="middle" fill="currentColor">giọt nước</text>
<g stroke="currentColor" stroke-width="1.5" fill="none">
<line x1="160" y1="121" x2="160" y2="96"/><polyline points="155,102 160,95 165,102"/>
<line x1="252" y1="50" x2="236" y2="82"/><polyline points="235,74 236,83 243,78"/>
<line x1="176" y1="140" x2="238" y2="140"/><polyline points="231,135 239,140 231,145"/>
<line x1="238" y1="140" x2="238" y2="129"/>
</g>
<text x="160" y="90" text-anchor="middle" fill="currentColor">Fe<tspan dy="-5" font-size="10">2+</tspan></text>
<text x="256" y="44" fill="currentColor">O<tspan dy="4" font-size="10">2</tspan></text>
<text x="222" y="118" text-anchor="middle" fill="currentColor">OH<tspan dy="-5" font-size="10">−</tspan></text>
<text x="207" y="158" text-anchor="middle" fill="currentColor">electron</text>
<text x="150" y="145" text-anchor="middle" fill="currentColor">Fe</text>
<text x="20" y="178" fill="currentColor">thép</text>
<text x="8" y="206" fill="currentColor">anode: sắt bị oxi hóa</text>
<text x="312" y="206" text-anchor="end" fill="currentColor">cathode: oxygen bị khử</text>
</svg>`,
      caption: "Giọt nước trên bề mặt thép: sắt tan thành ion ở anode, electron chạy trong thép đến cathode, ở đó oxygen hòa tan trong nước nhận electron.",
    },
    {
      type: "key",
      title: "Cơ chế gỉ sắt",
      text: r`Anode (sắt): $\mathrm{Fe \to Fe^{2+}} + 2e$. Cathode (carbon): $\mathrm{O_2 + 2H_2O} + 4e \to \mathrm{4OH^-}$. Sau đó ion $\mathrm{Fe^{2+}}$ tiếp tục bị oxygen oxi hóa và tạo thành gỉ sắt màu nâu đỏ, thành phần chính là $\mathrm{Fe_2O_3 \cdot} n\mathrm{H_2O}$.`,
    },
    {
      type: "text",
      text: r`Gỉ sắt xốp, không bám chắc, nên không che chắn được lớp sắt bên trong. Sắt cứ thế bị ăn mòn tiếp. Ngược lại, nhôm tạo lớp $\mathrm{Al_2O_3}$ mỏng, đặc khít, nên đồ nhôm bền trong không khí.`,
    },
    {
      type: "example",
      q: r`Một tấm thép để ngoài trời bị gỉ. Trong một thời gian, có $1{,}12$ g sắt ở anode bị oxi hóa thành $\mathrm{Fe^{2+}}$. Tính thể tích khí oxygen (ở điều kiện chuẩn, 1 mol khí chiếm $24{,}79$ L) đã bị khử ở cathode trong thời gian đó. Cho nguyên tử khối: Fe = 56.`,
      steps: [
        r`Số mol sắt bị oxi hóa: $n_{\mathrm{Fe}} = \dfrac{1{,}12}{56} = 0{,}02$ mol.`,
        r`Anode: $\mathrm{Fe \to Fe^{2+}} + 2e$ nên số mol electron nhường là $0{,}02 \times 2 = 0{,}04$ mol.`,
        r`Electron nhường ở anode bằng electron nhận ở cathode.`,
        r`Cathode: $\mathrm{O_2 + 2H_2O} + 4e \to \mathrm{4OH^-}$ nên $n_{\mathrm{O_2}} = \dfrac{0{,}04}{4} = 0{,}01$ mol.`,
        r`Thể tích oxygen: $0{,}01 \times 24{,}79 = 0{,}2479$ L, khoảng $0{,}25$ L.`,
      ],
    },
    { type: "heading", text: "Chống ăn mòn kim loại" },
    {
      type: "text",
      text: r`Muốn chống ăn mòn điện hóa, chỉ cần phá một trong ba điều kiện, hoặc biến kim loại cần bảo vệ thành cathode.`,
    },
    {
      type: "list",
      items: [
        r`Phương pháp phủ bề mặt: sơn, mạ (kẽm, thiếc, chromium, nickel), bôi dầu mỡ, tráng men, phủ nhựa. Lớp phủ ngăn kim loại tiếp xúc với nước và không khí.`,
        r`Phương pháp điện hóa: gắn vào vật cần bảo vệ một kim loại có tính khử mạnh hơn, gọi là kim loại hi sinh. Kim loại này làm anode và bị ăn mòn thay. Ví dụ: gắn các tấm kẽm vào phần vỏ tàu thép chìm trong nước biển. Kẽm tan dần ($\mathrm{Zn \to Zn^{2+}} + 2e$), thép là cathode nên được bảo vệ. Định kì phải thay tấm kẽm mới.`,
        r`Ngoài ra có thể dùng hợp kim khó bị ăn mòn như thép không gỉ.`,
      ],
    },
    {
      type: "key",
      title: "Tôn và sắt tây khi bị xước",
      text: r`Tính khử: $\mathrm{Zn > Fe > Sn}$. Tôn (sắt tráng kẽm) bị xước sâu tới lớp sắt: kẽm là anode, bị ăn mòn trước, sắt vẫn được bảo vệ. Sắt tây (sắt tráng thiếc) bị xước sâu tới lớp sắt: sắt là anode, bị ăn mòn nhanh.`,
    },
    {
      type: "example",
      q: r`Một ống dẫn nước bằng thép được nối với một khớp nối bằng đồng và chôn trong đất ẩm. Sau một thời gian, chỗ nào bị ăn mòn mạnh nhất? Cho $E^\circ_{\mathrm{Fe^{2+}/Fe}} = -0{,}44$ V; $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V.`,
      steps: [
        r`Kiểm tra ba điều kiện: có hai kim loại khác nhau (Fe và Cu); chúng tiếp xúc trực tiếp ở chỗ nối; cùng tiếp xúc với nước trong đất ẩm (dung dịch chất điện li). Vậy có ăn mòn điện hóa.`,
        r`$E^\circ_{\mathrm{Fe^{2+}/Fe}} < E^\circ_{\mathrm{Cu^{2+}/Cu}}$ nên sắt có tính khử mạnh hơn đồng. Sắt là anode, đồng là cathode.`,
        r`Ở anode: $\mathrm{Fe \to Fe^{2+}} + 2e$. Ở cathode (trên bề mặt đồng): $\mathrm{O_2 + 2H_2O} + 4e \to \mathrm{4OH^-}$.`,
        r`Vậy phần ống thép gần khớp nối đồng bị ăn mòn mạnh nhất; khớp đồng không bị ăn mòn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trường hợp nào dưới đây xảy ra ăn mòn điện hóa?`,
      options: [
        r`Đốt dây sắt trong bình chứa khí oxygen khô.`,
        r`Cho lá đồng vào bình chứa khí chlorine khô, đun nóng.`,
        r`Van thép của nồi hơi tiếp xúc với hơi nước ở nhiệt độ cao.`,
        r`Sợi dây thép phơi quần áo để ngoài trời trong không khí ẩm.`,
      ],
      answer: 3,
      explain: r`Thép gồm sắt và carbon (hai điện cực khác bản chất, tiếp xúc trực tiếp), lại cùng tiếp xúc với màng nước trong không khí ẩm (dung dịch chất điện li) nên bị ăn mòn điện hóa. Ba trường hợp còn lại không có dung dịch chất điện li, kim loại phản ứng trực tiếp với chất khí: đó là ăn mòn hóa học.`,
    },
    {
      kind: "choice",
      q: r`Để bảo vệ vỏ tàu biển bằng thép theo phương pháp điện hóa, người ta gắn vào phần vỏ tàu chìm dưới nước những tấm kim loại nào dưới đây?`,
      options: [r`Đồng.`, r`Kẽm.`, r`Bạc.`, r`Thiếc.`],
      answer: 1,
      explain: r`Kim loại hi sinh phải có tính khử mạnh hơn sắt để làm anode và bị ăn mòn thay cho thép. Trong bốn kim loại, chỉ kẽm mạnh hơn sắt. Đồng, bạc, thiếc đều yếu hơn sắt; gắn chúng vào thì thép trở thành anode và bị ăn mòn nhanh hơn.`,
    },
    {
      kind: "tf",
      q: r`Tôn lợp mái là thép (sắt) tráng kẽm; sắt tây làm vỏ hộp thực phẩm là thép tráng thiếc. Cho thế điện cực chuẩn:`,
      table: {
        head: ["Cặp oxi hóa – khử", r`$\mathrm{Zn^{2+}/Zn}$`, r`$\mathrm{Fe^{2+}/Fe}$`, r`$\mathrm{Sn^{2+}/Sn}$`],
        rows: [[r`$E^\circ$ (V)`, r`$-0{,}76$`, r`$-0{,}44$`, r`$-0{,}14$`]],
      },
      statements: [
        {
          text: r`Khi lớp tráng còn nguyên vẹn, cả kẽm và thiếc đều bảo vệ sắt bằng cách ngăn sắt tiếp xúc với không khí và nước.`,
          answer: true,
          explain: r`Đây là phương pháp phủ bề mặt: lớp kim loại phủ kín cách li sắt với môi trường.`,
        },
        {
          text: r`Khi tấm tôn bị xước sâu tới lớp sắt và gặp nước mưa, kẽm là anode và bị ăn mòn, còn sắt được bảo vệ.`,
          answer: true,
          explain: r`$E^\circ_{\mathrm{Zn^{2+}/Zn}} < E^\circ_{\mathrm{Fe^{2+}/Fe}}$ nên kẽm có tính khử mạnh hơn, làm anode: $\mathrm{Zn \to Zn^{2+}} + 2e$. Sắt là cathode nên không bị ăn mòn.`,
        },
        {
          text: r`Khi hộp sắt tây bị xước sâu tới lớp sắt và gặp không khí ẩm, thiếc là anode và bị ăn mòn trước.`,
          answer: false,
          explain: r`$E^\circ_{\mathrm{Fe^{2+}/Fe}} < E^\circ_{\mathrm{Sn^{2+}/Sn}}$ nên sắt có tính khử mạnh hơn thiếc. Sắt là anode và bị ăn mòn; thiếc là cathode.`,
        },
        {
          text: r`Ở chỗ xước sâu tới lớp sắt, sắt của tấm tôn bị gỉ nhanh hơn sắt của tấm sắt tây.`,
          answer: false,
          explain: r`Ngược lại. Ở tôn, sắt là cathode nên được kẽm bảo vệ. Ở sắt tây, sắt là anode nên gỉ nhanh.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một học sinh nhúng một lá kẽm và một lá đồng vào cốc đựng dung dịch $\mathrm{H_2SO_4}$ loãng (hai lá không chạm nhau), rồi nối hai lá với nhau bằng dây dẫn qua một bóng đèn LED nhỏ. Đèn sáng.`,
      statements: [
        {
          text: r`Lá kẽm là anode và bị ăn mòn dần.`,
          answer: true,
          explain: r`Kẽm có tính khử mạnh hơn đồng nên là anode: $\mathrm{Zn \to Zn^{2+}} + 2e$.`,
        },
        {
          text: r`Trong dây dẫn, electron di chuyển từ lá đồng sang lá kẽm.`,
          answer: false,
          explain: r`Electron sinh ra ở anode (kẽm) và di chuyển qua dây dẫn sang cathode (đồng).`,
        },
        {
          text: r`Có bọt khí hydrogen thoát ra trên bề mặt lá đồng.`,
          answer: true,
          explain: r`Electron đến lá đồng, ở đó ion $\mathrm{H^+}$ của acid nhận electron: $\mathrm{2H^+} + 2e \to \mathrm{H_2}$.`,
        },
        {
          text: r`Nếu tháo dây dẫn ra (hai lá vẫn không chạm nhau) thì lá kẽm vẫn bị ăn mòn điện hóa như trước.`,
          answer: false,
          explain: r`Khi đó thiếu điều kiện hai điện cực tiếp xúc hoặc nối với nhau. Kẽm vẫn tan trong acid ($\mathrm{Zn + H_2SO_4 \to ZnSO_4 + H_2}$) nhưng đó là ăn mòn hóa học, bọt khí thoát ra ngay trên lá kẽm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khi thép bị gỉ trong không khí ẩm, quá trình xảy ra ở cathode là`,
      options: [
        r`$\mathrm{O_2 + 2H_2O} + 4e \to \mathrm{4OH^-}$.`,
        r`$\mathrm{Fe \to Fe^{2+}} + 2e$.`,
        r`$\mathrm{Fe^{2+}} + 2e \to \mathrm{Fe}$.`,
        r`$\mathrm{C + O_2 \to CO_2}$.`,
      ],
      answer: 0,
      explain: r`Ở cathode xảy ra quá trình khử: oxygen hòa tan trong màng nước nhận electron tạo ion $\mathrm{OH^-}$. Quá trình $\mathrm{Fe \to Fe^{2+}} + 2e$ là quá trình oxi hóa, xảy ra ở anode. Carbon trong thép chỉ đóng vai trò điện cực, không bị đốt cháy.`,
    },
    {
      kind: "short",
      q: r`Một tấm kẽm được gắn vào vỏ tàu thép để chống ăn mòn. Trung bình mỗi ngày có $0{,}65$ g kẽm bị oxi hóa thành $\mathrm{Zn^{2+}}$. Điện lượng mà tấm kẽm đã chuyển sang vỏ tàu trong một ngày là bao nhiêu coulomb (C)? Cho nguyên tử khối: Zn = 65; hằng số Faraday $F = 96\,500$ C/mol. (Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "1930",
      steps: [
        r`Số mol kẽm bị oxi hóa: $n_{\mathrm{Zn}} = \dfrac{0{,}65}{65} = 0{,}01$ mol.`,
        r`$\mathrm{Zn \to Zn^{2+}} + 2e$ nên số mol electron là $n_e = 0{,}01 \times 2 = 0{,}02$ mol.`,
        r`Điện lượng: $q = n_e \times F = 0{,}02 \times 96\,500 = 1\,930$ C.`,
      ],
    },
  ],
};
