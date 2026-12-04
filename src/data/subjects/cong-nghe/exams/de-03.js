// Đề luyện thi tốt nghiệp THPT môn Công nghệ – Nông nghiệp, số 3. Câu hỏi do StudyBuddy tự soạn theo cấu trúc
// đề từ năm 2025 (xem ghi chú đầu de-01.js). Cách viết một đề: xem src/data/README.md.
const r = String.raw;

const LARVAE =
  r`<svg viewBox="0 0 340 70" xmlns="http://www.w3.org/2000/svg" font-size="12" text-anchor="middle"><defs><marker id="cn-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="4" y="18" width="48" height="34" rx="4"/><rect x="70" y="18" width="62" height="34" rx="4"/><rect x="150" y="18" width="40" height="34" rx="4"/><rect x="208" y="18" width="48" height="34" rx="4"/><rect x="274" y="18" width="62" height="34" rx="4"/>
<path d="M52 35H68" marker-end="url(#cn-arrow)"/><path d="M132 35H148" marker-end="url(#cn-arrow)"/><path d="M190 35H206" marker-end="url(#cn-arrow)"/><path d="M256 35H272" marker-end="url(#cn-arrow)"/>
</g>
<g fill="currentColor" stroke="none"><text x="28" y="40">Trứng</text><text x="101" y="40">Nauplius</text><text x="170" y="40" font-weight="bold">X</text><text x="232" y="40">Mysis</text><text x="305" y="34">Hậu ấu</text><text x="305" y="48">trùng</text></g>
</svg>`;

