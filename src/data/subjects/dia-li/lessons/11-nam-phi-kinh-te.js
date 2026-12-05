// Địa lí 11: Cộng hoà Nam Phi, kinh tế.
import { pieChart } from "../charts.js";

export default {
  title: "Cộng hoà Nam Phi: kinh tế",
  goals: [
    "Trình bày được vị thế kinh tế của Cộng hoà Nam Phi ở châu Phi và trên thế giới.",
    "Nêu được đặc điểm, sự phân bố các ngành công nghiệp, nông nghiệp, dịch vụ.",
    "Tính được cơ cấu GDP, tỉ trọng xuất khẩu, GDP bình quân đầu người, tốc độ tăng trưởng.",
  ],
  blocks: [
    { type: "heading", text: "Khái quát" },
    {
      type: "list",
      items: [
        "Nam Phi là một trong những nền kinh tế lớn và phát triển nhất châu Phi; là thành viên của nhóm G20 và nhóm BRICS.",
        "Sau khi xoá bỏ A-pác-thai, Nam Phi hội nhập sâu vào kinh tế thế giới, thu hút nhiều vốn đầu tư nước ngoài.",
        "Cơ cấu kinh tế: dịch vụ chiếm tỉ trọng lớn nhất, sau đó là công nghiệp; nông nghiệp chiếm tỉ trọng nhỏ.",
        "Hạn chế: tăng trưởng chậm và không ổn định, thất nghiệp cao, thiếu điện, phụ thuộc nhiều vào giá khoáng sản thế giới, chênh lệch giàu nghèo lớn.",
      ],
    },
    {
      type: "key",
      title: "Vì sao Nam Phi phát triển hơn nhiều nước châu Phi?",
      text: "Khoáng sản rất giàu và có giá trị cao; công nghiệp khai khoáng phát triển từ sớm tạo nền tảng cho luyện kim, cơ khí; cơ sở hạ tầng (cảng, đường sắt, tài chính) tốt nhất châu lục; vị trí trên tuyến hàng hải quốc tế.",
    },
    { type: "heading", text: "Các ngành kinh tế" },
    {
      type: "table",
      table: {
        head: ["Ngành", "Đặc điểm và phân bố"],
        rows: [
          ["Công nghiệp", "Khai khoáng (vàng, kim cương, bạch kim, than, quặng sắt) là ngành truyền thống, đóng góp lớn vào xuất khẩu. Các ngành khác: luyện kim, cơ khí, sản xuất ô tô, hoá chất, chế biến thực phẩm, dệt may. Trung tâm lớn: Giô-han-ne-xbua, Prê-tô-ri-a, Kếp-tao, Đuốc-ban"],
          ["Nông nghiệp", "Trồng ngô, lúa mì, mía, cây ăn quả (cam, nho); chăn nuôi cừu, bò, đà điểu. Vùng tây nam (quanh Kếp-tao) nổi tiếng với nho và rượu vang. Nông nghiệp hay bị hạn hán đe doạ"],
          ["Dịch vụ", "Tài chính - ngân hàng phát triển nhất châu Phi (Giô-han-ne-xbua có sở giao dịch chứng khoán lớn). Giao thông vận tải hiện đại; cảng lớn: Đuốc-ban, Kếp-tao. Du lịch hấp dẫn với vườn quốc gia, động vật hoang dã, mũi Hảo Vọng"],
        ],
      },
    },
    {
      type: "example",
      q: "Năm 2023, GDP của một quốc gia là 520 tỉ USD: nông - lâm - thuỷ sản 13,0; công nghiệp - xây dựng 135,2; dịch vụ 371,8 tỉ USD (số liệu giả định). Tính cơ cấu GDP và nhận xét.",
      table: {
        head: ["Khu vực", "Giá trị (tỉ USD)"],
        rows: [
          ["Nông - lâm - thuỷ sản", "13,0"],
          ["Công nghiệp - xây dựng", "135,2"],
          ["Dịch vụ", "371,8"],
          ["Tổng", "520,0"],
        ],
      },
      steps: [
        "Tỉ trọng = giá trị khu vực : tổng GDP × 100.",
        "Nông - lâm - thuỷ sản: 13 : 520 × 100 = 2,5%.",
        "Công nghiệp - xây dựng: 135,2 : 520 × 100 = 26%.",
        "Dịch vụ: 371,8 : 520 × 100 = 71,5%. Kiểm tra: 2,5 + 26 + 71,5 = 100%.",
        {
          text: "Nhận xét: dịch vụ chiếm gần ba phần tư GDP, nông nghiệp rất nhỏ. Cơ cấu này giống Nam Phi: nước công nghiệp mới, phát triển nhất châu Phi.",
          figure: pieChart({
            title: "Cơ cấu GDP (%)",
            parts: [
              { name: "Dịch vụ", value: 71.5 },
              { name: "Công nghiệp - xây dựng", value: 26 },
              { name: "Nông - lâm - thuỷ sản", value: 2.5 },
            ],
          }),
        },
      ],
    },
    {
      type: "example",
      q: "Năm 2023, một quốc gia có giá trị xuất khẩu 120 tỉ USD, trong đó khoáng sản và kim loại quý đạt 54 tỉ USD; giá trị nhập khẩu 112 tỉ USD (số liệu giả định). Tính tỉ trọng khoáng sản trong xuất khẩu và cán cân xuất nhập khẩu.",
      steps: [
        "Tỉ trọng khoáng sản = 54 : 120 × 100 = 45%.",
        "Cán cân xuất nhập khẩu = 120 − 112 = 8 tỉ USD.",
        "Cán cân dương: quốc gia xuất siêu 8 tỉ USD.",
        "Nhận xét: gần một nửa giá trị xuất khẩu đến từ khoáng sản; khi giá vàng, bạch kim, than trên thế giới giảm, nguồn thu sẽ giảm mạnh.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Thành phố là trung tâm công nghiệp và tài chính lớn nhất của Cộng hoà Nam Phi là",
      options: ["Kếp-tao", "Đuốc-ban", "Giô-han-ne-xbua", "Blum-phôn-tên"],
      answer: 2,
      explain: "Giô-han-ne-xbua hình thành từ vùng mỏ vàng, nay là trung tâm công nghiệp, tài chính lớn nhất Nam Phi.",
    },
    {
      kind: "choice",
      q: "Cộng hoà Nam Phi là thành viên của nhóm các nền kinh tế mới nổi nào sau đây?",
      options: ["BRICS", "OPEC", "ASEAN", "EU"],
      answer: 0,
      explain: "Nam Phi là thành viên BRICS, cùng Bra-xin, Nga, Ấn Độ, Trung Quốc và một số nước mới gia nhập. OPEC là tổ chức các nước xuất khẩu dầu mỏ; ASEAN ở Đông Nam Á; EU ở châu Âu.",
    },
    {
      kind: "choice",
      q: "Vùng tây nam Nam Phi (quanh Kếp-tao) có khí hậu cận nhiệt địa trung hải, nổi tiếng với cây trồng nào?",
      options: ["Lúa gạo", "Cao su", "Cà phê", "Nho"],
      answer: 3,
      explain: "Khí hậu kiểu địa trung hải (hạ khô nóng, đông mưa) hợp với nho; vùng này nổi tiếng về nho và rượu vang.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về kinh tế Cộng hoà Nam Phi.",
      statements: [
        { text: "Khai khoáng là ngành công nghiệp truyền thống, đóng góp lớn vào xuất khẩu.", answer: true, explain: "Vàng, kim cương, bạch kim, than là các mặt hàng xuất khẩu chủ lực." },
        { text: "Nông nghiệp chiếm tỉ trọng lớn nhất trong GDP.", answer: false, explain: "Dịch vụ chiếm tỉ trọng lớn nhất; nông nghiệp chỉ chiếm phần nhỏ." },
        { text: "Đuốc-ban và Kếp-tao là những cảng biển lớn của Nam Phi.", answer: true, explain: "Đuốc-ban bên Ấn Độ Dương và Kếp-tao gần nơi gặp nhau của hai đại dương là các cảng lớn." },
        { text: "Kinh tế Nam Phi không còn khó khăn vì tỉ lệ thất nghiệp rất thấp.", answer: false, explain: "Thất nghiệp cao là một trong những khó khăn lớn nhất của Nam Phi." },
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có GDP 380 tỉ USD và dân số 62 triệu người (số liệu giả định). GDP bình quân đầu người là bao nhiêu USD/người? (Làm tròn đến hàng đơn vị.)",
      answer: "6129",
      steps: [
        "GDP bình quân đầu người = GDP : số dân.",
        "Đổi: 380 tỉ USD = 380 000 triệu USD.",
        "380 000 : 62 ≈ 6 129,03.",
        "Làm tròn: 6 129 USD/người.",
      ],
    },
    {
      kind: "short",
      q: "Sản lượng ngô của một quốc gia tăng từ 12,0 triệu tấn năm 2015 lên 16,2 triệu tấn năm 2022 (số liệu giả định). Sản lượng tăng bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)",
      answer: "35",
      steps: [
        "Mức tăng = 16,2 − 12,0 = 4,2 triệu tấn.",
        "Tỉ lệ tăng = 4,2 : 12,0 × 100.",
        "4,2 : 12 × 100 = 35.",
        "Đáp số: tăng 35%.",
      ],
    },
  ],
};
