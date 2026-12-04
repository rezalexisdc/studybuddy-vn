// Sinh học 12, chương 7 (Quần xã sinh vật và hệ sinh thái): Quần xã sinh vật và các mối quan hệ giữa các loài.
const r = String.raw;

export default {
  title: "Quần xã sinh vật và các mối quan hệ giữa các loài",
  goals: [
    r`Nêu được quần xã là gì và các đặc trưng của quần xã: thành phần loài, loài ưu thế, loài chủ chốt, loài đặc trưng, cấu trúc không gian.`,
    r`Tính được độ phong phú tương đối của một loài từ bảng số liệu và so sánh độ đa dạng của hai quần xã.`,
    r`Nhận ra mối quan hệ giữa hai loài trong một tình huống và ghi được dấu $+$, $-$, $0$ cho từng loài.`,
    r`Giải thích được khống chế sinh học và tác hại của loài ngoại lai xâm hại.`,
  ],
  blocks: [
    { type: "heading", text: "Quần xã sinh vật là gì?" },
    {
      type: "text",
      text: r`Trong một cái ao có cá chép, cá rô, ốc, tôm, tảo, bèo, vi khuẩn... Mỗi loài là một quần thể. Các quần thể này không sống riêng rẽ: loài này ăn loài kia, loài này tranh chỗ ở với loài kia, loài này làm nơi bám cho loài kia. Tất cả hợp lại thành một quần xã.`,
    },
    {
      type: "key",
      title: "Quần xã sinh vật",
      text: r`Quần xã là tập hợp các quần thể thuộc nhiều loài khác nhau, cùng sống trong một khoảng không gian và thời gian xác định. Các loài có quan hệ gắn bó với nhau và với môi trường, nên quần xã là một thể thống nhất, có cấu trúc tương đối ổn định.`,
    },
    {
      type: "text",
      text: r`Cách phân biệt nhanh: quần thể chỉ có một loài, quần xã có nhiều loài. Vì thế mật độ, tỉ lệ giới tính, nhóm tuổi là đặc trưng của quần thể. Còn thành phần loài, độ đa dạng, sự phân tầng là đặc trưng của quần xã.`,
    },

    { type: "heading", text: "Các đặc trưng của quần xã" },
    {
      type: "text",
      text: r`Đặc trưng đầu tiên là thành phần loài: quần xã có bao nhiêu loài và mỗi loài có nhiều hay ít cá thể. Số loài càng nhiều và số cá thể chia càng đều giữa các loài thì quần xã càng đa dạng. Quần xã đa dạng thường ổn định hơn, vì mất một loài thì vẫn còn loài khác thay vai trò của nó.`,
    },
    {
      type: "key",
      title: "Độ phong phú tương đối của một loài",
      text: r`Lấy số cá thể của loài đó chia cho tổng số cá thể của tất cả các loài trong quần xã, rồi nhân với $100\%$. Ví dụ: quần xã có $500$ cá thể, loài X có $50$ cá thể thì độ phong phú tương đối của X là $\dfrac{50}{500} \cdot 100\% = 10\%$. Độ đa dạng của quần xã được đánh giá bằng số loài và độ phong phú tương đối của các loài.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm loài", "Đặc điểm", "Ví dụ"],
        rows: [
          [
            "Loài ưu thế",
            "Có số lượng cá thể nhiều hoặc sinh khối lớn, hoạt động mạnh, ảnh hưởng lớn đến các loài khác và đến môi trường.",
            "Cây gỗ lớn trong rừng; cỏ trên thảo nguyên.",
          ],
          [
            "Loài chủ chốt",
            "Số lượng có thể ít nhưng giữ vai trò kiểm soát các loài khác, nhờ đó giữ cho cấu trúc quần xã ổn định. Thường là vật ăn thịt đầu bảng.",
            "Hổ, sư tử, cá mập; sao biển ăn vẹm ở bãi đá ven biển.",
          ],
          [
            "Loài đặc trưng",
            "Chỉ có ở một quần xã nào đó, hoặc có số lượng nhiều hơn hẳn ở quần xã đó so với nơi khác.",
            "Cây cọ ở vùng đồi Phú Thọ; cây tràm ở rừng U Minh.",
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Đặc trưng thứ hai là cấu trúc không gian, tức là cách các loài phân bố trong nơi ở. Theo chiều thẳng đứng, rừng mưa nhiệt đới chia thành nhiều tầng cây, mỗi tầng lại có những loài động vật riêng. Trong ao hồ, các loài cũng sống ở tầng mặt, tầng giữa và tầng đáy. Theo chiều ngang, sinh vật thay đổi từ đỉnh núi xuống chân núi, từ bờ biển ra khơi.`,
    },
    {
      type: "text",
      text: r`Phân bố như vậy có lợi gì? Các loài ít phải tranh nhau ánh sáng, thức ăn và chỗ ở, và nguồn sống của môi trường được dùng triệt để hơn. Người nuôi cá áp dụng điều này khi thả ghép các loài cá ăn ở những tầng nước khác nhau trong cùng một ao.`,
    },
    {
      type: "text",
      text: r`Đặc trưng thứ ba là cấu trúc chức năng dinh dưỡng. Các loài trong quần xã thuộc ba nhóm: sinh vật sản xuất, sinh vật tiêu thụ và sinh vật phân giải. Bài "Hệ sinh thái, chuỗi thức ăn và lưới thức ăn" nói kĩ về ba nhóm này.`,
    },
    {
      type: "example",
      q: r`Người ta đếm số cây gỗ trong hai ô rừng có diện tích bằng nhau, mỗi ô có $200$ cây thuộc 4 loài A, B, C, D (bảng dưới). Tính độ phong phú tương đối của loài A ở mỗi ô. Quần xã cây gỗ ở ô nào đa dạng hơn?`,
      table: {
        head: ["Loài", "A", "B", "C", "D"],
        rows: [
          ["Ô rừng 1 (số cây)", "170", "10", "10", "10"],
          ["Ô rừng 2 (số cây)", "60", "50", "50", "40"],
        ],
      },
      steps: [
        r`Tổng số cây ở mỗi ô đều là $200$.`,
        r`Ô rừng 1: độ phong phú tương đối của loài A là $\dfrac{170}{200} \cdot 100\% = 85\%$.`,
        r`Ô rừng 2: độ phong phú tương đối của loài A là $\dfrac{60}{200} \cdot 100\% = 30\%$.`,
        r`Hai ô có số loài bằng nhau (4 loài). Ở ô 1, loài A lấn át hẳn: A là loài ưu thế, ba loài còn lại mỗi loài chỉ chiếm $5\%$.`,
        r`Ở ô 2, số cây chia khá đều cho 4 loài ($30\%$, $25\%$, $25\%$, $20\%$).`,
        r`Kết luận: cùng số loài nhưng ô rừng 2 có các loài phong phú đồng đều hơn, nên quần xã ở ô rừng 2 đa dạng hơn.`,
      ],
    },

    { type: "heading", text: "Quan hệ giữa các loài trong quần xã" },
    {
      type: "text",
      text: r`Hai loài sống gần nhau có thể giúp nhau hoặc gây hại cho nhau. Để nhớ, hãy hỏi lần lượt với từng loài: loài này được lợi ($+$), bị hại ($-$), hay không lợi không hại ($0$)? Quan hệ hỗ trợ không có loài nào bị hại. Quan hệ đối kháng có ít nhất một loài bị hại.`,
    },
    {
      type: "table",
      table: {
        head: ["Quan hệ", "Loài 1", "Loài 2", "Đặc điểm", "Ví dụ"],
        rows: [
          ["Cộng sinh", "$+$", "$+$", "Hai loài cùng có lợi và bắt buộc phải sống chung với nhau.", "Nấm và tảo trong địa y; vi khuẩn cố định nitrogen trong nốt sần rễ cây họ Đậu."],
          ["Hợp tác", "$+$", "$+$", "Hai loài cùng có lợi nhưng không bắt buộc, tách ra vẫn sống được.", "Chim sáo bắt chấy rận trên lưng trâu rừng."],
          ["Hội sinh", "$+$", "$0$", "Một loài có lợi, loài kia không lợi cũng không hại.", "Phong lan bám trên thân cây gỗ; cá ép bám vào cá lớn."],
          ["Cạnh tranh", "$-$", "$-$", "Hai loài tranh nhau thức ăn, nơi ở, ánh sáng. Cả hai đều bị kìm hãm, loài yếu hơn bị hại nhiều hơn.", "Lúa và cỏ dại; cú và chồn cùng săn chuột."],
          ["Kí sinh", "$+$", "$-$", "Loài kí sinh sống bám trên vật chủ và lấy chất dinh dưỡng của vật chủ, thường không giết vật chủ ngay.", "Giun sán trong ruột động vật; dây tơ hồng trên cây bụi."],
          ["Ức chế - cảm nhiễm", "$0$", "$-$", "Một loài trong lúc sống bình thường đã vô tình gây hại cho loài khác.", "Tảo giáp nở hoa tiết chất độc làm chết tôm, cá; tỏi tiết chất ức chế vi sinh vật xung quanh."],
          ["Vật ăn thịt - con mồi", "$+$", "$-$", "Một loài dùng loài kia làm thức ăn. Động vật ăn thực vật cũng thuộc kiểu quan hệ này.", "Mèo bắt chuột; bò ăn cỏ; cây nắp ấm bắt ruồi."],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Cộng sinh khác hợp tác ở chữ "bắt buộc". Tách nấm khỏi tảo thì địa y không còn; còn chim sáo rời trâu rừng vẫn tìm được thức ăn khác.`,
        r`Kí sinh khác vật ăn thịt ở chỗ vật kí sinh thường nhỏ hơn vật chủ, sống bám lâu dài và không giết vật chủ ngay.`,
        r`Ức chế - cảm nhiễm khác cạnh tranh: loài gây hại không được lợi gì và cũng không bị hại ($0$), trong khi ở cạnh tranh cả hai loài đều thiệt.`,
      ],
    },
    {
      type: "key",
      title: "Ổ sinh thái và cạnh tranh",
      text: r`Ổ sinh thái của một loài là khoảng không gian sinh thái mà ở đó mọi nhân tố sinh thái đều nằm trong giới hạn cho phép loài tồn tại và phát triển lâu dài. Hai loài có ổ sinh thái trùng nhau càng nhiều thì cạnh tranh càng gay gắt. Cạnh tranh lâu dài làm các loài phân li ổ sinh thái (ăn thức ăn khác nhau, kiếm ăn ở tầng khác nhau, vào giờ khác nhau), nhờ đó nhiều loài cùng sống được trong một nơi ở.`,
    },

    { type: "heading", text: "Khống chế sinh học và loài ngoại lai" },
    {
      type: "text",
      text: r`Số lượng cá thể của một loài thường bị loài khác kìm lại ở một mức nhất định, không tăng quá cao và cũng không giảm quá thấp. Hiện tượng này gọi là khống chế sinh học. Ví dụ: chim sâu và ong kí sinh giữ cho sâu hại không bùng phát.`,
    },
    {
      type: "text",
      text: r`Nông nghiệp dùng điều này để bảo vệ cây trồng: thả ong mắt đỏ để diệt sâu đục thân, nuôi bọ rùa để diệt rệp, nuôi kiến vàng trong vườn cam. Các loài được dùng như vậy gọi là thiên địch. Cách làm này giảm thuốc trừ sâu hoá học nên ít gây ô nhiễm và an toàn hơn cho người.`,
    },
    {
      type: "key",
      title: "Loài ngoại lai xâm hại",
      text: r`Loài ngoại lai là loài được đưa đến một nơi không phải vùng phân bố tự nhiên của nó. Nếu gặp điều kiện thuận lợi (nhiều thức ăn, không có thiên địch, sinh sản nhanh), nó tăng số lượng rất nhanh, cạnh tranh hoặc ăn thịt các loài bản địa, làm giảm đa dạng và phá vỡ cân bằng của quần xã. Ví dụ ở Việt Nam: ốc bươu vàng, cây mai dương, rùa tai đỏ, bèo tây (lục bình).`,
    },
    {
      type: "example",
      q: r`Trên một bãi đá ven biển có một loài sao biển ăn vẹm và 15 loài động vật sống bám trên đá, trong đó có vẹm. Trong một thí nghiệm, người ta bắt hết sao biển ra khỏi một ô thí nghiệm và giữ như vậy trong 5 năm. Kết quả: vẹm phủ kín gần hết mặt đá, số loài sống bám chỉ còn 8. Ở ô đối chứng (vẫn có sao biển), số loài sống bám vẫn là 15. Sao biển giữ vai trò gì trong quần xã này? Giải thích.`,
      steps: [
        r`So sánh hai ô: chỉ khác nhau ở chỗ có hay không có sao biển. Vậy việc mất sao biển là nguyên nhân làm số loài giảm từ 15 xuống 8.`,
        r`Sao biển ăn vẹm. Khi còn sao biển, số lượng vẹm bị kìm lại (khống chế sinh học), mặt đá còn chỗ trống cho các loài khác bám.`,
        r`Khi không còn sao biển, vẹm tăng mạnh. Vẹm là loài cạnh tranh chỗ bám giỏi nhất nên lấn hết chỗ của các loài khác, 7 loài bị loại khỏi ô thí nghiệm.`,
        r`Sao biển có số lượng không nhiều nhưng sự có mặt của nó quyết định số loài của cả quần xã.`,
        r`Kết luận: sao biển là loài chủ chốt. Nó không phải loài ưu thế, vì nó không phải loài có số lượng hay sinh khối lớn nhất.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Loài ưu thế "thắng" nhờ số lượng hoặc sinh khối lớn. Loài chủ chốt quan trọng nhờ vai trò kiểm soát, dù số lượng có thể ít.`,
        r`Trong đề thi, hãy xác định dấu cho từng loài trước rồi mới gọi tên quan hệ. Ví dụ phong lan và cây gỗ: phong lan $+$, cây gỗ $0$, nên là hội sinh, không phải kí sinh (phong lan không hút nhựa cây).`,
        r`Cạnh tranh khác loài không phải lúc nào cũng làm một loài biến mất. Nếu hai loài phân li ổ sinh thái thì cả hai cùng tồn tại.`,
        r`Loài ngoại lai không phải loài nào cũng gây hại. Chỉ gọi là xâm hại khi nó lấn át loài bản địa và làm mất cân bằng quần xã.`,
        r`Độ phong phú tương đối tính theo tổng số cá thể của cả quần xã, không phải theo số loài.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Địa y gồm sợi nấm và tế bào tảo sống chung. Nấm giữ nước và muối khoáng cho tảo, tảo quang hợp tạo chất hữu cơ nuôi cả hai. Tách riêng ra thì cả hai khó tồn tại ở nơi địa y sống. Quan hệ giữa nấm và tảo trong địa y là`,
      options: [r`hội sinh.`, r`hợp tác.`, r`cộng sinh.`, r`kí sinh.`],
      answer: 2,
      explain: r`Cả hai loài đều có lợi ($+$, $+$) và bắt buộc phải sống chung, nên là cộng sinh. Hợp tác cũng là $+$, $+$ nhưng không bắt buộc. Hội sinh chỉ một loài có lợi. Kí sinh có một loài bị hại.`,
    },
    {
      kind: "choice",
      q: r`Ở một vùng biển, rái cá biển ăn nhím biển, còn nhím biển ăn tảo bẹ. Khi rái cá bị săn bắt gần hết, nhím biển tăng rất nhanh và ăn trụi các "rừng" tảo bẹ, làm nhiều loài cá và động vật không xương sống mất nơi ở. Trong quần xã này, rái cá biển là`,
      options: [r`loài ưu thế.`, r`loài chủ chốt.`, r`loài đặc trưng.`, r`loài ngoại lai.`],
      answer: 1,
      explain: r`Rái cá có số lượng không lớn nhưng nhờ ăn nhím biển mà nó kiểm soát cả quần xã: mất rái cá thì nhiều loài khác mất theo. Đó là vai trò của loài chủ chốt. Loài ưu thế ở đây là tảo bẹ (sinh khối lớn, tạo nơi ở cho các loài khác).`,
    },
    {
      kind: "tf",
      q: r`Hai loài mọt A và B cùng ăn bột mì. Người ta nuôi riêng từng loài và nuôi chung hai loài trong các hộp bột giống nhau, mỗi loài bắt đầu với 20 con, rồi đếm số cá thể sau mỗi 10 ngày.`,
      table: {
        head: ["Ngày", "0", "10", "20", "30", "40"],
        rows: [
          ["Loài A nuôi riêng", "20", "90", "180", "200", "200"],
          ["Loài B nuôi riêng", "20", "60", "120", "150", "150"],
          ["Loài A nuôi chung", "20", "80", "150", "180", "190"],
          ["Loài B nuôi chung", "20", "40", "30", "10", "0"],
        ],
      },
      statements: [
        {
          text: r`Quan hệ giữa hai loài mọt khi nuôi chung là quan hệ cạnh tranh.`,
          answer: true,
          explain: r`Hai loài dùng chung một loại thức ăn trong cùng một hộp. Khi nuôi chung, số lượng của cả hai loài đều thấp hơn khi nuôi riêng: cả hai đều bị hại ($-$, $-$).`,
        },
        {
          text: r`Khi nuôi riêng, loài B đạt số lượng ổn định cao hơn loài A.`,
          answer: false,
          explain: r`Nuôi riêng, loài A ổn định ở 200 con, loài B ổn định ở 150 con. Loài A cao hơn.`,
        },
        {
          text: r`Khi nuôi chung, loài A không bị loài B ảnh hưởng.`,
          answer: false,
          explain: r`Ở ngày 20, loài A nuôi chung có 150 con, nuôi riêng có 180 con. Ở ngày 40 là 190 so với 200. Loài A thắng nhưng vẫn bị kìm hãm.`,
        },
        {
          text: r`Ở ngày 40, số cá thể loài A khi nuôi chung thấp hơn khi nuôi riêng $5\%$.`,
          answer: true,
          steps: [
            r`Ngày 40: nuôi riêng 200 con, nuôi chung 190 con.`,
            r`Mức chênh lệch: $200 - 190 = 10$ con.`,
            r`So với khi nuôi riêng: $\dfrac{10}{200} \cdot 100\% = 5\%$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một nhóm học sinh đặt bẫy trên ruộng lúa và thu được: 126 con rầy nâu, 75 con sâu cuốn lá, 54 con bọ rùa và 45 con nhện. Coi các loài này là toàn bộ quần xã được khảo sát. Độ phong phú tương đối của bọ rùa là bao nhiêu phần trăm?`,
      answer: "18",
      steps: [
        r`Tổng số cá thể: $126 + 75 + 54 + 45 = 300$.`,
        r`Độ phong phú tương đối của bọ rùa: $\dfrac{54}{300} \cdot 100\%$.`,
        r`Kết quả: $18\%$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong một khu rừng có các hiện tượng sau: (1) phong lan bám trên thân cây gỗ để nhận ánh sáng, không lấy chất dinh dưỡng của cây gỗ; (2) dây tơ hồng quấn quanh cây bụi và hút nhựa của cây bụi; (3) vi khuẩn Rhizobium sống trong nốt sần ở rễ cây họ Đậu, vi khuẩn nhận đường từ cây và cung cấp hợp chất nitrogen cho cây; (4) cây gỗ con và cây bụi mọc sát nhau, cùng thiếu ánh sáng và nước.`,
      statements: [
        {
          text: r`Ở hiện tượng (1), phong lan được lợi còn cây gỗ không lợi cũng không hại.`,
          answer: true,
          explain: r`Phong lan có chỗ bám để đón ánh sáng ($+$). Cây gỗ không mất chất dinh dưỡng ($0$). Đây là quan hệ hội sinh.`,
        },
        {
          text: r`Hiện tượng (3) là quan hệ cộng sinh.`,
          answer: true,
          explain: r`Cả vi khuẩn và cây đều có lợi, và vi khuẩn sống ngay trong nốt sần của rễ: hai loài gắn bó chặt chẽ với nhau. Đây là ví dụ điển hình của cộng sinh.`,
        },
        {
          text: r`Hiện tượng (2) và hiện tượng (1) thuộc cùng một kiểu quan hệ.`,
          answer: false,
          explain: r`Tơ hồng hút nhựa nên cây bụi bị hại ($+$, $-$): đó là kí sinh. Phong lan không lấy gì của cây gỗ ($+$, $0$): đó là hội sinh.`,
        },
        {
          text: r`Ở hiện tượng (4), cả hai loài cây đều có lợi.`,
          answer: false,
          explain: r`Hai loài tranh nhau ánh sáng và nước, cả hai đều thiếu nên đều bị kìm hãm ($-$, $-$): đó là cạnh tranh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ốc bươu vàng được nhập vào Việt Nam để nuôi, sau đó thoát ra đồng ruộng, tăng số lượng rất nhanh và phá hại lúa trên diện rộng. Giải thích nào sau đây hợp lí nhất cho sự bùng phát của loài này?`,
      options: [
        r`Ốc bươu vàng sống cộng sinh với cây lúa nên càng nhiều lúa thì ốc càng nhiều.`,
        r`Ốc bươu vàng là loài chủ chốt của quần xã đồng ruộng Việt Nam.`,
        r`Ốc bươu vàng có ổ sinh thái không trùng với bất kì loài bản địa nào nên không gây ảnh hưởng đến loài khác.`,
        r`Ở nơi ở mới, ốc bươu vàng có nhiều thức ăn, sinh sản nhanh và hầu như không bị thiên địch khống chế.`,
      ],
      answer: 3,
      explain: r`Loài ngoại lai trở thành xâm hại khi nguồn sống dồi dào mà không có loài nào khống chế nó. Ốc ăn lúa nên quan hệ là sinh vật này ăn sinh vật khác, không phải cộng sinh. Nó phá vỡ cân bằng chứ không giữ ổn định quần xã, nên không phải loài chủ chốt. Nó cũng cạnh tranh với các loài ốc bản địa.`,
    },
  ],
};
