// Hóa học 11, chương 4: Alkane (công thức chung, danh pháp, tính chất vật lí, phản ứng thế, cracking, đốt cháy, ứng dụng).
const r = String.raw;

export default {
  title: "Alkane",
  goals: [
    r`Viết được công thức chung của alkane và gọi tên alkane mạch không nhánh, mạch nhánh đơn giản.`,
    r`Nêu được tính chất vật lí của alkane và giải thích vì sao alkane khá trơ ở nhiệt độ thường.`,
    r`Viết được phương trình phản ứng thế halogen, cracking và đốt cháy alkane; xác định được sản phẩm chính.`,
    r`Lập được công thức alkane từ kết quả đốt cháy.`,
  ],
  blocks: [
    { type: "heading", text: "Khái niệm và danh pháp" },
    {
      type: "key",
      title: "Alkane",
      text: r`Alkane là hydrocarbon no, mạch hở: trong phân tử chỉ có liên kết đơn C–C và C–H. Công thức chung: $\mathrm{C}_n\mathrm{H}_{2n+2}$ ($n \ge 1$).`,
    },
    {
      type: "table",
      table: {
        head: ["n", "Công thức", "Tên", "Gốc alkyl"],
        rows: [
          ["1", r`$\mathrm{CH_4}$`, "methane", r`methyl $\mathrm{CH_3-}$`],
          ["2", r`$\mathrm{C_2H_6}$`, "ethane", r`ethyl $\mathrm{C_2H_5-}$`],
          ["3", r`$\mathrm{C_3H_8}$`, "propane", r`propyl $\mathrm{CH_3CH_2CH_2-}$`],
          ["4", r`$\mathrm{C_4H_{10}}$`, "butane", "butyl"],
          ["5", r`$\mathrm{C_5H_{12}}$`, "pentane", "pentyl"],
          ["6", r`$\mathrm{C_6H_{14}}$`, "hexane", "hexyl"],
        ],
      },
    },
    {
      type: "text",
      text: r`Tiếp theo là heptane (7C), octane (8C), nonane (9C), decane (10C). Gốc $\mathrm{(CH_3)_2CH-}$ gọi là isopropyl.`,
    },
    {
      type: "key",
      title: "Gọi tên alkane mạch nhánh",
      text: r`1) Chọn mạch carbon dài nhất làm mạch chính. 2) Đánh số từ đầu gần nhánh hơn. 3) Tên = số chỉ vị trí nhánh + tên nhánh + tên alkane mạch chính. Nhiều nhánh giống nhau thì thêm di-, tri-; nhánh khác nhau thì xếp theo thứ tự chữ cái.`,
    },
    {
      type: "text",
      text: r`Ví dụ: $\mathrm{CH_3CH(CH_3)CH_2CH_3}$ có mạch chính 4 carbon, nhánh methyl ở carbon số 2, tên là 2-methylbutane (tên thông thường: isopentane). $\mathrm{(CH_3)_3CCH_2CH_3}$ là 2,2-dimethylbutane.`,
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "list",
      items: [
        r`Ở điều kiện thường, alkane từ $\mathrm{C_1}$ đến $\mathrm{C_4}$ là chất khí; các alkane lớn hơn là chất lỏng hoặc chất rắn.`,
        r`Nhiệt độ sôi tăng theo phân tử khối. Với cùng số carbon, alkane có nhánh sôi thấp hơn alkane mạch thẳng.`,
        r`Alkane không tan trong nước, nhẹ hơn nước, tan tốt trong dung môi hữu cơ.`,
      ],
    },
    { type: "heading", text: "Tính chất hóa học" },
    {
      type: "text",
      text: r`Liên kết C–C và C–H bền, gần như không phân cực. Vì vậy ở nhiệt độ thường, alkane không phản ứng với acid, base và chất oxi hóa như dung dịch $\mathrm{KMnO_4}$. Khi chiếu sáng hoặc đun nóng, alkane mới tham gia phản ứng.`,
    },
    {
      type: "list",
      items: [
        r`Phản ứng thế halogen (chiếu sáng): $\mathrm{CH_4 + Cl_2 \xrightarrow{as} CH_3Cl + HCl}$. Nguyên tử H ở carbon bậc cao hơn (gắn với nhiều carbon hơn) dễ bị thế hơn. Ví dụ propane cho sản phẩm chính là 2-chloropropane $\mathrm{CH_3CHClCH_3}$.`,
        r`Cracking (nhiệt độ cao, xúc tác): bẻ gãy mạch carbon thành alkane và alkene nhỏ hơn, ví dụ $\mathrm{C_4H_{10} \xrightarrow{t^\circ,\ xt} CH_4 + C_3H_6}$.`,
        r`Reforming: biến alkane mạch thẳng thành alkane mạch nhánh, cycloalkane, arene, giúp xăng có chỉ số octane cao hơn.`,
        r`Đốt cháy: tỏa nhiều nhiệt, $\mathrm{C}_n\mathrm{H}_{2n+2} + \dfrac{3n+1}{2}\mathrm{O_2} \xrightarrow{t^\circ} n\mathrm{CO_2} + (n+1)\mathrm{H_2O}$.`,
      ],
    },
    {
      type: "key",
      title: "Đốt cháy alkane",
      text: r`Khi đốt alkane: $n_\mathrm{H_2O} > n_\mathrm{CO_2}$ và $n_\text{alkane} = n_\mathrm{H_2O} - n_\mathrm{CO_2}$.`,
    },
    {
      type: "example",
      q: r`Đốt cháy hoàn toàn một alkane X, thu được 0,4 mol $\mathrm{CO_2}$ và 0,5 mol $\mathrm{H_2O}$. Tìm công thức phân tử của X.`,
      steps: [
        r`Với alkane: $n_\mathrm{X} = n_\mathrm{H_2O} - n_\mathrm{CO_2} = 0{,}5 - 0{,}4 = 0{,}1$ mol.`,
        r`Số nguyên tử carbon: $n = \dfrac{n_\mathrm{CO_2}}{n_\mathrm{X}} = \dfrac{0{,}4}{0{,}1} = 4$.`,
        r`X là $\mathrm{C_4H_{10}}$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho 2-methylbutane $\mathrm{CH_3CH(CH_3)CH_2CH_3}$ tác dụng với $\mathrm{Cl_2}$ (tỉ lệ mol 1 : 1, chiếu sáng). Có thể thu được bao nhiêu dẫn xuất monochloro là đồng phân cấu tạo của nhau?`,
      steps: [
        r`Đánh số mạch chính: $\mathrm{C^1H_3{-}C^2H(CH_3){-}C^3H_2{-}C^4H_3}$. Nhóm $\mathrm{CH_3}$ nhánh giống hệt $\mathrm{C^1}$ vì cùng gắn vào $\mathrm{C^2}$.`,
        r`Các vị trí H khác nhau: $\mathrm{C^1}$ (cùng nhánh methyl), $\mathrm{C^2}$, $\mathrm{C^3}$, $\mathrm{C^4}$.`,
        r`Thế Cl vào mỗi vị trí cho một chất khác nhau, nên có 4 dẫn xuất monochloro.`,
      ],
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`Nhiên liệu: khí thiên nhiên (chủ yếu methane), khí hóa lỏng LPG (propane, butane), xăng, dầu diesel.`,
        r`Dung môi, dầu bôi trơn, nến và sáp (alkane rắn).`,
        r`Nguyên liệu để cracking tạo alkene cho công nghiệp hóa chất. Đốt nhiên liệu tạo $\mathrm{CO_2}$, khí gây hiệu ứng nhà kính, nên cần dùng tiết kiệm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tên theo danh pháp thay thế của $\mathrm{CH_3CH(CH_3)CH_2CH_2CH_3}$ là`,
      options: ["4-methylpentane", "2-methylpentane", "2-ethylbutane", "1,1-dimethylbutane"],
      answer: 1,
      explain: r`Mạch dài nhất có 5 carbon (pentane). Đánh số từ đầu gần nhánh, nhánh methyl ở carbon số 2. Tên đúng: 2-methylpentane. Đánh số từ đầu kia (4-methyl) là sai quy tắc.`,
    },
    {
      kind: "choice",
      q: r`Cho propane tác dụng với $\mathrm{Cl_2}$ (tỉ lệ mol 1 : 1, chiếu sáng). Sản phẩm hữu cơ chính là`,
      options: ["1-chloropropane", "1,2-dichloropropane", "2-chloropropane", "chloromethane"],
      answer: 2,
      explain: r`Tỉ lệ 1 : 1 nên chỉ một nguyên tử H bị thế. H ở carbon bậc II (carbon giữa) dễ bị thế hơn H ở carbon bậc I, nên sản phẩm chính là 2-chloropropane $\mathrm{CH_3CHClCH_3}$.`,
    },
    {
      kind: "choice",
      q: r`Ở điều kiện thường, alkane nào sau đây là chất khí?`,
      options: ["butane", "pentane", "hexane", "octane"],
      answer: 0,
      explain: r`Các alkane từ $\mathrm{C_1}$ đến $\mathrm{C_4}$ là chất khí. Butane có 4 carbon nên là chất khí; pentane, hexane, octane là chất lỏng.`,
    },
    {
      kind: "tf",
      q: r`Khí hóa lỏng (LPG) dùng để đun nấu có thành phần chính là propane và butane.`,
      statements: [
        {
          text: r`Propane và butane là hai chất đồng đẳng của nhau.`,
          answer: true,
          explain: r`Cả hai đều là alkane, hơn kém nhau một nhóm $\mathrm{CH_2}$.`,
        },
        {
          text: r`Propane và butane làm mất màu dung dịch $\mathrm{KMnO_4}$ ở nhiệt độ thường.`,
          answer: false,
          explain: r`Alkane không phản ứng với dung dịch $\mathrm{KMnO_4}$ ở nhiệt độ thường vì các liên kết trong phân tử rất bền.`,
        },
        {
          text: r`Đốt cháy hoàn toàn 1 mol propane cần đúng 5 mol $\mathrm{O_2}$.`,
          answer: true,
          steps: [
            r`Phương trình: $\mathrm{C_3H_8 + 5O_2 \xrightarrow{t^\circ} 3CO_2 + 4H_2O}$.`,
            r`Kiểm tra O: vế phải có $3 \cdot 2 + 4 = 10$ nguyên tử O, tức 5 phân tử $\mathrm{O_2}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Khi đốt cháy hoàn toàn một alkane, số mol $\mathrm{H_2O}$ thu được nhỏ hơn số mol $\mathrm{CO_2}$.`,
          answer: false,
          explain: r`Alkane $\mathrm{C}_n\mathrm{H}_{2n+2}$ cháy cho n mol $\mathrm{CO_2}$ và (n + 1) mol $\mathrm{H_2O}$, nên số mol nước luôn lớn hơn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho 2-methylpentane $\mathrm{CH_3CH(CH_3)CH_2CH_2CH_3}$ tác dụng với $\mathrm{Cl_2}$ (tỉ lệ mol 1 : 1, chiếu sáng). Có thể thu được tối đa bao nhiêu dẫn xuất monochloro là đồng phân cấu tạo của nhau?`,
      answer: "5",
      steps: [
        r`Đánh số mạch chính: $\mathrm{C^1H_3{-}C^2H(CH_3){-}C^3H_2{-}C^4H_2{-}C^5H_3}$.`,
        r`Nhóm $\mathrm{CH_3}$ nhánh và $\mathrm{C^1}$ cùng gắn vào $\mathrm{C^2}$ nên tương đương nhau.`,
        r`Các vị trí khác nhau: $\mathrm{C^1}$, $\mathrm{C^2}$, $\mathrm{C^3}$, $\mathrm{C^4}$, $\mathrm{C^5}$. Phân tử không đối xứng nên $\mathrm{C^5}$ khác $\mathrm{C^1}$.`,
        r`Vậy có 5 dẫn xuất monochloro.`,
      ],
    },
    {
      kind: "short",
      q: r`Đốt cháy hoàn toàn 5,8 g butane. Tính thể tích khí $\mathrm{CO_2}$ thu được (lít, ở điều kiện chuẩn 25 °C, 1 bar; thể tích mol khí là 24,79 L/mol). Làm tròn kết quả đến hàng phần trăm. Cho nguyên tử khối: H = 1; C = 12.`,
      answer: "9,92",
      steps: [
        r`Phân tử khối butane $\mathrm{C_4H_{10}}$: $4 \cdot 12 + 10 = 58$. Số mol: $5{,}8 : 58 = 0{,}1$ mol.`,
        r`$\mathrm{C_4H_{10}} \to 4\mathrm{CO_2}$, nên $n_\mathrm{CO_2} = 0{,}4$ mol.`,
        r`$V = 0{,}4 \cdot 24{,}79 = 9{,}916$ L, làm tròn: 9,92.`,
      ],
    },
  ],
};
