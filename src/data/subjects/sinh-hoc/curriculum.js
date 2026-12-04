// Lộ trình môn Sinh học (Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT).
// Chia chương theo các chủ đề của chương trình, không theo riêng một bộ sách giáo khoa nào.
// Cách viết: src/data/README.md.
const L = (id, title) => ({ id, title });

const g10 = [
  {
    title: "Chương 1. Mở đầu: Sinh học và thế giới sống",
    lessons: [
      L("10-gioi-thieu-sinh-hoc", "Giới thiệu chương trình môn Sinh học và các ngành nghề liên quan"),
      L("10-phuong-phap-nghien-cuu", "Các phương pháp nghiên cứu và học tập môn Sinh học"),
      L("10-cap-do-to-chuc-song", "Các cấp độ tổ chức của thế giới sống"),
    ],
  },
  {
    title: "Chương 2. Thành phần hoá học của tế bào",
    lessons: [
      L("10-hoc-thuyet-te-bao", "Khái quát về tế bào và học thuyết tế bào"),
      L("10-nguyen-to-va-nuoc", "Các nguyên tố hoá học và nước"),
      L("10-carbohydrate-lipid", "Carbohydrate và lipid"),
      L("10-protein", "Protein"),
      L("10-nucleic-acid", "Nucleic acid"),
    ],
  },
  {
    title: "Chương 3. Cấu trúc tế bào",
    lessons: [
      L("10-te-bao-nhan-so", "Tế bào nhân sơ"),
      L("10-nhan-va-ribosome", "Tế bào nhân thực: nhân, ribosome và tế bào chất"),
      L("10-he-thong-mang-noi-bao", "Lưới nội chất, bộ máy Golgi, lysosome và không bào"),
      L("10-ti-the-luc-lap", "Ti thể và lục lạp"),
      L("10-mang-sinh-chat", "Màng sinh chất, thành tế bào và bộ khung tế bào"),
    ],
  },
  {
    title: "Chương 4. Trao đổi chất và chuyển hoá năng lượng ở tế bào",
    lessons: [
      L("10-van-chuyen-qua-mang", "Vận chuyển các chất qua màng sinh chất"),
      L("10-nang-luong-atp", "Năng lượng và ATP trong tế bào"),
      L("10-enzyme", "Enzyme"),
      L("10-ho-hap-te-bao", "Hô hấp tế bào và lên men"),
      L("10-quang-hop", "Quang hợp và hoá tổng hợp"),
      L("10-thong-tin-te-bao", "Thông tin giữa các tế bào"),
    ],
  },
  {
    title: "Chương 5. Chu kì tế bào và phân bào",
    lessons: [
      L("10-chu-ki-te-bao-nguyen-phan", "Chu kì tế bào và nguyên phân"),
      L("10-giam-phan", "Giảm phân"),
      L("10-cong-nghe-te-bao", "Công nghệ tế bào"),
    ],
  },
  {
    title: "Chương 6. Vi sinh vật",
    lessons: [
      L("10-khai-quat-vi-sinh-vat", "Khái quát về vi sinh vật và phương pháp nghiên cứu"),
      L("10-chuyen-hoa-o-vi-sinh-vat", "Tổng hợp và phân giải các chất ở vi sinh vật"),
      L("10-sinh-truong-vi-sinh-vat", "Sinh trưởng và sinh sản của vi sinh vật"),
      L("10-ung-dung-vi-sinh-vat", "Vai trò và ứng dụng của vi sinh vật"),
    ],
  },
  {
    title: "Chương 7. Virus",
    lessons: [
      L("10-khai-quat-virus", "Khái quát về virus"),
      L("10-nhan-len-cua-virus", "Quá trình nhân lên của virus trong tế bào chủ"),
      L("10-virus-gay-benh", "Virus gây bệnh và cách phòng chống"),
      L("10-ung-dung-virus", "Ứng dụng của virus"),
    ],
  },
];

