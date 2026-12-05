// Lộ trình môn Địa lí (Chương trình GDPT 2018, đã cập nhật theo Thông tư 17/2025/TT-BGDĐT:
// lớp 12 học 6 vùng kinh tế - xã hội, Duyên hải Nam Trung Bộ và Tây Nguyên gộp thành Nam Trung Bộ).
// Cách viết: src/data/README.md.
const L = (id, title) => ({ id, title });

const g10 = [
  {
    title: "Chương 1. Môn Địa lí và bản đồ",
    lessons: [
      L("10-mon-dia-li-nghe-nghiep", "Môn Địa lí với định hướng nghề nghiệp"),
      L("10-phuong-phap-ban-do", "Các phương pháp biểu hiện đối tượng địa lí trên bản đồ"),
      L("10-su-dung-ban-do-gps", "Sử dụng bản đồ, GPS và bản đồ số"),
    ],
  },
  {
    title: "Chương 2. Trái Đất",
    lessons: [
      L("10-trai-dat-kien-tao-mang", "Nguồn gốc Trái Đất, vỏ Trái Đất và thuyết kiến tạo mảng"),
      L("10-he-qua-chuyen-dong", "Hệ quả địa lí các chuyển động của Trái Đất"),
    ],
  },
  {
    title: "Chương 3. Thạch quyển",
    lessons: [
      L("10-thach-quyen-noi-luc", "Thạch quyển và nội lực"),
      L("10-ngoai-luc", "Ngoại lực và tác động đến địa hình"),
    ],
  },
  {
    title: "Chương 4. Khí quyển",
    lessons: [
      L("10-khi-quyen-nhiet-do", "Khí quyển và sự phân bố nhiệt độ không khí"),
      L("10-khi-ap-gio", "Khí áp và gió"),
      L("10-mua", "Mưa và sự phân bố mưa"),
      L("10-doi-khi-hau", "Các đới khí hậu và cách đọc biểu đồ khí hậu"),
    ],
  },
  {
    title: "Chương 5. Thuỷ quyển",
    lessons: [
      L("10-nuoc-luc-dia", "Thuỷ quyển và nước trên lục địa"),
      L("10-nuoc-bien-dai-duong", "Nước biển và đại dương"),
    ],
  },
  {
    title: "Chương 6. Sinh quyển",
    lessons: [L("10-dat", "Đất và các nhân tố hình thành đất"), L("10-sinh-quyen", "Sinh quyển và sự phân bố sinh vật")],
  },
  {
    title: "Chương 7. Một số quy luật của vỏ địa lí",
    lessons: [
      L("10-vo-dia-li-thong-nhat", "Vỏ địa lí, quy luật thống nhất và hoàn chỉnh"),
      L("10-dia-doi-phi-dia-doi", "Quy luật địa đới và phi địa đới"),
    ],
  },
  {
    title: "Chương 8. Địa lí dân cư",
    lessons: [
      L("10-dan-so-gia-tang", "Dân số và gia tăng dân số"),
      L("10-co-cau-dan-so", "Cơ cấu dân số"),
      L("10-phan-bo-dan-cu-do-thi-hoa", "Phân bố dân cư và đô thị hoá"),
    ],
  },
  {
    title: "Chương 9. Nguồn lực phát triển kinh tế",
    lessons: [
      L("10-nguon-luc", "Các nguồn lực phát triển kinh tế"),
      L("10-co-cau-kinh-te-gdp-gni", "Cơ cấu kinh tế, GDP và GNI"),
    ],
  },
  {
    title: "Chương 10. Địa lí nông nghiệp, lâm nghiệp, thuỷ sản",
    lessons: [
      L("10-nong-nghiep-vai-tro", "Vai trò, đặc điểm và các nhân tố ảnh hưởng"),
      L("10-dia-li-nong-lam-thuy-san", "Địa lí ngành trồng trọt, chăn nuôi, lâm nghiệp và thuỷ sản"),
      L("10-to-chuc-lanh-tho-nong-nghiep", "Tổ chức lãnh thổ nông nghiệp và định hướng phát triển"),
    ],
  },
  {
    title: "Chương 11. Địa lí công nghiệp",
    lessons: [
      L("10-cong-nghiep-vai-tro", "Vai trò, đặc điểm, cơ cấu và các nhân tố ảnh hưởng"),
      L("10-dia-li-nganh-cong-nghiep", "Địa lí một số ngành công nghiệp"),
      L("10-to-chuc-lanh-tho-cong-nghiep", "Tổ chức lãnh thổ công nghiệp và định hướng phát triển"),
    ],
  },
  {
    title: "Chương 12. Địa lí dịch vụ",
    lessons: [
      L("10-dich-vu-vai-tro", "Vai trò, đặc điểm, cơ cấu và các nhân tố ảnh hưởng"),
      L("10-giao-thong-buu-chinh", "Giao thông vận tải và bưu chính viễn thông"),
      L("10-thuong-mai-tai-chinh-du-lich", "Thương mại, tài chính ngân hàng và du lịch"),
    ],
  },
  {
    title: "Chương 13. Phát triển bền vững và tăng trưởng xanh",
    lessons: [
      L("10-moi-truong-tai-nguyen", "Môi trường và tài nguyên thiên nhiên"),
      L("10-phat-trien-ben-vung", "Phát triển bền vững và tăng trưởng xanh"),
    ],
  },
];

