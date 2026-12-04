// Vật lí 10, chương 2: Độ dịch chuyển và quãng đường đi được.
const r = String.raw;

export default {
  title: "Độ dịch chuyển và quãng đường đi được",
  goals: [
    r`Phân biệt được quãng đường đi được $s$ và độ dịch chuyển $\vec{d}$.`,
    r`Xác định được vị trí của vật bằng hệ toạ độ và tính được độ dịch chuyển trên đường thẳng $d = x_2 - x_1$.`,
    r`Tính được độ lớn và hướng của độ dịch chuyển khi vật đi theo hai hướng vuông góc.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Em chạy hết một vòng sân trường dài $400\ \mathrm{m}$ rồi dừng đúng ở vạch xuất phát. Em đã chạy $400\ \mathrm{m}$, nhưng so với lúc đầu, em không hề rời chỗ. Vật lí dùng hai đại lượng khác nhau cho hai ý này: quãng đường đi được và độ dịch chuyển.`,
    },
    { type: "heading", text: "Vị trí của vật" },
    {
      type: "text",
      text: r`Muốn nói vật ở đâu, ta cần một vật làm gốc và một hệ toạ độ gắn với nó. Với chuyển động thẳng, chỉ cần một trục $Ox$: chọn gốc $O$, chọn chiều dương. Vị trí của vật là toạ độ $x$, có thể dương hoặc âm. Thêm một đồng hồ để đo thời gian, ta có hệ quy chiếu.`,
    },
    {
      type: "key",
      title: "Độ dịch chuyển và quãng đường",
      text: r`Độ dịch chuyển là một vectơ $\vec{d}$, nối vị trí đầu với vị trí cuối của vật. Nó cho biết cả độ dài và hướng của sự thay đổi vị trí. Quãng đường đi được $s$ là độ dài thực tế vật đã đi, là một số không âm, không có hướng. Trên trục $Ox$: $d = x_2 - x_1$, với $x_1$, $x_2$ là toạ độ đầu và cuối; $d > 0$ khi vật dời về chiều dương, $d < 0$ khi dời về chiều âm.`,
    },
    {
      type: "text",
      text: r`Khi vật chuyển động thẳng và không đổi chiều, độ lớn độ dịch chuyển bằng quãng đường đi được: $|d| = s$. Khi vật đổi chiều hoặc đi theo đường cong, quãng đường luôn lớn hơn độ lớn độ dịch chuyển. Đơn vị của cả hai là mét (m).`,
    },
    {
      type: "example",
      q: r`Một xe máy đi trên đường thẳng, chọn trục $Ox$ dọc theo đường, chiều dương hướng về phía đông. Xe đi $6\ \mathrm{km}$ về phía đông rồi quay lại đi $2\ \mathrm{km}$ về phía tây. Tính quãng đường đi được và độ dịch chuyển của xe.`,
      steps: [
        r`Quãng đường là tổng độ dài các đoạn đã đi: $s = 6 + 2 = 8\ \mathrm{km}$.`,
        r`Gốc $O$ đặt tại chỗ xuất phát: $x_1 = 0$. Sau khi đi $6\ \mathrm{km}$ về phía đông xe ở $x = 6\ \mathrm{km}$, quay lại $2\ \mathrm{km}$ thì ở $x_2 = 6 - 2 = 4\ \mathrm{km}$.`,
        r`$d = x_2 - x_1 = 4 - 0 = 4\ \mathrm{km}$.`,
        r`Quãng đường $8\ \mathrm{km}$; độ dịch chuyển có độ lớn $4\ \mathrm{km}$, hướng về phía đông ($d > 0$).`,
      ],
    },
    { type: "heading", text: "Đi theo hai hướng vuông góc" },
    {
      type: "text",
      text: r`Nếu vật đi thẳng theo một hướng rồi rẽ vuông góc, hai đoạn đường và vectơ độ dịch chuyển tạo thành một tam giác vuông. Độ dịch chuyển là cạnh huyền, tính bằng định lí Pythagore. Hướng của nó tính bằng tỉ số lượng giác.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="232" y2="170"/><line x1="240" y1="170" x2="240" y2="28"/><line x1="40" y1="170" x2="232" y2="26" stroke="#38b6ff" stroke-width="2.4"/><path d="M60 170 a20 20 0 0 0 -3.900 -12" stroke-width="1.2"/><polyline points="228,170 228,158 240,158" stroke-width="1.2"/><g fill="currentColor" stroke="none"><path d="M240 170 l-10 -4.500 v9 z"/><path d="M240 20 l-4.500 10 h9 z"/><path d="M240 20 l-11.500 2.500 l5.400 7.200 z" fill="#38b6ff"/><circle cx="40" cy="170" r="3.500"/><text x="140" y="188" font-size="13" text-anchor="middle">400 m (đông)</text><text x="248" y="100" font-size="13">300 m (bắc)</text><text x="118" y="88" font-size="14" text-anchor="end">d</text><text x="70" y="162" font-size="12">α</text><text x="32" y="188" font-size="12" text-anchor="middle">A</text><text x="250" y="22" font-size="12">B</text></g></svg>`,
      caption: r`Đi 400 m về phía đông rồi 300 m về phía bắc: quãng đường là 700 m, còn vectơ độ dịch chuyển nối thẳng từ A đến B.`,
    },
    {
      type: "example",
      q: r`Từ nhà (điểm A), Lan đi bộ $400\ \mathrm{m}$ về phía đông, rồi rẽ trái đi $300\ \mathrm{m}$ về phía bắc thì tới trường (điểm B), như hình trên. Tính quãng đường đi được và độ dịch chuyển của Lan.`,
      steps: [
        r`Quãng đường: $s = 400 + 300 = 700\ \mathrm{m}$.`,
        r`Hai đoạn đường vuông góc nên độ lớn độ dịch chuyển là cạnh huyền: $d = \sqrt{400^2 + 300^2} = \sqrt{250\,000}$.`,
        r`$d = 500\ \mathrm{m}$.`,
        r`Hướng: $\tan\alpha = \dfrac{300}{400} = 0{,}75$, suy ra $\alpha \approx 37^\circ$.`,
        r`Quãng đường $700\ \mathrm{m}$; độ dịch chuyển $500\ \mathrm{m}$, hướng đông lệch về phía bắc góc khoảng $37^\circ$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Quãng đường $s$ là độ dài vật thực sự đi, luôn không âm. Độ dịch chuyển $\vec{d}$ là vectơ nối vị trí đầu với vị trí cuối, có độ lớn và hướng. Trên trục $Ox$: $d = x_2 - x_1$. Chỉ khi vật chuyển động thẳng, không đổi chiều thì $|d| = s$. Đi một vòng về chỗ cũ: $d = 0$, còn $s > 0$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: cộng thẳng độ dài các đoạn để tính độ dịch chuyển. Cách đó cho quãng đường, không phải độ dịch chuyển.`,
        r`Lỗi hay gặp: chỉ nói độ lớn mà quên nêu hướng của độ dịch chuyển.`,
        r`Lỗi hay gặp: viết $d = x_1 - x_2$. Luôn lấy toạ độ cuối trừ toạ độ đầu.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Độ lớn độ dịch chuyển bằng quãng đường đi được khi vật`,
      options: [
        r`chuyển động tròn.`,
        r`chuyển động thẳng rồi quay lại điểm xuất phát.`,
        r`chuyển động theo đường gấp khúc.`,
        r`chuyển động thẳng và không đổi chiều.`,
      ],
      answer: 3,
      explain: r`Chỉ khi vật đi thẳng một mạch theo một chiều thì đường đi trùng với đoạn thẳng nối điểm đầu và điểm cuối, nên $|d| = s$. Các trường hợp còn lại đều có $s > |d|$.`,
    },
    {
      kind: "choice",
      q: r`Một vận động viên chạy đúng một vòng đường chạy dài $400\ \mathrm{m}$ và dừng tại vạch xuất phát. Quãng đường đi được và độ lớn độ dịch chuyển lần lượt là`,
      options: [r`$400\ \mathrm{m}$ và $400\ \mathrm{m}$.`, r`$400\ \mathrm{m}$ và $0$.`, r`$0$ và $400\ \mathrm{m}$.`, r`$0$ và $0$.`],
      answer: 1,
      explain: r`Vận động viên đã thực sự chạy $400\ \mathrm{m}$ nên $s = 400\ \mathrm{m}$. Vị trí cuối trùng vị trí đầu nên độ dịch chuyển bằng 0.`,
    },
    {
      kind: "short",
      q: r`Một người đi xe đạp $800\ \mathrm{m}$ về phía tây, sau đó rẽ đi $600\ \mathrm{m}$ về phía bắc. Độ lớn độ dịch chuyển của người đó bằng bao nhiêu mét?`,
      answer: "1000",
      steps: [
        r`Hai đoạn đường vuông góc với nhau, độ dịch chuyển là cạnh huyền của tam giác vuông.`,
        r`$d = \sqrt{800^2 + 600^2} = \sqrt{640\,000 + 360\,000} = \sqrt{1\,000\,000}$.`,
        r`$d = 1000\ \mathrm{m}$ (trong khi quãng đường là $1400\ \mathrm{m}$).`,
      ],
    },
    {
      kind: "tf",
      q: r`Một ô tô chạy trên đường thẳng. Chọn trục $Ox$ dọc theo đường. Ô tô xuất phát tại vị trí $x_1 = 2\ \mathrm{km}$, chạy theo chiều dương tới vị trí $10\ \mathrm{km}$, rồi quay đầu chạy về dừng ở vị trí $x_2 = 6\ \mathrm{km}$.`,
      statements: [
        {
          text: r`Quãng đường ô tô đi được là $12\ \mathrm{km}$.`,
          answer: true,
          steps: [r`Đoạn đi: $10 - 2 = 8\ \mathrm{km}$. Đoạn về: $10 - 6 = 4\ \mathrm{km}$.`, r`$s = 8 + 4 = 12\ \mathrm{km}$. Phát biểu đúng.`],
        },
        {
          text: r`Độ dịch chuyển của ô tô là $d = 6\ \mathrm{km}$.`,
          answer: false,
          steps: [r`$d = x_2 - x_1 = 6 - 2 = 4\ \mathrm{km}$.`, r`$6\ \mathrm{km}$ là toạ độ cuối, không phải độ dịch chuyển. Phát biểu sai.`],
        },
        { text: r`Độ dịch chuyển của ô tô hướng theo chiều dương của trục $Ox$.`, answer: true, explain: r`$d = 4\ \mathrm{km} > 0$, nên vị trí cuối nằm về phía chiều dương so với vị trí đầu.` },
        { text: r`Nếu ô tô quay về đúng vị trí xuất phát thì cả quãng đường và độ dịch chuyển đều bằng 0.`, answer: false, explain: r`Khi về chỗ cũ thì độ dịch chuyển bằng 0, nhưng quãng đường là $8 + 8 = 16\ \mathrm{km}$, khác 0.` },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn Nam đi dọc theo ba cạnh của một sân hình vuông cạnh $50\ \mathrm{m}$, từ góc A qua B, C rồi tới D. Độ lớn độ dịch chuyển của Nam là`,
      options: [r`$150\ \mathrm{m}$.`, r`$0$.`, r`$50\ \mathrm{m}$.`, r`$100\ \mathrm{m}$.`],
      answer: 2,
      steps: [
        r`Quãng đường là $3 \cdot 50 = 150\ \mathrm{m}$, nhưng độ dịch chuyển chỉ phụ thuộc vị trí đầu A và vị trí cuối D.`,
        r`A và D là hai đỉnh kề nhau của hình vuông, nên AD là một cạnh.`,
        r`Độ lớn độ dịch chuyển: $d = AD = 50\ \mathrm{m}$.`,
      ],
    },
  ],
};
