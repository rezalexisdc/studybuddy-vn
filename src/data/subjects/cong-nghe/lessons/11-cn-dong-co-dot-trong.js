// Công nghệ 11 (Công nghiệp), chương 6: Khái quát về động cơ đốt trong.
const r = String.raw;

export default {
  title: "Khái quát về động cơ đốt trong",
  goals: [
    r`Nêu được động cơ đốt trong là gì và phân loại được động cơ đốt trong theo các tiêu chí thường dùng.`,
    r`Kể được các cơ cấu và hệ thống chính trong cấu tạo chung của động cơ đốt trong.`,
    r`So sánh được động cơ xăng và động cơ diesel, nêu được ứng dụng của mỗi loại.`,
  ],
  blocks: [
    { type: "heading", text: "Động cơ đốt trong là gì?" },
    {
      type: "text",
      text: r`Động cơ nhiệt biến nhiệt năng của nhiên liệu cháy thành cơ năng. Ở máy hơi nước, nhiên liệu cháy trong lò bên ngoài, đun nước thành hơi rồi hơi mới vào xi lanh: đó là động cơ đốt ngoài. Ở động cơ đốt trong, nhiên liệu cháy ngay bên trong xi lanh, khí cháy giãn nở đẩy piston.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Động cơ đốt trong là động cơ nhiệt mà quá trình đốt cháy nhiên liệu và biến nhiệt năng thành cơ năng diễn ra ngay trong xi lanh của động cơ.`,
    },
    {
      type: "text",
      text: r`Cuối thế kỉ XIX, các kĩ sư người Đức như Nicolaus Otto (động cơ 4 kì) và Rudolf Diesel (động cơ tự cháy do nén, nay gọi là động cơ diesel) đặt nền móng cho động cơ đốt trong ngày nay. Động cơ đốt trong nhỏ gọn, mạnh nên được dùng trên ô tô, xe máy, tàu thuỷ, máy kéo, máy phát điện...`,
    },

    { type: "heading", text: "Phân loại" },
    {
      type: "table",
      table: {
        head: ["Theo", "Các loại"],
        rows: [
          ["Nhiên liệu", "Động cơ xăng, động cơ diesel, động cơ dùng khí (gas)"],
          ["Số hành trình piston trong một chu trình", "Động cơ 4 kì, động cơ 2 kì"],
          ["Số xi lanh", "Một xi lanh, nhiều xi lanh (2, 3, 4, 6, 8...)"],
          ["Cách bố trí xi lanh", "Thẳng hàng, chữ V, đối đỉnh (hai hàng nằm ngang đối nhau)"],
          ["Cách làm mát", "Làm mát bằng nước, làm mát bằng không khí"],
        ],
      },
    },

    { type: "heading", text: "Cấu tạo chung" },
    {
      type: "key",
      title: "Hai cơ cấu và bốn hệ thống",
      text: r`Thân máy và nắp máy là khung đỡ, lắp mọi bộ phận. Hai cơ cấu: cơ cấu trục khuỷu thanh truyền, cơ cấu phân phối khí. Bốn hệ thống: bôi trơn, làm mát, cung cấp nhiên liệu và không khí, khởi động. Động cơ xăng có thêm hệ thống đánh lửa; động cơ diesel không có.`,
    },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Nhiệm vụ chính"],
        rows: [
          ["Cơ cấu trục khuỷu thanh truyền", "Biến chuyển động tịnh tiến của piston thành chuyển động quay của trục khuỷu"],
          ["Cơ cấu phân phối khí", "Đóng, mở cửa nạp và cửa thải đúng lúc"],
          ["Hệ thống bôi trơn", "Đưa dầu bôi trơn tới các bề mặt ma sát"],
          ["Hệ thống làm mát", "Giữ nhiệt độ các chi tiết không quá nóng"],
          ["Hệ thống cung cấp nhiên liệu và không khí", "Đưa nhiên liệu và không khí vào xi lanh theo đúng lượng, đúng lúc"],
          ["Hệ thống khởi động", "Quay trục khuỷu lúc đầu để động cơ tự nổ được"],
          ["Hệ thống đánh lửa (chỉ ở động cơ xăng)", "Tạo tia lửa điện ở bugi để đốt hoà khí"],
        ],
      },
    },

    { type: "heading", text: "Động cơ xăng và động cơ diesel" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Động cơ xăng", "Động cơ diesel"],
        rows: [
          ["Cách đốt cháy", "Tia lửa điện của bugi đốt hoà khí", "Nhiên liệu phun vào không khí bị nén nóng, tự bốc cháy"],
          ["Tỉ số nén", "Thấp hơn", "Cao hơn nhiều"],
          ["Ưu điểm", "Nhỏ, nhẹ, chạy êm, tốc độ quay cao", "Tiết kiệm nhiên liệu hơn, bền, mô men lớn"],
          ["Nhược điểm", "Tốn nhiên liệu hơn", "Nặng, ồn, rung hơn, giá cao hơn"],
          ["Dùng cho", "Xe máy, ô tô con, máy cắt cỏ", "Ô tô tải, xe khách, tàu thuỷ, máy kéo, máy phát điện lớn"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một động cơ có ghi: 4 xi lanh thẳng hàng, nhiên liệu diesel, làm mát bằng nước, chu trình 4 kì. Gọi tên đầy đủ động cơ theo các cách phân loại, và cho biết nó có hệ thống đánh lửa không.`,
      steps: [
        r`Theo nhiên liệu: động cơ diesel.`,
        r`Theo số hành trình piston trong một chu trình: động cơ 4 kì.`,
        r`Theo số xi lanh và cách bố trí: 4 xi lanh thẳng hàng. Theo cách làm mát: làm mát bằng nước.`,
        r`Động cơ diesel tự cháy do nén nên không có hệ thống đánh lửa.`,
        r`Kết luận: động cơ diesel 4 kì, 4 xi lanh thẳng hàng, làm mát bằng nước, không có hệ thống đánh lửa.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đặc điểm nào phân biệt động cơ đốt trong với máy hơi nước?`,
      options: [
        r`Nhiên liệu được đốt cháy ngay trong xi lanh của động cơ.`,
        r`Động cơ đốt trong không cần nhiên liệu.`,
        r`Động cơ đốt trong biến điện năng thành cơ năng.`,
        r`Động cơ đốt trong không có piston.`,
      ],
      answer: 0,
      explain: r`Máy hơi nước đốt nhiên liệu trong lò bên ngoài xi lanh (đốt ngoài). Động cơ đốt trong đốt nhiên liệu ngay trong xi lanh, khí cháy đẩy trực tiếp piston.`,
    },
    {
      kind: "choice",
      q: r`Hệ thống nào có ở động cơ xăng nhưng không có ở động cơ diesel?`,
      options: [r`Hệ thống bôi trơn.`, r`Hệ thống làm mát.`, r`Hệ thống đánh lửa.`, r`Hệ thống khởi động.`],
      answer: 2,
      explain: r`Động cơ xăng cần bugi bật tia lửa điện để đốt hoà khí. Ở động cơ diesel, nhiên liệu tự bốc cháy khi phun vào không khí đã bị nén nóng, nên không cần đánh lửa.`,
    },
    {
      kind: "choice",
      q: r`Nhiệm vụ của cơ cấu trục khuỷu thanh truyền là`,
      options: [
        r`đóng mở cửa nạp, cửa thải.`,
        r`làm mát các chi tiết.`,
        r`cung cấp nhiên liệu cho xi lanh.`,
        r`biến chuyển động tịnh tiến của piston thành chuyển động quay của trục khuỷu.`,
      ],
      answer: 3,
      explain: r`Piston chuyển động lên xuống; thanh truyền nối piston với trục khuỷu để biến chuyển động đó thành chuyển động quay đưa ra ngoài.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về động cơ xăng và động cơ diesel.`,
      statements: [
        {
          text: r`Động cơ diesel có tỉ số nén cao hơn động cơ xăng.`,
          answer: true,
          explain: r`Không khí phải bị nén rất mạnh mới đủ nóng để nhiên liệu diesel tự bốc cháy.`,
        },
        {
          text: r`Động cơ diesel thường tốn nhiên liệu hơn động cơ xăng cùng công suất.`,
          answer: false,
          explain: r`Ngược lại: động cơ diesel có hiệu suất cao hơn nên tiết kiệm nhiên liệu hơn.`,
        },
        {
          text: r`Ô tô tải, tàu thuỷ, máy kéo thường dùng động cơ diesel.`,
          answer: true,
          explain: r`Các phương tiện này cần mô men lớn, chạy bền, tiết kiệm nhiên liệu: đúng ưu điểm của động cơ diesel.`,
        },
        {
          text: r`Phân loại theo số xi lanh, ta có động cơ 2 kì và động cơ 4 kì.`,
          answer: false,
          explain: r`2 kì và 4 kì là phân loại theo số hành trình piston trong một chu trình. Theo số xi lanh thì có động cơ một xi lanh và nhiều xi lanh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nhóm nào sau đây là các kiểu động cơ phân loại theo cách bố trí xi lanh?`,
      options: [
        r`Động cơ xăng, động cơ diesel, động cơ dùng khí.`,
        r`Thẳng hàng, chữ V, đối đỉnh.`,
        r`Động cơ 2 kì, động cơ 4 kì.`,
        r`Làm mát bằng nước, làm mát bằng không khí.`,
      ],
      answer: 1,
      explain: r`Thẳng hàng, chữ V, đối đỉnh là các cách xếp xi lanh. Các nhóm còn lại phân loại theo nhiên liệu, theo số hành trình piston trong một chu trình và theo cách làm mát.`,
    },
  ],
};
