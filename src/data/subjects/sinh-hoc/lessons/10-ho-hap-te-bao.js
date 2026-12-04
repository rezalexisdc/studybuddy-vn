// Sinh học 10, chương 4 (Trao đổi chất và chuyển hoá năng lượng ở tế bào): Hô hấp tế bào và lên men.
const r = String.raw;

const hhStages = `<svg viewBox="0 0 400 258" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="hhtb-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3">
<rect x="10" y="112" width="380" height="140" rx="22" stroke-dasharray="6 4"/>
<rect x="40" y="10" width="120" height="26" rx="6"/><rect x="40" y="70" width="120" height="26" rx="6"/>
<rect x="40" y="128" width="120" height="26" rx="6"/><rect x="40" y="172" width="120" height="26" rx="13"/><rect x="25" y="216" width="150" height="26" rx="6"/>
</g>
<g stroke-width="1.4" marker-end="url(#hhtb-arr)"><line x1="100" y1="37" x2="100" y2="67"/><line x1="100" y1="97" x2="100" y2="125"/><line x1="100" y1="155" x2="100" y2="169"/><line x1="100" y1="199" x2="100" y2="213"/></g>
<g stroke="none" text-anchor="middle"><text x="100" y="28">Glucose</text><text x="100" y="88">2 pyruvic acid</text><text x="100" y="146">2 acetyl-CoA</text>
<text x="100" y="190">Chu trình Krebs</text><text x="100" y="234">Chuỗi truyền electron</text></g>
<g stroke="none" font-size="11">
<text x="112" y="52">Đường phân: 2 ATP, 2 NADH</text>
<text x="168" y="145">2 CO₂, 2 NADH</text>
<text x="168" y="184">4 CO₂, 6 NADH,</text><text x="168" y="198">2 FADH₂, 2 ATP</text>
<text x="184" y="228">O₂ nhận electron tạo H₂O;</text><text x="184" y="242">khoảng 28 ATP</text>
</g>
<g stroke="none" font-size="11" font-style="italic" text-anchor="end"><text x="390" y="24">Tế bào chất</text><text x="378" y="132">Ti thể</text></g>
</svg>`;

