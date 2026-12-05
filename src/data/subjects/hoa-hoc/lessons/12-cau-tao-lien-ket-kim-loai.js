// Hóa học 12, chương 6: Cấu tạo nguyên tử, liên kết kim loại và tính chất vật lí của kim loại.
const r = String.raw;

export default {
  title: "Cấu tạo, liên kết và tính chất vật lí của kim loại",
  goals: [
    r`Nêu được đặc điểm cấu tạo của nguyên tử kim loại và của tinh thể kim loại.`,
    r`Giải thích được tính dẻo, tính dẫn điện, tính dẫn nhiệt và ánh kim bằng electron tự do.`,
    r`Nhớ được các kim loại "nhất" (nhẹ nhất, cứng nhất, dẫn điện tốt nhất...) và chọn được kim loại phù hợp cho một ứng dụng.`,
  ],
  blocks: [
    { type: "heading", text: "Nguyên tử kim loại có gì đặc biệt?" },
    {
      type: "text",
      text: r`Hơn 80% số nguyên tố trong bảng tuần hoàn là kim loại. Chúng nằm ở nhóm IA (trừ hydrogen), IIA, IIIA (trừ boron), một phần các nhóm IVA đến VIA và toàn bộ các nhóm B.`,
    },
    {
      type: "list",
      items: [
        r`Lớp ngoài cùng thường chỉ có 1, 2 hoặc 3 electron. Ví dụ: Na $(Z = 11)$: $[\mathrm{Ne}]3s^1$; Mg $(Z = 12)$: $[\mathrm{Ne}]3s^2$; Al $(Z = 13)$: $[\mathrm{Ne}]3s^23p^1$.`,
        r`So với phi kim cùng chu kì, nguyên tử kim loại có điện tích hạt nhân nhỏ hơn và bán kính lớn hơn.`,
        r`Vì vậy hạt nhân hút các electron lớp ngoài cùng yếu. Các electron này dễ tách khỏi nguyên tử.`,
      ],
    },
    {
      type: "key",
      title: "Ít electron lớp ngoài cùng, dễ nhường electron",
      text: r`Nguyên tử kim loại dễ nhường electron hóa trị để thành ion dương: $\mathrm{M \to M^{n+}} + ne$. Đây là gốc rễ của cả tính chất vật lí chung lẫn tính khử của kim loại.`,
    },
    { type: "heading", text: "Tinh thể kim loại và liên kết kim loại" },
    {
      type: "text",
      text: r`Ở nhiệt độ thường, các kim loại đều ở thể rắn và có cấu tạo tinh thể (trừ thủy ngân ở thể lỏng). Trong tinh thể, các ion dương kim loại xếp đều đặn ở các nút mạng. Các electron hóa trị tách khỏi nguyên tử và chuyển động tự do trong toàn bộ mạng tinh thể. Chúng được gọi là electron tự do.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="50" cy="45" r="19"/><circle cx="123" cy="45" r="19"/><circle cx="196" cy="45" r="19"/><circle cx="269" cy="45" r="19"/>
<circle cx="50" cy="110" r="19"/><circle cx="123" cy="110" r="19"/><circle cx="196" cy="110" r="19"/><circle cx="269" cy="110" r="19"/>
</g>
<g fill="currentColor" font-size="18" text-anchor="middle">
<text x="50" y="51">+</text><text x="123" y="51">+</text><text x="196" y="51">+</text><text x="269" y="51">+</text>
<text x="50" y="116">+</text><text x="123" y="116">+</text><text x="196" y="116">+</text><text x="269" y="116">+</text>
</g>
<g fill="currentColor">
<circle cx="86" cy="30" r="4"/><circle cx="160" cy="58" r="4"/><circle cx="232" cy="34" r="4"/><circle cx="20" cy="78" r="4"/>
<circle cx="88" cy="80" r="4"/><circle cx="158" cy="92" r="4"/><circle cx="234" cy="76" r="4"/><circle cx="300" cy="80" r="4"/>
<circle cx="84" cy="128" r="4"/><circle cx="162" cy="132" r="4"/><circle cx="230" cy="122" r="4"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="30" cy="166" r="9"/></g>
<text x="30" y="171" font-size="13" text-anchor="middle" fill="currentColor">+</text>
<text x="46" y="171" font-size="13" fill="currentColor">ion dương kim loại</text>
<circle cx="196" cy="166" r="4" fill="currentColor"/>
<text x="208" y="171" font-size="13" fill="currentColor">electron tự do</text>
</svg>`,
      caption: "Mô hình tinh thể kim loại: các ion dương ở nút mạng, electron tự do chuyển động giữa chúng.",
    },
    {
      type: "key",
      title: "Liên kết kim loại",
      text: r`Liên kết kim loại là liên kết được hình thành do lực hút tĩnh điện giữa các electron hóa trị tự do với các ion dương kim loại ở các nút mạng.`,
    },
    {
      type: "text",
      text: r`Khác với liên kết cộng hóa trị (cặp electron dùng chung chỉ thuộc về hai nguyên tử), các electron tự do là "của chung" cả khối kim loại. Chúng giống một lớp keo linh động gắn các ion dương lại với nhau.`,
    },
    { type: "heading", text: "Tính chất vật lí chung: đều do electron tự do" },
    {
      type: "table",
      table: {
        head: ["Tính chất", "Vì sao?", "Ví dụ"],
        rows: [
          [
            "Tính dẻo",
            "Khi bị tác dụng lực, các lớp ion dương trượt lên nhau. Electron tự do di chuyển theo và vẫn giữ các lớp lại, nên kim loại biến dạng mà không gãy vỡ.",
            "Vàng dát được thành lá rất mỏng; nhôm cán thành giấy bạc gói thực phẩm.",
          ],
          [
            "Tính dẫn điện",
            "Nối kim loại với nguồn điện, electron tự do chuyển động thành dòng có hướng, từ cực âm sang cực dương.",
            "Dây điện làm bằng đồng, nhôm.",
          ],
          [
            "Tính dẫn nhiệt",
            "Electron tự do ở vùng nóng chuyển động nhanh hơn, va chạm và truyền năng lượng cho ion dương, electron ở vùng lạnh hơn.",
            "Nồi, chảo làm bằng nhôm, thép không gỉ.",
          ],
          [
            "Ánh kim",
            "Electron tự do phản xạ hầu hết các tia sáng nhìn thấy chiếu tới bề mặt kim loại.",
            "Bạc dùng để tráng gương; đồ trang sức sáng lấp lánh.",
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Khi nhiệt độ tăng, các ion dương dao động mạnh hơn và cản trở dòng electron. Vì vậy kim loại dẫn điện kém đi khi nóng lên. Kim loại dẫn điện tốt thường cũng dẫn nhiệt tốt, vì cả hai tính chất đều nhờ electron tự do.`,
    },
    {
      type: "key",
      title: "Thứ tự dẫn điện cần nhớ",
      text: r`Khả năng dẫn điện giảm dần: $\mathrm{Ag > Cu > Au > Al > Fe}$. Bạc dẫn điện tốt nhất nhưng đắt, nên dây điện thường làm bằng đồng hoặc nhôm.`,
    },
    { type: "heading", text: "Tính chất vật lí riêng: mỗi kim loại một khác" },
    {
      type: "text",
      text: r`Khối lượng riêng, nhiệt độ nóng chảy và độ cứng của các kim loại khác nhau rất nhiều. Chúng phụ thuộc vào khối lượng nguyên tử, bán kính và điện tích của ion, số electron tự do và kiểu mạng tinh thể. Liên kết kim loại càng bền thì kim loại càng cứng và càng khó nóng chảy.`,
    },
    {
      type: "table",
      table: {
        head: ["Tính chất", "Thấp nhất", "Cao nhất"],
        rows: [
          ["Khối lượng riêng", r`Li ($0{,}53$ $\mathrm{g/cm^3}$), nhẹ hơn nước`, r`Os ($22{,}6$ $\mathrm{g/cm^3}$)`],
          ["Nhiệt độ nóng chảy", r`Hg ($-39$ °C), lỏng ở nhiệt độ thường`, r`W ($3\,422$ °C)`],
          ["Độ cứng", "Cs (mềm như sáp, cắt được bằng dao)", "Cr (rạch được thủy tinh)"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Kim loại nhẹ có khối lượng riêng nhỏ hơn 5 $\mathrm{g/cm^3}$ (Li, Na, K, Mg, Al...). Kim loại nặng có khối lượng riêng lớn hơn 5 $\mathrm{g/cm^3}$ (Fe, Cu, Zn, Ag, Pb, Au, Os...).`,
        r`Các kim loại kiềm (Na, K, Cs...) đều mềm và dễ nóng chảy vì mỗi nguyên tử chỉ góp 1 electron tự do và ion có bán kính lớn, nên liên kết kim loại yếu.`,
      ],
    },
    { type: "heading", text: "Chọn kim loại theo tính chất" },
    {
      type: "list",
      items: [
        r`Tungsten (W) khó nóng chảy nhất nên được làm dây tóc bóng đèn sợi đốt.`,
        r`Đồng dẫn điện tốt, giá vừa phải nên được làm lõi dây điện. Nhôm dẫn điện kém đồng nhưng nhẹ hơn nhiều, nên được làm dây cáp điện cao thế đi trên không.`,
        r`Nhôm nhẹ, dẫn nhiệt tốt nên được làm xoong, nồi, vỏ máy bay (ở dạng hợp kim).`,
        r`Chromium rất cứng nên được mạ lên dụng cụ để chống trầy xước.`,
        r`Vàng, bạc dẻo và có ánh kim đẹp nên được làm đồ trang sức.`,
      ],
    },
    {
      type: "example",
      q: r`Một đường dây tải điện cần dây dẫn có thể tích kim loại là $2\,000$ $\mathrm{cm^3}$ cho mỗi đoạn. Cho khối lượng riêng của đồng là $8{,}96$ $\mathrm{g/cm^3}$, của nhôm là $2{,}70$ $\mathrm{g/cm^3}$. Nếu dùng nhôm thay cho đồng thì mỗi đoạn dây nhẹ hơn bao nhiêu kg?`,
      steps: [
        r`Khối lượng = khối lượng riêng $\times$ thể tích.`,
        r`Dây đồng: $m = 8{,}96 \times 2\,000 = 17\,920$ g $= 17{,}92$ kg.`,
        r`Dây nhôm: $m = 2{,}70 \times 2\,000 = 5\,400$ g $= 5{,}40$ kg.`,
        r`Chênh lệch: $17{,}92 - 5{,}40 = 12{,}52$ kg.`,
        r`Vậy cùng thể tích, dây nhôm nhẹ hơn dây đồng $12{,}52$ kg (nhẹ hơn khoảng 3,3 lần). Đây là lí do dây cáp cao thế trên không thường làm bằng nhôm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong tinh thể kim loại, liên kết kim loại được hình thành do`,
      options: [
        r`sự dùng chung các cặp electron giữa hai nguyên tử kim loại cạnh nhau.`,
        r`lực hút tĩnh điện giữa các ion dương và các ion âm trong mạng tinh thể.`,
        r`lực hút tĩnh điện giữa các ion dương kim loại ở nút mạng và các electron hóa trị tự do.`,
        r`lực hút giữa hạt nhân của nguyên tử này với hạt nhân của nguyên tử bên cạnh.`,
      ],
      answer: 2,
      explain: r`Trong tinh thể kim loại, các electron hóa trị tách khỏi nguyên tử và chuyển động tự do. Lực hút tĩnh điện giữa chúng với các ion dương ở nút mạng tạo nên liên kết kim loại. Ion dương hút ion âm là liên kết ion; dùng chung cặp electron là liên kết cộng hóa trị.`,
    },
    {
      kind: "choice",
      q: r`Dây tóc của bóng đèn sợi đốt nóng tới hơn $2\,000$ °C khi đèn sáng. Kim loại nào dưới đây phù hợp nhất để làm dây tóc?`,
      options: [r`Tungsten (W).`, r`Đồng (Cu).`, r`Nhôm (Al).`, r`Chromium (Cr).`],
      answer: 0,
      explain: r`Tungsten có nhiệt độ nóng chảy cao nhất trong các kim loại ($3\,422$ °C) nên không bị chảy khi đèn sáng. Đồng (khoảng $1\,085$ °C) và nhôm ($660$ °C) đã nóng chảy ở nhiệt độ này. Chromium là kim loại cứng nhất, nhưng nhiệt độ nóng chảy (khoảng $1\,900$ °C) vẫn chưa đủ cao.`,
    },
    {
      kind: "choice",
      q: r`Người thợ kim hoàn có thể dát một thỏi vàng thành những lá vàng mỏng tới mức ánh sáng xuyên qua được. Tính chất này của vàng có được là do`,
      options: [
        r`vàng có khối lượng riêng lớn.`,
        r`các lớp ion dương trượt lên nhau mà vẫn được các electron tự do giữ lại.`,
        r`vàng có nhiệt độ nóng chảy thấp.`,
        r`nguyên tử vàng có nhiều electron ở lớp ngoài cùng.`,
      ],
      answer: 1,
      explain: r`Đây là tính dẻo. Khi bị tác dụng lực, các lớp ion dương trong tinh thể trượt lên nhau, còn electron tự do di chuyển theo và tiếp tục liên kết các lớp, nên kim loại biến dạng mà không vỡ. Tính dẻo không do khối lượng riêng hay nhiệt độ nóng chảy quyết định.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh tra cứu số liệu của bốn kim loại để chọn vật liệu cho các bộ phận của một chiếc ấm đun nước siêu tốc và dây điện của nó. Độ dẫn điện được so với bạc (coi bạc là 100).`,
      table: {
        head: ["Kim loại", "Ag", "Cu", "Al", "Fe"],
        rows: [
          [r`Khối lượng riêng ($\mathrm{g/cm^3}$)`, r`$10{,}5$`, r`$8{,}96$`, r`$2{,}70$`, r`$7{,}87$`],
          ["Nhiệt độ nóng chảy (°C)", r`$962$`, r`$1\,085$`, r`$660$`, r`$1\,538$`],
          ["Độ dẫn điện (Ag = 100)", r`$100$`, r`$95$`, r`$60$`, r`$16$`],
        ],
      },
      statements: [
        {
          text: r`Trong bốn kim loại trên, chỉ có nhôm là kim loại nhẹ.`,
          answer: true,
          explain: r`Kim loại nhẹ có khối lượng riêng nhỏ hơn 5 $\mathrm{g/cm^3}$. Chỉ nhôm ($2{,}70$ $\mathrm{g/cm^3}$) thỏa mãn; ba kim loại còn lại đều là kim loại nặng.`,
        },
        {
          text: r`Lõi dây điện của ấm thường làm bằng đồng vì đồng dẫn điện tốt nhất trong các kim loại.`,
          answer: false,
          explain: r`Kim loại dẫn điện tốt nhất là bạc. Đồng được chọn vì dẫn điện gần bằng bạc mà rẻ hơn nhiều.`,
        },
        {
          text: r`Kim loại dẫn điện được là nhờ các ion dương ở nút mạng di chuyển về phía cực âm của nguồn điện.`,
          answer: false,
          explain: r`Các ion dương chỉ dao động quanh nút mạng. Dòng điện trong kim loại là dòng chuyển dời có hướng của các electron tự do.`,
        },
        {
          text: r`Hai thanh dẫn có cùng kích thước, một bằng đồng và một bằng nhôm, thì thanh nhôm có khối lượng chưa bằng một nửa thanh đồng.`,
          answer: true,
          steps: [
            r`Cùng thể tích thì khối lượng tỉ lệ với khối lượng riêng.`,
            r`$\dfrac{m_{\mathrm{Al}}}{m_{\mathrm{Cu}}} = \dfrac{2{,}70}{8{,}96} \approx 0{,}30$.`,
            r`$0{,}30 < 0{,}5$ nên thanh nhôm nhẹ chưa bằng một nửa thanh đồng. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cuộn dây điện có lõi đồng hình trụ dài 100 m, tiết diện $4$ $\mathrm{mm^2}$. Khối lượng riêng của đồng là $8{,}96$ $\mathrm{g/cm^3}$. Khối lượng đồng trong cuộn dây là bao nhiêu kg? (Làm tròn kết quả đến hàng phần trăm.)`,
      answer: "3,58",
      steps: [
        r`Đổi đơn vị: $100$ m $= 10\,000$ cm; $4$ $\mathrm{mm^2} = 0{,}04$ $\mathrm{cm^2}$.`,
        r`Thể tích lõi đồng: $V = 0{,}04 \times 10\,000 = 400$ $\mathrm{cm^3}$.`,
        r`Khối lượng: $m = 8{,}96 \times 400 = 3\,584$ g.`,
        r`Đổi ra kg: $3{,}584$ kg, làm tròn được $3{,}58$ kg.`,
      ],
    },
  ],
};
