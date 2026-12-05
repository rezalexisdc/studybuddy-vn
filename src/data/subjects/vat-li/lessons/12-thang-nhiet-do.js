// Vật lí 12, chương 1: Nhiệt độ. Thang nhiệt độ và nhiệt kế.
const r = String.raw;

export default {
  title: "Nhiệt độ. Thang nhiệt độ và nhiệt kế",
  goals: [
    r`Nêu được chiều truyền năng lượng nhiệt giữa hai vật và điều kiện cân bằng nhiệt.`,
    r`Nêu được các mốc của thang Celsius, thang Kelvin và ý nghĩa của độ không tuyệt đối.`,
    r`Đổi được nhiệt độ giữa hai thang bằng $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$.`,
    r`Giải thích được nguyên lí đo nhiệt độ của nhiệt kế.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Cốc nước nóng để trên bàn sẽ nguội dần, còn ly nước đá thì ấm dần lên. Sau một lúc lâu, cả hai đều có nhiệt độ bằng nhiệt độ phòng rồi dừng lại ở đó. Điều gì quyết định năng lượng truyền theo chiều nào, và khi nào thì dừng?`,
    },
    { type: "heading", text: "Nhiệt độ và chiều truyền năng lượng nhiệt" },
    {
      type: "key",
      title: "Chiều truyền năng lượng nhiệt và cân bằng nhiệt",
      text: r`Khi hai vật tiếp xúc nhau, năng lượng nhiệt tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn. Khi hai vật có cùng nhiệt độ thì không có sự truyền năng lượng nhiệt giữa chúng: hai vật ở trạng thái cân bằng nhiệt.`,
    },
    {
      type: "text",
      text: r`Chiều truyền chỉ phụ thuộc vào nhiệt độ, không phụ thuộc vào vật nào có nội năng lớn hơn. Một chậu nước ấm có nội năng lớn hơn nhiều so với một cây đinh nung đỏ, nhưng khi thả đinh vào chậu, năng lượng nhiệt vẫn truyền từ đinh sang nước.`,
    },
    { type: "heading", text: "Thang nhiệt độ Celsius" },
    {
      type: "text",
      text: r`Thang Celsius chọn hai mốc: nhiệt độ nóng chảy của nước đá tinh khiết là $0\ ^\circ\mathrm{C}$ và nhiệt độ sôi của nước tinh khiết là $100\ ^\circ\mathrm{C}$, đều ở áp suất tiêu chuẩn ($1\ \mathrm{atm}$). Khoảng giữa hai mốc được chia thành 100 phần bằng nhau, mỗi phần là $1\ ^\circ\mathrm{C}$. Nhiệt độ trong thang này kí hiệu là $t$, có thể âm.`,
    },
    { type: "heading", text: "Thang nhiệt độ Kelvin" },
    {
      type: "text",
      text: r`Thang Kelvin (thang nhiệt độ tuyệt đối) chọn hai mốc: độ không tuyệt đối là $0\ \mathrm{K}$, và nhiệt độ mà nước tinh khiết tồn tại đồng thời ở cả ba thể rắn, lỏng, hơi là $273{,}16\ \mathrm{K}$. Nhiệt độ trong thang này kí hiệu là $T$, đơn vị kelvin ($\mathrm{K}$), không có giá trị âm. Mỗi độ chia trên thang Kelvin bằng đúng một độ chia trên thang Celsius.`,
    },
    {
      type: "key",
      title: "Đổi giữa hai thang nhiệt độ",
      text: r`$T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Chính xác hơn là cộng $273{,}15$, nhưng trong chương trình ta lấy tròn $273$. Vì hai thang có độ chia bằng nhau nên độ biến thiên nhiệt độ trong hai thang như nhau: $\Delta T(\mathrm{K}) = \Delta t(^\circ\mathrm{C})$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><text x="20" y="20">Thang Celsius (°C)</text><text x="20" y="142">Thang Kelvin (K)</text><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M40,55 H312"/><path d="M40,100 H312"/><path d="M40,49 v12 M190,49 v12 M245,49 v12 M40,94 v12 M190,94 v12 M245,94 v12"/></g><path d="M318,55 l-8,-4 v8 z"/><path d="M318,100 l-8,-4 v8 z"/><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M40,61 V94 M190,61 V94 M245,61 V94"/></g><g text-anchor="middle"><text x="40" y="43">−273</text><text x="190" y="43">0</text><text x="245" y="43">100</text><text x="40" y="121">0</text><text x="190" y="121">273</text><text x="245" y="121">373</text></g></svg>`,
      caption: r`Ba mốc trên hai thang: độ không tuyệt đối, nước đá tan và nước sôi (ở áp suất tiêu chuẩn). Hai thang chỉ lệch nhau 273 độ.`,
    },
    { type: "heading", text: "Độ không tuyệt đối" },
    {
      type: "text",
      text: r`Nhiệt độ càng thấp thì các phân tử chuyển động nhiệt càng chậm. Độ không tuyệt đối ($0\ \mathrm{K}$, tức khoảng $-273\ ^\circ\mathrm{C}$) là nhiệt độ mà tại đó động năng chuyển động nhiệt của các phân tử bằng không và thế năng của chúng là nhỏ nhất. Đây là nhiệt độ thấp nhất: không vật nào có thể lạnh hơn $0\ \mathrm{K}$.`,
    },
    { type: "heading", text: "Nhiệt kế đo nhiệt độ như thế nào?" },
    {
      type: "text",
      text: r`Nhiệt kế dựa vào một đại lượng vật lí thay đổi theo nhiệt độ một cách rõ ràng. Người ta đánh dấu giá trị của đại lượng đó ở các nhiệt độ mốc rồi chia độ. Khi đo, phải cho nhiệt kế tiếp xúc với vật và chờ đến khi cân bằng nhiệt: lúc đó nhiệt độ của nhiệt kế bằng nhiệt độ của vật.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại nhiệt kế", "Đại lượng thay đổi theo nhiệt độ"],
        rows: [
          ["Nhiệt kế thuỷ ngân, nhiệt kế rượu", "Thể tích chất lỏng (chiều dài cột chất lỏng trong ống)"],
          ["Nhiệt kế điện trở", "Điện trở của dây kim loại hoặc chất bán dẫn"],
          ["Nhiệt kế hồng ngoại", "Bức xạ hồng ngoại do vật phát ra"],
        ],
      },
    },
    {
      type: "example",
      q: r`Nhiệt độ cơ thể người khoẻ mạnh khoảng $37\ ^\circ\mathrm{C}$. Nitơ lỏng sôi ở $77\ \mathrm{K}$. Đổi mỗi nhiệt độ sang thang còn lại.`,
      steps: [
        r`Dùng $T = t + 273$.`,
        r`Cơ thể người: $T = 37 + 273 = 310\ \mathrm{K}$.`,
        r`Nitơ lỏng: $t = T - 273 = 77 - 273 = -196\ ^\circ\mathrm{C}$.`,
        r`Vậy $37\ ^\circ\mathrm{C} = 310\ \mathrm{K}$ và $77\ \mathrm{K} = -196\ ^\circ\mathrm{C}$.`,
      ],
    },
    {
      type: "example",
      q: r`Một nhiệt kế chất lỏng chưa chia độ. Khi nhúng vào nước đá đang tan, cột chất lỏng dài $4\ \mathrm{cm}$; khi đặt trong hơi nước đang sôi (ở áp suất tiêu chuẩn), cột chất lỏng dài $24\ \mathrm{cm}$. Coi chiều dài cột chất lỏng tăng đều theo nhiệt độ. Khi cột chất lỏng dài $11\ \mathrm{cm}$ thì nhiệt độ là bao nhiêu?`,
      steps: [
        r`Hai mốc: $0\ ^\circ\mathrm{C}$ ứng với $4\ \mathrm{cm}$, $100\ ^\circ\mathrm{C}$ ứng với $24\ \mathrm{cm}$.`,
        r`Cột dài thêm $24 - 4 = 20\ \mathrm{cm}$ khi nhiệt độ tăng $100\ ^\circ\mathrm{C}$, tức là mỗi $\mathrm{cm}$ ứng với $5\ ^\circ\mathrm{C}$.`,
        r`Khi đo, cột dài hơn mốc $0\ ^\circ\mathrm{C}$ là $11 - 4 = 7\ \mathrm{cm}$.`,
        r`Nhiệt độ cần tìm: $t = 7 \cdot 5 = 35\ ^\circ\mathrm{C}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Năng lượng nhiệt tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn; hai vật cùng nhiệt độ thì cân bằng nhiệt. Thang Celsius có hai mốc $0\ ^\circ\mathrm{C}$ (nước đá tan) và $100\ ^\circ\mathrm{C}$ (nước sôi). Thang Kelvin bắt đầu từ độ không tuyệt đối $0\ \mathrm{K}$, là nhiệt độ thấp nhất. $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$ và $\Delta T = \Delta t$. Nhiệt kế đo dựa vào một đại lượng thay đổi theo nhiệt độ và chỉ đúng khi đã cân bằng nhiệt với vật.`,
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Cộng 273 cả khi tính độ tăng nhiệt độ. Tăng thêm $20\ ^\circ\mathrm{C}$ cũng chính là tăng thêm $20\ \mathrm{K}$.`,
        r`Viết "độ K" hay $^\circ\mathrm{K}$. Đơn vị là kelvin, kí hiệu $\mathrm{K}$, không có dấu độ.`,
        r`Cho rằng nhiệt độ tăng từ $20\ ^\circ\mathrm{C}$ lên $40\ ^\circ\mathrm{C}$ là "nóng gấp đôi". Trong thang Kelvin, đó là từ $293\ \mathrm{K}$ lên $313\ \mathrm{K}$.`,
        r`Cho rằng năng lượng nhiệt truyền từ vật có nội năng lớn sang vật có nội năng nhỏ. Chỉ nhiệt độ quyết định chiều truyền.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thuỷ ngân đông đặc ở $-39\ ^\circ\mathrm{C}$. Lấy $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Trong thang Kelvin, nhiệt độ này là`,
      options: [r`$312\ \mathrm{K}$.`, r`$39\ \mathrm{K}$.`, r`$234\ \mathrm{K}$.`, r`$-234\ \mathrm{K}$.`],
      answer: 2,
      steps: [r`$T = t + 273$.`, r`$T = -39 + 273 = 234\ \mathrm{K}$.`, r`Chú ý $t$ âm nên phải cộng số âm; nhiệt độ Kelvin không bao giờ âm.`],
    },
    {
      kind: "choice",
      q: r`Thả một viên bi thép nhỏ ở $90\ ^\circ\mathrm{C}$ vào một chậu nước lớn ở $30\ ^\circ\mathrm{C}$. Biết nội năng của chậu nước lớn hơn nội năng của viên bi. Phát biểu nào sau đây đúng?`,
      options: [
        r`Năng lượng nhiệt truyền từ viên bi sang nước vì viên bi có nhiệt độ cao hơn.`,
        r`Năng lượng nhiệt truyền từ nước sang viên bi vì nước có nội năng lớn hơn.`,
        r`Không có sự truyền năng lượng nhiệt vì hai vật có khối lượng khác nhau.`,
        r`Năng lượng nhiệt truyền từ viên bi sang nước cho đến khi hai vật có nội năng bằng nhau.`,
      ],
      answer: 0,
      explain: r`Năng lượng nhiệt tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn, không phụ thuộc vật nào có nội năng lớn hơn. Sự truyền dừng lại khi hai vật có cùng nhiệt độ, không phải cùng nội năng.`,
    },
    {
      kind: "tf",
      q: r`Xét thang nhiệt độ Celsius và thang nhiệt độ Kelvin, lấy $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$.`,
      statements: [
        {
          text: r`Nhiệt độ của một vật tăng thêm $1\ \mathrm{K}$ cũng là tăng thêm $1\ ^\circ\mathrm{C}$.`,
          answer: true,
          explain: r`Hai thang có độ chia bằng nhau nên $\Delta T(\mathrm{K}) = \Delta t(^\circ\mathrm{C})$.`,
        },
        {
          text: r`Ở $0\ ^\circ\mathrm{C}$, các phân tử của vật ngừng chuyển động nhiệt.`,
          answer: false,
          explain: r`$0\ ^\circ\mathrm{C} = 273\ \mathrm{K}$, các phân tử vẫn chuyển động nhiệt. Động năng chuyển động nhiệt chỉ bằng không ở độ không tuyệt đối $0\ \mathrm{K}$.`,
        },
        {
          text: r`Không có vật nào có nhiệt độ thấp hơn $0\ \mathrm{K}$.`,
          answer: true,
          explain: r`$0\ \mathrm{K}$ là độ không tuyệt đối, nhiệt độ thấp nhất.`,
        },
        {
          text: r`Khi một vật nóng lên từ $20\ ^\circ\mathrm{C}$ đến $40\ ^\circ\mathrm{C}$, nhiệt độ tuyệt đối của nó tăng gấp đôi.`,
          answer: false,
          steps: [r`$T_1 = 20 + 273 = 293\ \mathrm{K}$.`, r`$T_2 = 40 + 273 = 313\ \mathrm{K}$.`, r`$T_2 / T_1 = 313/293 \approx 1{,}07$, không phải 2.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một nhiệt kế rượu tự chế chưa chia độ. Cột rượu dài $2{,}5\ \mathrm{cm}$ khi nhúng vào nước đá đang tan và dài $17{,}5\ \mathrm{cm}$ khi đặt trong hơi nước đang sôi ở áp suất tiêu chuẩn. Coi chiều dài cột rượu tăng đều theo nhiệt độ. Khi nhúng vào một cốc nước ấm, cột rượu dài $10{,}9\ \mathrm{cm}$. Nhiệt độ của cốc nước là bao nhiêu $^\circ\mathrm{C}$?`,
      answer: "56",
      steps: [
        r`$0\ ^\circ\mathrm{C}$ ứng với $2{,}5\ \mathrm{cm}$; $100\ ^\circ\mathrm{C}$ ứng với $17{,}5\ \mathrm{cm}$.`,
        r`Cả khoảng $100\ ^\circ\mathrm{C}$ ứng với $17{,}5 - 2{,}5 = 15\ \mathrm{cm}$.`,
        r`Cột rượu dài hơn mốc $0\ ^\circ\mathrm{C}$ là $10{,}9 - 2{,}5 = 8{,}4\ \mathrm{cm}$.`,
        r`$t = \dfrac{8{,}4}{15} \cdot 100 = 56\ ^\circ\mathrm{C}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Dây tóc của một bóng đèn sợi đốt khi sáng bình thường có nhiệt độ khoảng $2\,750\ \mathrm{K}$. Lấy $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Nhiệt độ này bằng bao nhiêu $^\circ\mathrm{C}$?`,
      answer: "2477",
      steps: [r`$t = T - 273$.`, r`$t = 2\,750 - 273 = 2\,477\ ^\circ\mathrm{C}$.`],
    },
  ],
};
