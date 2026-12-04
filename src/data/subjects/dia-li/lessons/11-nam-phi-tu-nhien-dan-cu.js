// Địa lí 11: Cộng hoà Nam Phi, vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội.
export default {
  title: "Cộng hoà Nam Phi: tự nhiên, dân cư và xã hội",
  goals: [
    "Trình bày được vị trí địa lí, phạm vi lãnh thổ của Cộng hoà Nam Phi và ý nghĩa đối với phát triển kinh tế.",
    "Phân tích được thuận lợi, khó khăn của điều kiện tự nhiên, nhất là tài nguyên khoáng sản.",
    "Nêu được đặc điểm dân cư, xã hội và những vấn đề xã hội còn tồn tại.",
    "Tính được mật độ dân số, tỉ lệ dân thành thị, tỉ lệ thất nghiệp.",
  ],
  blocks: [
    { type: "heading", text: "Vị trí địa lí và lãnh thổ" },
    {
      type: "list",
      items: [
        "Cộng hoà Nam Phi nằm ở cực nam châu Phi, diện tích khoảng 1,22 triệu km² (số liệu làm tròn).",
        "Ba mặt giáp biển: phía tây là Đại Tây Dương, phía nam và đông là Ấn Độ Dương. Phía bắc giáp Na-mi-bi-a, Bốt-xoa-na, Dim-ba-bu-ê, Mô-dăm-bích, Ê-xoa-ti-ni; lãnh thổ bao quanh hoàn toàn nước Lê-xô-thô.",
        "Nằm trên tuyến đường biển nối Đại Tây Dương với Ấn Độ Dương, vòng qua mũi Hảo Vọng.",
      ],
    },
    {
      type: "key",
      title: "Ý nghĩa của vị trí",
      text: "Nam Phi là cửa ngõ ra biển của nhiều nước miền nam châu Phi, có nhiều cảng lớn trên tuyến hàng hải quốc tế. Vị trí này thuận lợi cho giao thương với châu Âu, châu Á và châu Mỹ.",
    },
    { type: "heading", text: "Điều kiện tự nhiên" },
    {
      type: "table",
      table: {
        head: ["Yếu tố", "Đặc điểm chính"],
        rows: [
          ["Địa hình", "Phần lớn là cao nguyên rộng lớn ở giữa; rìa cao nguyên là các dãy núi, cao nhất là dãy Đrê-ken-béc ở phía đông; dải đồng bằng ven biển hẹp"],
          ["Khí hậu", "Nằm trong vùng nhiệt đới và cận nhiệt, nhiều nơi khá khô; phía tây khô hạn, có hoang mạc và bán hoang mạc; phía đông mưa nhiều hơn; vùng tây nam (quanh Kếp-tao) có khí hậu cận nhiệt địa trung hải, mưa vào mùa đông"],
          ["Sông ngòi", "Ít sông lớn; sông Ô-ran-giơ chảy ra Đại Tây Dương. Thiếu nước là khó khăn lớn"],
          ["Khoáng sản", "Rất giàu: vàng, kim cương, bạch kim, crôm, man-gan, quặng sắt, than đá, u-ra-ni-um"],
          ["Sinh vật", "Xa-van, đồng cỏ rộng lớn; nhiều động vật hoang dã, nhiều vườn quốc gia"],
        ],
      },
    },
    {
      type: "key",
      title: "Thuận lợi và khó khăn",
      text: "Thuận lợi nổi bật nhất là khoáng sản rất phong phú, có giá trị cao, là cơ sở cho công nghiệp khai khoáng và luyện kim. Đồng cỏ thuận lợi cho chăn nuôi; cảnh quan đẹp cho du lịch. Khó khăn: khí hậu khô ở nhiều vùng, thiếu nước, hạn hán thường xuyên.",
    },
    { type: "heading", text: "Dân cư và xã hội" },
    {
      type: "list",
      items: [
        "Số dân khoảng 62 triệu người (số liệu làm tròn); dân số vẫn tăng, cơ cấu dân số khá trẻ.",
        "Thành phần dân cư đa dạng: người da đen chiếm đa số (khoảng 80%), ngoài ra có người da trắng, người lai, người gốc Á. Nam Phi được gọi là \"quốc gia cầu vồng\" vì đa dạng dân tộc, ngôn ngữ, văn hoá.",
        "Dân cư tập trung ở vùng đông bắc (quanh Giô-han-ne-xbua, Prê-tô-ri-a) và các thành phố ven biển (Kếp-tao, Đuốc-ban). Tỉ lệ dân thành thị khá cao.",
        "Chế độ phân biệt chủng tộc A-pác-thai bị xoá bỏ vào đầu những năm 1990; năm 1994 Nam Phi tổ chức cuộc bầu cử dân chủ đa chủng tộc đầu tiên, ông Nen-xơn Man-đê-la trở thành tổng thống.",
        "Vấn đề xã hội còn lớn: chênh lệch giàu nghèo thuộc loại cao nhất thế giới, tỉ lệ thất nghiệp cao, tội phạm, dịch bệnh (HIV/AIDS).",
        "Nam Phi có ba thủ đô: Prê-tô-ri-a (hành pháp), Kếp-tao (lập pháp), Blum-phôn-tên (tư pháp).",
      ],
    },
    {
      type: "example",
      q: "Cộng hoà Nam Phi có diện tích khoảng 1,22 triệu km² và dân số khoảng 62 triệu người (số liệu làm tròn). Tính mật độ dân số (làm tròn đến hàng đơn vị).",
      steps: [
        "Mật độ dân số = số dân : diện tích.",
        "Cả hai đều tính bằng triệu nên chia thẳng: 62 : 1,22 ≈ 50,8.",
        "Làm tròn: khoảng 51 người/km².",
        "Dân cư không phân bố đều: đông ở vùng đông bắc và các thành phố ven biển, thưa ở vùng khô hạn phía tây.",
      ],
    },
    {
      type: "example",
      q: "Vì sao dân cư Nam Phi tập trung ở vùng đông bắc và các thành phố ven biển, còn phía tây thưa dân?",
      steps: [
        "Vùng đông bắc có nhiều mỏ vàng, kim cương, than; hình thành các trung tâm công nghiệp, tài chính lớn như Giô-han-ne-xbua, thu hút lao động.",
        "Ven biển có cảng (Đuốc-ban, Kếp-tao), khí hậu dễ chịu, giao thương thuận lợi.",
        "Phía tây khí hậu khô hạn, có hoang mạc và bán hoang mạc, thiếu nước nên ít người sống.",
        "Kết luận: dân cư phân bố theo khoáng sản, đô thị, cảng biển và nguồn nước.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Cộng hoà Nam Phi giáp với hai đại dương nào?",
      options: ["Thái Bình Dương và Ấn Độ Dương", "Đại Tây Dương và Ấn Độ Dương", "Đại Tây Dương và Bắc Băng Dương", "Thái Bình Dương và Đại Tây Dương"],
      answer: 1,
      explain: "Phía tây Nam Phi là Đại Tây Dương, phía nam và đông là Ấn Độ Dương.",
    },
    {
      kind: "choice",
      q: "Nhóm khoáng sản nổi bật nhất của Cộng hoà Nam Phi là",
      options: ["dầu mỏ và khí tự nhiên", "bô-xít và thiếc", "muối mỏ và phốt-phát", "vàng, kim cương, bạch kim"],
      answer: 3,
      explain: "Nam Phi nổi tiếng thế giới về vàng, kim cương, bạch kim, crôm. Dầu khí của Nam Phi lại rất ít.",
    },
    {
      kind: "choice",
      q: "Chế độ phân biệt chủng tộc A-pác-thai ở Nam Phi bị xoá bỏ vào khoảng thời gian nào?",
      options: ["Đầu những năm 1960", "Giữa những năm 1970", "Đầu những năm 1990", "Đầu những năm 2010"],
      answer: 2,
      explain: "A-pác-thai bị xoá bỏ đầu những năm 1990; năm 1994 Nam Phi có cuộc bầu cử dân chủ đa chủng tộc đầu tiên.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về tự nhiên, dân cư và xã hội Nam Phi.",
      statements: [
        { text: "Phần lớn lãnh thổ Nam Phi là cao nguyên.", answer: true, explain: "Nam Phi có cao nguyên rộng ở giữa, rìa là núi, ven biển là đồng bằng hẹp." },
        { text: "Phía tây Nam Phi mưa nhiều, rừng rậm phát triển.", answer: false, explain: "Phía tây khô hạn, có hoang mạc và bán hoang mạc; phía đông mưa nhiều hơn." },
        { text: "Người da đen chiếm đa số trong dân số Nam Phi.", answer: true, explain: "Người da đen chiếm khoảng 80% dân số." },
        { text: "Sau khi xoá bỏ A-pác-thai, Nam Phi không còn chênh lệch giàu nghèo.", answer: false, explain: "Chênh lệch giàu nghèo ở Nam Phi vẫn thuộc loại cao nhất thế giới." },
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có lực lượng lao động 24,5 triệu người, trong đó 7,9 triệu người thất nghiệp (số liệu giả định). Tỉ lệ thất nghiệp là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "32,2",
      steps: [
        "Tỉ lệ thất nghiệp = số người thất nghiệp : lực lượng lao động × 100.",
        "7,9 : 24,5 ≈ 0,3224.",
        "Nhân 100 được khoảng 32,24.",
        "Làm tròn: 32,2%.",
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có 62 triệu dân, trong đó 42,16 triệu người sống ở thành thị (số liệu giả định). Tỉ lệ dân thành thị là bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)",
      answer: "68",
      steps: [
        "Tỉ lệ dân thành thị = dân thành thị : tổng số dân × 100.",
        "42,16 : 62 = 0,68.",
        "0,68 × 100 = 68. Đáp số: 68%.",
      ],
    },
  ],
};
