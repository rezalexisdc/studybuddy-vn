// Hóa học 10, chương 3: Liên kết cộng hóa trị: liên kết đơn, đôi, ba; công thức Lewis; phân cực theo độ âm điện; liên kết σ, π; năng lượng liên kết.
const r = String.raw;

export default {
  title: "Liên kết cộng hóa trị",
  goals: [
    r`Trình bày được sự hình thành liên kết cộng hóa trị đơn, đôi, ba và viết được công thức Lewis của một số phân tử đơn giản.`,
    r`Dùng hiệu độ âm điện để phân loại liên kết: cộng hóa trị không phân cực, cộng hóa trị phân cực, liên kết ion.`,
    r`Phân biệt được liên kết σ và liên kết π; nêu được ý nghĩa của năng lượng liên kết.`,
  ],
  blocks: [
    { type: "heading", text: "Cặp electron dùng chung" },
    {
      type: "key",
      title: "Liên kết cộng hóa trị",
      text: r`Liên kết cộng hóa trị là liên kết được tạo nên giữa hai nguyên tử bằng một hay nhiều cặp electron dùng chung. Mỗi nguyên tử góp electron để cả hai cùng đạt cấu hình electron bền của khí hiếm.`,
    },
    {
      type: "list",
      items: [
        r`Một cặp electron dùng chung: liên kết đơn, kí hiệu một gạch. Ví dụ $\mathrm{H{-}H}$, $\mathrm{H{-}Cl}$.`,
        r`Hai cặp: liên kết đôi. Ví dụ $\mathrm{O{=}O}$, $\mathrm{O{=}C{=}O}$.`,
        r`Ba cặp: liên kết ba. Ví dụ $\mathrm{N{\equiv}N}$.`,
      ],
    },
    {
      type: "text",
      text: r`Công thức Lewis biểu diễn tất cả electron hóa trị: cặp electron liên kết vẽ bằng gạch, cặp electron không liên kết vẽ bằng hai dấu chấm. Ví dụ trong $\mathrm{NH_3}$, nguyên tử N có $3$ liên kết đơn với $3$ nguyên tử H và còn $1$ cặp electron không liên kết.`,
    },
    {
      type: "text",
      text: r`Liên kết cho – nhận là trường hợp đặc biệt: cặp electron dùng chung do một nguyên tử đưa ra. Ví dụ ion $\mathrm{NH_4^+}$ tạo thành khi N trong $\mathrm{NH_3}$ đưa cặp electron chưa liên kết cho ion $\mathrm{H^+}$.`,
    },
    { type: "heading", text: "Liên kết phân cực và không phân cực" },
    {
      type: "text",
      text: r`Nếu hai nguyên tử giống nhau (như trong $\mathrm{H_2}$, $\mathrm{Cl_2}$), cặp electron dùng chung nằm chính giữa: liên kết không phân cực. Nếu hai nguyên tử có độ âm điện khác nhau, cặp electron lệch về nguyên tử có độ âm điện lớn hơn: liên kết phân cực. Ví dụ trong $\mathrm{H{-}Cl}$, cặp electron lệch về Cl, nguyên tử Cl mang một phần điện tích âm.`,
    },
    {
      type: "table",
      table: {
        head: [r`Hiệu độ âm điện $\Delta\chi$`, "Loại liên kết", "Ví dụ"],
        rows: [
          [r`$0 \le \Delta\chi < 0{,}4$`, "Cộng hóa trị không phân cực", r`$\mathrm{Cl_2}$ ($0$), $\mathrm{C{-}H}$ ($0{,}35$)`],
          [r`$0{,}4 \le \Delta\chi < 1{,}7$`, "Cộng hóa trị phân cực", r`$\mathrm{H{-}Cl}$ ($0{,}96$), $\mathrm{O{-}H}$ ($1{,}24$)`],
          [r`$\Delta\chi \ge 1{,}7$`, "Liên kết ion", r`$\mathrm{NaCl}$ ($2{,}23$)`],
        ],
      },
    },
    {
      type: "text",
      text: r`Độ âm điện (thang Pauling) của một số nguyên tố: H $2{,}20$; C $2{,}55$; N $3{,}04$; O $3{,}44$; F $3{,}98$; Cl $3{,}16$; Na $0{,}93$; Mg $1{,}31$. Cách phân loại theo $\Delta\chi$ chỉ mang tính tương đối.`,
    },
    { type: "heading", text: "Liên kết σ, liên kết π và năng lượng liên kết" },
    {
      type: "list",
      items: [
        r`Liên kết σ (sigma): hai orbital xen phủ trục, vùng xen phủ nằm trên đường nối hai hạt nhân. Liên kết σ bền.`,
        r`Liên kết π (pi): hai orbital $p$ xen phủ bên, vùng xen phủ nằm hai bên đường nối hai hạt nhân. Liên kết π kém bền hơn liên kết σ.`,
        r`Liên kết đơn gồm $1$ liên kết σ. Liên kết đôi gồm $1$ σ và $1$ π. Liên kết ba gồm $1$ σ và $2$ π.`,
      ],
    },
    {
      type: "key",
      title: "Năng lượng liên kết",
      text: r`Năng lượng liên kết ($E_b$) là năng lượng cần để phá vỡ một mol liên kết ở thể khí thành các nguyên tử ở thể khí. Năng lượng liên kết càng lớn thì liên kết càng bền. Ví dụ $E_b(\mathrm{N{\equiv}N}) = 945$ kJ/mol rất lớn, nên khí nitrogen rất kém hoạt động ở nhiệt độ thường.`,
    },
    {
      type: "example",
      q: r`Viết công thức cấu tạo của phân tử $\mathrm{CO_2}$ và $\mathrm{C_2H_2}$ (acetylene, $\mathrm{H{-}C{\equiv}C{-}H}$). Mỗi phân tử có bao nhiêu liên kết σ và bao nhiêu liên kết π?`,
      steps: [
        r`$\mathrm{CO_2}$: C có $4$ electron hóa trị, mỗi O cần thêm $2$ electron. C tạo liên kết đôi với mỗi O: $\mathrm{O{=}C{=}O}$.`,
        r`Mỗi liên kết đôi gồm $1$ σ và $1$ π. $\mathrm{CO_2}$ có $2$ liên kết đôi: $2$ σ và $2$ π.`,
        r`$\mathrm{C_2H_2}$: $\mathrm{H{-}C{\equiv}C{-}H}$ có $2$ liên kết đơn $\mathrm{C{-}H}$ và $1$ liên kết ba $\mathrm{C{\equiv}C}$.`,
        r`Liên kết đơn: $2$ σ. Liên kết ba: $1$ σ và $2$ π.`,
        r`$\mathrm{C_2H_2}$ có $3$ liên kết σ và $2$ liên kết π.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phân tử nào sau đây chỉ chứa liên kết cộng hóa trị không phân cực?`,
      options: [r`$\mathrm{HCl}$.`, r`$\mathrm{H_2O}$.`, r`$\mathrm{N_2}$.`, r`$\mathrm{NH_3}$.`],
      answer: 2,
      explain: r`$\mathrm{N_2}$ gồm hai nguyên tử giống nhau nên hiệu độ âm điện bằng $0$, cặp electron dùng chung nằm chính giữa. $\mathrm{HCl}$, $\mathrm{H_2O}$, $\mathrm{NH_3}$ có liên kết giữa hai nguyên tử khác nhau về độ âm điện nên là liên kết phân cực.`,
    },
    {
      kind: "short",
      q: r`Phân tử ethylene $\mathrm{CH_2{=}CH_2}$ có bao nhiêu liên kết σ?`,
      answer: "5",
      steps: [
        r`Ethylene có $4$ liên kết đơn $\mathrm{C{-}H}$ và $1$ liên kết đôi $\mathrm{C{=}C}$.`,
        r`Mỗi liên kết đơn là $1$ σ: $4$ σ.`,
        r`Liên kết đôi gồm $1$ σ và $1$ π.`,
        r`Tổng: $4 + 1 = 5$ liên kết σ (và $1$ liên kết π).`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét phân tử hydrogen chloride $\mathrm{HCl}$. Cho độ âm điện: H $= 2{,}20$; Cl $= 3{,}16$.`,
      statements: [
        {
          text: r`Liên kết trong phân tử HCl là liên kết cộng hóa trị phân cực.`,
          answer: true,
          steps: [
            r`$\Delta\chi = 3{,}16 - 2{,}20 = 0{,}96$.`,
            r`$0{,}4 \le 0{,}96 < 1{,}7$ nên là liên kết cộng hóa trị phân cực. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Cặp electron dùng chung lệch về phía nguyên tử hydrogen.`,
          answer: false,
          explain: r`Cặp electron lệch về nguyên tử có độ âm điện lớn hơn, tức là về phía Cl.`,
        },
        {
          text: r`Phân tử HCl có một liên kết σ.`,
          answer: true,
          explain: r`H và Cl góp chung một cặp electron, tạo một liên kết đơn, đó là một liên kết σ.`,
        },
        {
          text: r`Trong công thức Lewis của HCl, nguyên tử Cl không có cặp electron nào không liên kết.`,
          answer: false,
          explain: r`Cl có $7$ electron hóa trị, dùng $1$ electron để liên kết với H, còn $6$ electron tạo thành $3$ cặp electron không liên kết.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho độ âm điện: H $2{,}20$; C $2{,}55$; N $3{,}04$; O $3{,}44$; Na $0{,}93$; Mg $1{,}31$; Cl $3{,}16$. Trong các chất $\mathrm{H_2O}$, $\mathrm{CH_4}$, $\mathrm{NaCl}$, $\mathrm{NH_3}$, $\mathrm{O_2}$, $\mathrm{CO_2}$, $\mathrm{MgO}$, có bao nhiêu chất chứa liên kết cộng hóa trị phân cực?`,
      answer: "3",
      steps: [
        r`Tính $\Delta\chi$: $\mathrm{O{-}H}$: $1{,}24$; $\mathrm{C{-}H}$: $0{,}35$; $\mathrm{Na{-}Cl}$: $2{,}23$; $\mathrm{N{-}H}$: $0{,}84$; $\mathrm{O{=}O}$: $0$; $\mathrm{C{=}O}$: $0{,}89$; $\mathrm{Mg{-}O}$: $2{,}13$.`,
        r`Không phân cực ($< 0{,}4$): $\mathrm{CH_4}$, $\mathrm{O_2}$. Liên kết ion ($\ge 1{,}7$): $\mathrm{NaCl}$, $\mathrm{MgO}$.`,
        r`Phân cực ($0{,}4$ đến dưới $1{,}7$): $\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{CO_2}$.`,
        r`Có $3$ chất.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ở nhiệt độ thường, khí nitrogen rất kém hoạt động hóa học. Nguyên nhân chính là`,
      options: [
        r`phân tử $\mathrm{N_2}$ có liên kết ba với năng lượng liên kết rất lớn.`,
        r`nitrogen có độ âm điện nhỏ.`,
        r`phân tử $\mathrm{N_2}$ có liên kết ion bền.`,
        r`nguyên tử nitrogen có cấu hình electron giống khí hiếm.`,
      ],
      answer: 0,
      explain: r`Hai nguyên tử N liên kết với nhau bằng liên kết ba $\mathrm{N{\equiv}N}$ ($1$ σ và $2$ π), năng lượng liên kết khoảng $945$ kJ/mol. Cần rất nhiều năng lượng để phá vỡ liên kết này nên $\mathrm{N_2}$ kém hoạt động ở nhiệt độ thường. Nitrogen có độ âm điện lớn ($3{,}04$), và nguyên tử N chỉ có $5$ electron lớp ngoài cùng.`,
    },
  ],
};
