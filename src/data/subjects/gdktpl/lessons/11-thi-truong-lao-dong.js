// GDKTPL 11, Thị trường lao động, việc làm: Thị trường lao động và việc làm.
const r = String.raw;

export default {
  title: "Thị trường lao động và việc làm",
  goals: [
    r`Nêu được khái niệm thị trường lao động, việc làm, thị trường việc làm và mối quan hệ giữa chúng.`,
    r`Nhận ra được xu hướng tuyển dụng của thị trường lao động hiện nay.`,
    r`Biết chọn nghề dựa trên năng lực, sở thích của bản thân và nhu cầu của thị trường lao động.`,
  ],
  blocks: [
    { type: "heading", text: "Thị trường lao động" },
    {
      type: "key",
      title: "Thị trường lao động",
      text: r`Thị trường lao động là nơi diễn ra việc thuê mướn lao động giữa người lao động và người sử dụng lao động. Hai bên thoả thuận về tiền công, tiền lương và các điều kiện làm việc khác, thường thông qua hợp đồng lao động.`,
    },
    { type: "text", text: r`Thị trường lao động có ba yếu tố:` },
    {
      type: "list",
      items: [
        r`Cung lao động: lượng lao động mà người lao động có thể và sẵn sàng đem ra làm thuê. Ví dụ: số sinh viên tốt nghiệp ngành điều dưỡng mỗi năm.`,
        r`Cầu lao động: lượng lao động mà người sử dụng lao động cần thuê. Ví dụ: số điều dưỡng các bệnh viện cần tuyển.`,
        r`Giá cả sức lao động: tiền công, tiền lương mà hai bên thoả thuận.`,
      ],
    },
    {
      type: "text",
      text: r`Giống như thị trường hàng hoá, khi cầu lao động của một ngành lớn hơn cung, tiền lương ngành đó có xu hướng tăng. Khi cung lao động lớn hơn cầu, nhiều người khó tìm việc và tiền lương khó tăng.`,
    },
    { type: "heading", text: "Việc làm và thị trường việc làm" },
    {
      type: "key",
      title: "Việc làm",
      text: r`Việc làm là hoạt động lao động tạo ra thu nhập mà không bị pháp luật cấm (Bộ luật Lao động 2019). Muốn là việc làm phải đủ hai điều: có tạo ra thu nhập, và không bị pháp luật cấm.`,
    },
    {
      type: "key",
      title: "Thị trường việc làm",
      text: r`Thị trường việc làm là nơi gặp gỡ giữa người cần tìm việc làm và người cần tuyển lao động. Qua đó người lao động tìm được việc làm, người sử dụng lao động tuyển được người. Ví dụ: sàn giao dịch việc làm, trung tâm dịch vụ việc làm, trang tuyển dụng trên mạng, hội chợ việc làm.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Thị trường lao động", "Thị trường việc làm"],
        rows: [
          [r`Trao đổi cái gì`, r`Sức lao động: người lao động bán sức lao động, người sử dụng lao động mua`, r`Việc làm: chỗ làm việc mà người lao động tìm và người tuyển dụng đưa ra`],
          [r`Ví dụ`, r`Công nhân thoả thuận mức lương, giờ làm với nhà máy, rồi kí hợp đồng`, r`Một ngày hội việc làm có 50 doanh nghiệp và 3 000 người đến tìm việc`],
        ],
      },
    },
    {
      type: "text",
      text: r`Hai thị trường này gắn bó chặt chẽ. Thị trường lao động cung cấp nguồn lao động; thị trường việc làm là nơi nguồn lao động đó gặp được chỗ làm. Thông tin trên thị trường việc làm (ngành nào thiếu người, ngành nào thừa) giúp người lao động và cơ sở đào tạo điều chỉnh, nhờ đó cung và cầu lao động cân đối hơn.`,
    },
    { type: "heading", text: "Xu hướng tuyển dụng hiện nay" },
    {
      type: "list",
      items: [
        r`Lao động chuyển dần từ nông nghiệp sang công nghiệp và dịch vụ; dịch vụ thu hút ngày càng nhiều người.`,
        r`Nhu cầu tuyển lao động đã qua đào tạo, có trình độ chuyên môn, kĩ thuật cao tăng; lao động phổ thông, giản đơn khó tìm việc hơn.`,
        r`Các nghề gắn với công nghệ thông tin, kinh tế số, thương mại điện tử, kinh tế xanh, chăm sóc sức khoẻ ngày càng cần nhiều người.`,
        r`Nhà tuyển dụng coi trọng kĩ năng mềm (giao tiếp, làm việc nhóm, giải quyết vấn đề), ngoại ngữ, kĩ năng số và khả năng tự học.`,
        r`Hình thức làm việc linh hoạt (làm tự do, làm từ xa, làm theo dự án) tăng lên.`,
      ],
    },
    { type: "heading", text: "Chọn nghề phù hợp" },
    {
      type: "key",
      title: "Ba câu hỏi khi chọn nghề",
      text: r`Mình thích gì (sở thích)? Mình làm được gì (năng lực, sức khoẻ, điều kiện gia đình)? Xã hội đang cần gì (nhu cầu của thị trường lao động)? Nghề phù hợp là nghề trả lời tốt cả ba câu hỏi.`,
    },
    {
      type: "example",
      q: r`Bạn N học khá môn Sinh, thích chăm sóc người khác, sức khoẻ tốt. Gia đình khó khăn nên N muốn học ngắn hạn để sớm đi làm. N đọc báo cáo thị trường lao động thấy ngành điều dưỡng, chăm sóc người cao tuổi đang thiếu người và lương có xu hướng tăng. Bạn thân rủ N cùng học một ngành "hot" mà N không thích và không học tốt. N nên chọn thế nào?`,
      steps: [
        r`Sở thích và năng lực của N: thích chăm sóc người khác, học khá môn Sinh, sức khoẻ tốt.`,
        r`Điều kiện của N: cần học ngắn hạn để sớm đi làm, nên học cao đẳng là phù hợp.`,
        r`Nhu cầu thị trường: ngành điều dưỡng, chăm sóc người cao tuổi đang thiếu người, tức là cầu lao động lớn hơn cung, lương có xu hướng tăng.`,
        r`Ngành bạn rủ không hợp sở thích và năng lực của N, chọn theo bạn bè là thiếu cơ sở.`,
        r`Kết luận: N nên chọn học điều dưỡng ở một trường cao đẳng vì đáp ứng cả ba yếu tố: thích, làm được và xã hội cần.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Hoạt động có thu nhập nhưng bị pháp luật cấm (buôn lậu, đánh bạc) không phải là việc làm.`,
        r`Ngành đang "hot" chưa chắc hợp với mình; ngành thiếu người chưa chắc lúc nào cũng thiếu. Cần tìm hiểu thông tin thị trường lao động từ nguồn tin cậy.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Các yếu tố cấu thành thị trường lao động gồm`,
      options: [
        r`người mua, người bán và hàng hoá tiêu dùng.`,
        r`cung lao động, cầu lao động và giá cả sức lao động.`,
        r`vốn, công nghệ và tài nguyên thiên nhiên.`,
        r`thuế, phí và lệ phí.`,
      ],
      answer: 1,
      explain: r`Thị trường lao động có ba yếu tố: cung lao động (người lao động), cầu lao động (người sử dụng lao động) và giá cả sức lao động (tiền công, tiền lương). Các phương án khác là yếu tố của thị trường hàng hoá, của sản xuất hoặc của ngân sách.`,
    },
    {
      kind: "choice",
      q: r`Theo Bộ luật Lao động 2019, hoạt động nào sau đây được coi là việc làm?`,
      options: [
        r`Vận chuyển thuốc lá lậu qua biên giới để nhận tiền công.`,
        r`Tổ chức đánh bạc trên mạng để thu tiền.`,
        r`Tham gia dọn rác bãi biển trong một ngày tình nguyện, không nhận tiền.`,
        r`Bán hàng thủ công mĩ nghệ trên mạng và có thu nhập hằng tháng.`,
      ],
      answer: 3,
      steps: [
        r`Việc làm phải đủ hai điều: tạo ra thu nhập và không bị pháp luật cấm.`,
        r`Buôn lậu và tổ chức đánh bạc có thu nhập nhưng bị pháp luật cấm.`,
        r`Dọn rác tình nguyện là việc tốt nhưng không tạo ra thu nhập.`,
        r`Bán hàng thủ công mĩ nghệ trên mạng có thu nhập và hợp pháp. Đáp án: đây là việc làm.`,
      ],
    },
    {
      kind: "choice",
      q: r`Xu hướng tuyển dụng nào sau đây đúng với thị trường lao động Việt Nam hiện nay?`,
      options: [
        r`Nhu cầu tuyển lao động có trình độ chuyên môn, kĩ thuật và kĩ năng số tăng lên.`,
        r`Tỉ trọng lao động trong nông nghiệp tăng nhanh hơn trong dịch vụ.`,
        r`Nhà tuyển dụng không còn quan tâm đến kĩ năng mềm.`,
        r`Lao động giản đơn, chưa qua đào tạo ngày càng dễ tìm việc hơn.`,
      ],
      answer: 0,
      explain: r`Hiện nay lao động chuyển dần từ nông nghiệp sang công nghiệp, dịch vụ; nhà tuyển dụng ngày càng cần người đã qua đào tạo, có kĩ năng số và kĩ năng mềm. Lao động giản đơn khó tìm việc hơn trước.`,
    },
    {
      kind: "choice",
      q: r`Bạn H học giỏi Toán, Tin, thích lập trình và đã tự làm được vài trang web nhỏ. H tìm hiểu thấy các doanh nghiệp đang thiếu kĩ sư phần mềm. Bố mẹ khuyên H học ngành nào cũng được, miễn là trường gần nhà. Lời khuyên nào giúp H chọn nghề hợp lí nhất?`,
      options: [
        r`Chọn trường gần nhà nhất, không cần quan tâm đến ngành học.`,
        r`Chọn ngành mà nhiều bạn trong lớp đăng kí nhất.`,
        r`Chọn ngành công nghệ thông tin vì phù hợp năng lực, sở thích và nhu cầu thị trường lao động.`,
        r`Chọn ngành có điểm chuẩn thấp nhất để chắc chắn đỗ.`,
      ],
      answer: 2,
      steps: [
        r`Năng lực và sở thích của H: giỏi Toán, Tin, thích lập trình, đã có sản phẩm.`,
        r`Nhu cầu thị trường: doanh nghiệp đang thiếu kĩ sư phần mềm.`,
        r`Ngành công nghệ thông tin đáp ứng cả ba yếu tố: thích, làm được và xã hội cần. Các phương án khác chỉ dựa vào khoảng cách, bạn bè hoặc điểm chuẩn.`,
        r`Đáp án: chọn ngành công nghệ thông tin.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Báo cáo thị trường lao động quý III năm 2026 của tỉnh Q cho biết: các doanh nghiệp logistics cần tuyển 4 000 người nhưng chỉ tìm được khoảng 2 500 người đáp ứng yêu cầu, mức lương ngành này tăng khoảng 12% so với cùng kì. Ngược lại, ngành kế toán có số người tìm việc gấp ba lần số chỗ cần tuyển. Trung tâm dịch vụ việc làm của tỉnh tổ chức phiên giao dịch việc làm hằng tháng, có cả hình thức trực tuyến.`,
      statements: [
        {
          text: r`Ở ngành logistics của tỉnh Q, cầu lao động lớn hơn cung lao động.`,
          answer: true,
          explain: r`Doanh nghiệp cần 4 000 người (cầu) nhưng chỉ có khoảng 2 500 người đáp ứng (cung). Cầu lớn hơn cung.`,
        },
        {
          text: r`Lương ngành logistics tăng là phù hợp với quan hệ cung - cầu trên thị trường lao động.`,
          answer: true,
          explain: r`Khi cầu lao động lớn hơn cung, người sử dụng lao động phải trả lương cao hơn để tuyển được người, nên giá cả sức lao động có xu hướng tăng.`,
        },
        {
          text: r`Ở ngành kế toán của tỉnh Q, cung lao động nhỏ hơn cầu lao động.`,
          answer: false,
          explain: r`Số người tìm việc kế toán (cung) gấp ba lần số chỗ cần tuyển (cầu), nên cung lớn hơn cầu, không phải nhỏ hơn.`,
        },
        {
          text: r`Phiên giao dịch việc làm của Trung tâm dịch vụ việc làm không liên quan gì đến thị trường việc làm.`,
          answer: false,
          explain: r`Phiên giao dịch việc làm là nơi người tìm việc và người cần tuyển lao động gặp nhau, chính là một biểu hiện của thị trường việc làm.`,
        },
      ],
    },
  ],
};