const g11 = [
  {
    title: "Chương 1. Một số vấn đề về kinh tế - xã hội thế giới",
    lessons: [
      L("11-nhom-nuoc", "Sự khác biệt về trình độ phát triển của các nhóm nước"),
      L("11-toan-cau-hoa-khu-vuc-hoa", "Toàn cầu hoá và khu vực hoá kinh tế"),
      L("11-to-chuc-quoc-te", "Một số tổ chức quốc tế và khu vực"),
      L("11-an-ninh-toan-cau", "Một số vấn đề an ninh toàn cầu"),
      L("11-kinh-te-tri-thuc", "Nền kinh tế tri thức"),
    ],
  },
  {
    title: "Chương 2. Khu vực Mỹ La-tinh",
    lessons: [
      L("11-my-latinh-tu-nhien-dan-cu", "Mỹ La-tinh: tự nhiên, dân cư và xã hội"),
      L("11-my-latinh-kinh-te", "Mỹ La-tinh: kinh tế và tình hình Bra-xin"),
    ],
  },
  {
    title: "Chương 3. Liên minh châu Âu (EU)",
    lessons: [
      L("11-eu-lien-ket", "EU: một liên kết kinh tế khu vực lớn"),
      L("11-eu-vi-the", "Vị thế của EU và công nghiệp Cộng hoà Liên bang Đức"),
    ],
  },
  {
    title: "Chương 4. Khu vực Đông Nam Á",
    lessons: [
      L("11-dong-nam-a-tu-nhien-dan-cu", "Đông Nam Á: tự nhiên, dân cư và xã hội"),
      L("11-dong-nam-a-kinh-te", "Đông Nam Á: kinh tế"),
      L("11-asean", "Hiệp hội các quốc gia Đông Nam Á (ASEAN)"),
    ],
  },
  {
    title: "Chương 5. Khu vực Tây Nam Á",
    lessons: [
      L("11-tay-nam-a-tu-nhien-dan-cu", "Tây Nam Á: tự nhiên, dân cư và xã hội"),
      L("11-tay-nam-a-kinh-te", "Tây Nam Á: kinh tế và vấn đề dầu mỏ"),
    ],
  },
  {
    title: "Chương 6. Hợp chúng quốc Hoa Kỳ",
    lessons: [
      L("11-hoa-ky-tu-nhien-dan-cu", "Hoa Kỳ: vị trí địa lí, tự nhiên và dân cư"),
      L("11-hoa-ky-kinh-te", "Hoa Kỳ: kinh tế"),
    ],
  },
  {
    title: "Chương 7. Liên bang Nga",
    lessons: [
      L("11-nga-tu-nhien-dan-cu", "Liên bang Nga: vị trí địa lí, tự nhiên và dân cư"),
      L("11-nga-kinh-te", "Liên bang Nga: kinh tế"),
    ],
  },
  {
    title: "Chương 8. Nhật Bản",
    lessons: [
      L("11-nhat-ban-tu-nhien-dan-cu", "Nhật Bản: vị trí địa lí, tự nhiên và dân cư"),
      L("11-nhat-ban-kinh-te", "Nhật Bản: kinh tế"),
    ],
  },
  {
    title: "Chương 9. Cộng hoà Nhân dân Trung Hoa",
    lessons: [
      L("11-trung-quoc-tu-nhien-dan-cu", "Trung Quốc: vị trí địa lí, tự nhiên và dân cư"),
      L("11-trung-quoc-kinh-te", "Trung Quốc: kinh tế"),
    ],
  },
  {
    title: "Chương 10. Ô-xtrây-li-a và Cộng hoà Nam Phi",
    lessons: [
      L("11-o-xtray-li-a", "Thực hành: kinh tế Ô-xtrây-li-a qua bảng số liệu"),
      L("11-nam-phi-tu-nhien-dan-cu", "Cộng hoà Nam Phi: tự nhiên, dân cư và xã hội"),
      L("11-nam-phi-kinh-te", "Cộng hoà Nam Phi: kinh tế"),
    ],
  },
];

