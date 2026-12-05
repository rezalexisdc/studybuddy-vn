// Công nghệ 12 (Nông nghiệp), chương 4: Vai trò và triển vọng của thuỷ sản.
const r = String.raw;

export default {
  title: "Vai trò và triển vọng của thuỷ sản",
  goals: [
    r`Trình bày được vai trò của thuỷ sản đối với đời sống con người và nền kinh tế.`,
    r`Nêu được triển vọng phát triển của ngành thuỷ sản ở nước ta.`,
    r`Kể được một số ngành nghề trong thuỷ sản và yêu cầu đối với người lao động.`,
  ],
  blocks: [
    { type: "heading", text: "Thuỷ sản là gì?" },
    {
      type: "text",
      text: r`Thuỷ sản là các loài sinh vật sống trong nước mà con người nuôi hoặc khai thác để dùng: cá, tôm, cua, nghêu, sò, hàu, mực, rong biển... Ngành thuỷ sản gồm ba mảng lớn: nuôi trồng thuỷ sản, khai thác thuỷ sản (đánh bắt ngoài tự nhiên) và chế biến, buôn bán sản phẩm thuỷ sản.`,
    },
    {
      type: "text",
      text: r`Nước ta có bờ biển dài, nhiều sông ngòi, ao hồ, đầm phá và vùng nước lợ ven biển. Khí hậu nhiệt đới ấm quanh năm nên nhiều loài lớn nhanh và nuôi được nhiều vụ. Đây là điều kiện rất thuận lợi để phát triển thuỷ sản.`,
    },

    { type: "heading", text: "Vai trò của thuỷ sản" },
    {
      type: "table",
      table: {
        head: ["Vai trò", "Thể hiện ở đâu"],
        rows: [
          ["Cung cấp thực phẩm", "Cá, tôm giàu protein dễ tiêu, chất béo tốt, khoáng chất; là nguồn đạm quan trọng trong bữa ăn của người Việt"],
          ["Cung cấp nguyên liệu", "Nguyên liệu cho chế biến thực phẩm, xuất khẩu; phụ phẩm làm bột cá cho thức ăn chăn nuôi, làm phân bón, dược phẩm, mĩ phẩm"],
          ["Xuất khẩu, thu ngoại tệ", "Tôm và cá tra là hai mặt hàng xuất khẩu chủ lực; nước ta là một trong những nước xuất khẩu thuỷ sản hàng đầu thế giới"],
          ["Tạo việc làm, tăng thu nhập", "Thu hút nhiều lao động ở nông thôn, ven biển: nuôi, đánh bắt, sản xuất giống, thức ăn, chế biến, dịch vụ"],
          ["Bảo vệ chủ quyền biển đảo", "Ngư dân bám biển, đánh bắt xa bờ góp phần khẳng định chủ quyền vùng biển"],
          ["Bảo vệ môi trường, sinh thái", "Một số loài như nghêu, hàu lọc nước; nuôi kết hợp (tôm - lúa, tôm - rừng) giữ được rừng ngập mặn và đồng ruộng"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh sáu vai trò",
      text: r`Thực phẩm, nguyên liệu, xuất khẩu, việc làm, chủ quyền biển đảo, môi trường. Khi gặp câu hỏi "vai trò nào", hãy hỏi lại: hoạt động đó giúp ai và giúp bằng cách nào.`,
    },

    { type: "heading", text: "Triển vọng phát triển" },
    {
      type: "text",
      text: r`Nguồn lợi thuỷ sản tự nhiên, nhất là ở vùng biển gần bờ, đang giảm vì bị khai thác quá mức. Vì vậy hướng đi chính là phát triển nuôi trồng một cách bền vững, còn khai thác thì phải có kiểm soát. Ở nước ta, sản lượng nuôi trồng hiện đã lớn hơn sản lượng khai thác.`,
    },
    {
      type: "list",
      items: [
        r`Nuôi theo hướng công nghệ cao: ao lót bạt, nhà màng, hệ thống tuần hoàn nước, cảm biến tự động, giúp năng suất cao và ít phụ thuộc thời tiết.`,
        r`Nuôi theo tiêu chuẩn (VietGAP, các chứng nhận quốc tế) để sản phẩm an toàn, truy xuất được nguồn gốc, bán được ở thị trường khó tính.`,
        r`Mở rộng nuôi biển xa bờ bằng lồng chắc chắn hơn, đa dạng loài nuôi (cá biển, tôm hùm, nhuyễn thể, rong biển).`,
        r`Chủ động con giống tốt nhờ chọn giống và công nghệ sinh học, giảm phụ thuộc giống bắt ngoài tự nhiên.`,
        r`Chế biến sâu: làm ra sản phẩm giá trị cao (đồ ăn sẵn, chế phẩm từ phụ phẩm) thay vì chỉ bán nguyên liệu thô.`,
        r`Khai thác có trách nhiệm: giảm đánh bắt ven bờ, tăng đánh bắt xa bờ, ghi nhật kí khai thác, chống khai thác bất hợp pháp.`,
      ],
    },

    { type: "heading", text: "Ngành nghề và yêu cầu với người lao động" },
    {
      type: "text",
      text: r`Ngành thuỷ sản cần người ở nhiều vị trí: kĩ sư nuôi trồng thuỷ sản, kĩ thuật viên sản xuất giống, cán bộ phòng và trị bệnh thuỷ sản, kĩ sư chế biến, người làm thức ăn thuỷ sản, cán bộ quản lí và bảo vệ nguồn lợi, người kinh doanh, xuất khẩu.`,
    },
    {
      type: "list",
      items: [
        r`Có kiến thức và kĩ năng về sinh học của loài nuôi, môi trường nước, thức ăn, bệnh.`,
        r`Có sức khoẻ, chịu được công việc ngoài trời, sông nước.`,
        r`Cẩn thận, kiên trì, có trách nhiệm với sản phẩm và môi trường.`,
        r`Chịu khó học hỏi để dùng được máy móc, công nghệ mới.`,
      ],
    },

    {
      type: "example",
      q: r`Một vùng ven biển có nhiều đầm nước lợ đang bỏ hoang. Chính quyền định hướng người dân nuôi nghêu và tôm kết hợp, có hợp tác xã bao tiêu sản phẩm cho nhà máy chế biến. Hãy chỉ ra những vai trò của thuỷ sản thể hiện trong mô hình này.`,
      steps: [
        r`Thực phẩm: nghêu và tôm là thực phẩm giàu protein cho thị trường.`,
        r`Nguyên liệu: sản phẩm đi vào nhà máy chế biến, có thể để xuất khẩu.`,
        r`Việc làm, thu nhập: người dân có việc ổn định trên vùng đầm trước đây bỏ hoang.`,
        r`Môi trường: nghêu ăn lọc nên góp phần làm sạch nước đầm.`,
        r`Kết luận: mô hình thể hiện các vai trò cung cấp thực phẩm, nguyên liệu, tạo việc làm và bảo vệ môi trường.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hai mặt hàng thuỷ sản xuất khẩu chủ lực của nước ta là`,
      options: [r`cá hồi và cá tầm.`, r`tôm và cá tra.`, r`mực và rong biển.`, r`cua và ba ba.`],
      answer: 1,
      explain: r`Tôm (tôm sú, tôm thẻ chân trắng) và cá tra là hai mặt hàng mang về nhiều ngoại tệ nhất. Cá hồi, cá tầm chỉ nuôi ở vùng núi cao, sản lượng nhỏ.`,
    },
    {
      kind: "choice",
      q: r`Ngư dân đánh bắt ở các vùng biển xa bờ thể hiện rõ nhất vai trò nào của thuỷ sản?`,
      options: [
        r`Góp phần bảo vệ chủ quyền biển đảo.`,
        r`Cung cấp nguyên liệu làm phân bón.`,
        r`Làm sạch nguồn nước ven bờ.`,
        r`Giảm chi phí thức ăn cho ao nuôi.`,
      ],
      answer: 0,
      explain: r`Sự có mặt thường xuyên của tàu cá Việt Nam trên các vùng biển xa là một cách khẳng định chủ quyền. Các vai trò khác không gắn với việc ra khơi xa.`,
    },
    {
      kind: "choice",
      q: r`Hướng phát triển nào sau đây không phù hợp với ngành thuỷ sản nước ta hiện nay?`,
      options: [
        r`Nuôi theo tiêu chuẩn VietGAP để truy xuất được nguồn gốc.`,
        r`Ứng dụng cảm biến và hệ thống tuần hoàn nước trong nuôi.`,
        r`Tăng mạnh số tàu đánh bắt ở vùng biển gần bờ.`,
        r`Chế biến sâu để nâng giá trị sản phẩm.`,
      ],
      answer: 2,
      explain: r`Nguồn lợi ven bờ đang bị khai thác quá mức. Hướng đúng là giảm đánh bắt gần bờ, khai thác có kiểm soát, còn các phương án kia đều là định hướng đang được khuyến khích.`,
    },
    {
      kind: "tf",
      q: r`Các phát biểu sau về vai trò và triển vọng của thuỷ sản đúng hay sai?`,
      statements: [
        {
          text: r`Phụ phẩm từ chế biến cá có thể dùng làm bột cá cho thức ăn chăn nuôi.`,
          answer: true,
          explain: r`Đầu, xương, ruột cá được tận dụng làm bột cá, dầu cá, vừa tăng giá trị vừa giảm chất thải.`,
        },
        {
          text: r`Vì nguồn lợi tự nhiên còn rất dồi dào nên ngành thuỷ sản nên dựa chủ yếu vào khai thác.`,
          answer: false,
          explain: r`Nguồn lợi tự nhiên, nhất là ven bờ, đang giảm. Hướng phát triển chính là nuôi trồng bền vững.`,
        },
        {
          text: r`Khí hậu nhiệt đới giúp nhiều loài thuỷ sản ở nước ta lớn nhanh và nuôi được nhiều vụ.`,
          answer: true,
          explain: r`Nhiệt độ ấm quanh năm làm cá, tôm ăn khoẻ, lớn nhanh, mùa nuôi kéo dài.`,
        },
        {
          text: r`Người làm nghề nuôi thuỷ sản chỉ cần sức khoẻ, không cần kiến thức về môi trường nước.`,
          answer: false,
          explain: r`Môi trường nước quyết định cá, tôm sống khoẻ hay chết. Người nuôi phải hiểu và đo được các chỉ tiêu của nước.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Mô hình nuôi tôm kết hợp với giữ rừng ngập mặn thể hiện rõ nhất vai trò nào?`,
      options: [
        r`Cung cấp nguyên liệu cho ngành dược phẩm.`,
        r`Thu ngoại tệ nhờ xuất khẩu rong biển.`,
        r`Đảm bảo chủ quyền vùng biển xa bờ.`,
        r`Vừa có thu nhập vừa bảo vệ môi trường, hệ sinh thái.`,
      ],
      answer: 3,
      explain: r`Tôm sống dưới tán rừng, người dân có thu nhập mà không phải chặt rừng để đào ao. Rừng ngập mặn được giữ lại, bảo vệ bờ biển và nơi sống của nhiều loài.`,
    },
  ],
};
