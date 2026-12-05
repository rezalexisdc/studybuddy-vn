// Sinh học 11, chương 2 (Trao đổi chất và chuyển hoá năng lượng ở động vật): Dinh dưỡng và tiêu hoá ở động vật.
const r = String.raw;

const rumen = `<svg viewBox="0 0 380 226" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="thdv-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3">
<rect x="140" y="12" width="100" height="34" rx="8"/>
<rect x="12" y="90" width="110" height="44" rx="10"/>
<rect x="140" y="90" width="100" height="44" rx="10"/>
<rect x="268" y="90" width="100" height="44" rx="10"/>
<rect x="268" y="170" width="100" height="44" rx="10"/>
<rect x="140" y="170" width="100" height="44" rx="10" stroke-dasharray="5 3"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="190" y="34">Miệng</text>
<text x="67" y="117" font-weight="bold">Dạ cỏ</text>
<text x="190" y="117">Dạ tổ ong</text>
<text x="318" y="117">Dạ lá sách</text>
<text x="318" y="189" font-weight="bold">Dạ múi khế</text>
<text x="318" y="204" font-size="10">(dạ dày thật)</text>
<text x="190" y="196">Ruột non</text>
</g>
<g stroke-width="1.4" fill="none" marker-end="url(#thdv-a)">
<line x1="146" y1="40" x2="82" y2="87"/>
<line x1="124" y1="112" x2="137" y2="112"/>
<line x1="190" y1="88" x2="190" y2="50"/>
<line x1="234" y1="40" x2="300" y2="87"/>
<line x1="318" y1="136" x2="318" y2="167"/>
<line x1="266" y1="192" x2="243" y2="192"/>
</g>
<g stroke="none" font-size="11">
<text x="98" y="56" text-anchor="end">(1) nuốt</text>
<text x="184" y="66" text-anchor="end">(3) ợ lên,</text>
<text x="184" y="80" text-anchor="end">nhai lại</text>
<text x="272" y="56">(4) nuốt lại</text>
<text x="130" y="152" text-anchor="middle">(2)</text>
<text x="324" y="156">(5)</text>
<text x="254" y="186" text-anchor="middle">(6)</text>
</g>
</svg>`;

