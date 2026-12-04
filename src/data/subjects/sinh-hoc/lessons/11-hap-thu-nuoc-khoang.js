// Sinh học 11, chương 1 (Trao đổi chất và chuyển hoá năng lượng ở thực vật): Hấp thụ nước và khoáng ở rễ.
const r = String.raw;

const pathways = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="hn-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.2"><rect x="10" y="72" width="60" height="56" rx="8"/><rect x="76" y="72" width="50" height="56" rx="6"/><rect x="130" y="72" width="50" height="56" rx="6"/><rect x="184" y="72" width="50" height="56" rx="6"/>
<rect x="242" y="72" width="48" height="56" rx="4"/><rect x="300" y="66" width="90" height="68" rx="4"/></g>
<g stroke="none"><rect x="236" y="56" width="8" height="18"/><rect x="236" y="126" width="8" height="18"/></g>
<g fill="none" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#hn-arr)"><path d="M16 64 L230 64"/></g>
<g fill="none" stroke-width="1.4" marker-end="url(#hn-arr)"><path d="M232 64 Q250 64 260 86"/><path d="M16 100 L296 100"/></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="120" y="54">con đường gian bào (thành tế bào)</text>
<text x="300" y="40">đai Caspary</text><text x="150" y="118">con đường tế bào chất</text>
<text x="40" y="146">lông hút</text><text x="155" y="146">tế bào vỏ</text><text x="266" y="158">nội bì</text><text x="345" y="152">mạch gỗ</text>
<text x="200" y="188">Ở nội bì, mọi chất phải đi qua tế bào chất.</text></g>
<line x1="270" y1="42" x2="244" y2="56" stroke-width="1"/>
</svg>`;

export default {
  title: "Hấp thụ nước và khoáng ở rễ",
  goals: [
    r`Mô tả được đặc điểm của tế bào lông hút phù hợp với chức năng hút nước và khoáng.`,
    r`Giải thích được cơ chế hấp thụ nước (thẩm thấu) và khoáng (thụ động, chủ động), và hai con đường đi từ đất vào mạch gỗ của rễ.`,
    r`Phân tích được ảnh hưởng của các yếu tố môi trường (nồng độ dung dịch đất, oxygen, pH, nhiệt độ) đến sự hấp thụ qua số liệu thí nghiệm.`,
  ],
  blocks: [
    { type: "heading", text: "Rễ là cơ quan hút nước và khoáng" },
    {
      type: "text",
      text: r`Cây trên cạn hút nước và ion khoáng chủ yếu qua các tế bào lông hút ở miền lông hút của rễ. Rễ đâm sâu, lan rộng và có rất nhiều lông hút nên tổng diện tích tiếp xúc với đất rất lớn.`,
    },
    {
      type: "list",
      items: [
        r`Lông hút là tế bào biểu bì kéo dài, thành tế bào mỏng và không có lớp cutin, nên nước và chất tan dễ đi qua.`,
        r`Lông hút có không bào trung tâm lớn chứa nhiều chất tan, nên áp suất thẩm thấu cao hơn dung dịch đất.`,
        r`Lông hút có nhiều ty thể, hô hấp mạnh, cung cấp ATP cho hút khoáng chủ động.`,
        r`Lông hút rất dễ gãy và tiêu biến khi đất quá mặn, quá chua hoặc thiếu oxygen.`,
      ],
    },
    { type: "heading", text: "Cơ chế hấp thụ" },
    {
      type: "key",
      title: "Nước đi theo thẩm thấu, khoáng đi theo hai cách",
      text: r`Nước đi thụ động từ nơi có thế nước cao (dung dịch đất loãng) đến nơi có thế nước thấp (dịch tế bào lông hút đậm đặc hơn). Ion khoáng vào rễ theo hai cách: thụ động (khuếch tán theo chiều nồng độ, không tốn ATP) và chủ động (ngược chiều nồng độ, cần chất mang và ATP từ hô hấp).`,
    },
    {
      type: "example",
      q: r`Thế nước trong dịch tế bào lông hút của một cây là $-0{,}6$ MPa. Ở đất A, thế nước của dung dịch đất là $-0{,}2$ MPa; ở đất B (đất bị nhiễm mặn), là $-0{,}9$ MPa. Nước sẽ đi theo chiều nào ở mỗi loại đất?`,
      steps: [
        r`Nước luôn đi từ nơi thế nước cao hơn đến nơi thế nước thấp hơn (giá trị âm hơn là thấp hơn).`,
        r`Đất A: $-0{,}2 > -0{,}6$, nên nước đi từ đất vào lông hút. Cây hút được nước.`,
        r`Đất B: $-0{,}9 < -0{,}6$, nên nước đi từ lông hút ra đất.`,
        r`Vậy ở đất A cây hút được nước, còn ở đất mặn B cây mất nước và bị héo dù đất vẫn ẩm.`,
      ],
    },
    { type: "heading", text: "Hai con đường từ đất vào mạch gỗ" },
    {
      type: "figure",
      svg: pathways,
      caption: r`Nước và khoáng đi qua vỏ rễ theo con đường gian bào (dọc thành tế bào và khoảng gian bào) hoặc con đường tế bào chất (qua các cầu sinh chất nối các tế bào). Đai Caspary ở nội bì chặn con đường gian bào.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Con đường gian bào", "Con đường tế bào chất"],
        rows: [
          ["Đi qua", "Thành tế bào và khoảng trống giữa các tế bào", "Chất nguyên sinh của các tế bào, nối nhau bằng cầu sinh chất"],
          ["Tốc độ", "Nhanh, ít bị cản", "Chậm hơn"],
          ["Kiểm soát", "Không chọn lọc, bị đai Caspary chặn ở nội bì", "Có chọn lọc nhờ màng sinh chất"],
        ],
      },
    },
    {
      type: "key",
      title: "Vai trò của đai Caspary",
      text: r`Đai Caspary là vòng chất không thấm nước (suberin) trên thành tế bào nội bì. Nó buộc nước và khoáng đi theo con đường gian bào phải chui vào tế bào chất của tế bào nội bì. Nhờ đó cây điều chỉnh được lượng nước và kiểm soát được các chất khoáng đi vào mạch gỗ.`,
    },
    {
      type: "text",
      text: r`Khi vào mạch gỗ, nước bị đẩy lên nhờ áp suất rễ. Bằng chứng là hiện tượng rỉ nhựa (cắt ngang thân sát gốc, nhựa ứa ra ở mặt cắt) và ứ giọt (sáng sớm, giọt nước đọng ở mép lá khi không khí bão hoà hơi nước).`,
    },
    { type: "heading", text: "Các yếu tố ảnh hưởng" },
    {
      type: "list",
      items: [
        r`Nồng độ dung dịch đất: đất mặn hoặc bón phân quá đậm làm thế nước của đất thấp, cây khó hút nước, thậm chí mất nước.`,
        r`Oxygen trong đất: rễ cần oxygen để hô hấp tạo ATP cho hút khoáng chủ động. Đất ngập úng, đất bí làm lông hút chết, cây héo và vàng lá.`,
        r`pH đất: ảnh hưởng đến dạng tồn tại (tính tan) của ion khoáng và sự phát triển của lông hút.`,
        r`Nhiệt độ: nhiệt độ quá thấp làm nước nhớt hơn, hô hấp của rễ giảm, nên hút nước và khoáng đều giảm.`,
      ],
    },
    {
      type: "example",
      q: r`Đo nồng độ ion $\mathrm{K^+}$: trong dung dịch nuôi là $0{,}4$ mM, trong tế bào rễ là $18$ mM. Khi thêm chất ức chế hô hấp vào dung dịch, tốc độ hút $\mathrm{K^+}$ giảm từ $2{,}0$ xuống $0{,}3$ đơn vị. Hãy cho biết $\mathrm{K^+}$ được hút chủ yếu theo cơ chế nào và tính phần trăm tốc độ hút bị giảm.`,
      steps: [
        r`Trong tế bào, $\mathrm{K^+}$ cao hơn ngoài dung dịch $18 : 0{,}4 = 45$ lần, nên $\mathrm{K^+}$ được hút ngược chiều nồng độ.`,
        r`Ức chế hô hấp (mất nguồn ATP) làm tốc độ hút giảm mạnh, xác nhận cần năng lượng.`,
        r`Mức giảm: $\dfrac{2{,}0 - 0{,}3}{2{,}0} \cdot 100\% = 85\%$.`,
        r`Vậy $\mathrm{K^+}$ được hút chủ yếu theo cơ chế chủ động; khi mất ATP, tốc độ hút giảm $85\%$, phần còn lại là hút thụ động.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Nước luôn được hút thụ động (thẩm thấu), không tiêu tốn ATP trực tiếp. Chỉ một phần ion khoáng mới hút chủ động.`,
        r`Đai Caspary nằm ở nội bì, không nằm ở lông hút hay ở mạch gỗ.`,
        r`Đất ẩm chưa chắc cây hút được nước: nếu đất mặn, thế nước của đất thấp hơn trong rễ thì cây vẫn héo.`,
        r`Ngập úng làm cây héo không phải vì thừa nước mà vì rễ thiếu oxygen, lông hút chết.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đai Caspary nằm ở bộ phận nào của rễ?`,
      options: [r`Tế bào lông hút.`, r`Tế bào vỏ rễ.`, r`Tế bào nội bì.`, r`Thành mạch gỗ.`],
      answer: 2,
      explain: r`Đai Caspary là vòng suberin trên thành tế bào nội bì, lớp tế bào bao quanh trụ dẫn.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào sau đây không có ở tế bào lông hút?`,
      options: [
        r`Thành tế bào dày, phủ lớp cutin.`,
        r`Không bào trung tâm lớn.`,
        r`Áp suất thẩm thấu cao.`,
        r`Có nhiều ty thể, hô hấp mạnh.`,
      ],
      answer: 0,
      explain: r`Lông hút có thành mỏng, không có cutin để nước và chất tan đi qua dễ dàng. Thành dày có cutin là đặc điểm của biểu bì lá và thân.`,
    },
    {
      kind: "choice",
      q: r`Vì sao cây trên cạn bị héo khi đất ngập úng lâu ngày?`,
      options: [
        r`Đất có quá nhiều nước làm nước tràn vào tế bào rễ.`,
        r`Rễ thiếu oxygen, hô hấp kém, lông hút bị chết nên rễ không hút được nước.`,
        r`Nước ngập làm tăng thoát hơi nước ở lá.`,
        r`Đất ngập làm nồng độ khoáng tăng lên rất cao.`,
      ],
      answer: 1,
      explain: r`Nước chiếm hết khe đất, oxygen không vào được. Rễ hô hấp kém, tích chất độc, lông hút chết. Không còn lông hút thì cây không hút được nước nên héo.`,
    },
    {
      kind: "choice",
      q: r`Nước và khoáng đi theo con đường gian bào, khi đến nội bì phải chuyển sang con đường tế bào chất vì`,
      options: [
        r`tế bào nội bì có áp suất thẩm thấu thấp hơn tế bào vỏ.`,
        r`thành tế bào nội bì không có cellulose.`,
        r`mạch gỗ chỉ nhận chất từ tế bào chất.`,
        r`đai Caspary không thấm nước chặn lối đi trên thành tế bào nội bì.`,
      ],
      answer: 3,
      explain: r`Đai Caspary (suberin) không thấm nước bịt kín lối đi dọc thành tế bào nội bì. Các chất phải đi qua màng sinh chất của tế bào nội bì, nhờ đó cây kiểm soát được chất đi vào mạch gỗ.`,
    },
    {
      kind: "tf",
      q: r`Ba lô cây mạ cùng tuổi được nuôi trong dung dịch có $\mathrm{K^+}$ như nhau. Lô 1: sục khí liên tục. Lô 2: không sục khí. Lô 3: sục khí nhưng thêm chất ức chế hô hấp. Sau 4 giờ, lượng $\mathrm{K^+}$ hút được so với lô 1 là: lô 1 $100\%$, lô 2 $35\%$, lô 3 $10\%$.`,
      statements: [
        {
          text: r`$\mathrm{K^+}$ được rễ hút chủ yếu theo cơ chế chủ động.`,
          answer: true,
          explain: r`Khi thiếu oxygen hoặc bị ức chế hô hấp (thiếu ATP), lượng hút giảm mạnh. Vậy phần lớn $\mathrm{K^+}$ được hút nhờ năng lượng.`,
        },
        {
          text: r`Kết quả lô 2 giải thích vì sao đất bí, ngập úng làm cây hút khoáng kém.`,
          answer: true,
          explain: r`Không sục khí thì rễ thiếu oxygen, hô hấp giảm, ít ATP nên hút khoáng chủ động giảm, giống đất bí, ngập úng.`,
        },
        {
          text: r`Ở lô 3, rễ hoàn toàn không hút được $\mathrm{K^+}$.`,
          answer: false,
          explain: r`Lô 3 vẫn hút được $10\%$. Phần này là hút thụ động (khuếch tán), không cần ATP.`,
        },
        {
          text: r`Lượng nước rễ hút được ở lô 3 cũng giảm còn khoảng $10\%$, vì nước được hút chủ động như $\mathrm{K^+}$.`,
          answer: false,
          explain: r`Nước được hút thụ động theo thẩm thấu, không dùng ATP trực tiếp. Thí nghiệm không cho thấy nước giảm theo đúng tỉ lệ của $\mathrm{K^+}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một thí nghiệm đo tốc độ hút ion $\mathrm{NO_3^-}$ của rễ: bình thường là $2{,}4$ đơn vị; khi thêm chất ức chế tổng hợp ATP, chỉ còn $0{,}3$ đơn vị. Tốc độ hút đã giảm bao nhiêu phần trăm? (Làm tròn đến hàng phần mười.)`,
      answer: "87,5",
      steps: [
        r`Lượng giảm: $2{,}4 - 0{,}3 = 2{,}1$ đơn vị.`,
        r`Phần trăm giảm: $\dfrac{2{,}1}{2{,}4} \cdot 100\% = 87{,}5\%$.`,
        r`Đáp số: $87{,}5$.`,
      ],
    },
  ],
};
