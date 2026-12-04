// Sinh học 12, chương 6 (Môi trường và sinh thái học quần thể): Quần thể sinh vật và các đặc trưng cơ bản.
const r = String.raw;

const agePyramids = `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<rect x="14" y="100" width="96" height="32" fill-opacity="0.75" stroke-width="1.2"/><rect x="31" y="68" width="62" height="32" fill-opacity="0.4" stroke-width="1.2"/><rect x="50" y="36" width="24" height="32" fill-opacity="0.1" stroke-width="1.2"/><text x="62" y="150" stroke="none" text-anchor="middle">A. Phát triển</text>
<rect x="147" y="100" width="66" height="32" fill-opacity="0.75" stroke-width="1.2"/><rect x="147" y="68" width="66" height="32" fill-opacity="0.4" stroke-width="1.2"/><rect x="165" y="36" width="30" height="32" fill-opacity="0.1" stroke-width="1.2"/><text x="180" y="150" stroke="none" text-anchor="middle">B. Ổn định</text>
<rect x="281" y="100" width="34" height="32" fill-opacity="0.75" stroke-width="1.2"/><rect x="265" y="68" width="66" height="32" fill-opacity="0.4" stroke-width="1.2"/><rect x="276" y="36" width="44" height="32" fill-opacity="0.1" stroke-width="1.2"/><text x="298" y="150" stroke="none" text-anchor="middle">C. Suy thoái</text>
<g stroke-width="1"><rect x="8" y="166" width="12" height="12" fill-opacity="0.75"/><rect x="128" y="166" width="12" height="12" fill-opacity="0.4"/><rect x="246" y="166" width="12" height="12" fill-opacity="0.1"/></g>
<g stroke="none"><text x="25" y="176">Trước sinh sản</text><text x="145" y="176">Đang sinh sản</text><text x="263" y="176">Sau sinh sản</text></g>
</svg>`; // SVG:AGE

