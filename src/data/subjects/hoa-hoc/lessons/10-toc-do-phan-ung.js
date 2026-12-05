// Hóa học 10, chương 6: Tốc độ phản ứng, tốc độ trung bình; định luật tác dụng khối lượng và hằng số tốc độ phản ứng.
const r = String.raw;

const NONG_DO = `<svg viewBox="0 0 320 200" font-family="sans-serif" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1.2"><path d="M45 15 V165 H305"/></g><g fill="currentColor"><path d="M45 8 L40 20 L50 20 Z"/><path d="M312 165 L300 160 L300 170 Z"/><text x="52" y="16">Nồng độ (M)</text><text x="300" y="185" text-anchor="end">Thời gian</text><text x="40" y="169" text-anchor="end">0</text></g><path d="M45 30 C90 85 140 120 290 140" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M45 165 C90 110 140 75 290 55" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 4" fill="none"/><g fill="currentColor"><text x="215" y="125">Chất phản ứng</text><text x="215" y="50">Sản phẩm</text></g></svg>`;

export default {
  title: "Tốc độ phản ứng và định luật tác dụng khối lượng",
  goals: [
    r`Nêu được khái niệm tốc độ phản ứng và tính được tốc độ trung bình của phản ứng theo nồng độ của một chất.`,
    r`Viết được biểu thức của định luật tác dụng khối lượng cho phản ứng đơn giản và nêu được ý nghĩa của hằng số tốc độ $k$.`,
    r`Dự đoán được tốc độ phản ứng thay đổi bao nhiêu lần khi nồng độ các chất thay đổi.`,
  ],
  blocks: [
    { type: "heading", text: "Phản ứng nhanh, phản ứng chậm" },
    {
      type: "text",
      text: r`Có phản ứng xảy ra gần như tức thì, như pháo hoa nổ hay dung dịch $\mathrm{AgNO_3}$ gặp dung dịch $\mathrm{NaCl}$ tạo kết tủa trắng ngay. Có phản ứng diễn ra trong nhiều ngày, nhiều năm, như đinh sắt bị gỉ hay thực phẩm bị ôi. Để so sánh nhanh chậm, người ta dùng đại lượng tốc độ phản ứng.`,
    },
    {
      type: "key",
      title: "Tốc độ phản ứng",
      text: r`Tốc độ phản ứng là đại lượng đặc trưng cho sự thay đổi nồng độ của chất phản ứng hoặc sản phẩm trong một đơn vị thời gian. Đơn vị thường dùng: $\mathrm{mol/(L \cdot s)}$, viết gọn là M/s (cũng có thể dùng phút, giờ thay cho giây).`,
    },
    {
      type: "figure",
      svg: NONG_DO,
      caption: "Trong quá trình phản ứng, nồng độ chất phản ứng giảm dần, nồng độ sản phẩm tăng dần. Đường cong thoải dần vì phản ứng chậm lại.",
    },
    { type: "heading", text: "Tốc độ trung bình của phản ứng" },
    {
      type: "text",
      text: r`Tốc độ trung bình là tốc độ tính trong một khoảng thời gian $\Delta t$. Với chất phản ứng, nồng độ giảm nên $\Delta C < 0$, phải thêm dấu trừ để tốc độ là số dương. Chia thêm cho hệ số của chất trong phương trình để dùng chất nào cũng ra cùng một tốc độ.`,
    },
    {
      type: "key",
      title: "Công thức tốc độ trung bình",
      text: r`Với phản ứng $a\mathrm{A} + b\mathrm{B} \to m\mathrm{M} + n\mathrm{N}$: $\bar{v} = -\dfrac{\Delta C_\mathrm{A}}{a\,\Delta t} = -\dfrac{\Delta C_\mathrm{B}}{b\,\Delta t} = \dfrac{\Delta C_\mathrm{M}}{m\,\Delta t} = \dfrac{\Delta C_\mathrm{N}}{n\,\Delta t}$, trong đó $\Delta C = C_2 - C_1$ là nồng độ lúc sau trừ nồng độ lúc đầu, $\Delta t = t_2 - t_1$.`,
    },
    {
      type: "example",
      q: r`Cho phản ứng phân hủy hydrogen peroxide (xúc tác $\mathrm{MnO_2}$): $\mathrm{2H_2O_2 \to 2H_2O + O_2}$. Nồng độ $\mathrm{H_2O_2}$ giảm từ $0{,}80$ M xuống $0{,}50$ M sau $60$ giây. Tính tốc độ trung bình của phản ứng trong khoảng thời gian này.`,
      steps: [
        r`$\Delta C_{\mathrm{H_2O_2}} = 0{,}50 - 0{,}80 = -0{,}30$ M; $\Delta t = 60$ s.`,
        r`Hệ số của $\mathrm{H_2O_2}$ trong phương trình là $2$.`,
        r`$\bar{v} = -\dfrac{-0{,}30}{2 \times 60} = 0{,}0025$ M/s.`,
        r`Tốc độ trung bình của phản ứng là $2{,}5 \cdot 10^{-3}\ \mathrm{mol/(L \cdot s)}$. Đây cũng là tốc độ tạo thành $\mathrm{O_2}$ (hệ số $1$), còn $\mathrm{H_2O_2}$ mất đi nhanh gấp đôi.`,
      ],
    },
    { type: "heading", text: "Định luật tác dụng khối lượng" },
    {
      type: "text",
      text: r`Năm 1864, hai nhà khoa học Na Uy Guldberg và Waage nhận ra rằng tốc độ phản ứng phụ thuộc vào nồng độ các chất phản ứng: nồng độ càng lớn, các hạt càng dễ va chạm nhau, phản ứng càng nhanh.`,
    },
    {
      type: "key",
      title: "Định luật tác dụng khối lượng",
      text: r`Ở nhiệt độ không đổi, tốc độ của phản ứng tỉ lệ với tích nồng độ các chất phản ứng, mỗi nồng độ có số mũ thích hợp. Với phản ứng đơn giản $a\mathrm{A} + b\mathrm{B} \to$ sản phẩm: $v = k \cdot C_\mathrm{A}^{\,a} \cdot C_\mathrm{B}^{\,b}$. Ở đây $v$ là tốc độ tại một thời điểm (tốc độ tức thời), số mũ bằng đúng hệ số của chất trong phương trình.`,
    },
    {
      type: "list",
      items: [
        r`$k$ là hằng số tốc độ phản ứng. Khi $C_\mathrm{A} = C_\mathrm{B} = 1$ M thì $v = k$, nên $k$ còn gọi là tốc độ riêng của phản ứng.`,
        r`$k$ phụ thuộc vào bản chất của phản ứng và nhiệt độ (dùng chất xúc tác cũng làm $k$ thay đổi); $k$ không phụ thuộc vào nồng độ.`,
        r`Lấy số mũ bằng hệ số chỉ đúng với phản ứng đơn giản (xảy ra qua một bước). Trong các bài tập, đề bài sẽ cho biết phản ứng là đơn giản.`,
        r`Vì nồng độ chất phản ứng giảm dần, tốc độ phản ứng thường giảm dần theo thời gian.`,
      ],
    },
    {
      type: "example",
      q: r`Cho phản ứng đơn giản $\mathrm{2A(g) + B(g) \to C(g)}$. Tốc độ phản ứng thay đổi thế nào khi (a) nồng độ A tăng gấp $3$ lần, nồng độ B giữ nguyên; (b) nồng độ của cả A và B đều tăng gấp đôi?`,
      steps: [
        r`Theo định luật tác dụng khối lượng: $v = k \cdot C_\mathrm{A}^{2} \cdot C_\mathrm{B}$.`,
        r`(a) Thay $C_\mathrm{A}$ bằng $3C_\mathrm{A}$: $v' = k \cdot (3C_\mathrm{A})^2 \cdot C_\mathrm{B} = 9v$. Tốc độ tăng $9$ lần.`,
        r`(b) Thay $C_\mathrm{A}$ bằng $2C_\mathrm{A}$, $C_\mathrm{B}$ bằng $2C_\mathrm{B}$: $v' = k \cdot (2C_\mathrm{A})^2 \cdot 2C_\mathrm{B} = 8v$.`,
        r`Vậy tốc độ tăng $9$ lần ở trường hợp (a) và $8$ lần ở trường hợp (b).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho phản ứng $\mathrm{N_2(g) + 3H_2(g) \to 2NH_3(g)}$. Biểu thức nào sau đây là tốc độ trung bình của phản ứng?`,
      options: [
        r`$\bar{v} = -\dfrac{\Delta C_{\mathrm{H_2}}}{3\,\Delta t} = \dfrac{\Delta C_{\mathrm{NH_3}}}{2\,\Delta t}$`,
        r`$\bar{v} = \dfrac{\Delta C_{\mathrm{H_2}}}{3\,\Delta t} = \dfrac{\Delta C_{\mathrm{NH_3}}}{2\,\Delta t}$`,
        r`$\bar{v} = -\dfrac{3\,\Delta C_{\mathrm{H_2}}}{\Delta t} = \dfrac{2\,\Delta C_{\mathrm{NH_3}}}{\Delta t}$`,
        r`$\bar{v} = -\dfrac{\Delta C_{\mathrm{N_2}}}{\Delta t} = -\dfrac{\Delta C_{\mathrm{NH_3}}}{2\,\Delta t}$`,
      ],
      answer: 0,
      explain: r`Chất phản ứng ($\mathrm{N_2}$, $\mathrm{H_2}$) có nồng độ giảm nên cần dấu trừ; sản phẩm $\mathrm{NH_3}$ có nồng độ tăng nên không có dấu trừ. Mỗi biến thiên nồng độ được chia cho hệ số của chất đó ($3$ với $\mathrm{H_2}$, $2$ với $\mathrm{NH_3}$).`,
    },
    {
      kind: "short",
      q: r`Cho phản ứng $\mathrm{A + B \to C}$. Nồng độ ban đầu của A là $0{,}50$ M; sau $40$ giây, nồng độ A còn $0{,}32$ M. Tốc độ trung bình của phản ứng trong $40$ giây đầu là $x \cdot 10^{-3}\ \mathrm{mol/(L \cdot s)}$. Tìm $x$. (Làm tròn kết quả đến hàng phần mười.)`,
      answer: "4,5",
      steps: [
        r`$\Delta C_\mathrm{A} = 0{,}32 - 0{,}50 = -0{,}18$ M.`,
        r`Hệ số của A là $1$: $\bar{v} = -\dfrac{-0{,}18}{40} = 0{,}0045$ M/s.`,
        r`$0{,}0045 = 4{,}5 \cdot 10^{-3}$.`,
        r`Vậy $x = 4{,}5$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho phản ứng đơn giản $\mathrm{2X(g) + Y(g) \to Z(g)}$. Nếu tăng nồng độ X lên $2$ lần và giữ nguyên nồng độ Y thì tốc độ phản ứng`,
      options: [r`tăng $2$ lần.`, r`tăng $8$ lần.`, r`tăng $4$ lần.`, r`không đổi.`],
      answer: 2,
      steps: [
        r`Biểu thức tốc độ: $v = k \cdot C_\mathrm{X}^{2} \cdot C_\mathrm{Y}$.`,
        r`Thay $C_\mathrm{X}$ bằng $2C_\mathrm{X}$: $v' = k \cdot (2C_\mathrm{X})^2 \cdot C_\mathrm{Y} = 4 \cdot k \cdot C_\mathrm{X}^{2} \cdot C_\mathrm{Y}$.`,
        r`Vậy $v' = 4v$: tốc độ tăng $4$ lần.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho phản ứng đơn giản $\mathrm{2A(g) + B(g) \to 2D(g)}$ có hằng số tốc độ $k = 0{,}5$ (ở nhiệt độ đang xét, đơn vị phù hợp). Tại một thời điểm, $C_\mathrm{A} = 0{,}2$ M và $C_\mathrm{B} = 0{,}4$ M. Tốc độ phản ứng tại thời điểm đó là $y \cdot 10^{-3}\ \mathrm{mol/(L \cdot s)}$. Tìm $y$.`,
      answer: "8",
      steps: [
        r`Theo định luật tác dụng khối lượng: $v = k \cdot C_\mathrm{A}^{2} \cdot C_\mathrm{B}$.`,
        r`$C_\mathrm{A}^{2} = 0{,}2^2 = 0{,}04$.`,
        r`$v = 0{,}5 \times 0{,}04 \times 0{,}4 = 0{,}008$ M/s.`,
        r`$0{,}008 = 8 \cdot 10^{-3}$, vậy $y = 8$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về tốc độ phản ứng.`,
      statements: [
        {
          text: r`Tốc độ trung bình của phản ứng luôn là một số dương.`,
          answer: true,
          explain: r`Với chất phản ứng, $\Delta C < 0$ nhưng công thức có dấu trừ phía trước; với sản phẩm, $\Delta C > 0$. Vì vậy tốc độ luôn dương.`,
        },
        {
          text: r`Hằng số tốc độ $k$ của một phản ứng tăng khi tăng nồng độ các chất phản ứng.`,
          answer: false,
          explain: r`$k$ chỉ phụ thuộc vào bản chất của phản ứng và nhiệt độ. Tăng nồng độ làm tăng tốc độ $v$, nhưng $k$ không đổi.`,
        },
        {
          text: r`Trong phản ứng $\mathrm{N_2 + 3H_2 \to 2NH_3}$, nồng độ $\mathrm{H_2}$ giảm nhanh gấp $3$ lần so với nồng độ $\mathrm{N_2}$.`,
          answer: true,
          steps: [
            r`Theo công thức: $-\dfrac{\Delta C_{\mathrm{N_2}}}{\Delta t} = -\dfrac{\Delta C_{\mathrm{H_2}}}{3\,\Delta t}$.`,
            r`Suy ra $-\Delta C_{\mathrm{H_2}} = 3 \times (-\Delta C_{\mathrm{N_2}})$ trong cùng khoảng thời gian.`,
            r`Cứ $1$ mol $\mathrm{N_2}$ phản ứng thì có $3$ mol $\mathrm{H_2}$ phản ứng. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Ở nhiệt độ không đổi, tốc độ phản ứng thường tăng dần theo thời gian vì sản phẩm sinh ra ngày càng nhiều.`,
          answer: false,
          explain: r`Theo thời gian, nồng độ chất phản ứng giảm dần nên tốc độ phản ứng thường giảm dần. Sản phẩm sinh ra không làm phản ứng nhanh lên.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Hằng số tốc độ $k$ của một phản ứng phụ thuộc vào yếu tố nào sau đây?`,
      options: [
        r`Nồng độ của các chất phản ứng.`,
        r`Bản chất của phản ứng và nhiệt độ.`,
        r`Thể tích của bình phản ứng.`,
        r`Thời gian phản ứng.`,
      ],
      answer: 1,
      explain: r`Hằng số tốc độ $k$ là tốc độ phản ứng khi nồng độ mỗi chất phản ứng bằng $1$ M. Nó đặc trưng cho từng phản ứng và chỉ thay đổi khi nhiệt độ (hoặc chất xúc tác) thay đổi, không phụ thuộc vào nồng độ, thể tích bình hay thời gian.`,
    },
  ],
};
