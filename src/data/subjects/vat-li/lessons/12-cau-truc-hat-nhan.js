// Vật lí 12, chương 4: Cấu trúc hạt nhân.
const r = String.raw;

export default {
  title: "Cấu trúc hạt nhân",
  goals: [
    r`Mô tả được thí nghiệm tán xạ hạt $\alpha$ của Rutherford và mô hình nguyên tử có hạt nhân.`,
    r`Đọc được kí hiệu $^A_Z\mathrm{X}$: tìm số proton, số neutron, số nucleon của một hạt nhân.`,
    r`Nhận biết được đồng vị, dùng được đơn vị $\mathrm{amu}$ và ước lượng được bán kính hạt nhân.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Nếu phóng to một nguyên tử lên bằng cả sân bóng đá thì hạt nhân của nó chỉ nhỏ như một hạt đậu đặt giữa sân. Vậy mà hạt đậu ấy chứa gần như toàn bộ khối lượng của nguyên tử. Làm sao người ta biết được điều đó khi không ai nhìn thấy nguyên tử?`,
    },
    { type: "heading", text: r`Thí nghiệm tán xạ hạt $\alpha$ của Rutherford` },
    {
      type: "text",
      text: r`Năm 1909, nhóm của Rutherford bắn một chùm hạt $\alpha$ (hạt mang điện dương, chuyển động rất nhanh) vào một lá vàng rất mỏng. Xung quanh lá vàng đặt màn huỳnh quang: mỗi hạt $\alpha$ đập vào màn tạo ra một chấm sáng, nhờ đó biết hạt bay theo hướng nào.`,
    },
    {
      type: "list",
      items: [
        r`Hầu hết hạt $\alpha$ đi thẳng qua lá vàng, gần như không đổi hướng.`,
        r`Một số ít hạt bị lệch khỏi hướng ban đầu.`,
        r`Rất ít hạt (cỡ một hạt trong vài nghìn hạt) bị lệch góc lớn hơn $90^\circ$, có hạt bật ngược trở lại.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg"><defs><marker id="cthn-m" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#cthn-m)"><path d="M20 24H320"/><path d="M20 66H140Q200 64 320 48"/><path d="M20 91H150Q188 89 226 34"/><path d="M20 100H172"/><path d="M172 106H70"/><path d="M20 128H140Q200 130 320 160"/><path d="M20 172H320"/></g><path d="M172 100Q180 103 172 106" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="200" cy="100" r="6" fill="#38b6ff" stroke="currentColor" stroke-width="1.5"/><text x="200" y="124" font-size="13" text-anchor="middle" fill="currentColor">hạt nhân (+)</text><text x="20" y="14" font-size="13" fill="currentColor">chùm hạt α</text><text x="250" y="190" font-size="12" text-anchor="middle" fill="currentColor">đi xa hạt nhân: gần như đi thẳng</text><text x="236" y="44" font-size="12" fill="currentColor">lệch mạnh</text><text x="72" y="120" font-size="12" fill="currentColor">bật ngược lại</text></svg>`,
      caption: r`Hạt α đi càng gần hạt nhân thì bị đẩy lệch càng mạnh. Hạt bay gần như trúng hạt nhân sẽ bật ngược lại.`,
    },
    {
      type: "text",
      text: r`Rutherford giải thích: hạt $\alpha$ mang điện dương chỉ bị bật ngược lại khi nó gặp một vật mang điện dương, nặng hơn nó nhiều và rất nhỏ. Vì đa số hạt đi thẳng nên phần lớn nguyên tử là khoảng trống.`,
    },
    {
      type: "key",
      title: "Mô hình nguyên tử của Rutherford",
      text: r`Nguyên tử gồm một hạt nhân rất nhỏ ở giữa, mang điện dương và chứa gần như toàn bộ khối lượng nguyên tử. Các electron mang điện âm chuyển động xung quanh hạt nhân. Kích thước hạt nhân cỡ $10^{-15}\ \mathrm{m}$ đến $10^{-14}\ \mathrm{m}$, nhỏ hơn kích thước nguyên tử (cỡ $10^{-10}\ \mathrm{m}$) hàng chục nghìn lần.`,
    },
    { type: "heading", text: r`Nucleon và kí hiệu hạt nhân` },
    {
      type: "text",
      text: r`Hạt nhân được tạo thành từ hai loại hạt: proton (p) mang điện tích $+e$ và neutron (n) không mang điện. Hai loại hạt này gọi chung là nucleon. Ở đây $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$ là điện tích nguyên tố.`,
    },
    {
      type: "key",
      title: r`Kí hiệu hạt nhân $^A_Z\mathrm{X}$`,
      text: r`$\mathrm{X}$ là kí hiệu hoá học của nguyên tố. $Z$ là số proton (cũng là số thứ tự của nguyên tố trong bảng tuần hoàn). $A$ là số nucleon (còn gọi là số khối). Số neutron là $N = A - Z$. Điện tích của hạt nhân là $+Ze$.`,
    },
    {
      type: "example",
      q: r`Hạt nhân sắt có kí hiệu $^{56}_{26}\mathrm{Fe}$. Tìm số proton, số neutron, số nucleon và điện tích của hạt nhân này. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$.`,
      steps: [
        r`Số ở dưới là $Z = 26$: hạt nhân có 26 proton.`,
        r`Số ở trên là $A = 56$: hạt nhân có 56 nucleon.`,
        r`Số neutron: $N = A - Z = 56 - 26 = 30$.`,
        r`Điện tích hạt nhân: $q = +Ze = 26 \cdot 1{,}6 \cdot 10^{-19} = 4{,}16 \cdot 10^{-18}\ \mathrm{C}$.`,
      ],
    },
    { type: "heading", text: "Đồng vị" },
    {
      type: "key",
      title: "Đồng vị",
      text: r`Đồng vị là những hạt nhân có cùng số proton $Z$ nhưng khác số neutron $N$, nên khác số nucleon $A$. Các đồng vị thuộc cùng một nguyên tố hoá học.`,
    },
    {
      type: "text",
      text: r`Ví dụ, hydrogen có ba đồng vị: $^1_1\mathrm{H}$ (hydrogen thường), $^2_1\mathrm{H}$ (deuterium, kí hiệu D) và $^3_1\mathrm{H}$ (tritium, kí hiệu T). Cả ba đều có 1 proton, nhưng lần lượt có 0, 1 và 2 neutron. Carbon trong tự nhiên chủ yếu là $^{12}_{6}\mathrm{C}$, kèm một lượng nhỏ $^{13}_{6}\mathrm{C}$ và rất ít $^{14}_{6}\mathrm{C}$.`,
    },
    { type: "heading", text: "Khối lượng và kích thước hạt nhân" },
    {
      type: "key",
      title: "Đơn vị khối lượng nguyên tử",
      text: r`Khối lượng của hạt nhân rất nhỏ nên người ta dùng đơn vị khối lượng nguyên tử, kí hiệu $\mathrm{amu}$ (hoặc u). $1\ \mathrm{amu}$ bằng $\dfrac{1}{12}$ khối lượng của một nguyên tử $^{12}_{6}\mathrm{C}$: $1\ \mathrm{amu} \approx 1{,}66054 \cdot 10^{-27}\ \mathrm{kg}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Hạt", "Điện tích", r`Khối lượng ($\mathrm{amu}$)`],
        rows: [
          ["Proton", r`$+e$`, r`$1{,}00728$`],
          ["Neutron", r`$0$`, r`$1{,}00866$`],
          ["Electron", r`$-e$`, r`$0{,}00055$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Mỗi nucleon nặng xấp xỉ $1\ \mathrm{amu}$, nên hạt nhân có $A$ nucleon nặng xấp xỉ $A\ \mathrm{amu}$. Electron nhẹ hơn nucleon khoảng 1 800 lần, vì thế khối lượng nguyên tử gần như bằng khối lượng hạt nhân.`,
    },
    {
      type: "key",
      title: "Bán kính hạt nhân",
      text: r`Có thể coi hạt nhân là một quả cầu bán kính $R \approx 1{,}2 \cdot 10^{-15} \cdot A^{1/3}\ \mathrm{m}$, với $A$ là số nucleon. Hạt nhân càng nhiều nucleon thì càng lớn, nhưng bán kính chỉ tăng theo căn bậc ba của $A$.`,
    },
    {
      type: "example",
      q: r`Ước lượng bán kính của hạt nhân nhôm $^{27}_{13}\mathrm{Al}$ theo công thức $R = 1{,}2 \cdot 10^{-15} \cdot A^{1/3}\ \mathrm{m}$. Bán kính nguyên tử nhôm khoảng $1{,}4 \cdot 10^{-10}\ \mathrm{m}$, lớn gấp bao nhiêu lần bán kính hạt nhân?`,
      steps: [
        r`Số nucleon: $A = 27$, nên $A^{1/3} = \sqrt[3]{27} = 3$.`,
        r`Bán kính hạt nhân: $R = 1{,}2 \cdot 10^{-15} \cdot 3 = 3{,}6 \cdot 10^{-15}\ \mathrm{m}$.`,
        r`Tỉ số: $\dfrac{1{,}4 \cdot 10^{-10}}{3{,}6 \cdot 10^{-15}} \approx 3{,}9 \cdot 10^{4}$.`,
        r`Vậy bán kính hạt nhân nhôm khoảng $3{,}6 \cdot 10^{-15}\ \mathrm{m}$, nhỏ hơn bán kính nguyên tử gần 40 000 lần.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Thí nghiệm tán xạ hạt $\alpha$ cho thấy nguyên tử có hạt nhân rất nhỏ, mang điện dương, chứa gần hết khối lượng nguyên tử. Hạt nhân $^A_Z\mathrm{X}$ có $Z$ proton và $N = A - Z$ neutron, điện tích $+Ze$. Đồng vị là các hạt nhân cùng $Z$, khác $N$. $1\ \mathrm{amu}$ bằng $\dfrac{1}{12}$ khối lượng nguyên tử $^{12}_{6}\mathrm{C}$. Bán kính hạt nhân cỡ $10^{-15}\ \mathrm{m}$, tính gần đúng bằng $R = 1{,}2 \cdot 10^{-15} \cdot A^{1/3}\ \mathrm{m}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: lấy số ở trên ($A$) làm số neutron. Số neutron phải là $A - Z$.`,
        r`Lỗi hay gặp: cho rằng các đồng vị có cùng số nucleon. Đồng vị cùng số proton, khác số nucleon.`,
        r`Lỗi hay gặp: nghĩ rằng hạt $\alpha$ bị bật lại do va vào electron. Electron quá nhẹ, không làm hạt $\alpha$ đổi hướng đáng kể.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong thí nghiệm bắn chùm hạt $\alpha$ vào lá vàng mỏng, có một số rất ít hạt $\alpha$ bị bật ngược trở lại. Kết quả này cho thấy điều gì về nguyên tử?`,
      options: [
        r`Điện tích dương phân bố đều trong toàn bộ thể tích nguyên tử.`,
        r`Electron trong nguyên tử có khối lượng lớn hơn hạt $\alpha$.`,
        r`Điện tích dương và gần hết khối lượng tập trung ở một vùng rất nhỏ.`,
        r`Nguyên tử là một khối cầu đặc, không có khoảng trống bên trong.`,
      ],
      answer: 2,
      explain: r`Hạt $\alpha$ chỉ bật ngược lại khi gặp một vật mang điện dương, nặng và rất nhỏ: đó là hạt nhân. Rất ít hạt bật lại vì hạt nhân rất nhỏ, đa số hạt $\alpha$ đi qua khoảng trống của nguyên tử.`,
    },
    {
      kind: "choice",
      q: r`Hạt nhân uranium $^{238}_{92}\mathrm{U}$ có bao nhiêu neutron?`,
      options: [r`$92$`, r`$146$`, r`$238$`, r`$330$`],
      answer: 1,
      steps: [r`$Z = 92$ là số proton, $A = 238$ là số nucleon.`, r`Số neutron: $N = A - Z = 238 - 92 = 146$.`, r`Vậy hạt nhân có 146 neutron.`],
    },
    {
      kind: "tf",
      q: r`Chlorine trong tự nhiên gồm hai loại hạt nhân bền là $^{35}_{17}\mathrm{Cl}$ và $^{37}_{17}\mathrm{Cl}$.`,
      statements: [
        { text: r`Hai hạt nhân này là đồng vị của nhau.`, answer: true, explain: r`Chúng có cùng số proton $Z = 17$ và khác số nucleon.` },
        { text: r`Hai hạt nhân này có cùng số neutron.`, answer: false, explain: r`Số neutron lần lượt là $35 - 17 = 18$ và $37 - 17 = 20$.` },
        { text: r`Hạt nhân $^{37}_{17}\mathrm{Cl}$ có điện tích lớn hơn hạt nhân $^{35}_{17}\mathrm{Cl}$.`, answer: false, explain: r`Điện tích hạt nhân là $+Ze$. Cả hai đều có $Z = 17$ nên điện tích bằng nhau, đều là $+17e$.` },
        { text: r`Hạt nhân $^{37}_{17}\mathrm{Cl}$ nặng hơn hạt nhân $^{35}_{17}\mathrm{Cl}$ khoảng $2\ \mathrm{amu}$.`, answer: true, explain: r`Nó nhiều hơn 2 neutron, mỗi neutron nặng xấp xỉ $1\ \mathrm{amu}$.` },
      ],
    },
    {
      kind: "choice",
      q: r`Coi bán kính hạt nhân tính theo công thức $R = 1{,}2 \cdot 10^{-15} \cdot A^{1/3}\ \mathrm{m}$. Bán kính của hạt nhân $^{216}_{84}\mathrm{Po}$ lớn gấp bao nhiêu lần bán kính của hạt nhân $^{27}_{13}\mathrm{Al}$?`,
      options: [r`$8$ lần`, r`$2{,}83$ lần`, r`$4$ lần`, r`$2$ lần`],
      answer: 3,
      steps: [
        r`Bán kính tỉ lệ với $A^{1/3}$ nên $\dfrac{R_\mathrm{Po}}{R_\mathrm{Al}} = \left(\dfrac{216}{27}\right)^{1/3}$.`,
        r`$\dfrac{216}{27} = 8$ và $\sqrt[3]{8} = 2$.`,
        r`Vậy bán kính hạt nhân Po-216 lớn gấp 2 lần. Số nucleon gấp 8 lần nhưng bán kính chỉ gấp 2 lần.`,
      ],
    },
    {
      kind: "short",
      q: r`Bán kính hạt nhân tính gần đúng theo công thức $R = 1{,}2 \cdot 10^{-15} \cdot A^{1/3}\ \mathrm{m}$. Bán kính của hạt nhân $^{125}_{52}\mathrm{Te}$ là $x \cdot 10^{-15}\ \mathrm{m}$. Tìm $x$.`,
      answer: "6",
      steps: [r`$A = 125$ nên $A^{1/3} = \sqrt[3]{125} = 5$.`, r`$R = 1{,}2 \cdot 10^{-15} \cdot 5 = 6 \cdot 10^{-15}\ \mathrm{m}$.`, r`Vậy $x = 6$.`],
    },
    {
      kind: "short",
      q: r`Một mẫu chứa $11{,}9\ \mathrm{g}$ uranium $^{238}_{92}\mathrm{U}$ nguyên chất. Lấy khối lượng mol của $^{238}_{92}\mathrm{U}$ là $238\ \mathrm{g/mol}$ và $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$. Tổng số neutron trong các hạt nhân của mẫu là $x \cdot 10^{24}$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "4,4",
      steps: [
        r`Số mol: $n = \dfrac{11{,}9}{238} = 0{,}05\ \mathrm{mol}$.`,
        r`Số hạt nhân: $0{,}05 \cdot 6{,}02 \cdot 10^{23} = 3{,}01 \cdot 10^{22}$.`,
        r`Mỗi hạt nhân có $238 - 92 = 146$ neutron.`,
        r`Tổng số neutron: $3{,}01 \cdot 10^{22} \cdot 146 \approx 4{,}39 \cdot 10^{24}$.`,
        r`Làm tròn: $x = 4{,}4$.`,
      ],
    },
  ],
};
