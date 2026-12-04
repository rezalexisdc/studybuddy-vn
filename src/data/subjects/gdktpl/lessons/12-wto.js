// GDKTPL 12, Chủ đề 9 (Một số vấn đề cơ bản của luật quốc tế): Các nguyên tắc cơ bản của Tổ chức Thương mại Thế giới.
const r = String.raw;

export default {
  title: "Các nguyên tắc cơ bản của Tổ chức Thương mại Thế giới",
  goals: [
    r`Nêu được WTO là gì và Việt Nam gia nhập WTO khi nào.`,
    r`Trình bày được các nguyên tắc cơ bản của WTO.`,
    r`Nhận ra được nguyên tắc nào được thực hiện hoặc bị vi phạm trong một tình huống thương mại.`,
  ],
  blocks: [
    { type: "heading", text: "WTO là gì?" },
    {
      type: "text",
      text: r`Tổ chức Thương mại Thế giới (World Trade Organization, viết tắt WTO) là tổ chức quốc tế lớn nhất về thương mại, thành lập ngày 1 tháng 1 năm 1995, trụ sở ở Giơ-ne-vơ (Thuỵ Sĩ). WTO kế tục Hiệp định chung về Thuế quan và Thương mại (GATT) có từ năm 1947.`,
    },
    {
      type: "list",
      items: [
        r`WTO đặt ra luật chơi chung cho thương mại hàng hoá, thương mại dịch vụ và sở hữu trí tuệ giữa các thành viên.`,
        r`WTO là diễn đàn để các thành viên đàm phán mở cửa thị trường, là nơi giám sát chính sách thương mại và giải quyết tranh chấp thương mại giữa các thành viên.`,
        r`Mục tiêu: thương mại tự do hơn, công bằng hơn, dễ dự đoán hơn, qua đó nâng cao mức sống và tạo việc làm.`,
      ],
    },
    {
      type: "key",
      title: "Việt Nam và WTO",
      text: r`Việt Nam chính thức trở thành thành viên thứ 150 của WTO ngày 11 tháng 1 năm 2007. Là thành viên, Việt Nam được hưởng các quyền và phải thực hiện đầy đủ các nguyên tắc, cam kết của WTO.`,
    },
    { type: "heading", text: "Các nguyên tắc cơ bản" },
    {
      type: "text",
      text: r`Nguyên tắc đầu tiên là không phân biệt đối xử. Nó gồm hai nguyên tắc nhỏ rất hay bị hỏi: tối huệ quốc và đối xử quốc gia.`,
    },
    {
      type: "table",
      table: {
        head: ["Nguyên tắc", "Nội dung", "Ví dụ"],
        rows: [
          [
            r`Tối huệ quốc (MFN)`,
            r`Một thành viên dành ưu đãi (thuế, thủ tục...) cho hàng hoá, dịch vụ của một nước nào thì phải dành ngay ưu đãi đó cho hàng hoá, dịch vụ tương tự của mọi thành viên khác. Đối xử bình đẳng giữa các nước với nhau.`,
            r`Giảm thuế nhập khẩu gạo cho thành viên B thì cũng phải giảm cho gạo của thành viên C, D...`,
          ],
          [
            r`Đối xử quốc gia (NT)`,
            r`Hàng hoá, dịch vụ nước ngoài khi đã vào thị trường thì được đối xử không kém thuận lợi hơn hàng hoá, dịch vụ tương tự trong nước. Đối xử bình đẳng giữa hàng ngoại và hàng nội.`,
            r`Sữa nhập khẩu đã thông quan chịu cùng mức thuế, cùng quy định bán hàng như sữa sản xuất trong nước.`,
          ],
          [
            r`Mở cửa thị trường (tự do hoá thương mại)`,
            r`Các thành viên từng bước cắt giảm thuế quan và dỡ bỏ các hàng rào phi thuế quan (hạn ngạch, cấm nhập, giấy phép...) theo lộ trình đã cam kết.`,
            r`Cam kết giảm dần thuế nhập khẩu ô tô trong một số năm.`,
          ],
          [
            r`Thương mại công bằng (cạnh tranh công bằng)`,
            r`Hạn chế các biện pháp cạnh tranh không lành mạnh như bán phá giá, trợ cấp làm méo mó thương mại. Thành viên bị thiệt hại được áp dụng biện pháp đối phó theo đúng quy định.`,
            r`Điều tra rồi áp thuế chống bán phá giá với thép nhập khẩu bán phá giá.`,
          ],
          [
            r`Minh bạch`,
            r`Thành viên phải công bố công khai, kịp thời các luật, quy định, chính sách thương mại và thông báo những thay đổi cho WTO, để doanh nghiệp và các nước khác biết trước.`,
            r`Đăng công khai quy định mới về kiểm tra hàng nhập khẩu trước khi áp dụng.`,
          ],
          [
            r`Ưu đãi hơn cho các nước đang phát triển`,
            r`Các nước đang phát triển và kém phát triển được hưởng ưu đãi: thời gian thực hiện cam kết dài hơn, mức cam kết thấp hơn, được hỗ trợ kĩ thuật.`,
            r`Nước đang phát triển được kéo dài thời gian cắt giảm thuế hơn nước phát triển.`,
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Phân biệt tối huệ quốc và đối xử quốc gia",
      text: r`Tối huệ quốc: so hàng của nước này với hàng của nước khác (ngoại với ngoại), thường xảy ra ở cửa khẩu. Đối xử quốc gia: so hàng nhập khẩu với hàng trong nước (ngoại với nội), xảy ra sau khi hàng đã vào thị trường.`,
    },
    {
      type: "text",
      text: r`Các nguyên tắc đều có ngoại lệ được WTO cho phép. Ví dụ: các nước trong một khu vực thương mại tự do được dành cho nhau thuế thấp hơn mà không phải mở rộng cho mọi thành viên; thành viên được hạn chế nhập khẩu để bảo vệ sức khoẻ con người, môi trường, an ninh quốc gia.`,
    },
    {
      type: "example",
      q: r`A, B, C đều là thành viên WTO, không cùng thuộc khu vực thương mại tự do nào và không có trường hợp ngoại lệ nào được WTO cho phép. Nước A đánh thuế nhập khẩu 5% với xe máy của nước B nhưng 20% với xe máy cùng loại của nước C. Ngoài ra, xe máy nhập khẩu khi bán ở nước A phải chịu thêm một khoản phí lưu hành mà xe máy sản xuất tại nước A không phải chịu. Nước A vi phạm những nguyên tắc nào?`,
      steps: [
        r`Tách tình huống thành hai việc: (1) thuế nhập khẩu khác nhau giữa xe của B và xe của C; (2) khoản phí chỉ thu với xe nhập khẩu, không thu với xe trong nước.`,
        r`Việc (1): so sánh hàng của hai nước ngoài với nhau, ngay ở khâu nhập khẩu. A dành ưu đãi cho B mà không dành cho C, lại không thuộc ngoại lệ nào. Đây là vi phạm nguyên tắc tối huệ quốc.`,
        r`Việc (2): so sánh hàng nhập khẩu với hàng trong nước, sau khi hàng đã vào thị trường. Xe nhập khẩu bị đối xử kém thuận lợi hơn xe nội. Đây là vi phạm nguyên tắc đối xử quốc gia.`,
        r`Kết luận: nước A vi phạm cả nguyên tắc tối huệ quốc và nguyên tắc đối xử quốc gia, tức là vi phạm nguyên tắc không phân biệt đối xử.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`"Tối huệ quốc" không có nghĩa là ưu ái đặc biệt cho một nước. Nó có nghĩa ngược lại: mọi thành viên đều được hưởng mức ưu đãi tốt nhất, không ai bị phân biệt.`,
        r`Thuế nhập khẩu tự nó không vi phạm đối xử quốc gia. Nguyên tắc này chỉ cấm phân biệt sau khi hàng đã qua cửa khẩu.`,
        r`Áp thuế chống bán phá giá đúng quy định không trái với tự do hoá thương mại. Đó là cách bảo vệ thương mại công bằng.`,
        r`Tự do hoá thương mại không phải là bỏ ngay mọi loại thuế. Việc mở cửa đi theo lộ trình mà các bên đã đàm phán.`,
        r`WTO giải quyết tranh chấp giữa các thành viên (quốc gia, vùng lãnh thổ), không xử tranh chấp hợp đồng giữa hai doanh nghiệp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việt Nam chính thức trở thành thành viên của Tổ chức Thương mại Thế giới (WTO) vào năm nào?`,
      options: [r`Năm 2007.`, r`Năm 1995.`, r`Năm 1998.`, r`Năm 2015.`],
      answer: 0,
      explain: r`Việt Nam trở thành thành viên thứ 150 của WTO ngày 11 tháng 1 năm 2007. Năm 1995 là năm WTO được thành lập (cũng là năm Việt Nam gia nhập ASEAN).`,
    },
    {
      kind: "choice",
      q: r`A, B, C đều là thành viên WTO, không cùng thuộc khu vực thương mại tự do nào và không có trường hợp ngoại lệ nào được WTO cho phép. Nước A giảm thuế nhập khẩu cà phê của nước B từ 15% xuống 5% nhưng vẫn giữ mức 15% với cà phê cùng loại của nước C. Nước A đã vi phạm nguyên tắc nào?`,
      options: [r`Minh bạch.`, r`Đối xử quốc gia.`, r`Tối huệ quốc.`, r`Ưu đãi hơn cho các nước đang phát triển.`],
      answer: 2,
      steps: [
        r`Việc đã xảy ra: A cho cà phê của B hưởng thuế thấp, nhưng không cho cà phê cùng loại của C hưởng mức đó.`,
        r`Quy tắc: theo nguyên tắc tối huệ quốc, ưu đãi dành cho hàng hoá của một nước phải được dành ngay cho hàng hoá tương tự của mọi thành viên khác.`,
        r`Áp dụng: đây là phân biệt giữa hàng của hai nước ngoài với nhau, và không thuộc ngoại lệ nào (các nước không cùng khu vực thương mại tự do). Cà phê trong nước của A không được nhắc đến, nên không phải vấn đề đối xử quốc gia.`,
        r`Kết luận: A vi phạm nguyên tắc tối huệ quốc.`,
      ],
    },
    {
      kind: "choice",
      q: r`Nước D là thành viên WTO. Bia nhập khẩu sau khi đã nộp thuế nhập khẩu và được thông quan vào nước D phải chịu thuế tiêu thụ 10%, trong khi bia cùng loại sản xuất tại nước D chỉ chịu 5%. Quy định này trái với nguyên tắc nào?`,
      options: [r`Tối huệ quốc.`, r`Đối xử quốc gia.`, r`Mở cửa thị trường.`, r`Minh bạch.`],
      answer: 1,
      steps: [
        r`Việc đã xảy ra: bia nhập khẩu đã vào thị trường nước D nhưng bị đánh thuế nội địa cao hơn bia cùng loại sản xuất trong nước.`,
        r`Quy tắc: theo nguyên tắc đối xử quốc gia, hàng nhập khẩu khi đã vào thị trường phải được đối xử không kém thuận lợi hơn hàng tương tự trong nước.`,
        r`Áp dụng: đây là phân biệt giữa hàng ngoại và hàng nội, không phải giữa hàng của các nước ngoài với nhau, nên không phải tối huệ quốc.`,
        r`Kết luận: quy định của nước D trái với nguyên tắc đối xử quốc gia.`,
      ],
    },
    {
      kind: "choice",
      q: r`Nước E là thành viên WTO. Cơ quan quản lí của nước E đặt ra thủ tục kiểm tra mới với hàng nhập khẩu và áp dụng ngay, nhưng không công bố văn bản và không thông báo cho ai. Nhiều lô hàng nước ngoài bị ách lại ở cảng vì doanh nghiệp không biết thủ tục mới. Nước E đã không thực hiện nguyên tắc nào?`,
      options: [r`Tối huệ quốc.`, r`Đối xử quốc gia.`, r`Ưu đãi hơn cho các nước đang phát triển.`, r`Minh bạch.`],
      answer: 3,
      explain: r`Nguyên tắc minh bạch buộc thành viên công bố công khai, kịp thời các quy định về thương mại để doanh nghiệp và các nước khác biết trước. Nước E áp dụng quy định mà không công bố là trái nguyên tắc này. Thủ tục áp dụng chung cho mọi hàng nhập khẩu nên tình huống không cho thấy sự phân biệt giữa các nước.`,
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau. V là một nước đang phát triển, vừa gia nhập WTO. Theo cam kết, V cắt giảm dần thuế nhập khẩu ô tô trong 7 năm, dài hơn thời hạn mà các nước phát triển phải thực hiện. Ít lâu sau, các doanh nghiệp của nước S (cũng là thành viên WTO) bán thép vào V với giá thấp hơn nhiều so với giá họ bán ở chính nước S, khiến ngành thép của V thiệt hại nặng. Sau khi điều tra theo đúng quy định của WTO, V áp thuế chống bán phá giá với thép của S.`,
      statements: [
        {
          text: r`Việc doanh nghiệp nước S bán thép như trên là cạnh tranh công bằng vì doanh nghiệp nào cũng có quyền tự định giá.`,
          answer: false,
          explain: r`Bán hàng sang nước khác với giá thấp hơn giá bán ở nước mình, gây thiệt hại cho ngành sản xuất của nước nhập khẩu, là bán phá giá. Đây là hành vi cạnh tranh không lành mạnh mà WTO cho phép đối phó.`,
        },
        {
          text: r`Việc V được thực hiện cam kết trong thời gian dài hơn các nước phát triển thể hiện nguyên tắc ưu đãi hơn cho các nước đang phát triển.`,
          answer: true,
          explain: r`Thời gian chuyển đổi dài hơn là một trong những ưu đãi WTO dành cho các nước đang phát triển và kém phát triển.`,
        },
        {
          text: r`Khi áp thuế chống bán phá giá với thép của S, nước V đã vi phạm nguyên tắc tự do hoá thương mại của WTO.`,
          answer: false,
          steps: [
            r`Thép của S được bán vào V với giá thấp hơn giá ở nước S và gây thiệt hại nặng cho ngành thép của V: đây là bán phá giá.`,
            r`Theo nguyên tắc thương mại công bằng, thành viên bị thiệt hại được áp dụng biện pháp chống bán phá giá sau khi điều tra đúng quy định.`,
            r`V đã điều tra theo đúng quy định của WTO rồi mới áp thuế, nên không vi phạm. Nhận định sai.`,
          ],
        },
        {
          text: r`Việc V cắt giảm dần thuế nhập khẩu ô tô theo cam kết thể hiện nguyên tắc mở cửa thị trường.`,
          answer: true,
          explain: r`Mở cửa thị trường (tự do hoá thương mại) là từng bước cắt giảm thuế quan và hàng rào phi thuế quan theo lộ trình đã cam kết.`,
        },
      ],
    },
  ],
};
