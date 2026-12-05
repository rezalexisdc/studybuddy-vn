// Đề thi thử tốt nghiệp THPT môn Công nghệ – Nông nghiệp, số 2 (50 phút). Câu hỏi do StudyBuddy tự soạn theo
// cấu trúc đề từ năm 2025 (xem ghi chú đầu de-01.js). Cách viết một đề: xem src/data/README.md.
// Mọi con số ở phần II đã được tính lại bằng script riêng.
const r = String.raw;

const HOLES = r`<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" font-size="13">
<defs><marker id="tt2-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4">
<path d="M20 30H270M20 70H270M20 110H270M20 150H270"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="40" cy="30" r="7"/><circle cx="100" cy="30" r="7"/><circle cx="160" cy="30" r="7"/><circle cx="220" cy="30" r="7"/>
<circle cx="70" cy="70" r="7"/><circle cx="130" cy="70" r="7"/><circle cx="190" cy="70" r="7"/><circle cx="250" cy="70" r="7"/>
<circle cx="40" cy="110" r="7"/><circle cx="100" cy="110" r="7"/><circle cx="160" cy="110" r="7"/><circle cx="220" cy="110" r="7"/>
<circle cx="70" cy="150" r="7"/><circle cx="130" cy="150" r="7"/><circle cx="190" cy="150" r="7"/><circle cx="250" cy="150" r="7"/>
<path d="M300 25V150" marker-end="url(#tt2-arrow)"/>
</g>
<g fill="currentColor" text-anchor="middle"><text x="318" y="80">Dốc</text><text x="318" y="96">xuống</text></g>
</svg>`;

