// GDKTPL 10, Thị trường và cơ chế thị trường: Thị trường.
const r = String.raw;

export default {
  title: "Thị trường",
  goals: [
    r`Nêu được khái niệm thị trường và các yếu tố cơ bản của thị trường.`,
    r`Phân loại được thị trường theo các tiêu chí khác nhau.`,
    r`Giải thích được các chức năng của thị trường và vận dụng để đưa ra lựa chọn khi sản xuất, mua bán.`,
  ],
  blocks: [
    { type: "heading", text: "Thị trường là gì?" },
    {
      type: "text",
      text: r`Nhắc đến thị trường, nhiều bạn nghĩ ngay đến cái chợ. Chợ đúng là một thị trường, nhưng thị trường rộng hơn nhiều. Mua sách trên mạng, đặt vé máy bay qua ứng dụng, một công ty Việt Nam bán gạo sang châu Phi: đều là thị trường, dù người mua và người bán có thể không bao giờ gặp mặt.`,
    },
    {
      type: "key",
      title: "Thị trường",
      text: r`Thị trường là tổng hoà các mối quan hệ kinh tế, trong đó nhu cầu của các chủ thể được đáp ứng thông qua việc trao đổi, mua bán, với sự xác định giá cả và số lượng hàng hoá, dịch vụ tương ứng.`,
    },
    {
      type: "list",
      items: [
        r`Các yếu tố cơ bản của thị trường: hàng hoá, tiền tệ, người mua, người bán.`,
        r`Từ các yếu tố đó hình thành các quan hệ: hàng hoá - tiền tệ, mua - bán, cung - cầu, giá cả hàng hoá.`,
        r`Thị trường có thể là một nơi cụ thể (chợ, siêu thị, hội chợ) hoặc không có địa điểm cố định (mua bán qua mạng, qua điện thoại).`,
      ],
    },
    { type: "heading", text: "Các loại thị trường" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí phân loại", "Các loại thị trường", "Ví dụ"],
        rows: [
          [r`Đối tượng giao dịch, mua bán`, r`Thị trường hàng hoá; thị trường dịch vụ`, r`Thị trường gạo, ô tô; thị trường du lịch, viễn thông`],
          [r`Phạm vi các quan hệ`, r`Thị trường trong nước; thị trường thế giới`, r`Bán rau ở chợ trong tỉnh; xuất khẩu cà phê sang châu Âu`],
          [r`Vai trò của các đối tượng mua bán`, r`Thị trường tư liệu sản xuất; thị trường tư liệu tiêu dùng`, r`Máy cày, phân bón, sắt thép; quần áo, thực phẩm, đồ gia dụng`],
          [r`Tính chất và cơ chế vận hành`, r`Thị trường cạnh tranh hoàn hảo; thị trường cạnh tranh không hoàn hảo; thị trường độc quyền`, r`Rất nhiều người bán một loại rau; vài hãng lớn bán điện thoại; một đơn vị duy nhất cung cấp một dịch vụ`],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra còn có những thị trường đặc biệt như thị trường vốn, thị trường lao động, thị trường bất động sản, thị trường khoa học công nghệ. Cùng một thị trường có thể được xếp vào nhiều loại, tuỳ ta nhìn theo tiêu chí nào.`,
    },
    { type: "heading", text: "Ba chức năng của thị trường" },
    {
      type: "key",
      title: "Chức năng thừa nhận",
      text: r`Hàng hoá bán được nghĩa là thị trường thừa nhận nó: công dụng và hao phí lao động để làm ra nó được xã hội chấp nhận. Hàng không bán được, hoặc phải bán dưới chi phí, là thị trường không thừa nhận.`,
    },
    {
      type: "key",
      title: "Chức năng thông tin",
      text: r`Thị trường cho người bán và người mua biết giá cả, số lượng, chất lượng, mẫu mã, nhu cầu... của hàng hoá. Từ đó, người sản xuất quyết định làm gì, làm bao nhiêu; người tiêu dùng quyết định mua gì, mua lúc nào.`,
    },
    {
      type: "key",
      title: "Chức năng điều tiết, kích thích hoặc hạn chế",
      text: r`Qua sự biến động của giá cả và cung - cầu, thị trường kích thích hoặc hạn chế sản xuất và tiêu dùng. Giá một mặt hàng tăng thì người sản xuất làm thêm, người mua mua bớt; giá giảm thì ngược lại. Nhờ đó, vốn, lao động chuyển từ ngành này sang ngành khác.`,
    },
    {
      type: "example",
      q: r`Một hãng điện thoại tung ra mẫu máy gập mới. Sau ba tháng, hãng bán được rất ít máy, phải giảm giá mạnh mới bán hết hàng tồn. Trong khi đó, mẫu điện thoại giá rẻ, pin lâu của hãng bán chạy đến mức thiếu hàng. Hãng quyết định ngừng mẫu máy gập và tăng sản lượng mẫu giá rẻ. Thị trường đã thể hiện những chức năng nào?`,
      steps: [
        r`Mẫu máy gập bán chậm, phải giảm giá: thị trường chưa thừa nhận sản phẩm này ở mức giá ban đầu. Mẫu giá rẻ bán chạy: được thừa nhận. Đó là chức năng thừa nhận.`,
        r`Số máy bán được, hàng tồn, tình trạng thiếu hàng cho hãng biết người mua đang cần gì: chức năng thông tin.`,
        r`Hãng ngừng làm mẫu này, làm thêm mẫu kia, tức là vốn và lao động được chuyển sang mặt hàng bán chạy: chức năng điều tiết, kích thích hoặc hạn chế sản xuất.`,
        r`Kết luận: tình huống thể hiện đủ ba chức năng của thị trường.`,
      ],
    },
    {
      type: "example",
      q: r`Hai cửa hàng cùng bán một loại bánh. Trong một tuần, cửa hàng A bán 420 chiếc với giá 15 000 đồng/chiếc; cửa hàng B giảm giá còn 12 000 đồng/chiếc và bán được 600 chiếc. Cửa hàng nào có doanh thu tuần cao hơn, và giá cả đã tác động đến người mua thế nào?`,
      steps: [
        r`Doanh thu cửa hàng A: 420 × 15 000 = 6 300 000 đồng.`,
        r`Doanh thu cửa hàng B: 600 × 12 000 = 7 200 000 đồng.`,
        r`B có doanh thu cao hơn A: 7 200 000 − 6 300 000 = 900 000 đồng.`,
        r`Giá thấp hơn kích thích người mua mua nhiều hơn: đó là chức năng điều tiết, kích thích của thị trường qua giá cả. (Doanh thu cao hơn chưa chắc lãi nhiều hơn: còn phải trừ chi phí.)`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Các yếu tố cơ bản của thị trường gồm`,
      options: [
        r`hàng hoá, tiền tệ, thuế, Nhà nước.`,
        r`người mua, người bán, ngân hàng, thuế.`,
        r`tiền tệ, lãi suất, cung, cầu.`,
        r`hàng hoá, tiền tệ, người mua, người bán.`,
      ],
      answer: 3,
      explain: r`Thị trường có bốn yếu tố cơ bản: hàng hoá, tiền tệ, người mua, người bán. Từ đó hình thành các quan hệ hàng hoá - tiền tệ, mua - bán, cung - cầu, giá cả.`,
    },
    {
      kind: "choice",
      q: r`Công ty P chuyên nhập khẩu máy gặt đập liên hợp để bán cho các hợp tác xã nông nghiệp. Xét theo vai trò của các đối tượng mua bán, công ty P hoạt động trên`,
      options: [
        r`thị trường tư liệu tiêu dùng.`,
        r`thị trường tư liệu sản xuất.`,
        r`thị trường dịch vụ.`,
        r`thị trường độc quyền.`,
      ],
      answer: 1,
      steps: [
        r`Tiêu chí được hỏi: vai trò của đối tượng mua bán, chia thành tư liệu sản xuất và tư liệu tiêu dùng.`,
        r`Máy gặt đập được hợp tác xã dùng để sản xuất lúa, không phải để sinh hoạt.`,
        r`Vậy máy gặt đập là tư liệu sản xuất.`,
        r`Đáp án: thị trường tư liệu sản xuất.`,
      ],
    },
    {
      kind: "choice",
      q: r`Giá sầu riêng tăng cao trong vài năm liền, nhiều nông dân chặt cây khác để chuyển sang trồng sầu riêng. Tình huống này thể hiện chức năng nào của thị trường?`,
      options: [
        r`Chức năng điều tiết, kích thích sản xuất.`,
        r`Chức năng thừa nhận.`,
        r`Chức năng phân phối thu nhập.`,
        r`Chức năng quản lí nhà nước.`,
      ],
      answer: 0,
      steps: [
        r`Tín hiệu từ thị trường: giá sầu riêng tăng cao.`,
        r`Phản ứng của người sản xuất: chuyển đất, vốn, công sức sang trồng sầu riêng.`,
        r`Giá cả kéo các nguồn lực vào ngành có lợi: đó là chức năng điều tiết, kích thích sản xuất.`,
        r`Đáp án: chức năng điều tiết, kích thích sản xuất.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Năm nay, một hợp tác xã ở tỉnh Q đưa sản phẩm gạo hữu cơ lên sàn thương mại điện tử. Nhờ theo dõi lượt xem, lượt mua và đánh giá của khách, hợp tác xã biết loại túi 2 kg bán chạy hơn túi 10 kg nên đổi cách đóng gói. Cuối năm, hợp tác xã còn kí hợp đồng xuất khẩu một lô gạo sang Nhật Bản. Riêng loại gạo nếp đen, dù quảng cáo nhiều, vẫn rất ít người mua.`,
      statements: [
        {
          text: r`Lượt xem, lượt mua và đánh giá của khách cho thấy chức năng thông tin của thị trường.`,
          answer: true,
          explain: r`Đó là những thông tin về nhu cầu của người mua. Nhờ chúng, hợp tác xã quyết định đổi cách đóng gói.`,
        },
        {
          text: r`Mua bán qua sàn thương mại điện tử không phải là thị trường vì người mua và người bán không gặp nhau.`,
          answer: false,
          explain: r`Thị trường là tổng hoà các quan hệ mua bán, không cần một địa điểm cố định hay gặp mặt trực tiếp. Sàn thương mại điện tử vẫn là thị trường.`,
        },
        {
          text: r`Hợp đồng bán gạo sang Nhật Bản cho thấy hợp tác xã đã tham gia thị trường thế giới.`,
          answer: true,
          explain: r`Theo phạm vi các quan hệ, mua bán vượt ra ngoài biên giới quốc gia thuộc thị trường thế giới.`,
        },
        {
          text: r`Gạo nếp đen ít người mua dù quảng cáo nhiều cho thấy thị trường đã thừa nhận đầy đủ sản phẩm này.`,
          answer: false,
          explain: r`Hàng không bán được nghĩa là thị trường chưa thừa nhận sản phẩm. Hợp tác xã cần xem lại giá, chất lượng hoặc cách tiếp cận khách hàng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Xét theo đối tượng giao dịch, mua bán, nhóm nào dưới đây đều thuộc thị trường dịch vụ?`,
      options: [
        r`Thị trường xi măng, thị trường gạo.`,
        r`Thị trường ô tô, thị trường du lịch.`,
        r`Thị trường du lịch, thị trường viễn thông.`,
        r`Thị trường phân bón, thị trường viễn thông.`,
      ],
      answer: 2,
      explain: r`Du lịch và viễn thông là dịch vụ. Xi măng, gạo, ô tô, phân bón là hàng hoá hữu hình, thuộc thị trường hàng hoá.`,
    },
  ],
};
