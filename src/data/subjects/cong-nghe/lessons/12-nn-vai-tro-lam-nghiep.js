// Công nghệ 12 (Nông nghiệp), chương 1: Vai trò và triển vọng của lâm nghiệp.
const r = String.raw;

export default {
  title: "Vai trò và triển vọng của lâm nghiệp",
  goals: [
    r`Trình bày được vai trò của rừng và của lâm nghiệp đối với môi trường, kinh tế và đời sống.`,
    r`Phân biệt được ba loại rừng theo Luật Lâm nghiệp 2017: rừng đặc dụng, rừng phòng hộ, rừng sản xuất.`,
    r`Nêu được triển vọng phát triển của lâm nghiệp Việt Nam.`,
  ],
  blocks: [
    { type: "heading", text: "Lâm nghiệp là gì?" },
    {
      type: "text",
      text: r`Lâm nghiệp là ngành kinh tế - kĩ thuật gồm các việc quản lí, bảo vệ, phát triển và sử dụng rừng, cùng với chế biến và buôn bán lâm sản. Đối tượng của lâm nghiệp là rừng: một hệ sinh thái có cây gỗ, tre nứa là thành phần chính, sống chung với nhiều loài thực vật, động vật, vi sinh vật, đất và khí hậu của nơi đó.`,
    },
    {
      type: "text",
      text: r`Khác với lúa hay rau, cây rừng sống rất lâu. Một khu rừng trồng sản xuất cũng cần nhiều năm mới khai thác được, còn rừng tự nhiên cần hàng chục, hàng trăm năm để hình thành. Vì vậy mất rừng thì rất lâu mới lấy lại được.`,
    },

    { type: "heading", text: "Vai trò của rừng và lâm nghiệp" },
    {
      type: "table",
      table: {
        head: ["Mặt", "Vai trò"],
        rows: [
          ["Môi trường", "Quang hợp hấp thụ carbon dioxide, thải oxygen; điều hoà nhiệt độ, độ ẩm; làm sạch không khí"],
          ["Đất và nước", "Giữ nước, điều tiết dòng chảy, giảm lũ quét và sạt lở; chống xói mòn; chắn gió, chắn cát bay, chắn sóng ven biển"],
          ["Sinh học", "Là nơi sống của rất nhiều loài động vật, thực vật; giữ gìn đa dạng sinh học và nguồn gen quý"],
          ["Kinh tế", "Cung cấp gỗ, tre nứa, lâm sản ngoài gỗ (song mây, dược liệu, nấm, mật ong...) cho xây dựng, công nghiệp, xuất khẩu"],
          ["Xã hội", "Tạo việc làm và thu nhập cho người dân miền núi; là nơi du lịch sinh thái, nghiên cứu, gắn với văn hoá nhiều dân tộc"],
          ["Quốc phòng", "Rừng biên giới, ven biển góp phần bảo vệ an ninh, quốc phòng"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Rừng vừa bảo vệ môi trường sống (khí hậu, đất, nước, đa dạng sinh học) vừa là nguồn lâm sản và sinh kế. Hai vai trò này phải đi cùng nhau: khai thác phải đi đôi với bảo vệ và trồng lại.`,
    },

    { type: "heading", text: "Ba loại rừng theo Luật Lâm nghiệp 2017" },
    {
      type: "text",
      text: r`Luật Lâm nghiệp năm 2017 chia rừng theo mục đích sử dụng chủ yếu thành ba loại. Mỗi loại có cách quản lí và mức khai thác khác nhau.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại rừng", "Mục đích chủ yếu", "Ví dụ"],
        rows: [
          ["Rừng đặc dụng", "Bảo tồn hệ sinh thái rừng, nguồn gen, đa dạng sinh học; nghiên cứu khoa học; bảo vệ di tích, danh lam thắng cảnh; du lịch sinh thái", "Vườn quốc gia, khu dự trữ thiên nhiên, khu bảo tồn loài - sinh cảnh, rừng nghiên cứu thực nghiệm"],
          ["Rừng phòng hộ", "Bảo vệ nguồn nước, bảo vệ đất, chống xói mòn, sạt lở, lũ quét; chắn gió, cát bay, sóng; điều hoà khí hậu", "Rừng phòng hộ đầu nguồn, rừng chắn gió chắn cát, rừng chắn sóng lấn biển, rừng phòng hộ biên giới"],
          ["Rừng sản xuất", "Cung cấp lâm sản (gỗ, lâm sản ngoài gỗ), kết hợp bảo vệ môi trường và kinh doanh dịch vụ", "Rừng trồng keo, bạch đàn, thông lấy gỗ, nhựa; rừng tre luồng"],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo phân biệt",
      text: r`Hỏi "rừng này để làm gì là chính?". Để giữ loài, giữ cảnh quan, nghiên cứu: đặc dụng. Để che chắn, giữ đất giữ nước: phòng hộ. Để lấy gỗ, lâm sản: sản xuất.`,
    },

    { type: "heading", text: "Triển vọng của lâm nghiệp" },
    {
      type: "list",
      items: [
        r`Quản lí rừng bền vững: khai thác vừa phải, trồng lại sau khai thác, giữ rừng tự nhiên. Nhiều khu rừng trồng được cấp chứng chỉ quản lí rừng bền vững nên gỗ dễ bán ra nước ngoài hơn.`,
        r`Trồng rừng gỗ lớn thay cho chỉ trồng gỗ nhỏ chu kì ngắn, để có gỗ tốt cho chế biến đồ gỗ, tăng giá trị trên mỗi héc-ta.`,
        r`Chế biến gỗ và lâm sản là ngành xuất khẩu quan trọng của Việt Nam, cần nguồn gỗ hợp pháp từ rừng trồng trong nước.`,
        r`Chi trả dịch vụ môi trường rừng: các đơn vị hưởng lợi từ rừng (nhà máy thuỷ điện, nhà máy nước, du lịch...) trả tiền cho người bảo vệ rừng. Ngoài ra rừng còn có thể đem lại thu nhập từ tín chỉ carbon.`,
        r`Ứng dụng công nghệ: giống mới bằng nuôi cấy mô, ảnh vệ tinh và thiết bị bay không người lái để theo dõi rừng, cảnh báo cháy rừng.`,
        r`Phát triển lâm sản ngoài gỗ và du lịch sinh thái, giúp người dân sống gần rừng có thu nhập mà không phải phá rừng.`,
      ],
    },

    {
      type: "example",
      q: r`Xếp mỗi khu rừng sau vào đúng loại rừng: (1) dải rừng phi lao trồng ven biển miền Trung để chắn cát bay; (2) một vườn quốc gia có nhiều loài thú quý hiếm; (3) rừng keo của một công ty trồng để bán gỗ cho nhà máy giấy; (4) rừng trên núi cao quanh hồ chứa của nhà máy thuỷ điện.`,
      steps: [
        r`Cách làm: với mỗi khu rừng, tìm mục đích chủ yếu của nó.`,
        r`(1) Chắn cát bay, bảo vệ đồng ruộng và làng ven biển: rừng phòng hộ (chắn gió, chắn cát).`,
        r`(2) Bảo tồn các loài quý hiếm, hệ sinh thái: rừng đặc dụng.`,
        r`(3) Trồng để lấy gỗ bán: rừng sản xuất.`,
        r`(4) Giữ nước, chống xói mòn cho lòng hồ: rừng phòng hộ đầu nguồn.`,
        r`Kết luận: (1) và (4) là rừng phòng hộ, (2) là rừng đặc dụng, (3) là rừng sản xuất.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Luật Lâm nghiệp 2017, rừng được chia thành ba loại dựa vào`,
      options: [
        r`độ tuổi của cây rừng.`,
        r`mục đích sử dụng chủ yếu.`,
        r`nguồn gốc rừng là tự nhiên hay trồng.`,
        r`độ cao so với mặt nước biển.`,
      ],
      answer: 1,
      explain: r`Luật chia rừng theo mục đích sử dụng chủ yếu: rừng đặc dụng, rừng phòng hộ, rừng sản xuất. Nguồn gốc (tự nhiên hay trồng) là một cách phân loại khác, không phải căn cứ chia ba loại này.`,
    },
    {
      kind: "choice",
      q: r`Rừng ngập mặn được trồng dọc đê biển để chắn sóng, bảo vệ đê thuộc loại rừng nào?`,
      options: [r`Rừng sản xuất.`, r`Rừng đặc dụng.`, r`Rừng nghiên cứu.`, r`Rừng phòng hộ.`],
      answer: 3,
      explain: r`Mục đích chủ yếu là chắn sóng, bảo vệ đê và vùng ven biển, nên đây là rừng phòng hộ chắn sóng, lấn biển.`,
    },
    {
      kind: "choice",
      q: r`Vai trò nào sau đây là vai trò kinh tế của rừng?`,
      options: [
        r`Cung cấp gỗ và lâm sản ngoài gỗ như song mây, dược liệu, mật ong.`,
        r`Điều hoà nhiệt độ và độ ẩm không khí.`,
        r`Giảm lũ quét và sạt lở đất.`,
        r`Bảo tồn nguồn gen quý hiếm.`,
      ],
      answer: 0,
      explain: r`Cung cấp lâm sản là vai trò kinh tế. Điều hoà khí hậu và giảm lũ là vai trò môi trường; bảo tồn nguồn gen là vai trò về đa dạng sinh học.`,
    },
    {
      kind: "tf",
      q: r`Khi bàn về lâm nghiệp ở địa phương, một nhóm học sinh đưa ra các ý sau.`,
      statements: [
        {
          text: r`Vườn quốc gia thuộc loại rừng đặc dụng.`,
          answer: true,
          explain: r`Vườn quốc gia dùng để bảo tồn hệ sinh thái, loài và nguồn gen, nên thuộc rừng đặc dụng.`,
        },
        {
          text: r`Rừng sản xuất chỉ có vai trò kinh tế, không góp phần bảo vệ môi trường.`,
          answer: false,
          explain: r`Rừng sản xuất chủ yếu để lấy lâm sản, nhưng khi còn cây thì vẫn che phủ đất, giữ nước, hấp thụ carbon dioxide.`,
        },
        {
          text: r`Nhà máy thuỷ điện trả tiền cho người bảo vệ rừng đầu nguồn là một hình thức chi trả dịch vụ môi trường rừng.`,
          answer: true,
          explain: r`Rừng đầu nguồn giữ nước, giảm bồi lắng lòng hồ, nên nhà máy thuỷ điện hưởng lợi và trả tiền cho việc bảo vệ rừng.`,
        },
        {
          text: r`Rừng tự nhiên bị chặt hết có thể phục hồi như cũ chỉ sau một hai năm.`,
          answer: false,
          explain: r`Cây rừng sống lâu, sinh trưởng chậm. Rừng tự nhiên cần hàng chục đến hàng trăm năm mới hình thành lại được.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Hướng nào sau đây giúp lâm nghiệp phát triển bền vững?`,
      options: [
        r`Chặt rừng tự nhiên để lấy đất trồng cây ngắn ngày.`,
        r`Khai thác càng nhiều gỗ càng tốt khi giá gỗ cao.`,
        r`Trồng rừng gỗ lớn, khai thác đi đôi với trồng lại và có chứng chỉ quản lí rừng bền vững.`,
        r`Chỉ trồng một loài cây mọc nhanh trên mọi loại đất.`,
      ],
      answer: 2,
      explain: r`Phát triển bền vững là vừa có lâm sản vừa giữ được rừng lâu dài. Phá rừng tự nhiên, khai thác quá mức hay trồng một loài ở mọi nơi đều làm rừng và đất suy thoái.`,
    },
  ],
};
