// Công nghệ 12 (Nông nghiệp), chương 8: Nuôi thuỷ sản theo tiêu chuẩn VietGAP.
const r = String.raw;

export default {
  title: "Nuôi thuỷ sản theo tiêu chuẩn VietGAP",
  goals: [
    r`Nêu được VietGAP trong nuôi thuỷ sản là gì và nhằm những mục tiêu nào.`,
    r`Trình bày được lợi ích của VietGAP và các nhóm yêu cầu chính của quy trình nuôi.`,
    r`Nhận ra được việc làm đúng, sai so với VietGAP trong một tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "VietGAP là gì?" },
    {
      type: "text",
      text: r`GAP là viết tắt của "Good Agricultural Practices", nghĩa là thực hành nông nghiệp tốt. VietGAP là bộ quy định thực hành tốt của Việt Nam, do cơ quan quản lí nông nghiệp của Nhà nước ban hành. Trong thuỷ sản, VietGAP là quy phạm thực hành nuôi trồng thuỷ sản tốt: các nguyên tắc và yêu cầu mà cơ sở nuôi phải làm theo, từ lúc chọn địa điểm, chuẩn bị ao, thả giống cho đến khi thu hoạch.`,
    },
    {
      type: "key",
      title: "Mục tiêu của VietGAP trong nuôi thuỷ sản",
      text: r`Bảo đảm an toàn thực phẩm. Bảo đảm an toàn dịch bệnh, tức giữ sức khoẻ cho thuỷ sản nuôi. Bảo vệ môi trường. Bảo đảm an sinh xã hội, tức quyền lợi và an toàn của người lao động và cộng đồng xung quanh. Sản phẩm phải truy xuất được nguồn gốc.`,
    },
    {
      type: "text",
      text: r`VietGAP không bắt buộc với mọi hộ nuôi. Cơ sở nào làm đúng các yêu cầu và được một tổ chức chứng nhận đánh giá đạt thì được cấp giấy chứng nhận VietGAP. Giấy chứng nhận có thời hạn, hết hạn phải được đánh giá lại.`,
    },

    { type: "heading", text: "Lợi ích của nuôi theo VietGAP" },
    {
      type: "table",
      table: {
        head: ["Với ai", "Lợi ích"],
        rows: [
          ["Người nuôi", "Ít rủi ro dịch bệnh, giảm tiền thuốc và hoá chất, sản phẩm dễ bán, được giá, đủ điều kiện vào siêu thị và xuất khẩu"],
          ["Người tiêu dùng", "Sản phẩm an toàn, không tồn dư kháng sinh và hoá chất cấm, biết rõ nguồn gốc"],
          ["Người lao động", "Được tập huấn, có bảo hộ, làm việc trong điều kiện an toàn"],
          ["Môi trường, cộng đồng", "Nước thải và chất thải được xử lí, ít ô nhiễm, ít mâu thuẫn với các hộ xung quanh"],
        ],
      },
    },

    { type: "heading", text: "Các nhóm yêu cầu của quy trình nuôi" },
    {
      type: "text",
      text: r`Có thể nhớ quy trình VietGAP theo đúng trình tự một vụ nuôi. Ở mỗi khâu, cơ sở nuôi phải làm đúng yêu cầu và ghi lại việc đã làm.`,
    },
    {
      type: "list",
      items: [
        r`Địa điểm và cơ sở hạ tầng: nơi nuôi nằm trong vùng được quy hoạch nuôi thuỷ sản, không lấn vào khu bảo tồn, rừng ngập mặn, ít nguy cơ bị ô nhiễm. Có ao lắng, nơi xử lí nước thải, kho riêng cho thức ăn và cho thuốc, hoá chất.`,
        r`Con giống: mua ở cơ sở sản xuất giống đủ điều kiện, có nguồn gốc rõ ràng, đã được kiểm dịch. Thả với mật độ và mùa vụ phù hợp.`,
        r`Thức ăn: dùng thức ăn được phép lưu hành, còn hạn dùng, bảo quản theo hướng dẫn của nhà sản xuất. Cho ăn đúng lượng để không thừa.`,
        r`Thuốc, hoá chất, chế phẩm sinh học: chỉ dùng loại được phép, dùng theo hướng dẫn của cán bộ chuyên môn. Không dùng kháng sinh và hoá chất bị cấm. Ngừng thuốc đủ thời gian quy định trước khi thu hoạch.`,
        r`Quản lí môi trường và sức khoẻ thuỷ sản: theo dõi nước và vật nuôi thường xuyên. Khi có bệnh phải cách li ao, báo cho cơ quan chuyên môn, không xả nước và xác thuỷ sản bệnh ra ngoài.`,
        r`Chất thải: nước thải, bùn thải, rác được thu gom và xử lí đạt quy định trước khi đưa ra môi trường.`,
        r`Thu hoạch: thu đúng thời điểm, sau khi đã hết thời gian ngừng thuốc. Dụng cụ sạch, giữ vệ sinh và giữ lạnh sản phẩm khi vận chuyển.`,
        r`Người lao động: đủ tuổi lao động, được tập huấn, có đồ bảo hộ, nơi làm việc an toàn.`,
        r`Ghi chép, lưu hồ sơ: ghi nhật kí về giống, thức ăn, thuốc, chỉ tiêu môi trường, bệnh, ngày thu và nơi bán. Hồ sơ được lưu lại sau vụ nuôi.`,
      ],
    },
    {
      type: "key",
      title: "Truy xuất nguồn gốc",
      text: r`Truy xuất nguồn gốc là lần ngược được từ sản phẩm đang bán về ao nuôi, vụ nuôi, con giống, thức ăn và thuốc đã dùng. Muốn truy xuất được thì phải có ghi chép và hồ sơ đầy đủ. Khi sản phẩm có vấn đề, hồ sơ giúp tìm đúng nguyên nhân và thu hồi đúng lô hàng.`,
    },

    { type: "heading", text: "VietGAP khác cách nuôi thông thường ở đâu?" },
    {
      type: "table",
      table: {
        head: ["Việc", "Nuôi thông thường", "Nuôi theo VietGAP"],
        rows: [
          ["Con giống", "Mua nơi nào rẻ, tiện", "Có nguồn gốc, đã kiểm dịch"],
          ["Thuốc, hoá chất", "Dùng theo kinh nghiệm", "Chỉ loại được phép, đủ thời gian ngừng thuốc"],
          ["Nước thải, bùn thải", "Thường xả thẳng ra kênh", "Xử lí đạt quy định rồi mới xả"],
          ["Ghi chép", "Ít hoặc không ghi", "Ghi nhật kí, lưu hồ sơ"],
        ],
      },
    },

    {
      type: "example",
      q: r`Một cơ sở nuôi tôm đã được chứng nhận VietGAP. Còn 5 ngày nữa đến ngày thu hoạch thì tôm có dấu hiệu bệnh. Một người quen khuyên: "Cứ trộn kháng sinh vào thức ăn vài hôm rồi thu luôn cho kịp giá, khỏi cần ghi vào sổ". Cơ sở nên làm gì và vì sao?`,
      steps: [
        r`Xét về an toàn thực phẩm: dùng thuốc sát ngày thu thì thuốc chưa kịp đào thải, tôm sẽ tồn dư kháng sinh. Như vậy trái với yêu cầu ngừng thuốc đủ thời gian trước khi thu hoạch.`,
        r`Xét về việc dùng thuốc: VietGAP chỉ cho dùng thuốc được phép và theo hướng dẫn của cán bộ chuyên môn, không tự ý dùng theo lời mách.`,
        r`Xét về hồ sơ: không ghi sổ thì không truy xuất được nguồn gốc. Khi lô tôm bị phát hiện tồn dư, cơ sở không chứng minh được gì và có thể mất chứng nhận.`,
        r`Việc nên làm: báo cán bộ chuyên môn để xác định bệnh. Nếu tôm đã đạt cỡ và chưa dùng thuốc thì có thể thu sớm. Nếu buộc phải dùng thuốc thì dùng loại được phép, ghi vào nhật kí và lùi ngày thu cho đủ thời gian ngừng thuốc.`,
        r`Kết luận: không làm theo lời khuyên. Giữ đúng ba việc: thuốc được phép, đủ thời gian ngừng thuốc, ghi chép đầy đủ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nội dung nào sau đây KHÔNG phải là mục tiêu của VietGAP trong nuôi thuỷ sản?`,
      options: [
        r`Bảo đảm an toàn thực phẩm.`,
        r`Bảo vệ môi trường.`,
        r`Bảo đảm an sinh xã hội cho người lao động.`,
        r`Thả nuôi với mật độ cao nhất có thể để đạt sản lượng tối đa.`,
      ],
      answer: 3,
      explain: r`VietGAP hướng đến an toàn thực phẩm, an toàn dịch bệnh, bảo vệ môi trường, an sinh xã hội và truy xuất nguồn gốc. VietGAP yêu cầu thả với mật độ phù hợp, không chạy theo mật độ cao nhất.`,
    },
    {
      kind: "choice",
      q: r`Trong nuôi thuỷ sản theo VietGAP, việc ghi nhật kí và lưu hồ sơ nhằm mục đích chính là`,
      options: [
        r`làm tăng tốc độ lớn của thuỷ sản.`,
        r`truy xuất được nguồn gốc sản phẩm và tìm nguyên nhân khi có sự cố.`,
        r`thay cho việc kiểm tra môi trường nước.`,
        r`giảm lượng thức ăn phải dùng.`,
      ],
      answer: 1,
      explain: r`Hồ sơ cho biết lô sản phẩm đến từ ao nào, dùng giống, thức ăn, thuốc gì. Ghi chép không thay được việc đo đạc môi trường mà chính là nơi ghi lại kết quả đo.`,
    },
    {
      kind: "choice",
      q: r`Theo VietGAP, con giống thuỷ sản thả nuôi phải`,
      options: [
        r`có nguồn gốc rõ ràng, từ cơ sở sản xuất giống đủ điều kiện và đã được kiểm dịch.`,
        r`được đánh bắt từ tự nhiên để khoẻ hơn giống nhân tạo.`,
        r`là giống rẻ nhất trên thị trường để giảm chi phí.`,
        r`được trộn kháng sinh phòng bệnh ngay từ ngày đầu.`,
      ],
      answer: 0,
      explain: r`Giống rõ nguồn gốc và đã kiểm dịch thì ít mang mầm bệnh và truy xuất được. Giá rẻ hay bắt từ tự nhiên không phải là yêu cầu của VietGAP, còn dùng kháng sinh phòng bệnh tràn lan thì trái với quy định về dùng thuốc.`,
    },
    {
      kind: "tf",
      q: r`Một hợp tác xã nuôi cá tra đăng kí chứng nhận VietGAP. Hợp tác xã mua giống ở trại có giấy kiểm dịch, để thức ăn và hoá chất chung một kho cho tiện, ghi nhật kí cho ăn và dùng thuốc hằng ngày, bùn đáy ao sau vụ nuôi được bơm thẳng ra sông.`,
      statements: [
        {
          text: r`Việc mua giống ở trại có giấy kiểm dịch phù hợp với yêu cầu của VietGAP.`,
          answer: true,
          explain: r`VietGAP yêu cầu giống có nguồn gốc rõ ràng và đã được kiểm dịch.`,
        },
        {
          text: r`Để thức ăn và hoá chất chung một kho là đúng yêu cầu vì dễ quản lí.`,
          answer: false,
          explain: r`Thức ăn phải để riêng với thuốc và hoá chất để không bị nhiễm bẩn, nhiễm độc.`,
        },
        {
          text: r`Nhật kí cho ăn và dùng thuốc là một phần hồ sơ giúp truy xuất nguồn gốc sản phẩm.`,
          answer: true,
          explain: r`Từ nhật kí có thể biết lô cá đã ăn gì, dùng thuốc gì, vào ngày nào.`,
        },
        {
          text: r`Bơm thẳng bùn đáy ao ra sông không vi phạm VietGAP vì bùn là chất thải tự nhiên.`,
          answer: false,
          explain: r`Bùn đáy ao chứa nhiều chất hữu cơ và có thể có mầm bệnh. VietGAP yêu cầu thu gom, xử lí chất thải đạt quy định trước khi đưa ra môi trường.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao VietGAP yêu cầu ngừng dùng thuốc một thời gian trước khi thu hoạch?`,
      options: [
        r`Để thuỷ sản ăn nhiều hơn trước khi thu.`,
        r`Để tiết kiệm tiền mua thuốc.`,
        r`Để thuốc kịp đào thải, sản phẩm không còn tồn dư thuốc vượt mức cho phép.`,
        r`Để nước ao trong hơn, dễ kéo lưới.`,
      ],
      answer: 2,
      explain: r`Thuốc cần thời gian để được đào thải khỏi cơ thể vật nuôi. Thu hoạch quá sớm thì sản phẩm còn tồn dư thuốc, không an toàn cho người ăn và không xuất khẩu được. Đây là yêu cầu về an toàn thực phẩm, không phải để tiết kiệm.`,
    },
    {
      kind: "choice",
      q: r`Lợi ích trực tiếp của sản phẩm thuỷ sản đạt VietGAP đối với người tiêu dùng là`,
      options: [
        r`sản phẩm an toàn và biết rõ nguồn gốc.`,
        r`sản phẩm luôn rẻ hơn sản phẩm thông thường.`,
        r`sản phẩm không cần nấu chín trước khi ăn.`,
        r`sản phẩm để được lâu mà không cần bảo quản lạnh.`,
      ],
      answer: 0,
      explain: r`VietGAP kiểm soát thuốc, hoá chất và có hồ sơ truy xuất nên người mua yên tâm về độ an toàn và nguồn gốc. Chứng nhận này không nói gì về giá rẻ, không thay cho việc nấu chín hay bảo quản.`,
    },
  ],
};