export default {
  title: "Dinh dưỡng và tiêu hoá ở động vật",
  goals: [
    r`Nêu được các giai đoạn của quá trình dinh dưỡng và các hình thức lấy thức ăn ở động vật.`,
    r`Phân biệt được tiêu hoá nội bào, tiêu hoá ở túi tiêu hoá và tiêu hoá ở ống tiêu hoá; mô tả được quá trình tiêu hoá ở người.`,
    r`Giải thích được sự khác nhau giữa ống tiêu hoá của thú ăn thịt và thú ăn thực vật, và đọc được kết quả thí nghiệm về enzyme tiêu hoá.`,
  ],
  blocks: [
    { type: "heading", text: "Dinh dưỡng ở động vật" },
    {
      type: "text",
      text: r`Động vật là sinh vật dị dưỡng: chúng không tự tổng hợp được chất hữu cơ mà phải lấy từ thức ăn. Dinh dưỡng là toàn bộ quá trình lấy thức ăn, biến đổi chúng thành chất đơn giản, đưa vào máu và dùng để xây dựng cơ thể, cung cấp năng lượng.`,
    },
    {
      type: "key",
      title: "Bốn giai đoạn của quá trình dinh dưỡng",
      text: r`Lấy thức ăn → tiêu hoá (biến đổi thức ăn thành chất đơn giản) → hấp thụ (chất dinh dưỡng đi vào máu hoặc bạch huyết) → đồng hoá (tế bào dùng các chất đó tổng hợp chất của cơ thể và lấy năng lượng). Chất không tiêu hoá được bị thải ra ngoài dưới dạng phân.`,
    },
    {
      type: "table",
      table: {
        head: ["Hình thức lấy thức ăn", "Cách làm", "Ví dụ"],
        rows: [
          ["Ăn lọc", "Lọc nước để giữ lại sinh vật nhỏ và mảnh hữu cơ", "Trai, hàu, cá voi tấm sừng"],
          ["Ăn hút", "Chọc vào cơ thể vật chủ hoặc cây rồi hút dịch", "Muỗi, ve, rệp cây, bướm hút mật"],
          ["Ăn thức ăn rắn", "Cắn, xé, nhai hoặc nuốt cả miếng thức ăn", "Trăn, chim, hổ, trâu, người"],
        ],
      },
    },
    { type: "heading", text: "Tiêu hoá: từ không bào đến ống tiêu hoá" },
    {
      type: "list",
      items: [
        r`Chưa có cơ quan tiêu hoá (động vật đơn bào như trùng giày, amip): thức ăn được thực bào vào không bào tiêu hoá, enzyme của lysosome phân giải. Đây là tiêu hoá nội bào.`,
        r`Túi tiêu hoá (thuỷ tức, giun dẹp): túi chỉ có một lỗ vừa nhận thức ăn vừa thải chất cặn. Tế bào thành túi tiết enzyme tiêu hoá một phần thức ăn trong lòng túi (ngoại bào), sau đó các mảnh nhỏ được thực bào và tiêu hoá tiếp trong tế bào (nội bào).`,
        r`Ống tiêu hoá (giun đốt, côn trùng, động vật có xương sống): thức ăn đi một chiều từ miệng đến hậu môn, qua nhiều đoạn chuyên hoá. Tiêu hoá ngoại bào là chủ yếu, gồm biến đổi cơ học (nhai, co bóp) và biến đổi hoá học (enzyme).`,
      ],
    },
    {
      type: "key",
      title: "Vì sao ống tiêu hoá hiệu quả hơn túi tiêu hoá",
      text: r`Trong ống tiêu hoá, thức ăn đi một chiều nên dịch tiêu hoá không bị hoà loãng với nước và chất thải. Mỗi đoạn ống chuyên làm một việc (nghiền, tiêu hoá protein, hấp thụ...), nên thức ăn được tiêu hoá kĩ hơn và hấp thụ được nhiều hơn.`,
    },
    { type: "heading", text: "Tiêu hoá ở người" },
    {
      type: "table",
      table: {
        head: ["Đoạn ống", "Biến đổi chính", "Enzyme, dịch tiêu hoá"],
        rows: [
          ["Khoang miệng", "Răng nghiền, lưỡi đảo trộn; một phần tinh bột thành maltose", "Amylase trong nước bọt"],
          ["Dạ dày", "Co bóp nhào trộn; protein cắt thành chuỗi ngắn", r`Pepsin, hoạt động trong môi trường acid ($\mathrm{HCl}$)`],
          ["Ruột non", "Tiêu hoá hết tinh bột, protein, lipid thành chất đơn giản; hấp thụ phần lớn chất dinh dưỡng", "Dịch tuỵ, dịch ruột, mật (nhũ tương hoá lipid)"],
          ["Ruột già", "Hấp thụ nước và muối khoáng; vi khuẩn lên men chất còn lại; tạo phân", "Không tiết enzyme tiêu hoá đáng kể"],
        ],
      },
    },
    {
      type: "text",
      text: r`Sản phẩm cuối cùng của tiêu hoá là glucose (từ tinh bột), amino acid (từ protein), acid béo và glycerol (từ lipid). Ruột non hấp thụ tốt nhờ có nếp gấp, lông ruột và vi lông làm diện tích bề mặt rất lớn, cùng mạng mao mạch máu và mạch bạch huyết dày đặc.`,
    },
    {
      type: "example",
      q: r`Một nhóm học sinh làm thí nghiệm với pepsin và lòng trắng trứng (giàu protein) đã nấu chín, cắt nhỏ. Ống 1: lòng trắng trứng + pepsin + vài giọt $\mathrm{HCl}$, để ở $37^\circ\mathrm{C}$. Ống 2: lòng trắng trứng + pepsin, không có $\mathrm{HCl}$, $37^\circ\mathrm{C}$. Ống 3: lòng trắng trứng + pepsin + $\mathrm{HCl}$, để trong nước đá ($0^\circ\mathrm{C}$). Sau 2 giờ, chỉ ống 1 có lòng trắng trứng tan gần hết. Rút ra kết luận gì?`,
      steps: [
        r`Ba ống đều có pepsin và protein, chỉ khác nhau ở $\mathrm{HCl}$ hoặc nhiệt độ. Mỗi lần so sánh hai ống chỉ khác một yếu tố.`,
        r`So sánh ống 1 và ống 2 (khác nhau ở $\mathrm{HCl}$): không có acid thì protein không bị phân giải, vậy pepsin cần môi trường acid.`,
        r`So sánh ống 1 và ống 3 (khác nhau ở nhiệt độ): ở $0^\circ\mathrm{C}$ phản ứng gần như không xảy ra, vậy pepsin cần nhiệt độ thích hợp, khoảng thân nhiệt.`,
        r`Kết luận: pepsin phân giải protein mạnh nhất trong môi trường acid và ở nhiệt độ gần $37^\circ\mathrm{C}$, đúng như điều kiện trong dạ dày người.`,
      ],
    },
    { type: "heading", text: "Thú ăn thịt và thú ăn thực vật" },
    {
      type: "text",
      text: r`Thịt giàu protein, mềm và dễ tiêu hoá. Thực vật nghèo protein, có thành tế bào bằng cellulose rất cứng, và động vật không tự tiết được enzyme phân giải cellulose. Vì thế ống tiêu hoá của hai nhóm thú khác nhau rõ rệt.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Thú ăn thịt (hổ, chó, mèo)", "Thú ăn thực vật (trâu, bò, ngựa, thỏ)"],
        rows: [
          ["Răng", "Răng nanh nhọn, dài để giữ mồi; răng trước hàm và răng ăn thịt sắc để cắt", "Răng nanh nhỏ hoặc giống răng cửa; răng trước hàm và răng hàm có nhiều gờ để nghiền"],
          ["Dạ dày", "Dạ dày đơn, to, chứa được nhiều thịt", "Dạ dày đơn (ngựa, thỏ) hoặc 4 ngăn (thú nhai lại)"],
          ["Ruột non", "Ngắn", "Dài, thức ăn ở lại lâu để tiêu hoá và hấp thụ"],
          ["Manh tràng", "Nhỏ, ít tác dụng", "Phát triển, nhất là ở ngựa, thỏ: có vi sinh vật phân giải cellulose"],
        ],
      },
    },
    {
      type: "figure",
      svg: rumen,
      caption: r`Đường đi của thức ăn trong dạ dày 4 ngăn của trâu, bò. Dạ cỏ chứa rất nhiều vi sinh vật phân giải cellulose. Thức ăn được ợ lên miệng nhai lại rồi mới xuống dạ lá sách và dạ múi khế. Dạ múi khế tiết pepsin và $\mathrm{HCl}$ như dạ dày người.`,
    },
    {
      type: "example",
      q: r`Cỏ chứa rất ít protein, vậy mà bò vẫn nhận đủ protein để lớn và tạo sữa. Hãy giải thích nhờ đâu.`,
      steps: [
        r`Trong dạ cỏ có vô số vi sinh vật. Chúng phân giải cellulose để lấy năng lượng và sinh sôi rất nhanh.`,
        r`Cơ thể vi sinh vật chứa nhiều protein. Chúng theo thức ăn đi qua dạ lá sách xuống dạ múi khế.`,
        r`Ở dạ múi khế và ruột non, pepsin và các enzyme khác tiêu hoá chính các vi sinh vật này.`,
        r`Vậy vi sinh vật dạ cỏ là nguồn protein quan trọng của bò, bên cạnh việc giúp bò tận dụng cellulose.`,
      ],
    },
    {
      type: "text",
      text: r`Để tiêu hoá tốt và khoẻ mạnh: ăn đủ chất, cân đối giữa tinh bột, protein, lipid, vitamin, khoáng và chất xơ; ăn chín uống sôi; nhai kĩ, ăn đúng giờ; hạn chế đồ ăn nhiều dầu mỡ, đồ ngọt và rượu bia.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Ở túi tiêu hoá có cả tiêu hoá ngoại bào lẫn nội bào, không phải chỉ nội bào.`,
        r`Dạ dày thật của trâu, bò là dạ múi khế. Dạ cỏ không tiết enzyme tiêu hoá; enzyme phân giải cellulose ở đó là của vi sinh vật.`,
        r`Thỏ và ngựa không nhai lại; chúng có dạ dày đơn và tiêu hoá cellulose chủ yếu nhờ vi sinh vật ở manh tràng.`,
        r`Chất dinh dưỡng được hấp thụ chủ yếu ở ruột non, không phải ở dạ dày hay ruột già.`,
        r`Amylase nước bọt bị bất hoạt trong môi trường acid của dạ dày, còn pepsin lại cần acid.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở thuỷ tức (động vật có túi tiêu hoá), thức ăn được tiêu hoá theo hình thức nào?`,
      options: [
        r`Chỉ tiêu hoá nội bào trong không bào tiêu hoá.`,
        r`Chỉ tiêu hoá ngoại bào trong lòng túi.`,
        r`Tiêu hoá ngoại bào trong lòng túi, rồi tiêu hoá nội bào trong tế bào thành túi.`,
        r`Tiêu hoá cơ học là chủ yếu, không cần enzyme.`,
      ],
      answer: 2,
      explain: r`Tế bào thành túi tiết enzyme tiêu hoá một phần thức ăn trong lòng túi (ngoại bào). Các mảnh nhỏ sau đó được thực bào vào tế bào và tiêu hoá tiếp (nội bào).`,
    },
    {
      kind: "choice",
      q: r`Ở bò, ngăn dạ dày nào tiết pepsin và $\mathrm{HCl}$ để tiêu hoá protein?`,
      options: [r`Dạ múi khế.`, r`Dạ cỏ.`, r`Dạ tổ ong.`, r`Dạ lá sách.`],
      answer: 0,
      explain: r`Dạ múi khế là dạ dày thật, tiết pepsin và $\mathrm{HCl}$. Dạ cỏ chứa vi sinh vật phân giải cellulose, dạ tổ ong đẩy thức ăn lên miệng nhai lại, dạ lá sách hấp thụ bớt nước.`,
    },
    {
      kind: "choice",
      q: r`Bảng bên cho biết tỉ lệ chiều dài ruột so với chiều dài thân và mức phát triển của manh tràng ở bốn loài thú (số liệu giả định). Loài nào nhiều khả năng ăn thực vật và tiêu hoá cellulose chủ yếu nhờ vi sinh vật ở manh tràng (như thỏ, ngựa)?`,
      table: {
        head: ["Loài", "Chiều dài ruột : chiều dài thân", "Manh tràng"],
        rows: [
          ["P", "4", "rất nhỏ"],
          ["Q", "6", "nhỏ"],
          ["R", "10", "trung bình"],
          ["S", "14", "rất lớn"],
        ],
      },
      options: [r`Loài P.`, r`Loài Q.`, r`Loài R.`, r`Loài S.`],
      answer: 3,
      explain: r`Thú ăn thực vật có ruột dài để giữ thức ăn lâu. Loài không nhai lại thì tiêu hoá cellulose nhờ vi sinh vật ở manh tràng, nên manh tràng rất phát triển. Loài S có ruột dài nhất và manh tràng rất lớn. Loài P có ruột ngắn, manh tràng rất nhỏ: giống thú ăn thịt.`,
    },
    {
      kind: "tf",
      q: r`Một học sinh chuẩn bị 4 ống nghiệm, mỗi ống có 2 mL hồ tinh bột. Ống 1 thêm 2 mL nước bọt pha loãng; ống 2 thêm 2 mL nước bọt đã đun sôi rồi để nguội; ống 3 thêm 2 mL nước bọt và vài giọt $\mathrm{HCl}$; ống 4 thêm 2 mL nước cất. Cả 4 ống để ở $37^\circ\mathrm{C}$ trong 20 phút rồi nhỏ thuốc thử iodine (iodine làm tinh bột chuyển xanh tím).`,
      statements: [
        {
          text: r`Ống 1 không chuyển màu xanh tím (hoặc chỉ rất nhạt).`,
          answer: true,
          explain: r`Amylase trong nước bọt hoạt động tốt ở $37^\circ\mathrm{C}$ và môi trường gần trung tính, phân giải tinh bột thành đường, nên gần như không còn tinh bột để iodine nhuộm.`,
        },
        {
          text: r`Ống 2 không có màu xanh tím vì nhiệt độ cao đã phân giải hết tinh bột.`,
          answer: false,
          explain: r`Đun sôi làm amylase bị biến tính, mất hoạt tính. Tinh bột trong ống 2 còn nguyên nên ống 2 có màu xanh tím.`,
        },
        {
          text: r`Ống 4 là ống đối chứng và có màu xanh tím.`,
          answer: true,
          explain: r`Ống 4 không có enzyme nên tinh bột không bị phân giải; nó dùng để so sánh với các ống có nước bọt.`,
        },
        {
          text: r`Kết quả ống 3 cho thấy amylase nước bọt hoạt động mạnh nhất trong môi trường acid như ở dạ dày.`,
          answer: false,
          explain: r`Trong môi trường acid, amylase nước bọt bị ức chế, nên tinh bột ở ống 3 còn lại và có màu xanh tím. Đây cũng là lí do tinh bột hầu như ngừng được tiêu hoá khi xuống dạ dày.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một con bò ăn 50 kg cỏ tươi trong một ngày. Cỏ tươi có $20\%$ là chất khô; trong chất khô có $40\%$ là cellulose. Vi sinh vật trong dạ cỏ phân giải được $60\%$ lượng cellulose bò ăn vào. Mỗi ngày có bao nhiêu kg cellulose được phân giải? (Viết số thập phân, nếu cần làm tròn đến hàng phần mười.)`,
      answer: "2,4",
      steps: [
        r`Chất khô: $50 \cdot 0{,}2 = 10$ kg.`,
        r`Cellulose: $10 \cdot 0{,}4 = 4$ kg.`,
        r`Cellulose được phân giải: $4 \cdot 0{,}6 = 2{,}4$ kg.`,
        r`Đáp số: $2{,}4$.`,
      ],
    },
  ],
};
