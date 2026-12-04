// Sinh học 12, chương 8 (Sinh thái học phục hồi, bảo tồn và phát triển bền vững): Phát triển bền vững.
const r = String.raw;

const pillars = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.8"><circle cx="180" cy="92" r="72"/><circle cx="132" cy="162" r="72" stroke-dasharray="7 4"/><circle cx="228" cy="162" r="72" stroke-dasharray="2 4"/></g>
<g stroke="none" text-anchor="middle"><text x="180" y="52" font-weight="bold">Kinh tế</text><text x="94" y="192" font-weight="bold">Xã hội</text><text x="268" y="192" font-weight="bold">Môi trường</text><text x="180" y="138" font-weight="bold">Bền</text><text x="180" y="153" font-weight="bold">vững</text></g>
</svg>`;

export default {
  title: "Phát triển bền vững",
  goals: [
    r`Phát biểu được khái niệm phát triển bền vững và mối quan hệ giữa kinh tế, xã hội, môi trường.`,
    r`Phân tích được cách sử dụng hợp lí tài nguyên thiên nhiên và các biện pháp hạn chế ô nhiễm môi trường.`,
    r`Nêu được vai trò của nông nghiệp bền vững, chính sách dân số và giáo dục môi trường.`,
    r`Đề xuất được những việc bản thân có thể làm để góp phần phát triển bền vững.`,
  ],
  blocks: [
    { type: "heading", text: "Phát triển bền vững là gì?" },
    {
      type: "text",
      text: r`Con người cần phát triển kinh tế để sống tốt hơn. Nhưng nếu phát triển bằng cách dùng cạn tài nguyên và làm bẩn môi trường thì thế hệ sau sẽ phải trả giá. Phát triển bền vững là cách phát triển tính đến cả người hôm nay lẫn người mai sau.`,
    },
    {
      type: "key",
      title: "Phát triển bền vững",
      text: r`Phát triển bền vững là sự phát triển đáp ứng được nhu cầu của thế hệ hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai.`,
    },
    {
      type: "figure",
      svg: pillars,
      caption: r`Ba trụ cột của phát triển bền vững: kinh tế, xã hội và môi trường. Chỉ khi cả ba cùng được bảo đảm (phần giao nhau ở giữa) thì sự phát triển mới bền vững.`,
    },
    {
      type: "list",
      items: [
        r`Kinh tế: tăng trưởng ổn định, dùng tài nguyên có hiệu quả, tiết kiệm.`,
        r`Xã hội: công bằng, xoá đói giảm nghèo, mọi người được học hành và chăm sóc sức khoẻ.`,
        r`Môi trường: giữ được tài nguyên, đa dạng sinh học và môi trường sống trong lành.`,
      ],
    },
    {
      type: "text",
      text: r`Ba mặt này tác động qua lại. Kinh tế phát triển tạo ra tiền để chăm lo xã hội và bảo vệ môi trường. Ngược lại, môi trường suy thoái làm mất nguồn nguyên liệu, gây bệnh tật, thiên tai và kéo lùi cả kinh tế lẫn xã hội.`,
    },
    { type: "heading", text: "Sử dụng hợp lí tài nguyên thiên nhiên" },
    {
      type: "table",
      table: {
        head: ["Loại tài nguyên", "Ví dụ", "Cách sử dụng hợp lí"],
        rows: [
          ["Tái sinh", "Đất, nước, rừng, sinh vật", "Khai thác không vượt quá khả năng tự phục hồi; vừa dùng vừa cải tạo, trồng lại, nuôi lại"],
          ["Không tái sinh", "Than đá, dầu mỏ, khí tự nhiên, khoáng sản", "Dùng tiết kiệm, tái chế, tìm vật liệu và năng lượng thay thế"],
          ["Năng lượng vĩnh cửu", "Ánh sáng mặt trời, gió, sóng, thuỷ triều", "Tăng cường sử dụng để thay dần nhiên liệu hoá thạch"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Đất: chống xói mòn, khô hạn, nhiễm mặn; luân canh, xen canh; không để đất trống đồi trọc.`,
        r`Nước: dùng tiết kiệm, không xả chất thải chưa xử lí ra sông hồ, giữ rừng đầu nguồn.`,
        r`Rừng: khai thác có kế hoạch đi đôi với trồng lại; bảo vệ rừng nguyên sinh, rừng phòng hộ.`,
        r`Năng lượng: tiết kiệm điện và nhiên liệu, phát triển năng lượng mặt trời, gió.`,
      ],
    },
    {
      type: "key",
      title: "Nguyên tắc với tài nguyên tái sinh",
      text: r`Tài nguyên tái sinh chỉ tái sinh được khi lượng khai thác không vượt quá lượng tự phục hồi. Khai thác nhanh hơn tốc độ phục hồi thì rừng, đất, nguồn cá cũng cạn kiệt.`,
    },
    {
      type: "example",
      q: r`Một hồ lớn có đàn cá khoảng $100$ tấn. Giả sử mỗi năm đàn cá tự tăng thêm khoảng $20$ tấn nhờ sinh sản và lớn lên. Xã A muốn khai thác $30$ tấn mỗi năm, xã B đề nghị chỉ khai thác $20$ tấn mỗi năm. Sau 5 năm, đàn cá còn bao nhiêu tấn theo mỗi phương án? Phương án nào bền vững?`,
      steps: [
        r`Mỗi năm: đàn cá cuối năm $=$ đàn cá đầu năm $+ 20$ tấn (tăng thêm) $-$ lượng khai thác.`,
        r`Phương án A: mỗi năm đàn cá giảm $30 - 20 = 10$ tấn.`,
        r`Sau 5 năm theo phương án A: $100 - 5 \cdot 10 = 50$ tấn. Đàn cá chỉ còn một nửa và vẫn tiếp tục giảm.`,
        r`Phương án B: khai thác đúng bằng lượng tăng thêm, nên đàn cá giữ nguyên $100$ tấn sau 5 năm.`,
        r`Thực tế đàn cá càng nhỏ thì lượng tăng thêm mỗi năm càng ít, nên phương án A còn làm cá cạn nhanh hơn phép tính trên.`,
        r`Kết luận: phương án B bền vững, vì lượng khai thác không vượt quá khả năng tự phục hồi của đàn cá. Xã A thu được nhiều hơn trong vài năm đầu nhưng sẽ mất nguồn cá về lâu dài.`,
      ],
    },
    { type: "heading", text: "Hạn chế ô nhiễm môi trường" },
    {
      type: "text",
      text: r`Ô nhiễm môi trường là khi các tính chất vật lí, hoá học, sinh học của môi trường bị thay đổi theo hướng gây hại cho con người và sinh vật. Nguyên nhân chủ yếu là chất thải từ công nghiệp, giao thông, nông nghiệp và sinh hoạt.`,
    },
    {
      type: "list",
      items: [
        r`Không khí: khói bụi, khí thải từ nhà máy và xe cộ. Khí $\mathrm{CO_2}$ từ đốt nhiên liệu hoá thạch làm tăng hiệu ứng nhà kính, góp phần gây biến đổi khí hậu.`,
        r`Nước: nước thải chưa xử lí, phân bón và thuốc bảo vệ thực vật dư thừa trôi xuống sông hồ.`,
        r`Đất: rác thải rắn, nhựa, hoá chất nông nghiệp, kim loại nặng.`,
        r`Biện pháp: xử lí chất thải trước khi thải ra môi trường; phân loại, tái chế, tái sử dụng rác; dùng năng lượng sạch và phương tiện công cộng; trồng cây xanh; dùng phân bón, thuốc bảo vệ thực vật đúng liều, đúng lúc; thực thi luật bảo vệ môi trường.`,
      ],
    },
    { type: "heading", text: "Nông nghiệp bền vững, dân số và giáo dục môi trường" },
    {
      type: "key",
      title: "Nông nghiệp bền vững",
      text: r`Nông nghiệp bền vững là nền nông nghiệp vừa bảo đảm đủ lương thực, thực phẩm và thu nhập cho người dân, vừa giữ được đất, nước, đa dạng sinh học và sức khoẻ con người cho lâu dài.`,
    },
    {
      type: "list",
      items: [
        r`Biện pháp: luân canh, xen canh; dùng phân hữu cơ và phân vi sinh; quản lí dịch hại tổng hợp (ưu tiên thiên địch, giống kháng bệnh, hạn chế thuốc hoá học); tưới tiết kiệm; tận dụng phụ phẩm (rơm rạ, phân chuồng) thay vì đốt bỏ hay xả thải.`,
        r`Dân số: dân số tăng nhanh làm nhu cầu về lương thực, đất ở, nước, năng lượng tăng theo, gây sức ép lên tài nguyên và môi trường. Chính sách dân số và kế hoạch hoá gia đình giúp giữ quy mô, cơ cấu dân số hợp lí và nâng cao chất lượng cuộc sống. Nhiều nơi còn phải đối mặt với già hoá dân số và mất cân bằng giới tính khi sinh.`,
        r`Giáo dục môi trường: giúp mỗi người hiểu vấn đề, có ý thức và thói quen sống thân thiện với môi trường. Luật chỉ có hiệu quả khi người dân hiểu và tự giác làm theo.`,
      ],
    },
    {
      type: "example",
      q: r`Một xã ven biển có hai đề xuất dùng $50$ ha rừng ngập mặn. Đề xuất 1: phá toàn bộ rừng làm đầm nuôi tôm công nghiệp, lợi nhuận cao ngay trong mấy năm đầu. Đề xuất 2: giữ rừng, nuôi tôm cua dưới tán rừng với mật độ thấp, kết hợp du lịch sinh thái, lợi nhuận mỗi năm thấp hơn. Hãy đánh giá hai đề xuất theo ba trụ cột của phát triển bền vững.`,
      steps: [
        r`Kinh tế: đề xuất 1 lãi cao lúc đầu, nhưng đầm nuôi mật độ cao dễ ô nhiễm, dịch bệnh, sau một số năm có thể phải bỏ hoang. Đề xuất 2 lãi thấp hơn mỗi năm nhưng kéo dài ổn định.`,
        r`Xã hội: đề xuất 1 đem lợi cho một số ít chủ đầm; khi mất rừng, cả xã mất nguồn tôm cua cá tự nhiên và mất lớp chắn sóng, bão. Đề xuất 2 tạo việc làm cho nhiều hộ và giữ an toàn cho khu dân cư.`,
        r`Môi trường: đề xuất 1 làm mất nơi ở của nhiều loài, mất bãi đẻ của tôm cá, nước thải đầm tôm gây ô nhiễm. Đề xuất 2 giữ được rừng và đa dạng sinh học.`,
        r`So sánh: đề xuất 1 chỉ đạt mục tiêu kinh tế trước mắt, làm hại hai trụ cột còn lại và hại cả lợi ích của thế hệ sau.`,
        r`Kết luận: đề xuất 2 phù hợp với phát triển bền vững vì bảo đảm được cả ba mặt kinh tế, xã hội và môi trường.`,
      ],
    },
    { type: "heading", text: "Học sinh có thể làm gì?" },
    {
      type: "list",
      items: [
        r`Tiết kiệm điện, nước, giấy; tắt thiết bị khi không dùng.`,
        r`Giảm đồ nhựa dùng một lần; phân loại rác; dùng lại và tái chế những thứ còn dùng được.`,
        r`Đi bộ, đi xe đạp hoặc dùng phương tiện công cộng khi có thể.`,
        r`Trồng và chăm sóc cây xanh; không mua bán, sử dụng sản phẩm từ động vật hoang dã.`,
        r`Tìm hiểu và chia sẻ kiến thức về môi trường với gia đình, bạn bè.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Phát triển bền vững không có nghĩa là ngừng phát triển kinh tế để giữ môi trường. Đó là phát triển kinh tế đi cùng công bằng xã hội và bảo vệ môi trường.`,
        r`Tài nguyên tái sinh không phải là vô hạn. Rừng, đất, nguồn cá vẫn cạn kiệt nếu khai thác quá khả năng phục hồi.`,
        r`Rừng, nước, đất là tài nguyên tái sinh. Than đá, dầu mỏ là tài nguyên không tái sinh. Mặt trời, gió là năng lượng vĩnh cửu.`,
        r`Trong đề thi tốt nghiệp, phần này thường hỏi nhận biết khái niệm, phân loại tài nguyên, chọn biện pháp phù hợp, hoặc cho một tình huống thực tế để nhận xét đúng sai.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phát triển bền vững là sự phát triển`,
      options: [
        r`đạt tốc độ tăng trưởng kinh tế cao nhất có thể trong thời gian ngắn nhất.`,
        r`đáp ứng nhu cầu của thế hệ hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai.`,
        r`ngừng khai thác mọi tài nguyên thiên nhiên để giữ nguyên trạng môi trường.`,
        r`chỉ dựa vào việc khai thác các tài nguyên không tái sinh.`,
      ],
      answer: 1,
      explain: r`Đó là khái niệm phát triển bền vững. Nó không đòi hỏi ngừng khai thác tài nguyên, cũng không phải là tăng trưởng kinh tế bằng mọi giá.`,
    },
    {
      kind: "choice",
      q: r`Loại khí nào sau đây được thải ra nhiều khi đốt than đá, dầu mỏ và là khí chính làm tăng hiệu ứng nhà kính?`,
      options: [r`$\mathrm{CO_2}$.`, r`$\mathrm{O_2}$.`, r`$\mathrm{N_2}$.`, r`$\mathrm{H_2}$.`],
      answer: 0,
      explain: r`Đốt nhiên liệu hoá thạch (than đá, dầu mỏ, khí tự nhiên) thải ra lượng lớn $\mathrm{CO_2}$. Khí này giữ nhiệt trong khí quyển, làm tăng hiệu ứng nhà kính.`,
    },
    {
      kind: "tf",
      q: r`Một hợp tác xã trồng lúa muốn chuyển sang canh tác theo hướng nông nghiệp bền vững. Xét các đề xuất và nhận định sau.`,
      statements: [
        {
          text: r`Thả thiên địch và trồng giống lúa kháng sâu bệnh để giảm lượng thuốc trừ sâu hoá học là phù hợp với nông nghiệp bền vững.`,
          answer: true,
          explain: r`Giảm thuốc hoá học thì giảm ô nhiễm đất, nước, giảm tồn dư trong nông sản và bảo vệ các loài có ích.`,
        },
        {
          text: r`Đốt hết rơm rạ ngay trên đồng sau thu hoạch là cách xử lí phụ phẩm thân thiện với môi trường nhất.`,
          answer: false,
          explain: r`Đốt rơm rạ gây khói bụi, thải $\mathrm{CO_2}$ và làm mất chất hữu cơ có thể trả lại cho đất. Nên tận dụng rơm rạ làm phân ủ, trồng nấm, thức ăn cho gia súc.`,
        },
        {
          text: r`Bón phân hoá học càng nhiều thì canh tác càng bền vững vì năng suất lúa càng tăng.`,
          answer: false,
          explain: r`Bón quá mức cây không dùng hết, phân dư trôi xuống sông hồ gây ô nhiễm nước và làm đất thoái hoá. Cần bón đúng liều, kết hợp phân hữu cơ.`,
        },
        {
          text: r`Luân canh lúa với cây họ Đậu giúp bổ sung nitrogen cho đất nhờ vi khuẩn cố định nitrogen sống trong nốt sần rễ cây họ Đậu.`,
          answer: true,
          explain: r`Vi khuẩn nốt sần cộng sinh ở rễ cây họ Đậu cố định $\mathrm{N_2}$ của không khí, làm giàu nitrogen cho đất, giảm nhu cầu phân đạm hoá học.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một tỉnh có $2$ triệu dân. Trong một năm, trung bình cứ $1\,000$ người dân thì có $16$ trẻ được sinh ra và $6$ người chết. Bỏ qua di cư, sau năm đó dân số của tỉnh tăng thêm bao nhiêu nghìn người?`,
      answer: "20",
      steps: [
        r`Cứ $1\,000$ dân thì số người tăng thêm trong năm là $16 - 6 = 10$ người.`,
        r`Tỉ lệ tăng tự nhiên: $\dfrac{10}{1\,000} = 1\%$.`,
        r`Số người tăng thêm: $2\,000\,000 \cdot 1\% = 20\,000$ người.`,
        r`$20\,000$ người $= 20$ nghìn người. Đáp án: $20$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một nhà máy giấy đặt cạnh một con sông. Để giảm chi phí, nhà máy xả nước thải chưa xử lí ra sông. Lợi nhuận của nhà máy tăng, nhưng cá trên sông chết dần và người dân quanh vùng thiếu nước sạch.`,
      statements: [
        {
          text: r`Cách làm của nhà máy không bền vững, vì lợi ích kinh tế đạt được bằng cách gây hại cho môi trường và đời sống người dân.`,
          answer: true,
          explain: r`Phát triển bền vững đòi hỏi bảo đảm cả ba mặt kinh tế, xã hội và môi trường. Ở đây chỉ có lợi ích kinh tế của nhà máy tăng.`,
        },
        {
          text: r`Theo quan điểm phát triển bền vững, giải pháp đúng là đóng cửa mọi nhà máy để giữ môi trường.`,
          answer: false,
          explain: r`Phát triển bền vững không phải là ngừng phát triển kinh tế. Giải pháp là sản xuất sạch hơn: xử lí chất thải, tiết kiệm nguyên liệu, tái sử dụng nước.`,
        },
        {
          text: r`Giáo dục bảo vệ môi trường chỉ cần dành cho công nhân và chủ nhà máy, không cần cho học sinh và người dân.`,
          answer: false,
          explain: r`Bảo vệ môi trường là việc của mọi người. Người dân và học sinh hiểu biết thì mới có thói quen đúng và mới giám sát được các hành vi gây ô nhiễm.`,
        },
        {
          text: r`Xây hệ thống xử lí nước thải đạt chuẩn trước khi xả ra sông là biện pháp hạn chế ô nhiễm nguồn nước.`,
          answer: true,
          explain: r`Xử lí chất thải ngay tại nơi phát sinh, trước khi thải ra môi trường, là biện pháp trực tiếp để hạn chế ô nhiễm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào sau đây của học sinh KHÔNG góp phần vào phát triển bền vững?`,
      options: [
        r`Phân loại rác và mang chai nhựa, giấy vụn đi tái chế.`,
        r`Tắt đèn, quạt khi ra khỏi phòng học.`,
        r`Dùng túi nylon và hộp xốp dùng một lần cho mỗi bữa ăn để đỡ phải rửa.`,
        r`Đi xe đạp hoặc xe buýt đến trường thay vì nhờ chở bằng xe máy.`,
      ],
      answer: 2,
      explain: r`Túi nylon và hộp xốp dùng một lần tạo ra nhiều rác thải nhựa rất khó phân huỷ, gây ô nhiễm đất và nước. Ba việc còn lại giúp tiết kiệm tài nguyên, năng lượng và giảm chất thải.`,
    },
  ],
};
