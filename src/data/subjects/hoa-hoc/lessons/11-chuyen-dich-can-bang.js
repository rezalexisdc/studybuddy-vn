// Hóa học 11, chương 1: Sự chuyển dịch cân bằng, nguyên lí Le Chatelier (nồng độ, áp suất, nhiệt độ, xúc tác).
const r = String.raw;

export default {
  title: "Sự chuyển dịch cân bằng và nguyên lí Le Chatelier",
  goals: [
    r`Phát biểu được nguyên lí Le Chatelier.`,
    r`Dự đoán được chiều chuyển dịch cân bằng khi thay đổi nồng độ, áp suất, nhiệt độ.`,
    r`Biết chất xúc tác không làm chuyển dịch cân bằng và giải thích được điều kiện tổng hợp ammonia.`,
  ],
  blocks: [
    { type: "heading", text: "Sự chuyển dịch cân bằng" },
    {
      type: "text",
      text: r`Một hệ đang ở trạng thái cân bằng sẽ giữ nguyên nếu điều kiện không đổi. Khi ta thay đổi nồng độ, áp suất hay nhiệt độ, cân bằng bị phá vỡ. Hệ phản ứng thêm theo một chiều cho đến khi đạt cân bằng mới. Đó là sự chuyển dịch cân bằng.`,
    },
    {
      type: "key",
      title: "Nguyên lí Le Chatelier",
      text: r`Một phản ứng thuận nghịch đang ở trạng thái cân bằng, khi chịu một tác động từ bên ngoài (thay đổi nồng độ, áp suất, nhiệt độ) thì cân bằng sẽ chuyển dịch theo chiều làm giảm tác động bên ngoài đó.`,
    },
    { type: "heading", text: "Ảnh hưởng của từng yếu tố" },
    {
      type: "table",
      table: {
        head: ["Tác động", "Cân bằng chuyển dịch theo chiều"],
        rows: [
          ["Tăng nồng độ một chất", "Làm giảm nồng độ chất đó (tiêu thụ bớt nó)"],
          ["Giảm nồng độ một chất", "Làm tăng nồng độ chất đó (tạo thêm nó)"],
          ["Tăng áp suất", "Làm giảm số mol khí"],
          ["Giảm áp suất", "Làm tăng số mol khí"],
          [r`Tăng nhiệt độ`, r`Thu nhiệt ($\Delta_r H > 0$)`],
          [r`Giảm nhiệt độ`, r`Tỏa nhiệt ($\Delta_r H < 0$)`],
          ["Thêm chất xúc tác", "Không chuyển dịch"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Áp suất chỉ ảnh hưởng đến cân bằng có chất khí. Nếu tổng số mol khí hai vế bằng nhau, như $\mathrm{H_2(g) + I_2(g) \rightleftharpoons 2HI(g)}$, thì thay đổi áp suất không làm chuyển dịch cân bằng.`,
        r`Thêm hay bớt chất rắn không làm chuyển dịch cân bằng, vì chất rắn không có mặt trong biểu thức $K_C$.`,
        r`Chất xúc tác làm tăng tốc độ cả phản ứng thuận và phản ứng nghịch như nhau. Hệ đạt cân bằng nhanh hơn, nhưng vị trí cân bằng không đổi.`,
        r`Thay đổi nồng độ hay áp suất không làm đổi $K_C$. Chỉ nhiệt độ làm $K_C$ thay đổi.`,
      ],
    },
    { type: "heading", text: "Thí nghiệm với NO₂ và N₂O₄" },
    {
      type: "text",
      text: r`Xét cân bằng $\mathrm{2NO_2(g) \rightleftharpoons N_2O_4(g)}$, $\Delta_r H < 0$. Khí $\mathrm{NO_2}$ màu nâu đỏ, khí $\mathrm{N_2O_4}$ không màu. Màu của hỗn hợp cho biết cân bằng dịch về phía nào.`,
    },
    {
      type: "list",
      items: [
        r`Ngâm bình vào nước đá: nhiệt độ giảm, cân bằng chuyển dịch theo chiều tỏa nhiệt (chiều thuận), $\mathrm{NO_2}$ giảm, màu nâu nhạt đi.`,
        r`Ngâm bình vào nước nóng: cân bằng chuyển dịch theo chiều thu nhiệt (chiều nghịch), $\mathrm{NO_2}$ tăng, màu nâu đậm lên.`,
      ],
    },
    {
      type: "example",
      q: r`Ammonia được tổng hợp theo phản ứng $\mathrm{N_2(g) + 3H_2(g) \rightleftharpoons 2NH_3(g)}$, $\Delta_r H < 0$. Để thu được nhiều $\mathrm{NH_3}$, nên tăng hay giảm áp suất, tăng hay giảm nhiệt độ? Vì sao nhà máy vẫn chạy ở khoảng 400 – 500 °C và dùng xúc tác sắt?`,
      steps: [
        r`Vế trái có $1 + 3 = 4$ mol khí, vế phải có 2 mol khí.`,
        r`Tăng áp suất thì cân bằng dịch về phía ít mol khí hơn, tức chiều thuận: thu được nhiều $\mathrm{NH_3}$ hơn.`,
        r`Phản ứng thuận tỏa nhiệt, nên giảm nhiệt độ thì cân bằng dịch theo chiều thuận.`,
        r`Nhưng ở nhiệt độ thấp, phản ứng xảy ra quá chậm. Vì vậy chọn nhiệt độ vừa phải và dùng xúc tác sắt để phản ứng nhanh đạt cân bằng.`,
        r`Kết luận: dùng áp suất cao (khoảng 200 bar), nhiệt độ vừa phải, xúc tác sắt, và hóa lỏng tách $\mathrm{NH_3}$ ra khỏi hỗn hợp để cân bằng tiếp tục dịch sang phải.`,
      ],
    },
    {
      type: "text",
      text: r`Tách bớt sản phẩm ra khỏi hệ cũng là một cách làm cân bằng dịch theo chiều thuận. Đây là cách giảm nồng độ sản phẩm theo nguyên lí Le Chatelier.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thêm chất xúc tác vào một hệ phản ứng thuận nghịch đang ở trạng thái cân bằng thì`,
      options: [
        r`cân bằng chuyển dịch theo chiều thuận.`,
        r`cân bằng chuyển dịch theo chiều nghịch.`,
        r`hằng số cân bằng $K_C$ tăng lên.`,
        r`cân bằng không chuyển dịch.`,
      ],
      answer: 3,
      explain: r`Chất xúc tác làm tăng tốc độ phản ứng thuận và phản ứng nghịch như nhau. Nó chỉ giúp hệ đạt cân bằng nhanh hơn, không làm cân bằng chuyển dịch và không làm đổi $K_C$.`,
    },
    {
      kind: "choice",
      q: r`Cân bằng nào sau đây không bị chuyển dịch khi thay đổi áp suất của hệ?`,
      options: [
        r`$\mathrm{N_2(g) + 3H_2(g) \rightleftharpoons 2NH_3(g)}$.`,
        r`$\mathrm{H_2(g) + I_2(g) \rightleftharpoons 2HI(g)}$.`,
        r`$\mathrm{2SO_2(g) + O_2(g) \rightleftharpoons 2SO_3(g)}$.`,
        r`$\mathrm{N_2O_4(g) \rightleftharpoons 2NO_2(g)}$.`,
      ],
      answer: 1,
      explain: r`Phản ứng $\mathrm{H_2 + I_2 \rightleftharpoons 2HI}$ có 2 mol khí ở mỗi vế. Tổng số mol khí không đổi nên áp suất không ảnh hưởng đến cân bằng. Ba phản ứng còn lại đều có số mol khí hai vế khác nhau.`,
    },
    {
      kind: "tf",
      q: r`Một bình kín chứa hỗn hợp khí ở trạng thái cân bằng: $\mathrm{2NO_2(g) \rightleftharpoons N_2O_4(g)}$, $\Delta_r H < 0$. Khí $\mathrm{NO_2}$ màu nâu đỏ, khí $\mathrm{N_2O_4}$ không màu.`,
      statements: [
        {
          text: r`Ngâm bình vào cốc nước đá thì màu nâu của hỗn hợp nhạt dần.`,
          answer: true,
          explain: r`Giảm nhiệt độ thì cân bằng chuyển dịch theo chiều tỏa nhiệt, tức chiều thuận. Lượng $\mathrm{NO_2}$ màu nâu giảm nên màu nhạt đi.`,
        },
        {
          text: r`Nén bình để tăng áp suất thì cân bằng chuyển dịch theo chiều thuận.`,
          answer: true,
          explain: r`Vế trái có 2 mol khí, vế phải có 1 mol khí. Tăng áp suất thì cân bằng chuyển dịch về phía ít mol khí hơn, tức chiều thuận.`,
        },
        {
          text: r`Phản ứng thuận là phản ứng thu nhiệt.`,
          answer: false,
          explain: r`Phản ứng thuận có $\Delta_r H < 0$ nên là phản ứng tỏa nhiệt. Phản ứng nghịch mới thu nhiệt.`,
        },
        {
          text: r`Thêm một ít chất xúc tác thì màu nâu của hỗn hợp đậm lên.`,
          answer: false,
          explain: r`Chất xúc tác không làm chuyển dịch cân bằng, nên lượng $\mathrm{NO_2}$ không đổi và màu của hỗn hợp giữ nguyên.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Trong lò nung vôi xảy ra cân bằng $\mathrm{CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)}$, $\Delta_r H > 0$.`,
      statements: [
        {
          text: r`Tăng nhiệt độ của lò thì cân bằng chuyển dịch theo chiều thuận.`,
          answer: true,
          explain: r`Phản ứng thuận thu nhiệt. Tăng nhiệt độ thì cân bằng chuyển dịch theo chiều thu nhiệt, tức chiều thuận.`,
        },
        {
          text: r`Cho thêm đá vôi ($\mathrm{CaCO_3}$) vào lò thì cân bằng chuyển dịch theo chiều thuận.`,
          answer: false,
          explain: r`$\mathrm{CaCO_3}$ là chất rắn, không có mặt trong biểu thức $K_C = [\mathrm{CO_2}]$. Thêm chất rắn không làm chuyển dịch cân bằng.`,
        },
        {
          text: r`Tăng áp suất trong lò thì cân bằng chuyển dịch theo chiều nghịch.`,
          answer: true,
          explain: r`Vế trái không có chất khí, vế phải có 1 mol khí $\mathrm{CO_2}$. Tăng áp suất thì cân bằng dịch về phía ít mol khí hơn, tức chiều nghịch.`,
        },
        {
          text: r`Thổi không khí để đưa khí $\mathrm{CO_2}$ ra khỏi lò giúp thu được nhiều vôi sống hơn.`,
          answer: true,
          explain: r`Lấy bớt $\mathrm{CO_2}$ thì nồng độ $\mathrm{CO_2}$ giảm, cân bằng chuyển dịch theo chiều tạo thêm $\mathrm{CO_2}$, tức chiều thuận, tạo thêm $\mathrm{CaO}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở nhiệt độ T, cân bằng $\mathrm{H_2(g) + I_2(g) \rightleftharpoons 2HI(g)}$ có $K_C = 64$. Lúc cân bằng, $[\mathrm{H_2}] = [\mathrm{I_2}] = 0{,}05$ M. Nồng độ $\mathrm{HI}$ lúc cân bằng là bao nhiêu M?`,
      answer: "0,4",
      steps: [
        r`$K_C = \dfrac{[\mathrm{HI}]^2}{[\mathrm{H_2}] \cdot [\mathrm{I_2}]}$, suy ra $[\mathrm{HI}]^2 = K_C \cdot [\mathrm{H_2}] \cdot [\mathrm{I_2}]$.`,
        r`$[\mathrm{HI}]^2 = 64 \cdot 0{,}05 \cdot 0{,}05 = 0{,}16$.`,
        r`$[\mathrm{HI}] = \sqrt{0{,}16} = 0{,}4$ M.`,
      ],
    },
  ],
};
