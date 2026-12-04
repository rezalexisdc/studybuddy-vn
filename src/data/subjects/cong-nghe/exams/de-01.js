// Đề luyện thi tốt nghiệp THPT môn Công nghệ – Nông nghiệp, số 1. Câu hỏi do StudyBuddy tự soạn theo cấu trúc
// đề từ năm 2025: phần I gồm 4 câu trồng trọt, 4 câu chăn nuôi, 6 câu lâm nghiệp, 10 câu thuỷ sản;
// phần II gồm 1 câu lâm nghiệp, 3 câu thuỷ sản. Cách viết một đề: xem src/data/README.md.
const r = String.raw;

const ARROW = r`<defs><marker id="cn-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>`;

const RAS = r`<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-size="13" text-anchor="middle">` + ARROW + r`
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="8" y="18" width="92" height="42" rx="4"/><rect x="124" y="18" width="92" height="42" rx="4"/><rect x="240" y="18" width="92" height="42" rx="4"/><rect x="124" y="96" width="92" height="42" rx="4"/>
<path d="M100 39H122" marker-end="url(#cn-arrow)"/><path d="M216 39H238" marker-end="url(#cn-arrow)"/><path d="M286 60V117H218" marker-end="url(#cn-arrow)"/><path d="M124 117H54V62" marker-end="url(#cn-arrow)"/>
</g>
<g fill="currentColor" stroke="none"><text x="54" y="44">Bể nuôi</text><text x="170" y="44">Lọc cơ học</text><text x="286" y="44" font-weight="bold">Bộ phận X</text><text x="170" y="112">Khử trùng,</text><text x="170" y="128">sục khí</text></g>
</svg>`;

