// Đề thi thử tốt nghiệp THPT môn Công nghệ – Nông nghiệp, số 3 (50 phút). Câu hỏi do StudyBuddy tự soạn theo
// cấu trúc đề từ năm 2025 (xem ghi chú đầu de-01.js). Cách viết một đề: xem src/data/README.md.
// Mọi con số ở phần II đã được tính lại bằng script riêng.
const r = String.raw;

const FARM = r`<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg" font-size="13" text-anchor="middle">
<defs><marker id="tt3-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="6" y="40" width="64" height="40" rx="4"/><rect x="94" y="40" width="64" height="40" rx="4"/><rect x="182" y="40" width="64" height="40" rx="4"/><rect x="270" y="40" width="64" height="40" rx="4"/>
<path d="M70 60H92" marker-end="url(#tt3-arrow)"/><path d="M158 60H180" marker-end="url(#tt3-arrow)"/><path d="M246 60H268" marker-end="url(#tt3-arrow)"/>
</g>
<g fill="currentColor"><text x="38" y="58">Nguồn</text><text x="38" y="73">nước</text><text x="126" y="65" font-weight="bold">Ao Y</text><text x="214" y="65">Ao nuôi</text><text x="302" y="58">Ao xử lí</text><text x="302" y="73">nước thải</text></g>
</svg>`;

