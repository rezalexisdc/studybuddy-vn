// Vật lí 12, chương 1: Nội năng. Định luật 1 của nhiệt động lực học.
const r = String.raw;

export default {
  title: "Nội năng. Định luật 1 của nhiệt động lực học",
  goals: [
    r`Nêu được nội năng là gì và hai cách làm thay đổi nội năng của một vật.`,
    r`Viết được định luật 1 của nhiệt động lực học $\Delta U = A + Q$ và dùng đúng quy ước dấu.`,
    r`Tính được độ biến thiên nội năng, công hoặc nhiệt lượng trong các bài toán đơn giản.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Trời lạnh, em xoa hai bàn tay vào nhau thì tay ấm lên. Hơ tay bên bếp lửa, tay cũng ấm lên. Hai cách làm rất khác nhau nhưng cho cùng một kết quả. Bài này giải thích vì sao.`,
    },
    { type: "heading", text: "Nội năng là gì?" },
    {
      type: "text",
      text: r`Các phân tử chuyển động không ngừng nên có động năng. Giữa các phân tử có lực liên kết nên chúng có thế năng tương tác. Mỗi vật vì thế luôn chứa sẵn một năng lượng ở bên trong.`,
    },
    {
      type: "key",
      title: "Nội năng",
      text: r`Nội năng của một vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật. Kí hiệu $U$, đơn vị jun ($\mathrm{J}$). Nội năng của một vật phụ thuộc vào nhiệt độ và thể tích của vật.`,
    },
    {
      type: "text",
      text: r`Nhiệt độ tăng thì các phân tử chuyển động nhanh hơn, động năng của chúng tăng. Thể tích thay đổi thì khoảng cách giữa các phân tử thay đổi, thế năng tương tác thay đổi. Trong các bài toán, ta thường chỉ quan tâm đến độ biến thiên nội năng $\Delta U$.`,
    },
    { type: "heading", text: "Hai cách làm thay đổi nội năng" },
    {
      type: "table",
      table: {
        head: ["So sánh", "Thực hiện công", "Truyền nhiệt"],
        rows: [
          ["Cách làm", "Tác dụng lực làm vật dịch chuyển hoặc biến dạng: cọ xát, nén khí, đập búa", "Cho vật tiếp xúc với vật có nhiệt độ khác: hơ lửa, nhúng vào nước nóng"],
          ["Năng lượng", "Có sự chuyển hoá từ dạng năng lượng khác (cơ năng) thành nội năng", "Nội năng truyền từ vật này sang vật khác, không đổi dạng"],
          ["Số đo phần năng lượng trao đổi", r`Công $A$`, r`Nhiệt lượng $Q$`],
        ],
      },
    },
    {
      type: "key",
      title: "Nhiệt lượng",
      text: r`Nhiệt lượng $Q$ là phần nội năng mà vật nhận thêm hoặc mất đi trong quá trình truyền nhiệt. Đơn vị: jun ($\mathrm{J}$).`,
    },
    {
      type: "text",
      text: r`Xoa tay là thực hiện công, hơ tay là truyền nhiệt. Cả hai đều làm nội năng của bàn tay tăng. Chú ý: nội năng tăng không có nghĩa là nhiệt độ chắc chắn tăng. Nước đá đang tan nhận nhiệt, nội năng tăng nhưng nhiệt độ vẫn là $0\ ^\circ\mathrm{C}$.`,
    },
    { type: "heading", text: "Định luật 1 của nhiệt động lực học" },
    {
      type: "key",
      title: "Định luật 1",
      text: r`Độ biến thiên nội năng của vật bằng tổng công và nhiệt lượng mà vật nhận được: $\Delta U = A + Q$. Quy ước dấu: $Q > 0$ khi vật nhận nhiệt, $Q < 0$ khi vật truyền nhiệt cho vật khác; $A > 0$ khi vật nhận công, $A < 0$ khi vật thực hiện công lên vật khác. Cả ba đại lượng đều tính bằng $\mathrm{J}$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><rect x="120" y="45" width="100" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="170" y="70" text-anchor="middle">Vật (hệ)</text><text x="170" y="90" text-anchor="middle">ΔU = A + Q</text><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M30,60 H108"/><path d="M118,90 H40"/><path d="M310,60 H232"/><path d="M222,90 H300"/></g><path d="M116,60 l-8,-4 v8 z"/><path d="M32,90 l8,-4 v8 z"/><path d="M224,60 l8,-4 v8 z"/><path d="M308,90 l-8,-4 v8 z"/><text x="20" y="48">Q &gt; 0: nhận nhiệt</text><text x="20" y="112">Q &lt; 0: toả nhiệt</text><text x="320" y="48" text-anchor="end">A &gt; 0: nhận công</text><text x="320" y="112" text-anchor="end">A &lt; 0: thực hiện công</text></svg>`,
      caption: r`Năng lượng đi vào vật mang dấu dương, đi ra khỏi vật mang dấu âm.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: xác định vật đang xét (thường là khối khí trong xilanh).`,
        r`Bước 2: đọc đề để gắn dấu cho $A$ và $Q$. "Khí bị nén", "người ta thực hiện công lên khí": $A > 0$. "Khí giãn nở đẩy pit-tông", "khí thực hiện công": $A < 0$. "Nhận nhiệt", "được nung nóng": $Q > 0$. "Toả nhiệt", "truyền nhiệt ra môi trường": $Q < 0$.`,
        r`Bước 3: thay vào $\Delta U = A + Q$. Nếu $\Delta U > 0$ thì nội năng tăng, $\Delta U < 0$ thì nội năng giảm.`,
      ],
    },
    {
      type: "example",
      q: r`Khí trong một xilanh nhận nhiệt lượng $250\ \mathrm{J}$. Khí nóng lên, giãn nở và thực hiện công $90\ \mathrm{J}$ đẩy pit-tông đi lên. Tính độ biến thiên nội năng của khí.`,
      steps: [
        r`Vật đang xét là khối khí.`,
        r`Khí nhận nhiệt nên $Q = +250\ \mathrm{J}$.`,
        r`Khí thực hiện công nên $A = -90\ \mathrm{J}$.`,
        r`$\Delta U = A + Q = -90 + 250 = 160\ \mathrm{J}$.`,
        r`Vậy nội năng của khí tăng $160\ \mathrm{J}$.`,
      ],
    },
    {
      type: "example",
      q: r`Người ta thực hiện công $120\ \mathrm{J}$ để nén khí trong một xilanh. Nội năng của khí chỉ tăng $45\ \mathrm{J}$. Khí đã nhận hay toả nhiệt, với nhiệt lượng bao nhiêu?`,
      steps: [
        r`Khí nhận công nên $A = +120\ \mathrm{J}$.`,
        r`Nội năng tăng nên $\Delta U = +45\ \mathrm{J}$.`,
        r`Từ $\Delta U = A + Q$ suy ra $Q = \Delta U - A = 45 - 120 = -75\ \mathrm{J}$.`,
        r`$Q < 0$ nên khí truyền nhiệt ra ngoài.`,
        r`Vậy khí đã toả ra môi trường nhiệt lượng $75\ \mathrm{J}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Nội năng là tổng động năng và thế năng của các phân tử cấu tạo nên vật, phụ thuộc nhiệt độ và thể tích. Có hai cách làm thay đổi nội năng: thực hiện công và truyền nhiệt. Định luật 1: $\Delta U = A + Q$. Vật nhận nhiệt thì $Q > 0$, nhận công thì $A > 0$; vật toả nhiệt thì $Q < 0$, thực hiện công thì $A < 0$.`,
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Đề cho "khí thực hiện công 90 J" mà vẫn thay $A = +90\ \mathrm{J}$. Khí thực hiện công thì $A$ âm.`,
        r`Nhầm nhiệt lượng với nhiệt độ. Nhiệt lượng là năng lượng trao đổi (đơn vị $\mathrm{J}$), nhiệt độ cho biết vật nóng hay lạnh.`,
        r`Nói "vật chứa nhiệt lượng". Vật có nội năng; nhiệt lượng chỉ xuất hiện khi có truyền nhiệt.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trường hợp nào sau đây nội năng của vật thay đổi bằng cách thực hiện công?`,
      options: [
        r`Thả đồng xu nóng vào cốc nước lạnh, đồng xu nguội đi.`,
        r`Cọ xát miếng kim loại lên mặt bàn, miếng kim loại nóng lên.`,
        r`Phơi quần áo ngoài nắng, quần áo nóng lên.`,
        r`Đặt nồi nước lên bếp điện đang bật, nước nóng lên.`,
      ],
      answer: 1,
      explain: r`Khi cọ xát, lực ma sát thực hiện công, cơ năng chuyển hoá thành nội năng của miếng kim loại. Ba trường hợp còn lại, nội năng thay đổi do truyền nhiệt.`,
    },
    {
      kind: "choice",
      q: r`Khí trong một xilanh nhận nhiệt lượng $400\ \mathrm{J}$ và thực hiện công $150\ \mathrm{J}$ đẩy pit-tông. Độ biến thiên nội năng của khí là`,
      options: [r`$550\ \mathrm{J}$.`, r`$-250\ \mathrm{J}$.`, r`$-550\ \mathrm{J}$.`, r`$250\ \mathrm{J}$.`],
      answer: 3,
      steps: [
        r`Khí nhận nhiệt: $Q = +400\ \mathrm{J}$.`,
        r`Khí thực hiện công: $A = -150\ \mathrm{J}$.`,
        r`$\Delta U = A + Q = -150 + 400 = 250\ \mathrm{J}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Người ta ấn pit-tông để nén khí trong một xilanh, thực hiện lên khí một công $80\ \mathrm{J}$. Trong quá trình đó, khí truyền ra môi trường nhiệt lượng $30\ \mathrm{J}$. Áp dụng định luật 1 của nhiệt động lực học $\Delta U = A + Q$ cho khối khí.`,
      statements: [
        {
          text: r`Theo quy ước dấu, $A = +80\ \mathrm{J}$.`,
          answer: true,
          explain: r`Khí bị nén, tức là khí nhận công, nên $A > 0$.`,
        },
        {
          text: r`Theo quy ước dấu, $Q = +30\ \mathrm{J}$.`,
          answer: false,
          explain: r`Khí truyền nhiệt ra môi trường nên $Q = -30\ \mathrm{J}$.`,
        },
        {
          text: r`Nội năng của khí tăng $50\ \mathrm{J}$.`,
          answer: true,
          steps: [r`$A = +80\ \mathrm{J}$, $Q = -30\ \mathrm{J}$.`, r`$\Delta U = A + Q = 80 - 30 = 50\ \mathrm{J}$.`, r`$\Delta U > 0$ nên nội năng tăng $50\ \mathrm{J}$.`],
        },
        {
          text: r`Nếu xilanh cách nhiệt hoàn toàn thì với cùng công nén đó, nội năng của khí tăng $110\ \mathrm{J}$.`,
          answer: false,
          explain: r`Cách nhiệt hoàn toàn thì $Q = 0$, nên $\Delta U = A = 80\ \mathrm{J}$, không phải $110\ \mathrm{J}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một lượng khí trong xilanh được cung cấp nhiệt lượng $180\ \mathrm{J}$. Khí giãn nở, đẩy pit-tông dịch chuyển $0{,}05\ \mathrm{m}$ bằng một lực không đổi có độ lớn $1\,200\ \mathrm{N}$, cùng hướng với hướng dịch chuyển. Độ biến thiên nội năng của khí là bao nhiêu $\mathrm{J}$?`,
      answer: "120",
      steps: [
        r`Công khí thực hiện lên pit-tông: $F \cdot s = 1\,200 \cdot 0{,}05 = 60\ \mathrm{J}$.`,
        r`Khí thực hiện công nên $A = -60\ \mathrm{J}$.`,
        r`Khí nhận nhiệt nên $Q = +180\ \mathrm{J}$.`,
        r`$\Delta U = A + Q = -60 + 180 = 120\ \mathrm{J}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong một quá trình, nội năng của một khối khí giảm $40\ \mathrm{J}$ trong khi khí thực hiện công $65\ \mathrm{J}$ lên pit-tông. Khí đã nhận nhiệt lượng bao nhiêu $\mathrm{J}$?`,
      answer: "25",
      steps: [
        r`Nội năng giảm: $\Delta U = -40\ \mathrm{J}$.`,
        r`Khí thực hiện công: $A = -65\ \mathrm{J}$.`,
        r`$Q = \Delta U - A = -40 - (-65) = 25\ \mathrm{J}$.`,
        r`$Q > 0$: khí nhận nhiệt lượng $25\ \mathrm{J}$.`,
      ],
    },
  ],
};
