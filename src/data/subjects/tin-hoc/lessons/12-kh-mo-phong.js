// Tin học 12, chủ đề 7 (Khoa học máy tính): Mô phỏng trong giải quyết vấn đề.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Mô phỏng trong giải quyết vấn đề",
  goals: [
    r`Hiểu mô phỏng là gì và vì sao người ta dùng máy tính để mô phỏng.`,
    r`Kể được một số ứng dụng của mô phỏng trong đời sống, khoa học, kĩ thuật.`,
    r`Đọc được một chương trình Python mô phỏng đơn giản theo từng bước thời gian.`,
  ],
  blocks: [
    { type: "heading", text: "Mô phỏng là gì?" },
    {
      type: "text",
      text: r`Mô phỏng là dùng một mô hình (thường là chương trình máy tính) để bắt chước cách một sự vật, hiện tượng hay hệ thống thật thay đổi theo thời gian. Thay vì làm thật, ta "chạy thử" trên máy tính, quan sát kết quả rồi rút ra kết luận.`,
    },
    {
      type: "table",
      table: {
        head: ["Lĩnh vực", "Ví dụ mô phỏng"],
        rows: [
          ["Khí tượng", "Dự báo thời tiết, đường đi của bão"],
          ["Giáo dục", "Phòng thí nghiệm ảo cho bài Vật lí, Hoá học"],
          ["Giao thông", "Thử phương án phân luồng trước khi thay đổi thật"],
          ["Hàng không", "Buồng lái mô phỏng để huấn luyện phi công"],
          ["Y tế", "Mô phỏng sự lây lan của dịch bệnh"],
        ],
      },
    },
    {
      type: "key",
      title: "Lợi ích và giới hạn",
      text: r`Lợi ích: an toàn (không gây tai nạn thật), tiết kiệm chi phí, nhanh (mô phỏng nhiều năm trong vài giây), thử được nhiều phương án, quan sát được những điều khó thấy ngoài đời. Giới hạn: mô hình luôn đơn giản hơn thực tế, nên kết quả chỉ đáng tin khi mô hình và dữ liệu đầu vào đủ sát với thực tế.`,
    },
    { type: "heading", text: "Mô phỏng theo từng bước thời gian" },
    {
      type: "text",
      text: r`Cách mô phỏng đơn giản nhất: lưu trạng thái hiện tại trong biến, rồi lặp lại việc tính trạng thái ở bước thời gian tiếp theo (ngày sau, năm sau) cho đến khi đạt điều kiện cần quan sát.`,
    },
    {
      type: "example",
      q: r`Một đàn vi khuẩn có 1000 con, mỗi giờ tăng 20%. Chương trình sau mô phỏng để tìm sau bao nhiêu giờ đàn vi khuẩn đạt từ 2000 con trở lên. Chương trình in ra gì?`,
      figure: code(`dan_so = 1000
gio = 0
while dan_so < 2000:
    dan_so = dan_so * 1.2
    gio += 1
print(gio, round(dan_so))`),
      steps: [
        r`Mỗi vòng lặp là một giờ: số vi khuẩn nhân 1,2 (tăng 20%), $\texttt{gio}$ tăng 1.`,
        r`Giờ 1: $1000 \cdot 1{,}2 = 1200$. Giờ 2: $1440$.`,
        r`Giờ 3: $1440 \cdot 1{,}2 = 1728$, vẫn nhỏ hơn 2000 nên lặp tiếp.`,
        r`Giờ 4: $1728 \cdot 1{,}2 = 2073{,}6 \ge 2000$, vòng lặp dừng.`,
        { text: r`$\texttt{round}$ làm tròn 2073,6 thành 2074. Chương trình in ra:`, figure: output(`4 2074`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao phi công tập xử lí tình huống hỏng động cơ trên buồng lái mô phỏng thay vì trên máy bay thật?`,
      options: [
        r`Vì máy bay thật không có động cơ`,
        r`Vì mô phỏng an toàn, rẻ và lặp lại tình huống nguy hiểm được nhiều lần`,
        r`Vì mô phỏng giống hệt thực tế, không khác chút nào`,
        r`Vì máy tính không bao giờ hỏng`,
      ],
      answer: 1,
      explain: r`Tập tình huống hỏng động cơ trên máy bay thật rất nguy hiểm và tốn kém. Mô phỏng cho phép tập đi tập lại an toàn. Tuy vậy mô phỏng vẫn không giống hoàn toàn thực tế.`,
    },
    {
      kind: "choice",
      q: r`Bể nước có 500 lít. Mỗi ngày dùng hết 60 lít và hứng thêm được 20 lít nước mưa. Chương trình sau in ra gì?`,
      figure: code(`nuoc = 500
ngay = 0
while nuoc > 100:
    nuoc = nuoc - 60 + 20
    ngay += 1
print(ngay, nuoc)`),
      options: [r`9 140`, r`11 60`, r`8 180`, r`10 100`],
      answer: 3,
      steps: [
        r`Mỗi ngày lượng nước giảm $60 - 20 = 40$ lít.`,
        r`Vòng lặp chạy khi còn hơn 100 lít. Sau $k$ ngày còn $500 - 40k$ lít.`,
        r`Sau 9 ngày còn $500 - 360 = 140 > 100$: lặp tiếp. Sau 10 ngày còn $500 - 400 = 100$, không còn lớn hơn 100: dừng.`,
        r`Chương trình in ra $\texttt{10 100}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Thành phố dùng phần mềm mô phỏng giao thông để thử phương án cấm rẽ trái ở một ngã tư đông xe trước khi áp dụng thật.`,
      statements: [
        {
          text: r`Mô phỏng giúp thử nhiều phương án mà không gây ùn tắc thật trên đường.`,
          answer: true,
          explain: r`Mọi thay đổi chỉ diễn ra trong máy tính, nên thử bao nhiêu phương án cũng không ảnh hưởng người tham gia giao thông.`,
        },
        {
          text: r`Kết quả mô phỏng luôn chính xác tuyệt đối, nên không cần theo dõi sau khi áp dụng.`,
          answer: false,
          explain: r`Mô hình đơn giản hơn thực tế (người lái xe có thể phản ứng khác dự tính), nên vẫn phải theo dõi và điều chỉnh sau khi áp dụng.`,
        },
        {
          text: r`Muốn kết quả đáng tin, phần mềm cần dữ liệu đầu vào sát thực tế như lưu lượng xe theo từng giờ.`,
          answer: true,
          explain: r`Dữ liệu đầu vào sai thì kết quả mô phỏng cũng sai. Cần đo đếm lưu lượng xe thật để đưa vào mô hình.`,
        },
        {
          text: r`Mô phỏng chỉ dùng được cho giao thông, không dùng được trong khoa học tự nhiên.`,
          answer: false,
          explain: r`Mô phỏng dùng rất rộng rãi: dự báo thời tiết, thí nghiệm Vật lí, Hoá học ảo, sự lây lan của dịch bệnh...`,
        },
      ],
    },
  ],
};