const g12 = [
  {
    title: "Chương 1. Địa lí tự nhiên Việt Nam",
    lessons: [
      L("12-vi-tri-dia-li", "Vị trí địa lí và phạm vi lãnh thổ"),
      L("12-khi-hau-nhiet-doi-am-gio-mua", "Thiên nhiên nhiệt đới ẩm gió mùa: khí hậu"),
      L("12-thien-nhien-nhiet-doi-am-gio-mua", "Thiên nhiên nhiệt đới ẩm gió mùa: địa hình, sông ngòi, đất và sinh vật"),
      L("12-phan-hoa-bac-nam-dong-tay", "Thiên nhiên phân hoá theo Bắc - Nam và Đông - Tây"),
      L("12-phan-hoa-do-cao-mien-tu-nhien", "Thiên nhiên phân hoá theo độ cao và ba miền tự nhiên"),
      L("12-tai-nguyen-moi-truong", "Sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường"),
      L("12-thuc-hanh-khi-hau", "Thực hành: tính toán với số liệu khí hậu và sông ngòi"),
    ],
  },
  {
    title: "Chương 2. Địa lí dân cư Việt Nam",
    lessons: [
      L("12-dan-so", "Dân số và phân bố dân cư"),
      L("12-lao-dong-viec-lam", "Lao động và việc làm"),
      L("12-do-thi-hoa", "Đô thị hoá"),
      L("12-thuc-hanh-dan-so", "Thực hành: tính toán với số liệu dân số"),
    ],
  },
  {
    title: "Chương 3. Địa lí các ngành kinh tế Việt Nam",
    lessons: [
      L("12-chuyen-dich-co-cau-kinh-te", "Chuyển dịch cơ cấu kinh tế"),
      L("12-nong-nghiep", "Vấn đề phát triển nông nghiệp"),
      L("12-lam-nghiep-thuy-san", "Vấn đề phát triển lâm nghiệp và thuỷ sản"),
      L("12-to-chuc-lanh-tho-nong-nghiep", "Tổ chức lãnh thổ nông nghiệp"),
      L("12-co-cau-cong-nghiep", "Chuyển dịch cơ cấu ngành công nghiệp"),
      L("12-nganh-cong-nghiep", "Một số ngành công nghiệp"),
      L("12-to-chuc-lanh-tho-cong-nghiep", "Tổ chức lãnh thổ công nghiệp"),
      L("12-giao-thong-buu-chinh", "Giao thông vận tải và bưu chính viễn thông"),
      L("12-thuong-mai-du-lich", "Thương mại và du lịch"),
      L("12-thuc-hanh-kinh-te", "Thực hành: tính toán với số liệu kinh tế và chọn biểu đồ"),
    ],
  },
  {
    title: "Chương 4. Địa lí các vùng kinh tế - xã hội",
    lessons: [
      L("12-trung-du-mien-nui-phia-bac", "Khai thác thế mạnh ở Trung du và miền núi phía Bắc"),
      L("12-dong-bang-song-hong", "Phát triển kinh tế - xã hội ở Đồng bằng sông Hồng"),
      L("12-bac-trung-bo", "Phát triển kinh tế - xã hội ở Bắc Trung Bộ"),
      L("12-nam-trung-bo-kinh-te-bien", "Nam Trung Bộ: khái quát và phát triển kinh tế biển"),
      L("12-nam-trung-bo-tay-nguyen", "Nam Trung Bộ: khai thác thế mạnh ở khu vực Tây Nguyên"),
      L("12-dong-nam-bo", "Phát triển kinh tế - xã hội ở Đông Nam Bộ"),
      L("12-dong-bang-song-cuu-long", "Sử dụng hợp lí tự nhiên để phát triển kinh tế ở Đồng bằng sông Cửu Long"),
      L("12-bien-dong-dao-quan-dao", "Phát triển kinh tế và bảo đảm quốc phòng an ninh ở Biển Đông và các đảo, quần đảo"),
      L("12-thuc-hanh-vung", "Thực hành: so sánh các vùng qua bảng số liệu"),
    ],
  },
];

const pick = (grade, ...ids) => grade.flatMap((c) => c.lessons).filter((l) => ids.includes(l.id));

