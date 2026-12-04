// Hóa học 12, chương 3 (Hợp chất chứa nitrogen): bài Amine.
const r = String.raw;

export default {
  title: "Amine",
  goals: [
    r`Nêu được khái niệm amine, xác định được bậc amine, viết được đồng phân và gọi tên các amine đơn giản.`,
    r`Giải thích được tính base của amine và viết được phương trình với acid, với dung dịch $\mathrm{FeCl_3}$, với $\mathrm{Cu(OH)_2}$, với nitrous acid.`,
    r`Nhận biết được aniline bằng nước bromine và nêu được cách điều chế, ứng dụng của amine.`,
    r`Tìm được công thức amine từ số liệu phản ứng với hydrochloric acid.`,
  ],
  blocks: [
    { type: "heading", text: "Amine là gì?" },
    {
      type: "text",
      text: r`Lấy phân tử ammonia $\mathrm{NH_3}$, thay một hay nhiều nguyên tử H bằng gốc hydrocarbon, ta được amine. Ví dụ: $\mathrm{CH_3NH_2}$, $\mathrm{(CH_3)_2NH}$, $\mathrm{(CH_3)_3N}$, $\mathrm{C_6H_5NH_2}$. Vì vậy amine giống ammonia ở nhiều điểm: mùi khai, có tính base.`,
    },
    {
      type: "key",
      title: "Bậc của amine",
      text: r`Bậc amine bằng số gốc hydrocarbon gắn trực tiếp vào nguyên tử N. Một gốc: bậc một ($\mathrm{R-NH_2}$). Hai gốc: bậc hai ($\mathrm{R-NH-R'}$). Ba gốc: bậc ba. Chú ý: bậc amine đếm ở nguyên tử N, không phải bậc của nguyên tử carbon như ở alcohol.`,
    },
    {
      type: "text",
      text: r`Amine no, đơn chức, mạch hở có công thức chung $\mathrm{C_nH_{2n+3}N}$ ($n \ge 1$). Theo gốc hydrocarbon, người ta chia thành alkylamine (gốc alkyl, như $\mathrm{CH_3NH_2}$) và arylamine (N gắn trực tiếp vào vòng benzene, như aniline $\mathrm{C_6H_5NH_2}$).`,
    },
    { type: "heading", text: "Đồng phân và tên gọi" },
    {
      type: "text",
      text: r`Amine có đồng phân mạch carbon, đồng phân vị trí nhóm chức và đồng phân bậc amine. Có hai cách gọi tên. Tên gốc–chức: tên gốc hydrocarbon + "amine". Tên thay thế: tên hydrocarbon (bỏ "e") + vị trí + "amine"; với amine bậc hai, bậc ba thì gốc nhỏ hơn được ghi kèm chữ N ở trước.`,
    },
    {
      type: "table",
      table: {
        head: ["Công thức", "Bậc", "Tên gốc–chức", "Tên thay thế"],
        rows: [
          [r`$\mathrm{CH_3NH_2}$`, "một", "methylamine", "methanamine"],
          [r`$\mathrm{C_2H_5NH_2}$`, "một", "ethylamine", "ethanamine"],
          [r`$\mathrm{(CH_3)_2NH}$`, "hai", "dimethylamine", "N-methylmethanamine"],
          [r`$\mathrm{(CH_3)_3N}$`, "ba", "trimethylamine", "N,N-dimethylmethanamine"],
          [r`$\mathrm{C_6H_5NH_2}$`, "một", "phenylamine", "benzenamine (tên thường: aniline)"],
        ],
      },
    },
    {
      type: "example",
      q: r`Viết các đồng phân amine có công thức phân tử $\mathrm{C_3H_9N}$ và cho biết bậc của từng chất.`,
      steps: [
        r`Chia theo bậc để không sót. Bậc một: nhóm $\mathrm{NH_2}$ gắn vào mạch 3 carbon ở đầu mạch hoặc giữa mạch.`,
        r`$\mathrm{CH_3CH_2CH_2NH_2}$ (propylamine, propan-1-amine) và $\mathrm{(CH_3)_2CHNH_2}$ (isopropylamine, propan-2-amine).`,
        r`Bậc hai: chia 3 carbon thành hai gốc, chỉ có cách $1 + 2$: $\mathrm{CH_3NHC_2H_5}$ (ethylmethylamine, N-methylethanamine).`,
        r`Bậc ba: chia thành ba gốc $1 + 1 + 1$: $\mathrm{(CH_3)_3N}$ (trimethylamine).`,
        r`Vậy $\mathrm{C_3H_9N}$ có 4 đồng phân amine: 2 bậc một, 1 bậc hai, 1 bậc ba.`,
      ],
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "list",
      items: [
        r`Methylamine, dimethylamine, trimethylamine và ethylamine là chất khí ở điều kiện thường, mùi khai giống ammonia, tan nhiều trong nước (nhờ liên kết hydrogen với nước).`,
        r`Aniline là chất lỏng không màu, ít tan trong nước, rất độc. Để lâu ngoài không khí, aniline bị oxi hóa nên sẫm màu dần.`,
        r`Mùi tanh của cá chủ yếu do một số amine gây ra, nhiều nhất là trimethylamine.`,
      ],
    },
    { type: "heading", text: "Tính base" },
    {
      type: "text",
      text: r`Nguyên tử N trong amine còn một cặp electron chưa tham gia liên kết, giống N trong $\mathrm{NH_3}$. Cặp electron này nhận được ion $\mathrm{H^+}$, nên amine có tính base. Trong nước: $\mathrm{CH_3NH_2 + H_2O \rightleftharpoons CH_3NH_3^+ + OH^-}$.`,
    },
    {
      type: "key",
      title: "Quỳ tím: alkylamine đổi màu, aniline thì không",
      text: r`Dung dịch methylamine, ethylamine... làm quỳ tím hóa xanh. Ở aniline, vòng benzene hút cặp electron của N về phía mình, nên N khó nhận $\mathrm{H^+}$ hơn: aniline có tính base rất yếu, không làm đổi màu quỳ tím. Lực base: alkylamine $>$ $\mathrm{NH_3}$ $>$ aniline.`,
    },
    {
      type: "list",
      items: [
        r`Với acid tạo muối ammonium: $\mathrm{CH_3NH_2 + HCl \to CH_3NH_3Cl}$ (methylammonium chloride). Aniline cũng phản ứng: $\mathrm{C_6H_5NH_2 + HCl \to C_6H_5NH_3Cl}$ (phenylammonium chloride, tan trong nước).`,
        r`Với dung dịch muối của kim loại có hydroxide không tan, alkylamine tạo kết tủa hydroxide: $\mathrm{3CH_3NH_2 + FeCl_3 + 3H_2O \to Fe(OH)_3\downarrow + 3CH_3NH_3Cl}$ (kết tủa nâu đỏ).`,
        r`Với $\mathrm{Cu(OH)_2}$, methylamine hay ethylamine hòa tan kết tủa, tạo phức chất tan màu xanh lam: $\mathrm{Cu(OH)_2 + 4CH_3NH_2 \to [Cu(CH_3NH_2)_4](OH)_2}$.`,
      ],
    },
    {
      type: "text",
      text: r`Muối ammonium của amine bị base mạnh đẩy ra amine ban đầu: $\mathrm{C_6H_5NH_3Cl + NaOH \to C_6H_5NH_2 + NaCl + H_2O}$. Người ta dùng cặp phản ứng "tan trong acid, tách ra khi thêm kiềm" để tách aniline khỏi hỗn hợp.`,
    },
    { type: "heading", text: "Phản ứng với nitrous acid" },
    {
      type: "key",
      title: r`Amine bậc một + HNO₂`,
      text: r`Alkylamine bậc một tạo alcohol và giải phóng khí nitrogen: $\mathrm{C_2H_5NH_2 + HONO \to C_2H_5OH + N_2\uparrow + H_2O}$. Aniline ở nhiệt độ thấp (0–5 °C) tạo muối diazonium: $\mathrm{C_6H_5NH_2 + HONO + HCl \xrightarrow{0-5^\circ C} [C_6H_5N_2]^+Cl^- + 2H_2O}$. Muối diazonium là nguyên liệu để tổng hợp phẩm nhuộm azo.`,
    },
    { type: "heading", text: "Aniline với nước bromine" },
    {
      type: "text",
      text: r`Nhóm $\mathrm{NH_2}$ làm vòng benzene của aniline dễ thế hơn benzene rất nhiều, nhất là ở các vị trí 2, 4, 6. Vì vậy aniline phản ứng ngay với nước bromine ở nhiệt độ thường, không cần xúc tác, tạo kết tủa trắng 2,4,6-tribromoaniline:`,
    },
    {
      type: "key",
      title: "Nhận biết aniline",
      text: r`$\mathrm{C_6H_5NH_2 + 3Br_2 \to C_6H_2Br_3NH_2\downarrow + 3HBr}$. Hiện tượng: nước bromine mất màu, xuất hiện kết tủa trắng. Phenol cũng cho kết tủa trắng với nước bromine, nên cần thêm một phép thử khác nếu phải phân biệt hai chất này.`,
    },
    { type: "heading", text: "Điều chế và ứng dụng" },
    {
      type: "list",
      items: [
        r`Alkyl hóa ammonia: cho $\mathrm{NH_3}$ tác dụng với dẫn xuất halogen, các nguyên tử H lần lượt bị thay bằng gốc alkyl: $\mathrm{NH_3 \xrightarrow{+CH_3I} CH_3NH_2 \xrightarrow{+CH_3I} (CH_3)_2NH \xrightarrow{+CH_3I} (CH_3)_3N}$.`,
        r`Khử hợp chất nitro để điều chế aniline: $\mathrm{C_6H_5NO_2 + 6[H] \xrightarrow{Fe + HCl,\ t^\circ} C_6H_5NH_2 + 2H_2O}$.`,
        r`Ứng dụng: aniline là nguyên liệu sản xuất phẩm nhuộm, dược phẩm, polymer. Các amine khác dùng trong tổng hợp hữu cơ, sản xuất thuốc, tơ (hexamethylenediamine để làm nylon-6,6).`,
      ],
    },
    {
      type: "example",
      q: r`Cho 5,9 g một amine no, đơn chức, mạch hở X tác dụng vừa đủ với dung dịch HCl, thu được 9,55 g muối. Tìm công thức phân tử của X. Cho nguyên tử khối: H = 1; C = 12; N = 14; Cl = 35,5.`,
      steps: [
        r`Amine đơn chức phản ứng với HCl theo tỉ lệ 1 : 1: $\mathrm{RNH_2 + HCl \to RNH_3Cl}$.`,
        r`Muối chỉ gồm amine cộng HCl, nên khối lượng tăng chính là khối lượng HCl: $m_{\mathrm{HCl}} = 9{,}55 - 5{,}9 = 3{,}65$ g.`,
        r`$n_{\mathrm{HCl}} = 3{,}65 : 36{,}5 = 0{,}1$ mol, suy ra $n_{\mathrm{X}} = 0{,}1$ mol.`,
        r`$M_{\mathrm{X}} = 5{,}9 : 0{,}1 = 59$ g/mol.`,
        r`X có dạng $\mathrm{C_nH_{2n+3}N}$: $14n + 17 = 59$, nên $n = 3$.`,
        r`Vậy X là $\mathrm{C_3H_9N}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chất nào sau đây là amine bậc hai?`,
      options: [r`$\mathrm{CH_3CH(NH_2)CH_3}$`, r`$\mathrm{(CH_3)_3N}$`, r`$\mathrm{CH_3NHC_2H_5}$`, r`$\mathrm{C_6H_5NH_2}$`],
      answer: 2,
      explain: r`Bậc amine là số gốc hydrocarbon gắn vào N. Trong $\mathrm{CH_3NHC_2H_5}$, N gắn với hai gốc (methyl và ethyl) nên là bậc hai. $\mathrm{CH_3CH(NH_2)CH_3}$ dễ gây nhầm: nhóm $\mathrm{NH_2}$ gắn vào carbon bậc hai nhưng N chỉ gắn một gốc, nên vẫn là amine bậc một.`,
    },
    {
      kind: "choice",
      q: r`Một bạn có bốn lọ mất nhãn đựng riêng từng dung dịch trong nước của: ethylamine, aniline, phenol, acetic acid. Bạn nhúng giấy quỳ tím vào từng lọ. Lọ làm quỳ tím hóa xanh đựng chất nào?`,
      options: ["Ethylamine", "Aniline", "Phenol", "Acetic acid"],
      answer: 0,
      explain: r`Ethylamine là alkylamine, tính base đủ mạnh để làm quỳ tím hóa xanh. Aniline có tính base rất yếu và phenol có tính acid rất yếu nên đều không đổi màu quỳ. Acetic acid làm quỳ tím hóa đỏ.`,
    },
    {
      kind: "tf",
      q: r`Mùi tanh của cá chủ yếu do trimethylamine $\mathrm{(CH_3)_3N}$ gây ra. Khi sơ chế cá, người ta thường rửa cá với giấm ăn (dung dịch acetic acid loãng) hoặc nước cốt chanh rồi rửa lại bằng nước.`,
      statements: [
        { text: r`Trimethylamine là amine bậc ba.`, answer: true, explain: r`Nguyên tử N gắn với ba gốc methyl nên là amine bậc ba.` },
        { text: r`Hơi trimethylamine làm giấy quỳ tím ẩm hóa đỏ.`, answer: false, explain: r`Trimethylamine là alkylamine, có tính base, nên làm quỳ tím ẩm hóa xanh.` },
        {
          text: r`Giấm làm giảm mùi tanh vì acetic acid phản ứng với trimethylamine tạo muối tan, dễ rửa trôi theo nước.`,
          answer: true,
          explain: r`$\mathrm{(CH_3)_3N + CH_3COOH \to CH_3COONH(CH_3)_3}$. Muối ammonium không bay hơi, tan trong nước nên bị rửa trôi, mùi tanh giảm.`,
        },
        { text: r`1 mol trimethylamine phản ứng được với tối đa 3 mol HCl.`, answer: false, explain: r`Phân tử chỉ có một nguyên tử N nên là amine đơn chức: 1 mol phản ứng với tối đa 1 mol HCl. Số 3 là số gốc methyl, không phải số nhóm chức.` },
      ],
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh làm thí nghiệm với aniline. Ống nghiệm 1: nhỏ vài giọt aniline vào nước, lắc đều thì thấy vẩn đục. Thêm dung dịch HCl dư vào, hỗn hợp trở nên trong suốt. Thêm tiếp dung dịch NaOH dư, hỗn hợp vẩn đục trở lại. Ống nghiệm 2: nhỏ nước bromine vào dung dịch aniline loãng, thấy xuất hiện kết tủa trắng. Cho nguyên tử khối: H = 1; C = 12; N = 14; Br = 80.`,
      statements: [
        { text: r`Ở ống nghiệm 1, hỗn hợp trong suốt sau khi thêm HCl vì aniline đã chuyển thành muối phenylammonium chloride tan trong nước.`, answer: true, explain: r`$\mathrm{C_6H_5NH_2 + HCl \to C_6H_5NH_3Cl}$. Muối này là hợp chất ion nên tan tốt trong nước.` },
        { text: r`Dung dịch aniline trong nước làm quỳ tím hóa xanh.`, answer: false, explain: r`Vòng benzene làm giảm khả năng nhận $\mathrm{H^+}$ của N, nên tính base của aniline rất yếu, không đủ làm đổi màu quỳ tím.` },
        { text: r`Hỗn hợp vẩn đục trở lại sau khi thêm NaOH là do NaCl tạo thành ít tan trong nước.`, answer: false, explain: r`NaCl tan tốt. Vẩn đục là do aniline ít tan được tạo lại: $\mathrm{C_6H_5NH_3Cl + NaOH \to C_6H_5NH_2 + NaCl + H_2O}$.` },
        {
          text: r`Nếu 1,86 g aniline phản ứng hết với nước bromine dư thì thu được 6,6 g kết tủa.`,
          answer: true,
          steps: [
            r`$n_{\mathrm{aniline}} = 1{,}86 : 93 = 0{,}02$ mol.`,
            r`$\mathrm{C_6H_5NH_2 + 3Br_2 \to C_6H_2Br_3NH_2\downarrow + 3HBr}$, nên số mol kết tủa là 0,02 mol.`,
            r`$M_{\mathrm{C_6H_2Br_3NH_2}} = 72 + 4 + 240 + 14 = 330$ g/mol.`,
            r`$m = 0{,}02 \cdot 330 = 6{,}6$ g. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một xưởng hóa chất điều chế aniline bằng cách khử nitrobenzene: $\mathrm{C_6H_5NO_2 + 6[H] \to C_6H_5NH_2 + 2H_2O}$. Từ 12,3 kg nitrobenzene, với hiệu suất cả quá trình là 80%, xưởng thu được bao nhiêu kilôgam aniline? Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16. Làm tròn kết quả đến hàng phần trăm.`,
      answer: "7,44",
      steps: [
        r`$M_{\mathrm{C_6H_5NO_2}} = 123$ g/mol; $M_{\mathrm{C_6H_5NH_2}} = 93$ g/mol.`,
        r`$n_{\mathrm{nitrobenzene}} = 12{,}3 : 123 = 0{,}1$ kmol.`,
        r`Theo phương trình, 1 mol nitrobenzene tạo 1 mol aniline. Với hiệu suất 80%: $n_{\mathrm{aniline}} = 0{,}1 \cdot 0{,}8 = 0{,}08$ kmol.`,
        r`$m_{\mathrm{aniline}} = 0{,}08 \cdot 93 = 7{,}44$ kg.`,
      ],
    },
    {
      kind: "short",
      q: r`Sục khí methylamine đến dư vào 100 mL dung dịch $\mathrm{FeCl_3}$ 0,2 M. Sau khi phản ứng xảy ra hoàn toàn, thu được bao nhiêu gam kết tủa? Cho nguyên tử khối: H = 1; O = 16; Fe = 56. Làm tròn kết quả đến hàng phần trăm.`,
      answer: "2,14",
      steps: [
        r`$\mathrm{3CH_3NH_2 + FeCl_3 + 3H_2O \to Fe(OH)_3\downarrow + 3CH_3NH_3Cl}$.`,
        r`$n_{\mathrm{FeCl_3}} = 0{,}1 \cdot 0{,}2 = 0{,}02$ mol. Methylamine dư nên toàn bộ $\mathrm{Fe^{3+}}$ kết tủa.`,
        r`$n_{\mathrm{Fe(OH)_3}} = 0{,}02$ mol; $M_{\mathrm{Fe(OH)_3}} = 56 + 3 \cdot 17 = 107$ g/mol.`,
        r`$m = 0{,}02 \cdot 107 = 2{,}14$ g.`,
      ],
    },
  ],
};