export default {
  part1: [
    // Trồng trọt (lớp 10)
    {
      q: r`Đất trồng được gọi là có độ phì nhiêu cao khi`,
      options: [
        r`đất có màu đỏ và rất cứng.`,
        r`đất chứa nhiều muối tan.`,
        r`đất cung cấp đủ nước, oxygen, chất dinh dưỡng cho cây, không chứa chất độc hại và cây cho năng suất cao.`,
        r`đất không có vi sinh vật nào sinh sống.`,
      ],
      answer: 2,
      explain: r`Độ phì nhiêu là khả năng của đất cung cấp đồng thời và liên tục nước, chất dinh dưỡng, không khí cho cây, không chứa chất gây hại, giúp cây sinh trưởng tốt và cho năng suất cao. Vi sinh vật có ích là một phần quan trọng làm nên độ phì nhiêu.`,
    },
    {
      q: r`Người ta cho giống lúa A (năng suất cao) lai với giống lúa B (chống chịu rầy nâu tốt), sau đó chọn lọc qua nhiều thế hệ để có giống mới mang cả hai đặc tính. Đây là phương pháp`,
      options: [r`chọn tạo giống bằng phương pháp lai.`, r`nhân giống bằng nuôi cấy mô.`, r`chọn lọc hàng loạt trong một giống.`, r`gây đột biến bằng tia phóng xạ.`],
      answer: 0,
      explain: r`Lai hai giống có đặc tính tốt khác nhau để tổ hợp các đặc tính đó vào con lai, rồi chọn lọc ở các thế hệ sau những cây mang đủ đặc tính mong muốn và ổn định. Nuôi cấy mô chỉ nhân nhanh một giống đã có, không tạo được tổ hợp đặc tính mới.`,
    },
    {
      q: r`Bệnh vàng lá gân xanh là bệnh nguy hiểm trên cây có múi (cam, quýt, bưởi). Bệnh lây lan chủ yếu qua`,
      options: [
        r`nước tưới có nhiều phù sa.`,
        r`phân bón hữu cơ đã ủ hoai.`,
        r`gió mang bào tử nấm từ ruộng lúa.`,
        r`côn trùng môi giới là rầy chổng cánh và cây giống đã nhiễm bệnh.`,
      ],
      answer: 3,
      explain: r`Bệnh do vi khuẩn sống trong mạch dẫn của cây gây ra. Rầy chổng cánh chích hút cây bệnh rồi truyền vi khuẩn sang cây khoẻ; cây giống, mắt ghép lấy từ cây bệnh cũng mang bệnh đi xa. Vì vậy phải dùng cây giống sạch bệnh và quản lí rầy chổng cánh.`,
    },
    {
      q: r`Trong hệ thống tưới tự động cho vườn rau công nghệ cao, cảm biến độ ẩm đất có vai trò gì?`,
      options: [
        r`Làm tăng độ ẩm của đất khi đất khô.`,
        r`Đo độ ẩm của đất và gửi tín hiệu để bộ điều khiển bật hoặc tắt bơm tưới khi cần.`,
        r`Diệt sâu hại trong đất.`,
        r`Thay thế cho phân bón.`,
      ],
      answer: 1,
      explain: r`Cảm biến chỉ đo và báo dữ liệu. Bộ điều khiển so sánh độ ẩm đo được với ngưỡng cài đặt: đất khô dưới ngưỡng thì bật bơm, đủ ẩm thì tắt. Nhờ vậy cây được tưới đúng lúc, đủ lượng, tiết kiệm nước và công lao động.`,
    },
    // Chăn nuôi (lớp 11)
    {
      q: r`Gà được nhốt trong chuồng vào ban đêm, ban ngày thả ra vườn có rào bao quanh để tự kiếm thêm thức ăn và được người nuôi cho ăn bổ sung. Đây là phương thức chăn nuôi`,
      options: [r`chăn thả tự do.`, r`bán chăn thả.`, r`chăn nuôi công nghiệp.`, r`chăn nuôi hữu cơ khép kín.`],
      answer: 1,
      explain: r`Bán chăn thả kết hợp nuôi nhốt và thả trong khu vực có giới hạn, vật nuôi vừa tự kiếm mồi vừa được cho ăn thêm. Chăn thả tự do thì vật nuôi đi lại không giới hạn và tự kiếm ăn là chính; chăn nuôi công nghiệp thì nhốt hoàn toàn trong chuồng.`,
    },
    {
      q: r`Một trại lợn nuôi các lợn đực hậu bị trong cùng điều kiện chuẩn về chuồng trại và thức ăn, theo dõi tốc độ tăng khối lượng, lượng thức ăn tiêu tốn cho 1 kg tăng khối lượng và độ dày mỡ lưng để chọn con tốt nhất làm giống. Đây là phương pháp`,
      options: [r`chọn lọc hàng loạt theo ngoại hình.`, r`lai kinh tế.`, r`cấy truyền phôi.`, r`kiểm tra năng suất.`],
      answer: 3,
      explain: r`Kiểm tra năng suất (kiểm tra cá thể) nuôi các con vật trong cùng điều kiện tiêu chuẩn, đo các chỉ tiêu năng suất rồi so sánh để chọn con tốt nhất. Cách này chính xác hơn chọn lọc hàng loạt chỉ dựa vào ngoại hình và quan sát.`,
    },
    {
      q: r`Một đàn bò có nhiều con sốt cao, chảy nhiều nước dãi, có mụn nước ở miệng, lưỡi, kẽ móng chân và đi khập khiễng. Đàn bò có khả năng cao mắc bệnh nào?`,
      options: [r`Lở mồm long móng`, r`Tụ huyết trùng`, r`Giun đũa`, r`Newcastle`],
      answer: 0,
      explain: r`Mụn nước ở miệng và móng chân, chảy nước dãi, đi khập khiễng là dấu hiệu đặc trưng của bệnh lở mồm long móng, một bệnh do virus, lây rất nhanh ở trâu, bò, lợn. Cần báo ngay cho thú y, cách li con bệnh và tiêm vaccine phòng bệnh cho đàn.`,
    },
    {
      q: r`Sữa tươi thanh trùng được đun nóng ở nhiệt độ dưới $100\,^\circ\mathrm{C}$ trong thời gian ngắn rồi làm lạnh nhanh. Phát biểu nào sau đây đúng về loại sữa này?`,
      options: [
        r`Sữa đã vô trùng hoàn toàn nên để ở nhiệt độ phòng được nhiều tháng.`,
        r`Sữa không còn chút chất dinh dưỡng nào.`,
        r`Phần lớn vi sinh vật gây hại bị tiêu diệt, sữa giữ được hương vị nhưng phải bảo quản lạnh và dùng trong thời gian ngắn.`,
        r`Sữa được làm đông đặc thành sữa chua.`,
      ],
      answer: 2,
      explain: r`Thanh trùng diệt phần lớn vi sinh vật gây bệnh mà ít làm biến đổi hương vị, chất dinh dưỡng. Vì chưa diệt hết vi sinh vật nên sữa phải giữ lạnh và dùng trong vài ngày. Sữa tiệt trùng mới được xử lí ở nhiệt độ trên $100\,^\circ\mathrm{C}$ và để được lâu ở nhiệt độ thường.`,
    },
    // Lâm nghiệp (lớp 12)
    {
      q: r`Trên đất dốc, một số hộ trồng xen cây ăn quả, cây lương thực với cây lâm nghiệp (mô hình nông lâm kết hợp). Lợi ích chính của mô hình này là`,
      options: [
        r`không cần chăm sóc cây trồng.`,
        r`thu hoạch được gỗ lớn ngay trong năm đầu.`,
        r`làm đất dốc bị xói mòn nhanh hơn.`,
        r`vừa có thu nhập ngắn hạn từ cây nông nghiệp, vừa che phủ đất, chống xói mòn và có gỗ về lâu dài.`,
      ],
      answer: 3,
      explain: r`Cây nông nghiệp cho thu hoạch sớm, nuôi sống người trồng rừng trong lúc chờ cây rừng lớn; các tầng cây che phủ, giữ đất, giữ nước trên đất dốc. Mô hình này giúp người dân gắn bó với rừng.`,
    },
    {
      q: r`Ở giai đoạn già cỗi, cây rừng có đặc điểm nào sau đây?`,
      options: [
        r`Sinh trưởng chiều cao nhanh nhất trong đời cây.`,
        r`Ra hoa, quả nhiều nhất và ổn định nhất.`,
        r`Sinh trưởng chậm dần, khả năng ra hoa quả giảm, cây dễ bị sâu bệnh và có thể khô ngọn.`,
        r`Chưa ra hoa lần nào.`,
      ],
      answer: 2,
      explain: r`Đời cây rừng thường chia thành các giai đoạn: non, gần thành thục, thành thục, già cỗi. Ở giai đoạn già cỗi, các hoạt động sống suy giảm: cây lớn rất chậm, ít hoa quả, dễ sâu bệnh, gỗ có thể bị rỗng ruột. Rừng già cỗi cần được khai thác và phục hồi.`,
    },
    {
      q: r`Khi trồng rừng bằng cây con rễ trần (cây không có bầu đất), việc làm nào sau đây là đúng?`,
      options: [
        r`Phơi cây ngoài nắng vài ngày cho rễ cứng lại rồi mới trồng.`,
        r`Giữ ẩm cho bộ rễ trong lúc vận chuyển, trồng ngay vào những ngày râm mát, đất ẩm.`,
        r`Cắt bỏ hết rễ để cây ra rễ mới.`,
        r`Trồng vào giữa mùa khô để rễ không bị thối.`,
      ],
      answer: 1,
      explain: r`Cây con rễ trần không có bầu đất bảo vệ nên rễ rất dễ khô, cây dễ chết. Phải giữ ẩm cho rễ (nhúng hồ đất, bọc ẩm), vận chuyển nhanh và trồng ngay khi trời râm, đất đủ ẩm, thường vào đầu mùa mưa.`,
    },
    {
      q: r`Trong chăm sóc rừng non, việc phát dây leo, cây bụi mọc xâm lấn quanh cây trồng nhằm mục đích chính là`,
      options: [
        r`giảm cạnh tranh về ánh sáng, nước và chất dinh dưỡng, giúp cây trồng sinh trưởng tốt.`,
        r`lấy củi đốt tại chỗ để bón tro cho cây.`,
        r`làm rừng thưa đi để dễ chăn thả gia súc.`,
        r`làm cây trồng ra hoa sớm.`,
      ],
      answer: 0,
      explain: r`Dây leo quấn và đè gãy ngọn cây, cây bụi che bóng và tranh nước, dinh dưỡng với cây trồng. Phát dọn chúng giúp cây rừng non có đủ ánh sáng và dinh dưỡng. Không được đốt thực bì trong rừng vì dễ gây cháy rừng.`,
    },
    {
      q: r`Hành vi nào sau đây bị nghiêm cấm theo quy định về bảo vệ tài nguyên rừng?`,
      options: [
        r`Săn bắt, bẫy động vật hoang dã trái phép trong rừng đặc dụng.`,
        r`Tham gia tuần tra bảo vệ rừng cùng lực lượng kiểm lâm.`,
        r`Trồng cây bản địa ở đất trống đồi núi trọc.`,
        r`Báo cho chính quyền khi phát hiện người chặt phá rừng.`,
      ],
      answer: 0,
      explain: r`Săn bắt, bẫy, buôn bán động vật hoang dã trái phép là hành vi bị nghiêm cấm, đặc biệt trong vườn quốc gia, khu bảo tồn. Ba việc còn lại đều là hành động góp phần bảo vệ và phát triển rừng.`,
    },
    {
      q: r`Gỗ khai thác từ những khu rừng có chứng chỉ quản lí rừng bền vững thường có lợi thế nào?`,
      options: [
        r`Được phép khai thác không giới hạn sản lượng.`,
        r`Không cần trồng lại rừng sau khai thác.`,
        r`Không phải chịu sự quản lí của Nhà nước.`,
        r`Chứng minh được nguồn gốc hợp pháp và cách khai thác có trách nhiệm, nên dễ bán vào các thị trường khó tính với giá cao hơn.`,
      ],
      answer: 3,
      explain: r`Chứng chỉ quản lí rừng bền vững xác nhận khu rừng được quản lí đúng các tiêu chí về kinh tế, môi trường và xã hội. Nhiều thị trường nhập khẩu chỉ mua gỗ có nguồn gốc hợp pháp, rõ ràng. Chủ rừng có chứng chỉ vẫn phải khai thác theo kế hoạch và trồng lại rừng.`,
    },
    // Thuỷ sản (lớp 12)
    {
      q: r`Loài nào sau đây là thuỷ sản nước mặn?`,
      options: [r`Cá tra`, r`Cá chép`, r`Cá bớp`, r`Cá trắm cỏ`],
      answer: 2,
      explain: r`Cá bớp (cá giò) là cá biển, được nuôi lồng ở các vùng biển kín gió. Cá tra, cá chép, cá trắm cỏ là cá nước ngọt.`,
    },
    {
      q: r`Mùa đông ở miền Bắc, nhiệt độ nước ao có lúc xuống thấp. Để cá rô phi không bị rét, người nuôi nên làm gì?`,
      options: [
        r`Tháo bớt nước cho ao cạn để nước nhanh ấm.`,
        r`Tăng mực nước ao, che chắn gió lạnh và giảm lượng thức ăn khi cá ăn kém.`,
        r`Tăng gấp đôi lượng thức ăn để cá chống rét.`,
        r`Thay toàn bộ nước ao mỗi ngày.`,
      ],
      answer: 1,
      explain: r`Cá rô phi là cá nước ấm, chịu lạnh kém. Nước sâu thì nhiệt độ ở tầng đáy ổn định hơn, cá có chỗ tránh rét; che chắn gió bắc giảm mất nhiệt. Khi lạnh cá ăn ít, cho ăn nhiều chỉ thừa thức ăn làm bẩn nước.`,
    },
    {
      q: r`Bộ test nhanh (test kit) thường dùng trong nuôi thuỷ sản hoạt động theo cách nào?`,
      options: [
        r`Cho thuốc thử vào mẫu nước, so màu của mẫu với bảng màu để biết giá trị các chỉ tiêu như pH, ammonia, nitrite, độ kiềm.`,
        r`Thả vào ao để tự diệt tảo độc.`,
        r`Đo cân nặng của tôm, cá trong ao.`,
        r`Phát hiện virus trong cơ thể tôm.`,
      ],
      answer: 0,
      explain: r`Test kit dùng phản ứng tạo màu: thuốc thử phản ứng với chất cần đo, màu đậm nhạt tuỳ theo nồng độ. Người nuôi so với bảng màu để đọc kết quả ngay tại ao. Phát hiện virus phải dùng kĩ thuật xét nghiệm như PCR trong phòng thí nghiệm.`,
    },
    {
      q: r`Hình bên là sơ đồ một hệ thống ao nuôi tôm. Ao Y có vai trò chính là`,
      figure: FARM,
      options: [
        r`nuôi thêm cá để tăng thu nhập.`,
        r`chứa bùn thải lấy từ ao nuôi.`,
        r`ương tôm giống trước khi thả vào ao nuôi.`,
        r`lắng bớt phù sa, xử lí diệt mầm bệnh và địch hại trong nước trước khi cấp vào ao nuôi.`,
      ],
      answer: 3,
      explain: r`Ao Y nằm giữa nguồn nước và ao nuôi nên là ao lắng (ao chứa lắng). Nước được lắng, khử trùng, diệt giáp xác mang mầm bệnh rồi mới cấp vào ao nuôi. Nước thải và bùn từ ao nuôi được đưa sang ao xử lí, không xả thẳng ra môi trường.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng về đặc điểm sinh sản của cá rô phi?`,
      options: [
        r`Cá đẻ trứng trôi theo dòng nước ở sông lớn.`,
        r`Cá chỉ đẻ một lần trong đời.`,
        r`Cá cái ngậm trứng và ấp trứng trong miệng, cá thành thục sớm và đẻ nhiều lần trong năm.`,
        r`Cá phải được tiêm chất kích thích mới đẻ được.`,
      ],
      answer: 2,
      explain: r`Cá rô phi đào tổ ở đáy ao để đẻ, sau khi thụ tinh cá cái ngậm trứng trong miệng để ấp và bảo vệ cá con mới nở. Cá thành thục sớm, tự đẻ trong ao nhiều lần mỗi năm. Đây là lí do người ta nuôi cá rô phi đơn tính đực để cá không đẻ tràn lan.`,
    },
    {
      q: r`Trên bao bì tôm giống có ghi "PL12". Kí hiệu này cho biết`,
      options: [
        r`tôm đã được nuôi 12 tháng.`,
        r`mỗi túi có 12 nghìn con tôm.`,
        r`tôm giống ở giai đoạn hậu ấu trùng, được 12 ngày kể từ khi chuyển sang giai đoạn này.`,
        r`tôm dài 12 cm.`,
      ],
      answer: 2,
      explain: r`PL là viết tắt của Postlarvae (hậu ấu trùng), giai đoạn sau Mysis. Con số đi kèm là số ngày tuổi tính từ khi ấu trùng chuyển sang giai đoạn hậu ấu trùng. Tôm PL12 khoẻ, có hình dạng giống tôm trưởng thành, thường được thả nuôi thương phẩm.`,
    },
    {
      q: r`Trước khi thả tôm giống, nhiều hộ nuôi gửi mẫu tôm đi xét nghiệm bằng kĩ thuật PCR. Mục đích của việc làm này là`,
      options: [
        r`đếm chính xác số tôm trong lô giống.`,
        r`phát hiện tôm giống mang mầm bệnh như virus đốm trắng để không thả giống nhiễm bệnh.`,
        r`làm tôm giống lớn nhanh hơn.`,
        r`xác định giới tính của từng con tôm.`,
      ],
      answer: 1,
      explain: r`PCR là kĩ thuật sinh học phân tử, nhân bản đoạn gene đặc trưng của tác nhân gây bệnh nên phát hiện được mầm bệnh dù tôm chưa có dấu hiệu bệnh. Chọn tôm giống âm tính với các bệnh nguy hiểm là bước phòng bệnh quan trọng đầu tiên.`,
    },
    {
      q: r`Premix vitamin, khoáng và chế phẩm men tiêu hoá trộn vào thức ăn tôm, cá thuộc nhóm thức ăn nào?`,
      options: [r`Thức ăn hỗn hợp hoàn chỉnh`, r`Chất bổ sung`, r`Thức ăn tươi sống`, r`Nguyên liệu giàu năng lượng`],
      answer: 1,
      explain: r`Chất bổ sung được dùng với lượng nhỏ, trộn vào thức ăn chính để bổ sung vitamin, khoáng, men tiêu hoá, vi sinh vật có lợi, giúp con nuôi khoẻ, tăng sức đề kháng và tiêu hoá tốt hơn. Chúng không thay được thức ăn chính.`,
    },
    {
      q: r`Nhiều hộ nuôi tôm áp dụng quy trình nuôi hai giai đoạn: tôm giống được ương trong ao nhỏ có mái che khoảng một tháng rồi mới chuyển sang ao nuôi thương phẩm. Ưu điểm chính của quy trình này là`,
      options: [
        r`tôm nhỏ được chăm sóc trong ao nhỏ dễ kiểm soát nên tỉ lệ sống cao; thời gian tôm ở ao lớn ngắn lại nên nuôi được nhiều vụ hơn trong năm.`,
        r`không cần cho tôm ăn ở giai đoạn đầu.`,
        r`không cần quản lí môi trường ở ao nuôi thương phẩm.`,
        r`tôm không bao giờ mắc bệnh.`,
      ],
      answer: 0,
      explain: r`Ao ương nhỏ, có mái che dễ giữ nhiệt độ, oxygen và độ sạch của nước ổn định, phù hợp với tôm còn yếu. Khi tôm đã khoẻ mới chuyển ra ao lớn, nhờ đó ao lớn được dùng hiệu quả hơn và rủi ro giảm. Tôm vẫn phải được cho ăn, quản lí môi trường và phòng bệnh ở cả hai giai đoạn.`,
    },
    {
      q: r`Tàu cá khai thác xa bờ phải lắp thiết bị giám sát hành trình và giữ kết nối khi hoạt động trên biển. Mục đích chính của quy định này là`,
      options: [
        r`giúp tàu đánh bắt được nhiều cá hơn.`,
        r`thay thế cho việc ghi nhật kí khai thác.`,
        r`giúp tàu đi vào vùng biển nước khác dễ hơn.`,
        r`theo dõi vị trí, hành trình của tàu để chống khai thác bất hợp pháp, không báo cáo, không theo quy định (IUU) và hỗ trợ cứu nạn khi cần.`,
      ],
      answer: 3,
      explain: r`Thiết bị giám sát hành trình cho cơ quan quản lí biết tàu đang ở đâu, có vào vùng cấm hay vùng biển nước ngoài hay không. Đây là một trong các biện pháp chống khai thác IUU, giúp bảo vệ nguồn lợi và uy tín của thuỷ sản Việt Nam. Tàu vẫn phải ghi nhật kí khai thác.`,
    },
  ],

  part2: [
    {
      q: r`Một ban quản lí rừng lập phương án khai thác chọn cho 50 ha rừng tự nhiên sản xuất có trữ lượng gỗ bình quân 120 m³/ha. Theo phương án, lần khai thác này lấy 20% trữ lượng gỗ, chỉ chặt những cây đã thành thục; sau đó rừng được nuôi dưỡng để tự phục hồi. Lượng tăng trưởng trữ lượng của rừng sau khai thác ước tính 2,5 m³/ha mỗi năm.`,
      statements: [
        {
          text: r`Lượng gỗ khai thác lần này là 1 200 m³.`,
          answer: true,
          steps: [r`Tổng trữ lượng: $120 \times 50 = 6\,000$ m³.`, r`Lượng gỗ khai thác: $6\,000 \times 20\% = 1\,200$ m³. Phát biểu đúng.`],
        },
        {
          text: r`Ngay sau khi khai thác, trữ lượng bình quân của rừng còn 96 m³/ha.`,
          answer: true,
          steps: [r`Mỗi hecta khai thác: $120 \times 20\% = 24$ m³.`, r`Trữ lượng còn lại: $120 - 24 = 96$ m³/ha. Phát biểu đúng.`],
        },
        {
          text: r`Sau 10 năm nuôi dưỡng, trữ lượng rừng vẫn chưa trở lại mức trước khi khai thác.`,
          answer: false,
          steps: [
            r`Trữ lượng tăng thêm sau 10 năm: $2{,}5 \times 10 = 25$ m³/ha.`,
            r`Trữ lượng sau 10 năm: $96 + 25 = 121$ m³/ha.`,
            r`$121 > 120$ nên trữ lượng đã vượt mức trước khi khai thác. Phát biểu sai.`,
          ],
        },
        {
          text: r`Sau khai thác chọn, đất rừng bị trống hoàn toàn nên bắt buộc phải trồng lại rừng trên toàn bộ 50 ha.`,
          answer: false,
          explain: r`Khai thác chọn chỉ lấy một phần cây đã thành thục, phần lớn cây vẫn được giữ lại nên đất luôn có rừng che phủ và rừng tự phục hồi bằng tái sinh tự nhiên. Đất trống hoàn toàn là hậu quả của khai thác trắng.`,
        },
      ],
    },
    {
      q: r`Chị Thảo nuôi tôm thẻ chân trắng thâm canh trong ao lót bạt. Số liệu của vụ nuôi được ghi trong bảng. Coi khối lượng tôm tăng thêm bằng sản lượng thu hoạch (vì tôm giống rất nhẹ).`,
      table: {
        head: ["Chỉ tiêu", "Giá trị"],
        rows: [
          ["Diện tích ao", "1 500 m²"],
          ["Mật độ thả", "150 con/m²"],
          ["Tỉ lệ sống", "80%"],
          ["Cỡ tôm khi thu", "50 con/kg"],
          ["Hệ số chuyển hoá thức ăn (FCR)", "1,2"],
          ["Giá thức ăn", "30 000 đồng/kg"],
          ["Giá bán tôm", "120 000 đồng/kg"],
          ["Chi phí khác (giống, điện, thuốc, nhân công...)", "122 triệu đồng"],
        ],
      },
      statements: [
        {
          text: r`Chị Thảo thu được 180 000 con tôm.`,
          answer: true,
          steps: [r`Số tôm thả: $150 \times 1\,500 = 225\,000$ con.`, r`Số tôm thu: $225\,000 \times 80\% = 180\,000$ con. Phát biểu đúng.`],
        },
        {
          text: r`Khối lượng trung bình mỗi con tôm khi thu là 50 g.`,
          answer: false,
          steps: [r`Cỡ 50 con/kg nghĩa là 50 con nặng 1 kg = 1 000 g.`, r`Mỗi con nặng: $1\,000 : 50 = 20$ g, không phải 50 g. Phát biểu sai.`],
        },
        {
          text: r`Lượng thức ăn đã dùng cho cả vụ là 4 320 kg.`,
          answer: true,
          steps: [
            r`Sản lượng: $180\,000 : 50 = 3\,600$ kg.`,
            r`Thức ăn = FCR × khối lượng tăng thêm $= 1{,}2 \times 3\,600 = 4\,320$ kg. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Lợi nhuận của vụ nuôi chưa đến 180 triệu đồng.`,
          answer: false,
          steps: [
            r`Doanh thu: $3\,600 \times 120\,000 = 432\,000\,000$ đồng = 432 triệu đồng.`,
            r`Tiền thức ăn: $4\,320 \times 30\,000 = 129\,600\,000$ đồng = 129,6 triệu đồng.`,
            r`Tổng chi phí: $129{,}6 + 122 = 251{,}6$ triệu đồng.`,
            r`Lợi nhuận: $432 - 251{,}6 = 180{,}4$ triệu đồng, lớn hơn 180 triệu đồng. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Anh Tuấn nuôi tôm ở vùng hay có dịch bệnh đốm trắng. Anh áp dụng các biện pháp an toàn sinh học: quây lưới quanh bờ ao, căng dây chắn chim trên mặt ao, xử lí nước ở ao lắng bằng chlorine, chỉ mua tôm giống đã xét nghiệm PCR âm tính và ghi nhật kí đầy đủ mọi hoạt động của vụ nuôi.`,
      statements: [
        {
          text: r`Nước ao lắng vừa đánh chlorine có thể cấp ngay vào ao nuôi để tiết kiệm thời gian.`,
          answer: false,
          explain: r`Chlorine dư trong nước rất độc với tôm. Sau khi khử trùng phải chờ cho chlorine phân huỷ hết (thường vài ngày, có sục khí), kiểm tra lại rồi mới cấp vào ao nuôi.`,
        },
        {
          text: r`Lưới quây quanh bờ ao giúp ngăn cua, còng và các loài giáp xác hoang dã, vốn có thể mang virus gây bệnh đốm trắng, bò vào ao.`,
          answer: true,
          explain: r`Virus đốm trắng có thể lây qua nhiều loài giáp xác (cua, còng, tôm tạp). Chim cũng có thể mang tôm bệnh từ ao này sang ao khác, vì vậy cần cả lưới chắn bờ và dây chắn chim.`,
        },
        {
          text: r`Nếu tôm vẫn bị bệnh đốm trắng, anh Tuấn nên dùng kháng sinh liều cao để chữa khỏi bệnh.`,
          answer: false,
          explain: r`Bệnh đốm trắng do virus gây ra, kháng sinh không có tác dụng và còn gây tồn dư trong sản phẩm. Khi có dịch phải báo cơ quan thú y, xử lí ao bệnh theo hướng dẫn, không xả nước bệnh ra ngoài.`,
        },
        {
          text: r`Ghi nhật kí đầy đủ giúp truy xuất nguồn gốc sản phẩm và là một yêu cầu của nuôi thuỷ sản theo VietGAP.`,
          answer: true,
          explain: r`Nhật kí ghi lại nguồn giống, thức ăn, thuốc, hoá chất đã dùng, các chỉ tiêu môi trường và sự cố. Khi có vấn đề, người nuôi và người mua có thể truy lại nguyên nhân và nguồn gốc.`,
        },
      ],
    },
    {
      q: r`Một nhà máy chế biến nhận 20 tấn cá tra nguyên liệu để làm cá tra phi lê đông lạnh xuất khẩu. Tỉ lệ thành phẩm phi lê là 35% khối lượng cá nguyên liệu. Phần còn lại là phụ phẩm (đầu, xương, da, mỡ, nội tạng).`,
      statements: [
        {
          text: r`Nhà máy thu được 7 tấn cá phi lê thành phẩm.`,
          answer: true,
          steps: [r`Khối lượng phi lê: $20 \times 35\% = 7$ tấn. Phát biểu đúng.`],
        },
        {
          text: r`Phụ phẩm nặng 13 tấn và nên đem bỏ vì không còn giá trị sử dụng.`,
          answer: false,
          steps: [
            r`Khối lượng phụ phẩm: $20 - 7 = 13$ tấn, con số này đúng.`,
            r`Nhưng phụ phẩm cá tra có giá trị: làm bột cá, dầu cá (mỡ cá), collagen từ da, thức ăn chăn nuôi. Bỏ đi vừa lãng phí vừa gây ô nhiễm. Phát biểu sai.`,
          ],
        },
        {
          text: r`Cá phi lê đông lạnh thành phẩm được bảo quản trong kho ở nhiệt độ từ $0$ đến $4\,^\circ\mathrm{C}$.`,
          answer: false,
          explain: r`Từ 0 đến $4\,^\circ\mathrm{C}$ là nhiệt độ bảo quản lạnh (giữ tươi), chỉ dùng được vài ngày. Sản phẩm đông lạnh được cấp đông nhanh rồi bảo quản ở $-18\,^\circ\mathrm{C}$ hoặc thấp hơn.`,
        },
        {
          text: r`Muốn có 10,5 tấn phi lê thì nhà máy cần 30 tấn cá nguyên liệu.`,
          answer: true,
          steps: [r`Khối lượng nguyên liệu = khối lượng phi lê : tỉ lệ thành phẩm.`, r`$10{,}5 : 35\% = 10{,}5 : 0{,}35 = 30$ tấn. Phát biểu đúng.`],
        },
      ],
    },
  ],
};
