// Lộ trình môn Vật lí theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT): đủ các mạch nội dung của
// lớp 10, 11, 12 theo thứ tự dạy học. Tên bài do StudyBuddy đặt theo nội dung chương trình, không theo riêng
// một bộ sách giáo khoa nào. Cách viết: src/data/README.md.
const g10 = [
  {
    title: "Chương 1. Mở đầu",
    lessons: [
      { id: "10-lam-quen-vat-li", title: "Làm quen với Vật lí" },
      { id: "10-an-toan-thuc-hanh", title: "An toàn trong phòng thực hành Vật lí" },
      { id: "10-sai-so-phep-do", title: "Sai số trong phép đo các đại lượng vật lí" },
    ],
  },
  {
    title: "Chương 2. Động học",
    lessons: [
      { id: "10-do-dich-chuyen", title: "Độ dịch chuyển và quãng đường đi được" },
      { id: "10-toc-do-van-toc", title: "Tốc độ và vận tốc" },
      { id: "10-do-thi-dich-chuyen-thoi-gian", title: "Đồ thị độ dịch chuyển – thời gian" },
      { id: "10-gia-toc", title: "Chuyển động biến đổi. Gia tốc" },
      { id: "10-thang-bien-doi-deu", title: "Chuyển động thẳng biến đổi đều" },
      { id: "10-roi-tu-do", title: "Sự rơi tự do" },
      { id: "10-chuyen-dong-nem", title: "Chuyển động ném" },
    ],
  },
  {
    title: "Chương 3. Động lực học",
    lessons: [
      { id: "10-tong-hop-phan-tich-luc", title: "Tổng hợp và phân tích lực. Cân bằng lực" },
      { id: "10-dinh-luat-1-newton", title: "Định luật 1 Newton" },
      { id: "10-dinh-luat-2-newton", title: "Định luật 2 Newton" },
      { id: "10-dinh-luat-3-newton", title: "Định luật 3 Newton" },
      { id: "10-trong-luc-luc-cang", title: "Trọng lực và lực căng" },
      { id: "10-luc-ma-sat", title: "Lực ma sát" },
      { id: "10-luc-can-luc-nang", title: "Lực cản và lực nâng" },
      { id: "10-bai-toan-dong-luc-hoc", title: "Cách giải các bài toán động lực học" },
      { id: "10-moment-luc", title: "Moment lực. Cân bằng của vật rắn" },
      { id: "10-khoi-luong-rieng-ap-suat", title: "Khối lượng riêng. Áp suất chất lỏng" },
    ],
  },
  {
    title: "Chương 4. Công, năng lượng, công suất",
    lessons: [
      { id: "10-nang-luong-cong", title: "Năng lượng. Công cơ học" },
      { id: "10-cong-suat", title: "Công suất" },
      { id: "10-dong-nang-the-nang", title: "Động năng và thế năng" },
      { id: "10-co-nang", title: "Cơ năng và định luật bảo toàn cơ năng" },
      { id: "10-hieu-suat", title: "Hiệu suất" },
    ],
  },
  {
    title: "Chương 5. Động lượng",
    lessons: [
      { id: "10-dong-luong", title: "Động lượng" },
      { id: "10-bao-toan-dong-luong", title: "Định luật bảo toàn động lượng" },
      { id: "10-va-cham", title: "Động lượng và va chạm" },
    ],
  },
  {
    title: "Chương 6. Chuyển động tròn",
    lessons: [
      { id: "10-chuyen-dong-tron-deu", title: "Động học của chuyển động tròn đều" },
      { id: "10-luc-huong-tam", title: "Gia tốc hướng tâm và lực hướng tâm" },
    ],
  },
  {
    title: "Chương 7. Biến dạng của vật rắn",
    lessons: [
      { id: "10-bien-dang-vat-ran", title: "Biến dạng kéo và biến dạng nén. Đặc tính của lò xo" },
      { id: "10-dinh-luat-hooke", title: "Định luật Hooke" },
    ],
  },
];

