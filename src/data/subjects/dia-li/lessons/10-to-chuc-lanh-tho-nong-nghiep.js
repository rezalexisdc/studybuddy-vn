// Địa lí 10, chương 10: Tổ chức lãnh thổ nông nghiệp và định hướng phát triển. Số liệu trong bài là số liệu giả định.
export default {
  title: "Tổ chức lãnh thổ nông nghiệp và định hướng phát triển",
  goals: [
    "Trình bày được vai trò và đặc điểm của các hình thức tổ chức lãnh thổ nông nghiệp: trang trại, hợp tác xã, thể tổng hợp nông nghiệp, vùng nông nghiệp.",
    "Nêu được định hướng phát triển nông nghiệp trong tương lai.",
    "Tính và so sánh được giá trị sản xuất trên một héc-ta đất.",
  ],
  blocks: [
    { type: "heading", text: "Tổ chức lãnh thổ nông nghiệp là gì?" },
    {
      type: "text",
      text: "Tổ chức lãnh thổ nông nghiệp là sự sắp xếp, phối hợp các đối tượng sản xuất nông nghiệp trên một lãnh thổ để dùng hợp lí nhất đất đai, lao động, vốn và tạo ra hiệu quả kinh tế, xã hội, môi trường cao nhất.",
    },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Đặc điểm chính"],
        rows: [
          ["Trang trại", "Đơn vị sản xuất hàng hoá, quy mô đất đai và vốn lớn hơn hộ gia đình, thuê thêm lao động, thường chuyên môn hoá, gắn với thị trường."],
          ["Hợp tác xã", "Tổ chức do các hộ nông dân tự nguyện lập ra để cùng làm dịch vụ (giống, phân bón, thuỷ lợi, tiêu thụ), giúp hộ nhỏ liên kết với thị trường."],
          ["Thể tổng hợp nông nghiệp", "Liên kết chặt chẽ giữa các xí nghiệp nông nghiệp với xí nghiệp công nghiệp chế biến và dịch vụ trên một lãnh thổ, thường có một hạt nhân chế biến."],
          ["Vùng nông nghiệp", "Lãnh thổ lớn có điều kiện tự nhiên, kinh tế - xã hội tương đối giống nhau, có hướng chuyên môn hoá riêng. Đây là hình thức cao nhất, làm cơ sở phân bố hợp lí cây trồng, vật nuôi."],
        ],
      },
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: "Đi từ nhỏ đến lớn: trang trại (một cơ sở sản xuất) → hợp tác xã (nhiều hộ liên kết) → thể tổng hợp nông nghiệp (nông nghiệp gắn với công nghiệp chế biến) → vùng nông nghiệp (cả một vùng lãnh thổ).",
    },
    {
      type: "example",
      q: "Một trang trại 12 ha thu được 3,6 tỉ đồng mỗi năm. Một hộ gia đình bên cạnh có 0,8 ha, thu được 96 triệu đồng mỗi năm (số liệu giả định). So sánh giá trị sản xuất trên 1 ha của hai cơ sở.",
      steps: [
        "Trang trại: 3,6 tỉ = 3 600 triệu đồng; 3 600 : 12 = 300 triệu đồng/ha.",
        "Hộ gia đình: 96 : 0,8 = 120 triệu đồng/ha.",
        "So sánh: 300 : 120 = 2,5 lần.",
        "Nhận xét: trang trại cho giá trị trên 1 ha gấp 2,5 lần nhờ vốn lớn, chuyên môn hoá, áp dụng kĩ thuật và bán hàng theo hợp đồng.",
      ],
    },
    { type: "heading", text: "Định hướng phát triển nông nghiệp" },
    {
      type: "list",
      items: [
        "Nông nghiệp ứng dụng công nghệ cao: nhà kính, tưới nhỏ giọt, giống mới, cảm biến, tự động hoá.",
        "Nông nghiệp thông minh: dùng dữ liệu, Internet vạn vật, thiết bị bay không người lái để theo dõi và chăm sóc cây trồng, vật nuôi.",
        "Nông nghiệp hữu cơ, nông nghiệp xanh: hạn chế phân bón hoá học, thuốc trừ sâu; bảo vệ đất, nước và sức khoẻ người tiêu dùng.",
        "Sản xuất theo chuỗi giá trị: liên kết từ sản xuất, chế biến đến tiêu thụ; xây dựng thương hiệu, truy xuất nguồn gốc.",
        "Thích ứng với biến đổi khí hậu và bảo đảm an ninh lương thực.",
      ],
    },
    {
      type: "example",
      q: "Vì sao nhiều địa phương khuyến khích nông dân vào hợp tác xã thay vì sản xuất riêng lẻ?",
      steps: [
        "Hộ nhỏ có ít đất, ít vốn, khó mua vật tư giá rẻ và khó tìm đầu ra ổn định.",
        "Vào hợp tác xã, các hộ cùng mua giống, phân bón với số lượng lớn nên giá thấp hơn.",
        "Hợp tác xã ký hợp đồng tiêu thụ với doanh nghiệp, sản phẩm đồng đều, dễ xây dựng thương hiệu.",
        "Kết luận: hợp tác xã giúp hộ nhỏ liên kết với thị trường và nâng cao hiệu quả sản xuất.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hình thức tổ chức lãnh thổ nông nghiệp cao nhất là",
      options: ["trang trại.", "hợp tác xã.", "thể tổng hợp nông nghiệp.", "vùng nông nghiệp."],
      answer: 3,
      explain: "Vùng nông nghiệp có phạm vi lãnh thổ lớn nhất, bao gồm nhiều cơ sở sản xuất, và là cơ sở để phân bố hợp lí cây trồng, vật nuôi theo thế mạnh từng vùng.",
    },
    {
      kind: "choice",
      q: "Đặc trưng nổi bật của thể tổng hợp nông nghiệp là",
      options: [
        "do một hộ gia đình quản lí, chủ yếu tự cung tự cấp.",
        "sự liên kết chặt chẽ giữa sản xuất nông nghiệp với công nghiệp chế biến và dịch vụ.",
        "chỉ trồng một loại cây duy nhất trên diện tích nhỏ.",
        "không cần gắn với thị trường tiêu thụ.",
      ],
      answer: 1,
      explain: "Thể tổng hợp nông nghiệp gắn các xí nghiệp nông nghiệp với xí nghiệp chế biến và dịch vụ trên một lãnh thổ, nhờ đó sản phẩm được chế biến và tiêu thụ ngay tại chỗ.",
    },
    {
      kind: "short",
      q: "Một trang trại trồng cây ăn quả có diện tích 15 ha, giá trị sản xuất mỗi năm là 2,7 tỉ đồng (số liệu giả định). Giá trị sản xuất trên 1 ha là bao nhiêu triệu đồng? (Làm tròn đến hàng đơn vị.)",
      answer: "180",
      steps: ["Đổi: 2,7 tỉ đồng = 2 700 triệu đồng.", "Giá trị trên 1 ha = 2 700 : 15 = 180.", "Đáp số: 180 triệu đồng/ha."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về tổ chức lãnh thổ và định hướng phát triển nông nghiệp.",
      statements: [
        {
          text: "Trang trại là hình thức sản xuất hàng hoá, thường có quy mô lớn hơn kinh tế hộ gia đình.",
          answer: true,
          explain: "Trang trại có nhiều đất, vốn hơn hộ gia đình, thuê thêm lao động và sản xuất chủ yếu để bán.",
        },
        {
          text: "Nông nghiệp hữu cơ khuyến khích dùng thật nhiều phân bón hoá học để tăng năng suất.",
          answer: false,
          explain: "Nông nghiệp hữu cơ hạn chế tối đa phân bón hoá học và thuốc trừ sâu tổng hợp, ưu tiên phân hữu cơ và biện pháp sinh học.",
        },
        {
          text: "Hợp tác xã nông nghiệp là doanh nghiệp do nhà nước thành lập và giao chỉ tiêu cho nông dân.",
          answer: false,
          explain: "Hợp tác xã do các hộ nông dân tự nguyện lập ra để cùng làm dịch vụ và hỗ trợ nhau sản xuất, tiêu thụ.",
        },
        {
          text: "Ứng dụng công nghệ cao giúp nông nghiệp giảm bớt sự phụ thuộc vào thời tiết.",
          answer: true,
          explain: "Nhà kính, hệ thống tưới tự động, giống chịu hạn, chịu mặn giúp sản xuất ổn định hơn khi thời tiết bất lợi.",
        },
      ],
    },
  ],
};