const g11 = [
  {
    title: "Chương 1. Trao đổi chất và chuyển hoá năng lượng ở thực vật",
    lessons: [
      L("11-khai-quat-trao-doi-chat", "Khái quát về trao đổi chất và chuyển hoá năng lượng ở sinh vật"),
      L("11-hap-thu-nuoc-khoang", "Hấp thụ nước và khoáng ở rễ"),
      L("11-van-chuyen-thoat-hoi-nuoc", "Vận chuyển các chất trong cây và thoát hơi nước"),
      L("11-dinh-duong-nitrogen", "Vai trò của các nguyên tố khoáng và dinh dưỡng nitrogen"),
      L("11-quang-hop-thuc-vat", "Quang hợp ở thực vật: pha sáng và pha tối"),
      L("11-quang-hop-c3-c4-cam", "Thực vật C3, C4, CAM và quang hợp với năng suất cây trồng"),
      L("11-ho-hap-thuc-vat", "Hô hấp ở thực vật"),
    ],
  },
  {
    title: "Chương 2. Trao đổi chất và chuyển hoá năng lượng ở động vật",
    lessons: [
      L("11-tieu-hoa-dong-vat", "Dinh dưỡng và tiêu hoá ở động vật"),
      L("11-ho-hap-dong-vat", "Hô hấp ở động vật"),
      L("11-he-tuan-hoan", "Hệ tuần hoàn ở động vật"),
      L("11-hoat-dong-tim-mach", "Hoạt động của tim và hệ mạch"),
      L("11-mien-dich", "Miễn dịch ở người và động vật"),
      L("11-bai-tiet-can-bang-noi-moi", "Bài tiết và cân bằng nội môi"),
    ],
  },
  {
    title: "Chương 3. Cảm ứng ở sinh vật",
    lessons: [
      L("11-cam-ung-thuc-vat", "Khái quát về cảm ứng và cảm ứng ở thực vật"),
      L("11-he-than-kinh", "Hệ thần kinh và các hình thức cảm ứng ở động vật"),
      L("11-dien-the-synapse", "Neuron, điện thế hoạt động và synapse"),
      L("11-phan-xa", "Phản xạ và cung phản xạ"),
      L("11-tap-tinh", "Tập tính ở động vật"),
    ],
  },
  {
    title: "Chương 4. Sinh trưởng và phát triển ở sinh vật",
    lessons: [
      L("11-sinh-truong-thuc-vat", "Khái quát về sinh trưởng, phát triển và sinh trưởng ở thực vật"),
      L("11-hormone-thuc-vat", "Hormone thực vật"),
      L("11-phat-trien-thuc-vat-co-hoa", "Phát triển ở thực vật có hoa"),
      L("11-sinh-truong-dong-vat", "Sinh trưởng và phát triển ở động vật"),
      L("11-hormone-dong-vat", "Hormone và các yếu tố ảnh hưởng đến sinh trưởng, phát triển ở động vật"),
    ],
  },
  {
    title: "Chương 5. Sinh sản ở sinh vật",
    lessons: [
      L("11-sinh-san-vo-tinh-thuc-vat", "Khái quát về sinh sản và sinh sản vô tính ở thực vật"),
      L("11-sinh-san-huu-tinh-thuc-vat", "Sinh sản hữu tính ở thực vật có hoa"),
      L("11-sinh-san-dong-vat", "Sinh sản ở động vật"),
      L("11-dieu-hoa-sinh-san", "Điều hoà sinh sản và sinh đẻ có kế hoạch ở người"),
    ],
  },
  {
    title: "Chương 6. Cơ thể là một thể thống nhất",
    lessons: [L("11-co-the-thong-nhat", "Mối quan hệ giữa các quá trình sinh lí trong cơ thể sinh vật")],
  },
];

