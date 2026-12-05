// Địa lí 10, chương 11: Địa lí một số ngành công nghiệp. Số liệu các nước trong bài là số liệu giả định.
import { barChart } from "../charts.js";

export default {
  title: "Địa lí một số ngành công nghiệp",
  goals: [
    "Trình bày được vai trò, đặc điểm và sự phân bố của công nghiệp khai thác than, dầu khí, điện lực.",
    "Trình bày được đặc điểm của công nghiệp điện tử - tin học, sản xuất hàng tiêu dùng và thực phẩm.",
    "Tính được tốc độ tăng trưởng và cơ cấu sản lượng điện.",
  ],
  blocks: [
    { type: "heading", text: "Công nghiệp năng lượng" },
    {
      type: "list",
      items: [
        "Khai thác than: than là nhiên liệu cho nhà máy nhiệt điện, luyện kim, và nguyên liệu cho hoá chất. Các nước khai thác nhiều: Trung Quốc, Ấn Độ, In-đô-nê-xi-a, Hoa Kỳ, Ô-xtrây-li-a, Liên bang Nga. Đốt than thải nhiều khí CO₂ và bụi.",
        "Khai thác dầu khí: dầu mỏ là nhiên liệu quan trọng (\"vàng đen\") và nguyên liệu cho công nghiệp hoá dầu. Dầu khí tập trung nhiều ở khu vực Tây Nam Á (vùng vịnh Péc-xích), Hoa Kỳ, Liên bang Nga.",
        "Điện lực: là cơ sở để phát triển công nghiệp hiện đại và nâng cao đời sống. Điện được sản xuất từ nhiệt điện (than, dầu, khí), thuỷ điện, điện hạt nhân và năng lượng tái tạo (gió, mặt trời, sinh khối).",
        "Xu hướng: tăng nhanh tỉ trọng điện gió, điện mặt trời để giảm phát thải khí nhà kính.",
      ],
    },
    {
      type: "key",
      title: "Tốc độ tăng trưởng",
      text: "Tốc độ tăng trưởng (%) = giá trị năm sau : giá trị năm gốc × 100 (năm gốc = 100%). Muốn biết \"tăng thêm bao nhiêu %\" thì lấy kết quả trừ 100.",
    },
    {
      type: "example",
      q: "Biểu đồ cho biết sản lượng điện của nước M (số liệu giả định). Tính tốc độ tăng trưởng năm 2023 so với năm 2015 và cơ cấu nguồn điện năm 2023, biết năm đó nhiệt điện 140, thuỷ điện 84, gió và mặt trời 42, nguồn khác 14 tỉ kWh.",
      figure: barChart({
        unit: "Tỉ kWh",
        labels: ["2015", "2018", "2021", "2023"],
        series: [{ name: "Sản lượng điện", values: [160, 200, 250, 280] }],
        max: 300,
        step: 50,
      }),
      steps: [
        "Tốc độ tăng trưởng: 280 : 160 × 100 = 175%, tức là tăng thêm 75% so với năm 2015.",
        "Tổng năm 2023: 140 + 84 + 42 + 14 = 280 tỉ kWh (khớp biểu đồ).",
        "Cơ cấu: nhiệt điện 140 : 280 × 100 = 50%; thuỷ điện 84 : 280 × 100 = 30%.",
        "Gió và mặt trời 42 : 280 × 100 = 15%; nguồn khác 14 : 280 × 100 = 5%.",
        "Nhận xét: nhiệt điện vẫn chiếm một nửa; điện gió, mặt trời đã chiếm 15%, cần tiếp tục tăng để giảm phát thải.",
      ],
    },
    { type: "heading", text: "Công nghiệp điện tử - tin học" },
    {
      type: "list",
      items: [
        "Là ngành công nghiệp trẻ, phát triển rất nhanh, được coi là thước đo trình độ phát triển kinh tế - kĩ thuật của một nước.",
        "Sản phẩm: máy tính, linh kiện điện tử, điện thoại, thiết bị viễn thông, điện tử tiêu dùng.",
        "Cần lao động có trình độ cao, vốn lớn; ít gây ô nhiễm, không cần nhiều diện tích và tài nguyên.",
        "Phát triển mạnh ở Hoa Kỳ, Nhật Bản, Hàn Quốc, Trung Quốc; nhiều nước đang phát triển (trong đó có Việt Nam) tham gia mạnh vào khâu lắp ráp.",
      ],
    },
    { type: "heading", text: "Công nghiệp sản xuất hàng tiêu dùng và thực phẩm" },
    {
      type: "list",
      items: [
        "Hàng tiêu dùng (dệt may, da giày, nhựa, đồ gỗ...): vốn đầu tư ít, thời gian quay vòng vốn nhanh, cần nhiều lao động, thị trường rộng. Phân bố nhiều ở các nước đông dân, nhiều lao động như Trung Quốc, Ấn Độ, Băng-la-đét, Việt Nam.",
        "Thực phẩm (chế biến thịt, sữa, đồ hộp, đường, bia, nước giải khát...): nguyên liệu là sản phẩm của nông nghiệp, thuỷ sản. Ngành có mặt ở mọi nước, phân bố gần nguồn nguyên liệu hoặc gần nơi tiêu thụ.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Ngành công nghiệp được coi là thước đo trình độ phát triển kinh tế - kĩ thuật của mọi quốc gia là",
      options: ["khai thác than.", "điện tử - tin học.", "dệt may.", "chế biến thực phẩm."],
      answer: 1,
      explain: "Điện tử - tin học đòi hỏi trình độ khoa học - công nghệ và lao động cao, nên mức phát triển của ngành phản ánh trình độ kinh tế - kĩ thuật của một nước.",
    },
    {
      kind: "choice",
      q: "Khu vực có trữ lượng và sản lượng dầu mỏ lớn, nổi tiếng nhất thế giới là",
      options: ["Bắc Âu.", "Đông Nam Á.", "Trung Mỹ.", "Tây Nam Á."],
      answer: 3,
      explain: "Vùng vịnh Péc-xích ở Tây Nam Á (Ả-rập Xê-út, I-rắc, I-ran, Cô-oét...) tập trung lượng dầu mỏ rất lớn.",
    },
    {
      kind: "short",
      q: "Sản lượng điện của một nước tăng từ 125 tỉ kWh (năm 2015) lên 230 tỉ kWh (năm 2023) (số liệu giả định). Tốc độ tăng trưởng năm 2023 so với năm 2015 là bao nhiêu %? (Làm tròn đến hàng đơn vị, lấy năm 2015 = 100%.)",
      answer: "184",
      steps: ["Tốc độ tăng trưởng = 230 : 125 × 100.", "230 : 125 = 1,84.", "Đáp số: 184%."],
    },
    {
      kind: "short",
      q: "Năm 2023, một nước sản xuất 320 tỉ kWh điện, trong đó điện gió và mặt trời là 56 tỉ kWh (số liệu giả định). Điện gió và mặt trời chiếm bao nhiêu %? (Làm tròn đến một chữ số thập phân.)",
      answer: "17,5",
      steps: ["Tỉ trọng = 56 : 320 × 100.", "56 : 320 = 0,175.", "Đáp số: 17,5%."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về một số ngành công nghiệp.",
      statements: [
        {
          text: "Công nghiệp thực phẩm thường phân bố gần nguồn nguyên liệu nông sản, thuỷ sản hoặc gần nơi tiêu thụ.",
          answer: true,
          explain: "Nguyên liệu nông sản, thuỷ sản dễ hỏng, sản phẩm cần đến tay người dùng nhanh, nên nhà máy đặt gần nguyên liệu hoặc thị trường.",
        },
        {
          text: "Công nghiệp dệt may cần vốn đầu tư rất lớn và thời gian thu hồi vốn lâu.",
          answer: false,
          explain: "Công nghiệp hàng tiêu dùng như dệt may cần vốn ít, quay vòng vốn nhanh; điểm mạnh là dùng nhiều lao động.",
        },
        {
          text: "Đốt than để sản xuất điện thải ra nhiều khí CO₂, góp phần gây biến đổi khí hậu.",
          answer: true,
          explain: "Than là nhiên liệu hoá thạch, khi cháy thải nhiều CO₂ và bụi, nên nhiều nước đang giảm dần nhiệt điện than.",
        },
        {
          text: "Ở nước M trong ví dụ, sản lượng điện năm 2023 tăng thêm 175% so với năm 2015.",
          answer: false,
          steps: ["Tốc độ tăng trưởng = 280 : 160 × 100 = 175%.", "Tăng thêm = 175 − 100 = 75%.", "Sản lượng tăng thêm 75%, không phải 175%. Nhận định sai."],
        },
      ],
    },
  ],
};