export default {
  grades: { 10: g10, 11: g11, 12: g12 },
  examPrep: {
    intro:
      "Đề thi tốt nghiệp môn Địa lí làm trong 50 phút, gồm 18 câu chọn một đáp án, 4 câu đúng/sai (mỗi câu 4 ý) và 6 câu trả lời ngắn phải tính ra số. Thí sinh không còn được mang Atlat, nên mọi số liệu đều nằm ngay trong đề. Phần lớn câu hỏi thuộc lớp 12, lớp 10 và lớp 11 mỗi lớp góp vài câu. Đi lần lượt qua các chặng dưới đây.",
    stages: [
      {
        title: "Thuộc các công thức tính",
        text: "Sáu câu trả lời ngắn là 1,5 điểm chắc chắn nếu bạn thuộc công thức và làm tròn đúng yêu cầu: biên độ nhiệt, cân bằng ẩm, mật độ dân số, tỉ lệ gia tăng tự nhiên, tỉ trọng, tốc độ tăng trưởng, cán cân xuất nhập khẩu, năng suất, bình quân đầu người. Học bốn bài thực hành này trước.",
        lessons: pick(g12, "12-thuc-hanh-khi-hau", "12-thuc-hanh-dan-so", "12-thuc-hanh-kinh-te", "12-thuc-hanh-vung"),
      },
      {
        title: "Địa lí tự nhiên Việt Nam",
        text: "Hiểu vì sao thiên nhiên nước ta nhiệt đới ẩm gió mùa và phân hoá đa dạng. Câu hỏi hay yêu cầu giải thích: gió nào gây mưa, vì sao miền Bắc có mùa đông lạnh, vì sao Tây Nguyên và Nam Bộ có mùa khô sâu sắc.",
        lessons: pick(g12, "12-vi-tri-dia-li", "12-khi-hau-nhiet-doi-am-gio-mua", "12-thien-nhien-nhiet-doi-am-gio-mua", "12-phan-hoa-bac-nam-dong-tay", "12-phan-hoa-do-cao-mien-tu-nhien", "12-tai-nguyen-moi-truong"),
      },
      {
        title: "Dân cư và các ngành kinh tế",
        text: "Nắm đặc điểm dân số, lao động, đô thị hoá; xu hướng chuyển dịch cơ cấu kinh tế; điều kiện và tình hình phát triển của từng ngành. Đây là phần có nhiều câu đúng/sai đi kèm bảng số liệu hoặc biểu đồ.",
        lessons: pick(g12, "12-dan-so", "12-lao-dong-viec-lam", "12-do-thi-hoa", "12-chuyen-dich-co-cau-kinh-te", "12-nong-nghiep", "12-lam-nghiep-thuy-san", "12-to-chuc-lanh-tho-nong-nghiep", "12-co-cau-cong-nghiep", "12-nganh-cong-nghiep", "12-to-chuc-lanh-tho-cong-nghiep", "12-giao-thong-buu-chinh", "12-thuong-mai-du-lich"),
      },
      {
        title: "Các vùng kinh tế - xã hội và Biển Đông",
        text: "Mỗi vùng nhớ ba điều: thế mạnh nổi bật, hạn chế lớn nhất, hướng phát triển. Từ năm học 2025-2026 chương trình học 6 vùng; Duyên hải Nam Trung Bộ và Tây Nguyên được gộp thành vùng Nam Trung Bộ.",
        lessons: pick(g12, "12-trung-du-mien-nui-phia-bac", "12-dong-bang-song-hong", "12-bac-trung-bo", "12-nam-trung-bo-kinh-te-bien", "12-nam-trung-bo-tay-nguyen", "12-dong-nam-bo", "12-dong-bang-song-cuu-long", "12-bien-dong-dao-quan-dao"),
      },
      {
        title: "Ôn nhanh lớp 10 và lớp 11",
        text: "Đề thường có vài câu nhận biết của lớp 10 (khí quyển, thuỷ quyển, dân cư, các ngành kinh tế) và lớp 11 (toàn cầu hoá, Đông Nam Á, các nước lớn). Ôn các bài hay gặp nhất dưới đây.",
        lessons: [
          ...pick(g10, "10-he-qua-chuyen-dong", "10-khi-ap-gio", "10-mua", "10-nuoc-luc-dia", "10-dia-doi-phi-dia-doi", "10-dan-so-gia-tang", "10-co-cau-kinh-te-gdp-gni"),
          ...pick(g11, "11-nhom-nuoc", "11-toan-cau-hoa-khu-vuc-hoa", "11-dong-nam-a-kinh-te", "11-asean", "11-hoa-ky-kinh-te", "11-nhat-ban-kinh-te", "11-trung-quoc-kinh-te"),
        ],
      },
      {
        title: "Luyện đề không tính giờ",
        text: "Làm ba đề luyện ở dưới. Câu nào sai thì xem lời giải từng bước, rồi quay lại bài học tương ứng. Với câu có bảng số liệu, hãy tự bấm máy lại trước khi xem đáp án.",
      },
      {
        title: "Thi thử như thật",
        text: "Hai tháng cuối, mỗi tuần làm một đề thi thử trong đúng 50 phút. Gợi ý chia giờ: 20 phút cho 18 câu phần I, 15 phút cho 4 câu đúng/sai, 15 phút cho 6 câu tính toán.",
      },
    ],
  },
};
