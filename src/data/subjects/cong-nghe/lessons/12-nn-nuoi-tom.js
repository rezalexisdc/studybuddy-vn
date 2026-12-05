// Công nghệ 12 (Nông nghiệp), chương 8: Kĩ thuật nuôi tôm thương phẩm (tôm thẻ chân trắng thâm canh trong ao).
const r = String.raw;

export default {
  title: "Kĩ thuật nuôi tôm thương phẩm",
  goals: [
    r`Kể được các bước nuôi tôm thẻ chân trắng thâm canh trong ao theo đúng thứ tự.`,
    r`Giải thích được mục đích của từng việc: xử lí nước, gây màu nước, thuần hoá giống, dùng sàng ăn, quạt nước.`,
    r`Xử lí được tình huống thường gặp khi cho tôm ăn và quản lí ao.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao nuôi tôm khó hơn nuôi cá?" },
    {
      type: "text",
      text: r`Tôm thẻ chân trắng lớn nhanh, sống được ở nước có độ mặn thay đổi rộng và nuôi được với mật độ cao. Nuôi thâm canh nghĩa là thả dày, cho ăn hoàn toàn bằng thức ăn công nghiệp và dùng máy móc để giữ môi trường. Nhưng tôm sống ở đáy ao, rất nhạy cảm với nước bẩn và mầm bệnh. Một ao tôm có thể hỏng chỉ sau vài ngày. Vì vậy mỗi bước dưới đây đều nhằm một việc: giữ nước sạch, ổn định và không cho mầm bệnh vào ao.`,
    },
    {
      type: "key",
      title: "Các bước nuôi tôm thẻ chân trắng thâm canh",
      text: r`Chuẩn bị ao, rồi lấy nước và xử lí nước, rồi gây màu nước, rồi chọn và thả giống, rồi cho ăn và quản lí môi trường, sức khoẻ tôm, cuối cùng là thu hoạch.`,
    },

    { type: "heading", text: "Chuẩn bị ao và nước" },
    {
      type: "list",
      items: [
        r`Chuẩn bị ao: ao nuôi thường là ao đất hoặc ao lót bạt. Sau mỗi vụ phải tháo cạn, dọn sạch chất thải ở đáy. Ao đất thì bón vôi và phơi đáy; ao lót bạt thì cọ rửa và khử trùng bạt. Lắp máy quạt nước hoặc sục khí, rào lưới quanh ao để ngăn cua, còng, chim mang mầm bệnh vào.`,
        r`Lấy nước: nước được lấy vào ao lắng trước, để lắng rồi mới bơm sang ao nuôi qua túi lọc mắt dày. Túi lọc giữ lại trứng và ấu trùng của cá tạp, giáp xác hoang dã.`,
        r`Xử lí nước: diệt mầm bệnh và sinh vật tạp trong nước bằng hoá chất khử trùng được phép dùng (ví dụ chlorine). Sau đó chạy quạt nước và chờ vài ngày cho hoá chất bay hết.`,
        r`Gây màu nước: bổ sung dinh dưỡng và chế phẩm vi sinh để tảo và vi sinh vật có lợi phát triển. Nước lên màu xanh nhạt hoặc vàng nâu là thả giống được.`,
      ],
    },
    {
      type: "key",
      title: "Gây màu nước để làm gì?",
      text: r`Tảo và sinh vật phù du là thức ăn tự nhiên cho tôm nhỏ. Tảo quang hợp tạo oxygen và hấp thụ chất thải có nitrogen. Màu nước che bớt ánh sáng xuống đáy nên rong, tảo đáy không mọc được, tôm cũng ít hoảng sợ. Nước trong vắt nhìn thấy đáy là nước chưa sẵn sàng để thả tôm.`,
    },

    { type: "heading", text: "Chọn và thả giống" },
    {
      type: "list",
      items: [
        r`Mua tôm giống ở cơ sở có uy tín, đã được kiểm dịch, xét nghiệm không mang các mầm bệnh nguy hiểm.`,
        r`Tôm giống thả nuôi thường từ cỡ PL12 trở lên (hậu ấu trùng 12 ngày tuổi). Tôm phải đều cỡ, bơi khoẻ, phản xạ nhanh, ruột đầy thức ăn.`,
        r`Thả với mật độ phù hợp với hệ thống ao và khả năng cấp oxygen. Thả càng dày thì càng phải đầu tư quạt nước, sục khí.`,
        r`Thả lúc sáng sớm hoặc chiều mát. Trước khi thả phải thuần hoá: ngâm túi tôm trong ao cho cân bằng nhiệt độ, rồi cho nước ao vào túi từ từ để tôm quen dần với độ mặn và pH của ao.`,
      ],
    },

    { type: "heading", text: "Cho ăn và quản lí ao" },
    {
      type: "text",
      text: r`Tôm ăn chậm, ăn nhiều lần, nên người nuôi chia thức ăn thành nhiều bữa trong ngày và rải đều khắp ao. Để biết tôm ăn hết hay không, người nuôi dùng sàng ăn (còn gọi là nhá, vó): một khung lưới đặt sát đáy ao, trên có một ít thức ăn. Sau khoảng một đến hai giờ nhấc sàng lên xem.`,
    },
    {
      type: "table",
      table: {
        head: ["Thấy trên sàng ăn", "Hiểu là", "Cách xử lí"],
        rows: [
          ["Hết thức ăn, tôm khoẻ, ruột đầy", "Tôm ăn tốt", "Giữ hoặc tăng nhẹ lượng thức ăn"],
          ["Còn thừa thức ăn", "Cho ăn quá nhiều, hoặc tôm yếu, môi trường xấu", "Giảm thức ăn, kiểm tra tôm và nước"],
          ["Tôm vỏ mềm, đang lột xác nhiều", "Tôm ăn ít trong lúc lột xác", "Giảm thức ăn bữa đó"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Oxygen: chạy quạt nước, sục khí, nhất là ban đêm và lúc gần sáng. Quạt nước còn gom chất thải vào giữa ao để dễ hút ra.`,
        r`Chất thải: hút bùn đáy (xi phông) định kì, thay một phần nước khi cần. Thức ăn thừa và phân tôm phân huỷ sinh ra khí độc như $\mathrm{NH_3}$, $\mathrm{H_2S}$.`,
        r`Theo dõi nước: đo hằng ngày các chỉ tiêu như oxygen hoà tan, pH, nhiệt độ, độ mặn, độ kiềm. Tránh để các chỉ tiêu thay đổi đột ngột, ví dụ sau mưa lớn.`,
        r`Chế phẩm vi sinh: dùng định kì để phân huỷ chất hữu cơ và lấn át vi khuẩn có hại.`,
        r`Sức khoẻ tôm: quan sát tôm hằng ngày bằng sàng ăn và chài mẫu. Khi tôm bệnh, chỉ dùng thuốc được phép và ngừng thuốc đủ thời gian trước khi thu hoạch.`,
      ],
    },

    { type: "heading", text: "Thu hoạch" },
    {
      type: "list",
      items: [
        r`Thu khi tôm đạt cỡ thương phẩm và được giá. Có thể thu tỉa một phần để giảm mật độ, phần còn lại nuôi tiếp cho lớn hơn.`,
        r`Không thu lúc tôm đang lột xác nhiều: tôm vỏ mềm dễ dập nát, bán mất giá.`,
        r`Thu lúc trời mát, làm nhanh. Tôm thu lên được rửa sạch và ướp đá ngay để giữ độ tươi.`,
      ],
    },

    {
      type: "example",
      q: r`Ao tôm thẻ chân trắng đã nuôi được 50 ngày. Hai hôm nay trời mưa lớn. Sáng nay nhấc sàng ăn lên sau bữa cho ăn, người nuôi thấy thức ăn còn thừa khá nhiều, tôm ít vào sàng. Nên làm gì và vì sao?`,
      steps: [
        r`Đọc dấu hiệu: thức ăn thừa trên sàng nghĩa là tôm ăn ít hơn lượng đang cho. Không phải do cho ăn chưa đủ.`,
        r`Tìm nguyên nhân: mưa lớn làm nhiệt độ, độ mặn, pH và độ kiềm của nước ao giảm nhanh. Tôm bị sốc nên bỏ ăn.`,
        r`Việc làm ngay: giảm lượng thức ăn ở các bữa tiếp theo. Thức ăn thừa chìm xuống đáy sẽ phân huỷ, làm bẩn nước và sinh khí độc.`,
        r`Việc tiếp theo: đo lại pH, độ kiềm, độ mặn, oxygen. Chạy quạt nước để xáo trộn nước mưa trên mặt với nước bên dưới, bón vôi nếu pH và độ kiềm xuống thấp. Bắt mẫu tôm xem vỏ, ruột, gan.`,
        r`Kết luận: giảm thức ăn, ổn định lại môi trường nước, theo dõi sàng ăn từng bữa. Khi tôm ăn hết trở lại mới tăng dần lượng thức ăn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mục đích chính của việc gây màu nước trước khi thả tôm giống là`,
      options: [
        r`làm nước đẹp hơn để dễ bán tôm.`,
        r`tạo tảo và sinh vật phù du làm thức ăn tự nhiên, giúp môi trường nước ổn định.`,
        r`diệt toàn bộ vi sinh vật trong ao.`,
        r`làm tăng độ mặn của nước ao.`,
      ],
      answer: 1,
      explain: r`Gây màu nước là nuôi tảo và vi sinh vật có lợi: có thức ăn tự nhiên cho tôm nhỏ, có thêm oxygen, đáy ao không mọc rong. Diệt vi sinh vật là việc của bước khử trùng nước, làm trước đó.`,
    },
    {
      kind: "choice",
      q: r`Thời điểm thả tôm giống phù hợp nhất là`,
      options: [
        r`giữa trưa nắng để tôm quen với nhiệt độ cao.`,
        r`ngay sau khi khử trùng nước bằng chlorine.`,
        r`lúc trời đang mưa lớn để nước mát.`,
        r`sáng sớm hoặc chiều mát, sau khi đã thuần hoá tôm với nước ao.`,
      ],
      answer: 3,
      explain: r`Lúc trời mát nhiệt độ nước ổn định, tôm ít bị sốc. Thả ngay sau khi khử trùng thì hoá chất còn dư sẽ làm chết tôm. Mưa lớn làm độ mặn và pH thay đổi đột ngột, cũng gây sốc.`,
    },
    {
      kind: "choice",
      q: r`Trong ao nuôi tôm, sàng ăn (nhá) được dùng để`,
      options: [
        r`kiểm tra tôm ăn hết hay thừa và quan sát sức khoẻ tôm, từ đó điều chỉnh lượng thức ăn.`,
        r`lọc trứng cá tạp khi lấy nước vào ao.`,
        r`tăng lượng oxygen hoà tan cho đáy ao.`,
        r`thu hoạch toàn bộ tôm trong ao.`,
      ],
      answer: 0,
      explain: r`Sàng ăn là khung lưới đặt sát đáy, có một ít thức ăn. Nhấc lên sau khi cho ăn sẽ biết tôm ăn mạnh hay yếu. Lọc nước là việc của túi lọc, tăng oxygen là việc của quạt nước và sục khí.`,
    },
    {
      kind: "tf",
      q: r`Chị Hoa chuẩn bị một ao lót bạt để nuôi tôm thẻ chân trắng thâm canh. Chị bơm nước từ ao lắng vào ao nuôi qua túi lọc, khử trùng nước bằng chlorine, rồi dự định thả tôm giống PL12 mua ở trại giống đã được kiểm dịch.`,
      statements: [
        {
          text: r`Bơm nước qua túi lọc giúp ngăn trứng, ấu trùng của cá tạp và giáp xác hoang dã vào ao.`,
          answer: true,
          explain: r`Các sinh vật này vừa ăn tôm, tranh thức ăn với tôm, vừa có thể mang mầm bệnh.`,
        },
        {
          text: r`Chị nên thả giống ngay trong ngày khử trùng để mầm bệnh chưa kịp quay lại.`,
          answer: false,
          explain: r`Hoá chất khử trùng còn dư sẽ làm chết tôm giống. Phải chạy quạt nước, chờ hoá chất bay hết rồi gây màu nước, sau đó mới thả.`,
        },
        {
          text: r`Khi nuôi thâm canh với mật độ cao, chị cần chạy quạt nước hoặc sục khí, nhất là ban đêm.`,
          answer: true,
          explain: r`Thả dày thì tôm và vi sinh vật dùng nhiều oxygen. Ban đêm tảo không quang hợp nên oxygen xuống thấp nhất lúc gần sáng.`,
        },
        {
          text: r`Trước khi thả, chỉ cần đổ thẳng tôm giống từ túi xuống ao vì tôm thẻ chân trắng chịu được mọi thay đổi của nước.`,
          answer: false,
          explain: r`Tôm thẻ chân trắng sống được ở khoảng độ mặn rộng nhưng không chịu được thay đổi đột ngột. Phải thuần hoá: cân bằng nhiệt độ, rồi cho nước ao vào túi từ từ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thứ tự nào đúng khi chuẩn bị nước cho một vụ nuôi tôm?`,
      options: [
        r`Gây màu nước, khử trùng nước, lấy nước qua túi lọc, thả giống.`,
        r`Thả giống, lấy nước qua túi lọc, khử trùng nước, gây màu nước.`,
        r`Lấy nước qua túi lọc, khử trùng nước, gây màu nước, thả giống.`,
        r`Khử trùng nước, thả giống, gây màu nước, lấy nước qua túi lọc.`,
      ],
      answer: 2,
      explain: r`Phải có nước đã lọc mới khử trùng. Khử trùng xong, hoá chất bay hết mới gây màu được, vì hoá chất khử trùng diệt cả tảo và vi sinh vật có lợi. Nước lên màu rồi mới thả giống.`,
    },
    {
      kind: "choice",
      q: r`Vì sao không nên thu hoạch khi phần lớn tôm trong ao đang lột xác?`,
      options: [
        r`Vì tôm đang lột xác bơi rất nhanh, không kéo lưới được.`,
        r`Vì tôm vỏ mềm dễ dập nát, chất lượng và giá bán giảm.`,
        r`Vì tôm đang lột xác có độc, không ăn được.`,
        r`Vì lúc đó nước ao không còn oxygen.`,
      ],
      answer: 1,
      explain: r`Tôm vừa lột xác có vỏ mềm, thân yếu, dễ dập khi thu và vận chuyển nên bị ép giá. Tôm lột xác không có độc và việc lột xác không làm nước hết oxygen.`,
    },
  ],
};