const g12 = [
  {
    title: "Chương 1. Di truyền phân tử",
    lessons: [
      L("12-dna-tai-ban", "DNA và quá trình tái bản DNA"),
      L("12-gene-he-gene", "Gene và hệ gene"),
      L("12-phien-ma", "RNA và quá trình phiên mã"),
      L("12-ma-di-truyen-dich-ma", "Mã di truyền và quá trình dịch mã"),
      L("12-dieu-hoa-bieu-hien-gene", "Điều hoà biểu hiện gene: operon lac"),
      L("12-dot-bien-gene", "Đột biến gene"),
      L("12-cong-nghe-gene", "Công nghệ gene: DNA tái tổ hợp và sinh vật biến đổi gene"),
    ],
  },
  {
    title: "Chương 2. Di truyền nhiễm sắc thể",
    lessons: [
      L("12-nhiem-sac-the", "Nhiễm sắc thể: cấu trúc và chức năng"),
      L("12-dot-bien-cau-truc-nst", "Đột biến cấu trúc nhiễm sắc thể"),
      L("12-dot-bien-so-luong-nst", "Đột biến số lượng nhiễm sắc thể"),
      L("12-quy-luat-phan-li", "Thí nghiệm của Mendel và quy luật phân li"),
      L("12-phan-li-doc-lap", "Quy luật phân li độc lập"),
      L("12-mo-rong-mendel", "Mở rộng học thuyết Mendel: tương tác gene và gene đa hiệu"),
      L("12-lien-ket-gioi-tinh", "Di truyền giới tính và di truyền liên kết với giới tính"),
      L("12-lien-ket-hoan-vi-gene", "Liên kết gene và hoán vị gene"),
      L("12-di-truyen-ngoai-nhan", "Di truyền gene ngoài nhân"),
    ],
  },
  {
    title: "Chương 3. Kiểu gene, môi trường và chọn giống",
    lessons: [
      L("12-kieu-gene-moi-truong", "Mối quan hệ giữa kiểu gene, môi trường và kiểu hình"),
      L("12-chon-giong-lai-huu-tinh", "Thành tựu chọn, tạo giống bằng lai hữu tính"),
    ],
  },
  {
    title: "Chương 4. Di truyền quần thể và di truyền học người",
    lessons: [
      L("12-quan-the-tu-phoi", "Cấu trúc di truyền của quần thể tự thụ phấn và giao phối gần"),
      L("12-hardy-weinberg", "Quần thể ngẫu phối và định luật Hardy-Weinberg"),
      L("12-di-truyen-hoc-nguoi", "Di truyền học người và phân tích phả hệ"),
      L("12-di-truyen-y-hoc", "Di truyền y học, tư vấn di truyền và liệu pháp gene"),
    ],
  },
  {
    title: "Chương 5. Tiến hoá",
    lessons: [
      L("12-bang-chung-tien-hoa", "Các bằng chứng tiến hoá"),
      L("12-hoc-thuyet-darwin", "Quan niệm của Darwin về chọn lọc tự nhiên và hình thành loài"),
      L("12-tien-hoa-nho", "Thuyết tiến hoá tổng hợp hiện đại: tiến hoá nhỏ và các nhân tố tiến hoá"),
      L("12-dac-diem-thich-nghi", "Hình thành đặc điểm thích nghi"),
      L("12-hinh-thanh-loai", "Loài và các cơ chế hình thành loài"),
      L("12-tien-hoa-lon", "Tiến hoá lớn và phát sinh chủng loại"),
      L("12-phat-sinh-su-song", "Sự phát sinh và phát triển sự sống trên Trái Đất, sự phát sinh loài người"),
    ],
  },
  {
    title: "Chương 6. Môi trường và sinh thái học quần thể",
    lessons: [
      L("12-moi-truong-nhan-to-sinh-thai", "Môi trường sống và các nhân tố sinh thái"),
      L("12-dac-trung-quan-the", "Quần thể sinh vật và các đặc trưng cơ bản"),
      L("12-tang-truong-quan-the", "Tăng trưởng và biến động số lượng cá thể của quần thể"),
    ],
  },
  {
    title: "Chương 7. Quần xã sinh vật và hệ sinh thái",
    lessons: [
      L("12-quan-xa", "Quần xã sinh vật và các mối quan hệ giữa các loài"),
      L("12-dien-the-sinh-thai", "Diễn thế sinh thái"),
      L("12-he-sinh-thai", "Hệ sinh thái, chuỗi thức ăn và lưới thức ăn"),
      L("12-dong-nang-luong", "Dòng năng lượng, hiệu suất sinh thái và tháp sinh thái"),
      L("12-chu-trinh-sinh-dia-hoa", "Chu trình sinh địa hoá và sinh quyển"),
    ],
  },
  {
    title: "Chương 8. Sinh thái học phục hồi, bảo tồn và phát triển bền vững",
    lessons: [
      L("12-phuc-hoi-bao-ton", "Sinh thái học phục hồi và bảo tồn"),
      L("12-phat-trien-ben-vung", "Phát triển bền vững"),
    ],
  },
];

const pick = (grade, ...ids) => grade.flatMap((c) => c.lessons).filter((l) => ids.includes(l.id));

