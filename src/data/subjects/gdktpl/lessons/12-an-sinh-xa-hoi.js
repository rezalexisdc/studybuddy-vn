// GDKTPL 12, Bảo hiểm và an sinh xã hội: An sinh xã hội.
const r = String.raw;

export default {
  title: "An sinh xã hội",
  goals: [
    r`Nêu được khái niệm và vai trò của an sinh xã hội.`,
    r`Kể được bốn nhóm chính sách an sinh xã hội cơ bản của Việt Nam và nhận ra một chính sách cụ thể thuộc nhóm nào.`,
    r`Nêu được trách nhiệm của công dân trong việc thực hiện an sinh xã hội.`,
  ],
  blocks: [
    { type: "heading", text: "An sinh xã hội là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`An sinh xã hội là hệ thống các chính sách, chương trình của Nhà nước và của các tổ chức xã hội nhằm trợ giúp toàn xã hội và những cá nhân gặp rủi ro, biến cố, để bảo đảm mức sống tối thiểu và nâng cao đời sống cho họ.`,
    },
    {
      type: "text",
      text: r`Rủi ro, biến cố ở đây là ốm đau, tai nạn, mất việc, tuổi già, thiên tai, dịch bệnh, nghèo đói... An sinh xã hội giống một tấm lưới đỡ: ai rơi vào hoàn cảnh khó khăn cũng không bị rơi xuống dưới mức sống tối thiểu.`,
    },
    { type: "heading", text: "Bốn nhóm chính sách an sinh xã hội cơ bản" },
    {
      type: "table",
      table: {
        head: ["Nhóm chính sách", "Mục đích", "Ví dụ"],
        rows: [
          [r`Hỗ trợ việc làm, bảo đảm thu nhập và giảm nghèo`, r`Giúp người dân có việc làm, có thu nhập, tự thoát nghèo`, r`Cho vay vốn ưu đãi để sản xuất, dạy nghề cho lao động nông thôn, tư vấn và giới thiệu việc làm, các chương trình giảm nghèo bền vững`],
          [r`Bảo hiểm`, r`Bù đắp thu nhập, chi phí khi gặp rủi ro, trên cơ sở có đóng góp`, r`Bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp`],
          [r`Trợ giúp xã hội`, r`Giúp người yếu thế, người gặp hoạn nạn ổn định cuộc sống; người nhận không phải đóng góp`, r`Trợ cấp hằng tháng cho người cao tuổi không nơi nương tựa, người khuyết tật nặng, trẻ mồ côi; cứu trợ sau bão lũ`],
          [r`Bảo đảm các dịch vụ xã hội cơ bản`, r`Mọi người dân đều được tiếp cận các dịch vụ thiết yếu ở mức tối thiểu`, r`Giáo dục, y tế, nhà ở, nước sạch, thông tin`],
        ],
      },
    },
    {
      type: "key",
      title: "Câu hỏi để xếp nhóm",
      text: r`Giúp có việc, có vốn làm ăn, thoát nghèo: nhóm việc làm, thu nhập và giảm nghèo. Có đóng thì có hưởng: nhóm bảo hiểm. Giúp người yếu thế hoặc gặp hoạn nạn mà không cần đóng: trợ giúp xã hội. Trường học, trạm y tế, nhà ở, nước sạch, thông tin: dịch vụ xã hội cơ bản.`,
    },
    {
      type: "text",
      text: r`Trợ giúp xã hội có hai dạng. Trợ giúp thường xuyên: trợ cấp hằng tháng hoặc nuôi dưỡng, chăm sóc lâu dài những người không tự lo được cuộc sống. Trợ giúp đột xuất: hỗ trợ ngay lương thực, tiền, chỗ ở cho người gặp thiên tai, hoả hoạn, dịch bệnh, tai nạn.`,
    },
    { type: "heading", text: "Vai trò của an sinh xã hội" },
    {
      type: "list",
      items: [
        r`Với người dân: giúp phòng ngừa, giảm bớt và khắc phục hậu quả của rủi ro; bảo đảm mức sống tối thiểu; tạo cơ hội để người yếu thế vươn lên.`,
        r`Với xã hội: thu hẹp khoảng cách giàu nghèo, thực hiện công bằng xã hội, giữ ổn định chính trị, trật tự xã hội.`,
        r`Với nền kinh tế: người dân yên tâm lao động, sản xuất; nguồn nhân lực được chăm sóc tốt hơn; góp phần phát triển bền vững.`,
        r`Thể hiện tính nhân văn, truyền thống tương thân tương ái của dân tộc.`,
      ],
    },
    {
      type: "example",
      q: r`Sau một trận lũ lớn, Uỷ ban nhân dân xã P làm ba việc: (1) phát gạo, nước uống và hỗ trợ tiền sửa nhà cho các hộ bị ngập; (2) phối hợp với Ngân hàng Chính sách xã hội cho các hộ nghèo vay vốn ưu đãi để mua giống, khôi phục sản xuất; (3) sửa lại trạm y tế và đường ống nước sạch của xã. Mỗi việc thuộc nhóm chính sách an sinh xã hội nào?`,
      steps: [
        r`Việc (1): giúp ngay người đang gặp thiên tai, người nhận không phải đóng góp gì trước đó. Đây là trợ giúp xã hội, dạng đột xuất.`,
        r`Việc (2): cho hộ nghèo vay vốn ưu đãi để làm ăn, tạo thu nhập. Đây là chính sách hỗ trợ việc làm, bảo đảm thu nhập và giảm nghèo.`,
        r`Việc (3): khôi phục y tế và nước sạch cho người dân. Đây là chính sách bảo đảm các dịch vụ xã hội cơ bản.`,
        r`Kết luận: (1) trợ giúp xã hội đột xuất; (2) việc làm, thu nhập và giảm nghèo; (3) dịch vụ xã hội cơ bản. Trong ba việc này không có việc nào thuộc nhóm bảo hiểm.`,
      ],
    },
    { type: "heading", text: "Trách nhiệm của công dân" },
    {
      type: "list",
      items: [
        r`Chấp hành pháp luật và chính sách về an sinh xã hội: tham gia bảo hiểm y tế, bảo hiểm xã hội, bảo hiểm thất nghiệp theo quy định.`,
        r`Tuyên truyền, vận động người thân tham gia; giúp người xung quanh biết các quyền lợi mình được hưởng.`,
        r`Tham gia các hoạt động chia sẻ ở trường, ở địa phương: quyên góp ủng hộ đồng bào bị thiên tai, giúp đỡ người có hoàn cảnh khó khăn.`,
        r`Chăm học, rèn nghề để tự lo được cuộc sống, không ỷ lại vào trợ giúp.`,
        r`Phê phán, tố giác hành vi trục lợi chính sách: khai gian để nhận trợ cấp, làm giả hồ sơ hưởng bảo hiểm, bớt xén tiền cứu trợ.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`An sinh xã hội rộng hơn bảo hiểm xã hội: bảo hiểm chỉ là một trong bốn nhóm chính sách.`,
        r`Bảo hiểm: có đóng mới có hưởng. Trợ giúp xã hội: không cần đóng, nguồn chủ yếu từ ngân sách nhà nước và sự đóng góp của cộng đồng.`,
        r`Trợ cấp hằng tháng là trợ giúp thường xuyên. Cứu trợ sau thiên tai, hoả hoạn là trợ giúp đột xuất.`,
        r`Vay vốn ưu đãi, dạy nghề cho hộ nghèo thuộc nhóm việc làm, thu nhập và giảm nghèo, không phải trợ giúp xã hội.`,
        r`An sinh xã hội không phải việc riêng của Nhà nước: tổ chức xã hội, doanh nghiệp và mỗi công dân đều tham gia.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chính sách nào dưới đây thuộc nhóm trợ giúp xã hội?`,
      options: [
        r`Chi trả lương hưu cho người đã đóng bảo hiểm xã hội đủ điều kiện.`,
        r`Cho hộ nghèo vay vốn ưu đãi để chăn nuôi.`,
        r`Xây thêm trường học ở vùng khó khăn.`,
        r`Trợ cấp hằng tháng cho trẻ mồ côi không có nguồn nuôi dưỡng.`,
      ],
      answer: 3,
      explain: r`Trợ giúp xã hội dành cho người yếu thế, không cần đóng góp trước, như trợ cấp hằng tháng cho trẻ mồ côi. Lương hưu thuộc nhóm bảo hiểm (có đóng mới hưởng), vay vốn ưu đãi thuộc nhóm việc làm, thu nhập và giảm nghèo, xây trường thuộc nhóm dịch vụ xã hội cơ bản.`,
    },
    {
      kind: "choice",
      q: r`Chị K thuộc hộ nghèo ở xã T. Năm 2025, chị được học miễn phí một lớp nghề may do xã tổ chức, sau đó được vay vốn ưu đãi để mua máy may và mở tiệm tại nhà. Chị K được hưởng chính sách an sinh xã hội thuộc nhóm nào?`,
      options: [
        r`Hỗ trợ việc làm, bảo đảm thu nhập và giảm nghèo.`,
        r`Bảo hiểm.`,
        r`Trợ giúp xã hội đột xuất.`,
        r`Bảo đảm các dịch vụ xã hội cơ bản.`,
      ],
      answer: 0,
      steps: [
        r`Chị K là hộ nghèo, được dạy nghề miễn phí và vay vốn ưu đãi để mở tiệm may.`,
        r`Mục đích của hai hỗ trợ này là giúp chị có nghề, có việc làm, có thu nhập để tự thoát nghèo.`,
        r`Chị không đóng phí để được bồi thường (không phải bảo hiểm) và cũng không gặp thiên tai, hoạn nạn bất ngờ (không phải trợ giúp đột xuất).`,
        r`Vậy đây là chính sách hỗ trợ việc làm, bảo đảm thu nhập và giảm nghèo.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Năm 2025, phường B thực hiện bốn việc. (1) Mở hai lớp dạy nghề miễn phí cho người lao động chưa có việc làm. (2) Vận động được 300 người lao động tự do tham gia bảo hiểm xã hội tự nguyện. (3) Chi trợ cấp hằng tháng cho 45 người khuyết tật đặc biệt nặng. (4) Xây thêm 6 phòng học và lắp một trạm cấp nước sạch cho khu dân cư ven sông.`,
      statements: [
        {
          text: r`Việc (2) thuộc nhóm chính sách bảo hiểm trong hệ thống an sinh xã hội.`,
          answer: true,
          explain: r`Bảo hiểm xã hội (bắt buộc và tự nguyện) cùng với bảo hiểm y tế, bảo hiểm thất nghiệp làm thành nhóm chính sách bảo hiểm.`,
        },
        {
          text: r`Việc (3) là trợ giúp xã hội đột xuất.`,
          answer: false,
          explain: r`Trợ cấp hằng tháng cho người khuyết tật đặc biệt nặng là trợ giúp xã hội thường xuyên. Trợ giúp đột xuất dành cho người gặp thiên tai, hoả hoạn, dịch bệnh, tai nạn bất ngờ.`,
        },
        {
          text: r`Việc (4) thuộc nhóm chính sách bảo đảm các dịch vụ xã hội cơ bản.`,
          answer: true,
          explain: r`Phòng học (giáo dục) và nước sạch là các dịch vụ xã hội cơ bản mà Nhà nước bảo đảm cho người dân ở mức tối thiểu.`,
        },
        {
          text: r`Việc (1) và việc (3) thuộc cùng một nhóm chính sách an sinh xã hội.`,
          answer: false,
          steps: [
            r`Việc (1): dạy nghề cho người chưa có việc làm, thuộc nhóm hỗ trợ việc làm, bảo đảm thu nhập và giảm nghèo.`,
            r`Việc (3): trợ cấp hằng tháng cho người khuyết tật đặc biệt nặng, thuộc nhóm trợ giúp xã hội.`,
            r`Hai việc thuộc hai nhóm khác nhau. Nhận định sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một vụ cháy lớn ở khu phố C làm 12 hộ mất nhà. Ngay trong tuần, phường hỗ trợ mỗi hộ lương thực, chỗ ở tạm và một khoản tiền để ổn định cuộc sống. Các hộ này không phải đóng góp gì trước đó để được nhận. Đây là chính sách nào?`,
      options: [
        r`Bảo hiểm thương mại về cháy, nổ.`,
        r`Trợ giúp xã hội thường xuyên.`,
        r`Trợ giúp xã hội đột xuất.`,
        r`Bảo hiểm thất nghiệp.`,
      ],
      answer: 2,
      steps: [
        r`12 hộ gặp hoả hoạn bất ngờ, được phường hỗ trợ ngay lương thực, chỗ ở, tiền.`,
        r`Họ không đóng phí trước, nên đây không phải bảo hiểm (bảo hiểm cháy, nổ phải mua và do doanh nghiệp bảo hiểm bồi thường).`,
        r`Hỗ trợ một lần khi gặp hoạn nạn, không phải trợ cấp hằng tháng, nên không phải trợ giúp thường xuyên.`,
        r`Vậy đây là trợ giúp xã hội đột xuất.`,
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào dưới đây của học sinh là thực hiện đúng trách nhiệm công dân về an sinh xã hội?`,
      options: [
        r`Không tham gia bảo hiểm y tế vì thấy mình ít khi ốm.`,
        r`Tham gia bảo hiểm y tế và góp sách vở, quần áo ủng hộ các bạn vùng lũ.`,
        r`Giúp người quen khai sai hoàn cảnh để được nhận trợ cấp.`,
        r`Cho rằng an sinh xã hội là việc của Nhà nước, mình không cần quan tâm.`,
      ],
      answer: 1,
      explain: r`Công dân có trách nhiệm chấp hành quy định về bảo hiểm và tham gia chia sẻ với người gặp khó khăn. Học sinh thuộc diện phải tham gia bảo hiểm y tế nên không tham gia là sai; khai gian để nhận trợ cấp là trục lợi chính sách; coi an sinh xã hội là việc riêng của Nhà nước là thiếu trách nhiệm.`,
    },
  ],
};
