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
      svg: r`@@FIG:ba-the@@`,
      caption: r`Cách sắp xếp các phân tử ở ba thể. Từ rắn sang khí, các phân tử ở xa nhau dần và chuyển động tự do hơn.`,
    },
    {
      type: "table",
      table: {
        head: ["", "Thể rắn", "Thể lỏng", "Thể khí"],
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
      svg: r`@@FIG:ket-tinh-vo-dinh-hinh@@`,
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
        head: ["", "Bay hơi", "Sôi"],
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
      figure: r`@@FIG:do-thi-chat-x@@`,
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
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: cho rằng nhiệt độ không đổi thì vật không nhận nhiệt. Trong lúc nóng chảy và sôi, vật vẫn nhận nhiệt liên tục.`,
        r`Lỗi hay gặp: nghĩ rằng nước chỉ bay hơi khi đạt $100\ ^\circ\mathrm{C}$. Quần áo ướt vẫn khô ở nhiệt độ phòng nhờ sự bay hơi.`,
        r`Lỗi hay gặp: nói phân tử chất rắn đứng yên. Chúng vẫn dao động quanh vị trí cân bằng.`,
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
      figure: r`@@FIG:do-thi-dong-dac@@`,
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
