// Hóa học 12, chương 8: Sơ lược về phức chất (nguyên tử trung tâm, phối tử, số phối trí, dạng hình học).
const r = String.raw;

const octahedron = `<svg viewBox="0 0 320 224" font-family="inherit" font-size="13" text-anchor="middle">
<g stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.5" fill="none">
<path d="M160 28 L70 125 L160 196 L250 95 Z"/>
<path d="M160 28 L135 150 L160 196 L185 70 Z"/>
<path d="M70 125 L135 150 L250 95 L185 70 Z"/>
</g>
<g stroke="currentColor" stroke-width="2">
<line x1="160" y1="110" x2="160" y2="28"/>
<line x1="160" y1="110" x2="160" y2="196"/>
<line x1="160" y1="110" x2="70" y2="125"/>
<line x1="160" y1="110" x2="250" y2="95"/>
<line x1="160" y1="110" x2="135" y2="150"/>
<line x1="160" y1="110" x2="185" y2="70"/>
</g>
<g fill="currentColor">
<circle cx="160" cy="110" r="8"/>
<circle cx="160" cy="28" r="5"/>
<circle cx="160" cy="196" r="5"/>
<circle cx="70" cy="125" r="5"/>
<circle cx="250" cy="95" r="5"/>
<circle cx="135" cy="150" r="5"/>
<circle cx="185" cy="70" r="5"/>
<text x="160" y="17">L</text>
<text x="160" y="217">L</text>
<text x="54" y="130">L</text>
<text x="266" y="100">L</text>
<text x="122" y="166">L</text>
<text x="199" y="64">L</text>
<text x="178" y="130">M</text>
</g>
</svg>`;

