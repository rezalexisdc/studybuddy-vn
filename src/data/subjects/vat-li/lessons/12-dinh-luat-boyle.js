// Vật lí 12, chương 2: Định luật Boyle.
const r = String.raw;

export default {
  title: "Định luật Boyle",
  goals: [
    r`Nêu được thế nào là quá trình đẳng nhiệt và phát biểu được định luật Boyle.`,
    r`Mô tả được thí nghiệm kiểm chứng và đọc được đồ thị $p$ theo $V$ của quá trình đẳng nhiệt.`,
    r`Dùng được hệ thức $p_1V_1 = p_2V_2$ để giải bài toán nén, giãn khí ở nhiệt độ không đổi.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Lấy một ống tiêm (không có kim), kéo pit-tông ra rồi bịt kín đầu ống bằng ngón tay và ấn pit-tông vào. Càng ấn sâu em càng thấy nặng tay, ngón tay bịt đầu ống bị đẩy mạnh hơn. Thể tích khí giảm thì áp suất khí tăng. Bài này cho biết chúng liên hệ với nhau chính xác như thế nào.`,
    },
    { type: "heading", text: "Trạng thái của khí và quá trình đẳng nhiệt" },
    {
      type: "text",
      text: r`Trạng thái của một lượng khí được xác định bằng ba thông số: áp suất $p$, thể tích $V$ và nhiệt độ tuyệt đối $T$. Khi các thông số thay đổi, ta nói khí thực hiện một quá trình biến đổi trạng thái. Quá trình trong đó nhiệt độ được giữ không đổi gọi là quá trình đẳng nhiệt.`,
    },
    { type: "heading", text: "Thí nghiệm" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M230 90H50V140H230"/><rect x="160" y="91" width="12" height="48" fill="currentColor"/><line x1="172" y1="115" x2="280" y2="115" stroke-width="3"/><line x1="280" y1="98" x2="280" y2="132" stroke-width="3"/><line x1="80" y1="140" x2="80" y2="148"/><line x1="110" y1="140" x2="110" y2="148"/><line x1="140" y1="140" x2="140" y2="148"/><line x1="170" y1="140" x2="170" y2="148"/><line x1="200" y1="140" x2="200" y2="148"/><line x1="70" y1="90" x2="70" y2="62"/><circle cx="70" cy="40" r="22"/><line x1="70" y1="40" x2="82" y2="28"/><path d="M300 115H288"/><path d="M286 115l8 -4v8z" fill="currentColor"/><text x="88" y="120" font-size="13" fill="currentColor" stroke="none">khí</text><text x="100" y="44" font-size="13" fill="currentColor" stroke="none">áp kế</text><text x="182" y="106" font-size="13" fill="currentColor" stroke="none">pit-tông</text><text x="80" y="166" font-size="13" fill="currentColor" stroke="none">vạch chia thể tích</text><text x="262" y="154" font-size="13" fill="currentColor" stroke="none">ấn chậm</text></svg>`,
      caption: r`Một lượng khí bị nhốt trong xilanh. Vạch chia trên xilanh cho biết thể tích, áp kế cho biết áp suất.`,
    },
    {
      type: "text",
      text: r`Ấn (hoặc kéo) pit-tông thật chậm để khí kịp trao đổi nhiệt với bên ngoài, nhờ đó nhiệt độ khí luôn bằng nhiệt độ phòng. Sau mỗi lần dịch chuyển, đọc thể tích $V$ và áp suất $p$. Một bộ số liệu có dạng như bảng dưới đây.`,
    },
    {
      type: "table",
      table: {
        head: ["Lần đo", "1", "2", "3", "4", "5"],
        rows: [
          [r`$V$ ($\mathrm{cm^3}$)`, "30", "24", "20", "15", "12"],
          [r`$p$ ($10^5\ \mathrm{Pa}$)`, "1,00", "1,25", "1,50", "2,00", "2,50"],
          [r`$pV$ ($10^5\ \mathrm{Pa \cdot cm^3}$)`, "30", "30", "30", "30", "30"],
        ],
      },
    },
    {
      type: "text",
      text: r`Thể tích giảm bao nhiêu lần thì áp suất tăng bấy nhiêu lần, còn tích $pV$ không đổi. Trong thí nghiệm thật, các tích $pV$ chỉ xấp xỉ bằng nhau vì có sai số đo.`,
    },
    {
      type: "key",
      title: "Định luật Boyle",
      text: r`Khi nhiệt độ của một khối lượng khí xác định được giữ không đổi thì áp suất của khí tỉ lệ nghịch với thể tích của nó: $pV = \text{hằng số}$. Với hai trạng thái (1) và (2) của cùng một lượng khí ở cùng nhiệt độ: $p_1V_1 = p_2V_2$.`,
    },
    { type: "heading", text: "Đồ thị: đường đẳng nhiệt" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="40" y1="170" x2="305" y2="170"/><path d="M307 170l-9 -4v8z" fill="currentColor"/><line x1="40" y1="170" x2="40" y2="8"/><path d="M40 6l-4 9h8z" fill="currentColor"/><line x1="110" y1="170" x2="110" y2="175"/><line x1="180" y1="170" x2="180" y2="175"/><line x1="250" y1="170" x2="250" y2="175"/><line x1="35" y1="120" x2="40" y2="120"/><line x1="35" y1="70" x2="40" y2="70"/><line x1="35" y1="20" x2="40" y2="20"/><polyline stroke-width="2" points="110,20 117,33.6 124,45 134.5,58.9 145,70 159,81.8 180,95 208,107.5 229,114.4 250,120 285,127.1"/><polyline stroke-width="2" stroke-dasharray="6 4" points="145,20 155.5,33.6 166,45 180,57.5 197.5,70 215,80 236,89.6 250,95 285,105.7"/><g fill="currentColor" stroke="none"><circle cx="124" cy="45" r="3.5"/><circle cx="145" cy="70" r="3.5"/><circle cx="180" cy="95" r="3.5"/><circle cx="208" cy="107.5" r="3.5"/><circle cx="250" cy="120" r="3.5"/></g><g stroke-width="1" stroke-dasharray="3 3"><line x1="40" y1="70" x2="145" y2="70"/><line x1="145" y1="70" x2="145" y2="170"/><line x1="40" y1="120" x2="250" y2="120"/><line x1="250" y1="120" x2="250" y2="170"/></g><g font-size="12" fill="currentColor" stroke="none"><text x="22" y="124">1</text><text x="22" y="74">2</text><text x="22" y="24">3</text><text x="28" y="186">0</text><text x="103" y="188">10</text><text x="173" y="188">20</text><text x="243" y="188">30</text><text x="140" y="188">15</text><text x="258" y="188">V (cm³)</text><text x="48" y="14">p (10⁵ Pa)</text><text x="290" y="134">T₁</text><text x="290" y="104">T₂</text></g></svg>`,
      caption: r`Đường liền nét: các điểm đo trong bảng trên, ở nhiệt độ $T_1$. Đường đứt nét: cùng lượng khí đó ở nhiệt độ $T_2 > T_1$.`,
    },
    {
      type: "text",
      text: r`Trong hệ toạ độ $(p, V)$, quá trình đẳng nhiệt được biểu diễn bằng một nhánh đường hypebol, gọi là đường đẳng nhiệt. Với cùng một lượng khí, nhiệt độ càng cao thì đường đẳng nhiệt nằm càng xa gốc toạ độ (ở phía trên). Nếu vẽ $p$ theo $\dfrac{1}{V}$ thì ta được một đường thẳng có đường kéo dài đi qua gốc toạ độ.`,
    },
    {
      type: "list",
      items: [
        r`Chỉ dùng định luật Boyle khi lượng khí không đổi (không rò, không bơm thêm) và nhiệt độ không đổi.`,
        r`Không bắt buộc đổi về đơn vị SI: chỉ cần $p_1$ và $p_2$ cùng đơn vị, $V_1$ và $V_2$ cùng đơn vị.`,
        r`Áp suất ở độ sâu $h$ trong chất lỏng: $p = p_0 + \rho g h$, với $p_0$ là áp suất khí quyển trên mặt thoáng.`,
      ],
    },
    {
      type: "example",
      q: r`Khí trong một xilanh có thể tích $40\ \mathrm{cm^3}$ ở áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$. Nén chậm pit-tông để thể tích khí còn $16\ \mathrm{cm^3}$, nhiệt độ không đổi. Tính áp suất khí sau khi nén.`,
      steps: [
        r`Trạng thái (1): $p_1 = 1{,}0 \cdot 10^5\ \mathrm{Pa}$, $V_1 = 40\ \mathrm{cm^3}$. Trạng thái (2): $V_2 = 16\ \mathrm{cm^3}$, $p_2$ cần tìm.`,
        r`Nhiệt độ không đổi nên $p_1V_1 = p_2V_2$.`,
        r`Suy ra $p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{1{,}0 \cdot 10^5 \cdot 40}{16}$.`,
        r`Kết quả: $p_2 = 2{,}5 \cdot 10^5\ \mathrm{Pa}$. Thể tích giảm $2{,}5$ lần thì áp suất tăng $2{,}5$ lần.`,
      ],
    },
    {
      type: "example",
      q: r`Một bọt khí nổi từ đáy hồ sâu $5{,}0\ \mathrm{m}$ lên mặt nước. Coi nhiệt độ của nước như nhau ở mọi độ sâu. Áp suất khí quyển $p_0 = 1{,}0 \cdot 10^5\ \mathrm{Pa}$, khối lượng riêng của nước $\rho = 1\,000\ \mathrm{kg/m^3}$, $g = 9{,}8\ \mathrm{m/s^2}$. Thể tích bọt khí khi lên tới mặt nước gấp mấy lần thể tích ở đáy hồ?`,
      steps: [
        r`Ở đáy hồ, áp suất khí trong bọt bằng áp suất của nước tại đó: $p_1 = p_0 + \rho g h$.`,
        r`Thay số: $p_1 = 1{,}0 \cdot 10^5 + 1\,000 \cdot 9{,}8 \cdot 5{,}0 = 1{,}49 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Ở mặt nước: $p_2 = p_0 = 1{,}0 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Nhiệt độ không đổi: $p_1V_1 = p_2V_2$, nên $\dfrac{V_2}{V_1} = \dfrac{p_1}{p_2} = \dfrac{1{,}49 \cdot 10^5}{1{,}0 \cdot 10^5}$.`,
        r`Kết quả: thể tích bọt khí tăng lên $1{,}49$ lần.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Quá trình đẳng nhiệt là quá trình biến đổi trạng thái khi nhiệt độ không đổi. Định luật Boyle: với một lượng khí xác định ở nhiệt độ không đổi, $pV = \text{hằng số}$, tức $p_1V_1 = p_2V_2$. Đường đẳng nhiệt trong hệ $(p, V)$ là một nhánh hypebol; nhiệt độ càng cao, đường càng xa gốc toạ độ.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: viết $\dfrac{p_1}{V_1} = \dfrac{p_2}{V_2}$. Áp suất và thể tích tỉ lệ nghịch, nên phải là tích $pV$ không đổi.`,
        r`Lỗi hay gặp: bơm thêm khí vào bình mà vẫn lấy $V_1$ là thể tích bình. Khi lượng khí thay đổi, phải tính $V_1$ là tổng thể tích của toàn bộ lượng khí lúc đầu (khí có sẵn và khí sắp bơm vào).`,
        r`Lỗi hay gặp: quên cộng áp suất khí quyển $p_0$ khi tính áp suất ở dưới mặt nước.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một lượng khí xác định biến đổi đẳng nhiệt từ trạng thái (1) sang trạng thái (2). Hệ thức nào sau đây đúng?`,
      options: [
        r`$\dfrac{p_1}{V_1} = \dfrac{p_2}{V_2}$.`,
        r`$\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.`,
        r`$p_1V_2 = p_2V_1$.`,
        r`$p_1V_1 = p_2V_2$.`,
      ],
      answer: 3,
      explain: r`Trong quá trình đẳng nhiệt, áp suất tỉ lệ nghịch với thể tích nên tích $pV$ không đổi: $p_1V_1 = p_2V_2$. Hệ thức $p_1V_2 = p_2V_1$ tương đương với $\dfrac{p_1}{V_1} = \dfrac{p_2}{V_2}$, tức là tỉ lệ thuận, nên sai.`,
    },
    {
      kind: "choice",
      q: r`Một ống tiêm chứa $12\ \mathrm{ml}$ không khí ở áp suất $100\ \mathrm{kPa}$. Bịt kín đầu ống rồi kéo chậm pit-tông đến khi thể tích khí là $20\ \mathrm{ml}$, nhiệt độ không đổi. Áp suất khí trong ống khi đó xấp xỉ bằng`,
      options: [r`$167\ \mathrm{kPa}$.`, r`$60\ \mathrm{kPa}$.`, r`$92\ \mathrm{kPa}$.`, r`$40\ \mathrm{kPa}$.`],
      answer: 1,
      steps: [
        r`Nhiệt độ không đổi nên $p_1V_1 = p_2V_2$.`,
        r`$p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{100 \cdot 12}{20} = 60\ \mathrm{kPa}$.`,
        r`Kiểm tra: thể tích tăng thì áp suất phải giảm, nên $167\ \mathrm{kPa}$ (nhân nhầm $\dfrac{20}{12}$) là sai. Đáp án là $60\ \mathrm{kPa}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh làm thí nghiệm với khí nhốt trong xilanh ở nhiệt độ phòng và ghi được bảng số liệu dưới đây.`,
      table: {
        head: ["Lần đo", "1", "2", "3", "4"],
        rows: [
          [r`$V$ ($\mathrm{cm^3}$)`, "40", "32", "25", "20"],
          [r`$p$ ($\mathrm{kPa}$)`, "100", "125", "160", "200"],
        ],
      },
      statements: [
        {
          text: r`Tích $pV$ ở bốn lần đo bằng nhau.`,
          answer: true,
          steps: [
            r`Lần 1: $100 \cdot 40 = 4\,000$. Lần 2: $125 \cdot 32 = 4\,000$.`,
            r`Lần 3: $160 \cdot 25 = 4\,000$. Lần 4: $200 \cdot 20 = 4\,000$.`,
            r`Bốn tích bằng nhau (đơn vị $\mathrm{kPa \cdot cm^3}$). Phát biểu đúng.`,
          ],
        },
        {
          text: r`Đồ thị biểu diễn $p$ theo $V$ là một đường thẳng đi qua gốc toạ độ.`,
          answer: false,
          explain: r`$p$ tỉ lệ nghịch với $V$ nên đồ thị $p$ theo $V$ là một nhánh hypebol. Đường thẳng qua gốc toạ độ là đồ thị của hai đại lượng tỉ lệ thuận.`,
        },
        {
          text: r`Nếu tiếp tục nén chậm đến thể tích $10\ \mathrm{cm^3}$ thì áp suất khí là $300\ \mathrm{kPa}$.`,
          answer: false,
          steps: [
            r`Tích $pV$ không đổi và bằng $4\,000\ \mathrm{kPa \cdot cm^3}$.`,
            r`$p = \dfrac{4\,000}{10} = 400\ \mathrm{kPa}$.`,
            r`Áp suất là $400\ \mathrm{kPa}$, không phải $300\ \mathrm{kPa}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Đồ thị biểu diễn $p$ theo $\dfrac{1}{V}$ là một đường thẳng có đường kéo dài đi qua gốc toạ độ.`,
          answer: true,
          explain: r`Từ $pV = \text{hằng số}$ suy ra $p = \text{hằng số} \cdot \dfrac{1}{V}$: $p$ tỉ lệ thuận với $\dfrac{1}{V}$, nên đồ thị là đường thẳng có đường kéo dài đi qua gốc toạ độ.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quả bóng có dung tích $2{,}5$ lít đang chứa không khí ở áp suất $1{,}0\ \mathrm{atm}$. Dùng bơm tay bơm thêm không khí vào bóng, mỗi lần bơm đưa được $0{,}125$ lít không khí ở áp suất $1{,}0\ \mathrm{atm}$ vào bóng. Coi thể tích bóng và nhiệt độ không đổi. Sau $30$ lần bơm, áp suất khí trong bóng là bao nhiêu atm?`,
      answer: "2,5",
      steps: [
        r`Xét toàn bộ lượng khí sẽ nằm trong bóng: khí có sẵn và khí của $30$ lần bơm, tất cả lúc đầu ở $1{,}0\ \mathrm{atm}$.`,
        r`Thể tích lúc đầu: $V_1 = 2{,}5 + 30 \cdot 0{,}125 = 6{,}25$ lít, $p_1 = 1{,}0\ \mathrm{atm}$.`,
        r`Lúc sau lượng khí này nằm gọn trong bóng: $V_2 = 2{,}5$ lít.`,
        r`Nhiệt độ không đổi: $p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{1{,}0 \cdot 6{,}25}{2{,}5}$.`,
        r`Kết quả: $p_2 = 2{,}5\ \mathrm{atm}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một bình thép dung tích $10$ lít chứa khí helium ở áp suất $100\ \mathrm{atm}$. Người ta dùng bình này để bơm bóng bay, mỗi quả bóng sau khi bơm có thể tích $3{,}0$ lít và áp suất $1{,}0\ \mathrm{atm}$. Coi nhiệt độ không đổi. Việc bơm dừng lại khi áp suất khí trong bình giảm còn $1{,}0\ \mathrm{atm}$. Bơm được tất cả bao nhiêu quả bóng?`,
      answer: "330",
      steps: [
        r`Đưa toàn bộ khí trong bình về áp suất $1{,}0\ \mathrm{atm}$: $V = \dfrac{100 \cdot 10}{1{,}0} = 1\,000$ lít.`,
        r`Khi dừng bơm, trong bình vẫn còn $10$ lít khí ở $1{,}0\ \mathrm{atm}$.`,
        r`Thể tích khí (ở $1{,}0\ \mathrm{atm}$) đã vào bóng: $1\,000 - 10 = 990$ lít.`,
        r`Số quả bóng: $\dfrac{990}{3{,}0} = 330$.`,
        r`Vậy bơm được $330$ quả bóng.`,
      ],
    },
  ],
};
