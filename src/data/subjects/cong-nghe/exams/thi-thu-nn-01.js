// Đề thi thử tốt nghiệp THPT môn Công nghệ – Nông nghiệp, số 1 (50 phút). Câu hỏi do StudyBuddy tự soạn theo
// cấu trúc đề từ năm 2025 (xem ghi chú đầu de-01.js). Cách viết một đề: xem src/data/README.md.
const r = String.raw;

const POND = r`<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-size="13">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M10 18L40 138H300L330 18"/><path d="M12 26H328"/>
<path d="M22 64H318M31 102H309" stroke-dasharray="5 4" stroke-width="1"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="170" y="50">Tầng mặt: cá mè trắng</text><text x="170" y="88">Tầng giữa: cá trắm cỏ</text><text x="170" y="126">Tầng đáy: cá chép</text>
</g>
</svg>`;

export default {
  part1: [
    // Trồng trọt (lớp 10)
    {
      q: r`Một cánh đồng lúa ven biển bị nhiễm mặn. Nhóm biện pháp nào sau đây phù hợp nhất để cải tạo?`,
      options: [
        r`Dẫn nước ngọt vào rửa mặn, bón vôi, bón phân hữu cơ và trồng giống chịu mặn`,
        r`Bón thật nhiều phân kali chloride để tăng sức chống chịu của lúa`,
        r`Tháo cạn nước và để ruộng khô nẻ suốt mùa khô`,
        r`Phun thuốc bảo vệ thực vật định kì hằng tuần`,
      ],
      answer: 0,
      explain: r`Đất mặn chứa nhiều muối tan, nhất là muối natri. Thuỷ lợi (đắp đê ngăn mặn, dẫn nước ngọt rửa mặn) là biện pháp hàng đầu; bón vôi giúp đẩy natri ra khỏi keo đất để rửa trôi, bón phân hữu cơ và trồng cây chịu mặn. Để ruộng khô nẻ làm muối bốc lên mặt đất nhiều hơn.`,
    },
    {
      q: r`Trên bao phân bón NPK có ghi 16-16-8. Số 8 cho biết điều gì?`,
      options: [
        r`Bao phân nặng 8 kg`,
        r`Phân chứa 8% đạm (N)`,
        r`Phân chứa 8% kali, tính theo $\mathrm{K_2O}$`,
        r`Phân dùng được trong 8 tháng`,
      ],
      answer: 2,
      explain: r`Ba số trên bao phân NPK lần lượt là phần trăm khối lượng của đạm (N), lân (tính theo $\mathrm{P_2O_5}$) và kali (tính theo $\mathrm{K_2O}$). Phân 16-16-8 chứa 16% N, 16% $\mathrm{P_2O_5}$ và 8% $\mathrm{K_2O}$.`,
    },
    {
      q: r`Khi ghép cành, vì sao phải buộc chặt và quấn kín vết ghép?`,
      options: [
        r`Để cành ghép không quang hợp được`,
        r`Để phần tượng tầng của cành ghép và gốc ghép áp sát nhau, nước và vi sinh vật không lọt vào`,
        r`Để gốc ghép ngừng hút nước`,
        r`Để cành ghép ra rễ ngay tại vết ghép`,
      ],
      answer: 1,
      explain: r`Vết ghép chỉ liền khi lớp tượng tầng (mô phân sinh bên) của hai phần tiếp xúc khít và phân chia tạo mô nối. Quấn kín còn giữ ẩm, ngăn nước mưa và mầm bệnh làm thối vết ghép. Ra rễ ở vết cắt là đặc điểm của chiết và giâm cành.`,
    },
    {
      q: r`Một tổ nông dân thăm đồng hằng tuần, bảo vệ thiên địch, dùng giống kháng và chỉ phun thuốc hoá học khi mật độ sâu vượt ngưỡng gây hại. Họ đang áp dụng`,
      options: [r`biện pháp hoá học là chủ yếu.`, r`phương thức độc canh.`, r`công nghệ thuỷ canh.`, r`quản lí dịch hại tổng hợp (IPM).`],
      answer: 3,
      explain: r`IPM phối hợp hợp lí nhiều biện pháp (canh tác, giống kháng, sinh học, cơ giới, hoá học) để giữ sâu, bệnh dưới ngưỡng gây hại, thuốc hoá học chỉ dùng khi thật cần. Cách làm này giảm chi phí, giảm ô nhiễm và giữ cân bằng sinh thái đồng ruộng.`,
    },
    // Chăn nuôi (lớp 11)
    {
      q: r`Một trang trại bò sữa có vài con bò mẹ năng suất sữa rất cao và muốn nhanh chóng có nhiều bê con từ những bò mẹ này. Công nghệ nào phù hợp nhất?`,
      options: [r`Chọn lọc hàng loạt`, r`Lai kinh tế với bò địa phương`, r`Nuôi vỗ béo`, r`Cấy truyền phôi`],
      answer: 3,
      explain: r`Trong cấy truyền phôi, bò mẹ cao sản (bò cho phôi) được gây rụng nhiều trứng, phôi được lấy ra và cấy vào nhiều bò cái khác (bò nhận phôi) mang thai hộ. Nhờ vậy một bò mẹ tốt cho nhiều bê trong một năm thay vì một bê.`,
    },
    {
      q: r`Phát biểu nào sau đây phân biệt đúng tiêu chuẩn ăn và khẩu phần ăn của vật nuôi?`,
      options: [
        r`Tiêu chuẩn ăn là lượng thức ăn vật nuôi ăn thừa, khẩu phần ăn là lượng đã ăn hết`,
        r`Tiêu chuẩn ăn là mức dinh dưỡng cần cung cấp trong một ngày đêm; khẩu phần ăn là các loại thức ăn với khối lượng cụ thể để đáp ứng tiêu chuẩn đó`,
        r`Tiêu chuẩn ăn dùng cho gia cầm, khẩu phần ăn dùng cho gia súc`,
        r`Hai khái niệm này giống nhau hoàn toàn`,
      ],
      answer: 1,
      explain: r`Tiêu chuẩn ăn quy định nhu cầu năng lượng, protein, khoáng, vitamin... của một con vật trong một ngày đêm. Khẩu phần ăn là tiêu chuẩn ăn được cụ thể hoá bằng từng loại thức ăn với khối lượng hoặc tỉ lệ nhất định.`,
    },
    {
      q: r`Trước cổng một trại lợn có hố sát trùng; người và xe vào trại đều phải khử trùng, thay quần áo bảo hộ. Mục đích chính của những việc này là`,
      options: [
        r`ngăn mầm bệnh từ bên ngoài xâm nhập vào trại.`,
        r`làm tăng khẩu vị cho đàn lợn.`,
        r`giảm tiếng ồn trong khu chăn nuôi.`,
        r`thay cho việc tiêm vaccine.`,
      ],
      answer: 0,
      explain: r`Đây là các biện pháp an toàn sinh học: kiểm soát người, phương tiện, vật dụng ra vào để mầm bệnh không theo vào trại. An toàn sinh học phải đi cùng tiêm vaccine đầy đủ chứ không thay thế được vaccine.`,
    },
    {
      q: r`Trong chuồng nuôi gà kiểu kín, hệ thống quạt hút đặt ở một đầu chuồng kết hợp với tấm làm mát ở đầu kia có vai trò gì?`,
      options: [
        r`Cung cấp thức ăn tự động cho gà`,
        r`Thu gom trứng về khu đóng gói`,
        r`Hạ nhiệt độ và lưu thông không khí trong chuồng`,
        r`Chiếu sáng cho gà vào ban đêm`,
      ],
      answer: 2,
      explain: r`Quạt hút kéo không khí bên ngoài đi qua tấm làm mát đang ướt nước; nước bay hơi làm không khí mát đi trước khi vào chuồng, đồng thời đẩy khí nóng, khí độc và bụi ra ngoài. Nhờ đó tiểu khí hậu trong chuồng được chủ động điều chỉnh.`,
    },
    // Lâm nghiệp (lớp 12)
    {
      q: r`Người dân một xã ven biển trồng đước, mắm, sú, vẹt trên bãi bồi. Mục đích chủ yếu của việc trồng loại rừng này là`,
      options: [
        r`lấy gỗ lớn làm đồ mộc xuất khẩu.`,
        r`lấy nhựa làm nguyên liệu công nghiệp.`,
        r`chắn sóng, chống sạt lở bờ biển và bảo vệ đê.`,
        r`làm bãi chăn thả gia súc.`,
      ],
      answer: 2,
      explain: r`Rừng ngập mặn ven biển là rừng phòng hộ chắn sóng, lấn biển: bộ rễ dày giữ phù sa, giảm sức sóng, bảo vệ đê và khu dân cư phía trong; đồng thời là nơi sinh sản của nhiều loài thuỷ sản.`,
    },
    {
      q: r`Khi điều tra sinh trưởng của cây rừng, đường kính thân cây thường được đo ở vị trí cách mặt đất bao nhiêu?`,
      options: [r`0,3 m`, r`0,5 m`, r`2,0 m`, r`1,3 m`],
      answer: 3,
      explain: r`Đường kính thân cây đo ở độ cao 1,3 m so với mặt đất, gọi là đường kính ngang ngực. Cùng với chiều cao cây, đây là đại lượng chính để theo dõi sinh trưởng và tính trữ lượng gỗ.`,
    },
    {
      q: r`Đối với rừng trồng lấy gỗ lớn, tỉa cành nhằm mục đích chính là`,
      options: [
        r`tạo thân cây thẳng, ít mắt, nâng cao chất lượng gỗ.`,
        r`làm giảm số cây trên một hecta.`,
        r`kích thích cây ra hoa sớm để thu hạt.`,
        r`thay thế cho việc bón phân.`,
      ],
      answer: 0,
      explain: r`Cắt bỏ sớm các cành ở phần dưới tán giúp thân cây tròn đều, gỗ ít mắt, giá trị cao hơn; rừng cũng thông thoáng, ít sâu bệnh và khó cháy lan hơn. Giảm số cây trên một hecta là mục đích của tỉa thưa.`,
    },
    {
      q: r`Ở một số địa phương, rừng tự nhiên bị phá để trồng cây công nghiệp và xây dựng công trình ngoài quy hoạch. Nguyên nhân làm suy thoái tài nguyên rừng trong trường hợp này là`,
      options: [
        r`cháy rừng do thời tiết khô hạn.`,
        r`chuyển đổi mục đích sử dụng rừng trái quy định.`,
        r`chăn thả gia súc tự do.`,
        r`sâu, bệnh hại rừng.`,
      ],
      answer: 1,
      explain: r`Chuyển rừng sang đất trồng cây công nghiệp, làm thuỷ điện, đường sá, khu dân cư khi chưa được phép hoặc không theo quy hoạch làm mất rừng vĩnh viễn. Đây là một trong những nguyên nhân chủ yếu gây suy thoái tài nguyên rừng, cùng với khai thác quá mức, đốt nương làm rẫy và cháy rừng.`,
    },
    {
      q: r`Chính sách giao đất, giao rừng cho hộ gia đình và cộng đồng dân cư quản lí lâu dài góp phần bảo vệ rừng chủ yếu vì`,
      options: [
        r`người dân được tự do chuyển rừng thành đất ở.`,
        r`quyền lợi của người dân gắn liền với trách nhiệm chăm sóc, bảo vệ khu rừng được giao.`,
        r`lực lượng kiểm lâm không cần hoạt động nữa.`,
        r`rừng được giao sẽ không bao giờ bị cháy.`,
      ],
      answer: 1,
      explain: r`Khi rừng có chủ cụ thể và người dân được hưởng lợi từ rừng (lâm sản, tiền dịch vụ môi trường rừng) thì họ chủ động trồng, chăm sóc và ngăn chặn chặt phá. Chủ rừng vẫn phải sử dụng rừng đúng mục đích, không được tự ý chuyển sang mục đích khác.`,
    },
    {
      q: r`So với khai thác trắng, khai thác chọn có nhược điểm nào sau đây?`,
      options: [
        r`Sản lượng gỗ mỗi lần khai thác ít, kĩ thuật chặt và vận chuyển gỗ phức tạp hơn`,
        r`Làm mất hoàn toàn lớp che phủ, gây xói mòn mạnh`,
        r`Rừng không thể tự tái sinh sau khai thác`,
        r`Bắt buộc phải trồng lại toàn bộ diện tích ngay sau khi chặt`,
      ],
      answer: 0,
      explain: r`Khai thác chọn chỉ lấy những cây đạt tiêu chuẩn, phải chặt và kéo gỗ ra sao cho không làm gãy đổ cây còn lại, nên khó làm và tốn kém hơn, mỗi lần thu được ít gỗ. Bù lại, đất luôn được che phủ và rừng tự tái sinh. Ba ý còn lại là đặc điểm của khai thác trắng.`,
    },
    // Thuỷ sản (lớp 12)
    {
      q: r`Hình bên mô tả một ao nuôi ghép ba loài cá. Mục đích chính của cách nuôi ghép này là`,
      figure: POND,
      options: [
        r`để ba loài cá lai tạo với nhau.`,
        r`giảm lượng oxygen hoà tan cần cho ao.`,
        r`để các loài cá ăn thịt lẫn nhau, giảm mật độ.`,
        r`tận dụng các tầng nước và các nguồn thức ăn khác nhau trong ao.`,
      ],
      answer: 3,
      explain: r`Mỗi loài sống ở một tầng nước và ăn một loại thức ăn: cá mè trắng ăn thực vật phù du ở tầng mặt, cá trắm cỏ ăn cỏ, rong ở tầng giữa, cá chép ăn động vật đáy. Nuôi ghép các loài không cạnh tranh nhau giúp dùng hết không gian và thức ăn tự nhiên của ao.`,
    },
    {
      q: r`Một vùng cửa sông có độ mặn của nước dao động quanh 15‰. Loại nước này là`,
      options: [r`nước ngọt.`, r`nước mặn.`, r`nước lợ.`, r`nước cứng.`],
      answer: 2,
      explain: r`Nước ngọt có độ mặn dưới 0,5‰, nước lợ từ 0,5 đến 30‰, nước mặn trên 30‰. Vùng cửa sông, đầm phá là vùng nước lợ, hợp với tôm sú, tôm thẻ chân trắng, cua biển, cá chẽm.`,
    },
    {
      q: r`Cuối vụ nuôi, bùn đáy ao có màu đen và bốc mùi trứng thối. Đây là dấu hiệu đáy ao tích tụ nhiều khí độc nào?`,
      options: [r`Oxygen ($\mathrm{O_2}$)`, r`Nitrogen ($\mathrm{N_2}$)`, r`Carbon dioxide ($\mathrm{CO_2}$)`, r`Hydrogen sulfide ($\mathrm{H_2S}$)`],
      answer: 3,
      explain: r`$\mathrm{H_2S}$ sinh ra khi chất hữu cơ (thức ăn thừa, phân, xác tảo) phân huỷ ở đáy ao trong điều kiện thiếu oxygen; khí này có mùi trứng thối và rất độc với tôm, cá sống ở tầng đáy. Cần hạn chế thức ăn thừa, tăng sục khí đáy và xi phông bùn.`,
    },
    {
      q: r`Sau một trận mưa lớn kéo dài, pH nước ao tôm giảm mạnh. Cách xử lí nào sau đây phù hợp?`,
      options: [
        r`Tăng gấp đôi lượng thức ăn`,
        r`Tắt quạt nước để nước mưa nổi trên mặt ao`,
        r`Hoà vôi vào nước rồi tạt đều khắp ao và chạy quạt nước`,
        r`Bón thêm phân đạm để tảo phát triển`,
      ],
      answer: 2,
      explain: r`Nước mưa có tính acid nhẹ và rửa trôi phèn từ bờ xuống làm pH giảm. Tạt vôi trung hoà acid, nâng pH; chạy quạt để trộn đều nước, tránh phân tầng nhiệt độ và độ mặn. Nên rải vôi quanh bờ ao trước khi mưa.`,
    },
    {
      q: r`Trước mùa sinh sản, cá bố mẹ được nuôi vỗ với chế độ dinh dưỡng và môi trường riêng nhằm mục đích gì?`,
      options: [
        r`Làm cá đổi màu để dễ phân biệt đực, cái`,
        r`Giúp tuyến sinh dục phát triển, cá thành thục tốt và cho nhiều trứng, tinh có chất lượng`,
        r`Làm cá ngừng lớn để tiết kiệm thức ăn`,
        r`Thay cho việc ương nuôi cá bột`,
      ],
      answer: 1,
      explain: r`Nuôi vỗ gồm giai đoạn vỗ tích cực (cho ăn nhiều, giàu dinh dưỡng để tích luỹ vật chất) và vỗ thành thục (điều chỉnh thức ăn, kích thích nước). Cá bố mẹ được nuôi vỗ tốt thì tỉ lệ đẻ, tỉ lệ thụ tinh và chất lượng cá bột đều cao.`,
    },
    {
      q: r`Bảo quản tinh trùng cá trong nitrogen lỏng ở nhiệt độ $-196\,^\circ\mathrm{C}$ có ý nghĩa gì?`,
      options: [
        r`Lưu giữ nguồn gene trong thời gian dài và chủ động trong thụ tinh nhân tạo`,
        r`Làm tinh trùng bơi nhanh hơn khi thụ tinh`,
        r`Biến tất cả cá con thành cá đực`,
        r`Thay thế hoàn toàn cá cái trong sản xuất giống`,
      ],
      answer: 0,
      explain: r`Ở nhiệt độ cực thấp, mọi hoạt động trao đổi chất của tinh trùng ngừng lại nên giữ được nhiều năm. Trại giống không phụ thuộc vào mùa vụ và cá đực, vận chuyển dễ dàng, đồng thời bảo tồn được nguồn gene quý.`,
    },
    {
      q: r`Trong nuôi cá thâm canh, dùng thức ăn viên nổi có ưu điểm nào sau đây?`,
      options: [
        r`Dễ quan sát cá ăn để điều chỉnh lượng thức ăn, hạn chế thức ăn thừa`,
        r`Không cần bảo quản`,
        r`Chứa nhiều nước nên cá dễ tiêu hoá`,
        r`Chìm nhanh xuống đáy cho cá tầng đáy ăn`,
      ],
      answer: 0,
      explain: r`Viên nổi nằm trên mặt nước một thời gian nên người nuôi thấy được cá ăn mạnh hay yếu, từ đó tăng giảm lượng cho ăn, tránh thừa thức ăn gây ô nhiễm nước. Thức ăn viên là thức ăn khô, vẫn phải bảo quản nơi khô mát.`,
    },
    {
      q: r`Các nhà sản xuất thức ăn thuỷ sản đang dùng protein từ đậu tương, côn trùng, vi sinh vật để thay một phần bột cá. Mục đích chính là`,
      options: [
        r`làm thức ăn có màu đẹp hơn.`,
        r`giảm phụ thuộc vào bột cá, hạ giá thành và giảm áp lực khai thác cá tự nhiên.`,
        r`loại bỏ hoàn toàn protein khỏi thức ăn.`,
        r`làm thức ăn không cần bảo quản.`,
      ],
      answer: 1,
      explain: r`Bột cá làm từ cá khai thác ngoài biển, nguồn cung có hạn và giá ngày càng cao. Công nghệ sinh học (lên men, enzyme) giúp xử lí các nguồn protein thay thế cho dễ tiêu hoá hơn, nhờ đó thức ăn rẻ hơn và bền vững hơn.`,
    },
    {
      q: r`Cá mú giống trong trại ương bỏ ăn, thân sẫm màu, bơi xoay tròn hoặc xoắn ốc rồi chết hàng loạt. Kết quả xét nghiệm cho thấy cá mắc bệnh hoại tử thần kinh. Tác nhân gây bệnh là`,
      options: [r`vi khuẩn.`, r`nấm.`, r`virus.`, r`sán lá đơn chủ.`],
      answer: 2,
      explain: r`Bệnh hoại tử thần kinh (VNN) ở cá biển do virus tấn công não và mắt cá, nên cá bơi mất phương hướng; cá giống chết với tỉ lệ rất cao. Chưa có thuốc trị, phải phòng bằng cách chọn cá bố mẹ và con giống sạch bệnh, khử trùng nước và dụng cụ.`,
    },
    {
      q: r`Nhà nước quy định kích thước mắt lưới tối thiểu cho các nghề khai thác thuỷ sản nhằm`,
      options: [
        r`tăng sản lượng mỗi mẻ lưới.`,
        r`giảm giá thành làm lưới.`,
        r`giúp tàu chạy nhanh hơn.`,
        r`để cá con, tôm con lọt qua mắt lưới và tiếp tục lớn lên, sinh sản.`,
      ],
      answer: 3,
      explain: r`Mắt lưới quá nhỏ bắt cả cá chưa kịp sinh sản, làm nguồn lợi cạn kiệt nhanh. Quy định mắt lưới tối thiểu, kích thước tối thiểu được phép khai thác và khu vực, thời gian cấm khai thác đều nhằm bảo vệ thế hệ kế tiếp của các loài.`,
    },
  ],

  part2: [
    {
      q: r`Một lâm trường theo dõi trữ lượng gỗ của rừng keo trồng thuần loài theo tuổi rừng và ghi lại trong bảng. Lượng tăng trưởng bình quân năm của rừng ở một tuổi được tính bằng trữ lượng ở tuổi đó chia cho số tuổi.`,
      table: {
        head: ["Tuổi rừng (năm)", "3", "5", "7", "9"],
        rows: [["Trữ lượng (m³/ha)", "45", "95", "150", "180"]],
      },
      statements: [
        {
          text: r`Từ 5 đến 7 tuổi, trữ lượng rừng tăng trung bình 27,5 m³/ha mỗi năm.`,
          answer: true,
          steps: [r`Trữ lượng tăng thêm trong 2 năm: $150 - 95 = 55$ m³/ha.`, r`Trung bình mỗi năm: $55 : 2 = 27{,}5$ m³/ha. Phát biểu đúng.`],
        },
        {
          text: r`Từ 7 đến 9 tuổi, rừng tăng trữ lượng nhanh hơn so với giai đoạn từ 5 đến 7 tuổi.`,
          answer: false,
          steps: [
            r`Giai đoạn 7 đến 9 tuổi: $(180 - 150) : 2 = 15$ m³/ha mỗi năm.`,
            r`Giai đoạn 5 đến 7 tuổi: 27,5 m³/ha mỗi năm.`,
            r`$15 < 27{,}5$ nên rừng đã lớn chậm lại. Phát biểu sai.`,
          ],
        },
        {
          text: r`Trong bốn tuổi ở bảng, lượng tăng trưởng bình quân năm đạt giá trị lớn nhất ở tuổi 7.`,
          answer: true,
          steps: [
            r`Tuổi 3: $45 : 3 = 15$. Tuổi 5: $95 : 5 = 19$.`,
            r`Tuổi 7: $150 : 7 \approx 21{,}4$. Tuổi 9: $180 : 9 = 20$ (đơn vị m³/ha mỗi năm).`,
            r`Giá trị lớn nhất là 21,4 ở tuổi 7. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu muốn thu được nhiều gỗ nhất tính bình quân cho mỗi năm trồng rừng thì khai thác ở tuổi 9 có lợi hơn ở tuổi 7.`,
          answer: false,
          steps: [
            r`Khai thác ở tuổi 7: bình quân mỗi năm thu $150 : 7 \approx 21{,}4$ m³/ha.`,
            r`Khai thác ở tuổi 9: bình quân mỗi năm thu $180 : 9 = 20$ m³/ha.`,
            r`Tuổi 7 cho bình quân năm cao hơn. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Anh Bình dùng ao rộng 1 500 m² để ương cá hương lên cá giống. Anh thả cá hương với mật độ 20 con/m², giá mua 150 đồng/con. Sau đợt ương, tỉ lệ sống đạt 70% và anh bán cá giống với giá 800 đồng/con. Chi phí thức ăn, vôi, điện và các khoản khác của đợt ương là 6,3 triệu đồng.`,
      statements: [
        {
          text: r`Anh Bình thu được 24 000 con cá giống.`,
          answer: false,
          steps: [
            r`Số cá hương thả: $20 \times 1\,500 = 30\,000$ con.`,
            r`Số cá giống thu: $30\,000 \times 70\% = 21\,000$ con.`,
            r`Kết quả là 21 000 con, không phải 24 000 con. Phát biểu sai.`,
          ],
        },
        {
          text: r`Tiền mua cá hương là 4,5 triệu đồng.`,
          answer: true,
          steps: [r`Số cá hương: $20 \times 1\,500 = 30\,000$ con.`, r`Tiền giống: $30\,000 \times 150 = 4\,500\,000$ đồng = 4,5 triệu đồng. Phát biểu đúng.`],
        },
        {
          text: r`Lợi nhuận của đợt ương là 6 triệu đồng.`,
          answer: true,
          steps: [
            r`Doanh thu: $21\,000 \times 800 = 16\,800\,000$ đồng = 16,8 triệu đồng.`,
            r`Tổng chi phí: $4{,}5 + 6{,}3 = 10{,}8$ triệu đồng.`,
            r`Lợi nhuận: $16{,}8 - 10{,}8 = 6$ triệu đồng. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu tỉ lệ sống đạt 80% và các khoản chi không đổi thì lợi nhuận tăng thêm 2,4 triệu đồng.`,
          answer: true,
          steps: [
            r`Số cá giống khi tỉ lệ sống 80%: $30\,000 \times 80\% = 24\,000$ con, nhiều hơn 3 000 con.`,
            r`Doanh thu tăng thêm: $3\,000 \times 800 = 2\,400\,000$ đồng.`,
            r`Chi phí không đổi nên lợi nhuận tăng thêm 2,4 triệu đồng. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một trang trại nuôi cá trong nhà bằng hệ thống tuần hoàn (RAS) gồm 4 bể nuôi, mỗi bể chứa 25 m³ nước. Nước từ bể nuôi lần lượt đi qua bộ lọc cơ học, bể lọc sinh học, thiết bị khử trùng và sục khí rồi quay lại bể nuôi. Mỗi ngày trang trại chỉ bổ sung lượng nước mới bằng 5% tổng thể tích nước của các bể nuôi.`,
      statements: [
        {
          text: r`Mỗi ngày trang trại cần bổ sung 5 m³ nước mới.`,
          answer: true,
          steps: [r`Tổng thể tích nước: $4 \times 25 = 100$ m³.`, r`Nước bổ sung mỗi ngày: $5\% \times 100 = 5$ m³. Phát biểu đúng.`],
        },
        {
          text: r`Bộ lọc cơ học đặt trước bể lọc sinh học để giữ lại phân và thức ăn thừa dạng rắn trước khi nước vào bể lọc sinh học.`,
          answer: true,
          explain: r`Chất rắn nếu không được lọc trước sẽ bám kín giá thể, làm bể lọc sinh học tắc và tiêu hao nhiều oxygen. Vì vậy nước luôn qua lọc cơ học trước, lọc sinh học sau.`,
        },
        {
          text: r`Vi khuẩn chuyển hoá ammonia trong bể lọc sinh học hoạt động tốt nhất khi nước không có oxygen.`,
          answer: false,
          explain: r`Vi khuẩn nitrate hoá là vi khuẩn hiếu khí: chúng cần oxygen để chuyển ammonia thành nitrite rồi nitrate. Bể lọc sinh học vì thế phải được sục khí đầy đủ.`,
        },
        {
          text: r`Hệ thống RAS có chi phí đầu tư thấp, không phụ thuộc vào điện nên phù hợp với mọi hộ nuôi nhỏ lẻ.`,
          answer: false,
          explain: r`RAS cho năng suất cao, tiết kiệm nước, kiểm soát tốt môi trường và dịch bệnh, nhưng vốn đầu tư và chi phí vận hành lớn, cần điện liên tục cho bơm, sục khí và đòi hỏi người vận hành có trình độ kĩ thuật.`,
        },
      ],
    },
    {
      q: r`Ao cá tra của cô Sáu đang có khoảng 8 tấn cá. Cá bỏ ăn, bơi lờ đờ; mổ cá thấy gan, thận, lách có nhiều đốm trắng. Cán bộ thú y thuỷ sản kết luận cá mắc bệnh gan thận mủ và chỉ định trộn kháng sinh vào thức ăn với liều 40 mg thuốc cho mỗi kilôgam cá trong một ngày, dùng liên tục 7 ngày.`,
      statements: [
        {
          text: r`Cả đợt điều trị 7 ngày, cô Sáu cần 3,2 kg thuốc.`,
          answer: false,
          steps: [
            r`Lượng thuốc mỗi ngày: $8\,000 \times 40 = 320\,000$ mg = 320 g.`,
            r`Cả đợt 7 ngày: $320 \times 7 = 2\,240$ g = 2,24 kg.`,
            r`3,2 kg là lượng thuốc của 10 ngày. Phát biểu sai.`,
          ],
        },
        {
          text: r`Bệnh gan thận mủ do vi khuẩn gây ra nên có thể điều trị bằng kháng sinh theo chỉ định của cán bộ chuyên môn.`,
          answer: true,
          explain: r`Bệnh gan thận mủ ở cá tra do vi khuẩn gây ra. Kháng sinh có tác dụng với vi khuẩn, nhưng phải dùng đúng loại được phép, đúng liều, đủ thời gian và ngừng thuốc trước khi thu hoạch theo quy định.`,
        },
        {
          text: r`Nếu sau 3 ngày cá đã ăn trở lại thì cô Sáu nên ngừng thuốc ngay để tiết kiệm chi phí.`,
          answer: false,
          explain: r`Ngừng thuốc giữa chừng khi vi khuẩn chưa bị diệt hết làm bệnh dễ tái phát và tạo ra vi khuẩn kháng thuốc. Phải dùng đủ liệu trình đã được chỉ định.`,
        },
        {
          text: r`Mỗi ngày cô Sáu cần trộn 320 g thuốc vào thức ăn cho cá.`,
          answer: true,
          steps: [r`Khối lượng cá: 8 tấn = 8 000 kg.`, r`Lượng thuốc mỗi ngày: $8\,000 \times 40 = 320\,000$ mg = 320 g. Phát biểu đúng.`],
        },
      ],
    },
  ],
};
