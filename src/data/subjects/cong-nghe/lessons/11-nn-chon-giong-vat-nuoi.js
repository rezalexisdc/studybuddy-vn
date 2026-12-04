// Công nghệ 11 (Nông nghiệp), chương 2: Chọn giống vật nuôi.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Chọn giống vật nuôi",
  goals: [
    r`Nêu được các chỉ tiêu cơ bản để chọn giống vật nuôi: ngoại hình, thể chất, sinh trưởng, phát dục, năng suất.`,
    r`Tính được tốc độ tăng khối lượng bình quân mỗi ngày của vật nuôi.`,
    r`Phân biệt được phương pháp chọn lọc hàng loạt và phương pháp kiểm tra năng suất (kiểm tra cá thể).`,
  ],
  blocks: [
    { type: "heading", text: "Chọn giống để làm gì?" },
    {
      type: "text",
      text: r`Chọn giống là giữ lại những con tốt nhất trong đàn làm bố mẹ, loại bỏ con kém. Nhờ vậy đời sau tốt hơn đời trước. Muốn chọn đúng phải dựa vào các chỉ tiêu đo, đếm, quan sát được.`,
    },

    { type: "heading", text: "1. Các chỉ tiêu chọn giống" },
    {
      type: "table",
      table: {
        head: ["Chỉ tiêu", "Nội dung", "Cách đánh giá"],
        rows: [
          ["Ngoại hình", "Hình dáng, màu lông, da, đầu, chân, bầu vú... đặc trưng cho giống và hướng sản xuất", "Quan sát bằng mắt, chấm điểm"],
          ["Thể chất", "Sức khoẻ, sức chống chịu bệnh, khả năng thích nghi", "Quan sát, đo các chiều cơ thể, theo dõi bệnh tật"],
          ["Sinh trưởng", "Sự tăng về khối lượng, kích thước cơ thể", "Cân, đo định kì; tính tăng khối lượng bình quân mỗi ngày"],
          ["Phát dục", "Sự phát triển, hoàn thiện các cơ quan, nhất là cơ quan sinh sản", "Tuổi động dục lần đầu, tuổi đẻ lứa đầu"],
          ["Năng suất, chất lượng sản phẩm", "Số con mỗi lứa, sản lượng trứng, sữa; tỉ lệ nạc, chất lượng thịt", "Cân, đếm, phân tích sản phẩm"],
        ],
      },
    },
    {
      type: "key",
      title: "Tăng khối lượng bình quân mỗi ngày",
      text: r`Tăng khối lượng bình quân (g/ngày) $= \dfrac{P_2 - P_1}{t}$, trong đó $P_1$ là khối lượng lúc đầu, $P_2$ là khối lượng lúc sau, $t$ là số ngày nuôi giữa hai lần cân. Con nào tăng khối lượng nhanh hơn trong cùng điều kiện nuôi thì sinh trưởng tốt hơn.`,
    },
    {
      type: "text",
      text: r`Nhớ đổi kg ra g nếu đề hỏi g/ngày (1 kg = 1 000 g). Nếu đề cho ngày tuổi lúc cân, số ngày nuôi là hiệu hai ngày tuổi.`,
    },

    { type: "heading", text: "2. Các phương pháp chọn giống" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Chọn lọc hàng loạt", "Kiểm tra năng suất (kiểm tra cá thể)"],
        rows: [
          ["Cách làm", "Dựa vào các chỉ tiêu đã định, chọn cùng lúc nhiều con đạt yêu cầu trong đàn", "Nuôi các con ứng viên trong cùng một điều kiện chuẩn (thức ăn, chuồng, thời gian), theo dõi từng con rồi chọn con tốt nhất"],
          ["Đối tượng", "Thường dùng chọn con cái sinh sản ở cơ sở chăn nuôi", "Thường dùng chọn đực giống, cái hậu bị ở cơ sở giống"],
          ["Ưu điểm", "Đơn giản, nhanh, ít tốn kém", "Chính xác hơn vì loại bỏ được ảnh hưởng của điều kiện nuôi khác nhau"],
          ["Nhược điểm", "Kém chính xác vì chỉ dựa vào kiểu hình, dễ lẫn ảnh hưởng của môi trường", "Tốn thời gian, công sức, chi phí"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra còn có kiểm tra đời sau: đánh giá một con đực giống qua năng suất của đàn con nó sinh ra. Cách này chính xác nhưng mất nhiều thời gian nhất, thường dùng với bò đực giống.`,
    },

    {
      type: "example",
      q: r`Một cơ sở giống kiểm tra cá thể hai lợn đực hậu bị cùng nuôi trong một điều kiện. Lợn số 1: 60 ngày tuổi nặng 22 kg, 160 ngày tuổi nặng 102 kg. Lợn số 2: 60 ngày tuổi nặng 25 kg, 160 ngày tuổi nặng 99 kg. Tính tăng khối lượng bình quân mỗi ngày của mỗi con. Nên chọn con nào (nếu các chỉ tiêu khác như nhau)?`,
      steps: [
        r`Số ngày nuôi: $160 - 60 = 100$ ngày.`,
        r`Lợn số 1 tăng: $102 - 22 = 80$ kg $= 80\,000$ g. Bình quân: $80\,000 : 100 = 800$ g/ngày.`,
        r`Lợn số 2 tăng: $99 - 25 = 74$ kg $= 74\,000$ g. Bình quân: $74\,000 : 100 = 740$ g/ngày.`,
        r`Lợn số 2 lúc đầu nặng hơn nhưng lớn chậm hơn. Chỉ tiêu sinh trưởng xét tốc độ tăng, không xét khối lượng lúc cuối.`,
        r`Kết luận: lợn số 1 tăng 800 g/ngày, lợn số 2 tăng 740 g/ngày; chọn lợn số 1.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một con bê lúc sơ sinh nặng 28 kg, nuôi 180 ngày thì nặng 136 kg. Tăng khối lượng bình quân mỗi ngày của bê là`,
      options: [r`600 g/ngày.`, r`756 g/ngày.`, r`155 g/ngày.`, r`108 g/ngày.`],
      answer: 0,
      steps: [
        r`Khối lượng tăng: $136 - 28 = 108$ kg $= 108\,000$ g.`,
        r`Bình quân mỗi ngày: $108\,000 : 180 = 600$ g/ngày.`,
        r`Đáp án 600 g/ngày. Con số 756 là do lấy 136 chia 180 mà quên trừ khối lượng sơ sinh.`,
      ],
    },
    {
      kind: "choice",
      q: r`Phương pháp chọn giống nuôi các con ứng viên trong cùng một điều kiện chuẩn rồi theo dõi từng con là`,
      options: [
        r`chọn lọc hàng loạt.`,
        r`lai kinh tế.`,
        r`kiểm tra năng suất (kiểm tra cá thể).`,
        r`nhân giống thuần chủng.`,
      ],
      answer: 2,
      explain: r`Nuôi cùng điều kiện chuẩn để so sánh từng cá thể là kiểm tra năng suất. Lai kinh tế và nhân giống thuần chủng là phương pháp nhân giống, không phải chọn giống.`,
    },
    {
      kind: "tf",
      q: r`Hai gà trống cùng giống, cùng nuôi một chế độ. Lúc 4 tuần tuổi, trống A nặng 350 g, trống B nặng 400 g. Lúc 12 tuần tuổi, trống A nặng 1 750 g, trống B nặng 1 800 g.`,
      statements: [
        {
          text: r`Số ngày nuôi giữa hai lần cân là 56 ngày.`,
          answer: true,
          steps: [r`$12 - 4 = 8$ tuần.`, r`$8 \times 7 = 56$ ngày. Phát biểu đúng.`],
        },
        {
          text: r`Trống A tăng bình quân 25 g/ngày.`,
          answer: true,
          steps: [r`Trống A tăng: $1\,750 - 350 = 1\,400$ g.`, r`$1\,400 : 56 = 25$ g/ngày. Phát biểu đúng.`],
        },
        {
          text: r`Trống B tăng khối lượng bình quân mỗi ngày nhanh hơn trống A.`,
          answer: false,
          steps: [
            r`Trống B tăng: $1\,800 - 400 = 1\,400$ g, bình quân $1\,400 : 56 = 25$ g/ngày.`,
            r`Hai con tăng bằng nhau, 25 g/ngày. Phát biểu sai.`,
          ],
        },
        {
          text: r`Chỉ cần xem con nào nặng hơn lúc 12 tuần tuổi là biết con đó sinh trưởng tốt hơn.`,
          answer: false,
          explain: r`Trống B nặng hơn lúc 12 tuần chỉ vì lúc đầu đã nặng hơn; tốc độ tăng của hai con như nhau. Phải so tăng khối lượng bình quân, không so khối lượng cuối.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Chỉ tiêu nào sau đây thuộc nhóm "phát dục"?`,
      options: [
        r`Màu lông và hình dáng đầu.`,
        r`Tuổi động dục lần đầu của lợn cái hậu bị.`,
        r`Tăng khối lượng bình quân mỗi ngày.`,
        r`Tỉ lệ nạc trong thân thịt.`,
      ],
      answer: 1,
      explain: r`Phát dục là sự phát triển, hoàn thiện các cơ quan, nhất là cơ quan sinh sản; tuổi động dục lần đầu là chỉ tiêu phát dục. Màu lông là ngoại hình, tăng khối lượng là sinh trưởng, tỉ lệ nạc là chất lượng sản phẩm.`,
    },
    {
      kind: "choice",
      q: r`Nhược điểm chính của chọn lọc hàng loạt là`,
      options: [
        r`rất tốn kém và mất nhiều năm.`,
        r`chỉ chọn được một con mỗi lần.`,
        r`bắt buộc phải có phòng thí nghiệm.`,
        r`kém chính xác vì chỉ dựa vào kiểu hình, dễ lẫn ảnh hưởng của điều kiện nuôi.`,
      ],
      answer: 3,
      explain: r`Chọn lọc hàng loạt đơn giản, nhanh, rẻ và chọn được nhiều con cùng lúc. Điểm yếu là con trông tốt có thể chỉ vì được nuôi tốt hơn, không chắc do di truyền.`,
    },
  ],
};