export default {
  part1: [
    // Trồng trọt (lớp 10)
    {
      q: r`Trong kĩ thuật trồng cây thuỷ canh, cây được cung cấp chất dinh dưỡng chủ yếu qua`,
      options: [
        r`lớp đất phù sa đặt dưới đáy máng trồng.`,
        r`dung dịch dinh dưỡng chứa các chất khoáng hoà tan theo tỉ lệ phù hợp.`,
        r`phân chuồng ủ hoai rải quanh gốc.`,
        r`nước mưa hứng trực tiếp trên mái nhà lưới.`,
      ],
      answer: 1,
      explain: r`Thuỷ canh là trồng cây không dùng đất: rễ cây nhúng trong (hoặc được tưới) dung dịch dinh dưỡng có đủ các nguyên tố khoáng cần thiết đã hoà tan sẵn. Giá thể (nếu có) chỉ giữ cho cây đứng vững.`,
    },
    {
      q: r`Một ruộng lúa được bón quá nhiều phân đạm trong giai đoạn đẻ nhánh và làm đòng. Hậu quả dễ xảy ra nhất là`,
      options: [
        r`lúa trổ sớm, hạt chắc và mẩy hơn.`,
        r`đất ruộng trở nên kiềm mạnh.`,
        r`lúa tốt lá, thân mềm, dễ đổ ngã và dễ nhiễm sâu bệnh.`,
        r`rễ lúa ngừng hút nước.`,
      ],
      answer: 2,
      explain: r`Thừa đạm làm cây phát triển thân lá quá mức (lúa "lốp"), mô mềm, dễ đổ và là môi trường thuận lợi cho rầy, bệnh đạo ôn. Vì vậy phải bón đạm đúng lượng, đúng lúc, chia làm nhiều lần.`,
    },
    {
      q: r`Chế phẩm vi sinh chứa nấm Trichoderma thường được trộn vào phân hữu cơ hoặc rải vào đất trồng chủ yếu để`,
      options: [
        r`diệt sâu ăn lá bằng cách tiết chất độc lên lá.`,
        r`làm đất chua hơn cho cây chè.`,
        r`thay thế hoàn toàn phân đạm hoá học.`,
        r`ức chế các loại nấm gây bệnh vùng rễ và giúp phân giải chất hữu cơ trong đất.`,
      ],
      answer: 3,
      explain: r`Trichoderma là nấm đối kháng: chúng cạnh tranh và kí sinh trên các nấm gây thối rễ, héo cây sống trong đất; đồng thời phân giải xác thực vật giúp phân hữu cơ hoai nhanh. Chúng không diệt sâu ăn lá và không thay được phân đạm.`,
    },
    {
      q: r`Trước khi đưa thóc vào kho bảo quản lâu dài, việc làm quan trọng nhất là`,
      options: [
        r`phơi hoặc sấy cho hạt thật khô, làm sạch tạp chất rồi cất ở kho khô ráo, thoáng mát.`,
        r`tưới ẩm cho hạt để hạt không bị nứt.`,
        r`trộn thóc với phân bón để hạt nảy mầm tốt hơn.`,
        r`đổ thóc trực tiếp xuống nền đất cho mát.`,
      ],
      answer: 0,
      explain: r`Hạt ẩm thì hô hấp mạnh, sinh nhiệt, dễ mốc, nảy mầm và bị sâu mọt phá. Làm khô hạt, làm sạch và giữ kho khô, thoáng, kê cao khỏi nền đất là những điều kiện chính để bảo quản thóc lâu.`,
    },
    // Chăn nuôi (lớp 11)
    {
      q: r`Một trại giống cho gà Ri trống giao phối với gà Ri mái để giữ và nhân đàn gà Ri. Đây là phương pháp`,
      options: [r`lai kinh tế.`, r`lai cải tạo.`, r`cấy truyền phôi.`, r`nhân giống thuần chủng.`],
      answer: 3,
      explain: r`Nhân giống thuần chủng là cho con đực và con cái cùng một giống giao phối với nhau, nhằm tăng số lượng và giữ được đặc điểm tốt của giống. Lai là cho hai con khác giống giao phối.`,
    },
    {
      q: r`Ngô, thóc, cám gạo, sắn khô thuộc nhóm thức ăn nào của vật nuôi?`,
      options: [r`Thức ăn giàu năng lượng (giàu tinh bột)`, r`Thức ăn giàu protein`, r`Thức ăn bổ sung khoáng`, r`Thức ăn thô xanh`],
      answer: 0,
      explain: r`Hạt ngũ cốc, cám và củ sắn chứa nhiều tinh bột, là nguồn cung cấp năng lượng chính trong khẩu phần. Thức ăn giàu protein là bột cá, khô dầu đậu tương, đậu đỗ...; thức ăn thô xanh là cỏ, rơm, thân cây.`,
    },
    {
      q: r`Bệnh Newcastle ở gà do virus gây ra, lây lan nhanh và gây chết nhiều. Biện pháp phòng bệnh hiệu quả nhất là`,
      options: [
        r`trộn kháng sinh vào thức ăn hằng ngày.`,
        r`dùng vaccine đúng lịch, kết hợp vệ sinh chuồng trại và cách li gà mới mua về.`,
        r`nuôi chung nhiều lứa gà khác tuổi để gà quen mầm bệnh.`,
        r`cho gà nhịn ăn khi có dịch ở vùng lân cận.`,
      ],
      answer: 1,
      explain: r`Kháng sinh không diệt được virus nên không dùng để phòng bệnh do virus. Cách phòng chủ yếu là cho gà dùng vaccine đúng lịch, giữ chuồng sạch, sát trùng định kì, nuôi cách li gà mới và không nuôi lẫn nhiều lứa tuổi.`,
    },
    {
      q: r`Nuôi lợn trên đệm lót sinh học (lớp trấu, mùn cưa trộn chế phẩm vi sinh vật) có ưu điểm nổi bật nào?`,
      options: [
        r`Lợn không cần ăn thức ăn tinh.`,
        r`Không bao giờ phải thay hoặc bổ sung đệm lót.`,
        r`Vi sinh vật trong đệm lót phân giải phân và nước tiểu, giảm mùi hôi và hầu như không xả nước thải ra ngoài.`,
        r`Lợn không thể mắc bất kì bệnh nào.`,
      ],
      answer: 2,
      explain: r`Vi sinh vật có lợi trong đệm lót phân huỷ chất thải ngay tại chuồng, nên chuồng ít mùi, không phải tắm lợn, rửa chuồng, tiết kiệm nước. Đệm lót vẫn phải được đảo, bổ sung chế phẩm và thay khi hết tác dụng.`,
    },
    // Lâm nghiệp (lớp 12)
    {
      q: r`Ý nào sau đây thể hiện vai trò của rừng đối với đời sống đồng bào dân tộc thiểu số ở miền núi?`,
      options: [
        r`Rừng làm tăng nhiệt độ trung bình của vùng núi.`,
        r`Rừng là nơi xây dựng các khu công nghiệp lớn.`,
        r`Rừng cung cấp lâm sản, dược liệu, thực phẩm và tạo sinh kế, gắn với văn hoá của cộng đồng.`,
        r`Rừng làm giảm lượng nước của các con suối.`,
      ],
      answer: 2,
      explain: r`Với người dân miền núi, rừng là nguồn gỗ, củi, măng, nấm, cây thuốc, là nơi làm việc (trồng, chăm sóc, bảo vệ rừng) và gắn với phong tục, tín ngưỡng. Rừng còn điều hoà khí hậu và giữ nước cho sông suối, chứ không làm nóng lên hay cạn nước.`,
    },
    {
      q: r`Rừng trồng trong 2 đến 3 năm đầu cần được làm cỏ, xới đất, bón phân và bảo vệ kĩ. Lí do chính là ở giai đoạn non, cây rừng`,
      options: [
        r`đã ra hoa, kết quả nhiều nhất.`,
        r`ngừng sinh trưởng chiều cao.`,
        r`có tán đã khép kín, cỏ dại không mọc được.`,
        r`có khả năng chống chịu với cỏ dại, khô hạn và điều kiện bất lợi còn kém.`,
      ],
      answer: 3,
      explain: r`Ở giai đoạn non, bộ rễ và tán cây còn nhỏ, cây dễ bị cỏ dại cạnh tranh nước, dinh dưỡng, ánh sáng và dễ chết khi khô hạn. Rừng chưa khép tán nên cỏ dại mọc mạnh. Cây chỉ ra hoa, quả nhiều ở giai đoạn thành thục.`,
    },
    {
      q: r`Hình bên là sơ đồ bố trí hố trồng rừng trên một sườn đồi: các hàng chạy theo đường đồng mức, hố hàng dưới nằm so le với hố hàng trên (kiểu nanh sấu). Cách bố trí này nhằm mục đích chính là`,
      figure: HOLES,
      options: [
        r`hạn chế dòng nước chảy tràn trên mặt đất, giảm xói mòn và giữ ẩm cho cây.`,
        r`để cây ở hàng dưới che hết ánh sáng của cây hàng trên.`,
        r`tăng gấp đôi số cây trồng trên một hecta.`,
        r`thuận tiện cho máy cày đi theo hướng dốc.`,
      ],
      answer: 0,
      explain: r`Nước chảy từ trên dốc xuống sẽ gặp hố hoặc gốc cây ở hàng dưới vì các hố so le nhau, nên dòng chảy bị chặn lại, đất ít bị cuốn trôi và nước thấm vào đất nhiều hơn. Số cây trên một hecta do khoảng cách hàng và cây quyết định, không do cách xếp so le.`,
    },
    {
      q: r`Để phòng trừ sâu hại cho các khu rừng trồng thuần loài trên diện rộng, cách làm nào sau đây phù hợp nhất?`,
      options: [
        r`Phun thuốc hoá học định kì cho toàn bộ diện tích dù chưa có sâu.`,
        r`Trồng rừng hỗn giao, chọn giống chống chịu, thường xuyên theo dõi và ưu tiên biện pháp sinh học khi sâu xuất hiện.`,
        r`Đốt toàn bộ thảm thực bì dưới tán rừng mỗi năm.`,
        r`Chặt trắng ngay khi thấy vài cây có sâu.`,
      ],
      answer: 1,
      explain: r`Phòng trừ sâu bệnh hại rừng theo hướng tổng hợp: trồng xen nhiều loài, dùng giống tốt, chăm sóc để cây khoẻ, điều tra phát hiện sớm và ưu tiên thiên địch, chế phẩm sinh học. Phun thuốc tràn lan gây ô nhiễm và diệt cả thiên địch; đốt thực bì dễ gây cháy rừng.`,
    },
    {
      q: r`Một công ty vừa khai thác trắng 10 ha rừng keo sản xuất đến tuổi. Để phục hồi rừng trên diện tích này, công ty cần`,
      options: [
        r`để đất trống cho cỏ mọc tự nhiên trong nhiều năm.`,
        r`dọn thực bì và trồng lại rừng ngay trong mùa trồng rừng kế tiếp.`,
        r`chuyển sang chăn thả trâu bò.`,
        r`chờ cây rừng tự mọc lại từ hạt rơi vãi.`,
      ],
      answer: 1,
      explain: r`Khai thác trắng chặt hết cây trong một lần nên đất trống hoàn toàn, rừng không thể tự tái sinh kịp. Vì vậy phải phục hồi bằng trồng lại rừng (phục hồi nhân tạo) càng sớm càng tốt để đất không bị xói mòn, thoái hoá.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng về thực trạng rừng ở nước ta những năm gần đây?`,
      options: [
        r`Diện tích rừng giảm liên tục và không còn rừng tự nhiên.`,
        r`Rừng trồng đã thay thế hoàn toàn rừng tự nhiên.`,
        r`Tổng diện tích rừng tăng lên nhờ trồng rừng và khoanh nuôi phục hồi, nhưng chất lượng nhiều khu rừng tự nhiên còn thấp.`,
        r`Việc khai thác rừng không cần cấp phép.`,
      ],
      answer: 2,
      explain: r`Nhờ các chương trình trồng rừng, khoanh nuôi tái sinh và giao đất giao rừng, độ che phủ rừng đã tăng trở lại. Tuy vậy, phần lớn rừng tự nhiên là rừng nghèo, rừng phục hồi; tình trạng phá rừng, cháy rừng vẫn còn xảy ra. Khai thác rừng phải tuân theo quy định của pháp luật.`,
    },
    // Thuỷ sản (lớp 12)
    {
      q: r`Đầu, vỏ tôm và da, xương cá thải ra từ các nhà máy chế biến thuỷ sản có thể được dùng làm`,
      options: [
        r`phân bón đổ thẳng xuống sông.`,
        r`nhiên liệu đốt lò thay cho than đá.`,
        r`vật liệu xây nhà.`,
        r`nguyên liệu sản xuất chitin, collagen, bột cá và thức ăn chăn nuôi.`,
      ],
      answer: 3,
      explain: r`Phụ phẩm thuỷ sản là nguồn nguyên liệu có giá trị: vỏ tôm cho chitin, chitosan; da, vảy cá cho collagen, gelatin; đầu, xương cá làm bột cá, dầu cá, thức ăn chăn nuôi. Tận dụng phụ phẩm vừa tăng giá trị vừa giảm ô nhiễm.`,
    },
    {
      q: r`Ao nuôi tôm thả với mật độ cao, cho ăn hoàn toàn bằng thức ăn công nghiệp, chạy quạt nước gần như liên tục và theo dõi chặt các chỉ tiêu môi trường. Đây là phương thức nuôi`,
      options: [r`thâm canh.`, r`quảng canh.`, r`quảng canh cải tiến.`, r`nuôi ghép tự nhiên.`],
      answer: 0,
      explain: r`Nuôi thâm canh có mật độ cao, con nuôi sống nhờ thức ăn công nghiệp, cần sục khí, quạt nước và quản lí môi trường chặt chẽ, cho năng suất cao nhất. Quảng canh dựa vào thức ăn tự nhiên, mật độ thấp; quảng canh cải tiến bổ sung thêm giống và một ít thức ăn.`,
    },
    {
      q: r`Ao nuôi đang có nước xanh đậm thì sau vài ngày trời âm u, nước chuyển màu nâu đục, có váng và bọt trên mặt. Hiện tượng tảo tàn này nguy hiểm cho tôm, cá chủ yếu vì`,
      options: [
        r`xác tảo phân huỷ tiêu tốn nhiều oxygen và sinh ra khí độc.`,
        r`làm nhiệt độ nước tăng cao đột ngột.`,
        r`làm độ mặn của nước tăng gấp đôi.`,
        r`làm nước quá trong, tôm cá bị cảm nắng.`,
      ],
      answer: 0,
      explain: r`Khi tảo chết hàng loạt, oxygen do tảo quang hợp tạo ra mất đi, trong khi vi khuẩn phân huỷ xác tảo lại dùng nhiều oxygen và sinh ra ammonia, $\mathrm{H_2S}$. Tôm, cá dễ bị thiếu oxygen và nhiễm độc. Cần thay bớt nước, tăng quạt khí và dùng chế phẩm vi sinh.`,
    },
    {
      q: r`Người nuôi tôm định kì đánh chế phẩm vi sinh chứa vi khuẩn Bacillus xuống ao. Tác dụng chính của việc này là`,
      options: [
        r`diệt hoàn toàn tảo trong ao.`,
        r`làm tăng độ mặn của nước.`,
        r`thay thế cho việc cho tôm ăn.`,
        r`phân huỷ chất hữu cơ ở đáy ao, giảm khí độc và cạnh tranh với vi khuẩn có hại.`,
      ],
      answer: 3,
      explain: r`Bacillus là vi khuẩn có lợi, phân giải thức ăn thừa, phân tôm, xác tảo nên đáy ao sạch hơn và ít sinh ammonia, $\mathrm{H_2S}$. Chúng còn chiếm chỗ, tranh thức ăn với vi khuẩn gây bệnh như Vibrio. Đây là biện pháp sinh học, an toàn và không để lại tồn dư.`,
    },
    {
      q: r`Trong sản xuất giống cá nhân tạo, người ta tiêm chất kích thích sinh sản (như HCG, LRH-A) cho cá bố mẹ đã thành thục nhằm`,
      options: [
        r`làm cá bố mẹ lớn nhanh hơn.`,
        r`kích thích cá rụng trứng, thải tinh và đẻ tập trung theo kế hoạch của trại.`,
        r`phòng bệnh cho cá bột sau này.`,
        r`biến cá cái thành cá đực.`,
      ],
      answer: 1,
      explain: r`Nhiều loài cá nuôi (mè, trắm, trôi, cá tra...) khó tự đẻ trong ao. Chất kích thích sinh sản giúp trứng chín và rụng đồng loạt, cá đẻ đúng thời điểm, nhờ đó trại chủ động lượng cá bột. Chất này không có tác dụng làm lớn, đổi giới tính hay phòng bệnh.`,
    },
    {
      q: r`Ở các trại sản xuất tôm giống, tôm mẹ thường được cắt một bên cuống mắt. Mục đích của việc làm này là`,
      options: [
        r`đánh dấu để phân biệt tôm đực và tôm cái.`,
        r`giúp tôm mẹ nhìn rõ hơn trong bể tối.`,
        r`kích thích buồng trứng phát triển nhanh để tôm mẹ thành thục và đẻ sớm hơn.`,
        r`làm tôm mẹ ngừng lột xác vĩnh viễn để không bị hao hụt.`,
      ],
      answer: 2,
      explain: r`Cuống mắt tôm chứa tuyến tiết hormone ức chế sự phát triển của buồng trứng. Cắt bỏ một bên cuống mắt làm giảm lượng hormone này, buồng trứng phát triển nhanh và tôm mẹ đẻ sớm, đẻ nhiều lần. Đánh dấu tôm thường dùng vòng hoặc màu riêng.`,
    },
    {
      q: r`Khi tự chế biến thức ăn viên cho cá, các nguyên liệu (bột cá, cám gạo, bột ngô...) phải được nghiền mịn trước khi phối trộn nhằm`,
      options: [
        r`làm tăng hàm lượng protein của nguyên liệu.`,
        r`trộn được đều, viên thức ăn kết dính tốt, ít tan rã trong nước và cá dễ tiêu hoá.`,
        r`làm thức ăn có thể để ngoài trời mưa nắng.`,
        r`loại bỏ hoàn toàn vi sinh vật có hại.`,
      ],
      answer: 1,
      explain: r`Nguyên liệu mịn thì phối trộn đồng đều, mỗi viên có đủ thành phần dinh dưỡng, viên ép chặt, bền trong nước và dễ tiêu hoá. Nghiền không làm tăng protein và không thay được khâu sấy khô, bảo quản.`,
    },
    {
      q: r`Ao nuôi tôm thâm canh lót bạt thường có đáy dốc dần về một hố xi phông ở giữa ao, kết hợp với quạt nước tạo dòng chảy vòng. Hố xi phông có tác dụng`,
      options: [
        r`làm nơi cho tôm trú ẩn khi lột xác.`,
        r`chứa thức ăn dự trữ cho tôm ăn dần.`,
        r`gom phân tôm, thức ăn thừa, xác tảo vào giữa ao để hút ra ngoài, giữ đáy ao sạch.`,
        r`giúp nước ao ấm hơn vào ban đêm.`,
      ],
      answer: 2,
      explain: r`Dòng nước do quạt tạo ra cuốn chất thải về giữa ao. Người nuôi xả hoặc hút chất thải ở hố xi phông ra ao lắng, nhờ đó đáy ao ít tích tụ chất hữu cơ, giảm khí độc và mầm bệnh.`,
    },
    {
      q: r`Tôm thẻ chân trắng mới thả được khoảng 3 tuần thì chết rải rác rồi chết nhiều; mổ ra thấy gan tuỵ teo nhỏ, nhợt màu. Kết quả xét nghiệm là bệnh hoại tử gan tuỵ cấp. Tác nhân gây bệnh này là`,
      options: [r`virus gây bệnh đốm trắng.`, r`nấm.`, r`trùng bánh xe.`, r`vi khuẩn Vibrio parahaemolyticus mang gene sinh độc tố.`],
      answer: 3,
      explain: r`Bệnh hoại tử gan tuỵ cấp (AHPND, còn gọi là hội chứng tôm chết sớm) do một số chủng vi khuẩn Vibrio parahaemolyticus mang gene sinh độc tố gây ra; độc tố phá huỷ gan tuỵ. Bệnh thường xảy ra trong khoảng 35 ngày đầu sau khi thả giống.`,
    },
    {
      q: r`Ngay sau khi đánh bắt, ngư dân ướp cá trong khoang chứa nước đá. Mục đích chính của việc này là`,
      options: [
        r`hạ nhanh nhiệt độ của cá để kìm hãm hoạt động của vi khuẩn và enzyme, giữ cá tươi lâu hơn.`,
        r`làm cá tăng khối lượng khi bán.`,
        r`diệt hết mọi vi khuẩn trên cá.`,
        r`làm thịt cá chín một phần, dễ chế biến.`,
      ],
      answer: 0,
      explain: r`Ở nhiệt độ gần $0\,^\circ\mathrm{C}$, vi khuẩn sinh sản chậm và enzyme trong thịt cá hoạt động yếu nên cá chậm ươn hỏng. Nhiệt độ thấp chỉ kìm hãm, không diệt hết vi khuẩn, nên ướp đá chỉ giữ cá tươi được vài ngày.`,
    },
  ],

  part2: [
    {
      q: r`Một hợp tác xã trồng 6 ha rừng thông bằng cây con có bầu, khoảng cách trồng 2 m × 2 m (cây cách cây 2 m, hàng cách hàng 2 m). Một tháng sau khi trồng, kiểm tra thấy tỉ lệ cây sống đạt 92%. Hợp tác xã trồng dặm vào mọi chỗ có cây chết. Giá mỗi cây con có bầu là 3 000 đồng.`,
      statements: [
        {
          text: r`Mật độ trồng là 2 500 cây/ha.`,
          answer: true,
          steps: [r`Mỗi cây chiếm diện tích $2 \times 2 = 4$ m².`, r`Một hecta là 10 000 m² nên trồng được $10\,000 : 4 = 2\,500$ cây. Phát biểu đúng.`],
        },
        {
          text: r`Số cây cần trồng dặm là 1 380 cây.`,
          answer: false,
          steps: [
            r`Tổng số cây đã trồng: $2\,500 \times 6 = 15\,000$ cây.`,
            r`Tỉ lệ cây chết: $100\% - 92\% = 8\%$.`,
            r`Số cây chết cần trồng dặm: $15\,000 \times 8\% = 1\,200$ cây, không phải 1 380 cây. Phát biểu sai.`,
          ],
        },
        {
          text: r`Tiền mua cây con cho cả trồng mới và trồng dặm là 45 triệu đồng.`,
          answer: false,
          steps: [
            r`Tổng số cây con phải mua: $15\,000 + 1\,200 = 16\,200$ cây.`,
            r`Tiền mua cây: $16\,200 \times 3\,000 = 48\,600\,000$ đồng = 48,6 triệu đồng.`,
            r`45 triệu đồng chỉ là tiền cây trồng mới ($15\,000 \times 3\,000$), chưa tính cây trồng dặm. Phát biểu sai.`,
          ],
        },
        {
          text: r`Trong vài năm đầu, khi rừng chưa khép tán, hợp tác xã cần làm cỏ, xới đất quanh gốc và bảo vệ không cho gia súc phá hại.`,
          answer: true,
          explain: r`Rừng non chưa khép tán nên cỏ dại mọc mạnh, tranh nước và dinh dưỡng với cây trồng; cây non còn dễ bị trâu bò giẫm, ăn. Làm cỏ, xới đất, vun gốc và bảo vệ là các việc chăm sóc chính trong những năm đầu.`,
        },
      ],
    },
    {
      q: r`Anh Minh nuôi cá rô phi trong ao rộng 4 000 m². Anh thả cá giống cỡ 20 g/con với mật độ 3 con/m². Cuối vụ, tỉ lệ sống đạt 85%, cá đạt trung bình 0,6 kg/con. Hệ số chuyển hoá thức ăn (FCR) của vụ nuôi là 1,4. Giá thức ăn là 12 000 đồng/kg, giá bán cá là 35 000 đồng/kg. Biết FCR bằng khối lượng thức ăn đã dùng chia cho khối lượng cá tăng thêm.`,
      statements: [
        {
          text: r`Sản lượng cá thu hoạch là 6,12 tấn.`,
          answer: true,
          steps: [
            r`Số cá thả: $3 \times 4\,000 = 12\,000$ con.`,
            r`Số cá thu: $12\,000 \times 85\% = 10\,200$ con.`,
            r`Sản lượng: $10\,200 \times 0{,}6 = 6\,120$ kg = 6,12 tấn. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Lượng thức ăn đã dùng cho cả vụ là 8 568 kg.`,
          answer: false,
          steps: [
            r`Khối lượng cá lúc thả: $12\,000 \times 0{,}02 = 240$ kg.`,
            r`Khối lượng cá tăng thêm: $6\,120 - 240 = 5\,880$ kg.`,
            r`Thức ăn đã dùng: $1{,}4 \times 5\,880 = 8\,232$ kg.`,
            r`8 568 kg là kết quả khi quên trừ khối lượng cá lúc thả ($1{,}4 \times 6\,120$). Phát biểu sai.`,
          ],
        },
        {
          text: r`Tiền bán cá trừ đi tiền thức ăn còn lại hơn 115 triệu đồng.`,
          answer: true,
          steps: [
            r`Tiền bán cá: $6\,120 \times 35\,000 = 214\,200\,000$ đồng.`,
            r`Tiền thức ăn: $8\,232 \times 12\,000 = 98\,784\,000$ đồng.`,
            r`Hiệu số: $214\,200\,000 - 98\,784\,000 = 115\,416\,000$ đồng, lớn hơn 115 triệu đồng. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu nhờ cho ăn hợp lí mà FCR giảm xuống 1,2 (khối lượng cá thu không đổi) thì tiền thức ăn giảm được hơn 15 triệu đồng.`,
          answer: false,
          steps: [
            r`Thức ăn khi FCR = 1,2: $1{,}2 \times 5\,880 = 7\,056$ kg.`,
            r`Thức ăn tiết kiệm được: $8\,232 - 7\,056 = 1\,176$ kg.`,
            r`Tiền tiết kiệm: $1\,176 \times 12\,000 = 14\,112\,000$ đồng, chưa tới 15 triệu đồng. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Ao nuôi tôm thẻ chân trắng của chị Hoa có nước màu xanh đậm. Sau nhiều ngày nắng nóng, chị đo một số chỉ tiêu của nước ao vào lúc 5 giờ sáng và 14 giờ chiều, kết quả ghi trong bảng.`,
      table: {
        head: ["Chỉ tiêu", "5 giờ", "14 giờ"],
        rows: [
          ["Oxygen hoà tan (mg/L)", "2,5", "9,0"],
          ["pH", "7,4", "8,9"],
          ["Nhiệt độ nước (°C)", "27", "32"],
        ],
      },
      statements: [
        {
          text: r`Oxygen hoà tan thấp nhất vào sáng sớm vì suốt đêm tảo không quang hợp mà cùng tôm và vi sinh vật hô hấp, tiêu thụ oxygen.`,
          answer: true,
          explain: r`Ban ngày tảo quang hợp tạo oxygen, ban đêm thì chỉ có hô hấp tiêu thụ oxygen. Lượng oxygen giảm dần qua đêm và xuống thấp nhất vào lúc gần sáng.`,
        },
        {
          text: r`pH tăng cao vào buổi chiều là do tảo quang hợp mạnh, lấy bớt carbon dioxide trong nước.`,
          answer: true,
          explain: r`Carbon dioxide tan trong nước tạo môi trường acid yếu. Ban ngày tảo dùng nhiều carbon dioxide để quang hợp nên pH tăng; ban đêm carbon dioxide do hô hấp tích tụ lại nên pH giảm. Tảo càng dày thì pH dao động càng mạnh.`,
        },
        {
          text: r`Vào lúc 14 giờ, với pH và nhiệt độ cao hơn, ammonia trong ao ít độc với tôm hơn so với lúc 5 giờ.`,
          answer: false,
          explain: r`Khi pH và nhiệt độ tăng, phần ammonia ở dạng khí $\mathrm{NH_3}$ (dạng rất độc) tăng lên. Vì vậy buổi chiều nắng nóng, pH cao là lúc ammonia độc nhất với tôm.`,
        },
        {
          text: r`Để giảm dao động oxygen và pH như trong bảng, chị Hoa nên bón thêm phân cho tảo phát triển mạnh hơn.`,
          answer: false,
          explain: r`Dao động lớn là do tảo quá dày. Bón thêm phân làm tảo càng dày, dao động càng mạnh và dễ tảo tàn. Chị cần thay bớt nước, giảm lượng thức ăn thừa, chạy quạt nước nhiều hơn vào ban đêm, có thể dùng chế phẩm vi sinh để giảm mật độ tảo.`,
        },
      ],
    },
    {
      q: r`Trước khi thả cá giống xuống ao, một trại cá pha 500 lít nước muối ăn nồng độ 2,5% trong bể để tắm cho cá giống trong khoảng 5 đến 10 phút. Coi 1 lít nước nặng 1 kg và nồng độ tính theo khối lượng muối trên khối lượng nước.`,
      statements: [
        {
          text: r`Trại cần khoảng 12,5 kg muối để pha bể nước tắm.`,
          answer: true,
          steps: [r`500 lít nước nặng 500 kg.`, r`Khối lượng muối: $500 \times 2{,}5\% = 12{,}5$ kg. Phát biểu đúng.`],
        },
        {
          text: r`Tắm nước muối giúp diệt được virus gây bệnh đang nằm trong nội tạng cá.`,
          answer: false,
          explain: r`Nước muối chỉ tác động lên bề mặt cơ thể: diệt hoặc làm bong một phần kí sinh trùng, nấm bám ở da và mang. Muối không diệt được virus đã xâm nhập vào bên trong cơ thể cá.`,
        },
        {
          text: r`Mục đích chính của việc tắm muối là giảm kí sinh trùng và nấm bám ngoài da, mang cá để không mang mầm bệnh vào ao nuôi.`,
          answer: true,
          explain: r`Đây là một biện pháp phòng bệnh trước khi thả giống, cùng với chọn giống khoẻ và cải tạo ao kĩ. Cá sạch kí sinh trùng thì ít bị bệnh trong những ngày đầu ở ao mới.`,
        },
        {
          text: r`Thời gian tắm càng lâu thì càng tốt, nên ngâm cá trong bể nước muối này qua đêm.`,
          answer: false,
          explain: r`Nước muối 2,5% đậm hơn nhiều so với nước ngọt nơi cá sống. Ngâm quá lâu cá sẽ bị sốc, mất nước qua mang và có thể chết. Chỉ tắm trong thời gian ngắn và theo dõi cá, thấy cá yếu thì vớt ra ngay.`,
        },
      ],
    },
  ],
};
