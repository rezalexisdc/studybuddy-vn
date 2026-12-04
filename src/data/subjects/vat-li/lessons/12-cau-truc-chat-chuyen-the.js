// Vật lí 12, chương 1: Cấu trúc của chất. Sự chuyển thể.
const r = String.raw;

export default {
  title: "Cấu trúc của chất. Sự chuyển thể",
  goals: [
    r`Nêu được mô hình động học phân tử về cấu tạo chất và dùng nó để giải thích cấu trúc của chất rắn, chất lỏng, chất khí.`,
    r`Giải thích được sự nóng chảy, sự bay hơi, sự sôi và sự ngưng tụ bằng chuyển động của phân tử.`,
    r`Đọc được đồ thị nhiệt độ theo thời gian của chất rắn kết tinh và chất rắn vô định hình.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Viên nước đá để ngoài tủ lạnh sẽ tan thành nước. Đun nước đủ lâu thì nước biến thành hơi. Vẫn là những phân tử nước ấy, vì sao lúc thì cứng, lúc thì chảy được, lúc lại bay khắp phòng?`,
    },
    { type: "heading", text: "Mô hình động học phân tử về cấu tạo chất" },
    {
      type: "key",
      title: "Ba nội dung của mô hình",
      text: r`Các chất được cấu tạo từ các hạt riêng biệt gọi là phân tử. Các phân tử chuyển động không ngừng; nhiệt độ của vật càng cao thì các phân tử chuyển động càng nhanh. Giữa các phân tử có lực hút và lực đẩy, gọi chung là lực liên kết phân tử.`,
    },
    {
      type: "text",
      text: r`Chuyển động hỗn loạn không ngừng của các phân tử gọi là chuyển động nhiệt. Các phân tử càng ở gần nhau thì lực liên kết giữa chúng càng mạnh. Chất ở thể nào là do "cuộc giằng co" giữa lực liên kết (giữ các phân tử lại) và chuyển động nhiệt (làm chúng tách ra).`,
    },
    { type: "heading", text: "Cấu trúc của chất rắn, chất lỏng, chất khí" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 140" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor" stroke="none"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="15" y="15" width="90" height="90"/><rect x="125" y="15" width="90" height="90"/><rect x="235" y="15" width="90" height="90"/></g><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="27" cy="27" r="9"/><circle cx="27" cy="49" r="9"/><circle cx="27" cy="71" r="9"/><circle cx="27" cy="93" r="9"/><circle cx="49" cy="27" r="9"/><circle cx="49" cy="49" r="9"/><circle cx="49" cy="71" r="9"/><circle cx="49" cy="93" r="9"/><circle cx="71" cy="27" r="9"/><circle cx="71" cy="49" r="9"/><circle cx="71" cy="71" r="9"/><circle cx="71" cy="93" r="9"/><circle cx="93" cy="27" r="9"/><circle cx="93" cy="49" r="9"/><circle cx="93" cy="71" r="9"/><circle cx="93" cy="93" r="9"/><circle cx="135" cy="96" r="8"/><circle cx="152" cy="95" r="8"/><circle cx="169" cy="97" r="8"/><circle cx="186" cy="95" r="8"/><circle cx="203" cy="96" r="8"/><circle cx="143" cy="80" r="8"/><circle cx="160" cy="79" r="8"/><circle cx="178" cy="81" r="8"/><circle cx="196" cy="79" r="8"/><circle cx="134" cy="64" r="8"/><circle cx="152" cy="63" r="8"/><circle cx="170" cy="65" r="8"/><circle cx="189" cy="63" r="8"/><circle cx="205" cy="66" r="8"/><circle cx="250" cy="30" r="8"/><circle cx="300" cy="45" r="8"/><circle cx="270" cy="70" r="8"/><circle cx="312" cy="90" r="8"/><circle cx="245" cy="95" r="8"/></g><g text-anchor="middle"><text x="60" y="128">Thể rắn</text><text x="170" y="128">Thể lỏng</text><text x="280" y="128">Thể khí</text></g></svg>`,
      caption: r`Cách sắp xếp các phân tử ở ba thể. Từ rắn sang khí, các phân tử ở xa nhau dần và chuyển động tự do hơn.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Thể rắn", "Thể lỏng", "Thể khí"],
        rows: [
          ["Khoảng cách giữa các phân tử", "Rất nhỏ", "Nhỏ (lớn hơn thể rắn một chút)", "Rất lớn so với kích thước phân tử"],
          ["Lực liên kết phân tử", "Rất mạnh", "Yếu hơn thể rắn", "Rất yếu"],
          ["Chuyển động của phân tử", "Dao động quanh vị trí cân bằng cố định", "Dao động quanh vị trí cân bằng, vị trí này luôn dịch chuyển", "Chuyển động hỗn loạn, tự do"],
          ["Hình dạng và thể tích", "Có hình dạng và thể tích riêng", "Có thể tích riêng, có hình dạng của bình chứa", "Không có hình dạng và thể tích riêng, chiếm hết bình chứa"],
        ],
      },
    },
    { type: "heading", text: "Sự chuyển thể" },
    {
      type: "list",
      items: [
        r`Nóng chảy: thể rắn chuyển sang thể lỏng. Quá trình ngược lại là đông đặc.`,
        r`Hoá hơi: thể lỏng chuyển sang thể khí (hơi). Quá trình ngược lại là ngưng tụ.`,
        r`Thăng hoa: thể rắn chuyển thẳng sang thể khí, ví dụ băng khô. Quá trình ngược lại là ngưng kết.`,
      ],
    },
    { type: "heading", text: "Giải thích sự nóng chảy" },
    {
      type: "text",
      text: r`Khi nung nóng một chất rắn kết tinh (nước đá, kim loại, muối ăn...), các phân tử dao động mạnh dần nên nhiệt độ tăng. Đến nhiệt độ nóng chảy, một số phân tử thắng được lực liên kết và rời khỏi mạng tinh thể: chất bắt đầu chảy lỏng. Từ lúc đó, năng lượng nhận thêm chỉ dùng để phá vỡ tiếp mạng tinh thể, nên nhiệt độ không đổi cho đến khi chất nóng chảy hết.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,172 H322"/><path d="M46,172 V14"/></g><path d="M328,172 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><path d="M46,95 H120" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"/><polyline points="46,150 120,95 215,95 290,40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M46,160 C120,150 200,125 300,78" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 4"/><text x="330" y="192" text-anchor="end">Thời gian</text><text x="56" y="18">Nhiệt độ</text><text x="40" y="99" text-anchor="end">t₀</text><text x="168" y="88" text-anchor="middle">đang nóng chảy</text><text x="285" y="30" text-anchor="end">Chất rắn kết tinh</text><text x="325" y="112" text-anchor="end">Chất rắn vô định hình</text></svg>`,
      caption: r`Đồ thị nhiệt độ theo thời gian khi nung nóng: chất rắn kết tinh có đoạn nằm ngang ở nhiệt độ nóng chảy t₀, chất rắn vô định hình thì không.`,
    },
    {
      type: "key",
      title: "Chất rắn kết tinh và chất rắn vô định hình",
      text: r`Chất rắn kết tinh có nhiệt độ nóng chảy xác định; trong suốt lúc nóng chảy, nhiệt độ của nó không đổi. Chất rắn vô định hình (thuỷ tinh, nhựa đường, cao su...) không có nhiệt độ nóng chảy xác định: khi nung nóng, nó mềm dần rồi chảy lỏng, nhiệt độ tăng liên tục.`,
    },
    { type: "heading", text: "Giải thích sự hoá hơi: bay hơi và sôi" },
    {
      type: "text",
      text: r`Các phân tử chất lỏng chuyển động với tốc độ khác nhau. Một số phân tử ở gần mặt thoáng có động năng đủ lớn, thắng được lực hút của các phân tử khác và thoát ra ngoài: đó là sự bay hơi. Ngược lại, các phân tử hơi chuyển động hỗn loạn, có phân tử va vào mặt thoáng và bị giữ lại: đó là sự ngưng tụ. Hai quá trình này luôn xảy ra cùng lúc.`,
    },
    {
      type: "text",
      text: r`Khi đun chất lỏng đến nhiệt độ sôi, các bọt hơi hình thành trong lòng chất lỏng, lớn dần, nổi lên và vỡ ra ở mặt thoáng: đó là sự sôi. Trong lúc sôi, năng lượng nhận thêm dùng để tách các phân tử ra khỏi chất lỏng, nên nhiệt độ không đổi.`,
    },
    {
      type: "table",
      table: {
        head: ["So sánh", "Bay hơi", "Sôi"],
        rows: [
          ["Xảy ra ở đâu", "Chỉ trên mặt thoáng", "Cả trong lòng chất lỏng và trên mặt thoáng"],
          ["Xảy ra ở nhiệt độ nào", "Ở mọi nhiệt độ của chất lỏng", "Ở nhiệt độ sôi (xác định với mỗi chất, phụ thuộc áp suất trên mặt thoáng)"],
          ["Nhiệt độ của chất lỏng", "Có thể thay đổi", "Không đổi trong suốt lúc sôi"],
        ],
      },
    },
    {
      type: "example",
      q: r`Người ta nung nóng đều một chất rắn X và vẽ được đồ thị nhiệt độ theo thời gian như hình. X là chất rắn kết tinh hay vô định hình? Nhiệt độ nóng chảy của X là bao nhiêu? Quá trình nóng chảy kéo dài bao lâu? Ở phút thứ 7, X ở thể nào?`,
      figure: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,172 H322"/><path d="M46,172 V14"/></g><path d="M328,172 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><g stroke="currentColor" stroke-width="1.5"><path d="M88.3,169 v6"/><path d="M130.7,169 v6"/><path d="M173,169 v6"/><path d="M215.3,169 v6"/><path d="M257.7,169 v6"/><path d="M300,169 v6"/><path d="M43,143.6 h6"/><path d="M43,115.2 h6"/><path d="M43,86.8 h6"/><path d="M43,58.4 h6"/><path d="M43,30 h6"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M46,58.4 H130.7 V172"/><path d="M46,58.4 H257.7 V172"/></g><g text-anchor="middle"><text x="46" y="188">0</text><text x="88.3" y="188">2</text><text x="130.7" y="188">4</text><text x="173" y="188">6</text><text x="215.3" y="188">8</text><text x="257.7" y="188">10</text><text x="300" y="188">12</text></g><g text-anchor="end"><text x="39" y="147.6">20</text><text x="39" y="119.2">40</text><text x="39" y="90.8">60</text><text x="39" y="62.4">80</text><text x="39" y="34">100</text></g><text x="330" y="204" text-anchor="end">t (phút)</text><text x="56" y="18">T (°C)</text><polyline points="46,129.4 130.7,58.4 257.7,58.4 300,30" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="129.4" r="3"/><circle cx="130.7" cy="58.4" r="3"/><circle cx="257.7" cy="58.4" r="3"/><circle cx="300" cy="30" r="3"/></svg>`,
      steps: [
        r`Tìm đoạn nằm ngang trên đồ thị: từ phút thứ 4 đến phút thứ 10, nhiệt độ giữ ở $80\ ^\circ\mathrm{C}$.`,
        r`Có đoạn nằm ngang nghĩa là X có nhiệt độ nóng chảy xác định, nên X là chất rắn kết tinh.`,
        r`Nhiệt độ nóng chảy của X là $80\ ^\circ\mathrm{C}$.`,
        r`Thời gian nóng chảy: $10 - 4 = 6$ phút.`,
        r`Phút thứ 7 nằm trong đoạn nằm ngang, nên X đang nóng chảy: một phần ở thể rắn, một phần ở thể lỏng.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Chất được cấu tạo từ các phân tử chuyển động không ngừng, giữa chúng có lực liên kết. Thể rắn: phân tử gần nhau, liên kết mạnh, dao động quanh vị trí cân bằng cố định; thể khí: phân tử ở xa nhau, liên kết rất yếu, chuyển động hỗn loạn; thể lỏng nằm giữa hai thể đó. Chất rắn kết tinh nóng chảy ở một nhiệt độ xác định, trong lúc nóng chảy nhiệt độ không đổi. Bay hơi xảy ra trên mặt thoáng ở mọi nhiệt độ; sôi xảy ra cả trong lòng chất lỏng ở nhiệt độ sôi.`,
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Cho rằng nhiệt độ không đổi thì vật không nhận nhiệt. Trong lúc nóng chảy và sôi, vật vẫn nhận nhiệt liên tục.`,
        r`Nghĩ rằng nước chỉ bay hơi khi đạt $100\ ^\circ\mathrm{C}$. Quần áo ướt vẫn khô ở nhiệt độ phòng nhờ sự bay hơi.`,
        r`Nói phân tử chất rắn đứng yên. Chúng vẫn dao động quanh vị trí cân bằng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo mô hình động học phân tử, phát biểu nào sau đây đúng với chất ở thể khí?`,
      options: [
        r`Các phân tử dao động quanh những vị trí cân bằng cố định.`,
        r`Lực liên kết giữa các phân tử rất mạnh nên chất khí có thể tích riêng.`,
        r`Các phân tử ở rất xa nhau và chuyển động hỗn loạn không ngừng.`,
        r`Các phân tử đứng yên khi nhiệt độ của khí được giữ không đổi.`,
      ],
      answer: 2,
      explain: r`Ở thể khí, khoảng cách giữa các phân tử rất lớn so với kích thước của chúng, lực liên kết rất yếu nên các phân tử chuyển động hỗn loạn, tự do. Dao động quanh vị trí cân bằng cố định là đặc điểm của thể rắn; phân tử không bao giờ đứng yên.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào sau đây về sự bay hơi và sự sôi của một chất lỏng là đúng?`,
      options: [
        r`Sự bay hơi xảy ra trên mặt thoáng, ở bất kì nhiệt độ nào của chất lỏng.`,
        r`Sự bay hơi chỉ xảy ra khi chất lỏng đạt đến nhiệt độ sôi.`,
        r`Sự sôi chỉ xảy ra trên mặt thoáng của chất lỏng.`,
        r`Trong lúc sôi ở áp suất không đổi, nhiệt độ chất lỏng tăng dần.`,
      ],
      answer: 0,
      explain: r`Bay hơi xảy ra trên mặt thoáng và ở mọi nhiệt độ. Sôi xảy ra cả trong lòng chất lỏng lẫn trên mặt thoáng, ở nhiệt độ sôi, và trong lúc sôi nhiệt độ không đổi.`,
    },
    {
      kind: "tf",
      q: r`Một chất lỏng nguyên chất được để nguội dần trong phòng. Đồ thị nhiệt độ của nó theo thời gian như hình.`,
      figure: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,172 H322"/><path d="M46,172 V14"/></g><path d="M328,172 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><g stroke="currentColor" stroke-width="1.5"><path d="M71.4,169 v6"/><path d="M96.8,169 v6"/><path d="M122.2,169 v6"/><path d="M147.6,169 v6"/><path d="M173,169 v6"/><path d="M198.4,169 v6"/><path d="M223.8,169 v6"/><path d="M249.2,169 v6"/><path d="M274.6,169 v6"/><path d="M300,169 v6"/><path d="M43,143.6 h6"/><path d="M43,115.2 h6"/><path d="M43,86.8 h6"/><path d="M43,58.4 h6"/><path d="M43,30 h6"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M46,86.8 H122.2 V172"/><path d="M46,86.8 H249.2 V172"/><path d="M46,115.2 H300 V172"/></g><g text-anchor="middle"><text x="46" y="188">0</text><text x="71.4" y="188">1</text><text x="96.8" y="188">2</text><text x="122.2" y="188">3</text><text x="147.6" y="188">4</text><text x="173" y="188">5</text><text x="198.4" y="188">6</text><text x="223.8" y="188">7</text><text x="249.2" y="188">8</text><text x="274.6" y="188">9</text><text x="300" y="188">10</text></g><g text-anchor="end"><text x="39" y="147.6">20</text><text x="39" y="119.2">40</text><text x="39" y="90.8">60</text><text x="39" y="62.4">80</text><text x="39" y="34">100</text></g><text x="330" y="204" text-anchor="end">t (phút)</text><text x="56" y="18">T (°C)</text><polyline points="46,44.2 122.2,86.8 249.2,86.8 300,115.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="44.2" r="3"/><circle cx="122.2" cy="86.8" r="3"/><circle cx="249.2" cy="86.8" r="3"/><circle cx="300" cy="115.2" r="3"/></svg>`,
      statements: [
        {
          text: r`Nhiệt độ đông đặc của chất này là $60\ ^\circ\mathrm{C}$.`,
          answer: true,
          explain: r`Đoạn nằm ngang của đồ thị ở $60\ ^\circ\mathrm{C}$: đó là lúc chất đang đông đặc.`,
        },
        {
          text: r`Quá trình đông đặc kéo dài 8 phút.`,
          answer: false,
          explain: r`Chất đông đặc từ phút thứ 3 đến phút thứ 8, tức là kéo dài $8 - 3 = 5$ phút.`,
        },
        {
          text: r`Ở phút thứ 5, chất tồn tại ở cả thể rắn và thể lỏng.`,
          answer: true,
          explain: r`Phút thứ 5 nằm trong đoạn nằm ngang: chất đang đông đặc nên có cả phần rắn lẫn phần lỏng.`,
        },
        {
          text: r`Từ phút thứ 3 đến phút thứ 8, chất không truyền nhiệt ra môi trường vì nhiệt độ của nó không đổi.`,
          answer: false,
          explain: r`Chất vẫn nóng hơn phòng nên vẫn toả nhiệt. Trong lúc đông đặc, phần năng lượng toả ra lấy từ việc các phân tử liên kết lại thành mạng tinh thể, nên nhiệt độ không giảm.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một học sinh nung nóng băng phiến và ghi nhiệt độ sau mỗi phút như bảng. Nhiệt độ nóng chảy của băng phiến trong thí nghiệm này là bao nhiêu $^\circ\mathrm{C}$?`,
      table: {
        head: ["Thời gian (phút)", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
        rows: [[r`Nhiệt độ ($^\circ\mathrm{C}$)`, "66", "71", "76", "80", "80", "80", "80", "80", "83", "88"]],
      },
      answer: "80",
      explain: r`Từ phút thứ 3 đến phút thứ 7 nhiệt độ giữ nguyên ở $80\ ^\circ\mathrm{C}$ dù vẫn được nung: băng phiến đang nóng chảy. Vậy nhiệt độ nóng chảy là $80\ ^\circ\mathrm{C}$.`,
    },
    {
      kind: "choice",
      q: r`Một chất rắn kết tinh đang nóng chảy. Nhiệt lượng mà nó nhận được trong lúc này dùng để`,
      options: [
        r`làm các phân tử chuyển động nhiệt nhanh hơn.`,
        r`làm tăng nhiệt độ của phần chất đã chảy lỏng.`,
        r`kéo các phân tử lại gần nhau hơn.`,
        r`phá vỡ liên kết giữa các phân tử trong mạng tinh thể.`,
      ],
      answer: 3,
      explain: r`Trong lúc nóng chảy, nhiệt độ không đổi nên chuyển động nhiệt của các phân tử không nhanh lên. Năng lượng nhận được dùng để phá vỡ mạng tinh thể, chuyển chất từ thể rắn sang thể lỏng.`,
    },
  ],
};
