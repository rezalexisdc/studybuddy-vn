// Địa lí 10, chương 10: Địa lí ngành trồng trọt, chăn nuôi, lâm nghiệp và thuỷ sản.
// Số liệu các nước, tỉnh trong bài là số liệu giả định.
import { barChart } from "../charts.js";

export default {
  title: "Địa lí ngành trồng trọt, chăn nuôi, lâm nghiệp và thuỷ sản",
  goals: [
    "Trình bày được đặc điểm sinh thái và phân bố của các cây lương thực chính, một số cây công nghiệp và vật nuôi.",
    "Trình bày được vai trò, đặc điểm và tình hình phát triển của lâm nghiệp và thuỷ sản.",
    "Tính được bình quân lương thực đầu người và tỉ trọng sản lượng nuôi trồng thuỷ sản.",
  ],
  blocks: [
    { type: "heading", text: "Trồng trọt" },
    {
      type: "table",
      table: {
        head: ["Cây", "Đặc điểm sinh thái", "Phân bố chính"],
        rows: [
          ["Lúa gạo", "Ưa nóng ẩm, ruộng ngập nước, đất phù sa, cần nhiều lao động", "Vùng nhiệt đới, cận nhiệt gió mùa châu Á: Trung Quốc, Ấn Độ, In-đô-nê-xi-a, Việt Nam, Thái Lan"],
          ["Lúa mì", "Ưa khí hậu ấm, khô; đầu thời kì sinh trưởng cần nhiệt độ thấp; đất màu mỡ", "Vùng ôn đới và cận nhiệt: Trung Quốc, Ấn Độ, Nga, Hoa Kỳ, Ca-na-đa, Pháp"],
          ["Ngô", "Dễ thích nghi, chịu được nhiều kiểu khí hậu; ưa đất ẩm, nhiều mùn, dễ thoát nước", "Rộng khắp: Hoa Kỳ, Trung Quốc, Bra-xin..."],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Cây công nghiệp: cà phê, cao su ưa khí hậu nhiệt đới; chè ưa khí hậu cận nhiệt, mát, đất chua; bông, mía ưa nóng. Cây công nghiệp thường trồng tập trung thành vùng chuyên canh, gắn với nhà máy chế biến.",
        "Rau, cây ăn quả: trồng gần các đô thị và theo thế mạnh khí hậu từng vùng (nhiệt đới, cận nhiệt, ôn đới).",
      ],
    },
    {
      type: "key",
      title: "Bình quân lương thực đầu người",
      text: "Bình quân lương thực đầu người (kg/người) = sản lượng lương thực : số dân. Nếu sản lượng tính bằng triệu tấn và số dân bằng triệu người thì nhân kết quả với 1 000 (1 tấn = 1 000 kg).",
    },
    {
      type: "example",
      q: "Năm 2023, nước G sản xuất được 48 triệu tấn lương thực, số dân là 96 triệu người (số liệu giả định). Tính bình quân lương thực đầu người.",
      steps: [
        "Bình quân = 48 triệu tấn : 96 triệu người = 0,5 tấn/người.",
        "Đổi: 0,5 tấn = 500 kg.",
        "Đáp số: 500 kg/người.",
      ],
    },
    { type: "heading", text: "Chăn nuôi" },
    {
      type: "list",
      items: [
        "Chăn nuôi cung cấp thực phẩm giàu đạm (thịt, trứng, sữa), nguyên liệu cho công nghiệp (da, len) và phân bón cho trồng trọt.",
        "Cơ sở thức ăn quyết định quy mô và hình thức chăn nuôi: đồng cỏ tự nhiên, hoa màu lương thực, hay thức ăn công nghiệp.",
        "Bò nuôi nhiều ở Ấn Độ, Bra-xin, Hoa Kỳ, Trung Quốc. Lợn nuôi nhiều ở vùng trồng nhiều lương thực; Trung Quốc đứng đầu thế giới. Cừu, dê hợp vùng khô hạn, đồng cỏ cằn. Gia cầm nuôi ở hầu hết các nước.",
      ],
    },
    { type: "heading", text: "Lâm nghiệp và thuỷ sản" },
    {
      type: "list",
      items: [
        "Lâm nghiệp gồm trồng rừng, khai thác gỗ và lâm sản, bảo vệ rừng. Rừng có chu kì sinh trưởng dài. Các nước có diện tích rừng lớn: Liên bang Nga, Bra-xin, Ca-na-đa, Hoa Kỳ, Trung Quốc.",
        "Thuỷ sản gồm khai thác (đánh bắt) và nuôi trồng. Nguồn lợi tự nhiên có hạn và đang bị suy giảm, nên nuôi trồng ngày càng chiếm tỉ trọng cao. Trung Quốc là nước sản xuất thuỷ sản lớn nhất thế giới.",
      ],
    },
    {
      type: "example",
      q: "Biểu đồ cho biết sản lượng thuỷ sản của tỉnh H (số liệu giả định). Tính tỉ trọng sản lượng nuôi trồng năm 2023 và nhận xét.",
      figure: barChart({
        unit: "Nghìn tấn",
        labels: ["2010", "2015", "2020", "2023"],
        series: [
          { name: "Khai thác", values: [300, 320, 340, 360] },
          { name: "Nuôi trồng", values: [200, 300, 420, 540] },
        ],
        max: 600,
        step: 100,
      }),
      steps: [
        "Tổng sản lượng năm 2023: 360 + 540 = 900 nghìn tấn.",
        "Tỉ trọng nuôi trồng: 540 : 900 × 100 = 60%.",
        "Năm 2010, tỉ trọng nuôi trồng chỉ là 200 : 500 × 100 = 40%.",
        "Nhận xét: nuôi trồng tăng nhanh (gấp 2,7 lần) và đã vượt khai thác, phù hợp xu hướng chung của thế giới.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Cây lương thực ưa khí hậu nóng ẩm, cần ruộng ngập nước và đất phù sa là",
      options: ["lúa mì.", "ngô.", "lúa gạo.", "kê."],
      answer: 2,
      explain: "Lúa gạo là cây của vùng nhiệt đới, cận nhiệt gió mùa, trồng trên ruộng ngập nước, tập trung chủ yếu ở châu Á.",
    },
    {
      kind: "choice",
      q: "Vì sao ngô được trồng rộng rãi ở cả vùng nhiệt đới, cận nhiệt và ôn đới nóng?",
      options: [
        "Vì ngô dễ thích nghi với nhiều kiểu khí hậu.",
        "Vì ngô chỉ cần đất phù sa ngập nước.",
        "Vì ngô cần khí hậu lạnh ở đầu thời kì sinh trưởng.",
        "Vì ngô không cần chăm sóc và không cần nước.",
      ],
      answer: 0,
      explain: "Ngô là cây dễ tính, chịu được nhiều điều kiện khí hậu khác nhau, nên phân bố rộng khắp. Ngô vẫn cần nước và chăm sóc như mọi cây trồng.",
    },
    {
      kind: "short",
      q: "Một nước sản xuất 12,6 triệu tấn lương thực, số dân 28 triệu người (số liệu giả định). Bình quân lương thực đầu người là bao nhiêu kg/người? (Làm tròn đến hàng đơn vị.)",
      answer: "450",
      steps: ["Bình quân = 12,6 : 28 = 0,45 tấn/người.", "Đổi: 0,45 tấn = 450 kg.", "Đáp số: 450 kg/người."],
    },
    {
      kind: "short",
      q: "Một tỉnh có sản lượng thuỷ sản 640 nghìn tấn, trong đó khai thác 212 nghìn tấn (số liệu giả định). Sản lượng nuôi trồng chiếm bao nhiêu % tổng sản lượng? (Làm tròn đến hàng đơn vị.)",
      answer: "67",
      steps: ["Nuôi trồng: 640 − 212 = 428 nghìn tấn.", "Tỉ trọng = 428 : 640 × 100 ≈ 66,9%.", "Làm tròn đến hàng đơn vị: 67%."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về chăn nuôi, lâm nghiệp và thuỷ sản.",
      statements: [
        {
          text: "Cừu và dê thích hợp với vùng khí hậu nóng ẩm, mưa nhiều.",
          answer: false,
          explain: "Cừu và dê chịu được khô hạn, thường nuôi ở vùng khô, đồng cỏ cằn cỗi.",
        },
        {
          text: "Trên thế giới, sản lượng thuỷ sản nuôi trồng có xu hướng giảm vì nguồn lợi tự nhiên đang cạn kiệt.",
          answer: false,
          explain: "Chính vì nguồn lợi tự nhiên suy giảm nên người ta đẩy mạnh nuôi trồng; sản lượng nuôi trồng tăng nhanh. Phần có nguy cơ giảm là khai thác.",
        },
        {
          text: "Cơ sở thức ăn có ảnh hưởng quyết định đến sự phát triển và phân bố chăn nuôi.",
          answer: true,
          explain: "Có đồng cỏ thì nuôi gia súc lớn; có nhiều hoa màu lương thực thì nuôi lợn, gia cầm; thức ăn công nghiệp giúp chăn nuôi tập trung quy mô lớn.",
        },
        {
          text: "Rừng có chu kì sinh trưởng dài nên phải trồng và bảo vệ rừng lâu dài.",
          answer: true,
          explain: "Cây rừng cần nhiều năm, thậm chí hàng chục năm mới khai thác được, nên lâm nghiệp phải có kế hoạch lâu dài.",
        },
      ],
    },
  ],
};