export default {
  part1: [
    // Trồng trọt (lớp 10)
    {
      q: r`Biện pháp nào sau đây thường được dùng để cải tạo đất chua?`,
      options: [r`Bón nhiều phân đạm hoá học`, r`Bón vôi`, r`Tháo cạn nước rồi phơi ruộng`, r`Trồng liên tục một loại cây`],
      answer: 1,
      explain: r`Vôi có tính kiềm nên trung hoà acid trong đất, làm giảm độ chua. Bón nhiều phân đạm hoá học trong thời gian dài còn làm đất chua thêm.`,
    },
    {
      q: r`Loại phân bón nào sau đây chứa nhiều nguyên tố dinh dưỡng nhưng hàm lượng thấp, cây hấp thụ chậm nên thường dùng để bón lót?`,
      options: [r`Phân đạm urea`, r`Phân kali chloride`, r`Phân hỗn hợp NPK`, r`Phân hữu cơ`],
      answer: 3,
      explain: r`Phân hữu cơ (phân chuồng, phân xanh, phân rác) phải được vi sinh vật trong đất phân giải thì cây mới hấp thụ được, nên có hiệu quả chậm và dùng bón lót là chính. Urea, kali chloride và NPK là phân hoá học, dễ tan, hiệu quả nhanh.`,
    },
    {
      q: r`Phương pháp nhân giống nào sau đây tạo ra số lượng lớn cây giống đồng đều, sạch bệnh trong thời gian ngắn?`,
      options: [r`Nuôi cấy mô tế bào`, r`Chiết cành`, r`Giâm cành`, r`Ghép mắt`],
      answer: 0,
      explain: r`Nuôi cấy mô tế bào tiến hành trong phòng thí nghiệm vô trùng, từ một mẫu nhỏ có thể nhân ra rất nhiều cây giống đồng nhất về di truyền và sạch bệnh. Chiết, giâm, ghép có hệ số nhân giống thấp hơn nhiều.`,
    },
    {
      q: r`Thả ong mắt đỏ để diệt trứng sâu đục thân hại ngô là biện pháp phòng trừ nào?`,
      options: [r`Biện pháp hoá học`, r`Biện pháp canh tác`, r`Biện pháp sinh học`, r`Biện pháp cơ giới, vật lí`],
      answer: 2,
      explain: r`Dùng sinh vật có ích (thiên địch như ong mắt đỏ, bọ rùa) hoặc sản phẩm của chúng để hạn chế sâu, bệnh là biện pháp sinh học.`,
    },
    // Chăn nuôi (lớp 11)
    {
      q: r`Vật nuôi được nhốt hoàn toàn trong chuồng với mật độ cao, ăn thức ăn công nghiệp do con người cung cấp, trang thiết bị hiện đại. Đây là phương thức chăn nuôi nào?`,
      options: [r`Chăn thả tự do`, r`Chăn nuôi bán công nghiệp`, r`Chăn nuôi công nghiệp`, r`Chăn nuôi quảng canh`],
      answer: 2,
      explain: r`Chăn nuôi công nghiệp (nuôi nhốt) có mức đầu tư và năng suất cao, vật nuôi sống hoàn toàn trong chuồng. Bán công nghiệp kết hợp nuôi nhốt với chăn thả; chăn thả tự do để vật nuôi tự kiếm thức ăn là chính.`,
    },
    {
      q: r`Cho lợn đực giống Yorkshire phối với lợn nái Móng Cái để lấy con lai nuôi thịt, không giữ con lai làm giống. Đây là phương pháp`,
      options: [r`lai kinh tế.`, r`nhân giống thuần chủng.`, r`lai cải tạo.`, r`lai xa.`],
      answer: 0,
      explain: r`Lai kinh tế là cho lai giữa các cá thể khác giống để tạo con lai có ưu thế lai, dùng làm sản phẩm thương phẩm chứ không làm giống. Nhân giống thuần chủng phải ghép đôi con đực và con cái cùng một giống. Lai xa là lai giữa hai loài khác nhau.`,
    },
    {
      q: r`Nguyên liệu nào sau đây thuộc nhóm thức ăn giàu protein cho vật nuôi?`,
      options: [r`Ngô hạt`, r`Bột cá`, r`Rơm lúa`, r`Cám gạo`],
      answer: 1,
      explain: r`Bột cá là thức ăn giàu protein nguồn gốc động vật. Ngô hạt và cám gạo là thức ăn giàu năng lượng (nhiều tinh bột), rơm lúa là thức ăn thô, nhiều xơ.`,
    },
    {
      q: r`Công nghệ biogas xử lí chất thải chăn nuôi dựa trên quá trình nào?`,
      options: [
        r`Đốt chất thải ở nhiệt độ cao`,
        r`Vi sinh vật hiếu khí phân giải chất hữu cơ khi được sục khí liên tục`,
        r`Dùng hoá chất kết tủa chất hữu cơ`,
        r`Vi sinh vật kị khí phân giải chất hữu cơ tạo ra khí sinh học`,
      ],
      answer: 3,
      explain: r`Trong hầm biogas kín (không có oxygen), vi sinh vật kị khí phân giải chất hữu cơ trong phân và nước thải, tạo ra khí sinh học có thành phần chính là methane ($\mathrm{CH_4}$), dùng làm chất đốt.`,
    },
    // Lâm nghiệp (lớp 12)
    {
      q: r`Loại rừng được sử dụng chủ yếu để bảo vệ nguồn nước, bảo vệ đất, chống xói mòn, chắn gió, chắn cát, hạn chế thiên tai là`,
      options: [r`rừng phòng hộ.`, r`rừng đặc dụng.`, r`rừng sản xuất.`, r`rừng trồng kinh tế.`],
      answer: 0,
      explain: r`Theo mục đích sử dụng, rừng chia thành ba loại. Rừng phòng hộ để bảo vệ đất, nước và hạn chế thiên tai. Rừng đặc dụng chủ yếu để bảo tồn thiên nhiên, nghiên cứu khoa học (vườn quốc gia, khu bảo tồn). Rừng sản xuất chủ yếu để cung cấp lâm sản.`,
    },
    {
      q: r`Trong đời cây rừng, ở giai đoạn nào cây ra hoa, đậu quả mạnh nhất và cho hạt giống có chất lượng tốt?`,
      options: [r`Giai đoạn non`, r`Giai đoạn gần thành thục`, r`Giai đoạn thành thục`, r`Giai đoạn già cỗi`],
      answer: 2,
      explain: r`Ở giai đoạn thành thục, cây lớn chậm lại nhưng ra hoa, đậu quả mạnh nhất, năng suất và chất lượng lâm sản ổn định. Giai đoạn gần thành thục cây mới bắt đầu ra hoa, quả; giai đoạn già cỗi khả năng ra hoa, quả giảm dần.`,
    },
    {
      q: r`So với gieo hạt thẳng, trồng rừng bằng cây con có ưu điểm nào sau đây?`,
      options: [
        r`Không cần vườn ươm`,
        r`Ít tốn công vận chuyển`,
        r`Bộ rễ cây không bao giờ bị tổn thương`,
        r`Cây có sức đề kháng tốt, tỉ lệ sống cao`,
      ],
      answer: 3,
      explain: r`Cây con đã được chăm sóc ở vườn ươm, có bộ rễ khoẻ nên khi trồng có tỉ lệ sống cao và giảm số lần chăm sóc. Đổi lại, cách này tốn công gieo ươm, vận chuyển, và rễ có thể bị tổn thương khi bứng, vận chuyển.`,
    },
    {
      q: r`Phương thức khai thác chỉ chặt những cây đã thành thục, giữ lại cây còn non và cây ra hoa quả tốt để rừng tự phục hồi là`,
      options: [r`khai thác trắng.`, r`khai thác chọn.`, r`khai thác dần.`, r`khai thác tận thu.`],
      answer: 1,
      explain: r`Khai thác chọn chỉ chặt từng cây hoặc từng đám cây đã thành thục, rừng vẫn giữ được tán che và tự tái sinh. Khai thác trắng chặt toàn bộ cây trong một lần; khai thác dần chặt hết cây trong vài lần chặt.`,
    },
    {
      q: r`Hoạt động nào sau đây KHÔNG phải là nguyên nhân làm suy thoái tài nguyên rừng?`,
      options: [
        r`Đốt nương làm rẫy`,
        r`Chăn thả gia súc tự do trong rừng non`,
        r`Khai thác gỗ trái phép`,
        r`Khoanh nuôi xúc tiến tái sinh rừng`,
      ],
      answer: 3,
      explain: r`Khoanh nuôi xúc tiến tái sinh là biện pháp phục hồi rừng: bảo vệ khu rừng nghèo để cây tự tái sinh, có thể trồng bổ sung. Ba hoạt động còn lại đều làm mất rừng hoặc làm rừng nghèo đi.`,
    },
    {
      q: r`Sau khi trồng rừng khoảng một tháng, người ta kiểm tra và trồng bổ sung vào những hố có cây đã chết. Công việc này gọi là`,
      options: [r`trồng dặm.`, r`tỉa thưa.`, r`tỉa cành.`, r`vun gốc.`],
      answer: 0,
      explain: r`Trồng dặm là trồng bổ sung cây vào chỗ cây chết để bảo đảm mật độ rừng. Tỉa thưa thì ngược lại: chặt bớt cây khi rừng đã khép tán để giảm mật độ.`,
    },
    // Thuỷ sản (lớp 12)
    {
      q: r`Phân loại theo tính ăn, cá trắm cỏ thuộc nhóm nào?`,
      options: [r`Nhóm ăn động vật`, r`Nhóm ăn thực vật`, r`Nhóm ăn tạp`, r`Nhóm ăn lọc động vật phù du`],
      answer: 1,
      explain: r`Cá trắm cỏ ăn cỏ, rong, bèo, lá cây nên thuộc nhóm ăn thực vật. Cá lóc, cá chẽm là ví dụ của nhóm ăn động vật; cá rô phi, cá chép thuộc nhóm ăn tạp.`,
    },
    {
      q: r`Phương thức nuôi thuỷ sản nào có mật độ thả thấp, con nuôi sống dựa hoàn toàn vào thức ăn tự nhiên trong thuỷ vực?`,
      options: [r`Nuôi thâm canh`, r`Nuôi bán thâm canh`, r`Nuôi quảng canh`, r`Nuôi siêu thâm canh`],
      answer: 2,
      explain: r`Nuôi quảng canh có vốn đầu tư thấp, không cho ăn, không sục khí nên năng suất thấp. Bán thâm canh có cho ăn bổ sung; thâm canh dùng hoàn toàn thức ăn công nghiệp với mật độ cao.`,
    },
    {
      q: r`Trong ao nuôi có nhiều tảo, hàm lượng oxygen hoà tan trong ngày thường thấp nhất vào lúc nào?`,
      options: [r`Rạng sáng`, r`Giữa trưa`, r`Đầu giờ chiều`, r`Chiều muộn, trước khi mặt trời lặn`],
      answer: 0,
      explain: r`Ban đêm tảo không quang hợp nhưng mọi sinh vật trong ao vẫn hô hấp, nên oxygen giảm dần và thấp nhất lúc rạng sáng. Ban ngày tảo quang hợp thải oxygen, cao nhất vào buổi chiều.`,
    },
    {
      q: r`Khoảng pH của nước phù hợp cho phần lớn các loài thuỷ sản nuôi là`,
      options: [r`từ 3,5 đến 5,5.`, r`từ 4,5 đến 6,0.`, r`từ 9,0 đến 11,0.`, r`từ 6,5 đến 8,5.`],
      answer: 3,
      explain: r`Phần lớn động vật thuỷ sản sinh trưởng tốt trong nước trung tính đến hơi kiềm, pH từ 6,5 đến 8,5. Nước quá chua hoặc quá kiềm đều làm con nuôi chậm lớn, dễ bệnh, có thể chết.`,
    },
    {
      q: r`Khi cải tạo ao trước một vụ nuôi, người ta rắc vôi bột khắp đáy và bờ ao chủ yếu để`,
      options: [
        r`tăng hàm lượng oxygen hoà tan.`,
        r`cung cấp thức ăn trực tiếp cho cá.`,
        r`diệt mầm bệnh, cá tạp và giảm độ chua của đáy ao.`,
        r`làm giảm nhiệt độ nước ao.`,
      ],
      answer: 2,
      explain: r`Vôi có tính kiềm mạnh nên diệt được mầm bệnh, địch hại còn sót trong bùn đáy và trung hoà acid, giúp pH đáy ao ổn định cho vụ nuôi mới.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng về sinh sản của phần lớn các loài cá nuôi?`,
      options: [
        r`Đẻ con và nuôi con bằng sữa`,
        r`Đẻ trứng, trứng được thụ tinh ngoài trong môi trường nước`,
        r`Đẻ trứng, trứng được thụ tinh trong cơ thể cá đực`,
        r`Sinh sản quanh năm, không phụ thuộc mùa`,
      ],
      answer: 1,
      explain: r`Hầu hết cá đẻ trứng và thụ tinh ngoài: cá cái đẻ trứng, cá đực phóng tinh vào nước. Phần lớn các loài sinh sản theo mùa, khi nhiệt độ, dòng chảy, thức ăn thuận lợi.`,
    },
    {
      q: r`Trùn chỉ, giun quế, Artemia, cá tạp dùng nuôi thuỷ sản thuộc nhóm thức ăn nào?`,
      options: [r`Thức ăn tươi sống`, r`Thức ăn hỗn hợp`, r`Chất bổ sung`, r`Nguyên liệu thức ăn`],
      answer: 0,
      explain: r`Thức ăn tươi sống là các sinh vật còn sống hoặc còn tươi dùng làm thức ăn, giàu dinh dưỡng và hợp với giai đoạn ấu trùng, con giống. Thức ăn hỗn hợp là thức ăn viên phối trộn sẵn; chất bổ sung là vitamin, khoáng, enzyme, chế phẩm vi sinh.`,
    },
    {
      q: r`Bệnh đốm trắng trên tôm do tác nhân nào gây ra?`,
      options: [r`Vi khuẩn`, r`Nấm`, r`Kí sinh trùng`, r`Virus`],
      answer: 3,
      explain: r`Bệnh đốm trắng do virus WSSV (White Spot Syndrome Virus) gây ra, tôm có các đốm trắng dưới vỏ, chết nhanh với tỉ lệ rất cao. Bệnh chưa có thuốc trị đặc hiệu nên phòng bệnh là chính.`,
    },
    {
      q: r`Hình bên là sơ đồ một hệ thống nuôi thuỷ sản tuần hoàn (RAS). Tại bộ phận X, vi khuẩn chuyển ammonia độc thành nitrate ít độc hơn. Bộ phận X là`,
      figure: RAS,
      options: [r`bể lắng bùn.`, r`máy bơm.`, r`bể lọc sinh học.`, r`đèn cực tím.`],
      answer: 2,
      explain: r`Trong bể lọc sinh học, vi khuẩn nitrate hoá bám trên giá thể chuyển ammonia ($\mathrm{NH_3}$) thành nitrite rồi nitrate, nhờ đó nước dùng lại được. Lọc cơ học chỉ giữ lại chất rắn (phân, thức ăn thừa); đèn cực tím để khử trùng.`,
    },
    {
      q: r`Việc làm nào sau đây góp phần bảo vệ nguồn lợi thuỷ sản?`,
      options: [
        r`Dùng xung điện để đánh bắt cá`,
        r`Thả bổ sung con giống vào sông, hồ, biển`,
        r`Dùng lưới mắt nhỏ để bắt được cả cá con`,
        r`Khai thác tập trung vào mùa cá sinh sản`,
      ],
      answer: 1,
      explain: r`Thả giống tái tạo nguồn lợi giúp phục hồi các quần thể thuỷ sản trong tự nhiên. Dùng xung điện, lưới mắt quá nhỏ và đánh bắt vào mùa sinh sản đều làm cạn kiệt nguồn lợi và bị pháp luật cấm hoặc hạn chế.`,
    },
  ],

  part2: [
    {
      q: r`Một hộ gia đình trồng rừng keo lai trên diện tích 4 ha. Cây được trồng theo hàng: hàng cách hàng 2,5 m, cây cách cây 2 m. Một tháng sau khi trồng, hộ kiểm tra và đếm được 720 cây đã chết.`,
      statements: [
        {
          text: r`Số cây keo cần để trồng kín 4 ha theo khoảng cách trên là 8 000 cây.`,
          answer: true,
          steps: [
            r`Mỗi cây chiếm diện tích $2{,}5 \times 2 = 5$ m².`,
            r`Mật độ trồng: $10\,000 : 5 = 2\,000$ cây/ha (vì 1 ha = 10 000 m²).`,
            r`Số cây cho 4 ha: $2\,000 \times 4 = 8\,000$ cây. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Tỉ lệ sống của cây sau một tháng là 91%.`,
          answer: true,
          steps: [
            r`Số cây còn sống: $8\,000 - 720 = 7\,280$ cây.`,
            r`Tỉ lệ sống: $\dfrac{7\,280}{8\,000} \times 100\% = 91\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Hộ này cần trồng dặm 720 cây con cùng loài, đủ tiêu chuẩn vào những hố có cây chết.`,
          answer: true,
          explain: r`Trồng dặm là trồng bổ sung vào chỗ cây chết để rừng đủ mật độ. Có 720 cây chết nên cần 720 cây con để trồng dặm.`,
        },
        {
          text: r`Nên đợi đến khi rừng khép tán rồi mới trồng dặm để cây trồng dặm được che bóng.`,
          answer: false,
          explain: r`Phải trồng dặm sớm, ngay sau lần kiểm tra đầu tiên, để cây trồng dặm kịp lớn cùng lứa. Khi rừng đã khép tán, cây trồng muộn bị che sáng và cạnh tranh nên không lớn được.`,
        },
      ],
    },
    {
      q: r`Một hộ nuôi tôm thẻ chân trắng thâm canh trong ao rộng 2 000 m², thả giống với mật độ 100 con/m². Sau 90 ngày, hộ thu được 2 880 kg tôm, cỡ tôm trung bình 50 con/kg. Tổng lượng thức ăn đã dùng cả vụ là 3 744 kg. Coi khối lượng tôm giống lúc thả là không đáng kể.`,
      statements: [
        {
          text: r`Số tôm giống đã thả là 200 000 con.`,
          answer: true,
          steps: [r`Số con giống = mật độ × diện tích.`, r`$100 \times 2\,000 = 200\,000$ con. Phát biểu đúng.`],
        },
        {
          text: r`Tỉ lệ sống của tôm khi thu hoạch là 80%.`,
          answer: false,
          steps: [
            r`Số tôm thu được: $2\,880 \times 50 = 144\,000$ con.`,
            r`Tỉ lệ sống: $\dfrac{144\,000}{200\,000} \times 100\% = 72\%$.`,
            r`Tỉ lệ sống là 72%, không phải 80%. Phát biểu sai.`,
          ],
        },
        {
          text: r`Hệ số chuyển hoá thức ăn (FCR) của vụ nuôi là 1,3.`,
          answer: true,
          steps: [
            r`FCR = khối lượng thức ăn đã dùng : khối lượng tôm tăng thêm.`,
            r`Tôm giống rất nhỏ nên khối lượng tăng thêm coi như bằng sản lượng thu: 2 880 kg.`,
            r`$\text{FCR} = 3\,744 : 2\,880 = 1{,}3$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Năng suất của vụ nuôi là 14,4 tấn/ha.`,
          answer: true,
          steps: [
            r`Diện tích ao: 2 000 m² = 0,2 ha.`,
            r`Năng suất: $2\,880 : 0{,}2 = 14\,400$ kg/ha = 14,4 tấn/ha. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Mấy ngày liền trời nắng nóng, nước ao nuôi cá rô phi của bác Tư có màu xanh đậm. Lúc 5 giờ sáng, bác thấy cá nổi đầu hàng loạt, đo được hàm lượng oxygen hoà tan là 1,8 mg/L. Buổi chiều cùng ngày, pH của nước ao là 9,3.`,
      statements: [
        {
          text: r`Cá nổi đầu lúc sáng sớm chủ yếu do nước ao thiếu oxygen hoà tan.`,
          answer: true,
          explain: r`Mức 1,8 mg/L thấp hơn nhiều so với mức cá cần (thường từ 5 mg/L trở lên là tốt), nên cá phải nổi lên tầng mặt để lấy oxygen.`,
        },
        {
          text: r`Ban đêm tảo trong ao quang hợp mạnh nên hàm lượng oxygen tăng dần đến sáng.`,
          answer: false,
          explain: r`Ban đêm không có ánh sáng nên tảo không quang hợp mà chỉ hô hấp, tiêu thụ oxygen. Ao nhiều tảo vì thế thiếu oxygen nặng nhất vào rạng sáng.`,
        },
        {
          text: r`Bác Tư nên tăng lượng thức ăn trong ngày hôm đó để cá mau khoẻ lại.`,
          answer: false,
          explain: r`Khi cá thiếu oxygen phải giảm hoặc ngừng cho ăn. Cá ăn kém, thức ăn thừa phân huỷ lại tiêu tốn thêm oxygen và làm tảo phát triển mạnh hơn.`,
        },
        {
          text: r`Chạy quạt nước hoặc sục khí và thay bớt nước ao là những việc làm phù hợp.`,
          answer: true,
          explain: r`Quạt nước, sục khí bổ sung oxygen ngay. Thay bớt nước làm giảm mật độ tảo, nhờ đó oxygen và pH dao động ít hơn giữa ngày và đêm.`,
        },
      ],
    },
    {
      q: r`Vào mùa hè, cá rô phi nuôi trong lồng trên hồ chứa của một hợp tác xã có biểu hiện: mắt lồi và đục, bơi xoay tròn mất phương hướng, xuất huyết ở gốc vây, chết rải rác rồi tăng dần. Cán bộ thú y thuỷ sản kết luận cá mắc bệnh lồi mắt.`,
      statements: [
        {
          text: r`Tác nhân gây bệnh lồi mắt ở cá rô phi là virus.`,
          answer: false,
          explain: r`Bệnh lồi mắt ở cá rô phi do vi khuẩn thuộc chi Streptococcus (liên cầu khuẩn) gây ra, không phải virus.`,
        },
        {
          text: r`Bệnh thường bùng phát khi nhiệt độ nước cao và cá được nuôi với mật độ dày.`,
          answer: true,
          explain: r`Liên cầu khuẩn phát triển mạnh khi nước ấm, vào mùa nắng nóng. Mật độ dày làm cá bị stress, sức đề kháng giảm và mầm bệnh lây nhanh.`,
        },
        {
          text: r`Hợp tác xã nên tự tăng gấp đôi liều kháng sinh và trộn vào thức ăn cho đến sát ngày thu hoạch.`,
          answer: false,
          explain: r`Kháng sinh phải dùng đúng loại, đúng liều, đủ thời gian theo hướng dẫn của cán bộ chuyên môn và ngừng trước khi thu hoạch đủ số ngày quy định. Dùng quá liều gây kháng thuốc và để lại tồn dư trong thịt cá.`,
        },
        {
          text: r`San thưa mật độ, giảm lượng thức ăn và vớt bỏ cá chết ra khỏi lồng là những việc cần làm ngay.`,
          answer: true,
          explain: r`Giảm mật độ và giảm cho ăn giúp cá bớt stress, môi trường sạch hơn. Cá chết là nguồn lây nên phải vớt và xử lí đúng cách, không vứt ra hồ.`,
        },
      ],
    },
  ],
};
