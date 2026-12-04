// Hóa học 10, chương 3: Quy tắc octet và sự tạo thành ion, cặp electron dùng chung.
const r = String.raw;

export default {
  title: "Quy tắc octet",
  goals: [
    r`Trình bày được quy tắc octet và vận dụng để giải thích sự hình thành liên kết của các nguyên tố nhóm A.`,
    r`Dự đoán được ion mà một nguyên tử nhóm A dễ tạo thành và viết được cấu hình electron của ion đó.`,
    r`Nêu được một số trường hợp không tuân theo quy tắc octet.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao nguyên tử liên kết với nhau?" },
    {
      type: "text",
      text: r`Trong tự nhiên, chỉ các khí hiếm (He, Ne, Ar...) tồn tại ở dạng nguyên tử riêng lẻ bền vững. Lớp electron ngoài cùng của chúng có 8 electron (riêng He có 2). Các nguyên tử khác có xu hướng liên kết với nhau để đạt được cấu hình electron bền giống khí hiếm.`,
    },
    {
      type: "key",
      title: "Quy tắc octet",
      text: r`Khi hình thành liên kết hóa học, nguyên tử các nguyên tố nhóm A có xu hướng nhường, nhận hoặc góp chung electron để lớp ngoài cùng có 8 electron (hoặc 2 electron với H, Li, Be... gần He), giống cấu hình electron của khí hiếm gần nhất.`,
    },
    { type: "heading", text: "Ba cách đạt octet" },
    {
      type: "list",
      items: [
        r`Nhường electron: nguyên tử kim loại có 1, 2, 3 electron lớp ngoài cùng dễ nhường hết các electron này, tạo ion dương (cation). Ví dụ $\mathrm{Na \to Na^+ + 1e}$; $\mathrm{Mg \to Mg^{2+} + 2e}$.`,
        r`Nhận electron: nguyên tử phi kim có 5, 6, 7 electron lớp ngoài cùng dễ nhận thêm electron cho đủ 8, tạo ion âm (anion). Ví dụ $\mathrm{Cl + 1e \to Cl^-}$; $\mathrm{O + 2e \to O^{2-}}$.`,
        r`Góp chung electron: hai nguyên tử phi kim cùng đưa ra electron tạo các cặp electron dùng chung, nhờ đó mỗi nguyên tử đều "đếm" được 8 electron. Ví dụ hai nguyên tử Cl góp chung một cặp electron tạo $\mathrm{Cl_2}$.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Nguyên tử", "Cấu hình", "Ion tạo thành", "Cấu hình của ion", "Giống khí hiếm"],
        rows: [
          [r`Na ($Z = 11$)`, r`$[\mathrm{Ne}]3s^1$`, r`$\mathrm{Na^+}$`, r`$1s^2 2s^2 2p^6$`, "Ne"],
          [r`Mg ($Z = 12$)`, r`$[\mathrm{Ne}]3s^2$`, r`$\mathrm{Mg^{2+}}$`, r`$1s^2 2s^2 2p^6$`, "Ne"],
          [r`O ($Z = 8$)`, r`$[\mathrm{He}]2s^2 2p^4$`, r`$\mathrm{O^{2-}}$`, r`$1s^2 2s^2 2p^6$`, "Ne"],
          [r`Cl ($Z = 17$)`, r`$[\mathrm{Ne}]3s^2 3p^5$`, r`$\mathrm{Cl^-}$`, r`$[\mathrm{Ne}]3s^2 3p^6$`, "Ar"],
        ],
      },
    },
    {
      type: "text",
      text: r`Nhận xét: số electron mà nguyên tử kim loại nhóm A nhường bằng số thứ tự nhóm (IA nhường 1, IIA nhường 2, IIIA nhường 3). Phi kim nhóm VA, VIA, VIIA nhận thêm lần lượt 3, 2, 1 electron, tức là $8 -$ số thứ tự nhóm.`,
    },
    { type: "heading", text: "Giới hạn của quy tắc octet" },
    {
      type: "list",
      items: [
        r`Có nguyên tử trung tâm chưa đủ 8 electron: B trong $\mathrm{BF_3}$ chỉ có 6 electron xung quanh.`,
        r`Có nguyên tử trung tâm nhiều hơn 8 electron: P trong $\mathrm{PCl_5}$ có 10 electron, S trong $\mathrm{SF_6}$ có 12 electron.`,
        r`Có phân tử chứa số lẻ electron: $\mathrm{NO}$, $\mathrm{NO_2}$.`,
      ],
    },
    {
      type: "example",
      q: r`Dùng quy tắc octet, giải thích sự hình thành hợp chất giữa magnesium ($Z = 12$) và chlorine ($Z = 17$), từ đó suy ra công thức của hợp chất.`,
      steps: [
        r`Mg: $1s^2 2s^2 2p^6 3s^2$, có $2$ electron lớp ngoài cùng, dễ nhường $2$ electron: $\mathrm{Mg \to Mg^{2+} + 2e}$ (cấu hình giống Ne).`,
        r`Cl: $1s^2 2s^2 2p^6 3s^2 3p^5$, có $7$ electron lớp ngoài cùng, dễ nhận $1$ electron: $\mathrm{Cl + 1e \to Cl^-}$ (cấu hình giống Ar).`,
        r`Một nguyên tử Mg nhường $2$ electron, cần $2$ nguyên tử Cl, mỗi nguyên tử nhận $1$ electron.`,
        r`Các ion trái dấu hút nhau: $\mathrm{Mg^{2+} + 2Cl^- \to MgCl_2}$. Công thức hợp chất là $\mathrm{MgCl_2}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo quy tắc octet, nguyên tử aluminium ($Z = 13$) có xu hướng tạo thành ion nào?`,
      options: [r`$\mathrm{Al^{+}}$.`, r`$\mathrm{Al^{3-}}$.`, r`$\mathrm{Al^{3+}}$.`, r`$\mathrm{Al^{5-}}$.`],
      answer: 2,
      steps: [
        r`Cấu hình Al: $1s^2 2s^2 2p^6 3s^2 3p^1$, có $3$ electron lớp ngoài cùng.`,
        r`Kim loại có ít electron lớp ngoài cùng dễ nhường hết chúng: $\mathrm{Al \to Al^{3+} + 3e}$.`,
        r`Ion $\mathrm{Al^{3+}}$ có cấu hình $1s^2 2s^2 2p^6$ giống khí hiếm Ne.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ion nào sau đây có cấu hình electron giống khí hiếm argon ($Z = 18$)?`,
      options: [r`$\mathrm{Na^+}$.`, r`$\mathrm{F^-}$.`, r`$\mathrm{Mg^{2+}}$.`, r`$\mathrm{K^+}$.`],
      answer: 3,
      steps: [
        r`Ion có cấu hình giống Ar phải có $18$ electron.`,
        r`$\mathrm{Na^+}$: $11 - 1 = 10$; $\mathrm{F^-}$: $9 + 1 = 10$; $\mathrm{Mg^{2+}}$: $12 - 2 = 10$. Ba ion này giống Ne.`,
        r`$\mathrm{K^+}$ ($Z = 19$): $19 - 1 = 18$ electron, giống Ar.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét nguyên tố sulfur ($Z = 16$) và quy tắc octet.`,
      statements: [
        {
          text: r`Nguyên tử sulfur có $6$ electron lớp ngoài cùng.`,
          answer: true,
          explain: r`Cấu hình: $1s^2 2s^2 2p^6 3s^2 3p^4$, lớp ngoài cùng có $2 + 4 = 6$ electron.`,
        },
        {
          text: r`Để đạt octet, nguyên tử sulfur có xu hướng nhường $6$ electron tạo ion $\mathrm{S^{6+}}$.`,
          answer: false,
          explain: r`Sulfur là phi kim, chỉ thiếu $2$ electron là đủ $8$, nên dễ nhận $2$ electron tạo ion $\mathrm{S^{2-}}$ hơn là nhường $6$ electron.`,
        },
        {
          text: r`Ion $\mathrm{S^{2-}}$ có cấu hình electron giống khí hiếm argon.`,
          answer: true,
          explain: r`$\mathrm{S^{2-}}$ có $16 + 2 = 18$ electron: $1s^2 2s^2 2p^6 3s^2 3p^6$, giống Ar.`,
        },
        {
          text: r`Trong phân tử $\mathrm{SF_6}$, nguyên tử sulfur tuân theo quy tắc octet.`,
          answer: false,
          explain: r`Sulfur tạo $6$ liên kết với $6$ nguyên tử F nên có $12$ electron xung quanh, nhiều hơn $8$. Đây là một trường hợp không tuân theo quy tắc octet.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ion $\mathrm{X^{3-}}$ có cấu hình electron giống khí hiếm neon ($Z = 10$). Số hiệu nguyên tử của X là bao nhiêu?`,
      answer: "7",
      steps: [
        r`Ion có cấu hình giống Ne nên có $10$ electron.`,
        r`$\mathrm{X + 3e \to X^{3-}}$: nguyên tử X có ít hơn ion $3$ electron, tức $10 - 3 = 7$ electron.`,
        r`Nguyên tử trung hòa nên $Z = 7$ (X là nitrogen).`,
      ],
    },
    {
      kind: "choice",
      q: r`Phân tử nào sau đây có nguyên tử trung tâm KHÔNG đạt octet (có ít hơn 8 electron xung quanh)?`,
      options: [r`$\mathrm{BF_3}$.`, r`$\mathrm{CH_4}$.`, r`$\mathrm{NH_3}$.`, r`$\mathrm{H_2O}$.`],
      answer: 0,
      explain: r`Boron chỉ có $3$ electron lớp ngoài cùng, góp chung với $3$ nguyên tử F tạo $3$ cặp electron, nên chỉ có $6$ electron xung quanh. Trong $\mathrm{CH_4}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$, nguyên tử trung tâm đều có $8$ electron (tính cả cặp electron không liên kết).`,
    },
  ],
};
