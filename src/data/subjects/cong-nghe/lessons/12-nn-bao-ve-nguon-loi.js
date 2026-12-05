// Công nghệ 12 (Lâm nghiệp - Thuỷ sản), chương 10: Bảo vệ nguồn lợi thuỷ sản.
const r = String.raw;

export default {
  title: "Bảo vệ nguồn lợi thuỷ sản",
  goals: [
    r`Nêu được nguồn lợi thuỷ sản là gì và ý nghĩa của việc bảo vệ nó.`,
    r`Trình bày được các nhiệm vụ bảo vệ nguồn lợi thuỷ sản.`,
    r`Mô tả được các biện pháp chính: khu bảo tồn biển, thả giống tái tạo, cấm khai thác huỷ diệt, quy định về mùa vụ và kích cỡ.`,
  ],
  blocks: [
    { type: "heading", text: "Nguồn lợi thuỷ sản là gì?" },
    {
      type: "text",
      text: r`Theo Luật Thuỷ sản năm 2017, nguồn lợi thuỷ sản là tài nguyên sinh vật trong vùng nước tự nhiên, có giá trị kinh tế, khoa học, du lịch, giải trí. Đó là cá, tôm, cua, mực, nghêu sò, rong biển... sống tự nhiên ở biển, sông, hồ, đầm phá. Cá, tôm trong ao nuôi không thuộc nguồn lợi thuỷ sản.`,
    },
    {
      type: "key",
      title: "Tài nguyên tái tạo được, nhưng có giới hạn",
      text: r`Sinh vật thuỷ sản tự sinh sản để bù lại phần bị đánh bắt. Nếu khai thác vừa phải và để lại đủ con bố mẹ, con non, nguồn lợi sẽ phục hồi. Nếu đánh bắt quá mức, bắt cả con non, phá nơi sinh sản thì nguồn lợi suy giảm, có loài biến mất.`,
    },
    { type: "heading", text: "Ý nghĩa của việc bảo vệ" },
    {
      type: "list",
      items: [
        r`Giữ gìn đa dạng sinh học và cân bằng sinh thái của vùng nước; bảo vệ các loài quý hiếm, có nguy cơ tuyệt chủng.`,
        r`Bảo đảm nguồn thực phẩm và sinh kế lâu dài cho ngư dân: năm nay còn cá, các năm sau vẫn còn cá.`,
        r`Giữ nguồn nguyên liệu cho chế biến, xuất khẩu và nguồn giống tự nhiên cho nghề nuôi.`,
        r`Phục vụ du lịch, nghiên cứu khoa học; góp phần phát triển kinh tế biển bền vững.`,
      ],
    },
    { type: "heading", text: "Nhiệm vụ" },
    {
      type: "list",
      items: [
        r`Bảo vệ các loài thuỷ sản, nhất là loài nguy cấp, quý, hiếm; không khai thác con non, con đang mang trứng.`,
        r`Bảo vệ môi trường sống: rạn san hô, thảm cỏ biển, rừng ngập mặn, bãi đẻ, nơi con non sinh sống và đường di cư của thuỷ sản.`,
        r`Khai thác đúng quy định: đúng vùng, đúng mùa, đúng ngư cụ, đúng kích cỡ.`,
        r`Tái tạo, phát triển nguồn lợi; phát hiện và báo tin các hành vi vi phạm.`,
      ],
    },
    { type: "heading", text: "Các biện pháp chính" },
    {
      type: "table",
      table: {
        head: ["Biện pháp", "Nội dung", "Tác dụng"],
        rows: [
          ["Lập khu bảo tồn biển", "Khoanh vùng biển có hệ sinh thái quan trọng để bảo vệ nghiêm ngặt, ví dụ vịnh Nha Trang, Cù Lao Chàm, Cồn Cỏ, Phú Quốc", "Giữ nơi sinh sản, nơi sống của nhiều loài; thuỷ sản từ đây lan ra vùng xung quanh"],
          ["Thả giống tái tạo", "Thả con giống khoẻ của loài bản địa, loài có giá trị vào biển, sông, hồ", "Bù lại số lượng đã bị khai thác"],
          ["Cấm khai thác huỷ diệt", "Cấm dùng chất nổ, xung điện, chất độc và ngư cụ tận diệt", "Không giết cả con non, không phá môi trường sống"],
          ["Quy định mùa vụ, kích cỡ", "Cấm khai thác có thời hạn ở một số vùng vào mùa sinh sản; quy định kích thước mắt lưới và cỡ nhỏ nhất được khai thác", "Để thuỷ sản kịp sinh sản, con non kịp lớn"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra còn có: thả rạn nhân tạo làm nơi trú ẩn cho thuỷ sản, trồng và bảo vệ rừng ngập mặn, giao cho cộng đồng ngư dân cùng tham gia quản lí vùng nước của mình (đồng quản lí), và tuyên truyền để mọi người hiểu và làm theo.`,
    },
    {
      type: "key",
      title: "Vì sao chất nổ, xung điện, chất độc bị cấm?",
      text: r`Vì chúng giết tất cả, không chọn lọc: cá lớn, cá con, trứng và cả sinh vật làm thức ăn cho cá. Chất nổ còn phá vỡ rạn san hô là nhà của thuỷ sản; chất độc làm ô nhiễm nước và gây hại cho người ăn. Luật Thuỷ sản năm 2017 nghiêm cấm các hành vi này.`,
    },
    {
      type: "example",
      q: r`Ở một đầm phá ven biển, sản lượng cá, tôm tự nhiên giảm dần qua từng năm, con bắt được ngày càng nhỏ. Nhiều người dùng lưới mắt rất nhỏ, vài người còn dùng xung điện. Cần làm gì để nguồn lợi phục hồi?`,
      steps: [
        r`Dấu hiệu: sản lượng giảm, cỡ cá nhỏ dần. Đây là biểu hiện của khai thác quá mức, con non bị bắt trước khi kịp lớn và sinh sản.`,
        r`Nguyên nhân trực tiếp: lưới mắt quá nhỏ bắt cả con non; xung điện giết mọi sinh vật trong vùng.`,
        r`Biện pháp ngăn chặn: chấm dứt dùng xung điện; chỉ dùng lưới có mắt đúng quy định; tạm ngừng khai thác ở bãi đẻ vào mùa sinh sản.`,
        r`Biện pháp phục hồi: thả bổ sung con giống loài bản địa, bảo vệ rừng ngập mặn và thảm cỏ biển quanh đầm.`,
        r`Kết luận: phải kết hợp việc cấm khai thác huỷ diệt, quy định mắt lưới và mùa vụ với thả giống tái tạo, và để cộng đồng ngư dân cùng giám sát.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đối tượng nào sau đây thuộc nguồn lợi thuỷ sản?`,
      options: [
        r`Đàn cá ngừ sống tự nhiên ngoài biển.`,
        r`Tôm thẻ chân trắng trong ao nuôi thâm canh.`,
        r`Cá tra giống trong bể ương của trại giống.`,
        r`Cá rô phi nuôi trong lồng trên hồ chứa.`,
      ],
      answer: 0,
      explain: r`Nguồn lợi thuỷ sản là sinh vật sống tự nhiên trong vùng nước tự nhiên. Tôm, cá trong ao, bể, lồng là vật nuôi do con người thả và chăm sóc.`,
    },
    {
      kind: "choice",
      q: r`Mục đích chính của việc cấm khai thác có thời hạn ở một số vùng nước vào mùa sinh sản là`,
      options: [
        r`để ngư dân có thời gian sửa tàu.`,
        r`để giá thuỷ sản trên thị trường tăng lên, ngư dân lãi hơn.`,
        r`để thuỷ sản bố mẹ kịp đẻ và con non kịp lớn.`,
        r`để nước biển sạch hơn.`,
      ],
      answer: 2,
      explain: r`Mùa sinh sản là lúc thuỷ sản tập trung đẻ, bắt lúc này làm mất cả thế hệ sau. Các phương án khác không phải mục đích của quy định.`,
    },
    {
      kind: "choice",
      q: r`Thả con giống thuỷ sản vào biển, sông, hồ tự nhiên nhằm`,
      options: [
        r`thay thế hoàn toàn các loài bản địa.`,
        r`làm thức ăn cho các loài cá dữ.`,
        r`giảm lượng oxygen hoà tan trong nước.`,
        r`tái tạo, bổ sung nguồn lợi đã bị khai thác.`,
      ],
      answer: 3,
      explain: r`Thả giống tái tạo là bù lại số lượng đã mất do khai thác. Giống thả phải là loài bản địa hoặc loài phù hợp, không nhằm thay thế loài bản địa.`,
    },
    {
      kind: "choice",
      q: r`Việc làm nào sau đây góp phần bảo vệ nguồn lợi thuỷ sản?`,
      options: [
        r`Dùng lưới mắt thật nhỏ để không sót con nào.`,
        r`Thả lại xuống biển những con còn nhỏ hơn cỡ được phép khai thác.`,
        r`Đánh bắt tập trung ở bãi đẻ vì cá nhiều.`,
        r`Chặt bớt rừng ngập mặn ven biển để mở rộng bến đỗ cho tàu cá về tránh bão.`,
      ],
      answer: 1,
      explain: r`Thả lại con non để chúng lớn và sinh sản là bảo vệ nguồn lợi. Lưới mắt nhỏ, đánh ở bãi đẻ và phá rừng ngập mặn đều làm nguồn lợi suy giảm.`,
    },
    {
      kind: "tf",
      q: r`Một vùng biển quanh đảo có rạn san hô đẹp được lập thành khu bảo tồn biển. Trước đó, ở đây từng có người dùng thuốc nổ để đánh cá.`,
      statements: [
        { text: r`Dùng thuốc nổ đánh cá là hành vi bị pháp luật nghiêm cấm.`, answer: true, explain: r`Luật Thuỷ sản năm 2017 cấm dùng chất nổ, xung điện, chất độc để khai thác thuỷ sản.` },
        { text: r`Thuốc nổ chỉ làm chết cá lớn, không ảnh hưởng đến cá con và rạn san hô.`, answer: false, explain: r`Thuốc nổ giết mọi sinh vật trong vùng nổ, kể cả cá con, trứng, và phá vỡ rạn san hô.` },
        { text: r`Rạn san hô cần được bảo vệ vì là nơi sống, nơi sinh sản của nhiều loài thuỷ sản.`, answer: true, explain: r`Bảo vệ môi trường sống là một nhiệm vụ của bảo vệ nguồn lợi thuỷ sản.` },
        { text: r`Lập khu bảo tồn biển chỉ có lợi cho du lịch, không giúp gì cho ngư dân đánh bắt ở vùng xung quanh.`, answer: false, explain: r`Thuỷ sản sinh sản và lớn lên trong khu bảo tồn sẽ lan ra vùng xung quanh, nên ngư dân cũng được lợi lâu dài.` },
      ],
    },
  ],
};
