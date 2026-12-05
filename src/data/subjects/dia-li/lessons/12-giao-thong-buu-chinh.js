// Địa lí 12, chương 3: Giao thông vận tải và bưu chính viễn thông.
export default {
  title: "Giao thông vận tải và bưu chính viễn thông",
  goals: [
    "Trình bày được sự phát triển và phân bố của các loại hình giao thông vận tải ở nước ta.",
    "Nêu được đặc điểm phát triển của bưu chính viễn thông.",
    "Tính được cự li vận chuyển trung bình và cơ cấu khối lượng vận chuyển.",
  ],
  blocks: [
    { type: "heading", text: "Giao thông vận tải" },
    {
      type: "text",
      text: "Nước ta có đủ các loại hình giao thông: đường bộ, đường sắt, đường sông, đường biển, đường hàng không và đường ống. Mạng lưới ngày càng hiện đại và kết nối với khu vực, thế giới. Hà Nội và Thành phố Hồ Chí Minh là hai đầu mối giao thông lớn nhất.",
    },
    {
      type: "list",
      items: [
        "Đường bộ (đường ô tô): mạng lưới phủ khắp cả nước. Quốc lộ 1 chạy từ Lạng Sơn đến Cà Mau, là trục xương sống. Đường Hồ Chí Minh chạy phía tây, thúc đẩy kinh tế miền núi. Hệ thống đường cao tốc, nhất là cao tốc Bắc - Nam phía Đông, đang được xây dựng nhanh.",
        "Đường sắt: quan trọng nhất là đường sắt Thống Nhất Hà Nội - Thành phố Hồ Chí Minh, dài 1 726 km. Ngoài ra có các tuyến từ Hà Nội đi Hải Phòng, Lào Cai, Lạng Sơn.",
        "Đường sông: tập trung trên hệ thống sông Hồng - Thái Bình ở phía Bắc và hệ thống sông Mê Công - Đồng Nai ở phía Nam.",
        "Đường biển: bờ biển dài 3 260 km, nhiều vũng vịnh kín gió, nằm gần đường hàng hải quốc tế. Cảng lớn: Hải Phòng, Đà Nẵng, cụm cảng Thành phố Hồ Chí Minh, Cái Mép - Thị Vải.",
        "Đường hàng không: ngành trẻ nhưng phát triển nhanh. Sân bay quốc tế lớn: Nội Bài, Tân Sơn Nhất, Đà Nẵng. Sân bay Long Thành đang được xây dựng.",
        "Đường ống: gắn với ngành dầu khí, dẫn khí từ thềm lục địa vào bờ và dẫn xăng dầu.",
      ],
    },
    {
      type: "key",
      title: "Loại hình nào đứng đầu?",
      text: "Về khối lượng vận chuyển hàng hoá và hành khách, đường bộ chiếm tỉ trọng lớn nhất vì cơ động, đi được mọi địa hình. Về khối lượng luân chuyển hàng hoá, đường biển đứng đầu vì chở hàng đi rất xa.",
    },
    {
      type: "key",
      title: "Vận chuyển và luân chuyển",
      text: "Khối lượng vận chuyển tính bằng tấn (hoặc lượt người). Khối lượng luân chuyển tính bằng tấn.km (hoặc người.km), bằng khối lượng vận chuyển nhân với quãng đường. Cự li vận chuyển trung bình (km) = khối lượng luân chuyển : khối lượng vận chuyển.",
    },
    { type: "heading", text: "Thuận lợi và khó khăn" },
    {
      type: "list",
      items: [
        "Thuận lợi: vị trí gần trung tâm Đông Nam Á, trên các tuyến hàng hải, hàng không quốc tế; đồng bằng ven biển kéo dài theo chiều Bắc - Nam; sông ngòi dày đặc; kinh tế tăng trưởng nên nhu cầu vận tải lớn.",
        "Khó khăn: ba phần tư diện tích là đồi núi, địa hình chia cắt, phải làm nhiều cầu, hầm; thiên tai như bão, lũ, sạt lở; sông ngòi có chế độ nước theo mùa; vốn đầu tư còn hạn chế.",
      ],
    },
    { type: "heading", text: "Bưu chính viễn thông" },
    {
      type: "list",
      items: [
        "Bưu chính: mạng lưới rộng khắp đến tận xã. Ngành đang chuyển mạnh sang dịch vụ chuyển phát gắn với thương mại điện tử, ứng dụng công nghệ số, tự động hoá khâu chia chọn.",
        "Viễn thông: phát triển rất nhanh, đi thẳng vào công nghệ hiện đại. Mạng di động và internet băng rộng phủ gần khắp cả nước. Nước ta có vệ tinh viễn thông VINASAT-1 và VINASAT-2, có các tuyến cáp quang biển nối với quốc tế.",
        "Viễn thông là hạ tầng của chuyển đổi số, kinh tế số, chính phủ số.",
      ],
    },
    {
      type: "key",
      title: "Ý nghĩa của hai ngành",
      text: "Giao thông vận tải và bưu chính viễn thông là hạ tầng của nền kinh tế. Hai ngành nối các vùng với nhau, nối nước ta với thế giới, giúp khai thác thế mạnh vùng xa, góp phần giữ vững quốc phòng an ninh.",
    },
    {
      type: "example",
      q: "Năm 2023, ngành vận tải đường bộ của một tỉnh vận chuyển 420 triệu tấn hàng, khối lượng luân chuyển đạt 63 000 triệu tấn.km (số liệu giả định). Tính cự li vận chuyển trung bình.",
      steps: [
        "Công thức: cự li vận chuyển trung bình = khối lượng luân chuyển : khối lượng vận chuyển.",
        "Hai số liệu cùng tính theo triệu nên chia thẳng: 63 000 : 420 = 150.",
        "Đơn vị: tấn.km chia cho tấn còn lại km.",
        "Vậy cự li vận chuyển trung bình là 150 km.",
      ],
    },
    {
      type: "example",
      q: "Vì sao đường biển có khối lượng vận chuyển hàng hoá nhỏ hơn đường bộ nhưng khối lượng luân chuyển lại lớn nhất?",
      steps: [
        "Nhớ lại: khối lượng luân chuyển = khối lượng vận chuyển × quãng đường.",
        "Đường bộ chở rất nhiều hàng nhưng chủ yếu trên quãng đường ngắn và trung bình.",
        "Đường biển chở ít lượt hàng hơn, nhưng đi các tuyến rất dài, nhất là tuyến quốc tế.",
        "Quãng đường rất lớn làm tích số lớn. Vì vậy đường biển đứng đầu về khối lượng luân chuyển hàng hoá.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Loại hình vận tải nào chiếm tỉ trọng lớn nhất trong khối lượng vận chuyển hàng hoá của nước ta?",
      options: ["Đường sắt.", "Đường biển.", "Đường bộ.", "Đường hàng không."],
      answer: 2,
      explain: "Đường bộ cơ động, đến được mọi nơi nên chiếm tỉ trọng lớn nhất về khối lượng vận chuyển hàng hoá và hành khách.",
    },
    {
      kind: "choice",
      q: "Tuyến đường sắt quan trọng nhất nước ta là",
      options: ["Hà Nội - Thành phố Hồ Chí Minh.", "Hà Nội - Hải Phòng.", "Hà Nội - Lào Cai.", "Hà Nội - Lạng Sơn."],
      answer: 0,
      explain: "Đường sắt Thống Nhất Hà Nội - Thành phố Hồ Chí Minh dài 1 726 km, chạy gần song song với quốc lộ 1, nối hai miền Bắc - Nam.",
    },
    {
      kind: "tf",
      q: "Xét ngành giao thông vận tải và bưu chính viễn thông nước ta.",
      statements: [
        { text: "Hà Nội và Thành phố Hồ Chí Minh là hai đầu mối giao thông lớn nhất cả nước.", answer: true, explain: "Hai thành phố hội tụ nhiều loại hình và nhiều tuyến giao thông nhất." },
        { text: "Vận tải đường ống ở nước ta gắn với ngành dầu khí.", answer: true, explain: "Đường ống dùng để dẫn khí từ thềm lục địa vào bờ và dẫn xăng dầu." },
        { text: "Địa hình nhiều đồi núi là điều kiện thuận lợi cho xây dựng đường giao thông.", answer: false, explain: "Đồi núi chia cắt làm việc xây dựng tốn kém, phải làm nhiều cầu, hầm và dễ bị sạt lở." },
        { text: "Viễn thông nước ta phát triển chậm, chưa có vệ tinh riêng.", answer: false, explain: "Viễn thông phát triển rất nhanh; nước ta có vệ tinh VINASAT-1 và VINASAT-2." },
      ],
    },
    {
      kind: "choice",
      q: "Điều kiện tự nhiên nào thuận lợi nhất cho phát triển giao thông đường biển ở nước ta?",
      options: [
        "Sông ngòi có chế độ nước theo mùa.",
        "Bờ biển dài, nhiều vũng vịnh kín gió, gần đường hàng hải quốc tế.",
        "Có nhiều bão và áp thấp nhiệt đới.",
        "Ba phần tư diện tích là đồi núi.",
      ],
      answer: 1,
      explain: "Bờ biển dài 3 260 km với nhiều vũng vịnh kín, nước sâu thuận lợi xây cảng; vị trí gần đường hàng hải quốc tế thuận lợi mở tuyến.",
    },
    {
      kind: "short",
      q: "Năm 2023, vận tải đường sông của một tỉnh vận chuyển 85,6 triệu tấn hàng với khối lượng luân chuyển 12 412 triệu tấn.km (số liệu giả định). Cự li vận chuyển trung bình là bao nhiêu km? (Làm tròn đến hàng đơn vị.)",
      answer: "145",
      steps: [
        "Cự li vận chuyển trung bình = khối lượng luân chuyển : khối lượng vận chuyển.",
        "Thay số: 12 412 : 85,6 = 145.",
        "Vậy cự li vận chuyển trung bình là 145 km.",
      ],
    },
  ],
};