export default {
  part1: [
    // Trồng trọt (lớp 10)
    {
      q: r`Thành phần nào của đất quyết định khả năng hấp phụ, tức là khả năng giữ lại chất dinh dưỡng và nước của đất?`,
      options: [r`Sỏi và đá vụn`, r`Không khí trong đất`, r`Hạt cát thô`, r`Keo đất`],
      answer: 3,
      explain: r`Keo đất là những hạt rất nhỏ, không tan trong nước, bề mặt mang điện nên hút và giữ được các ion dinh dưỡng và nước. Đất càng nhiều keo (đất sét, đất giàu mùn) thì giữ phân, giữ nước càng tốt; đất cát ít keo nên giữ kém.`,
    },
    {
      q: r`Phân đạm và phân kali dễ tan trong nước, cây hấp thụ nhanh, nên được dùng chủ yếu để`,
      options: [r`bón lót một lần với lượng lớn.`, r`bón thúc, chia làm nhiều lần.`, r`cải tạo đất mặn.`, r`thay cho vôi khi khử chua.`],
      answer: 1,
      explain: r`Phân dễ tan cho hiệu quả nhanh nhưng cũng dễ bị rửa trôi, bay hơi. Vì vậy bón thúc là chính và chia nhiều lần theo nhu cầu của cây. Bón lót chủ yếu dùng phân hữu cơ và phân lân.`,
    },
    {
      q: r`Nhược điểm chính của việc nhân giống cây ăn quả bằng hạt là`,
      options: [
        r`cây con khó giữ được đặc tính tốt của cây mẹ và lâu ra quả.`,
        r`hệ số nhân giống rất thấp.`,
        r`cây con có bộ rễ yếu, dễ đổ.`,
        r`kĩ thuật phức tạp, cần phòng thí nghiệm vô trùng.`,
      ],
      answer: 0,
      explain: r`Hạt là kết quả của sinh sản hữu tính nên cây con mang đặc điểm của cả bố và mẹ, dễ khác cây mẹ, và phải qua giai đoạn non dài mới ra quả. Ngược lại, gieo hạt dễ làm, hệ số nhân cao, cây có rễ cọc khoẻ.`,
    },
    {
      q: r`Ưu điểm nổi bật của công nghệ tưới nhỏ giọt là`,
      options: [
        r`rửa sạch bụi bám trên lá cây.`,
        r`không cần đầu tư đường ống và thiết bị.`,
        r`tiết kiệm nước, đưa nước và phân bón đến đúng vùng rễ cây.`,
        r`tạo ra mưa nhân tạo làm mát cả khu vườn.`,
      ],
      answer: 2,
      explain: r`Nước được nhỏ chậm ngay tại gốc nên ít bay hơi, ít thấm sâu lãng phí, có thể hoà phân bón vào nước tưới. Nhược điểm là chi phí lắp đặt ban đầu cao và đầu nhỏ giọt dễ tắc. Làm mát và rửa lá là đặc điểm của tưới phun mưa.`,
    },
    // Chăn nuôi (lớp 11)
    {
      q: r`Trong cùng điều kiện nuôi dưỡng và chăm sóc, yếu tố nào quyết định giới hạn năng suất và chất lượng sản phẩm của vật nuôi?`,
      options: [r`Kiểu chuồng nuôi`, r`Giống vật nuôi`, r`Số lần cho ăn trong ngày`, r`Màu sắc của thức ăn`],
      answer: 1,
      explain: r`Giống mang tiềm năng di truyền về năng suất và chất lượng. Nuôi dưỡng, chăm sóc tốt giúp vật nuôi phát huy hết tiềm năng đó nhưng không thể vượt qua giới hạn của giống.`,
    },
    {
      q: r`Ưu điểm của thụ tinh nhân tạo trong chăn nuôi là`,
      options: [
        r`làm cho con cái đẻ quanh năm mà không cần nghỉ.`,
        r`tạo ra đàn con hoàn toàn giống hệt nhau về kiểu gene.`,
        r`khai thác được nhiều hơn những con đực giống tốt và hạn chế bệnh lây qua giao phối.`,
        r`không cần phát hiện thời điểm động dục của con cái.`,
      ],
      answer: 2,
      explain: r`Tinh của một đực giống tốt được pha loãng, bảo quản và phối cho rất nhiều con cái, kể cả ở xa, nên giảm số đực giống phải nuôi và tránh lây bệnh do giao phối trực tiếp. Người nuôi vẫn phải phát hiện đúng lúc con cái động dục để dẫn tinh.`,
    },
    {
      q: r`Ủ chua thức ăn xanh cho trâu, bò dựa trên quá trình nào?`,
      options: [
        r`Phơi khô dưới ánh nắng mặt trời`,
        r`Vi khuẩn hiếu khí phân giải chất xơ khi đống ủ được đảo trộn hằng ngày`,
        r`Nấu chín ở nhiệt độ cao`,
        r`Vi khuẩn lactic lên men trong điều kiện yếm khí`,
      ],
      answer: 3,
      explain: r`Thức ăn xanh được băm nhỏ, nén chặt và che kín. Trong điều kiện không có không khí, vi khuẩn lactic lên men đường thành acid lactic, làm pH giảm, ức chế vi sinh vật gây thối nên thức ăn giữ được lâu.`,
    },
    {
      q: r`Ở nước ta, chuồng nuôi kiểu hở nên xây theo hướng nào để mát về mùa hè và tránh được gió lạnh mùa đông?`,
      options: [r`Hướng nam hoặc đông nam`, r`Hướng bắc`, r`Hướng tây`, r`Hướng đông bắc`],
      answer: 0,
      explain: r`Hướng nam và đông nam đón gió mát mùa hè, tránh gió mùa đông bắc lạnh và tránh nắng chiều gay gắt từ hướng tây.`,
    },
    // Lâm nghiệp (lớp 12)
    {
      q: r`Vườn quốc gia và khu bảo tồn thiên nhiên thuộc loại rừng nào?`,
      options: [r`Rừng sản xuất`, r`Rừng phòng hộ`, r`Rừng đặc dụng`, r`Rừng trồng kinh tế`],
      answer: 2,
      explain: r`Rừng đặc dụng được dùng chủ yếu để bảo tồn hệ sinh thái tự nhiên và nguồn gene sinh vật, nghiên cứu khoa học, bảo vệ di tích và danh lam thắng cảnh. Vườn quốc gia, khu dự trữ thiên nhiên, khu bảo tồn loài và sinh cảnh đều thuộc loại này.`,
    },
    {
      q: r`Đặc điểm nào sau đây đúng với sản xuất lâm nghiệp?`,
      options: [
        r`Đối tượng sản xuất là cây rừng có chu kì sinh trưởng dài`,
        r`Quá trình sản xuất diễn ra chủ yếu trong nhà xưởng`,
        r`Cho thu hoạch sản phẩm chính chỉ sau vài tháng`,
        r`Không phụ thuộc vào điều kiện tự nhiên`,
      ],
      answer: 0,
      explain: r`Cây rừng phải nhiều năm, có loài hàng chục năm, mới cho thu hoạch. Sản xuất lâm nghiệp diễn ra ngoài trời, trên địa bàn rộng, nhiều nơi xa xôi, và phụ thuộc nhiều vào đất, khí hậu, mùa vụ.`,
    },
    {
      q: r`Trong hai, ba năm đầu sau khi trồng rừng, việc làm cỏ và xới đất quanh gốc cây nhằm mục đích chính là`,
      options: [
        r`thu thêm sản phẩm phụ từ cỏ.`,
        r`làm giảm mật độ cây rừng.`,
        r`để cây rừng mau ra hoa, kết quả.`,
        r`giảm cạnh tranh ánh sáng, nước, dinh dưỡng của cỏ dại và làm đất tơi xốp.`,
      ],
      answer: 3,
      explain: r`Cây rừng còn nhỏ dễ bị cỏ dại, dây leo lấn át. Làm cỏ, xới đất, vun gốc giúp cây đủ ánh sáng, đất thoáng và giữ ẩm tốt hơn. Giảm mật độ cây rừng là việc của tỉa thưa, làm sau khi rừng khép tán.`,
    },
    {
      q: r`Khi trồng rừng bằng cây con có bầu, thao tác nào sau đây là đúng?`,
      options: [
        r`Bóp vỡ bầu đất để rễ cây toả ra nhanh hơn`,
        r`Rạch bỏ vỏ bầu, đặt bầu ngay ngắn giữa hố rồi lấp đất và nén chặt`,
        r`Để nguyên vỏ bầu ni lông rồi lấp đất`,
        r`Đặt bầu nằm nghiêng sát miệng hố để cây không bị ngập`,
      ],
      answer: 1,
      explain: r`Vỏ bầu ni lông không phân huỷ nên phải rạch bỏ để rễ phát triển ra ngoài, nhưng không được làm vỡ bầu vì sẽ đứt rễ. Cây được đặt thẳng đứng giữa hố, lấp đất, nén chặt và vun gốc.`,
    },
    {
      q: r`Khi phát hiện một đám cháy rừng mới bùng lên, việc làm đúng trước tiên của người dân là`,
      options: [
        r`quay phim để đăng lên mạng xã hội.`,
        r`chờ đám cháy tự tắt.`,
        r`chặt hạ những cây gỗ lớn để mang về.`,
        r`báo ngay cho kiểm lâm, chính quyền địa phương hoặc lực lượng chữa cháy.`,
      ],
      answer: 3,
      explain: r`Cháy rừng lan rất nhanh, nhất là mùa khô và khi có gió. Báo tin kịp thời để lực lượng chức năng huy động người và phương tiện dập lửa ngay từ đầu là việc quan trọng nhất; bảo vệ rừng là trách nhiệm của toàn dân.`,
    },
    {
      q: r`Trong phương thức khai thác dần, cây rừng được chặt như thế nào?`,
      options: [
        r`Chặt toàn bộ trong vài lần chặt, rừng non tái sinh dưới tán của những cây còn lại`,
        r`Chặt toàn bộ trong một lần chặt`,
        r`Chỉ chặt cây thành thục, không bao giờ chặt hết cây trên khu khai thác`,
        r`Chỉ cắt cành, không chặt thân cây`,
      ],
      answer: 0,
      explain: r`Khai thác dần chặt hết cây trên khu khai thác nhưng chia làm vài lần trong nhiều năm. Những cây chưa chặt che bóng và gieo giống, nên khi chặt lần cuối thì bên dưới đã có lớp cây non. Chặt một lần là khai thác trắng; không bao giờ chặt hết là khai thác chọn.`,
    },
    // Thuỷ sản (lớp 12)
    {
      q: r`Ngoài giá trị kinh tế, hoạt động đánh bắt thuỷ sản xa bờ của ngư dân còn có ý nghĩa nào sau đây?`,
      options: [
        r`Làm tăng độ che phủ rừng ven biển`,
        r`Góp phần khẳng định và bảo vệ chủ quyền biển, đảo`,
        r`Thay thế hoàn toàn nghề nuôi thuỷ sản`,
        r`Làm tăng độ mặn của nước biển`,
      ],
      answer: 1,
      explain: r`Sự hiện diện thường xuyên của tàu cá và ngư dân trên các vùng biển của Tổ quốc góp phần khẳng định chủ quyền, bảo vệ an ninh quốc phòng. Đây là một vai trò quan trọng của ngành thuỷ sản bên cạnh cung cấp thực phẩm, xuất khẩu và tạo việc làm.`,
    },
    {
      q: r`Cá hồi vân và cá tầm được nuôi ở một số vùng núi cao của nước ta vì chúng thuộc nhóm`,
      options: [r`thuỷ sản nước mặn.`, r`thuỷ sản nước ấm.`, r`thuỷ sản nước lạnh.`, r`thuỷ sản nước lợ.`],
      answer: 2,
      explain: r`Cá hồi vân, cá tầm chỉ sống và lớn tốt ở nước mát lạnh quanh năm, nên được nuôi ở những nơi có nguồn nước lạnh như Sa Pa, Lâm Đồng. Phần lớn loài nuôi còn lại (cá tra, rô phi, tôm sú...) thuộc nhóm nước ấm.`,
    },
    {
      q: r`Phần lớn các loài cá nuôi nước ấm ở nước ta sinh trưởng tốt trong khoảng nhiệt độ nước nào?`,
      options: [r`Từ 25 đến 30 °C`, r`Từ 5 đến 10 °C`, r`Từ 12 đến 18 °C`, r`Từ 38 đến 42 °C`],
      answer: 0,
      explain: r`Các loài cá nhiệt đới như rô phi, tra, chép ăn khoẻ, lớn nhanh ở khoảng 25 đến 30 °C. Nước quá lạnh làm cá bỏ ăn, dễ nhiễm bệnh; nước quá nóng làm giảm oxygen hoà tan và cá bị sốc nhiệt.`,
    },
    {
      q: r`Dụng cụ nào sau đây dùng để đo độ trong của nước ao nuôi?`,
      options: [r`Nhiệt kế`, r`Khúc xạ kế`, r`Đĩa Secchi`, r`Máy đo pH`],
      answer: 2,
      explain: r`Đĩa Secchi là đĩa tròn sơn hai màu đen trắng, thả xuống nước đến khi vừa không nhìn thấy nữa; độ sâu đó là độ trong. Khúc xạ kế đo độ mặn, nhiệt kế đo nhiệt độ.`,
    },
    {
      q: r`Hình bên là các giai đoạn phát triển của tôm thẻ chân trắng từ trứng đến hậu ấu trùng (Postlarvae). Giai đoạn X là`,
      figure: LARVAE,
      options: [r`tôm giống.`, r`Zoea.`, r`tôm bố mẹ.`, r`tôm thương phẩm.`],
      answer: 1,
      explain: r`Trứng tôm nở ra ấu trùng Nauplius, tiếp theo là Zoea, rồi Mysis, sau đó thành hậu ấu trùng (Postlarvae). Mỗi lần chuyển giai đoạn, ấu trùng phải lột xác nhiều lần và đổi loại thức ăn.`,
    },
    {
      q: r`Trước khi thả tôm giống xuống ao, người nuôi ngâm túi đựng tôm trong nước ao và cho nước ao vào túi từ từ. Việc này nhằm`,
      options: [
        r`làm tôm đói để ăn khoẻ hơn.`,
        r`diệt mầm bệnh bám trên vỏ tôm.`,
        r`kiểm tra số lượng tôm giống.`,
        r`giúp tôm quen dần với nhiệt độ, độ mặn của ao, tránh bị sốc.`,
      ],
      answer: 3,
      explain: r`Nước trong túi vận chuyển và nước ao thường khác nhau về nhiệt độ, độ mặn, pH. Thay đổi đột ngột làm tôm sốc, yếu và chết nhiều. Thuần hoá từ từ giúp tôm thích nghi, tỉ lệ sống cao hơn.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng về nhu cầu protein trong thức ăn của thuỷ sản?`,
      options: [
        r`Loài ăn thực vật cần nhiều protein hơn loài ăn động vật`,
        r`Giai đoạn con non cần hàm lượng protein cao hơn giai đoạn trưởng thành`,
        r`Mọi loài, mọi giai đoạn đều cần hàm lượng protein như nhau`,
        r`Thuỷ sản không cần protein, chỉ cần tinh bột`,
      ],
      answer: 1,
      explain: r`Con non lớn rất nhanh nên cần thức ăn giàu protein để xây dựng cơ thể; càng lớn nhu cầu này càng giảm. Loài ăn động vật (cá lóc, cá chẽm, tôm) cần thức ăn nhiều protein hơn loài ăn thực vật và ăn tạp.`,
    },
    {
      q: r`Cá tra trong ao bỏ ăn, bơi lờ đờ. Khi mổ cá thấy gan, thận, lách có nhiều đốm trắng nhỏ. Cá mắc bệnh nào sau đây?`,
      options: [r`Bệnh lồi mắt`, r`Bệnh đốm trắng do virus`, r`Bệnh hoại tử thần kinh`, r`Bệnh gan thận mủ`],
      answer: 3,
      explain: r`Bệnh gan thận mủ ở cá tra do vi khuẩn gây ra; dấu hiệu đặc trưng là các đốm mủ trắng trên gan, thận, lách. Bệnh đốm trắng do virus là bệnh của tôm; hoại tử thần kinh gặp ở cá biển; lồi mắt thường gặp ở cá rô phi.`,
    },
    {
      q: r`Nước mắm truyền thống được tạo ra nhờ quá trình nào?`,
      options: [
        r`Chưng cất nước biển`,
        r`Pha muối với nước và phẩm màu`,
        r`Enzyme và vi sinh vật thuỷ phân protein của cá trong điều kiện muối mặn`,
        r`Đun sôi cá tươi trong thời gian ngắn rồi lọc lấy nước`,
      ],
      answer: 2,
      explain: r`Cá được trộn muối và ủ nhiều tháng. Enzyme có trong cá cùng vi sinh vật chịu mặn phân giải protein thành amino acid, tạo nên vị ngọt đạm và mùi đặc trưng. Muối ức chế vi sinh vật gây thối.`,
    },
    {
      q: r`Phương pháp khai thác nào sau đây, nếu dùng ở vùng ven bờ, dễ làm hư hại nền đáy và bắt lẫn nhiều cá con nhất?`,
      options: [r`Lưới kéo đáy`, r`Câu tay`, r`Lồng bẫy`, r`Câu vàng`],
      answer: 0,
      explain: r`Lưới kéo đáy quét sát nền đáy nên cuốn theo hầu hết sinh vật trên đường kéo, kể cả cá con, và phá huỷ nơi ở của sinh vật đáy. Vì vậy nghề này bị cấm hoạt động ở vùng ven bờ. Câu và lồng bẫy có tính chọn lọc cao hơn.`,
    },
  ],

  part2: [
    {
      q: r`Một công ty lâm nghiệp có 20 ha rừng keo sản xuất 7 năm tuổi, trồng trên vùng đồi dốc. Trữ lượng gỗ trung bình là 150 m³/ha. Khi khai thác, 80% trữ lượng trở thành gỗ thương phẩm, bán được với giá 1,2 triệu đồng/m³. Công ty dự định khai thác trắng toàn bộ diện tích trong một đợt.`,
      statements: [
        {
          text: r`Tổng trữ lượng gỗ của khu rừng là 3 000 m³.`,
          answer: true,
          steps: [r`Trữ lượng = trữ lượng trên một hecta × diện tích.`, r`$150 \times 20 = 3\,000$ m³. Phát biểu đúng.`],
        },
        {
          text: r`Doanh thu từ gỗ thương phẩm là 3,6 tỉ đồng.`,
          answer: false,
          steps: [
            r`Gỗ thương phẩm: $80\% \times 3\,000 = 2\,400$ m³.`,
            r`Doanh thu: $2\,400 \times 1{,}2 = 2\,880$ triệu đồng = 2,88 tỉ đồng.`,
            r`3,6 tỉ đồng là kết quả khi tính nhầm trên toàn bộ 3 000 m³. Phát biểu sai.`,
          ],
        },
        {
          text: r`Sau khi khai thác trắng, công ty phải trồng lại rừng ngay trong vụ trồng rừng kế tiếp.`,
          answer: true,
          explain: r`Khai thác trắng làm đất mất hết lớp che phủ. Quy định về khai thác rừng trồng yêu cầu trồng lại rừng ngay trong vụ trồng rừng kế tiếp để đất không bị bỏ trống.`,
        },
        {
          text: r`Trên đất dốc, khai thác trắng cả 20 ha cùng lúc giúp đất được bảo vệ tốt hơn so với khai thác theo từng băng, từng khoảnh.`,
          answer: false,
          explain: r`Chặt trắng diện tích lớn trên đất dốc làm đất trơ trụi, mưa xuống gây xói mòn, sạt lở mạnh. Nên khai thác theo băng hoặc theo đám xen kẽ để luôn có phần rừng giữ đất, rồi trồng lại ngay.`,
        },
      ],
    },
    {
      q: r`Bảng dưới đây ghi chi phí một vụ nuôi cá tra của anh Hùng. Cuối vụ, anh thu được 10 tấn cá và bán với giá 28 000 đồng/kg. Cả vụ anh dùng 14 tấn thức ăn, giá 13 000 đồng/kg. Coi khối lượng cá giống lúc thả là không đáng kể.`,
      table: {
        head: ["Khoản chi", "Số tiền (triệu đồng)"],
        rows: [
          ["Con giống", "30"],
          ["Thức ăn", "182"],
          ["Thuốc, điện, công lao động và chi phí khác", "28"],
        ],
      },
      statements: [
        {
          text: r`Giá thành sản xuất 1 kg cá của vụ nuôi là 28 000 đồng.`,
          answer: false,
          steps: [
            r`Tổng chi phí: $30 + 182 + 28 = 240$ triệu đồng.`,
            r`Sản lượng: 10 tấn = 10 000 kg.`,
            r`Giá thành: $240\,000\,000 : 10\,000 = 24\,000$ đồng/kg.`,
            r`28 000 đồng/kg là giá bán, không phải giá thành. Phát biểu sai.`,
          ],
        },
        {
          text: r`Chi phí thức ăn chiếm hơn 70% tổng chi phí của vụ nuôi.`,
          answer: true,
          steps: [
            r`Tổng chi phí là 240 triệu đồng, trong đó thức ăn 182 triệu đồng.`,
            r`Tỉ lệ: $\dfrac{182}{240} \times 100\% \approx 75{,}8\%$, lớn hơn 70%. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Lợi nhuận của vụ nuôi là 40 triệu đồng.`,
          answer: true,
          steps: [
            r`Doanh thu: $10\,000 \times 28\,000 = 280\,000\,000$ đồng = 280 triệu đồng.`,
            r`Lợi nhuận = doanh thu − tổng chi phí $= 280 - 240 = 40$ triệu đồng. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu vẫn thu 10 tấn cá nhưng hệ số chuyển hoá thức ăn (FCR) giảm còn 1,3 thì anh Hùng tiết kiệm được 13 triệu đồng tiền thức ăn.`,
          answer: true,
          steps: [
            r`FCR hiện tại: $14 : 10 = 1{,}4$.`,
            r`Với FCR 1,3, lượng thức ăn cần: $1{,}3 \times 10 = 13$ tấn, ít hơn 1 tấn = 1 000 kg.`,
            r`Tiền tiết kiệm: $1\,000 \times 13\,000 = 13\,000\,000$ đồng = 13 triệu đồng. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Chị Mai chuẩn bị một ao nuôi tôm rộng 3 000 m². Sau khi tháo cạn và vét bùn, chị bón vôi với lượng 10 kg cho mỗi 100 m² đáy ao. Sau đó chị lấy nước vào ao qua túi lọc đến độ sâu 1,5 m và diệt khuẩn nước bằng chlorine với liều 25 g cho mỗi mét khối nước.`,
      statements: [
        {
          text: r`Lượng vôi chị Mai cần dùng là 300 kg.`,
          answer: true,
          steps: [r`Diện tích ao gấp $3\,000 : 100 = 30$ lần 100 m².`, r`Lượng vôi: $30 \times 10 = 300$ kg. Phát biểu đúng.`],
        },
        {
          text: r`Trong quá trình nuôi, mỗi lần thay 20% lượng nước ao nghĩa là thay 450 m³ nước.`,
          answer: false,
          steps: [
            r`Thể tích nước ao: $3\,000 \times 1{,}5 = 4\,500$ m³.`,
            r`20% lượng nước: $20\% \times 4\,500 = 900$ m³.`,
            r`450 m³ chỉ là 10% lượng nước ao. Phát biểu sai.`,
          ],
        },
        {
          text: r`Lượng chlorine cần dùng để diệt khuẩn nước ao là 112,5 kg.`,
          answer: true,
          steps: [
            r`Thể tích nước ao: $3\,000 \times 1{,}5 = 4\,500$ m³.`,
            r`Lượng chlorine: $4\,500 \times 25 = 112\,500$ g = 112,5 kg. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Chị Mai có thể thả tôm giống ngay sau khi tạt chlorine vì chlorine chỉ diệt vi khuẩn, không ảnh hưởng đến tôm.`,
          answer: false,
          explain: r`Chlorine là chất oxi hoá mạnh, độc với cả tôm. Sau khi diệt khuẩn phải chạy quạt nước, sục khí vài ngày cho chlorine bay hết, rồi gây màu nước và kiểm tra các chỉ tiêu môi trường trước khi thả giống.`,
        },
      ],
    },
    {
      q: r`Ao tôm thẻ chân trắng 30 ngày tuổi của một hộ nuôi có hiện tượng tôm bỏ ăn, dạt vào bờ, trên vỏ đầu ngực có nhiều đốm trắng nhỏ, tôm chết nhanh với số lượng lớn. Mẫu tôm gửi xét nghiệm bằng kĩ thuật PCR cho kết quả dương tính với virus gây bệnh đốm trắng (WSSV).`,
      statements: [
        {
          text: r`Kĩ thuật PCR phát hiện mầm bệnh dựa trên vật chất di truyền của virus có trong mẫu tôm.`,
          answer: true,
          explain: r`PCR nhân lên một đoạn vật chất di truyền đặc trưng của mầm bệnh, nên phát hiện được virus ngay cả khi lượng rất ít, cho kết quả nhanh và chính xác. Kĩ thuật này cũng dùng để kiểm tra tôm giống trước khi thả.`,
        },
        {
          text: r`Trộn kháng sinh liều cao vào thức ăn sẽ tiêu diệt được virus gây bệnh đốm trắng.`,
          answer: false,
          explain: r`Kháng sinh chỉ có tác dụng với vi khuẩn, không diệt được virus. Bệnh đốm trắng chưa có thuốc đặc trị; dùng kháng sinh ở đây vừa vô ích vừa để lại tồn dư và gây kháng thuốc.`,
        },
        {
          text: r`Hộ nuôi nên xả ngay nước ao ra kênh chung để kịp cải tạo ao cho vụ mới.`,
          answer: false,
          explain: r`Nước và tôm bệnh mang virus, xả ra kênh chung sẽ lây bệnh cho cả vùng nuôi. Phải báo cơ quan thú y, giữ nước trong ao, diệt khuẩn bằng hoá chất theo hướng dẫn rồi mới được xả; tôm chết phải thu gom và tiêu huỷ.`,
        },
        {
          text: r`Chọn tôm giống đã xét nghiệm sạch bệnh và diệt cua, còng, tôm tự nhiên khi chuẩn bị ao là các biện pháp phòng bệnh đốm trắng.`,
          answer: true,
          explain: r`Virus đốm trắng lây qua con giống mang mầm bệnh và qua các loài giáp xác hoang dã mang virus (cua, còng, tôm tự nhiên). Giống sạch bệnh, lọc kĩ nước cấp và diệt vật chủ trung gian cắt được các đường lây chính.`,
        },
      ],
    },
  ],
};