export default {
  title: "Quần thể sinh vật và các đặc trưng cơ bản",
  goals: [
    r`Nhận ra được một tập hợp sinh vật có phải là quần thể hay không.`,
    r`Phân tích được quan hệ hỗ trợ và cạnh tranh giữa các cá thể trong quần thể.`,
    r`Trình bày được các đặc trưng: kích thước, mật độ, tỉ lệ giới tính, nhóm tuổi, kiểu phân bố.`,
    r`Tính được mật độ và kích thước quần thể từ số liệu ô mẫu và từ phương pháp bắt, đánh dấu, thả, bắt lại.`,
  ],
  blocks: [
    { type: "heading", text: "Quần thể sinh vật là gì?" },
    {
      type: "key",
      title: "Quần thể sinh vật",
      text: r`Quần thể sinh vật là tập hợp các cá thể cùng loài, cùng sống trong một khoảng không gian xác định, vào một thời điểm nhất định, có khả năng sinh sản tạo ra thế hệ mới.`,
    },
    {
      type: "text",
      text: r`Muốn biết một tập hợp có phải là quần thể không, hãy kiểm tra lần lượt: có cùng loài không, có cùng nơi sống và cùng thời điểm không, có sinh sản được với nhau không. Thiếu một điều kiện là không phải quần thể.`,
    },
    {
      type: "list",
      items: [
        r`Là quần thể: các cây thông nhựa trên một đồi thông, đàn voi trong một khu rừng, các con cá chép trong một ao.`,
        r`Không phải quần thể: các loài cá trong một ao (nhiều loài), các con gà nhốt trong một lồng ngoài chợ (tập hợp ngẫu nhiên, không cùng sinh sống và sinh sản ở đó).`,
      ],
    },

    { type: "heading", text: "Quan hệ giữa các cá thể trong quần thể" },
    {
      type: "text",
      text: r`Các cá thể cùng loài vừa giúp nhau, vừa tranh giành với nhau. Cả hai quan hệ đều có ích cho sự tồn tại của quần thể.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Hỗ trợ cùng loài", "Cạnh tranh cùng loài"],
        rows: [
          ["Biểu hiện", "Sống theo nhóm, bầy đàn; cùng kiếm ăn, chống kẻ thù, chăm con", "Tranh thức ăn, nơi ở, ánh sáng, bạn tình"],
          ["Khi nào rõ nhất?", "Luôn có, nhất là khi điều kiện sống khó khăn", "Khi mật độ quá cao, nguồn sống không đủ"],
          ["Ví dụ", "Chó rừng săn mồi theo đàn; các cây thông mọc gần nhau có rễ nối liền", "Tự tỉa thưa ở thực vật; một số loài cá ăn thịt con non khi thiếu thức ăn"],
          ["Ý nghĩa", "Khai thác nguồn sống tốt hơn, tăng khả năng sống sót và sinh sản", "Giữ số lượng và sự phân bố cá thể ở mức phù hợp với nguồn sống"],
        ],
      },
    },
    {
      type: "text",
      text: r`Lợi ích có được nhờ sống thành nhóm gọi là hiệu quả nhóm. Còn cạnh tranh cùng loài không phải là điều xấu: nó loại bớt cá thể yếu và ngăn quần thể tăng quá sức chịu đựng của môi trường.`,
    },

    { type: "heading", text: "Các đặc trưng cơ bản của quần thể" },
    {
      type: "list",
      items: [
        r`Kích thước quần thể: tổng số cá thể (hoặc khối lượng, năng lượng) của quần thể trong khoảng không gian nó sống. Kích thước dao động từ mức tối thiểu đến mức tối đa.`,
        r`Mật độ cá thể: số cá thể trên một đơn vị diện tích hoặc thể tích. Mật độ ảnh hưởng đến mức sử dụng nguồn sống, khả năng sinh sản và tử vong.`,
        r`Tỉ lệ giới tính: tỉ lệ giữa số cá thể đực và số cá thể cái. Tỉ lệ này thường xấp xỉ $1 : 1$ nhưng thay đổi theo loài, theo mùa và theo điều kiện sống.`,
        r`Nhóm tuổi: quần thể gồm nhóm trước sinh sản, nhóm đang sinh sản và nhóm sau sinh sản.`,
        r`Kiểu phân bố: cách các cá thể sắp xếp trong không gian (theo nhóm, đồng đều, ngẫu nhiên).`,
      ],
    },
    {
      type: "key",
      title: "Kích thước tối thiểu và kích thước tối đa",
      text: r`Kích thước tối thiểu là số cá thể ít nhất mà quần thể cần để duy trì và phát triển. Xuống dưới mức này, quần thể dễ suy giảm và diệt vong vì các cá thể khó hỗ trợ nhau, khó gặp bạn tình và dễ giao phối gần. Kích thước tối đa là số cá thể nhiều nhất mà quần thể đạt được, cân bằng với sức chứa của môi trường.`,
    },
    {
      type: "text",
      text: r`Vẽ số cá thể của ba nhóm tuổi thành các tầng chồng lên nhau, ta được tháp tuổi. Nhìn hình dạng tháp là đoán được quần thể sắp tăng hay sắp giảm.`,
    },
    {
      type: "figure",
      svg: agePyramids,
      caption: r`Ba dạng tháp tuổi. A: đáy rộng, nhóm trước sinh sản đông nhất, quần thể đang phát triển. B: nhóm trước sinh sản xấp xỉ nhóm đang sinh sản, quần thể ổn định. C: đáy hẹp, nhóm trước sinh sản ít hơn nhóm đang sinh sản, quần thể suy thoái.`,
    },
    {
      type: "text",
      text: r`Cấu trúc tuổi giúp khai thác hợp lí. Ví dụ khi đánh cá: nếu các mẻ lưới chủ yếu là cá lớn thì nghề cá chưa khai thác hết tiềm năng. Nếu mẻ lưới chủ yếu là cá con thì quần thể đang bị khai thác quá mức, cần giảm đánh bắt.`,
    },
    {
      type: "table",
      table: {
        head: ["Kiểu phân bố", "Xảy ra khi", "Ý nghĩa", "Ví dụ"],
        rows: [
          ["Theo nhóm (phổ biến nhất)", "Điều kiện sống phân bố không đều, cá thể sống thành bầy đàn", "Các cá thể hỗ trợ nhau chống điều kiện bất lợi", "Đàn trâu rừng, các bụi cây mọc quanh nguồn nước"],
          ["Đồng đều", "Điều kiện sống phân bố đều, các cá thể cạnh tranh gay gắt", "Giảm cạnh tranh giữa các cá thể", "Cây thông trong rừng thông, chim hải âu làm tổ"],
          ["Ngẫu nhiên", "Điều kiện sống phân bố đều, các cá thể không cạnh tranh gay gắt", "Tận dụng được nguồn sống tiềm tàng của môi trường", "Các cây gỗ cùng loài trong rừng mưa nhiệt đới"],
        ],
      },
    },

    { type: "heading", text: "Tính mật độ và kích thước quần thể" },
    {
      type: "text",
      text: r`Hiếm khi đếm được hết mọi cá thể. Với sinh vật ít di chuyển (cây, ốc, giun), người ta đếm trong vài ô mẫu rồi suy ra cho cả khu vực. Với động vật di chuyển nhiều (cá, chim, chuột), người ta dùng cách bắt, đánh dấu, thả, bắt lại.`,
    },
    {
      type: "key",
      title: "Hai công thức cần nhớ",
      text: r`Mật độ bằng $\dfrac{N}{S}$, với $N$ là số cá thể và $S$ là diện tích (hoặc thể tích). Suy ra $N$ bằng mật độ nhân với $S$. Bắt, đánh dấu, thả, bắt lại: $N = \dfrac{M \times C}{R}$, trong đó $M$ là số cá thể được đánh dấu ở lần bắt đầu, $C$ là tổng số cá thể bắt được ở lần hai, $R$ là số cá thể có dấu trong lần hai.`,
    },
    {
      type: "text",
      text: r`Vì sao có công thức thứ hai? Sau khi thả, các cá thể có dấu trộn đều vào quần thể. Tỉ lệ cá thể có dấu trong mẻ bắt lần hai ($\dfrac{R}{C}$) vì thế xấp xỉ tỉ lệ cá thể có dấu trong cả quần thể ($\dfrac{M}{N}$). Cách này chỉ đúng khi dấu không làm con vật dễ chết hơn và trong thời gian giữa hai lần bắt quần thể gần như không có sinh, tử, nhập cư, xuất cư.`,
    },
    {
      type: "example",
      q: r`Để ước lượng số cây của một loài cây gỗ trong khu rừng rộng $25$ ha, người ta đếm số cây trong $5$ ô mẫu, mỗi ô $100\ \mathrm{m^2}$, đặt ở các vị trí khác nhau. Kết quả ở bảng dưới. Ước lượng mật độ (cây/ha) và số cây của loài này trong cả khu rừng. Biết $1$ ha $= 10\,000\ \mathrm{m^2}$.`,
      table: {
        head: ["Ô mẫu", "1", "2", "3", "4", "5"],
        rows: [["Số cây", "12", "9", "15", "11", "13"]],
      },
      steps: [
        r`Tổng số cây trong $5$ ô: $12 + 9 + 15 + 11 + 13 = 60$ cây.`,
        r`Tổng diện tích $5$ ô: $5 \times 100 = 500\ \mathrm{m^2}$.`,
        r`Mật độ: $\dfrac{60}{500} = 0{,}12$ cây/$\mathrm{m^2}$.`,
        r`Đổi ra hecta: $0{,}12 \times 10\,000 = 1\,200$ cây/ha.`,
        r`Số cây trong cả khu rừng: $1\,200 \times 25 = 30\,000$ cây.`,
        r`Vậy mật độ khoảng $1\,200$ cây/ha và quần thể có khoảng $30\,000$ cây.`,
      ],
    },
    {
      type: "example",
      q: r`Trong một ao rộng $2\,000\ \mathrm{m^2}$, người ta bắt $80$ con cá rô, đánh dấu rồi thả lại. Một tuần sau bắt được $120$ con, trong đó có $24$ con mang dấu. Ước lượng số cá rô trong ao và mật độ của chúng.`,
      steps: [
        r`Xác định các số: $M = 80$ (số cá đánh dấu), $C = 120$ (số cá bắt lần hai), $R = 24$ (số cá có dấu trong lần hai).`,
        r`Tỉ lệ cá có dấu trong mẻ lần hai: $\dfrac{24}{120} = \dfrac{1}{5}$. Vậy $80$ con có dấu chiếm khoảng $\dfrac{1}{5}$ quần thể.`,
        r`Kích thước quần thể: $N = \dfrac{M \times C}{R} = \dfrac{80 \times 120}{24} = 400$ con.`,
        r`Mật độ: $\dfrac{400}{2\,000} = 0{,}2$ con/$\mathrm{m^2}$.`,
        r`Vậy ao có khoảng $400$ con cá rô, mật độ $0{,}2$ con/$\mathrm{m^2}$.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Độ đa dạng loài, loài ưu thế, lưới thức ăn là đặc trưng của quần xã, không phải của quần thể.`,
        r`Kích thước là tổng số cá thể. Mật độ là số cá thể trên một đơn vị diện tích hay thể tích. Hai quần thể cùng kích thước vẫn có thể khác mật độ.`,
        r`Trong công thức $N = \dfrac{M \times C}{R}$, $C$ là tổng số bắt được ở lần hai (gồm cả con có dấu), không phải số con không có dấu.`,
        r`Phân bố đồng đều và phân bố ngẫu nhiên đều gặp khi điều kiện sống phân bố đều. Điểm khác nhau là có cạnh tranh gay gắt hay không.`,
        r`Trong đề thi, phần này thường cho bảng số liệu (ô mẫu, nhóm tuổi, kết quả bắt lại) và yêu cầu tính mật độ, kích thước hoặc nhận xét xu hướng của quần thể.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tập hợp sinh vật nào sau đây là một quần thể?`,
      options: [
        r`Các loài chim sống trong một khu rừng.`,
        r`Các cây cọ mọc trên một quả đồi.`,
        r`Các con cá sống trong một hồ nước.`,
        r`Các cây cỏ trên một bãi bồi ven sông.`,
      ],
      answer: 1,
      explain: r`Các cây cọ thuộc cùng một loài, cùng sống trên một quả đồi và sinh sản được với nhau nên là một quần thể. Ba tập hợp còn lại gồm nhiều loài khác nhau (nhiều loài chim, nhiều loài cá, nhiều loài cỏ).`,
    },
    {
      kind: "choice",
      q: r`Người ta đếm số cá thể của ba loài thực vật X, Y, Z trong $8$ ô mẫu bằng nhau đặt liền nhau trên một đồng cỏ có điều kiện sống khá đồng đều (số liệu giả định). Nhận xét nào sau đây phù hợp nhất với số liệu?`,
      table: {
        head: ["Ô mẫu", "1", "2", "3", "4", "5", "6", "7", "8"],
        rows: [
          ["Loài X", "5", "5", "4", "5", "6", "5", "5", "5"],
          ["Loài Y", "0", "18", "0", "1", "0", "20", "0", "1"],
          ["Loài Z", "3", "7", "5", "2", "8", "4", "6", "5"],
        ],
      },
      options: [
        r`Loài X phân bố theo nhóm, loài Y phân bố đồng đều.`,
        r`Cả ba loài đều phân bố đồng đều vì có tổng số cá thể bằng nhau.`,
        r`Loài X phân bố gần với kiểu đồng đều, loài Y phân bố theo nhóm.`,
        r`Loài Y phân bố ngẫu nhiên, loài Z phân bố theo nhóm.`,
      ],
      answer: 2,
      steps: [
        r`Loài X: ô nào cũng có $4$ đến $6$ cây, gần như bằng nhau. Các cá thể cách đều nhau, gần với kiểu phân bố đồng đều.`,
        r`Loài Y: hầu hết các ô có $0$ hoặc $1$ cây, riêng ô 2 và ô 6 có $18$ và $20$ cây. Các cá thể tụ lại thành từng đám: phân bố theo nhóm.`,
        r`Loài Z: số cây thay đổi từ $2$ đến $8$, không đều mà cũng không tụ thành đám rõ: gần với phân bố ngẫu nhiên.`,
        r`Cả ba loài đều có tổng $40$ cây, nhưng tổng bằng nhau không nói gì về kiểu phân bố.`,
        r`Vậy chọn: loài X gần với kiểu đồng đều, loài Y phân bố theo nhóm.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bảng dưới cho tỉ lệ phần trăm số cá thể thuộc ba nhóm tuổi của ba quần thể cá cùng loài ở ba hồ khác nhau (số liệu giả định).`,
      table: {
        head: ["Quần thể", "Trước sinh sản", "Đang sinh sản", "Sau sinh sản"],
        rows: [
          ["I", r`$55\%$`, r`$35\%$`, r`$10\%$`],
          ["II", r`$40\%$`, r`$40\%$`, r`$20\%$`],
          ["III", r`$18\%$`, r`$47\%$`, r`$35\%$`],
        ],
      },
      statements: [
        {
          text: r`Quần thể I có tháp tuổi dạng phát triển.`,
          answer: true,
          explain: r`Nhóm trước sinh sản ($55\%$) đông hơn hẳn nhóm đang sinh sản ($35\%$): tháp có đáy rộng, quần thể đang phát triển.`,
        },
        {
          text: r`Nếu điều kiện sống không đổi, quần thể III có xu hướng tăng số lượng nhanh nhất trong ba quần thể.`,
          answer: false,
          explain: r`Quần thể III có nhóm trước sinh sản ($18\%$) ít hơn nhiều so với nhóm đang sinh sản ($47\%$): lớp kế cận thiếu, tháp dạng suy thoái nên số lượng có xu hướng giảm. Quần thể I mới có xu hướng tăng nhanh nhất.`,
        },
        {
          text: r`Nếu quần thể III có $600$ cá thể thì nhóm trước sinh sản có $108$ cá thể.`,
          answer: true,
          steps: [
            r`Nhóm trước sinh sản của quần thể III chiếm $18\%$.`,
            r`Số cá thể: $600 \times 18\% = 600 \times 0{,}18 = 108$.`,
            r`Vậy phát biểu đúng.`,
          ],
        },
        {
          text: r`Quần thể II thuộc dạng ổn định vì nhóm trước sinh sản xấp xỉ nhóm đang sinh sản.`,
          answer: true,
          explain: r`Hai nhóm đều chiếm $40\%$. Số cá thể sắp bước vào tuổi sinh sản đủ thay thế nhóm đang sinh sản, nên kích thước quần thể ít thay đổi.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể chuột đồng sống trên cánh đồng rộng $15$ ha, mật độ trung bình $24$ con/ha, tỉ lệ đực : cái là $1 : 2$. Quần thể này có bao nhiêu chuột cái?`,
      answer: "240",
      steps: [
        r`Kích thước quần thể: $N = 24 \times 15 = 360$ con.`,
        r`Tỉ lệ đực : cái là $1 : 2$, nên chuột cái chiếm $\dfrac{2}{1 + 2} = \dfrac{2}{3}$ quần thể.`,
        r`Số chuột cái: $360 \times \dfrac{2}{3} = 240$ con.`,
        r`Đáp số: $240$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về quan hệ giữa các cá thể và về các đặc trưng của quần thể.`,
      statements: [
        {
          text: r`Cạnh tranh cùng loài luôn có hại và sớm muộn cũng làm quần thể diệt vong.`,
          answer: false,
          explain: r`Cạnh tranh cùng loài loại bớt cá thể yếu và giữ số lượng cá thể phù hợp với nguồn sống. Nhờ vậy quần thể tồn tại ổn định hơn, không phải bị diệt vong.`,
        },
        {
          text: r`Phân bố đồng đều thường gặp khi điều kiện sống phân bố đều và các cá thể cạnh tranh gay gắt.`,
          answer: true,
          explain: r`Khi cạnh tranh gay gắt, mỗi cá thể giữ một khoảng cách với cá thể khác, nên chúng cách nhau khá đều. Kiểu phân bố này làm giảm cạnh tranh.`,
        },
        {
          text: r`Phân bố theo nhóm là kiểu phân bố ít gặp nhất trong tự nhiên.`,
          answer: false,
          explain: r`Ngược lại, phân bố theo nhóm là kiểu phổ biến nhất, vì điều kiện sống trong tự nhiên thường phân bố không đều và nhiều loài sống thành bầy đàn.`,
        },
        {
          text: r`Khi kích thước quần thể xuống dưới mức tối thiểu, các cá thể khó gặp nhau để sinh sản và dễ xảy ra giao phối gần.`,
          answer: true,
          explain: r`Số cá thể quá ít làm cơ hội gặp bạn tình giảm, sự hỗ trợ giữa các cá thể giảm và giao phối gần tăng. Vì thế quần thể dễ suy giảm rồi diệt vong.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Để ước lượng số chim sẻ trong một khu vườn, người ta bắt $150$ con, đeo vòng đánh dấu rồi thả ra. Mười ngày sau bắt được $200$ con, trong đó có $25$ con mang vòng. Cho rằng trong mười ngày đó quần thể không có sinh, tử, nhập cư, xuất cư và vòng không ảnh hưởng đến chim. Ước lượng số chim sẻ của quần thể (đơn vị: con).`,
      answer: "1200",
      steps: [
        r`Xác định các số: $M = 150$, $C = 200$, $R = 25$.`,
        r`Tỉ lệ chim có vòng trong lần bắt thứ hai: $\dfrac{25}{200} = \dfrac{1}{8}$.`,
        r`Tỉ lệ này xấp xỉ tỉ lệ chim có vòng trong cả quần thể: $\dfrac{150}{N} = \dfrac{1}{8}$.`,
        r`Suy ra $N = 150 \times 8 = 1\,200$ (cũng là $\dfrac{150 \times 200}{25}$).`,
        r`Đáp số: $1200$.`,
      ],
    },
  ],
};
