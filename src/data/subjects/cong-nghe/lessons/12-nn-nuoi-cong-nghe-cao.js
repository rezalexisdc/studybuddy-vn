// Công nghệ 12 (Nông nghiệp), chương 8: Công nghệ cao trong nuôi thuỷ sản (hệ thống tuần hoàn RAS, biofloc).
const r = String.raw;

const rasLoop = r`<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="6" y="8" width="156" height="66" rx="6"/>
<rect x="198" y="8" width="156" height="66" rx="6"/>
<rect x="198" y="162" width="156" height="66" rx="6"/>
<rect x="6" y="162" width="156" height="66" rx="6"/>
<line x1="162" y1="41" x2="190" y2="41"/>
<line x1="276" y1="74" x2="276" y2="154"/>
<line x1="198" y1="195" x2="170" y2="195"/>
<line x1="84" y1="162" x2="84" y2="82"/>
</g>
<g fill="currentColor" stroke="none">
<polygon points="198,41 188,36 188,46"/>
<polygon points="276,162 271,152 281,152"/>
<polygon points="162,195 172,190 172,200"/>
<polygon points="84,74 79,84 89,84"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="84" y="29" font-size="13" font-weight="700">1. Bể nuôi</text>
<text x="84" y="47" font-size="12">cá, tôm thải phân,</text>
<text x="84" y="63" font-size="12">ammonia vào nước</text>
<text x="276" y="29" font-size="13" font-weight="700">2. Lọc cơ học</text>
<text x="276" y="47" font-size="12">giữ lại phân,</text>
<text x="276" y="63" font-size="12">thức ăn thừa</text>
<text x="276" y="183" font-size="13" font-weight="700">3. Lọc sinh học</text>
<text x="276" y="201" font-size="12">vi khuẩn chuyển</text>
<text x="276" y="217" font-size="12">ammonia thành nitrate</text>
<text x="84" y="183" font-size="13" font-weight="700">4. Khử trùng</text>
<text x="84" y="201" font-size="12">diệt mầm bệnh,</text>
<text x="84" y="217" font-size="12">sục khí thêm oxygen</text>
<text x="180" y="114" font-size="12">Nước đi theo</text>
<text x="180" y="130" font-size="12">một vòng khép kín</text>
</g>
</svg>`;

