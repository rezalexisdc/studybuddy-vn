// Đề luyện thi tốt nghiệp THPT môn Công nghệ – Nông nghiệp, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc
// đề từ năm 2025 (xem ghi chú đầu de-01.js). Cách viết một đề: xem src/data/README.md.
const r = String.raw;

export default {
  part1: [
    // Trồng trọt (lớp 10)
    {
      q: r`Vật liệu nào sau đây là giá thể hữu cơ tự nhiên dùng để trồng cây?`,
      options: [r`Đá perlite`, r`Viên đất nung (gốm xốp)`, r`Xơ dừa`, r`Bông khoáng`],
      answer: 2,
      explain: r`Xơ dừa, than bùn, mùn cưa, trấu hun là giá thể hữu cơ tự nhiên, có nguồn gốc từ xác thực vật. Perlite, viên đất nung và bông khoáng được sản xuất từ đá, đất sét nung ở nhiệt độ cao nên là giá thể trơ, vô cơ.`,
    },
    {
      q: r`Phân vi sinh chứa vi khuẩn Rhizobium bón cho cây họ Đậu có tác dụng chính là`,
      options: [
        r`cố định nitrogen tự do trong không khí thành đạm cho cây.`,
        r`chuyển hoá lân khó tan thành lân dễ tan.`,
        r`phân giải nhanh rơm rạ thành mùn.`,
        r`tiêu diệt sâu hại sống trong đất.`,
      ],
      answer: 0,
      explain: r`Vi khuẩn Rhizobium sống cộng sinh trong nốt sần rễ cây họ Đậu, biến nitrogen ($\mathrm{N_2}$) của không khí thành dạng đạm cây dùng được. Chuyển hoá lân và phân giải chất hữu cơ là tác dụng của hai loại phân vi sinh khác.`,
    },
    {
      q: r`Phương pháp dùng tia phóng xạ hoặc hoá chất tác động lên hạt, mầm để làm thay đổi vật chất di truyền, rồi chọn ra những cá thể có đặc tính tốt là`,
      options: [r`chọn lọc hỗn hợp.`, r`lai hữu tính.`, r`nuôi cấy mô tế bào.`, r`tạo giống bằng gây đột biến.`],
      answer: 3,
      explain: r`Tác nhân vật lí (tia phóng xạ) hoặc hoá học làm phát sinh đột biến, tạo ra nguồn biến dị mới để chọn giống. Lai hữu tính tạo biến dị bằng cách kết hợp vật chất di truyền của bố và mẹ, không dùng tác nhân gây đột biến.`,
    },
    {
      q: r`Bệnh đạo ôn hại lúa do tác nhân nào gây ra?`,
      options: [r`Vi khuẩn`, r`Nấm`, r`Virus`, r`Tuyến trùng`],
      answer: 1,
      explain: r`Bệnh đạo ôn do nấm gây ra, vết bệnh trên lá có hình thoi (hình mắt én). Bệnh phát triển mạnh khi trời âm u, ẩm, ruộng bón thừa đạm.`,
    },
    // Chăn nuôi (lớp 11)
    {
      q: r`Phương pháp chọn giống dựa vào ngoại hình và sức sản xuất của từng con trong đàn để giữ lại những con đạt yêu cầu, dễ làm, ít tốn kém nhưng hiệu quả chọn lọc không cao là`,
      options: [r`chọn lọc hàng loạt.`, r`chọn lọc cá thể.`, r`chọn lọc bằng chỉ thị phân tử.`, r`chọn lọc theo đời con.`],
      answer: 0,
      explain: r`Chọn lọc hàng loạt chỉ căn cứ vào kiểu hình của bản thân con vật nên nhanh, rẻ, áp dụng được cho nhiều con cùng lúc, nhưng không kiểm tra được kiểu gene. Chọn lọc cá thể xét cả tổ tiên, bản thân và đời con nên chính xác hơn nhưng tốn thời gian và chi phí.`,
    },
    {
      q: r`Nhu cầu dinh dưỡng duy trì của vật nuôi là lượng chất dinh dưỡng`,
      options: [
        r`để vật nuôi tăng khối lượng nhanh nhất.`,
        r`để vật nuôi tạo ra sữa, trứng, thịt.`,
        r`để nuôi thai và phục hồi cơ thể sau khi đẻ.`,
        r`đủ cho các hoạt động sống mà không tăng, giảm khối lượng và không tạo ra sản phẩm.`,
      ],
      answer: 3,
      explain: r`Nhu cầu duy trì chỉ đủ giữ cho con vật sống bình thường, khối lượng không đổi. Phần dinh dưỡng để tăng khối lượng, mang thai, tạo sữa, trứng thuộc nhu cầu sản xuất.`,
    },
    {
      q: r`Tiêm vaccine cho vật nuôi nhằm mục đích gì?`,
      options: [
        r`Chữa khỏi bệnh mà vật nuôi đang mắc`,
        r`Kích thích cơ thể vật nuôi tạo miễn dịch chống lại mầm bệnh`,
        r`Bổ sung vitamin và khoáng chất`,
        r`Tẩy giun, sán cho vật nuôi`,
      ],
      answer: 1,
      explain: r`Vaccine chứa mầm bệnh đã làm yếu, bất hoạt hoặc một phần của mầm bệnh. Khi tiêm vào, cơ thể vật nuôi tạo kháng thể nên có khả năng chống lại bệnh đó về sau. Vaccine để phòng bệnh, không dùng để chữa bệnh.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng về bệnh dịch tả lợn châu Phi?`,
      options: [
        r`Do vi khuẩn gây ra, chữa khỏi bằng kháng sinh`,
        r`Lây từ lợn sang người qua đường hô hấp`,
        r`Do virus gây ra, lây lan nhanh, tỉ lệ chết rất cao`,
        r`Chỉ xảy ra ở lợn con đang bú mẹ`,
      ],
      answer: 2,
      explain: r`Dịch tả lợn châu Phi do virus gây ra, lợn ở mọi lứa tuổi đều mắc, tỉ lệ chết rất cao và chưa có thuốc đặc trị. Bệnh không lây sang người. Biện pháp chính là chăn nuôi an toàn sinh học và báo ngay cho thú y khi có lợn nghi mắc bệnh.`,
    },
    // Lâm nghiệp (lớp 12)
    {
      q: r`Vai trò nào sau đây của lâm nghiệp thuộc về mặt môi trường?`,
      options: [
        r`Cung cấp gỗ cho xây dựng và sản xuất đồ mộc`,
        r`Hấp thụ khí carbon dioxide, điều hoà khí hậu, giữ đất, giữ nước`,
        r`Tạo việc làm, tăng thu nhập cho người dân miền núi`,
        r`Cung cấp dược liệu và lâm sản ngoài gỗ để xuất khẩu`,
      ],
      answer: 1,
      explain: r`Rừng hấp thụ $\mathrm{CO_2}$, thải $\mathrm{O_2}$, điều hoà khí hậu, chống xói mòn và giữ nguồn nước: đó là vai trò môi trường. Cung cấp gỗ, dược liệu là vai trò kinh tế; tạo việc làm là vai trò xã hội.`,
    },
    {
      q: r`Hoạt động nào sau đây thuộc nhóm hoạt động phát triển rừng?`,
      options: [
        r`Phòng cháy, chữa cháy rừng`,
        r`Khai thác gỗ rừng trồng`,
        r`Trồng rừng mới và làm giàu rừng`,
        r`Chế biến gỗ thành đồ nội thất`,
      ],
      answer: 2,
      explain: r`Phát triển rừng gồm trồng rừng, khoanh nuôi xúc tiến tái sinh, làm giàu rừng, cải tạo rừng. Phòng cháy, chữa cháy thuộc bảo vệ rừng; khai thác thuộc sử dụng rừng; làm đồ nội thất thuộc chế biến lâm sản.`,
    },
    {
      q: r`Vì sao người ta thường trồng rừng vào đầu mùa mưa?`,
      options: [
        r`Đất đủ ẩm, thời tiết mát nên cây con dễ bén rễ, tỉ lệ sống cao`,
        r`Mùa mưa ít sâu, bệnh hại nhất trong năm`,
        r`Mùa mưa cây rừng không cần ánh sáng`,
        r`Mưa to làm trôi bớt cỏ dại cạnh tranh với cây con`,
      ],
      answer: 0,
      explain: r`Cây con mới trồng có bộ rễ còn yếu, cần đất ẩm và trời mát để hồi phục và ra rễ mới. Trồng lúc nắng nóng, khô hạn thì cây dễ chết.`,
    },
    {
      q: r`Mục đích chính của tỉa thưa rừng trồng là`,
      options: [
        r`trồng bổ sung vào chỗ cây đã chết.`,
        r`cắt bỏ cành khô ở phía dưới tán cây.`,
        r`thu hoạch toàn bộ gỗ khi rừng đến tuổi khai thác.`,
        r`giảm mật độ để những cây giữ lại có đủ ánh sáng và dinh dưỡng.`,
      ],
      answer: 3,
      explain: r`Khi rừng khép tán, cây cạnh tranh nhau gay gắt. Tỉa thưa chặt bớt cây yếu, cong queo, sâu bệnh để cây tốt có thêm không gian sinh trưởng. Trồng bổ sung là trồng dặm; cắt cành là tỉa cành.`,
    },
    {
      q: r`Việc làm nào sau đây là biện pháp phòng cháy rừng?`,
      options: [
        r`Dọn vật liệu dễ cháy và làm đường băng cản lửa trước mùa khô`,
        r`Đốt nương sát bìa rừng vào lúc gió to`,
        r`Đốt lửa hun khói để lấy mật ong trong rừng`,
        r`Trồng dặm vào những chỗ cây bị chết`,
      ],
      answer: 0,
      explain: r`Đường băng cản lửa chia rừng thành từng khu để lửa không lan rộng; dọn cành khô, lá rụng làm giảm vật liệu cháy. Đốt nương lúc gió to và mang lửa vào rừng là nguyên nhân gây cháy. Trồng dặm là biện pháp chăm sóc rừng, không liên quan đến phòng cháy.`,
    },
    {
      q: r`Khai thác trắng KHÔNG được áp dụng ở nơi nào sau đây?`,
      options: [
        r`Rừng keo sản xuất đã đến tuổi khai thác, ở nơi bằng phẳng`,
        r`Rừng bạch đàn trồng làm nguyên liệu giấy, cuối chu kì kinh doanh`,
        r`Rừng trồng lấy gỗ của hộ gia đình ở vùng đồi thấp`,
        r`Rừng phòng hộ đầu nguồn trên đất dốc`,
      ],
      answer: 3,
      explain: r`Khai thác trắng chặt hết cây trong một lần nên đất mất hoàn toàn lớp che phủ. Ở rừng phòng hộ và nơi đất dốc, việc này gây xói mòn, sạt lở, lũ quét nên không được phép. Phương thức này chỉ hợp với rừng trồng sản xuất ở nơi địa hình thuận lợi và phải trồng lại rừng ngay.`,
    },
    // Thuỷ sản (lớp 12)
    {
      q: r`Tôm sú, cua biển, tôm càng xanh thuộc nhóm thuỷ sản nào?`,
      options: [r`Nhóm cá`, r`Nhóm nhuyễn thể`, r`Nhóm giáp xác`, r`Nhóm rong, tảo`],
      answer: 2,
      explain: r`Giáp xác là động vật có vỏ kitin bao ngoài cơ thể, lớn lên nhờ lột xác: tôm, cua, ghẹ. Nhuyễn thể là động vật thân mềm như nghêu, sò, hàu, mực.`,
    },
    {
      q: r`Loài nào sau đây là thuỷ sản nhập nội ở Việt Nam?`,
      options: [r`Cá tra`, r`Tôm thẻ chân trắng`, r`Cá chép`, r`Ếch đồng`],
      answer: 1,
      explain: r`Tôm thẻ chân trắng có nguồn gốc từ vùng biển Thái Bình Dương của châu Mỹ, được nhập về nuôi. Cá tra, cá chép, ếch đồng là các loài bản địa, có sẵn trong tự nhiên ở nước ta.`,
    },
    {
      q: r`Nước ao nuôi cá nước ngọt có màu nào sau đây thường được coi là phù hợp nhất?`,
      options: [r`Màu đen`, r`Màu đỏ gạch`, r`Màu trắng đục`, r`Màu xanh nõn chuối`],
      answer: 3,
      explain: r`Màu xanh nõn chuối (xanh lục nhạt) cho biết tảo lục phát triển vừa phải: ao giàu thức ăn tự nhiên và oxygen. Nước đen thường do nhiều chất hữu cơ đang phân huỷ; nước đỏ gạch, trắng đục do phù sa hoặc tảo, vi sinh vật không có lợi.`,
    },
    {
      q: r`Trong ao nuôi, ammonia ($\mathrm{NH_3}$) trở nên độc hơn đối với cá, tôm khi`,
      options: [
        r`pH của nước giảm xuống thấp.`,
        r`pH và nhiệt độ của nước tăng cao.`,
        r`nhiệt độ nước giảm.`,
        r`hàm lượng oxygen hoà tan tăng.`,
      ],
      answer: 1,
      explain: r`Trong nước, ammonia tồn tại ở hai dạng: $\mathrm{NH_3}$ (độc) và $\mathrm{NH_4^+}$ (ít độc). Khi pH và nhiệt độ tăng, cân bằng chuyển về phía $\mathrm{NH_3}$ nên nước độc hơn. Vì vậy phải giữ pH ổn định và hạn chế thức ăn thừa.`,
    },
    {
      q: r`Trong sản xuất giống cá, giai đoạn ương thứ nhất là ương từ cá bột lên`,
      options: [r`cá hương.`, r`cá bố mẹ.`, r`cá thương phẩm.`, r`cá hậu bị.`],
      answer: 0,
      explain: r`Cá bột là cá mới nở, vừa tiêu hết noãn hoàng. Ương giai đoạn một được cá hương, ương tiếp giai đoạn hai được cá giống đủ lớn để thả nuôi thương phẩm.`,
    },
    {
      q: r`Người ta sản xuất cá rô phi giống toàn đực (đơn tính đực) để nuôi thương phẩm chủ yếu vì`,
      options: [
        r`cá đực có màu sắc đẹp hơn cá cái.`,
        r`cá đực chịu được nước mặn tốt hơn.`,
        r`cá đực lớn nhanh hơn và ao nuôi không bị cá đẻ tràn lan.`,
        r`cá đực không mắc bệnh.`,
      ],
      answer: 2,
      explain: r`Cá rô phi thành thục sớm, đẻ nhiều lứa nên ao nuôi lẫn đực cái nhanh chóng quá dày, cá chậm lớn và không đều cỡ. Cá đực lại lớn nhanh hơn cá cái, nên nuôi toàn đực cho năng suất cao hơn.`,
    },
    {
      q: r`Cách bảo quản thức ăn hỗn hợp dạng viên cho thuỷ sản nào sau đây là đúng?`,
      options: [
        r`Xếp bao trực tiếp xuống nền kho cho mát`,
        r`Phơi các bao thức ăn ngoài trời nắng hằng ngày`,
        r`Để nơi khô ráo, thoáng mát, xếp trên kệ cách nền và cách tường`,
        r`Mở sẵn miệng bao để thức ăn thoáng khí`,
      ],
      answer: 2,
      explain: r`Thức ăn viên dễ hút ẩm, mốc và mất vitamin. Phải để trong kho khô, mát, bao kín, kê trên kệ để không hút ẩm từ nền và tường, tránh nắng trực tiếp và dùng trong hạn.`,
    },
    {
      q: r`Trong nuôi thuỷ sản theo tiêu chuẩn VietGAP, việc ghi chép và lưu giữ hồ sơ về con giống, thức ăn, thuốc và hoá chất đã dùng chủ yếu nhằm`,
      options: [
        r`làm tăng tốc độ lớn của con nuôi.`,
        r`truy xuất được nguồn gốc sản phẩm.`,
        r`giảm lượng thức ăn phải dùng.`,
        r`thay cho việc kiểm tra chất lượng nước.`,
      ],
      answer: 1,
      explain: r`Hồ sơ đầy đủ cho phép lần ngược từ sản phẩm về ao nuôi, lô giống, lô thức ăn, loại thuốc đã dùng. Khi sản phẩm có vấn đề thì tìm được nguyên nhân, và người mua tin tưởng hơn.`,
    },
    {
      q: r`Trong công nghệ biofloc, người nuôi bổ sung rỉ mật đường vào ao nhằm mục đích chính là`,
      options: [
        r`làm tăng độ mặn của nước.`,
        r`tạo vị ngọt để tôm, cá ăn nhiều hơn.`,
        r`diệt tảo độc trong ao.`,
        r`cung cấp carbon cho vi khuẩn dị dưỡng chuyển hoá nitrogen thải thành sinh khối.`,
      ],
      answer: 3,
      explain: r`Vi khuẩn dị dưỡng cần carbon để sử dụng nitrogen từ ammonia, phân và thức ăn thừa, tạo thành các hạt floc. Hạt floc giàu protein, tôm cá ăn lại được, nhờ đó nước sạch hơn và tiết kiệm thức ăn.`,
    },
    {
      q: r`Phương pháp bảo quản giữ sản phẩm thuỷ sản ở nhiệt độ $-18\,^\circ\mathrm{C}$ hoặc thấp hơn, cho thời gian bảo quản dài nhiều tháng, là`,
      options: [r`bảo quản đông lạnh.`, r`ướp nước đá.`, r`làm khô.`, r`ướp muối.`],
      answer: 0,
      explain: r`Ở $-18\,^\circ\mathrm{C}$ trở xuống, nước trong sản phẩm đóng băng, vi sinh vật và enzyme gần như ngừng hoạt động nên giữ được nhiều tháng. Ướp nước đá chỉ giữ sản phẩm ở khoảng $0$ đến $4\,^\circ\mathrm{C}$ trong vài ngày.`,
    },
  ],

  part2: [
    {
      q: r`Một xã miền núi có tổng diện tích đất tự nhiên 12 500 ha. Số liệu về rừng của xã năm 2025 cho trong bảng. Độ che phủ rừng là tỉ lệ phần trăm giữa diện tích có rừng và tổng diện tích đất tự nhiên.`,
      table: {
        head: ["Loại rừng", "Diện tích (ha)"],
        rows: [
          ["Rừng tự nhiên", "4 200"],
          ["Rừng trồng đã thành rừng", "1 800"],
        ],
      },
      statements: [
        {
          text: r`Độ che phủ rừng của xã năm 2025 là 48%.`,
          answer: true,
          steps: [
            r`Diện tích có rừng: $4\,200 + 1\,800 = 6\,000$ ha.`,
            r`Độ che phủ: $\dfrac{6\,000}{12\,500} \times 100\% = 48\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu một vụ cháy làm mất 125 ha rừng và chưa có diện tích nào mới thành rừng thì độ che phủ còn 47%.`,
          answer: true,
          steps: [
            r`Diện tích có rừng còn lại: $6\,000 - 125 = 5\,875$ ha.`,
            r`Độ che phủ: $\dfrac{5\,875}{12\,500} \times 100\% = 47\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Rừng tự nhiên chiếm 65% diện tích có rừng của xã.`,
          answer: false,
          steps: [
            r`Tỉ lệ rừng tự nhiên: $\dfrac{4\,200}{6\,000} \times 100\% = 70\%$.`,
            r`Kết quả là 70%, không phải 65%. Phát biểu sai.`,
          ],
        },
        {
          text: r`Từ mức năm 2025, muốn độ che phủ đạt 50% thì xã cần có thêm 500 ha rừng.`,
          answer: false,
          steps: [
            r`Diện tích rừng ứng với độ che phủ 50%: $50\% \times 12\,500 = 6\,250$ ha.`,
            r`Cần thêm: $6\,250 - 6\,000 = 250$ ha.`,
            r`Chỉ cần thêm 250 ha, không phải 500 ha. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một hộ nuôi cá rô phi trong lồng trên hồ chứa. Phần lồng ngập trong nước có kích thước dài 6 m, rộng 6 m, sâu 2,5 m. Hộ thả cá giống cỡ 50 g/con với mật độ 60 con/m³. Sau 5 tháng nuôi, tỉ lệ sống đạt 90%, cá thu hoạch nặng trung bình 0,6 kg/con. Hệ số chuyển hoá thức ăn (FCR) của cả vụ là 1,5.`,
      statements: [
        {
          text: r`Số cá giống đã thả là 5 400 con.`,
          answer: true,
          steps: [
            r`Thể tích nước trong lồng: $6 \times 6 \times 2{,}5 = 90$ m³.`,
            r`Số cá thả: $60 \times 90 = 5\,400$ con. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Sản lượng cá thu hoạch là 2 916 kg.`,
          answer: true,
          steps: [
            r`Số cá còn sống: $5\,400 \times 90\% = 4\,860$ con.`,
            r`Sản lượng: $4\,860 \times 0{,}6 = 2\,916$ kg. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Khối lượng cá tăng thêm trong cả vụ nuôi là 2 916 kg.`,
          answer: false,
          steps: [
            r`Khối lượng cá giống lúc thả: $5\,400 \times 0{,}05 = 270$ kg.`,
            r`Khối lượng tăng thêm: $2\,916 - 270 = 2\,646$ kg.`,
            r`2 916 kg là sản lượng thu, chưa trừ khối lượng cá giống. Phát biểu sai.`,
          ],
        },
        {
          text: r`Lượng thức ăn đã dùng cả vụ là 3 969 kg.`,
          answer: true,
          steps: [
            r`FCR = khối lượng thức ăn : khối lượng cá tăng thêm, nên khối lượng thức ăn = FCR × khối lượng tăng thêm.`,
            r`$1{,}5 \times 2\,646 = 3\,969$ kg. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Ao nuôi cá tra của chị Lan đang có khoảng 20 000 con, khối lượng trung bình 150 g/con. Theo hướng dẫn kĩ thuật, ở cỡ cá này mỗi ngày cho ăn lượng thức ăn viên bằng 4% tổng khối lượng cá trong ao, chia làm 2 lần bằng nhau.`,
      statements: [
        {
          text: r`Mỗi ngày chị Lan cần cho cá ăn 150 kg thức ăn.`,
          answer: false,
          steps: [
            r`Tổng khối lượng cá: $20\,000 \times 0{,}15 = 3\,000$ kg.`,
            r`Lượng thức ăn mỗi ngày: $4\% \times 3\,000 = 120$ kg.`,
            r`Kết quả là 120 kg, không phải 150 kg. Phát biểu sai.`,
          ],
        },
        {
          text: r`Mỗi lần cho ăn, chị Lan dùng 60 kg thức ăn.`,
          answer: true,
          steps: [r`Lượng thức ăn cả ngày là 120 kg, chia 2 lần bằng nhau.`, r`$120 : 2 = 60$ kg mỗi lần. Phát biểu đúng.`],
        },
        {
          text: r`Khi cá lớn dần, tỉ lệ cho ăn tính theo phần trăm khối lượng cá thường giảm đi.`,
          answer: true,
          explain: r`Cá nhỏ trao đổi chất mạnh, lớn nhanh nên cần lượng thức ăn lớn so với khối lượng cơ thể. Cá càng lớn thì tỉ lệ này càng giảm, dù tổng lượng thức ăn của cả ao vẫn tăng.`,
        },
        {
          text: r`Ngày trời âm u, cá nổi đầu vào buổi sáng, chị Lan vẫn nên cho ăn đủ 4% để cá không chậm lớn.`,
          answer: false,
          explain: r`Cá nổi đầu là dấu hiệu thiếu oxygen. Lúc này cá ăn kém, thức ăn thừa làm nước bẩn và thiếu oxygen thêm. Cần giảm hoặc ngừng cho ăn và tăng cường sục khí, quạt nước.`,
        },
      ],
    },
    {
      q: r`Một trại giống cho cá chép sinh sản nhân tạo. Cá bố mẹ được tiêm chất kích thích sinh sản, sau đó công nhân vuốt trứng, vuốt tinh, cho thụ tinh rồi ấp trứng trong bình ấp. Số liệu của một đợt sản xuất: dùng 5 kg cá cái, mỗi kilôgam cá cái cho 120 000 trứng; tỉ lệ thụ tinh 80%; tỉ lệ nở của trứng đã thụ tinh là 75%.`,
      statements: [
        {
          text: r`Trong tự nhiên, trứng cá chép được thụ tinh bên trong cơ thể cá cái.`,
          answer: false,
          explain: r`Cá chép, cũng như phần lớn các loài cá, thụ tinh ngoài: cá cái đẻ trứng, cá đực phóng tinh vào nước, trứng thụ tinh trong môi trường nước.`,
        },
        {
          text: r`Tiêm chất kích thích sinh sản giúp cá bố mẹ rụng trứng và tiết tinh tập trung, chủ động được thời điểm thu trứng.`,
          answer: true,
          explain: r`Các hormone (kích dục tố) thúc đẩy trứng chín và rụng, cá đực tiết tinh. Nhờ đó trại giống cho cá đẻ đồng loạt, đúng thời điểm mong muốn, thu được lượng lớn cá bột cùng lứa.`,
        },
        {
          text: r`Đợt sản xuất này thu được 360 000 cá bột.`,
          answer: true,
          steps: [
            r`Số trứng thu được: $5 \times 120\,000 = 600\,000$ trứng.`,
            r`Số trứng thụ tinh: $600\,000 \times 80\% = 480\,000$ trứng.`,
            r`Số cá bột nở ra: $480\,000 \times 75\% = 360\,000$ con. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trước khi thả cá bột xuống ao ương, cần cải tạo ao và gây màu nước để có sẵn thức ăn tự nhiên cho cá.`,
          answer: true,
          explain: r`Cá bột rất nhỏ, miệng bé, chủ yếu ăn sinh vật phù du. Ao ương phải được tát cạn, bón vôi, diệt địch hại rồi bón phân gây màu nước để sinh vật phù du phát triển trước khi thả cá.`,
        },
      ],
    },
  ],
};
