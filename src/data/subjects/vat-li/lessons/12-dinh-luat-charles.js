// Vật lí 12, chương 2: Định luật Charles.
const r = String.raw;

export default {
  title: "Định luật Charles",
  goals: [
    r`Nêu được thế nào là quá trình đẳng áp và phát biểu được định luật Charles.`,
    r`Đọc được đồ thị $V$ theo $T$ và giải thích được vì sao từ đồ thị suy ra độ không tuyệt đối.`,
    r`Dùng được hệ thức $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$ với nhiệt độ tính theo kelvin.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Cho một quả bóng bay đã buộc kín vào ngăn mát tủ lạnh, một lúc sau quả bóng xẹp bớt. Lấy ra ngoài, nó lại căng như cũ. Lượng khí trong bóng không đổi, áp suất gần như không đổi, chỉ có nhiệt độ thay đổi và thể tích thay đổi theo.`,
    },
    { type: "heading", text: "Quá trình đẳng áp" },
    {
      type: "text",
      text: r`Quá trình biến đổi trạng thái của một lượng khí khi áp suất được giữ không đổi gọi là quá trình đẳng áp. Ví dụ: khí trong một xilanh đặt thẳng đứng có pit-tông di chuyển tự do. Khi đun nóng, khí đẩy pit-tông lên, còn áp suất khí luôn bằng áp suất bên ngoài cộng với áp suất do trọng lượng pit-tông gây ra.`,
    },
    { type: "heading", text: "Thí nghiệm" },
    {
      type: "text",
      text: r`Nhúng xilanh chứa khí vào một cốc nước, pit-tông di chuyển tự do. Thay đổi nhiệt độ của nước, chờ cho khí có cùng nhiệt độ với nước rồi đọc nhiệt độ $t$ và thể tích $V$. Một bộ số liệu có dạng như bảng dưới đây, trong đó nhiệt độ tuyệt đối $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$.`,
    },
    {
      type: "table",
      table: {
        head: ["Lần đo", "1", "2", "3", "4", "5"],
        rows: [
          [r`$t$ ($^\circ\mathrm{C}$)`, "7", "27", "47", "67", "87"],
          [r`$T$ ($\mathrm{K}$)`, "280", "300", "320", "340", "360"],
          [r`$V$ ($\mathrm{cm^3}$)`, "28", "30", "32", "34", "36"],
          [r`$\dfrac{V}{T}$ ($\mathrm{cm^3/K}$)`, "0,1", "0,1", "0,1", "0,1", "0,1"],
        ],
      },
    },
    {
      type: "text",
      text: r`Thể tích không tỉ lệ thuận với nhiệt độ Celsius: từ $7\ ^\circ\mathrm{C}$ lên $87\ ^\circ\mathrm{C}$ nhiệt độ gấp hơn $12$ lần nhưng thể tích chỉ tăng từ $28$ lên $36\ \mathrm{cm^3}$. Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối $T$: tỉ số $\dfrac{V}{T}$ không đổi.`,
    },
    {
      type: "key",
      title: "Định luật Charles",
      text: r`Khi áp suất của một khối lượng khí xác định được giữ không đổi thì thể tích của khí tỉ lệ thuận với nhiệt độ tuyệt đối của nó: $\dfrac{V}{T} = \text{hằng số}$. Với hai trạng thái của cùng một lượng khí ở cùng áp suất: $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$, trong đó $T$ tính theo kelvin, $T = t + 273$.`,
    },
    { type: "heading", text: "Đồ thị: đường đẳng áp" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="40" y1="170" x2="305" y2="170"/><path d="M307 170l-9 -4v8z" fill="currentColor"/><line x1="40" y1="170" x2="40" y2="8"/><path d="M40 6l-4 9h8z" fill="currentColor"/><line x1="102" y1="170" x2="102" y2="175"/><line x1="164" y1="170" x2="164" y2="175"/><line x1="226" y1="170" x2="226" y2="175"/><line x1="288" y1="170" x2="288" y2="175"/><line x1="35" y1="135" x2="40" y2="135"/><line x1="35" y1="100" x2="40" y2="100"/><line x1="35" y1="65" x2="40" y2="65"/><line x1="35" y1="30" x2="40" y2="30"/><line x1="40" y1="170" x2="213.6" y2="72" stroke-dasharray="6 4"/><line x1="213.6" y1="72" x2="275.6" y2="37" stroke-width="2"/><g fill="currentColor" stroke="none"><circle cx="213.6" cy="72" r="3.5"/><circle cx="226" cy="65" r="3.5"/><circle cx="238.4" cy="58" r="3.5"/><circle cx="250.8" cy="51" r="3.5"/><circle cx="263.2" cy="44" r="3.5"/></g><g stroke-width="1" stroke-dasharray="3 3"><line x1="40" y1="65" x2="226" y2="65"/><line x1="226" y1="65" x2="226" y2="170"/></g><g font-size="12" fill="currentColor" stroke="none"><text x="18" y="139">10</text><text x="18" y="104">20</text><text x="18" y="69">30</text><text x="18" y="34">40</text><text x="28" y="186">0</text><text x="92" y="188">100</text><text x="154" y="188">200</text><text x="216" y="188">300</text><text x="270" y="188">400</text><text x="266" y="160">T (K)</text><text x="48" y="14">V (cm³)</text></g></svg>`,
      caption: r`Các điểm đo trong bảng nằm trên một đường thẳng. Kéo dài đường này (nét đứt) thì nó đi qua gốc toạ độ.`,
    },
    {
      type: "text",
      text: r`Trong hệ toạ độ $(V, T)$, đường đẳng áp là một đường thẳng có đường kéo dài đi qua gốc toạ độ. Phần gần gốc toạ độ chỉ vẽ nét đứt, vì ở nhiệt độ rất thấp khí thực đã hoá lỏng và không còn tuân theo định luật nữa. Với cùng một lượng khí, áp suất càng nhỏ thì đường đẳng áp càng dốc.`,
    },
    { type: "heading", text: "Độ không tuyệt đối" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="40" y1="170" x2="305" y2="170"/><path d="M307 170l-9 -4v8z" fill="currentColor"/><line x1="223.8" y1="170" x2="223.8" y2="8"/><path d="M223.8 6l-4 9h8z" fill="currentColor"/><line x1="60" y1="170" x2="60" y2="175"/><line x1="103.8" y1="170" x2="103.8" y2="175"/><line x1="163.8" y1="170" x2="163.8" y2="175"/><line x1="283.8" y1="170" x2="283.8" y2="175"/><line x1="218.8" y1="135" x2="223.8" y2="135"/><line x1="218.8" y1="100" x2="223.8" y2="100"/><line x1="218.8" y1="65" x2="223.8" y2="65"/><line x1="218.8" y1="30" x2="223.8" y2="30"/><line x1="60" y1="170" x2="228" y2="72" stroke-dasharray="6 4"/><line x1="228" y1="72" x2="276" y2="44" stroke-width="2"/><g fill="currentColor" stroke="none"><circle cx="228" cy="72" r="3.5"/><circle cx="240" cy="65" r="3.5"/><circle cx="252" cy="58" r="3.5"/><circle cx="264" cy="51" r="3.5"/><circle cx="276" cy="44" r="3.5"/><circle cx="60" cy="170" r="3.5"/></g><g font-size="12" fill="currentColor" stroke="none"><text x="200" y="139">10</text><text x="200" y="104">20</text><text x="200" y="69">30</text><text x="200" y="34">40</text><text x="44" y="188">−273</text><text x="90" y="188">−200</text><text x="150" y="188">−100</text><text x="220" y="188">0</text><text x="274" y="188">100</text><text x="270" y="160">t (°C)</text><text x="232" y="14">V (cm³)</text></g></svg>`,
      caption: r`Cùng bộ số liệu, nhưng trục hoành là nhiệt độ Celsius. Đường kéo dài cắt trục hoành tại khoảng $-273\ ^\circ\mathrm{C}$.`,
    },
    {
      type: "text",
      text: r`Vẽ $V$ theo nhiệt độ Celsius $t$, ta vẫn được một đường thẳng nhưng không đi qua gốc toạ độ. Kéo dài về phía nhiệt độ thấp, đường này cắt trục hoành tại khoảng $-273\ ^\circ\mathrm{C}$, dù làm thí nghiệm với khí nào hay áp suất nào. Tại đó thể tích khí lí tưởng bằng $0$, và thể tích không thể âm nên không thể có nhiệt độ thấp hơn. Nhiệt độ này (chính xác là $-273{,}15\ ^\circ\mathrm{C}$) gọi là độ không tuyệt đối, được chọn làm $0\ \mathrm{K}$ của thang nhiệt độ Kelvin.`,
    },
    {
      type: "example",
      q: r`Một lượng khí có thể tích $2{,}4$ lít ở $27\ ^\circ\mathrm{C}$. Đun nóng đẳng áp đến $127\ ^\circ\mathrm{C}$. Tính thể tích khí khi đó.`,
      steps: [
        r`Đổi nhiệt độ sang kelvin: $T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 127 + 273 = 400\ \mathrm{K}$.`,
        r`Áp suất không đổi nên $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.`,
        r`Suy ra $V_2 = V_1 \cdot \dfrac{T_2}{T_1} = 2{,}4 \cdot \dfrac{400}{300}$.`,
        r`Kết quả: $V_2 = 3{,}2$ lít.`,
      ],
    },
    {
      type: "example",
      q: r`Khí trong một xilanh có pit-tông di chuyển tự do, thể tích $300\ \mathrm{cm^3}$ ở $17\ ^\circ\mathrm{C}$. Phải đun khí đến bao nhiêu độ C để thể tích tăng thêm $60\ \mathrm{cm^3}$?`,
      steps: [
        r`Pit-tông tự do nên áp suất không đổi: đây là quá trình đẳng áp.`,
        r`$T_1 = 17 + 273 = 290\ \mathrm{K}$, $V_1 = 300\ \mathrm{cm^3}$, $V_2 = 300 + 60 = 360\ \mathrm{cm^3}$.`,
        r`$T_2 = T_1 \cdot \dfrac{V_2}{V_1} = 290 \cdot \dfrac{360}{300} = 348\ \mathrm{K}$.`,
        r`Đổi về độ C: $t_2 = 348 - 273 = 75\ ^\circ\mathrm{C}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Quá trình đẳng áp là quá trình biến đổi trạng thái khi áp suất không đổi. Định luật Charles: với một lượng khí xác định ở áp suất không đổi, $\dfrac{V}{T} = \text{hằng số}$, tức $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$. Nhiệt độ phải tính theo kelvin: $T = t + 273$. Đường đẳng áp trong hệ $(V, T)$ là đường thẳng có đường kéo dài đi qua gốc toạ độ. Độ không tuyệt đối là $0\ \mathrm{K}$, ứng với khoảng $-273\ ^\circ\mathrm{C}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: thay thẳng nhiệt độ Celsius vào công thức. Luôn đổi sang kelvin trước khi tính.`,
        r`Lỗi hay gặp: đề cho "thể tích tăng thêm" hoặc "nhiệt độ tăng thêm" mà lại coi đó là giá trị lúc sau. Tăng thêm $60\ \mathrm{cm^3}$ nghĩa là $V_2 = V_1 + 60$.`,
        r`Lỗi hay gặp: đổi độ tăng nhiệt độ. Nhiệt độ tăng thêm $50\ ^\circ\mathrm{C}$ cũng là tăng thêm $50\ \mathrm{K}$, không cộng $273$ vào độ tăng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ toạ độ $(V, T)$ với $T$ là nhiệt độ tuyệt đối, đường đẳng áp của một lượng khí lí tưởng xác định là`,
      options: [
        r`một nhánh hypebol.`,
        r`một đường thẳng có đường kéo dài đi qua gốc toạ độ.`,
        r`một đường thẳng song song với trục $T$.`,
        r`một đường thẳng song song với trục $V$.`,
      ],
      answer: 1,
      explain: r`Khi áp suất không đổi, $V$ tỉ lệ thuận với $T$ nên đồ thị là đường thẳng có đường kéo dài đi qua gốc toạ độ. Đường song song với trục $T$ là đường đẳng tích, đường song song với trục $V$ là đường đẳng nhiệt.`,
    },
    {
      kind: "choice",
      q: r`Một lượng khí có thể tích $6{,}0$ lít ở $27\ ^\circ\mathrm{C}$. Đun nóng đẳng áp lượng khí này đến $77\ ^\circ\mathrm{C}$ thì thể tích của nó xấp xỉ bằng`,
      options: [r`$17{,}1$ lít.`, r`$5{,}1$ lít.`, r`$7{,}0$ lít.`, r`$2{,}1$ lít.`],
      answer: 2,
      steps: [
        r`Đổi sang kelvin: $T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 77 + 273 = 350\ \mathrm{K}$.`,
        r`Đẳng áp: $V_2 = V_1 \cdot \dfrac{T_2}{T_1} = 6{,}0 \cdot \dfrac{350}{300}$.`,
        r`$V_2 = 7{,}0$ lít. Nếu quên đổi sang kelvin sẽ ra $17{,}1$ lít, là kết quả sai.`,
      ],
    },
    {
      kind: "choice",
      q: r`Làm thí nghiệm đẳng áp với một lượng khí rồi vẽ đồ thị thể tích $V$ theo nhiệt độ Celsius $t$. Kéo dài đồ thị về phía nhiệt độ thấp thì nó cắt trục $t$ tại giá trị xấp xỉ bằng`,
      options: [r`$-273\ ^\circ\mathrm{C}$.`, r`$0\ ^\circ\mathrm{C}$.`, r`$273\ ^\circ\mathrm{C}$.`, r`$-100\ ^\circ\mathrm{C}$.`],
      answer: 0,
      explain: r`$V$ tỉ lệ thuận với $T = t + 273$, nên $V = 0$ khi $t = -273\ ^\circ\mathrm{C}$. Đây là độ không tuyệt đối, ứng với $0\ \mathrm{K}$.`,
    },
    {
      kind: "tf",
      q: r`Khí được nhốt trong một xilanh đặt thẳng đứng, pit-tông nhẹ di chuyển tự do không ma sát. Ở $17\ ^\circ\mathrm{C}$ thể tích khí là $58\ \mathrm{cm^3}$. Người ta đun nóng chậm khí trong xilanh. Lấy $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$.`,
      statements: [
        {
          text: r`Trong khi đun, áp suất của khí trong xilanh không đổi.`,
          answer: true,
          explain: r`Pit-tông di chuyển tự do nên áp suất khí bên trong luôn cân bằng với áp suất bên ngoài (và trọng lượng pit-tông), các yếu tố này không đổi. Đây là quá trình đẳng áp.`,
        },
        {
          text: r`Khi nhiệt độ khí là $46\ ^\circ\mathrm{C}$ thì thể tích khí là $63{,}8\ \mathrm{cm^3}$.`,
          answer: true,
          steps: [
            r`$T_1 = 17 + 273 = 290\ \mathrm{K}$, $T_2 = 46 + 273 = 319\ \mathrm{K}$.`,
            r`$V_2 = V_1 \cdot \dfrac{T_2}{T_1} = 58 \cdot \dfrac{319}{290}$.`,
            r`$V_2 = 63{,}8\ \mathrm{cm^3}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Khi nhiệt độ tăng từ $17\ ^\circ\mathrm{C}$ lên $34\ ^\circ\mathrm{C}$ thì thể tích khí tăng gấp đôi.`,
          answer: false,
          steps: [
            r`Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối, không phải nhiệt độ Celsius.`,
            r`$T_1 = 290\ \mathrm{K}$, $T_2 = 34 + 273 = 307\ \mathrm{K}$.`,
            r`$\dfrac{V_2}{V_1} = \dfrac{307}{290} \approx 1{,}06$, thể tích chỉ tăng khoảng $6\%$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Để thể tích khí tăng lên $1{,}5$ lần so với lúc đầu, cần đun khí đến $162\ ^\circ\mathrm{C}$.`,
          answer: true,
          steps: [
            r`Đẳng áp: $\dfrac{T_2}{T_1} = \dfrac{V_2}{V_1} = 1{,}5$.`,
            r`$T_2 = 1{,}5 \cdot 290 = 435\ \mathrm{K}$.`,
            r`$t_2 = 435 - 273 = 162\ ^\circ\mathrm{C}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quả bóng bay buộc kín có thể tích $3{,}0$ lít ở nhiệt độ phòng $27\ ^\circ\mathrm{C}$. Cho quả bóng vào ngăn mát tủ lạnh có nhiệt độ $3\ ^\circ\mathrm{C}$. Coi áp suất khí trong bóng không đổi. Khi khí trong bóng có cùng nhiệt độ với ngăn mát, thể tích quả bóng là bao nhiêu lít (làm tròn đến hàng phần trăm)?`,
      answer: "2,76",
      steps: [
        r`Đổi sang kelvin: $T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 3 + 273 = 276\ \mathrm{K}$.`,
        r`Đẳng áp: $V_2 = V_1 \cdot \dfrac{T_2}{T_1} = 3{,}0 \cdot \dfrac{276}{300}$.`,
        r`Kết quả: $V_2 = 2{,}76$ lít.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nhiệt kế khí gồm một bình cầu nối với một ống thuỷ tinh nhỏ nằm ngang có tiết diện $0{,}5\ \mathrm{cm^2}$. Trong ống có một giọt thuỷ ngân ngăn khí trong bình với không khí bên ngoài. Ở $27\ ^\circ\mathrm{C}$, thể tích khí bị nhốt là $150\ \mathrm{cm^3}$. Khi nhiệt độ tăng lên $37\ ^\circ\mathrm{C}$, giọt thuỷ ngân dịch chuyển một đoạn bao nhiêu cm? Coi áp suất bên ngoài không đổi và bỏ qua sự nở của bình.`,
      answer: "10",
      steps: [
        r`Ống nằm ngang, giọt thuỷ ngân di chuyển tự do nên áp suất khí không đổi: quá trình đẳng áp.`,
        r`$T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 37 + 273 = 310\ \mathrm{K}$.`,
        r`$V_2 = V_1 \cdot \dfrac{T_2}{T_1} = 150 \cdot \dfrac{310}{300} = 155\ \mathrm{cm^3}$.`,
        r`Thể tích tăng thêm: $\Delta V = 155 - 150 = 5\ \mathrm{cm^3}$.`,
        r`Đoạn dịch chuyển: $\dfrac{\Delta V}{S} = \dfrac{5}{0{,}5} = 10\ \mathrm{cm}$.`,
      ],
    },
  ],
};
