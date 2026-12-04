// GDKTPL 10, Nền kinh tế và các chủ thể của nền kinh tế: Các hoạt động kinh tế cơ bản trong đời sống xã hội.
const r = String.raw;

export default {
  title: "Các hoạt động kinh tế cơ bản trong đời sống xã hội",
  goals: [
    r`Nêu được các hoạt động kinh tế cơ bản: sản xuất, phân phối - trao đổi, tiêu dùng.`,
    r`Giải thích được vai trò của từng hoạt động trong đời sống xã hội.`,
    r`Phân tích được mối quan hệ giữa sản xuất với phân phối - trao đổi và tiêu dùng qua tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Ba hoạt động kinh tế cơ bản" },
    {
      type: "text",
      text: r`Mỗi ngày em ăn cơm, mặc áo, đi xe buýt. Để có những thứ đó, xã hội phải làm ra sản phẩm, đưa sản phẩm đến tay người cần, rồi người ta dùng nó. Đó chính là ba hoạt động kinh tế cơ bản: sản xuất, phân phối - trao đổi và tiêu dùng.`,
    },
    {
      type: "key",
      title: "Hoạt động sản xuất",
      text: r`Là hoạt động con người dùng công cụ lao động tác động vào tự nhiên, biến đổi các yếu tố tự nhiên, tạo ra sản phẩm (hàng hoá, dịch vụ) đáp ứng nhu cầu của con người và xã hội. Đây là hoạt động cơ bản nhất, giữ vai trò quyết định.`,
    },
    {
      type: "list",
      items: [
        r`Sản xuất tạo ra của cải vật chất, nuôi sống con người và xã hội. Không có sản xuất thì không có gì để phân phối, trao đổi hay tiêu dùng.`,
        r`Sản xuất quyết định quy mô, cơ cấu và chất lượng của sản phẩm đem phân phối, trao đổi, tiêu dùng.`,
        r`Ví dụ: nông dân trồng lúa, công nhân may áo, kĩ sư viết phần mềm, giáo viên dạy học (sản xuất dịch vụ).`,
      ],
    },
    {
      type: "key",
      title: "Hoạt động phân phối - trao đổi",
      text: r`Phân phối là phân chia các yếu tố sản xuất (đất đai, vốn, máy móc, sức lao động) cho các ngành, các đơn vị sản xuất, và phân chia kết quả sản xuất (sản phẩm, thu nhập) cho các chủ thể. Trao đổi là hoạt động đưa sản phẩm đến tay người tiêu dùng, chủ yếu qua mua bán.`,
    },
    {
      type: "list",
      items: [
        r`Phân phối - trao đổi là cầu nối giữa sản xuất và tiêu dùng.`,
        r`Phân phối hợp lí giúp sản xuất có đủ đầu vào và kích thích người lao động làm việc. Phân phối bất hợp lí làm sản xuất trì trệ.`,
        r`Trao đổi giúp người sản xuất bán được hàng, người tiêu dùng mua được thứ mình cần.`,
      ],
    },
    {
      type: "key",
      title: "Hoạt động tiêu dùng",
      text: r`Là hoạt động con người sử dụng sản phẩm để thoả mãn nhu cầu sản xuất và đời sống. Có tiêu dùng cho sản xuất (dùng nguyên liệu, máy móc để làm ra sản phẩm mới) và tiêu dùng cho sinh hoạt (ăn, mặc, ở, đi lại, học tập, giải trí).`,
    },
    {
      type: "list",
      items: [
        r`Tiêu dùng là mục đích của sản xuất: người ta làm ra sản phẩm để dùng.`,
        r`Tiêu dùng là "đơn đặt hàng" của sản xuất: nhu cầu tiêu dùng tăng thì sản xuất mở rộng, nhu cầu giảm thì sản xuất thu hẹp.`,
        r`Tiêu dùng có văn hoá, tiết kiệm, ưu tiên sản phẩm thân thiện với môi trường sẽ định hướng sản xuất theo hướng tốt.`,
      ],
    },
    { type: "heading", text: "Quan hệ giữa các hoạt động" },
    {
      type: "table",
      table: {
        head: ["Hoạt động", "Vai trò", "Tác động trở lại"],
        rows: [
          [r`Sản xuất`, r`Cơ bản nhất, quyết định các hoạt động khác`, r`Chịu tác động của phân phối - trao đổi và tiêu dùng`],
          [r`Phân phối - trao đổi`, r`Cầu nối giữa sản xuất và tiêu dùng`, r`Phân phối, trao đổi hợp lí thúc đẩy sản xuất; bất hợp lí thì kìm hãm`],
          [r`Tiêu dùng`, r`Mục đích, động lực của sản xuất`, r`Nhu cầu tiêu dùng "đặt hàng" cho sản xuất: làm gì, làm bao nhiêu`],
        ],
      },
    },
    {
      type: "text",
      text: r`Ba hoạt động gắn bó chặt chẽ, nối tiếp nhau thành một vòng: sản xuất tạo ra sản phẩm, phân phối - trao đổi đưa sản phẩm đi, tiêu dùng dùng hết sản phẩm và đặt ra nhu cầu mới cho sản xuất.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Dạy học, khám bệnh, chở khách cũng là sản xuất (sản xuất dịch vụ), không chỉ làm ra đồ vật mới là sản xuất.`,
        r`Nhà máy mua bông về dệt vải là tiêu dùng cho sản xuất, không phải tiêu dùng cho sinh hoạt.`,
        r`Trả lương cho công nhân theo kết quả làm việc là phân phối kết quả sản xuất.`,
      ],
    },
    {
      type: "example",
      q: r`Hợp tác xã X trồng chè. Hợp tác xã chia đất và phân bón cho các tổ sản xuất, thuê thêm lao động lúc thu hoạch. Chè hái về được sao, đóng gói, rồi bán cho các cửa hàng trong tỉnh và qua mạng. Một quán trà sữa mua chè làm nguyên liệu; nhiều gia đình mua chè về pha uống. Hãy chỉ ra các hoạt động kinh tế trong chuỗi này.`,
      steps: [
        r`Trồng, hái, sao, đóng gói chè: con người tác động vào tự nhiên để làm ra sản phẩm. Đó là sản xuất.`,
        r`Chia đất, phân bón cho các tổ, thuê lao động: phân chia các yếu tố sản xuất, tức là phân phối.`,
        r`Bán chè cho cửa hàng và bán qua mạng: đưa sản phẩm đến người mua, tức là trao đổi.`,
        r`Quán trà sữa dùng chè làm nguyên liệu là tiêu dùng cho sản xuất; gia đình pha chè uống là tiêu dùng cho sinh hoạt.`,
        r`Kết luận: chuỗi có đủ ba hoạt động kinh tế cơ bản, nối tiếp nhau từ sản xuất đến tiêu dùng.`,
      ],
    },
    {
      type: "example",
      q: r`Vài năm gần đây, nhiều người chuộng ống hút giấy, túi vải thay cho đồ nhựa dùng một lần. Một xưởng nhựa trong tỉnh giảm dần lượng ống hút nhựa, đầu tư máy làm ống hút giấy. Tình huống cho thấy điều gì về quan hệ giữa tiêu dùng và sản xuất?`,
      steps: [
        r`Điều thay đổi trước: thói quen của người tiêu dùng, họ muốn sản phẩm thân thiện với môi trường.`,
        r`Ống hút nhựa bán chậm, ống hút giấy bán chạy, nên xưởng thay đổi mặt hàng và công nghệ.`,
        r`Tiêu dùng là "đơn đặt hàng", là động lực của sản xuất: nó định hướng làm gì, làm bao nhiêu.`,
        r`Kết luận: tiêu dùng tác động trở lại sản xuất; tiêu dùng có trách nhiệm có thể thúc đẩy sản xuất xanh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong các hoạt động kinh tế cơ bản, hoạt động nào đóng vai trò cơ bản nhất, quyết định các hoạt động còn lại?`,
      options: [r`Hoạt động tiêu dùng.`, r`Hoạt động sản xuất.`, r`Hoạt động trao đổi.`, r`Hoạt động phân phối.`],
      answer: 1,
      explain: r`Sản xuất tạo ra sản phẩm cho xã hội. Không có sản xuất thì không có gì để phân phối, trao đổi, tiêu dùng; sản xuất còn quyết định quy mô, cơ cấu của các hoạt động đó.`,
    },
    {
      kind: "choice",
      q: r`Công ty may K chia vốn và máy móc cho ba phân xưởng; cuối năm, công ty trả thưởng cho công nhân dựa trên số sản phẩm đạt chuẩn mỗi người làm ra. Công ty K đang thực hiện hoạt động kinh tế nào?`,
      options: [r`Sản xuất.`, r`Tiêu dùng cho sinh hoạt.`, r`Trao đổi.`, r`Phân phối.`],
      answer: 3,
      steps: [
        r`Chia vốn, máy móc cho các phân xưởng: phân chia các yếu tố sản xuất.`,
        r`Trả thưởng theo số sản phẩm đạt chuẩn: phân chia kết quả sản xuất cho người lao động.`,
        r`Cả hai việc đều là phân chia, không phải làm ra sản phẩm hay mua bán sản phẩm.`,
        r`Đáp án: phân phối.`,
      ],
    },
    {
      kind: "choice",
      q: r`Việc nào dưới đây là tiêu dùng cho sản xuất?`,
      options: [
        r`Tiệm bánh mua bột mì, đường để làm bánh bán.`,
        r`Bạn N mua bánh mì ăn sáng trước giờ học.`,
        r`Gia đình chị P mua tủ lạnh mới.`,
        r`Ông Q mua vé xem bóng đá.`,
      ],
      answer: 0,
      steps: [
        r`Tiêu dùng cho sản xuất là dùng nguyên liệu, máy móc... để làm ra sản phẩm mới.`,
        r`Tiệm bánh dùng bột mì, đường để làm bánh: tiêu dùng cho sản xuất.`,
        r`Ăn sáng, mua tủ lạnh, xem bóng đá đều phục vụ đời sống: tiêu dùng cho sinh hoạt.`,
        r`Đáp án: tiệm bánh mua bột mì, đường để làm bánh bán.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Xã Y nổi tiếng với nghề làm nón lá. Trước đây, các hộ chỉ bán nón cho thương lái ở chợ huyện, giá thấp, nhiều lúc ế hàng nên có hộ bỏ nghề. Gần đây, hợp tác xã của xã mở gian hàng trên các sàn thương mại điện tử, nhận làm nón vẽ hoa văn theo đơn của khách du lịch. Đơn hàng tăng nhanh, nhiều hộ quay lại làm nghề, thu nhập của các thợ nón cao hơn trước.`,
      statements: [
        {
          text: r`Các hộ dân làm nón lá là đang thực hiện hoạt động sản xuất.`,
          answer: true,
          explain: r`Thợ nón dùng công cụ lao động biến lá, tre thành chiếc nón đáp ứng nhu cầu của người dùng: đó là sản xuất.`,
        },
        {
          text: r`Việc bán nón qua sàn thương mại điện tử thuộc hoạt động tiêu dùng.`,
          answer: false,
          explain: r`Bán nón là đưa sản phẩm đến tay người mua, thuộc hoạt động trao đổi. Tiêu dùng là khi khách dùng chiếc nón.`,
        },
        {
          text: r`Khi khâu trao đổi được mở rộng, sản xuất nón lá của xã Y phát triển theo.`,
          answer: true,
          explain: r`Bán được nhiều hơn, giá tốt hơn nên các hộ có động lực làm nghề: phân phối - trao đổi hợp lí thúc đẩy sản xuất.`,
        },
        {
          text: r`Thông tin cho thấy nhu cầu tiêu dùng không có tác động gì đến sản xuất.`,
          answer: false,
          explain: r`Nhu cầu của khách du lịch về nón vẽ hoa văn đã "đặt hàng" cho thợ nón, làm sản xuất tăng. Tiêu dùng là mục đích và động lực của sản xuất.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ý nào dưới đây nói đúng vai trò của hoạt động tiêu dùng đối với sản xuất?`,
      options: [
        r`Tiêu dùng quyết định trực tiếp quy mô của mọi hoạt động kinh tế.`,
        r`Tiêu dùng không liên quan đến sản xuất.`,
        r`Tiêu dùng là mục đích, động lực của sản xuất.`,
        r`Tiêu dùng là hoạt động cơ bản nhất của xã hội.`,
      ],
      answer: 2,
      explain: r`Con người sản xuất để tiêu dùng, và nhu cầu tiêu dùng đặt hàng cho sản xuất: tiêu dùng là mục đích, động lực của sản xuất. Hoạt động cơ bản nhất, quyết định các hoạt động khác là sản xuất, không phải tiêu dùng.`,
    },
  ],
};