export default {
  title: "Công nghệ cao trong nuôi thuỷ sản",
  goals: [
    r`Mô tả được đường đi của nước trong hệ thống nuôi tuần hoàn (RAS) và nhiệm vụ của từng bộ phận.`,
    r`Giải thích được nguyên lí của công nghệ biofloc và vai trò của tỉ lệ C/N.`,
    r`So sánh được ưu điểm, hạn chế của RAS và biofloc để chọn công nghệ cho một tình huống.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần công nghệ cao?" },
    {
      type: "text",
      text: r`Nuôi ao kiểu cũ phải thay nước thường xuyên. Cách này tốn nước, đưa chất thải ra môi trường và dễ mang mầm bệnh từ ngoài vào ao. Khi nuôi mật độ cao, chất độc nhất trong nước là ammonia ($\mathrm{NH_3}$), sinh ra từ phân và thức ăn thừa. Hai công nghệ dưới đây cùng giải quyết một việc: xử lí ammonia ngay trong hệ thống nuôi để gần như không phải thay nước. Mỗi công nghệ làm theo một cách khác nhau.`,
    },

    { type: "heading", text: "Hệ thống nuôi tuần hoàn (RAS)" },
    {
      type: "text",
      text: r`RAS là viết tắt của "Recirculating Aquaculture System". Thuỷ sản được nuôi trong bể, thường đặt trong nhà. Nước từ bể nuôi không xả bỏ mà được bơm qua một chuỗi thiết bị lọc rồi quay về bể.`,
    },
    {
      type: "figure",
      svg: rasLoop,
      caption: r`Vòng tuần hoàn của nước trong hệ thống RAS.`,
    },
    {
      type: "list",
      items: [
        r`Bể nuôi: nơi cá, tôm sống. Nước ra khỏi bể mang theo phân, thức ăn thừa và ammonia.`,
        r`Lọc cơ học: giữ lại chất thải rắn (phân, thức ăn thừa) bằng lưới lọc, trống lọc hoặc bể lắng.`,
        r`Lọc sinh học: vi khuẩn nitrate hoá bám trên giá thể chuyển ammonia độc thành nitrite, rồi thành nitrate ($\mathrm{NO_3^-}$) ít độc hơn nhiều.`,
        r`Khử trùng và điều hoà khí: diệt mầm bệnh bằng đèn tia cực tím (UV) hoặc ozone, đuổi khí $\mathrm{CO_2}$ và bổ sung oxygen. Nước sạch quay về bể nuôi.`,
      ],
    },
    {
      type: "key",
      title: "Nguyên lí của RAS",
      text: r`Nước chảy theo vòng khép kín: bể nuôi, lọc cơ học, lọc sinh học, khử trùng và sục khí, rồi về bể nuôi. Chất thải rắn bị giữ lại ở lọc cơ học. Chất thải hoà tan (ammonia) được vi khuẩn xử lí ở lọc sinh học. Mỗi ngày chỉ cần bổ sung một lượng nước nhỏ.`,
    },

    { type: "heading", text: "Công nghệ biofloc" },
    {
      type: "text",
      text: r`Biofloc không dùng bộ lọc riêng. Việc xử lí chất thải diễn ra ngay trong ao hoặc bể nuôi, nhờ vi khuẩn dị dưỡng. Loại vi khuẩn này cần cả carbon và nitrogen để lớn lên. Trong ao nuôi, nitrogen có sẵn rất nhiều (từ ammonia) nhưng carbon lại thiếu. Người nuôi bổ sung nguồn carbon như rỉ đường, bột ngũ cốc để nâng tỉ lệ C/N của nước lên cao, thường trên 10 : 1. Khi đủ carbon, vi khuẩn dị dưỡng sinh sôi nhanh và hút ammonia để tạo thành protein của chính chúng.`,
    },
    {
      type: "text",
      text: r`Vi khuẩn, tảo, động vật nguyên sinh và các mảnh hữu cơ kết lại thành những hạt nhỏ lơ lửng gọi là floc. Tôm và cá ăn được các hạt này. Như vậy nitrogen trong chất thải quay lại thành thức ăn giàu protein. Hệ thống phải sục khí mạnh và liên tục để hạt floc không lắng xuống đáy và để đủ oxygen cho cả vật nuôi lẫn vi khuẩn.`,
    },
    {
      type: "key",
      title: "Nguyên lí của biofloc",
      text: r`Bổ sung carbon để tăng tỉ lệ C/N. Vi khuẩn dị dưỡng phát triển, chuyển nitrogen thải (ammonia) thành sinh khối vi khuẩn. Sinh khối kết thành hạt floc, vật nuôi ăn lại. Kết quả: nước sạch hơn, ít thay nước, bớt tốn thức ăn.`,
    },

    { type: "heading", text: "So sánh hai công nghệ" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "RAS", "Biofloc"],
        rows: [
          ["Nơi xử lí ammonia", "Bộ lọc sinh học, ngoài bể nuôi", "Ngay trong ao, bể nuôi"],
          ["Vi khuẩn chính", "Vi khuẩn nitrate hoá", "Vi khuẩn dị dưỡng"],
          ["Nước nuôi", "Trong", "Đục vì có hạt floc"],
          ["Chất thải nitrogen", "Thành nitrate trong nước", "Thành hạt floc, vật nuôi ăn lại"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Ưu điểm của RAS: tiết kiệm nước, kiểm soát tốt môi trường và mầm bệnh, nuôi được mật độ cao nên năng suất cao, nuôi được quanh năm, ít xả thải.`,
        r`Hạn chế của RAS: vốn đầu tư lớn, tốn điện, cần người vận hành giỏi. Mất điện là rủi ro lớn nên phải có nguồn điện dự phòng.`,
        r`Ưu điểm của biofloc: ít thay nước, hạt floc là thức ăn bổ sung nên giảm hệ số thức ăn, hạn chế mầm bệnh từ ngoài vào, đầu tư thấp hơn RAS.`,
        r`Hạn chế của biofloc: phải sục khí liên tục nên tốn điện, khó giữ lượng floc ổn định, chỉ hợp với loài chịu được nước đục.`,
      ],
    },
    {
      type: "text",
      text: r`RAS hợp với những loài có giá trị cao và nơi thiếu đất, thiếu nước. Biofloc thường dùng cho tôm thẻ chân trắng và cá rô phi, là những loài ăn được hạt floc. Cả hai công nghệ thường đi kèm cảm biến đo oxygen, pH, nhiệt độ tự động và máy cho ăn tự động.`,
    },

    {
      type: "example",
      q: r`Một ao nuôi tôm thẻ chân trắng theo công nghệ biofloc. Mấy ngày nay người nuôi đo thấy ammonia trong nước tăng dần, hạt floc ít đi. Máy sục khí vẫn chạy bình thường. Nên làm gì và vì sao?`,
      steps: [
        r`Nhớ lại nguyên lí: trong ao biofloc, ammonia được vi khuẩn dị dưỡng hút để tạo sinh khối. Ammonia tăng nghĩa là vi khuẩn này đang hoạt động yếu.`,
        r`Tìm nguyên nhân: sục khí vẫn tốt nên không phải thiếu oxygen. Floc ít đi cho thấy vi khuẩn thiếu carbon, tức tỉ lệ C/N đang thấp.`,
        r`Cách xử lí: bổ sung nguồn carbon (ví dụ rỉ đường) để nâng tỉ lệ C/N. Vi khuẩn dị dưỡng sẽ sinh sôi và hút bớt ammonia.`,
        r`Lưu ý: vi khuẩn sinh sôi dùng thêm nhiều oxygen, nên phải giữ sục khí mạnh. Tạm giảm lượng thức ăn để bớt nguồn nitrogen thải cho đến khi ammonia giảm.`,
        r`Kết luận: bổ sung carbon, duy trì sục khí, giảm thức ăn và tiếp tục đo ammonia, lượng floc hằng ngày.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ thống nuôi tuần hoàn (RAS), nước từ bể nuôi đi qua các bộ phận theo thứ tự nào?`,
      options: [
        r`Lọc sinh học, lọc cơ học, khử trùng và sục khí, về bể nuôi.`,
        r`Lọc cơ học, lọc sinh học, khử trùng và sục khí, về bể nuôi.`,
        r`Khử trùng và sục khí, lọc sinh học, lọc cơ học, về bể nuôi.`,
        r`Lọc cơ học, khử trùng và sục khí, xả ra môi trường.`,
      ],
      answer: 1,
      explain: r`Phải tách chất thải rắn trước (lọc cơ học) để không làm tắc và quá tải bộ lọc sinh học. Sau lọc sinh học, nước được khử trùng, thêm oxygen rồi quay về bể. RAS không xả nước ra môi trường sau mỗi vòng.`,
    },
    {
      kind: "choice",
      q: r`Nhiệm vụ của bộ lọc sinh học trong hệ thống RAS là`,
      options: [
        r`giữ lại phân và thức ăn thừa bằng lưới lọc.`,
        r`diệt mầm bệnh bằng tia cực tím.`,
        r`làm tăng nhiệt độ của nước.`,
        r`dùng vi khuẩn chuyển ammonia độc thành nitrate ít độc hơn.`,
      ],
      answer: 3,
      explain: r`Vi khuẩn nitrate hoá bám trên giá thể chuyển ammonia thành nitrite rồi nitrate. Giữ chất rắn là việc của lọc cơ học, diệt mầm bệnh bằng tia cực tím là việc của khâu khử trùng.`,
    },
    {
      kind: "choice",
      q: r`Trong công nghệ biofloc, người nuôi bổ sung rỉ đường vào ao nhằm`,
      options: [
        r`cung cấp carbon để vi khuẩn dị dưỡng phát triển và hấp thụ nitrogen thải.`,
        r`làm thức ăn chính thay cho thức ăn công nghiệp.`,
        r`diệt vi khuẩn trong nước ao.`,
        r`làm nước ao trong hơn.`,
      ],
      answer: 0,
      explain: r`Rỉ đường là nguồn carbon, giúp nâng tỉ lệ C/N. Vi khuẩn dị dưỡng có đủ carbon sẽ hút ammonia để tạo sinh khối. Rỉ đường không diệt khuẩn, và nước ao biofloc đục hơn chứ không trong hơn.`,
    },
    {
      kind: "tf",
      q: r`Một công ti muốn nuôi cá giá trị cao ở vùng ven thành phố, nơi đất hẹp và nguồn nước sạch hạn chế. Công ti có vốn lớn và đội kĩ thuật tốt. Họ cân nhắc giữa nuôi ao thay nước truyền thống và hệ thống RAS đặt trong nhà.`,
      statements: [
        {
          text: r`RAS phù hợp với điều kiện đất hẹp, ít nước vì nước được lọc và dùng lại.`,
          answer: true,
          explain: r`RAS nuôi mật độ cao trong bể và mỗi ngày chỉ cần bổ sung một lượng nước nhỏ.`,
        },
        {
          text: r`So với nuôi ao truyền thống, RAS có chi phí đầu tư ban đầu thấp hơn.`,
          answer: false,
          explain: r`RAS cần bể, bơm, bộ lọc, thiết bị khử trùng, máy cấp oxygen nên vốn đầu tư lớn hơn nhiều.`,
        },
        {
          text: r`Nuôi trong hệ thống RAS kín giúp kiểm soát mầm bệnh tốt hơn nuôi ao thay nước thường xuyên.`,
          answer: true,
          explain: r`Nước ít lấy từ ngoài vào và được khử trùng trong mỗi vòng tuần hoàn.`,
        },
        {
          text: r`Trong RAS, mất điện vài giờ không ảnh hưởng gì vì nước trong bể vẫn còn nguyên.`,
          answer: false,
          explain: r`Mất điện thì bơm và máy cấp oxygen ngừng. Với mật độ nuôi cao, oxygen cạn rất nhanh và cá có thể chết hàng loạt. Vì vậy RAS phải có nguồn điện dự phòng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Hạn chế chung của cả RAS và biofloc so với nuôi ao truyền thống là`,
      options: [
        r`phải thay nước nhiều hơn.`,
        r`năng suất thấp hơn.`,
        r`tốn điện và đòi hỏi người nuôi có trình độ kĩ thuật cao.`,
        r`không kiểm soát được chất lượng nước.`,
      ],
      answer: 2,
      explain: r`Cả hai công nghệ đều phải chạy máy liên tục (bơm, lọc, sục khí) và cần theo dõi, điều chỉnh chính xác. Đổi lại, chúng ít thay nước, kiểm soát nước tốt và cho năng suất cao hơn nuôi ao truyền thống.`,
    },
    {
      kind: "choice",
      q: r`Vì sao ao nuôi theo công nghệ biofloc phải sục khí mạnh và liên tục?`,
      options: [
        r`Để làm nước ao lạnh đi.`,
        r`Để hạt floc luôn lơ lửng và có đủ oxygen cho vật nuôi lẫn vi khuẩn.`,
        r`Để đuổi hết vi khuẩn ra khỏi ao.`,
        r`Để làm tăng độ mặn của nước.`,
      ],
      answer: 1,
      explain: r`Hạt floc lắng xuống đáy sẽ phân huỷ thiếu oxygen và sinh khí độc. Vi khuẩn dị dưỡng với mật độ dày cũng dùng rất nhiều oxygen. Biofloc cần vi khuẩn chứ không đuổi vi khuẩn đi.`,
    },
  ],
};
