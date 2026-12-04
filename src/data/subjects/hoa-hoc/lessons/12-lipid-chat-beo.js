// Hóa học 12, chương 1: Lipid và chất béo (cấu tạo, acid béo, tính chất, vai trò).
const r = String.raw;

export default {
  title: "Lipid và chất béo",
  goals: [
    r`Nêu được lipid, chất béo, acid béo là gì và viết được công thức các chất béo thường gặp.`,
    r`Giải thích được vì sao mỡ động vật thường rắn còn dầu thực vật thường lỏng.`,
    r`Viết được phương trình thủy phân, xà phòng hóa, hydrogen hóa chất béo và tính toán theo các phương trình đó.`,
    r`Biết vì sao dầu mỡ bị ôi và cách dùng chất béo hợp lí.`,
  ],
  blocks: [
    { type: "heading", text: "Lipid và chất béo" },
    {
      type: "text",
      text: r`Lipid là những hợp chất hữu cơ có trong tế bào sống, không tan trong nước nhưng tan trong các dung môi hữu cơ không phân cực như hexane, benzene. Lipid gồm chất béo, sáp, steroid, phospholipid. Bài này tập trung vào chất béo, loại lipid ta ăn hằng ngày trong dầu và mỡ.`,
    },
    {
      type: "key",
      title: "Chất béo",
      text: r`Chất béo là triester của glycerol với các acid béo, còn gọi là triglyceride. Công thức chung: $\mathrm{(RCOO)_3C_3H_5}$ khi ba gốc acid giống nhau. Ba gốc acid trong một phân tử cũng có thể khác nhau.`,
    },
    {
      type: "text",
      text: r`Acid béo là carboxylic acid đơn chức, mạch carbon dài (thường từ 12 đến 24 carbon), không phân nhánh và có số carbon chẵn. Acid béo no chỉ có liên kết đơn trong gốc hydrocarbon. Acid béo không no có một hay nhiều liên kết đôi $\mathrm{C{=}C}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Acid béo", "Công thức", "Loại", "Chất béo tương ứng"],
        rows: [
          ["palmitic acid", r`$\mathrm{C_{15}H_{31}COOH}$`, "no", r`tripalmitin $\mathrm{(C_{15}H_{31}COO)_3C_3H_5}$`],
          ["stearic acid", r`$\mathrm{C_{17}H_{35}COOH}$`, "no", r`tristearin $\mathrm{(C_{17}H_{35}COO)_3C_3H_5}$`],
          ["oleic acid", r`$\mathrm{C_{17}H_{33}COOH}$`, r`không no, 1 liên kết $\mathrm{C{=}C}$`, r`triolein $\mathrm{(C_{17}H_{33}COO)_3C_3H_5}$`],
          ["linoleic acid", r`$\mathrm{C_{17}H_{31}COOH}$`, r`không no, 2 liên kết $\mathrm{C{=}C}$`, r`trilinolein $\mathrm{(C_{17}H_{31}COO)_3C_3H_5}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Mẹo nhớ: gốc no 17 carbon là $\mathrm{C_{17}H_{35}}$. Cứ thêm một liên kết đôi thì bớt đi 2 nguyên tử H: $\mathrm{C_{17}H_{33}}$ (oleic), $\mathrm{C_{17}H_{31}}$ (linoleic).`,
    },
    {
      type: "key",
      title: "Omega-3 và omega-6",
      text: r`Đây là các acid béo không no. Con số cho biết vị trí của liên kết đôi đầu tiên khi đánh số carbon từ nhóm $\mathrm{CH_3}$ ở cuối mạch: ở carbon số 3 là omega-3, ở carbon số 6 là omega-6. Linoleic acid là một acid béo omega-6. Chúng cần cho tim mạch và trí não, và cơ thể lấy chúng chủ yếu từ thức ăn như cá biển, các loại hạt và dầu thực vật.`,
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "list",
      items: [
        r`Chất béo nhẹ hơn nước, không tan trong nước, tan trong dung môi hữu cơ không phân cực. Vì vậy dầu ăn nổi trên mặt nước.`,
        r`Chất béo có nhiều gốc acid béo no thường ở thể rắn tại nhiệt độ phòng: mỡ lợn, mỡ bò.`,
        r`Chất béo có nhiều gốc acid béo không no thường ở thể lỏng: dầu lạc, dầu đậu nành, dầu cá.`,
      ],
    },
    {
      type: "text",
      text: r`Vì sao lại thế? Mạch carbon no duỗi thẳng nên các phân tử xếp sát vào nhau và hút nhau mạnh, phải đun nóng hơn mới chảy lỏng. Liên kết đôi trong gốc không no làm mạch carbon bị gấp khúc. Các phân tử khó xếp khít, hút nhau yếu hơn, nên nhiệt độ nóng chảy thấp hơn.`,
    },
    { type: "heading", text: "Tính chất hóa học" },
    {
      type: "text",
      text: r`Chất béo là ester nên có phản ứng thủy phân như mọi ester. Trong môi trường acid, phản ứng thuận nghịch, tạo ra glycerol và các acid béo: $\mathrm{(C_{17}H_{35}COO)_3C_3H_5 + 3H_2O \xrightleftharpoons{H^+,\ t^\circ} 3C_{17}H_{35}COOH + C_3H_5(OH)_3}$`,
    },
    {
      type: "text",
      text: r`Trong môi trường base, phản ứng đi một chiều, tạo ra glycerol và muối của acid béo. Muối này là thành phần chính của xà phòng, nên phản ứng có tên là xà phòng hóa: $\mathrm{(C_{17}H_{35}COO)_3C_3H_5 + 3NaOH \xrightarrow{t^\circ} 3C_{17}H_{35}COONa + C_3H_5(OH)_3}$`,
    },
    {
      type: "key",
      title: "Tỉ lệ mol khi xà phòng hóa",
      text: r`1 mol chất béo phản ứng với 3 mol $\mathrm{NaOH}$ (hoặc $\mathrm{KOH}$), tạo ra 3 mol muối và 1 mol glycerol. Bảo toàn khối lượng: khối lượng chất béo + khối lượng kiềm = khối lượng muối + khối lượng glycerol.`,
    },
    {
      type: "example",
      q: r`Xà phòng hóa hoàn toàn 44,5 kg tristearin bằng dung dịch $\mathrm{NaOH}$ vừa đủ. Tính khối lượng sodium stearate và khối lượng glycerol thu được. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23.`,
      steps: [
        r`Phân tử khối của tristearin $\mathrm{(C_{17}H_{35}COO)_3C_3H_5}$ là 890. Số mol: $44{,}5 : 890 = 0{,}05$ kmol.`,
        r`Theo phương trình: số mol muối gấp 3 lần, bằng 0,15 kmol. Số mol glycerol bằng 0,05 kmol.`,
        r`Khối lượng sodium stearate $\mathrm{C_{17}H_{35}COONa}$ (M = 306): $0{,}15 \cdot 306 = 45{,}9$ kg.`,
        r`Khối lượng glycerol $\mathrm{C_3H_5(OH)_3}$ (M = 92): $0{,}05 \cdot 92 = 4{,}6$ kg.`,
        r`Kiểm tra bằng bảo toàn khối lượng: $44{,}5 + 0{,}15 \cdot 40 = 50{,}5$ kg, bằng đúng $45{,}9 + 4{,}6$ kg.`,
      ],
    },
    {
      type: "text",
      text: r`Chất béo không no còn có phản ứng ở liên kết đôi $\mathrm{C{=}C}$. Khi đun nóng với khí hydrogen, có xúc tác Ni, các liên kết đôi cộng hydrogen thành liên kết đơn. Chất béo lỏng chuyển thành chất béo rắn: $\mathrm{(C_{17}H_{33}COO)_3C_3H_5 + 3H_2 \xrightarrow{Ni,\ t^\circ} (C_{17}H_{35}COO)_3C_3H_5}$`,
    },
    {
      type: "text",
      text: r`Phản ứng hydrogen hóa được dùng để chế biến dầu thực vật thành bơ thực vật, là dạng rắn, dễ vận chuyển và lâu hỏng hơn.`,
    },
    {
      type: "key",
      title: "Vì sao dầu mỡ bị ôi?",
      text: r`Các liên kết đôi $\mathrm{C{=}C}$ trong gốc acid béo không no bị oxygen trong không khí oxi hóa chậm, tạo ra những chất có mùi khó chịu và có hại cho sức khỏe. Vì vậy cần đậy kín dầu mỡ, để nơi mát, tránh ánh sáng, và không dùng lại dầu đã chiên rán nhiều lần.`,
    },
    { type: "heading", text: "Vai trò và cách dùng chất béo hợp lí" },
    {
      type: "list",
      items: [
        r`Chất béo là nguồn dự trữ và cung cấp năng lượng: cùng một khối lượng, chất béo cho nhiều năng lượng hơn tinh bột và protein.`,
        r`Chất béo hòa tan các vitamin A, D, E, K, giúp cơ thể hấp thụ được chúng.`,
        r`Trong công nghiệp, chất béo dùng để sản xuất xà phòng, glycerol và nhiên liệu sinh học.`,
        r`Nên ăn vừa đủ, ưu tiên chất béo không no (dầu thực vật, cá, các loại hạt), hạn chế mỡ động vật và đồ chiên rán. Ăn thừa chất béo no dễ dẫn tới béo phì và bệnh tim mạch.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dầu ô liu chứa nhiều triolein. Công thức của triolein là`,
      options: [
        r`$\mathrm{(C_{17}H_{33}COO)_3C_3H_5}$`,
        r`$\mathrm{(C_{17}H_{35}COO)_3C_3H_5}$`,
        r`$\mathrm{(C_{17}H_{31}COO)_3C_3H_5}$`,
        r`$\mathrm{(C_{15}H_{31}COO)_3C_3H_5}$`,
      ],
      answer: 0,
      explain: r`Triolein là triester của glycerol với oleic acid $\mathrm{C_{17}H_{33}COOH}$, acid béo có một liên kết đôi. Gốc $\mathrm{C_{17}H_{35}}$ là của stearic acid, $\mathrm{C_{17}H_{31}}$ là của linoleic acid, $\mathrm{C_{15}H_{31}}$ là của palmitic acid.`,
    },
    {
      kind: "choice",
      q: r`Một nhà máy muốn chế biến dầu đậu nành (lỏng) thành bơ thực vật (rắn). Nhà máy cần thực hiện phản ứng nào với dầu?`,
      options: [
        r`Đun nóng với dung dịch $\mathrm{NaOH}$.`,
        r`Đun nóng với nước, có acid làm xúc tác.`,
        r`Đun nóng với khí hydrogen, có Ni làm xúc tác.`,
        r`Để dầu tiếp xúc lâu với oxygen trong không khí.`,
      ],
      answer: 2,
      explain: r`Cộng hydrogen vào các liên kết đôi $\mathrm{C{=}C}$ biến gốc acid béo không no thành gốc no, nên chất béo lỏng thành chất béo rắn. Đun với $\mathrm{NaOH}$ hay với nước và acid thì chất béo bị thủy phân, không còn là chất béo. Để lâu trong không khí thì dầu bị ôi.`,
    },
    {
      kind: "tf",
      q: r`Trên nhãn một chai dầu đậu nành có ghi: "Giàu acid béo không no (linoleic acid, oleic acid). Đậy kín nắp sau khi dùng, bảo quản nơi khô mát, tránh ánh nắng trực tiếp."`,
      statements: [
        {
          text: r`Linoleic acid là một acid béo no.`,
          answer: false,
          explain: r`Linoleic acid $\mathrm{C_{17}H_{31}COOH}$ có 2 liên kết đôi $\mathrm{C{=}C}$ trong gốc hydrocarbon nên là acid béo không no.`,
        },
        {
          text: r`Phải đậy kín nắp chủ yếu để hạn chế oxygen trong không khí oxi hóa các liên kết đôi $\mathrm{C{=}C}$, làm dầu bị ôi.`,
          answer: true,
          explain: r`Dầu bị ôi là do liên kết đôi trong gốc acid béo không no bị oxi hóa chậm bởi oxygen. Ánh sáng và nhiệt độ cao làm quá trình này nhanh hơn.`,
        },
        {
          text: r`Dầu đậu nành tan tốt trong nước.`,
          answer: false,
          explain: r`Chất béo không tan trong nước và nhẹ hơn nước, nên dầu nổi thành lớp trên mặt nước.`,
        },
        {
          text: r`1 mol trilinolein $\mathrm{(C_{17}H_{31}COO)_3C_3H_5}$ phản ứng được với tối đa 6 mol $\mathrm{H_2}$ (xúc tác Ni, đun nóng).`,
          answer: true,
          explain: r`Mỗi gốc linoleic có 2 liên kết đôi $\mathrm{C{=}C}$, phân tử có 3 gốc nên có 6 liên kết đôi, cộng tối đa 6 mol $\mathrm{H_2}$. Liên kết $\mathrm{C{=}O}$ của nhóm ester không cộng hydrogen trong điều kiện này.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Xà phòng hóa hoàn toàn 8,84 g triolein bằng dung dịch $\mathrm{NaOH}$ vừa đủ, đun nóng. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23.`,
      statements: [
        {
          text: r`Sản phẩm của phản ứng gồm sodium oleate và glycerol.`,
          answer: true,
          explain: r`$\mathrm{(C_{17}H_{33}COO)_3C_3H_5 + 3NaOH \xrightarrow{t^\circ} 3C_{17}H_{33}COONa + C_3H_5(OH)_3}$`,
        },
        {
          text: r`Lượng $\mathrm{NaOH}$ đã phản ứng là 0,03 mol.`,
          answer: true,
          steps: [
            r`Phân tử khối của triolein là 884. Số mol: $8{,}84 : 884 = 0{,}01$ mol.`,
            r`1 mol chất béo cần 3 mol $\mathrm{NaOH}$.`,
            r`Số mol $\mathrm{NaOH}$: $3 \cdot 0{,}01 = 0{,}03$ mol. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Khối lượng glycerol thu được là 2,76 g.`,
          answer: false,
          steps: [
            r`Số mol glycerol bằng số mol chất béo: 0,01 mol.`,
            r`Khối lượng glycerol: $0{,}01 \cdot 92 = 0{,}92$ g.`,
            r`Con số 2,76 g là do nhân nhầm thêm 3 lần. Phát biểu sai.`,
          ],
        },
        {
          text: r`Khối lượng muối thu được là 9,12 g.`,
          answer: true,
          steps: [
            r`Số mol muối $\mathrm{C_{17}H_{33}COONa}$: $3 \cdot 0{,}01 = 0{,}03$ mol.`,
            r`Phân tử khối của muối là 304.`,
            r`Khối lượng muối: $0{,}03 \cdot 304 = 9{,}12$ g. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cơ sở sản xuất dùng 500 kg mỡ có chứa 89% tristearin về khối lượng (phần còn lại là tạp chất không tạo xà phòng) để nấu với dung dịch $\mathrm{NaOH}$. Biết hiệu suất phản ứng xà phòng hóa là 90%. Khối lượng sodium stearate thu được là bao nhiêu kg? Làm tròn kết quả đến hàng đơn vị. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23.`,
      answer: "413",
      steps: [
        r`Khối lượng tristearin: $500 \cdot 89\% = 445$ kg. Số mol: $445 : 890 = 0{,}5$ kmol.`,
        r`Nếu phản ứng hoàn toàn, số mol muối là $3 \cdot 0{,}5 = 1{,}5$ kmol.`,
        r`Khối lượng muối theo lí thuyết: $1{,}5 \cdot 306 = 459$ kg.`,
        r`Với hiệu suất 90%: $459 \cdot 90\% = 413{,}1$ kg, làm tròn là 413 kg.`,
      ],
    },
    {
      kind: "short",
      q: r`Để hydrogen hóa hoàn toàn 4,42 kg triolein thành tristearin cần tối thiểu bao nhiêu lít khí $\mathrm{H_2}$ ở điều kiện chuẩn? Biết 1 mol khí ở điều kiện chuẩn chiếm 24,79 L. Làm tròn kết quả đến hàng đơn vị. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "372",
      steps: [
        r`Phân tử khối của triolein là 884. Số mol: $4\,420 : 884 = 5$ mol.`,
        r`Mỗi phân tử triolein có 3 liên kết đôi $\mathrm{C{=}C}$ nên cần 3 phân tử $\mathrm{H_2}$.`,
        r`Số mol $\mathrm{H_2}$: $3 \cdot 5 = 15$ mol.`,
        r`Thể tích: $15 \cdot 24{,}79 = 371{,}85$ L, làm tròn là 372 L.`,
      ],
    },
  ],
};
