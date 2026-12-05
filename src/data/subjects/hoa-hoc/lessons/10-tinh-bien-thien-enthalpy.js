// Hóa học 10, chương 5: Tính biến thiên enthalpy chuẩn của phản ứng theo enthalpy tạo thành chuẩn và theo năng lượng liên kết (phản ứng giữa các chất khí).
const r = String.raw;

export default {
  title: "Tính biến thiên enthalpy của phản ứng",
  goals: [
    r`Tính được $\Delta_r H^\circ_{298}$ của một phản ứng từ enthalpy tạo thành chuẩn của các chất.`,
    r`Tính được $\Delta_r H^\circ_{298}$ của một phản ứng giữa các chất khí từ năng lượng liên kết.`,
    r`Dựa vào dấu và độ lớn của $\Delta_r H^\circ_{298}$, nhận xét được phản ứng tỏa hay thu nhiệt, nhiều hay ít.`,
  ],
  blocks: [
    { type: "heading", text: "Cách 1: dùng enthalpy tạo thành chuẩn" },
    {
      type: "text",
      text: r`Enthalpy tạo thành chuẩn $\Delta_f H^\circ_{298}$ của các chất được đo sẵn và ghi trong bảng. Từ bảng đó, ta tính được biến thiên enthalpy của rất nhiều phản ứng mà không cần làm thí nghiệm.`,
    },
    {
      type: "key",
      title: "Công thức theo enthalpy tạo thành",
      text: r`Cho phản ứng $a\mathrm{A} + b\mathrm{B} \to m\mathrm{M} + n\mathrm{N}$, ta có $\Delta_r H^\circ_{298} = [m \cdot \Delta_f H^\circ_{298}(\mathrm{M}) + n \cdot \Delta_f H^\circ_{298}(\mathrm{N})] - [a \cdot \Delta_f H^\circ_{298}(\mathrm{A}) + b \cdot \Delta_f H^\circ_{298}(\mathrm{B})]$. Nói gọn: tổng của sản phẩm trừ tổng của chất đầu, mỗi chất nhân với hệ số của nó.`,
    },
    {
      type: "list",
      items: [
        r`Nhớ nhân $\Delta_f H^\circ_{298}$ với hệ số của chất trong phương trình.`,
        r`Đơn chất bền như $\mathrm{O_2(g)}$, $\mathrm{H_2(g)}$, $\mathrm{N_2(g)}$ có $\Delta_f H^\circ_{298} = 0$, có thể bỏ qua.`,
        r`Để ý trạng thái: $\mathrm{H_2O(l)}$ có $\Delta_f H^\circ_{298} = -285{,}8$ kJ/mol, còn $\mathrm{H_2O(g)}$ là $-241{,}8$ kJ/mol.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Chất", r`$\Delta_f H^\circ_{298}$ (kJ/mol)`],
        rows: [
          [r`$\mathrm{CO_2(g)}$`, r`$-393{,}5$`],
          [r`$\mathrm{H_2O(l)}$`, r`$-285{,}8$`],
          [r`$\mathrm{H_2O(g)}$`, r`$-241{,}8$`],
          [r`$\mathrm{O_2(g)}$, $\mathrm{H_2(g)}$, $\mathrm{N_2(g)}$`, r`$0$`],
        ],
      },
    },
    {
      type: "example",
      q: r`Tính $\Delta_r H^\circ_{298}$ của phản ứng đốt cháy propane: $\mathrm{C_3H_8(g) + 5O_2(g) \to 3CO_2(g) + 4H_2O(l)}$. Cho $\Delta_f H^\circ_{298}$ (kJ/mol): $\mathrm{C_3H_8(g)}$: $-103{,}8$; $\mathrm{CO_2(g)}$: $-393{,}5$; $\mathrm{H_2O(l)}$: $-285{,}8$.`,
      steps: [
        r`Tổng của sản phẩm: $3 \times (-393{,}5) + 4 \times (-285{,}8) = -1180{,}5 - 1143{,}2 = -2323{,}7$ kJ.`,
        r`Tổng của chất đầu: $1 \times (-103{,}8) + 5 \times 0 = -103{,}8$ kJ ($\mathrm{O_2}$ là đơn chất bền).`,
        r`$\Delta_r H^\circ_{298} = -2323{,}7 - (-103{,}8) = -2219{,}9$ kJ.`,
        r`Giá trị âm và rất lớn: đốt propane tỏa nhiều nhiệt. Vì vậy propane là thành phần chính của khí gas đun nấu.`,
      ],
    },
    { type: "heading", text: "Cách 2: dùng năng lượng liên kết" },
    {
      type: "text",
      text: r`Năng lượng liên kết $E_b$ là năng lượng cần để phá vỡ $1$ mol liên kết đó ở thể khí, thành các nguyên tử ở thể khí. Trong một phản ứng, các liên kết trong chất đầu bị phá vỡ (thu năng lượng) và các liên kết mới trong sản phẩm hình thành (tỏa năng lượng). Hiệu hai phần này chính là biến thiên enthalpy.`,
    },
    {
      type: "key",
      title: "Công thức theo năng lượng liên kết",
      text: r`Với phản ứng mà mọi chất đều ở thể khí: $\Delta_r H^\circ_{298}$ = tổng năng lượng liên kết của chất đầu $-$ tổng năng lượng liên kết của sản phẩm. Chú ý thứ tự ngược với cách 1: chất đầu trừ sản phẩm.`,
    },
    {
      type: "text",
      text: r`Để tính $\Sigma E_b$, đếm đủ số liên kết của từng loại trong mỗi phân tử rồi nhân với hệ số. Ví dụ $\mathrm{CH_4}$ có $4$ liên kết $\mathrm{C{-}H}$; $\mathrm{N_2}$ có $1$ liên kết ba $\mathrm{N{\equiv}N}$. Năng lượng liên kết trong bảng là giá trị trung bình, nên cách này chỉ cho kết quả gần đúng.`,
    },
    {
      type: "table",
      table: {
        head: ["Liên kết", r`$E_b$ (kJ/mol)`],
        rows: [
          [r`$\mathrm{H{-}H}$`, r`$436$`],
          [r`$\mathrm{Cl{-}Cl}$`, r`$243$`],
          [r`$\mathrm{H{-}Cl}$`, r`$431$`],
          [r`$\mathrm{N{\equiv}N}$`, r`$945$`],
          [r`$\mathrm{N{-}H}$`, r`$391$`],
        ],
      },
    },
    {
      type: "example",
      q: r`Dùng bảng năng lượng liên kết ở trên, tính $\Delta_r H^\circ_{298}$ của phản ứng $\mathrm{H_2(g) + Cl_2(g) \to 2HCl(g)}$.`,
      steps: [
        r`Chất đầu: $1$ liên kết $\mathrm{H{-}H}$ và $1$ liên kết $\mathrm{Cl{-}Cl}$. $\Sigma E_b = 436 + 243 = 679$ kJ.`,
        r`Sản phẩm: $2$ phân tử $\mathrm{HCl}$, mỗi phân tử $1$ liên kết $\mathrm{H{-}Cl}$. $\Sigma E_b = 2 \times 431 = 862$ kJ.`,
        r`$\Delta_r H^\circ_{298} = 679 - 862 = -183$ kJ.`,
        r`Phản ứng tỏa nhiệt: liên kết mới tạo ra bền hơn liên kết bị phá vỡ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho phản ứng $\mathrm{2A(g) + B(g) \to 2C(g)}$. Biểu thức nào sau đây tính đúng biến thiên enthalpy chuẩn của phản ứng từ enthalpy tạo thành chuẩn?`,
      options: [
        r`$\Delta_r H^\circ_{298} = 2\Delta_f H^\circ_{298}(\mathrm{A}) + \Delta_f H^\circ_{298}(\mathrm{B}) - 2\Delta_f H^\circ_{298}(\mathrm{C})$`,
        r`$\Delta_r H^\circ_{298} = 2\Delta_f H^\circ_{298}(\mathrm{C}) - 2\Delta_f H^\circ_{298}(\mathrm{A}) - \Delta_f H^\circ_{298}(\mathrm{B})$`,
        r`$\Delta_r H^\circ_{298} = \Delta_f H^\circ_{298}(\mathrm{C}) - \Delta_f H^\circ_{298}(\mathrm{A}) - \Delta_f H^\circ_{298}(\mathrm{B})$`,
        r`$\Delta_r H^\circ_{298} = 2\Delta_f H^\circ_{298}(\mathrm{C}) + 2\Delta_f H^\circ_{298}(\mathrm{A}) + \Delta_f H^\circ_{298}(\mathrm{B})$`,
      ],
      answer: 1,
      explain: r`Theo enthalpy tạo thành: lấy tổng của sản phẩm trừ tổng của chất đầu, mỗi chất nhân với hệ số của nó. Sản phẩm là $2$ mol C, chất đầu là $2$ mol A và $1$ mol B.`,
    },
    {
      kind: "short",
      q: r`Tính $\Delta_r H^\circ_{298}$ (kJ) của phản ứng $\mathrm{2NO(g) + O_2(g) \to 2NO_2(g)}$. Cho $\Delta_f H^\circ_{298}$ (kJ/mol): $\mathrm{NO(g)}$: $+91{,}3$; $\mathrm{NO_2(g)}$: $+33{,}2$. (Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "-116",
      steps: [
        r`Tổng của sản phẩm: $2 \times 33{,}2 = 66{,}4$ kJ.`,
        r`Tổng của chất đầu: $2 \times 91{,}3 + 0 = 182{,}6$ kJ ($\mathrm{O_2}$ là đơn chất bền).`,
        r`$\Delta_r H^\circ_{298} = 66{,}4 - 182{,}6 = -116{,}2$ kJ.`,
        r`Làm tròn đến hàng đơn vị: $-116$.`,
      ],
    },
    {
      kind: "short",
      q: r`Tính $\Delta_r H^\circ_{298}$ (kJ) của phản ứng tổng hợp ammonia $\mathrm{N_2(g) + 3H_2(g) \to 2NH_3(g)}$ theo năng lượng liên kết. Cho $E_b$ (kJ/mol): $\mathrm{N{\equiv}N}$: $945$; $\mathrm{H{-}H}$: $436$; $\mathrm{N{-}H}$: $391$.`,
      answer: "-93",
      steps: [
        r`Chất đầu: $1$ liên kết $\mathrm{N{\equiv}N}$ và $3$ liên kết $\mathrm{H{-}H}$. $\Sigma E_b = 945 + 3 \times 436 = 2253$ kJ.`,
        r`Mỗi phân tử $\mathrm{NH_3}$ có $3$ liên kết $\mathrm{N{-}H}$, nên $2\mathrm{NH_3}$ có $6$ liên kết.`,
        r`Sản phẩm: $\Sigma E_b = 6 \times 391 = 2346$ kJ.`,
        r`$\Delta_r H^\circ_{298} = 2253 - 2346 = -93$ kJ.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho phản ứng $\mathrm{C_2H_5OH(l) + 3O_2(g) \to 2CO_2(g) + 3H_2O(l)}$ có $\Delta_r H^\circ_{298} = -1367$ kJ. Biết $\Delta_f H^\circ_{298}$ (kJ/mol) của $\mathrm{CO_2(g)}$ là $-393{,}5$ và của $\mathrm{H_2O(l)}$ là $-285{,}8$. Enthalpy tạo thành chuẩn của ethanol lỏng là`,
      options: [r`$+277{,}4$ kJ/mol.`, r`$-687{,}7$ kJ/mol.`, r`$-3011{,}4$ kJ/mol.`, r`$-277{,}4$ kJ/mol.`],
      answer: 3,
      steps: [
        r`Tổng của sản phẩm: $2 \times (-393{,}5) + 3 \times (-285{,}8) = -787 - 857{,}4 = -1644{,}4$ kJ.`,
        r`Gọi $x$ là $\Delta_f H^\circ_{298}$ của ethanol. Tổng của chất đầu: $x + 3 \times 0 = x$.`,
        r`$\Delta_r H^\circ_{298} = -1644{,}4 - x = -1367$.`,
        r`$x = -1644{,}4 + 1367 = -277{,}4$ kJ/mol.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét phản ứng ở thể khí $\mathrm{CH_4(g) + Cl_2(g) \to CH_3Cl(g) + HCl(g)}$. Cho $E_b$ (kJ/mol): $\mathrm{C{-}H}$: $414$; $\mathrm{Cl{-}Cl}$: $243$; $\mathrm{C{-}Cl}$: $339$; $\mathrm{H{-}Cl}$: $431$.`,
      statements: [
        {
          text: r`Khi tính theo năng lượng liên kết, $\Delta_r H^\circ_{298}$ bằng tổng năng lượng liên kết của sản phẩm trừ tổng năng lượng liên kết của chất đầu.`,
          answer: false,
          explain: r`Ngược lại: $\Delta_r H^\circ_{298}$ bằng tổng $E_b$ của chất đầu trừ tổng $E_b$ của sản phẩm, vì phá liên kết cần năng lượng, còn tạo liên kết thì giải phóng năng lượng.`,
        },
        {
          text: r`Trong phản ứng, chỉ có $1$ liên kết $\mathrm{C{-}H}$ và $1$ liên kết $\mathrm{Cl{-}Cl}$ bị phá vỡ; $3$ liên kết $\mathrm{C{-}H}$ còn lại giữ nguyên.`,
          answer: true,
          explain: r`$\mathrm{CH_4}$ có $4$ liên kết $\mathrm{C{-}H}$, $\mathrm{CH_3Cl}$ còn $3$ liên kết $\mathrm{C{-}H}$. Vậy chỉ $1$ liên kết $\mathrm{C{-}H}$ bị phá. Ba liên kết giữ nguyên có mặt ở cả hai vế nên triệt tiêu khi tính.`,
        },
        {
          text: r`Biến thiên enthalpy của phản ứng là $-113$ kJ.`,
          answer: true,
          steps: [
            r`Chất đầu: $4 \times 414 + 243 = 1899$ kJ.`,
            r`Sản phẩm: $3 \times 414 + 339 + 431 = 2012$ kJ.`,
            r`$\Delta_r H^\circ_{298} = 1899 - 2012 = -113$ kJ. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Phản ứng trên thu nhiệt.`,
          answer: false,
          explain: r`$\Delta_r H^\circ_{298} = -113$ kJ $< 0$ nên phản ứng tỏa nhiệt.`,
        },
      ],
    },
  ],
};
