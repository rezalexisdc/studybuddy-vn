// Hóa học 10, chương 6: Các yếu tố ảnh hưởng đến tốc độ phản ứng (nồng độ, áp suất, nhiệt độ và hệ số Van't Hoff, diện tích bề mặt, chất xúc tác) và ứng dụng trong đời sống.
const r = String.raw;

const DO_THI = `<svg viewBox="0 0 320 200" font-family="sans-serif" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1.2"><path d="M45 15 V165 H305"/><path d="M45 50 H300" stroke-dasharray="3 3" stroke-width="0.8"/></g><g fill="currentColor"><path d="M45 8 L40 20 L50 20 Z"/><path d="M312 165 L300 160 L300 170 Z"/><text x="52" y="16">V khí CO₂ (mL)</text><text x="300" y="185" text-anchor="end">Thời gian (s)</text><text x="40" y="169" text-anchor="end">0</text></g><path d="M45 165 C68 85 95 54 150 50 H300" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M45 165 C120 115 200 56 275 50 H300" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 4" fill="none"/><g fill="currentColor"><text x="82" y="100">(1)</text><text x="180" y="112">(2)</text></g></svg>`;

export default {
  title: "Các yếu tố ảnh hưởng đến tốc độ phản ứng",
  goals: [
    r`Giải thích được ảnh hưởng của nồng độ, áp suất, nhiệt độ, diện tích bề mặt và chất xúc tác đến tốc độ phản ứng.`,
    r`Vận dụng được hệ số nhiệt độ Van't Hoff $\gamma$ để tính tốc độ hoặc thời gian phản ứng khi nhiệt độ thay đổi.`,
    r`Giải thích được các biện pháp làm nhanh hoặc làm chậm phản ứng trong đời sống và sản xuất.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phản ứng nhanh hay chậm?" },
    {
      type: "text",
      text: r`Muốn phản ứng, các hạt (phân tử, nguyên tử, ion) phải va chạm với nhau, và va chạm phải đủ mạnh mới hiệu quả. Yếu tố nào làm số va chạm hiệu quả tăng lên thì làm phản ứng nhanh hơn. Có năm yếu tố chính: nồng độ, áp suất, nhiệt độ, diện tích bề mặt và chất xúc tác.`,
    },
    { type: "heading", text: "Nồng độ và áp suất" },
    {
      type: "text",
      text: r`Nồng độ chất phản ứng càng lớn thì trong cùng một thể tích có càng nhiều hạt, chúng va chạm càng nhiều, tốc độ phản ứng càng tăng. Đây chính là nội dung của định luật tác dụng khối lượng. Với phản ứng có chất khí, tăng áp suất là ép các phân tử khí lại gần nhau, tức là tăng nồng độ khí, nên tốc độ phản ứng tăng.`,
    },
    {
      type: "list",
      items: [
        r`Than, củi cháy trong oxygen nguyên chất mạnh hơn nhiều so với trong không khí (chỉ khoảng $21\%$ oxygen về thể tích).`,
        r`Quạt gió vào bếp than để cung cấp thêm oxygen, lửa cháy to hơn.`,
        r`Trong công nghiệp, phản ứng tổng hợp ammonia từ $\mathrm{N_2}$ và $\mathrm{H_2}$ được thực hiện ở áp suất cao.`,
      ],
    },
    { type: "heading", text: "Nhiệt độ" },
    {
      type: "text",
      text: r`Khi tăng nhiệt độ, các hạt chuyển động nhanh hơn, va chạm nhiều hơn và mạnh hơn, nên số va chạm hiệu quả tăng mạnh. Hầu hết các phản ứng xảy ra nhanh hơn khi đun nóng.`,
    },
    {
      type: "key",
      title: "Quy tắc Van't Hoff",
      text: r`Với nhiều phản ứng, khi nhiệt độ tăng thêm $10\,^\circ\mathrm{C}$ thì tốc độ phản ứng tăng từ $2$ đến $4$ lần. Số lần tăng đó gọi là hệ số nhiệt độ Van't Hoff $\gamma$. Khi nhiệt độ đổi từ $T_1$ đến $T_2$: $\dfrac{v_2}{v_1} = \gamma^{\frac{T_2 - T_1}{10}}$.`,
    },
    {
      type: "text",
      text: r`Thời gian phản ứng tỉ lệ nghịch với tốc độ: phản ứng nhanh lên bao nhiêu lần thì thời gian cần để phản ứng xong giảm đi bấy nhiêu lần. Ví dụ đời sống: nấu bằng nồi áp suất chín nhanh hơn vì nước sôi ở nhiệt độ cao hơn $100\,^\circ\mathrm{C}$; bảo quản thực phẩm trong tủ lạnh để làm chậm quá trình ôi hỏng.`,
    },
    {
      type: "example",
      q: r`Một phản ứng có hệ số nhiệt độ Van't Hoff $\gamma = 2$. (a) Khi tăng nhiệt độ từ $20\,^\circ\mathrm{C}$ lên $50\,^\circ\mathrm{C}$, tốc độ phản ứng tăng bao nhiêu lần? (b) Một phản ứng khác có $\gamma = 3$, ở $30\,^\circ\mathrm{C}$ cần $54$ phút để hoàn thành. Ở $50\,^\circ\mathrm{C}$ cần bao nhiêu phút?`,
      steps: [
        r`(a) Nhiệt độ tăng $50 - 20 = 30\,^\circ\mathrm{C}$, tức là $3$ lần $10\,^\circ\mathrm{C}$.`,
        r`$\dfrac{v_2}{v_1} = 2^{3} = 8$. Tốc độ tăng $8$ lần.`,
        r`(b) Nhiệt độ tăng $20\,^\circ\mathrm{C}$: tốc độ tăng $3^{2} = 9$ lần.`,
        r`Thời gian giảm $9$ lần: $54 : 9 = 6$ phút.`,
      ],
    },
    { type: "heading", text: "Diện tích bề mặt" },
    {
      type: "text",
      text: r`Với phản ứng có chất rắn tham gia, chỉ các hạt ở bề mặt chất rắn mới va chạm được với chất kia. Chia nhỏ chất rắn thì tổng diện tích bề mặt tăng, phản ứng nhanh hơn. Ví dụ: đá vôi dạng bột tan trong acid nhanh hơn dạng viên; than tổ ong có nhiều lỗ để cháy tốt; nhai kĩ thức ăn giúp tiêu hóa nhanh hơn.`,
    },
    {
      type: "figure",
      svg: DO_THI,
      caption: "Thể tích CO₂ thu được theo thời gian khi cho cùng một lượng đá vôi vào dung dịch HCl dư: (1) dạng bột, (2) dạng viên.",
    },
    {
      type: "text",
      text: r`Đồ thị (1) dốc hơn ở đầu: đá vôi dạng bột phản ứng nhanh hơn. Hai đường cuối cùng nằm ngang ở cùng một độ cao vì lượng $\mathrm{CaCO_3}$ như nhau nên thể tích $\mathrm{CO_2}$ thu được cuối cùng như nhau. Diện tích bề mặt chỉ thay đổi tốc độ, không thay đổi lượng sản phẩm.`,
    },
    { type: "heading", text: "Chất xúc tác" },
    {
      type: "key",
      title: "Chất xúc tác",
      text: r`Chất xúc tác là chất làm tăng tốc độ phản ứng nhưng không bị tiêu hao trong phản ứng: sau phản ứng, khối lượng và bản chất hóa học của nó không đổi. Chất xúc tác không làm thay đổi lượng sản phẩm thu được cuối cùng.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{MnO_2}$ làm $\mathrm{H_2O_2}$ phân hủy nhanh, giải phóng khí oxygen.`,
        r`Enzyme là chất xúc tác sinh học: enzyme trong nước bọt giúp tinh bột bị thủy phân nhanh; enzyme trong men giúp lên men rượu, làm bánh mì.`,
        r`Bộ chuyển đổi xúc tác trong ống xả ô tô giúp chuyển khí độc ($\mathrm{CO}$, $\mathrm{NO}$) thành khí ít độc hơn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Người ta để thực phẩm trong tủ lạnh để giữ được lâu hơn. Yếu tố nào đã được dùng để làm chậm quá trình ôi hỏng?`,
      options: [r`Nồng độ.`, r`Chất xúc tác.`, r`Diện tích bề mặt.`, r`Nhiệt độ.`],
      answer: 3,
      explain: r`Trong tủ lạnh, nhiệt độ thấp làm các phản ứng hóa học và hoạt động của vi khuẩn gây ôi hỏng diễn ra chậm lại. Đây là ứng dụng của yếu tố nhiệt độ.`,
    },
    {
      kind: "short",
      q: r`Một phản ứng có hệ số nhiệt độ Van't Hoff $\gamma = 2{,}5$. Khi tăng nhiệt độ của phản ứng thêm $20\,^\circ\mathrm{C}$, tốc độ phản ứng tăng bao nhiêu lần? (Ghi kết quả chính xác, dạng số thập phân.)`,
      answer: "6,25",
      steps: [
        r`Nhiệt độ tăng $20\,^\circ\mathrm{C}$, tức là $\dfrac{20}{10} = 2$ lần $10\,^\circ\mathrm{C}$.`,
        r`$\dfrac{v_2}{v_1} = \gamma^{2} = 2{,}5^{2}$.`,
        r`$2{,}5^{2} = 6{,}25$. Tốc độ tăng $6{,}25$ lần.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở $70\,^\circ\mathrm{C}$, một phản ứng kết thúc sau $2$ phút. Hệ số nhiệt độ Van't Hoff của phản ứng là $\gamma = 2$. Nếu thực hiện phản ứng ở $40\,^\circ\mathrm{C}$ thì cần bao nhiêu phút để phản ứng kết thúc?`,
      answer: "16",
      steps: [
        r`Nhiệt độ giảm $70 - 40 = 30\,^\circ\mathrm{C}$, tức là $3$ lần $10\,^\circ\mathrm{C}$.`,
        r`Tốc độ giảm $2^{3} = 8$ lần.`,
        r`Tốc độ giảm $8$ lần thì thời gian tăng $8$ lần: $2 \times 8 = 16$ phút.`,
      ],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào sau đây về chất xúc tác là đúng?`,
      options: [
        r`Chất xúc tác làm tăng tốc độ phản ứng và còn nguyên khối lượng, bản chất hóa học sau phản ứng.`,
        r`Chất xúc tác bị tiêu hao dần trong phản ứng nên phải bổ sung liên tục.`,
        r`Chất xúc tác làm tăng lượng sản phẩm thu được cuối cùng.`,
        r`Chất xúc tác chỉ có tác dụng với phản ứng giữa các chất khí.`,
      ],
      answer: 0,
      explain: r`Chất xúc tác làm phản ứng nhanh hơn nhưng không bị tiêu hao: sau phản ứng, khối lượng và bản chất hóa học của nó không đổi. Nó không làm tăng lượng sản phẩm cuối cùng. Chất xúc tác dùng được cho nhiều loại phản ứng, cả trong dung dịch và trong cơ thể sống (enzyme).`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh cho cùng một khối lượng đá vôi vào dung dịch $\mathrm{HCl}$ lấy dư, ở cùng nhiệt độ, rồi đo thể tích khí $\mathrm{CO_2}$ thoát ra theo thời gian. Lần (1) dùng đá vôi dạng bột, lần (2) dùng đá vôi dạng viên. Kết quả như đồ thị.`,
      figure: DO_THI,
      statements: [
        {
          text: r`Ở giai đoạn đầu, khí $\mathrm{CO_2}$ thoát ra ở lần (1) nhanh hơn lần (2).`,
          answer: true,
          explain: r`Đường (1) dốc hơn ở đầu đồ thị: trong cùng một khoảng thời gian, thể tích $\mathrm{CO_2}$ thu được nhiều hơn. Đá vôi dạng bột có diện tích bề mặt lớn hơn nên phản ứng nhanh hơn.`,
        },
        {
          text: r`Lần (2) thu được tổng thể tích $\mathrm{CO_2}$ ít hơn lần (1).`,
          answer: false,
          explain: r`Hai đường cuối cùng nằm ngang ở cùng độ cao. Lượng $\mathrm{CaCO_3}$ như nhau và acid dư nên thể tích $\mathrm{CO_2}$ thu được cuối cùng bằng nhau; dạng viên chỉ phản ứng chậm hơn.`,
        },
        {
          text: r`Nếu ở lần (2) dùng dung dịch $\mathrm{HCl}$ có nồng độ lớn hơn (vẫn dư) thì phản ứng xảy ra nhanh hơn.`,
          answer: true,
          explain: r`Tăng nồng độ chất phản ứng làm các hạt va chạm nhiều hơn, tốc độ phản ứng tăng.`,
        },
        {
          text: r`Thêm nước vào dung dịch acid ở lần (1) sẽ làm phản ứng xảy ra nhanh hơn.`,
          answer: false,
          explain: r`Thêm nước làm loãng dung dịch, nồng độ $\mathrm{HCl}$ giảm nên tốc độ phản ứng giảm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Cho viên kẽm vào dung dịch $\mathrm{HCl}$ $1$ M ở $25\,^\circ\mathrm{C}$. Thay đổi nào sau đây làm tốc độ phản ứng giảm?`,
      options: [
        r`Thay viên kẽm bằng cùng khối lượng kẽm bột.`,
        r`Đun nóng dung dịch lên $50\,^\circ\mathrm{C}$.`,
        r`Thay dung dịch $\mathrm{HCl}$ $1$ M bằng dung dịch $\mathrm{HCl}$ $0{,}5$ M.`,
        r`Thay dung dịch $\mathrm{HCl}$ $1$ M bằng dung dịch $\mathrm{HCl}$ $2$ M.`,
      ],
      answer: 2,
      explain: r`Dùng acid $0{,}5$ M là giảm nồng độ chất phản ứng, nên tốc độ giảm. Kẽm bột (tăng diện tích bề mặt), đun nóng (tăng nhiệt độ) và acid $2$ M (tăng nồng độ) đều làm phản ứng nhanh hơn.`,
    },
  ],
};