export default {
  grades: { 10: g10, 11: g11, 12: g12 },
  examPrep: {
    intro:
      "Đề thi tốt nghiệp môn Sinh học làm trong 50 phút, gồm 18 câu trắc nghiệm nhiều lựa chọn, 4 câu đúng/sai (mỗi câu 4 ý) và 6 câu trả lời ngắn. Khoảng chín phần mười số câu thuộc chương trình lớp 12 (di truyền, tiến hoá, sinh thái), phần còn lại là sinh học cơ thể của lớp 11. Hãy đi lần lượt qua các chặng dưới đây.",
    stages: [
      {
        title: "Chặng 1. Di truyền phân tử và nhiễm sắc thể",
        text: "Đây là nền của cả phần di truyền. Nắm chắc tái bản, phiên mã, dịch mã, operon lac và các dạng đột biến. Tập đếm số nucleotide, số liên kết hydrogen, số nhiễm sắc thể của thể lệch bội và thể đa bội.",
        lessons: pick(g12, "12-dna-tai-ban", "12-phien-ma", "12-ma-di-truyen-dich-ma", "12-dieu-hoa-bieu-hien-gene", "12-dot-bien-gene", "12-cong-nghe-gene", "12-dot-bien-cau-truc-nst", "12-dot-bien-so-luong-nst"),
      },
      {
        title: "Chặng 2. Các quy luật di truyền",
        text: "Phần có nhiều câu tính toán nhất. Luyện cho quen tay: viết giao tử, tách riêng từng cặp gene, tính tỉ lệ kiểu gene và kiểu hình, nhận biết hoán vị gene từ tỉ lệ đời con, và phép lai có gene nằm trên nhiễm sắc thể X.",
        lessons: pick(g12, "12-quy-luat-phan-li", "12-phan-li-doc-lap", "12-mo-rong-mendel", "12-lien-ket-gioi-tinh", "12-lien-ket-hoan-vi-gene", "12-di-truyen-ngoai-nhan", "12-kieu-gene-moi-truong"),
      },
      {
        title: "Chặng 3. Di truyền quần thể và di truyền học người",
        text: "Tính tần số allele, kiểm tra cân bằng Hardy-Weinberg, theo dõi quần thể tự thụ phấn qua các thế hệ. Với phả hệ: xác định gene trội hay lặn, nằm trên nhiễm sắc thể thường hay X, rồi mới tính xác suất.",
        lessons: pick(g12, "12-quan-the-tu-phoi", "12-hardy-weinberg", "12-di-truyen-hoc-nguoi", "12-di-truyen-y-hoc"),
      },
      {
        title: "Chặng 4. Tiến hoá",
        text: "Chủ yếu là câu hỏi hiểu khái niệm và đọc tình huống. Phân biệt cho rõ vai trò của từng nhân tố tiến hoá, các cơ chế cách li và các con đường hình thành loài.",
        lessons: pick(g12, "12-bang-chung-tien-hoa", "12-hoc-thuyet-darwin", "12-tien-hoa-nho", "12-dac-diem-thich-nghi", "12-hinh-thanh-loai", "12-tien-hoa-lon"),
      },
      {
        title: "Chặng 5. Sinh thái học",
        text: "Đề thi hay cho bảng số liệu, đồ thị tăng trưởng và lưới thức ăn. Tập đọc đồ thị, tính mật độ, kích thước quần thể, hiệu suất sinh thái, và phân tích các mối quan hệ trong quần xã.",
        lessons: pick(g12, "12-moi-truong-nhan-to-sinh-thai", "12-dac-trung-quan-the", "12-tang-truong-quan-the", "12-quan-xa", "12-dien-the-sinh-thai", "12-he-sinh-thai", "12-dong-nang-luong", "12-chu-trinh-sinh-dia-hoa", "12-phuc-hoi-bao-ton"),
      },
      {
        title: "Chặng 6. Ôn lại sinh học cơ thể lớp 11",
        text: "Mỗi đề có vài câu về trao đổi chất ở thực vật và động vật, thường gắn với một thí nghiệm hoặc một tình huống sức khoẻ. Ôn kĩ quang hợp, hô hấp, trao đổi nước, tiêu hoá, tuần hoàn, miễn dịch và cân bằng nội môi.",
        lessons: pick(g11, "11-van-chuyen-thoat-hoi-nuoc", "11-quang-hop-thuc-vat", "11-quang-hop-c3-c4-cam", "11-ho-hap-thuc-vat", "11-tieu-hoa-dong-vat", "11-ho-hap-dong-vat", "11-hoat-dong-tim-mach", "11-mien-dich", "11-bai-tiet-can-bang-noi-moi"),
      },
      {
        title: "Chặng 7. Luyện đề không tính giờ",
        text: "Làm ba đề luyện ở dưới. Mỗi câu kiểm tra được ngay; câu nào sai thì xem lời giải từng bước rồi quay lại bài học tương ứng. Ghi lại những dạng mình hay sai.",
      },
      {
        title: "Chặng 8. Thi thử như thật",
        text: "Hai tháng cuối, mỗi tuần làm một đề thi thử trong đúng 50 phút. Làm phần I trong khoảng 15 phút, dành thời gian cho phần II và phần III. Ở phần đúng/sai, đúng cả 4 ý mới được trọn 1 điểm, nên đừng bỏ trống ý nào.",
      },
    ],
  },
};