const g11 = [
  {
    title: "Chương 1. Dao động",
    lessons: [
      { id: "11-dao-dong-dieu-hoa", title: "Dao động điều hoà" },
      { id: "11-mo-ta-dao-dong", title: "Mô tả dao động điều hoà: biên độ, chu kì, tần số, pha" },
      { id: "11-van-toc-gia-toc-dao-dong", title: "Vận tốc và gia tốc trong dao động điều hoà" },
      { id: "11-con-lac", title: "Con lắc lò xo và con lắc đơn" },
      { id: "11-nang-luong-dao-dong", title: "Động năng, thế năng và cơ năng trong dao động điều hoà" },
      { id: "11-tat-dan-cong-huong", title: "Dao động tắt dần, dao động cưỡng bức và hiện tượng cộng hưởng" },
    ],
  },
  {
    title: "Chương 2. Sóng",
    lessons: [
      { id: "11-mo-ta-song", title: "Mô tả sóng" },
      { id: "11-song-ngang-song-doc", title: "Sóng ngang, sóng dọc và sự truyền năng lượng của sóng" },
      { id: "11-song-dien-tu", title: "Sóng điện từ" },
      { id: "11-giao-thoa-song", title: "Giao thoa sóng" },
      { id: "11-giao-thoa-anh-sang", title: "Giao thoa ánh sáng: thí nghiệm Young" },
      { id: "11-song-dung", title: "Sóng dừng" },
      { id: "11-do-toc-do-truyen-am", title: "Thực hành: đo tốc độ truyền âm" },
    ],
  },
  {
    title: "Chương 3. Điện trường",
    lessons: [
      { id: "11-dinh-luat-coulomb", title: "Lực tương tác giữa các điện tích. Định luật Coulomb" },
      { id: "11-dien-truong", title: "Khái niệm điện trường. Cường độ điện trường" },
      { id: "11-dien-truong-deu", title: "Điện trường đều" },
      { id: "11-the-nang-dien-dien-the", title: "Thế năng điện, điện thế và hiệu điện thế" },
      { id: "11-tu-dien", title: "Tụ điện và điện dung" },
      { id: "11-nang-luong-tu-dien", title: "Ghép tụ điện. Năng lượng và ứng dụng của tụ điện" },
    ],
  },
  {
    title: "Chương 4. Dòng điện, mạch điện",
    lessons: [
      { id: "11-cuong-do-dong-dien", title: "Cường độ dòng điện" },
      { id: "11-dien-tro-dinh-luat-ohm", title: "Điện trở. Định luật Ohm" },
      { id: "11-nguon-dien", title: "Nguồn điện: suất điện động và điện trở trong" },
      { id: "11-nang-luong-cong-suat-dien", title: "Năng lượng điện và công suất điện" },
      { id: "11-do-suat-dien-dong", title: "Thực hành: đo suất điện động và điện trở trong của pin" },
    ],
  },
];

const g12 = [
  {
    title: "Chương 1. Vật lí nhiệt",
    lessons: [
      { id: "12-cau-truc-chat-chuyen-the", title: "Cấu trúc của chất. Sự chuyển thể" },
      { id: "12-noi-nang", title: "Nội năng. Định luật 1 của nhiệt động lực học" },
      { id: "12-thang-nhiet-do", title: "Nhiệt độ. Thang nhiệt độ và nhiệt kế" },
      { id: "12-nhiet-dung-rieng", title: "Nhiệt dung riêng" },
      { id: "12-nhiet-nong-chay-rieng", title: "Nhiệt nóng chảy riêng" },
      { id: "12-nhiet-hoa-hoi-rieng", title: "Nhiệt hoá hơi riêng" },
      { id: "12-bai-tap-vat-li-nhiet", title: "Bài tập tổng hợp về vật lí nhiệt: cân bằng nhiệt và đồ thị" },
    ],
  },
  {
    title: "Chương 2. Khí lí tưởng",
    lessons: [
      { id: "12-mo-hinh-dong-hoc-phan-tu", title: "Mô hình động học phân tử chất khí" },
      { id: "12-dinh-luat-boyle", title: "Định luật Boyle" },
      { id: "12-dinh-luat-charles", title: "Định luật Charles" },
      { id: "12-phuong-trinh-trang-thai", title: "Phương trình trạng thái của khí lí tưởng" },
      { id: "12-ap-suat-khi", title: "Áp suất khí theo mô hình động học phân tử" },
      { id: "12-dong-nang-phan-tu", title: "Động năng phân tử và nhiệt độ" },
    ],
  },
  {
    title: "Chương 3. Từ trường",
    lessons: [
      { id: "12-tu-truong", title: "Từ trường. Đường sức từ" },
      { id: "12-luc-tu-cam-ung-tu", title: "Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ" },
      { id: "12-tu-thong", title: "Từ thông. Hiện tượng cảm ứng điện từ" },
      { id: "12-dinh-luat-faraday", title: "Suất điện động cảm ứng: định luật Faraday và định luật Lenz" },
      { id: "12-dong-dien-xoay-chieu", title: "Đại cương về dòng điện xoay chiều" },
      { id: "12-may-phat-dien-may-bien-ap", title: "Máy phát điện xoay chiều. Máy biến áp" },
      { id: "12-dien-tu-truong", title: "Điện từ trường. Mô hình sóng điện từ" },
    ],
  },
  {
    title: "Chương 4. Vật lí hạt nhân",
    lessons: [
      { id: "12-cau-truc-hat-nhan", title: "Cấu trúc hạt nhân" },
      { id: "12-nang-luong-lien-ket", title: "Độ hụt khối và năng lượng liên kết hạt nhân" },
      { id: "12-phan-ung-hat-nhan", title: "Phản ứng hạt nhân. Phân hạch và nhiệt hạch" },
      { id: "12-phong-xa", title: "Hiện tượng phóng xạ. Các tia phóng xạ" },
      { id: "12-dinh-luat-phong-xa", title: "Định luật phóng xạ. Chu kì bán rã và độ phóng xạ" },
      { id: "12-ung-dung-an-toan-phong-xa", title: "Ứng dụng của vật lí hạt nhân và an toàn phóng xạ" },
    ],
  },
];

