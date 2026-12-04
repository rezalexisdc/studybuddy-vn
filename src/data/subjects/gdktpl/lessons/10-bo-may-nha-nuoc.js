// GDKTPL 10, Chủ đề 9. Hệ thống chính trị nước Cộng hoà xã hội chủ nghĩa Việt Nam: Bộ máy nhà nước: đặc điểm, nguyên tắc tổ chức và hoạt động.
const r = String.raw;

export default {
  title: "Bộ máy nhà nước: đặc điểm, nguyên tắc tổ chức và hoạt động",
  goals: [
    r`Mô tả được cấu trúc bộ máy nhà nước hiện nay theo chức năng và theo cấp: trung ương, cấp tỉnh, cấp xã.`,
    r`Nêu được đặc điểm và năm nguyên tắc tổ chức, hoạt động của bộ máy nhà nước.`,
    r`Nhận ra được nguyên tắc nào đang được thể hiện trong một hoạt động cụ thể của cơ quan nhà nước.`,
  ],
  blocks: [
    { type: "heading", text: "Bộ máy nhà nước là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Bộ máy nhà nước là hệ thống các cơ quan nhà nước từ trung ương đến địa phương, được tổ chức và hoạt động theo những nguyên tắc chung, thống nhất, để thực hiện chức năng, nhiệm vụ của Nhà nước.`,
    },
    {
      type: "text",
      text: r`Có thể hình dung bộ máy nhà nước như một cái cây: Nhân dân là gốc, trao quyền lực qua bầu cử; các nhóm cơ quan là những cành lớn; mỗi cành lại chia từ trung ương xuống địa phương.`,
    },
    { type: "heading", text: "Cấu trúc hiện nay (từ 1/7/2025)" },
    {
      type: "table",
      table: {
        head: ["Nhóm cơ quan", "Trung ương", "Địa phương"],
        rows: [
          ["Cơ quan quyền lực (do Nhân dân bầu)", "Quốc hội", "Hội đồng nhân dân cấp tỉnh, cấp xã"],
          ["Nguyên thủ quốc gia", "Chủ tịch nước", "Không có"],
          ["Cơ quan hành chính", "Chính phủ; các bộ, cơ quan ngang bộ", "Uỷ ban nhân dân cấp tỉnh, cấp xã"],
          ["Cơ quan xét xử", "Toà án nhân dân tối cao", "Toà án nhân dân cấp tỉnh, Toà án nhân dân khu vực (và hệ thống Toà án quân sự)"],
          ["Cơ quan kiểm sát", "Viện kiểm sát nhân dân tối cao", "Viện kiểm sát nhân dân cấp tỉnh, Viện kiểm sát nhân dân khu vực (và hệ thống Viện kiểm sát quân sự)"],
          ["Cơ quan khác do Hiến pháp quy định", "Hội đồng bầu cử quốc gia, Kiểm toán nhà nước", "Không có cấp chính quyền địa phương tương ứng"],
        ],
      },
    },
    {
      type: "text",
      text: r`Nếu em học theo sách cũ: trước 1/7/2025 có ba cấp chính quyền địa phương (tỉnh, huyện, xã), có Toà án và Viện kiểm sát cấp cao, cấp huyện. Từ 1/7/2025, cấp huyện kết thúc hoạt động; Toà án và Viện kiểm sát còn ba cấp: tối cao, cấp tỉnh, khu vực. Cả nước có 34 tỉnh, thành phố trực thuộc trung ương.`,
    },
    { type: "heading", text: "Đặc điểm" },
    {
      type: "list",
      items: [
        r`Mang bản chất của Nhân dân: quyền lực của bộ máy do Nhân dân trao, phục vụ Nhân dân.`,
        r`Quyền lực thống nhất nhưng có phân công: mỗi cơ quan một chức năng (lập pháp, hành pháp, tư pháp), không cơ quan nào làm thay cơ quan khác.`,
        r`Tổ chức chặt chẽ, có thứ bậc từ trung ương đến địa phương; cấp dưới chịu sự lãnh đạo, chỉ đạo của cấp trên trong cùng hệ thống.`,
        r`Hoạt động bằng pháp luật và được bảo đảm bằng sức mạnh cưỡng chế của Nhà nước.`,
      ],
    },
    { type: "heading", text: "Năm nguyên tắc tổ chức và hoạt động" },
    {
      type: "table",
      table: {
        head: ["Nguyên tắc", "Thể hiện ra sao"],
        rows: [
          ["Quyền lực nhà nước thuộc về Nhân dân", "Nhân dân bầu Quốc hội, Hội đồng nhân dân; góp ý dự thảo luật; giám sát cán bộ"],
          ["Đảng lãnh đạo", "Đảng đề ra đường lối; Nhà nước thể chế hoá đường lối thành pháp luật"],
          ["Tập trung dân chủ", "Cơ quan do bầu cử lập ra, quyết định theo đa số; cấp dưới phục tùng cấp trên, địa phương phục tùng trung ương"],
          ["Pháp chế xã hội chủ nghĩa", "Mọi cơ quan, cán bộ đều phải làm đúng Hiến pháp, pháp luật; ai vi phạm cũng bị xử lí"],
          ["Quyền lực thống nhất, có phân công, phối hợp, kiểm soát", "Quốc hội làm luật, Chính phủ thi hành, Toà án xét xử; Quốc hội giám sát Chính phủ; đại biểu chất vấn Bộ trưởng"],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo nhận diện nguyên tắc",
      text: r`Thấy "biểu quyết theo đa số", "cấp dưới chấp hành cấp trên" thì nghĩ đến tập trung dân chủ. Thấy "cán bộ vi phạm bị xử lí như mọi người", "làm đúng luật" thì nghĩ đến pháp chế. Thấy "cơ quan này giám sát, chất vấn, kiểm tra cơ quan kia" thì nghĩ đến kiểm soát quyền lực.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Hội đồng nhân dân là cơ quan quyền lực; Uỷ ban nhân dân là cơ quan hành chính. Hai cơ quan này khác nhau dù cùng ở một địa phương.`,
        r`Đặc khu (ví dụ một số huyện đảo cũ) nay là đơn vị hành chính cấp xã, không phải một cấp thứ ba.`,
        r`Toà án nhân dân khu vực không trùng với địa giới một xã; một Toà án khu vực xét xử cho nhiều xã, phường.`,
      ],
    },
    {
      type: "example",
      q: r`Tại kì họp, một đại biểu Quốc hội chất vấn Bộ trưởng về việc chậm giải ngân vốn xây trường học. Bộ trưởng phải trả lời trước Quốc hội và hứa khắc phục. Hoạt động này thể hiện nguyên tắc nào?`,
      steps: [
        r`Bộ trưởng là thành viên Chính phủ, cơ quan thực hiện quyền hành pháp.`,
        r`Đại biểu Quốc hội, thuộc cơ quan quyền lực nhà nước cao nhất, chất vấn Bộ trưởng: đó là Quốc hội giám sát, kiểm soát hoạt động của cơ quan hành pháp.`,
        r`Hiến pháp quy định quyền lực nhà nước thống nhất, có phân công, phối hợp, kiểm soát giữa các cơ quan.`,
        r`Kết luận: thể hiện nguyên tắc quyền lực nhà nước thống nhất, có sự phân công, phối hợp, kiểm soát.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Từ ngày 1/7/2025, chính quyền địa phương ở nước ta được tổ chức ở những cấp nào?`,
      options: [r`Tỉnh, huyện, xã.`, r`Tỉnh và huyện.`, r`Tỉnh và xã.`, r`Trung ương, tỉnh, huyện, xã.`],
      answer: 2,
      explain: r`Theo Hiến pháp sửa đổi năm 2025 và Luật Tổ chức chính quyền địa phương 2025, chính quyền địa phương có hai cấp: cấp tỉnh (tỉnh, thành phố trực thuộc trung ương) và cấp xã (xã, phường, đặc khu). Cấp huyện kết thúc hoạt động từ 1/7/2025. Trung ương không phải là chính quyền địa phương.`,
    },
    {
      kind: "choice",
      q: r`Uỷ ban Thường vụ Quốc hội lập đoàn giám sát việc Chính phủ thực hiện chính sách hỗ trợ người lao động mất việc. Hoạt động này thể hiện nguyên tắc nào trong tổ chức và hoạt động của bộ máy nhà nước?`,
      options: [
        r`Quyền lực nhà nước thống nhất, có sự phân công, phối hợp, kiểm soát giữa các cơ quan.`,
        r`Nhất nguyên chính trị.`,
        r`Bình đẳng giữa các dân tộc.`,
        r`Thiểu số phục tùng đa số.`,
      ],
      answer: 0,
      steps: [
        r`Một cơ quan của Quốc hội (lập pháp) giám sát việc làm của Chính phủ (hành pháp).`,
        r`Đó là cơ quan này kiểm soát việc thực hiện quyền lực của cơ quan kia.`,
        r`Tình huống không nói đến biểu quyết đa số hay quan hệ giữa các dân tộc.`,
        r`Đáp án: quyền lực thống nhất, có phân công, phối hợp, kiểm soát.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Tháng 7/2026, Uỷ ban nhân dân phường H nhận văn bản chỉ đạo của Uỷ ban nhân dân thành phố về việc kiểm tra an toàn phòng cháy ở các khu nhà trọ. Phường triển khai đúng chỉ đạo. Một cán bộ phường nhận tiền của chủ nhà trọ để bỏ qua vi phạm, bị phát hiện và bị xử lí như mọi người vi phạm khác. Một người dân thắc mắc: "Sao không gửi chỉ đạo qua quận như trước?"`,
      statements: [
        {
          text: r`Phường thực hiện chỉ đạo của thành phố thể hiện nguyên tắc tập trung dân chủ (cấp dưới phục tùng cấp trên).`,
          answer: true,
          explain: r`Trong bộ máy nhà nước, cơ quan hành chính cấp dưới chịu sự chỉ đạo của cơ quan hành chính cấp trên. Đây là vế "tập trung" của nguyên tắc tập trung dân chủ.`,
        },
        {
          text: r`Cán bộ phường nhận tiền bị xử lí như mọi người thể hiện nguyên tắc pháp chế xã hội chủ nghĩa.`,
          answer: true,
          explain: r`Pháp chế xã hội chủ nghĩa đòi hỏi mọi cơ quan, cán bộ phải tuân theo pháp luật; người vi phạm, dù là cán bộ, đều bị xử lí.`,
        },
        {
          text: r`Thắc mắc của người dân cho thấy chỉ đạo phải đi qua quận mới đúng quy định hiện nay.`,
          answer: false,
          explain: r`Từ 1/7/2025 không còn cấp huyện (quận, huyện, thị xã). Uỷ ban nhân dân cấp tỉnh chỉ đạo trực tiếp Uỷ ban nhân dân cấp xã.`,
        },
        {
          text: r`Uỷ ban nhân dân phường H là cơ quan quyền lực nhà nước ở địa phương.`,
          answer: false,
          explain: r`Uỷ ban nhân dân là cơ quan hành chính nhà nước ở địa phương, cơ quan chấp hành của Hội đồng nhân dân. Cơ quan quyền lực nhà nước ở địa phương là Hội đồng nhân dân.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Cơ quan nào sau đây là cơ quan hành chính nhà nước ở địa phương?`,
      options: [
        r`Hội đồng nhân dân tỉnh.`,
        r`Toà án nhân dân khu vực.`,
        r`Viện kiểm sát nhân dân cấp tỉnh.`,
        r`Uỷ ban nhân dân xã.`,
      ],
      answer: 3,
      explain: r`Uỷ ban nhân dân là cơ quan hành chính nhà nước ở địa phương. Hội đồng nhân dân là cơ quan quyền lực nhà nước ở địa phương; Toà án là cơ quan xét xử; Viện kiểm sát thực hành quyền công tố, kiểm sát hoạt động tư pháp.`,
    },
    {
      kind: "choice",
      q: r`Chủ tịch Uỷ ban nhân dân xã X tự ý cho thuê đất công không đúng thẩm quyền, bị cơ quan có thẩm quyền kỉ luật và buộc thu hồi hợp đồng. Việc xử lí này thể hiện nguyên tắc nào?`,
      options: [
        r`Nhất nguyên chính trị.`,
        r`Pháp chế xã hội chủ nghĩa.`,
        r`Thiểu số phục tùng đa số.`,
        r`Bình đẳng giới.`,
      ],
      answer: 1,
      steps: [
        r`Chủ tịch Uỷ ban nhân dân xã đã làm trái quy định về thẩm quyền.`,
        r`Pháp chế xã hội chủ nghĩa đòi hỏi mọi cơ quan, cán bộ nhà nước phải làm đúng Hiến pháp, pháp luật; vi phạm phải bị xử lí.`,
        r`Tình huống không nói đến biểu quyết hay quan hệ giữa các đảng phái.`,
        r`Đáp án: pháp chế xã hội chủ nghĩa.`,
      ],
    },
  ],
};
