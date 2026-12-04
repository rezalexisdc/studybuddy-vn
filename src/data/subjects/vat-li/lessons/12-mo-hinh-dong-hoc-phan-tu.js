// Vật lí 12, chương 2: Mô hình động học phân tử chất khí.
const r = String.raw;

export default {
  title: "Mô hình động học phân tử chất khí",
  goals: [
    r`Mô tả được chuyển động Brown và nói được nó chứng tỏ điều gì.`,
    r`Nêu được các nội dung chính của mô hình động học phân tử chất khí và khái niệm khí lí tưởng.`,
    r`Tính được số mol, số phân tử và khối lượng một phân tử từ khối lượng khí và số Avogadro.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Mở một lọ nước hoa ở góc phòng, một lúc sau cả phòng đều ngửi thấy mùi dù không có gió. Cái gì đã mang mùi thơm đi khắp phòng? Câu trả lời nằm ở chuyển động của các phân tử khí, thứ mà mắt ta không nhìn thấy được.`,
    },
    { type: "heading", text: "Chuyển động Brown" },
    {
      type: "text",
      text: r`Năm 1827, nhà thực vật học Robert Brown dùng kính hiển vi quan sát các hạt rất nhỏ từ phấn hoa lơ lửng trong nước. Ông thấy chúng chuyển động không ngừng theo những đường gấp khúc, không theo một hướng nào cả. Chuyển động hỗn loạn của các hạt nhỏ lơ lửng trong chất lỏng hoặc chất khí như vậy gọi là chuyển động Brown.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><polyline points="52,150 84,112 66,82 112,96 128,52 156,88 142,126 184,138 206,98 180,64 226,44 250,84 232,120 272,132 284,92"/><circle cx="52" cy="150" r="5" fill="currentColor"/><circle cx="284" cy="92" r="5" fill="currentColor"/><text x="34" y="176" font-size="13" fill="currentColor" stroke="none">vị trí đầu</text><text x="246" y="76" font-size="13" fill="currentColor" stroke="none">vị trí cuối</text></svg>`,
      caption: r`Đường đi của một hạt nhỏ trong nước khi đánh dấu vị trí của nó sau những khoảng thời gian bằng nhau: một đường gấp khúc hỗn loạn.`,
    },
    {
      type: "text",
      text: r`Hạt chuyển động vì các phân tử nước xung quanh luôn chuyển động hỗn loạn và va chạm vào nó từ mọi phía. Ở mỗi thời điểm, các va chạm từ các phía không cân bằng nhau nên hạt bị đẩy đi, mỗi lúc một hướng. Nhiệt độ càng cao, hạt chuyển động càng nhanh. Vậy chuyển động Brown chứng tỏ các phân tử chuyển động hỗn loạn không ngừng, và chuyển động này nhanh hơn khi nhiệt độ cao hơn.`,
    },
    { type: "heading", text: "Mô hình động học phân tử chất khí" },
    {
      type: "list",
      items: [
        r`Chất khí gồm các phân tử có kích thước rất nhỏ so với khoảng cách giữa chúng. Vì thế chất khí dễ nén và luôn chiếm hết thể tích bình chứa.`,
        r`Các phân tử khí chuyển động hỗn loạn không ngừng. Nhiệt độ của khí càng cao thì các phân tử chuyển động càng nhanh.`,
        r`Khi chuyển động, các phân tử va chạm với nhau và va chạm với thành bình. Các va chạm với thành bình gây ra áp suất của khí lên thành bình.`,
      ],
    },
    { type: "heading", text: "Khí lí tưởng" },
    {
      type: "key",
      title: "Khí lí tưởng",
      text: r`Khí lí tưởng là mô hình chất khí trong đó: các phân tử được coi là chất điểm (bỏ qua kích thước phân tử); các phân tử chỉ tương tác với nhau và với thành bình khi va chạm; các va chạm là va chạm đàn hồi (không làm mất động năng).`,
    },
    {
      type: "text",
      text: r`Không có khí nào hoàn toàn là khí lí tưởng. Nhưng các khí thực như không khí, oxygen, nitrogen, helium ở áp suất không quá lớn và nhiệt độ không quá thấp có tính chất rất gần với khí lí tưởng. Vì vậy cả chương này ta dùng mô hình khí lí tưởng để tính toán.`,
    },
    { type: "heading", text: "Lượng chất, mol và số Avogadro" },
    {
      type: "text",
      text: r`Số phân tử trong một bình khí lớn đến mức không thể đếm từng hạt. Người ta đếm theo "gói": mỗi gói là một mol.`,
    },
    {
      type: "key",
      title: "Mol và số Avogadro",
      text: r`Một mol là lượng chất chứa $N_A \approx 6{,}02 \cdot 10^{23}$ hạt (nguyên tử hoặc phân tử); $N_A$ gọi là số Avogadro, đơn vị $\mathrm{mol^{-1}}$. Khối lượng mol $M$ là khối lượng của một mol chất, đơn vị $\mathrm{g/mol}$ hoặc $\mathrm{kg/mol}$. Với khối khí có khối lượng $m$ chứa $N$ phân tử, số mol là $n = \dfrac{m}{M} = \dfrac{N}{N_A}$. Khối lượng một phân tử là $m_0 = \dfrac{M}{N_A}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Khí", "Helium (He)", r`Hydrogen ($\mathrm{H_2}$)`, r`Nitrogen ($\mathrm{N_2}$)`, r`Oxygen ($\mathrm{O_2}$)`, r`Carbon dioxide ($\mathrm{CO_2}$)`],
        rows: [[r`$M$ ($\mathrm{g/mol}$)`, "4", "2", "28", "32", "44"]],
      },
    },
    {
      type: "example",
      q: r`Một bình chứa $8\ \mathrm{g}$ khí oxygen ($M = 32\ \mathrm{g/mol}$). Lấy $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$. Trong bình có bao nhiêu phân tử oxygen?`,
      steps: [
        r`Tính số mol: $n = \dfrac{m}{M} = \dfrac{8}{32} = 0{,}25\ \mathrm{mol}$.`,
        r`Mỗi mol có $N_A$ phân tử, nên $N = n N_A = 0{,}25 \cdot 6{,}02 \cdot 10^{23}$.`,
        r`Kết quả: $N \approx 1{,}5 \cdot 10^{23}$ phân tử.`,
      ],
    },
    {
      type: "example",
      q: r`Tính khối lượng của một phân tử nitrogen theo đơn vị kg. Biết $M = 28\ \mathrm{g/mol}$, $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$.`,
      steps: [
        r`Một mol nitrogen nặng $28\ \mathrm{g}$ và chứa $N_A$ phân tử.`,
        r`Khối lượng một phân tử: $m_0 = \dfrac{M}{N_A} = \dfrac{28}{6{,}02 \cdot 10^{23}} \approx 4{,}65 \cdot 10^{-23}\ \mathrm{g}$.`,
        r`Đổi sang kg (chia cho $1\,000$): $m_0 \approx 4{,}65 \cdot 10^{-26}\ \mathrm{kg}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Chuyển động Brown chứng tỏ các phân tử chuyển động hỗn loạn không ngừng. Phân tử khí rất nhỏ so với khoảng cách giữa chúng, chuyển động càng nhanh khi nhiệt độ càng cao, va chạm vào thành bình gây ra áp suất. Khí lí tưởng: phân tử là chất điểm, chỉ tương tác khi va chạm, va chạm đàn hồi. Số mol $n = \dfrac{m}{M} = \dfrac{N}{N_A}$ với $N_A \approx 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nói chuyển động Brown là chuyển động của phân tử. Thật ra đó là chuyển động của hạt nhỏ nhìn thấy được qua kính hiển vi; nó là bằng chứng cho chuyển động của các phân tử.`,
        r`Lỗi hay gặp: lấy $m$ theo gam nhưng $M$ theo $\mathrm{kg/mol}$ (hoặc ngược lại). Hai đại lượng phải cùng đơn vị khối lượng.`,
        r`Lỗi hay gặp: dùng $M = 16\ \mathrm{g/mol}$ cho khí oxygen. Phân tử oxygen là $\mathrm{O_2}$ nên $M = 32\ \mathrm{g/mol}$; tương tự $\mathrm{H_2}$ là $2$, $\mathrm{N_2}$ là $28$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Quan sát các hạt khói lơ lửng trong không khí qua kính hiển vi, ta thấy chúng chuyển động hỗn loạn không ngừng. Hiện tượng này chứng tỏ điều gì?`,
      options: [
        r`Các hạt khói tự chuyển động vì chúng rất nhẹ.`,
        r`Các phân tử không khí đứng yên, chỉ các hạt khói chuyển động.`,
        r`Các phân tử không khí chuyển động hỗn loạn không ngừng.`,
        r`Giữa các hạt khói luôn có lực đẩy rất mạnh.`,
      ],
      answer: 2,
      explain: r`Hạt khói bị các phân tử không khí chuyển động hỗn loạn va chạm từ mọi phía. Các va chạm không cân bằng nên hạt khói bị đẩy đi theo đường gấp khúc. Đây là chuyển động Brown trong chất khí.`,
    },
    {
      kind: "choice",
      q: r`Một bình chứa $11\ \mathrm{g}$ khí carbon dioxide ($M = 44\ \mathrm{g/mol}$). Số mol khí trong bình là`,
      options: [r`$0{,}25\ \mathrm{mol}$.`, r`$4\ \mathrm{mol}$.`, r`$0{,}5\ \mathrm{mol}$.`, r`$484\ \mathrm{mol}$.`],
      answer: 0,
      steps: [
        r`Công thức: $n = \dfrac{m}{M}$.`,
        r`Thay số: $n = \dfrac{11}{44} = 0{,}25\ \mathrm{mol}$.`,
        r`Lấy $M$ chia $m$ sẽ ra $4$, lấy $m$ nhân $M$ sẽ ra $484$: đều sai. Đáp án là $0{,}25\ \mathrm{mol}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét một lượng khí lí tưởng chứa trong bình kín.`,
      statements: [
        {
          text: r`Khoảng cách trung bình giữa các phân tử khí rất lớn so với kích thước của mỗi phân tử.`,
          answer: true,
          explain: r`Đây là nội dung đầu tiên của mô hình động học phân tử chất khí. Với khí lí tưởng, ta còn coi phân tử là chất điểm.`,
        },
        {
          text: r`Ở một nhiệt độ xác định, mọi phân tử khí trong bình đều có cùng một tốc độ.`,
          answer: false,
          explain: r`Các phân tử chuyển động hỗn loạn và va chạm liên tục nên tốc độ của chúng khác nhau và luôn thay đổi. Nhiệt độ chỉ quyết định giá trị trung bình.`,
        },
        {
          text: r`Sau mỗi lần va chạm với thành bình, phân tử khí mất bớt một phần động năng.`,
          answer: false,
          explain: r`Va chạm của phân tử khí lí tưởng là va chạm đàn hồi nên động năng của phân tử không mất đi. Nếu mất dần thì khí trong bình kín sẽ tự nguội đi, điều này không xảy ra.`,
        },
        {
          text: r`Các phân tử khí chỉ tương tác với nhau khi va chạm.`,
          answer: true,
          explain: r`Đây là một giả thuyết của mô hình khí lí tưởng: bỏ qua lực tương tác giữa các phân tử khi chúng ở xa nhau.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Bình thứ nhất chứa $4\ \mathrm{g}$ khí helium ($M = 4\ \mathrm{g/mol}$, mỗi hạt là một nguyên tử He). Bình thứ hai chứa $4\ \mathrm{g}$ khí hydrogen ($M = 2\ \mathrm{g/mol}$, mỗi hạt là một phân tử $\mathrm{H_2}$). Lấy $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$.`,
      statements: [
        {
          text: r`Lượng khí helium trong bình thứ nhất là $1\ \mathrm{mol}$.`,
          answer: true,
          explain: r`$n = \dfrac{m}{M} = \dfrac{4}{4} = 1\ \mathrm{mol}$.`,
        },
        {
          text: r`Hai bình chứa số hạt bằng nhau vì khối lượng khí bằng nhau.`,
          answer: false,
          steps: [
            r`Helium: $n_1 = \dfrac{4}{4} = 1\ \mathrm{mol}$.`,
            r`Hydrogen: $n_2 = \dfrac{4}{2} = 2\ \mathrm{mol}$.`,
            r`Số hạt tỉ lệ với số mol, nên bình hydrogen có số hạt gấp đôi. Phát biểu sai.`,
          ],
        },
        {
          text: r`Số phân tử hydrogen trong bình thứ hai là $1{,}204 \cdot 10^{24}$.`,
          answer: true,
          steps: [
            r`Số mol hydrogen: $n_2 = \dfrac{4}{2} = 2\ \mathrm{mol}$.`,
            r`Số phân tử: $N = n_2 N_A = 2 \cdot 6{,}02 \cdot 10^{23} = 12{,}04 \cdot 10^{23}$.`,
            r`Viết lại: $N = 1{,}204 \cdot 10^{24}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Khối lượng của một nguyên tử helium xấp xỉ $6{,}64 \cdot 10^{-24}\ \mathrm{g}$.`,
          answer: true,
          steps: [
            r`Một mol helium nặng $4\ \mathrm{g}$ và chứa $N_A$ nguyên tử.`,
            r`$m_0 = \dfrac{M}{N_A} = \dfrac{4}{6{,}02 \cdot 10^{23}} \approx 6{,}64 \cdot 10^{-24}\ \mathrm{g}$.`,
            r`Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quả bóng bay được bơm $0{,}5\ \mathrm{g}$ khí helium ($M = 4\ \mathrm{g/mol}$). Lấy $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$. Số nguyên tử helium trong quả bóng là $x \cdot 10^{22}$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "7,5",
      steps: [
        r`Số mol helium: $n = \dfrac{m}{M} = \dfrac{0{,}5}{4} = 0{,}125\ \mathrm{mol}$.`,
        r`Số nguyên tử: $N = n N_A = 0{,}125 \cdot 6{,}02 \cdot 10^{23} = 0{,}7525 \cdot 10^{23}$.`,
        r`Viết theo $10^{22}$: $N = 7{,}525 \cdot 10^{22}$.`,
        r`Làm tròn đến hàng phần mười: $x = 7{,}5$.`,
      ],
    },
  ],
};
