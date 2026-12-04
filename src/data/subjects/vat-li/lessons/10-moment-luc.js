// Vật lí 10, chương 3: Moment lực. Cân bằng của vật rắn.
const r = String.raw;

export default {
  title: "Moment lực. Cân bằng của vật rắn",
  goals: [
    r`Nêu được moment lực đặc trưng cho tác dụng làm quay của lực và tính được $M = F \cdot d$.`,
    r`Xác định được cánh tay đòn $d$: khoảng cách từ trục quay đến giá của lực.`,
    r`Dùng được quy tắc moment để giải bài toán đòn bẩy, bập bênh, đòn gánh.`,
    r`Nêu được ngẫu lực, moment ngẫu lực và điều kiện cân bằng của vật rắn.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Đẩy cánh cửa ở mép xa bản lề, cửa mở nhẹ nhàng. Đẩy ở sát bản lề với cùng sức, cửa gần như không nhúc nhích. Cùng một lực mà tác dụng làm quay lại khác hẳn nhau. Bài này cho em một đại lượng đo đúng "khả năng làm quay" đó: moment lực.`,
    },
    { type: "heading", text: "Moment lực" },
    {
      type: "key",
      title: "Moment lực",
      text: r`Moment lực đối với một trục quay đặc trưng cho tác dụng làm quay của lực, bằng tích độ lớn của lực với cánh tay đòn: $M = F \cdot d$. Cánh tay đòn $d$ (m) là khoảng cách từ trục quay đến giá của lực. Đơn vị moment lực là niutơn mét ($\mathrm{N \cdot m}$).`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><polygon points="85,110 77.5,123 62.5,123 55,110 62.5,97 77.5,97"/><circle cx="70" cy="110" r="4"/><path d="M85 102 H250 V118 H85"/><line x1="250" y1="118" x2="250" y2="170" stroke="#38b6ff" stroke-width="2.4"/><path d="M250 180 l-4.5 -10 h9 z" fill="#38b6ff" stroke="none"/><g stroke-width="1.1"><line x1="70" y1="70" x2="70" y2="90"/><line x1="250" y1="70" x2="250" y2="96"/><line x1="80" y1="80" x2="240" y2="80"/></g><g fill="currentColor" stroke="none"><path d="M70 80 l10 -4.5 v9 z"/><path d="M250 80 l-10 -4.5 v9 z"/><text x="160" y="72" font-size="15" text-anchor="middle">d</text><text x="70" y="148" font-size="14" text-anchor="middle">O</text><text x="262" y="160" font-size="15">F</text></g></svg>`,
      caption: r`Cờ lê vặn đai ốc quanh trục O. Lực F vuông góc với cán cờ lê, nên cánh tay đòn d bằng khoảng cách từ O đến điểm đặt lực.`,
    },
    {
      type: "text",
      text: r`Moment càng lớn khi lực càng lớn hoặc cánh tay đòn càng dài. Vì vậy tay nắm cửa đặt xa bản lề, cờ lê có cán dài. Nếu giá của lực đi qua trục quay thì $d = 0$, $M = 0$: lực không làm vật quay. Nếu lực xiên góc $\alpha$ so với thanh thì $d = l\sin\alpha$, với $l$ là khoảng cách từ trục đến điểm đặt lực.`,
    },
    {
      type: "example",
      q: r`Dùng cờ lê có cán dài $20\ \mathrm{cm}$ (tính từ trục đai ốc đến điểm đặt tay) để vặn đai ốc, tay tác dụng lực $50\ \mathrm{N}$. Tính moment lực khi: a) lực vuông góc với cán cờ lê; b) lực hợp với cán cờ lê góc $30^\circ$.`,
      steps: [
        r`Đổi $l = 20\ \mathrm{cm} = 0{,}2\ \mathrm{m}$.`,
        r`a) Lực vuông góc với cán: $d = l = 0{,}2\ \mathrm{m}$, nên $M = F \cdot d = 50 \cdot 0{,}2 = 10\ \mathrm{N \cdot m}$.`,
        r`b) Lực xiên $30^\circ$: $d = l\sin 30^\circ = 0{,}2 \cdot 0{,}5 = 0{,}1\ \mathrm{m}$.`,
        r`$M = 50 \cdot 0{,}1 = 5\ \mathrm{N \cdot m}$: chỉ bằng một nửa. Muốn vặn hiệu quả, hãy đặt lực vuông góc với cán.`,
      ],
    },
    { type: "heading", text: "Quy tắc moment" },
    {
      type: "key",
      title: "Quy tắc moment lực",
      text: r`Muốn một vật có trục quay cố định ở trạng thái cân bằng, tổng các moment lực làm vật quay theo chiều kim đồng hồ phải bằng tổng các moment lực làm vật quay ngược chiều kim đồng hồ: $\sum M_1 = \sum M_2$ (chỉ số 1 cho chiều kim đồng hồ, chỉ số 2 cho chiều ngược lại).`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 175" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="130" x2="300" y2="130"/><polygon points="160,104 145,130 175,130"/><rect x="30" y="98" width="260" height="6"/><rect x="55" y="70" width="30" height="28"/><rect x="205" y="70" width="30" height="28"/><g stroke-width="1.1"><line x1="70" y1="44" x2="70" y2="62"/><line x1="160" y1="44" x2="160" y2="62"/><line x1="220" y1="44" x2="220" y2="62"/><line x1="76" y1="53" x2="154" y2="53"/><line x1="166" y1="53" x2="214" y2="53"/></g><g stroke="#38b6ff" stroke-width="2.2"><line x1="70" y1="106" x2="70" y2="150"/><line x1="220" y1="106" x2="220" y2="150"/></g><g fill="#38b6ff" stroke="none"><path d="M70 160 l-4.5 -10 h9 z"/><path d="M220 160 l-4.5 -10 h9 z"/></g><g fill="currentColor" stroke="none"><path d="M70 53 l8 -3.5 v7 z"/><path d="M160 53 l-8 -3.5 v7 z"/><path d="M160 53 l8 -3.5 v7 z"/><path d="M220 53 l-8 -3.5 v7 z"/><text x="70" y="89" font-size="14" text-anchor="middle">A</text><text x="220" y="89" font-size="14" text-anchor="middle">B</text><text x="115" y="38" font-size="13" text-anchor="middle">1,5 m</text><text x="190" y="38" font-size="13" text-anchor="middle">d</text><text x="82" y="156" font-size="14">P<tspan font-size="10" dy="4">A</tspan></text><text x="232" y="156" font-size="14">P<tspan font-size="10" dy="4">B</tspan></text></g></svg>`,
      caption: r`Bập bênh quay quanh trục ở giữa. Trọng lực của A làm bập bênh quay theo một chiều, trọng lực của B làm nó quay theo chiều ngược lại.`,
    },
    {
      type: "example",
      q: r`Bạn A nặng $30\ \mathrm{kg}$ ngồi trên bập bênh, cách trục quay $1{,}5\ \mathrm{m}$. Bạn B nặng $45\ \mathrm{kg}$ phải ngồi ở phía bên kia, cách trục bao xa để bập bênh cân bằng nằm ngang? Bỏ qua khối lượng của tấm ván (hoặc coi trọng tâm ván nằm đúng tại trục).`,
      steps: [
        r`Trọng lực của A và của B làm bập bênh quay theo hai chiều ngược nhau.`,
        r`Quy tắc moment: $m_{\text{A}} g \cdot d_{\text{A}} = m_{\text{B}} g \cdot d_{\text{B}}$; $g$ ở hai vế triệt tiêu.`,
        r`$d_{\text{B}} = \dfrac{m_{\text{A}} d_{\text{A}}}{m_{\text{B}}} = \dfrac{30 \cdot 1{,}5}{45}$.`,
        r`$d_{\text{B}} = 1\ \mathrm{m}$: bạn nặng hơn phải ngồi gần trục hơn.`,
      ],
    },
    { type: "heading", text: "Ngẫu lực" },
    {
      type: "key",
      title: "Ngẫu lực",
      text: r`Ngẫu lực là hệ hai lực song song, ngược chiều, có độ lớn bằng nhau, cùng tác dụng vào một vật nhưng có giá khác nhau. Ngẫu lực chỉ làm vật quay, không làm vật chuyển động tịnh tiến. Moment ngẫu lực: $M = F \cdot d$, với $F$ là độ lớn mỗi lực, $d$ là khoảng cách giữa hai giá của hai lực.`,
    },
    {
      type: "text",
      text: r`Ví dụ ngẫu lực: hai tay xoay vô lăng ô tô, vặn vòi nước, vặn nắp chai. Hai tay nắm ở hai đầu một đường kính dài $40\ \mathrm{cm}$ của vô lăng, mỗi tay tác dụng lực $20\ \mathrm{N}$ tiếp tuyến với vành thì $M = 20 \cdot 0{,}4 = 8\ \mathrm{N \cdot m}$.`,
    },
    {
      type: "key",
      title: "Điều kiện cân bằng của vật rắn",
      text: r`Một vật rắn cân bằng khi thoả mãn đồng thời hai điều kiện: tổng các lực tác dụng lên vật bằng 0 (vật không chuyển động tịnh tiến) và tổng các moment lực đối với một trục bất kì bằng 0 (vật không quay).`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$M = F \cdot d$, $d$ là khoảng cách từ trục quay đến giá của lực, đơn vị $\mathrm{N \cdot m}$. Cân bằng quanh trục cố định: tổng moment thuận chiều kim đồng hồ bằng tổng moment ngược chiều. Ngẫu lực: $M = F \cdot d$ với $d$ là khoảng cách giữa hai giá. Vật rắn cân bằng: hợp lực bằng 0 và tổng moment bằng 0.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: lấy cánh tay đòn bằng khoảng cách từ trục đến điểm đặt lực khi lực xiên. Phải lấy khoảng cách từ trục đến giá của lực.`,
        r`Lỗi hay gặp: quên đổi cm ra m trước khi tính moment.`,
        r`Lỗi hay gặp: chỉ xét moment mà quên lực của trục quay. Với bập bênh, trục vẫn đỡ một lực bằng tổng trọng lượng; lực này không tạo moment vì đi qua trục.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cánh tay đòn của một lực đối với một trục quay là`,
      options: [
        r`khoảng cách từ trục quay đến điểm đặt của lực.`,
        r`chiều dài của vật bị quay.`,
        r`độ dài của vectơ lực.`,
        r`khoảng cách từ trục quay đến giá của lực.`,
      ],
      answer: 3,
      explain: r`Cánh tay đòn là khoảng cách (vuông góc) từ trục quay đến giá của lực. Nó chỉ bằng khoảng cách tới điểm đặt khi lực vuông góc với đoạn nối trục và điểm đặt.`,
    },
    {
      kind: "choice",
      q: r`Một người đẩy cánh cửa bằng lực $40\ \mathrm{N}$ vuông góc với mặt cửa, tại điểm cách trục bản lề $0{,}8\ \mathrm{m}$. Moment của lực đối với trục bản lề là`,
      options: [r`$32\ \mathrm{N \cdot m}$.`, r`$50\ \mathrm{N \cdot m}$.`, r`$3{,}2\ \mathrm{N \cdot m}$.`, r`$40{,}8\ \mathrm{N \cdot m}$.`],
      answer: 0,
      steps: [
        r`Lực vuông góc với mặt cửa nên cánh tay đòn $d = 0{,}8\ \mathrm{m}$.`,
        r`$M = F \cdot d = 40 \cdot 0{,}8 = 32\ \mathrm{N \cdot m}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một thanh cứng, nhẹ, dài $1{,}2\ \mathrm{m}$ có thể quay quanh trục nằm ngang đi qua trung điểm O của thanh. Treo một vật $6\ \mathrm{kg}$ vào đầu A của thanh. Lấy $g = 10\ \mathrm{m/s^2}$.`,
      statements: [
        {
          text: r`Moment của trọng lực vật treo ở A đối với trục O là $36\ \mathrm{N \cdot m}$.`,
          answer: true,
          steps: [r`$OA = \dfrac{1{,}2}{2} = 0{,}6\ \mathrm{m}$, trọng lực $P = 6 \cdot 10 = 60\ \mathrm{N}$.`, r`$M = 60 \cdot 0{,}6 = 36\ \mathrm{N \cdot m}$. Phát biểu đúng.`],
        },
        {
          text: r`Treo thêm một vật $9\ \mathrm{kg}$ ở phía bên kia, cách O một đoạn $0{,}4\ \mathrm{m}$, thì thanh cân bằng nằm ngang.`,
          answer: true,
          steps: [r`Moment của vật $9\ \mathrm{kg}$: $9 \cdot 10 \cdot 0{,}4 = 36\ \mathrm{N \cdot m}$.`, r`Bằng moment $36\ \mathrm{N \cdot m}$ của vật ở A, theo chiều ngược lại: thanh cân bằng. Phát biểu đúng.`],
        },
        {
          text: r`Treo một vật $4\ \mathrm{kg}$ ở đầu B (đầu còn lại) thì thanh cân bằng nằm ngang.`,
          answer: false,
          steps: [r`$OB = 0{,}6\ \mathrm{m}$, moment của vật $4\ \mathrm{kg}$: $4 \cdot 10 \cdot 0{,}6 = 24\ \mathrm{N \cdot m}$.`, r`$24 \ne 36$, thanh quay về phía A. Phát biểu sai.`],
        },
        {
          text: r`Khi thanh cân bằng như ở ý thứ hai, trục O không tác dụng lực nào lên thanh.`,
          answer: false,
          steps: [
            r`Thanh cân bằng nên hợp lực bằng 0. Hai vật kéo thanh xuống tổng cộng $60 + 90 = 150\ \mathrm{N}$.`,
            r`Trục O phải đỡ thanh một lực $150\ \mathrm{N}$ hướng lên. Lực này không tạo moment vì đi qua trục. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Hai lực của một ngẫu lực có độ lớn $15\ \mathrm{N}$, giá của hai lực cách nhau $24\ \mathrm{cm}$. Moment của ngẫu lực bằng bao nhiêu $\mathrm{N \cdot m}$ (làm tròn đến hàng phần mười)?`,
      answer: "3,6",
      steps: [
        r`Đổi $d = 24\ \mathrm{cm} = 0{,}24\ \mathrm{m}$.`,
        r`$M = F \cdot d = 15 \cdot 0{,}24$.`,
        r`$M = 3{,}6\ \mathrm{N \cdot m}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một người gánh hai thúng bằng một chiếc đòn gánh dài $1{,}5\ \mathrm{m}$: thúng gạo $30\ \mathrm{kg}$ treo ở đầu A, thúng ngô $20\ \mathrm{kg}$ treo ở đầu B. Bỏ qua khối lượng đòn gánh. Vai người phải đặt cách đầu A bao nhiêu mét để đòn gánh cân bằng nằm ngang (làm tròn đến hàng phần mười)?`,
      answer: "0,6",
      steps: [
        r`Gọi $x$ là khoảng cách từ vai đến A, thì vai cách B một đoạn $1{,}5 - x$.`,
        r`Quy tắc moment với trục quay ở vai: $30g \cdot x = 20g \cdot (1{,}5 - x)$.`,
        r`$30x = 30 - 20x$, nên $50x = 30$.`,
        r`$x = 0{,}6\ \mathrm{m}$: vai gần thúng nặng hơn.`,
      ],
    },
  ],
};