const pick = (chapters, ...ids) => chapters.flatMap((c) => c.lessons).filter((l) => ids.includes(l.id));

export default {
  grades: { 10: g10, 11: g11, 12: g12 },
  examPrep: {
    intro:
      "Đề thi tốt nghiệp môn Vật lí làm trong 50 phút, gồm 18 câu chọn một đáp án, 4 câu đúng/sai (mỗi câu 4 ý) và 6 câu trả lời ngắn. Hầu hết câu hỏi nằm ở lớp 12: vật lí nhiệt, khí lí tưởng, từ trường, vật lí hạt nhân. Đi lần lượt qua các chặng dưới đây, xong mỗi chặng thì làm một đề luyện để biết mình còn hổng ở đâu.",
    stages: [
      {
        title: "Ôn lại công cụ từ lớp 10 và lớp 11",
        text: "Đề thi ít hỏi thẳng lớp 10, 11 nhưng dùng lại rất nhiều: công, công suất, hiệu suất, áp suất, lực hướng tâm, điện trường đều, mạch điện, sóng điện từ. Ôn nhanh các bài này trước, và tập đọc sai số trong các câu hỏi thí nghiệm.",
        lessons: [
          ...pick(g10, "10-sai-so-phep-do", "10-cong-suat", "10-co-nang", "10-hieu-suat", "10-khoi-luong-rieng-ap-suat", "10-luc-huong-tam"),
          ...pick(g11, "11-song-dien-tu", "11-dien-truong-deu", "11-dien-tro-dinh-luat-ohm", "11-nang-luong-cong-suat-dien"),
        ],
      },
      {
        title: "Vật lí nhiệt",
        text: "Nắm chắc ba công thức nhiệt lượng Q = mcΔT, Q = λm, Q = Lm, định luật 1 nhiệt động lực học ΔU = A + Q cùng quy ước dấu, và cách đổi giữa thang Celsius và Kelvin. Tập đọc đồ thị nhiệt độ theo thời gian.",
        lessons: g12[0].lessons,
      },
      {
        title: "Khí lí tưởng",
        text: "Ba đẳng quá trình, phương trình pV = nRT, áp suất và động năng phân tử. Lỗi hay gặp nhất là quên đổi nhiệt độ sang kelvin và quên đổi đơn vị thể tích, áp suất.",
        lessons: g12[1].lessons,
      },
      {
        title: "Từ trường",
        text: "Lực từ F = BIL sin α, từ thông, định luật Faraday và Lenz, dòng điện xoay chiều, sóng điện từ. Phần này hay ra câu đúng/sai gắn với một thí nghiệm, nên cần hiểu bản chất chứ không chỉ thuộc công thức.",
        lessons: g12[2].lessons,
      },
      {
        title: "Vật lí hạt nhân",
        text: "Cấu tạo hạt nhân, năng lượng liên kết, phản ứng hạt nhân, định luật phóng xạ. Luyện kĩ các phép tính với chu kì bán rã, độ phóng xạ và đổi đơn vị MeV, amu, mol.",
        lessons: g12[3].lessons,
      },
      {
        title: "Luyện đề không tính giờ",
        text: "Làm ba đề luyện ở dưới, từ dễ đến sát đề thi. Câu nào sai thì xem lời giải từng bước rồi quay lại bài học tương ứng. Với câu đúng/sai, hãy tự giải thích được cả bốn ý trước khi xem đáp án.",
      },
      {
        title: "Thi thử như thật",
        text: "Hai tháng cuối, mỗi tuần làm một đề thi thử trong đúng 50 phút. Gợi ý chia giờ: khoảng 15 phút cho 18 câu phần I, 15 phút cho phần II, 20 phút cho phần III. Phần III không trừ điểm khi sai, nên đừng bỏ trống câu nào.",
      },
    ],
  },
};