export default {
  title: "Hô hấp tế bào và lên men",
  goals: [
    r`Nêu được khái niệm, phương trình tổng quát của hô hấp tế bào và nơi diễn ra từng giai đoạn: đường phân, oxi hoá pyruvic acid, chu trình Krebs, chuỗi truyền electron.`,
    r`Đếm được số $\mathrm{CO_2}$, NADH, $\mathrm{FADH_2}$ và ATP tạo ra từ một glucose ở từng giai đoạn.`,
    r`Phân biệt được hô hấp hiếu khí với lên men lactic và lên men rượu; giải thích được các thí nghiệm về hô hấp của nấm men.`,
  ],
  blocks: [
    { type: "heading", text: "Hô hấp tế bào là gì?" },
    {
      type: "text",
      text: r`Hô hấp tế bào là quá trình phân giải chất hữu cơ (chủ yếu là glucose) thành chất đơn giản, giải phóng năng lượng và tích một phần vào ATP. Năng lượng được giải phóng từ từ qua nhiều phản ứng nối tiếp, mỗi phản ứng do một enzyme xúc tác, nhờ vậy tế bào thu được nhiều ATP mà không bị "đốt cháy".`,
    },
    {
      type: "key",
      title: "Phương trình tổng quát (hô hấp hiếu khí)",
      text: r`$\mathrm{C_6H_{12}O_6 + 6O_2 \to 6CO_2 + 6H_2O}$ $+$ năng lượng (khoảng $30 - 32$ ATP và nhiệt).`,
    },
    { type: "heading", text: "Các giai đoạn" },
    {
      type: "figure",
      svg: hhStages,
      caption: r`Số liệu tính cho 1 glucose. Đường phân ở tế bào chất; các giai đoạn sau ở ti thể. NADH và $\mathrm{FADH_2}$ mang electron đến chuỗi truyền electron.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Nơi diễn ra", "Sản phẩm từ 1 glucose"],
        rows: [
          ["Đường phân", "Tế bào chất", r`2 pyruvic acid, 2 ATP, 2 NADH`],
          ["Oxi hoá pyruvic acid", "Chất nền ti thể", r`2 acetyl-CoA, 2 $\mathrm{CO_2}$, 2 NADH`],
          ["Chu trình Krebs (2 vòng)", "Chất nền ti thể", r`4 $\mathrm{CO_2}$, 6 NADH, 2 $\mathrm{FADH_2}$, 2 ATP`],
          ["Chuỗi truyền electron", "Màng trong ti thể", r`Electron từ NADH, $\mathrm{FADH_2}$ đến $\mathrm{O_2}$ tạo $\mathrm{H_2O}$; tạo phần lớn ATP`],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở chuỗi truyền electron, năng lượng của electron được dùng để bơm $\mathrm{H^+}$ qua màng trong ti thể; dòng $\mathrm{H^+}$ chảy ngược trở lại qua enzyme ATP synthase tạo ra ATP. Oxygen là chất nhận electron cuối cùng; thiếu oxygen, chuỗi truyền electron dừng lại.`,
    },
    {
      type: "example",
      q: r`Từ 1 glucose, đếm tổng số NADH, $\mathrm{FADH_2}$, $\mathrm{CO_2}$ tạo ra trong hô hấp hiếu khí. Giả sử mỗi NADH cho $2{,}5$ ATP và mỗi $\mathrm{FADH_2}$ cho $1{,}5$ ATP ở chuỗi truyền electron, tính tổng số ATP.`,
      steps: [
        r`NADH: $2$ (đường phân) $+ 2$ (oxi hoá pyruvic acid) $+ 6$ (Krebs) $= 10$. $\mathrm{FADH_2}$: $2$.`,
        r`$\mathrm{CO_2}$: $2 + 4 = 6$, đúng bằng 6 nguyên tử carbon của glucose.`,
        r`ATP từ chuỗi truyền electron: $10 \cdot 2{,}5 + 2 \cdot 1{,}5 = 25 + 3 = 28$.`,
        r`ATP tạo trực tiếp: $2$ (đường phân) $+ 2$ (Krebs) $= 4$.`,
        r`Tổng: $28 + 4 = 32$ ATP từ 1 glucose.`,
      ],
    },
    { type: "heading", text: "Lên men" },
    {
      type: "text",
      text: r`Khi thiếu oxygen, nhiều tế bào chỉ thực hiện đường phân rồi biến đổi pyruvic acid ngay trong tế bào chất. Việc này tái tạo $\mathrm{NAD^+}$ để đường phân tiếp tục chạy. Lên men chỉ thu được $2$ ATP từ 1 glucose (của đường phân); phần lớn năng lượng vẫn nằm trong sản phẩm lên men.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Lên men lactic", "Lên men rượu"],
        rows: [
          ["Gặp ở", "Vi khuẩn lactic, tế bào cơ người khi thiếu oxygen", "Nấm men, tế bào thực vật khi ngập úng"],
          ["Sản phẩm", "Lactic acid", r`Ethanol và $\mathrm{CO_2}$`],
          ["ATP / glucose", "2", "2"],
          ["Ứng dụng", "Muối dưa, làm sữa chua", "Làm rượu, làm bánh mì nở"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một tế bào cần $320$ ATP. Nếu hô hấp hiếu khí ($32$ ATP/glucose) thì cần bao nhiêu glucose? Nếu chỉ lên men thì cần bao nhiêu?`,
      steps: [
        r`Hiếu khí: $320 : 32 = 10$ glucose.`,
        r`Lên men: $320 : 2 = 160$ glucose.`,
        r`Lên men tốn glucose gấp $160 : 10 = 16$ lần, vì vậy sinh vật kị khí hoặc tế bào thiếu oxygen tiêu thụ đường rất nhanh.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đường phân diễn ra ở tế bào chất, không cần oxygen, và có ở cả hô hấp hiếu khí lẫn lên men.`,
        r`$\mathrm{O_2}$ chỉ tham gia ở cuối chuỗi truyền electron; $\mathrm{CO_2}$ sinh ra ở giai đoạn oxi hoá pyruvic acid và chu trình Krebs, không sinh ra từ $\mathrm{O_2}$.`,
        r`Phần lớn ATP tạo ra ở chuỗi truyền electron, không phải ở chu trình Krebs.`,
        r`Lên men lactic không thải $\mathrm{CO_2}$; lên men rượu thải $\mathrm{CO_2}$.`,
        r`Số ATP tổng cộng có tài liệu ghi $30 - 32$, tài liệu cũ ghi $36 - 38$; khi tính toán, dùng đúng quy ước đề bài cho.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chu trình Krebs diễn ra ở`,
      options: [r`tế bào chất.`, r`màng trong ti thể.`, r`chất nền ti thể.`, r`màng ngoài ti thể.`],
      answer: 2,
      explain: r`Chu trình Krebs (và oxi hoá pyruvic acid) ở chất nền ti thể; chuỗi truyền electron ở màng trong ti thể; đường phân ở tế bào chất.`,
    },
    {
      kind: "choice",
      q: r`Chất nhận electron cuối cùng trong chuỗi truyền electron của hô hấp hiếu khí là`,
      options: [r`$\mathrm{O_2}$.`, r`$\mathrm{CO_2}$.`, r`$\mathrm{NAD^+}$.`, r`pyruvic acid.`],
      answer: 0,
      explain: r`$\mathrm{O_2}$ nhận electron (cùng $\mathrm{H^+}$) ở cuối chuỗi, tạo thành nước. Thiếu $\mathrm{O_2}$, chuỗi dừng lại và tế bào chuyển sang lên men.`,
    },
    {
      kind: "tf",
      q: r`Cho cùng lượng nấm men vào hai bình chứa dung dịch glucose như nhau ở $30$ °C. Bình 1 được sục khí liên tục; bình 2 đậy kín, không có không khí. Ống dẫn khí từ mỗi bình sục vào nước vôi trong. Sau 8 giờ: cả hai ống nước vôi đều vẩn đục; bình 2 có mùi rượu, bình 1 không; số tế bào nấm men ở bình 1 tăng nhiều hơn hẳn bình 2.`,
      statements: [
        {
          text: r`Nấm men ở bình 1 chủ yếu hô hấp hiếu khí, còn ở bình 2 chủ yếu lên men rượu.`,
          answer: true,
          explain: r`Bình 1 có oxygen nên hô hấp hiếu khí; bình 2 thiếu oxygen và có mùi rượu, chứng tỏ lên men rượu.`,
        },
        {
          text: r`Nước vôi ở bình 2 vẩn đục chứng tỏ trong bình 2 có hô hấp hiếu khí.`,
          answer: false,
          explain: r`Lên men rượu cũng thải $\mathrm{CO_2}$ (glucose tạo ethanol và $\mathrm{CO_2}$), nên nước vôi vẩn đục không chứng tỏ có hô hấp hiếu khí.`,
        },
        {
          text: r`Nấm men ở bình 1 sinh sản nhiều hơn vì thu được nhiều ATP hơn từ mỗi glucose.`,
          answer: true,
          explain: r`Hô hấp hiếu khí cho khoảng $30 - 32$ ATP mỗi glucose so với $2$ ATP khi lên men, nên có nhiều năng lượng cho sinh trưởng và sinh sản.`,
        },
        {
          text: r`Để thu cùng một lượng ATP, nấm men ở bình 2 cần ít glucose hơn bình 1.`,
          answer: false,
          explain: r`Lên men chỉ cho $2$ ATP mỗi glucose, nên cần nhiều glucose hơn hẳn (khoảng 15 - 16 lần) để có cùng lượng ATP.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một tế bào cơ cần $640$ ATP. Nếu hô hấp hiếu khí (cho $32$ ATP mỗi glucose) thì cần một số glucose; nếu chỉ lên men lactic (cho $2$ ATP mỗi glucose) thì cần nhiều hơn bao nhiêu phân tử glucose?`,
      answer: "300",
      steps: [
        r`Hiếu khí: $640 : 32 = 20$ glucose.`,
        r`Lên men lactic: $640 : 2 = 320$ glucose.`,
        r`Chênh lệch: $320 - 20 = 300$ glucose.`,
      ],
    },
    {
      kind: "short",
      q: r`Giả sử hô hấp hiếu khí một glucose tạo $32$ ATP, trong đó chuỗi truyền electron tạo $28$ ATP. Chuỗi truyền electron đóng góp bao nhiêu phần trăm tổng số ATP? (Làm tròn đến hàng phần mười.)`,
      answer: "87,5",
      steps: [
        r`Tỉ lệ: $\dfrac{28}{32} \cdot 100\%$.`,
        r`$= 0{,}875 \cdot 100\% = 87{,}5\%$.`,
        r`Vậy chuỗi truyền electron tạo khoảng $87{,}5\%$ số ATP; đường phân và Krebs chỉ góp $12{,}5\%$.`,
      ],
    },
  ],
};