export default {
  title: "Sơ lược về phức chất",
  goals: [
    r`Chỉ ra được nguyên tử trung tâm, phối tử, cầu nội và cầu ngoại của một phức chất.`,
    r`Giải thích được liên kết cho – nhận giữa phối tử và nguyên tử trung tâm.`,
    r`Xác định được số oxi hóa của nguyên tử trung tâm, số phối trí và điện tích của phức chất.`,
    r`Nhận ra dạng hình học thường gặp: tứ diện, vuông phẳng, bát diện.`,
  ],
  blocks: [
    { type: "heading", text: "Phức chất là gì?" },
    {
      type: "text",
      text: r`Hòa tan copper(II) sulfate khan (màu trắng) vào nước, ta được dung dịch màu xanh. Màu xanh đó không phải của ion $\mathrm{Cu^{2+}}$ đứng riêng lẻ. Mỗi ion $\mathrm{Cu^{2+}}$ đã liên kết với 6 phân tử nước, tạo thành ion $\mathrm{[Cu(H_2O)_6]^{2+}}$. Đây là một phức chất.`,
    },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Phức chất gồm một nguyên tử trung tâm (nguyên tử hoặc ion kim loại) liên kết với các phối tử (phân tử hoặc anion) bao quanh nó. Trong công thức, nguyên tử trung tâm và các phối tử được viết trong dấu ngoặc vuông.`,
    },
    {
      type: "list",
      items: [
        r`Nguyên tử trung tâm thường là nguyên tử hoặc ion kim loại chuyển tiếp: $\mathrm{Cu^{2+}}$, $\mathrm{Fe^{2+}}$, $\mathrm{Fe^{3+}}$, $\mathrm{Ag^+}$, $\mathrm{Pt^{2+}}$...`,
        r`Phối tử thường gặp: phân tử trung hòa $\mathrm{H_2O}$, $\mathrm{NH_3}$; anion $\mathrm{Cl^-}$, $\mathrm{OH^-}$, $\mathrm{CN^-}$.`,
      ],
    },
    { type: "heading", text: "Vì sao phối tử liên kết được với nguyên tử trung tâm?" },
    {
      type: "text",
      text: r`Các phối tử đều có điểm chung: còn cặp electron chưa liên kết (trên nguyên tử O của $\mathrm{H_2O}$, nguyên tử N của $\mathrm{NH_3}$, hay trên ion $\mathrm{Cl^-}$). Ion kim loại chuyển tiếp thì có các orbital trống. Phối tử đưa cặp electron của mình vào orbital trống đó, hai bên dùng chung cặp electron này.`,
    },
    {
      type: "key",
      title: "Liên kết trong phức chất",
      text: r`Liên kết giữa phối tử và nguyên tử trung tâm là liên kết cho – nhận: phối tử cho cặp electron chưa liên kết, nguyên tử trung tâm nhận cặp electron đó vào orbital trống.`,
    },
    { type: "heading", text: "Cầu nội, cầu ngoại và điện tích của phức chất" },
    {
      type: "text",
      text: r`Phần trong ngoặc vuông gọi là cầu nội. Nếu cầu nội mang điện, nó cần các ion trái dấu để trung hòa; các ion này nằm ngoài ngoặc vuông và gọi là cầu ngoại. Ví dụ trong $\mathrm{K_4[Fe(CN)_6]}$: cầu nội là $\mathrm{[Fe(CN)_6]^{4-}}$, cầu ngoại là 4 ion $\mathrm{K^+}$. Khi tan trong nước, muối này phân li thành $\mathrm{4K^+}$ và $\mathrm{[Fe(CN)_6]^{4-}}$; cầu nội vẫn giữ nguyên.`,
    },
    {
      type: "key",
      title: "Điện tích của phức chất",
      text: r`Điện tích của phức chất = điện tích của nguyên tử trung tâm + tổng điện tích của các phối tử. Ví dụ $\mathrm{[PtCl_4]^{2-}}$: $(+2) + 4 \cdot (-1) = -2$. Phức chất cũng có thể trung hòa, như $\mathrm{[Pt(NH_3)_2Cl_2]}$.`,
    },
    { type: "heading", text: "Số phối trí và dạng hình học" },
    {
      type: "text",
      text: r`Số phối trí là số liên kết mà nguyên tử trung tâm tạo với các phối tử. Với các phối tử ở bài này, mỗi phối tử tạo một liên kết, nên số phối trí bằng số phối tử. Các phối tử đẩy nhau nên xếp quanh nguyên tử trung tâm theo những hình dạng cân đối.`,
    },
    {
      type: "table",
      table: {
        head: ["Số phối trí", "Dạng hình học", "Ví dụ"],
        rows: [
          ["2", "đường thẳng", r`$\mathrm{[Ag(NH_3)_2]^+}$`],
          ["4", "tứ diện", r`$\mathrm{[Zn(OH)_4]^{2-}}$, $\mathrm{[CoCl_4]^{2-}}$`],
          ["4", "vuông phẳng", r`$\mathrm{[PtCl_4]^{2-}}$, $\mathrm{[Pt(NH_3)_2Cl_2]}$`],
          ["6", "bát diện", r`$\mathrm{[Cu(H_2O)_6]^{2+}}$, $\mathrm{[Fe(CN)_6]^{4-}}$, $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$`],
        ],
      },
    },
    {
      type: "figure",
      svg: octahedron,
      caption: r`Phức chất bát diện: nguyên tử trung tâm M ở tâm, sáu phối tử L ở sáu đỉnh của hình bát diện.`,
    },
    {
      type: "text",
      text: r`Trong phức chất bát diện, bốn phối tử nằm ở bốn đỉnh của một hình vuông, hai phối tử còn lại nằm phía trên và phía dưới hình vuông đó. Trong phức chất vuông phẳng, nguyên tử trung tâm và bốn phối tử cùng nằm trên một mặt phẳng. Trong phức chất tứ diện, bốn phối tử ở bốn đỉnh của hình tứ diện.`,
    },
    {
      type: "key",
      title: "Cách tìm số oxi hóa của nguyên tử trung tâm",
      text: r`Gọi số oxi hóa cần tìm là $x$. Phối tử trung hòa ($\mathrm{H_2O}$, $\mathrm{NH_3}$) tính là 0; phối tử $\mathrm{Cl^-}$, $\mathrm{OH^-}$, $\mathrm{CN^-}$ tính là $-1$. Cho tổng bằng điện tích của phức chất rồi giải tìm $x$.`,
    },
    {
      type: "example",
      q: r`Cho muối $\mathrm{K_4[Fe(CN)_6]}$. Xác định cầu nội, cầu ngoại, số oxi hóa của sắt và số phối trí của sắt.`,
      steps: [
        r`Cầu ngoại là 4 ion $\mathrm{K^+}$, tổng điện tích $+4$. Vậy cầu nội là $\mathrm{[Fe(CN)_6]^{4-}}$.`,
        r`Gọi số oxi hóa của Fe là $x$. Mỗi phối tử $\mathrm{CN^-}$ mang điện tích $-1$.`,
        r`$x + 6 \cdot (-1) = -4$, suy ra $x = +2$.`,
        r`Có 6 phối tử $\mathrm{CN^-}$, mỗi phối tử tạo một liên kết với Fe, nên số phối trí là 6.`,
        r`Kết luận: nguyên tử trung tâm là $\mathrm{Fe^{2+}}$, số phối trí 6, phức chất có dạng bát diện.`,
      ],
    },
    {
      type: "example",
      q: r`Xác định số oxi hóa của nguyên tử trung tâm và số phối trí trong phức chất $\mathrm{[Cu(NH_3)_4(H_2O)_2]SO_4}$.`,
      steps: [
        r`Cầu ngoại là $\mathrm{SO_4^{2-}}$, nên cầu nội là $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$.`,
        r`$\mathrm{NH_3}$ và $\mathrm{H_2O}$ là phối tử trung hòa, tính là 0.`,
        r`Gọi số oxi hóa của Cu là $x$: $x + 4 \cdot 0 + 2 \cdot 0 = +2$, suy ra $x = +2$.`,
        r`Số phối tử: $4 + 2 = 6$, nên số phối trí của Cu là 6.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong phức chất $\mathrm{[Fe(CN)_6]^{4-}}$, nguyên tử trung tâm và phối tử lần lượt là`,
      options: [
        r`$\mathrm{Fe^{3+}}$ và $\mathrm{CN^-}$`,
        r`$\mathrm{Fe^{2+}}$ và $\mathrm{CN^-}$`,
        r`$\mathrm{CN^-}$ và $\mathrm{Fe^{2+}}$`,
        r`$\mathrm{Fe^{2+}}$ và $\mathrm{K^+}$`,
      ],
      answer: 1,
      explain: r`Gọi số oxi hóa của Fe là $x$: $x + 6 \cdot (-1) = -4$ nên $x = +2$. Ion kim loại $\mathrm{Fe^{2+}}$ là nguyên tử trung tâm, sáu ion $\mathrm{CN^-}$ bao quanh là phối tử.`,
    },
    {
      kind: "choice",
      q: r`Liên kết giữa phối tử $\mathrm{NH_3}$ và ion $\mathrm{Ag^+}$ trong phức chất $\mathrm{[Ag(NH_3)_2]^+}$ được hình thành do`,
      options: [
        r`nguyên tử N cho cặp electron chưa liên kết vào orbital trống của $\mathrm{Ag^+}$.`,
        r`ion $\mathrm{Ag^+}$ cho cặp electron vào orbital trống của nguyên tử N.`,
        r`lực hút tĩnh điện giữa hai ion trái dấu $\mathrm{Ag^+}$ và $\mathrm{NH_3^-}$.`,
        r`nguyên tử H của $\mathrm{NH_3}$ tạo liên kết hydrogen với $\mathrm{Ag^+}$.`,
      ],
      answer: 0,
      explain: r`Đây là liên kết cho – nhận. Nguyên tử N trong $\mathrm{NH_3}$ còn một cặp electron chưa liên kết; $\mathrm{Ag^+}$ có orbital trống để nhận. $\mathrm{NH_3}$ là phân tử trung hòa, không phải ion.`,
    },
    {
      kind: "choice",
      q: r`Phức chất nào sau đây có dạng hình học bát diện?`,
      options: [
        r`$\mathrm{[Zn(OH)_4]^{2-}}$`,
        r`$\mathrm{[PtCl_4]^{2-}}$`,
        r`$\mathrm{[Ag(NH_3)_2]^+}$`,
        r`$\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$`,
      ],
      answer: 3,
      explain: r`Dạng bát diện ứng với 6 phối tử quanh nguyên tử trung tâm. Chỉ $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$ có $4 + 2 = 6$ phối tử. Hai phức chất có 4 phối tử là tứ diện hoặc vuông phẳng; phức chất có 2 phối tử là đường thẳng.`,
    },
    {
      kind: "tf",
      q: r`Muối $\mathrm{[Co(NH_3)_6]Cl_3}$ tan trong nước và phân li hoàn toàn thành cầu nội và cầu ngoại: $\mathrm{[Co(NH_3)_6]Cl_3 \to [Co(NH_3)_6]^{3+} + 3Cl^-}$.`,
      statements: [
        {
          text: r`Số oxi hóa của cobalt trong phức chất là $+3$.`,
          answer: true,
          explain: r`Cầu ngoại là $\mathrm{3Cl^-}$ nên cầu nội mang điện tích $3+$. $\mathrm{NH_3}$ trung hòa, vậy $x + 6 \cdot 0 = +3$, $x = +3$.`,
        },
        {
          text: r`Số phối trí của cobalt là 9.`,
          answer: false,
          explain: r`Chỉ 6 phân tử $\mathrm{NH_3}$ trong ngoặc vuông liên kết trực tiếp với Co, nên số phối trí là 6. Ba ion $\mathrm{Cl^-}$ ở cầu ngoại không phải phối tử.`,
        },
        {
          text: r`$\mathrm{NH_3}$ làm phối tử được vì nguyên tử N còn một cặp electron chưa liên kết.`,
          answer: true,
          explain: r`Cặp electron chưa liên kết trên N được cho vào orbital trống của ion cobalt, tạo liên kết cho – nhận.`,
        },
        {
          text: r`Cho dung dịch chứa 0,01 mol muối này tác dụng với dung dịch $\mathrm{AgNO_3}$ dư thì thu được 0,03 mol kết tủa $\mathrm{AgCl}$.`,
          answer: true,
          explain: r`Mỗi mol muối phân li ra 3 mol $\mathrm{Cl^-}$ tự do ở cầu ngoại. 0,01 mol muối cho 0,03 mol $\mathrm{Cl^-}$, tạo 0,03 mol $\mathrm{AgCl}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Xác định số oxi hóa của chromium trong phức chất $\mathrm{[Cr(NH_3)_4Cl_2]Cl}$. (Chỉ ghi số, không ghi dấu $+$.)`,
      answer: "3",
      steps: [
        r`Cầu ngoại là 1 ion $\mathrm{Cl^-}$, nên cầu nội là $\mathrm{[Cr(NH_3)_4Cl_2]^+}$.`,
        r`Trong cầu nội: $\mathrm{NH_3}$ tính là 0, mỗi phối tử $\mathrm{Cl^-}$ tính là $-1$.`,
        r`$x + 4 \cdot 0 + 2 \cdot (-1) = +1$, suy ra $x = +3$.`,
        r`Số oxi hóa của chromium là $+3$. Đáp án: 3.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho các phức chất: $\mathrm{[Ag(NH_3)_2]^+}$, $\mathrm{[PtCl_4]^{2-}}$, $\mathrm{[Zn(OH)_4]^{2-}}$, $\mathrm{[Fe(CN)_6]^{4-}}$, $\mathrm{[Cu(H_2O)_6]^{2+}}$, $\mathrm{[Pt(NH_3)_2Cl_2]}$. Có bao nhiêu phức chất trong đó nguyên tử trung tâm có số phối trí bằng 4?`,
      answer: "3",
      steps: [
        r`Đếm số phối tử trong từng phức chất (mỗi phối tử ở đây tạo một liên kết).`,
        r`$\mathrm{[Ag(NH_3)_2]^+}$: 2. $\mathrm{[Fe(CN)_6]^{4-}}$ và $\mathrm{[Cu(H_2O)_6]^{2+}}$: 6.`,
        r`$\mathrm{[PtCl_4]^{2-}}$: 4. $\mathrm{[Zn(OH)_4]^{2-}}$: 4. $\mathrm{[Pt(NH_3)_2Cl_2]}$: $2 + 2 = 4$.`,
        r`Có 3 phức chất có số phối trí bằng 4.`,
      ],
    },
  ],
};
