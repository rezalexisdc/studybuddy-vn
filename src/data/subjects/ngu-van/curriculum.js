// Lộ trình môn Ngữ văn (Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT).
// Chương trình không quy định bài học theo từng tác phẩm mà theo thể loại và kĩ năng (đọc, viết, nói và nghe,
// tiếng Việt); mỗi bộ sách chọn văn bản khác nhau. Vì vậy các bài ở đây dạy cách đọc một thể loại, cách viết một
// kiểu bài, dùng được với mọi bộ sách. Sáu tác phẩm bắt buộc của chương trình có bài riêng ở lớp học tương ứng.
// Bài kĩ năng làm bài thi có id bắt đầu bằng "on-". Cách viết: src/data/README.md.
export default {
  grades: {
    10: [
      {
        title: "Chương 1. Thần thoại và sử thi",
        lessons: [
          { id: "10-than-thoai", title: "Đọc thần thoại: không gian, thời gian, nhân vật" },
          { id: "10-su-thi", title: "Đọc sử thi: người anh hùng và lời kể" },
        ],
      },
      {
        title: "Chương 2. Truyện",
        lessons: [
          { id: "10-truyen-ke", title: "Cốt truyện, người kể chuyện và điểm nhìn" },
          { id: "10-nhan-vat-truyen", title: "Phân tích nhân vật trong truyện" },
        ],
      },
      {
        title: "Chương 3. Thơ",
        lessons: [
          { id: "10-tho-tru-tinh", title: "Đọc thơ trữ tình: chủ thể trữ tình, hình ảnh, vần, nhịp" },
          { id: "10-tho-duong-luat", title: "Thơ Đường luật và thơ Nôm Đường luật" },
          { id: "10-tho-tu-do", title: "Thơ tự do và các thể thơ dân tộc" },
        ],
      },
      {
        title: "Chương 4. Sân khấu dân gian",
        lessons: [{ id: "10-cheo-tuong", title: "Đọc kịch bản chèo và tuồng" }],
      },
      {
        title: "Chương 5. Nguyễn Trãi",
        lessons: [
          { id: "10-nguyen-trai", title: "Tác gia Nguyễn Trãi" },
          { id: "10-binh-ngo-dai-cao", title: "Bình Ngô đại cáo" },
        ],
      },
      {
        title: "Chương 6. Văn bản nghị luận và văn bản thông tin",
        lessons: [
          { id: "10-van-ban-nghi-luan", title: "Văn bản nghị luận: luận đề, luận điểm, lí lẽ, bằng chứng" },
          { id: "10-van-ban-thong-tin", title: "Văn bản thông tin và phương tiện phi ngôn ngữ" },
        ],
      },
      {
        title: "Chương 7. Tiếng Việt",
        lessons: [
          { id: "10-bien-phap-tu-tu", title: "Ôn các biện pháp tu từ thường gặp" },
          { id: "10-chem-xen-liet-ke", title: "Biện pháp chêm xen và liệt kê" },
          { id: "10-loi-dung-tu", title: "Lỗi dùng từ và cách sửa" },
          { id: "10-loi-trat-tu-tu", title: "Lỗi về trật tự từ và cách sửa" },
          { id: "10-lien-ket-mach-lac", title: "Lỗi liên kết, mạch lạc trong đoạn văn và văn bản" },
          { id: "10-trich-dan-chu-thich", title: "Trích dẫn, chú thích và đánh dấu phần bị tỉnh lược" },
        ],
      },
      {
        title: "Chương 8. Viết",
        lessons: [
          { id: "10-viet-phan-tich-tac-pham", title: "Viết bài phân tích, đánh giá một tác phẩm văn học" },
          { id: "10-viet-nghi-luan-xa-hoi", title: "Viết bài nghị luận về một vấn đề xã hội" },
          { id: "10-viet-thuyet-phuc", title: "Viết bài luận thuyết phục người khác từ bỏ một thói quen hay quan niệm" },
          { id: "10-viet-bai-luan-ban-than", title: "Viết bài luận về bản thân" },
          { id: "10-viet-bao-cao-nghien-cuu", title: "Viết báo cáo kết quả nghiên cứu về một vấn đề" },
        ],
      },
      {
        title: "Chương 9. Nói và nghe",
        lessons: [{ id: "10-noi-nghe", title: "Trình bày, thảo luận về một vấn đề và nghe có phản hồi" }],
      },
    ],
    11: [
      {
        title: "Chương 1. Truyện thơ và Nguyễn Du",
        lessons: [
          { id: "11-truyen-tho", title: "Truyện thơ dân gian và truyện thơ Nôm" },
          { id: "11-nguyen-du", title: "Tác gia Nguyễn Du" },
          { id: "11-truyen-kieu", title: "Truyện Kiều: nội dung và nghệ thuật" },
        ],
      },
      {
        title: "Chương 2. Truyện ngắn và tiểu thuyết hiện đại",
        lessons: [
          { id: "11-truyen-ngan-hien-dai", title: "Câu chuyện và truyện kể, điểm nhìn và sự thay đổi điểm nhìn" },
          { id: "11-loi-nguoi-ke-loi-nhan-vat", title: "Lời người kể chuyện, lời nhân vật và lời nửa trực tiếp" },
        ],
      },
      {
        title: "Chương 3. Thơ",
        lessons: [
          { id: "11-tho-cau-tu-hinh-anh", title: "Cấu tứ và hình ảnh trong thơ trữ tình" },
          { id: "11-tho-tuong-trung", title: "Yếu tố tượng trưng trong thơ" },
        ],
      },
      {
        title: "Chương 4. Bi kịch",
        lessons: [{ id: "11-bi-kich", title: "Đọc bi kịch: xung đột, hành động, nhân vật" }],
      },
      {
        title: "Chương 5. Kí",
        lessons: [{ id: "11-tuy-but-tan-van", title: "Tuỳ bút, tản văn và truyện kí" }],
      },
      {
        title: "Chương 6. Nguyễn Đình Chiểu",
        lessons: [{ id: "11-van-te-nghia-si-can-giuoc", title: "Văn tế nghĩa sĩ Cần Giuộc" }],
      },
      {
        title: "Chương 7. Văn bản nghị luận và văn bản thông tin",
        lessons: [
          { id: "11-van-ban-nghi-luan", title: "Văn bản nghị luận: cấu trúc lập luận và các yếu tố bổ trợ" },
          { id: "11-van-ban-thong-tin", title: "Văn bản thông tin: bố cục, cách trình bày và thái độ người viết" },
        ],
      },
      {
        title: "Chương 8. Tiếng Việt",
        lessons: [
          { id: "11-giai-thich-nghia-tu", title: "Các cách giải thích nghĩa của từ" },
          { id: "11-loi-thanh-phan-cau", title: "Lỗi về thành phần câu và cách sửa" },
          { id: "11-lap-cau-truc-doi", title: "Biện pháp lặp cấu trúc và đối" },
          { id: "11-pha-vo-quy-tac-ngon-ngu", title: "Hiện tượng phá vỡ quy tắc ngôn ngữ thông thường" },
          { id: "11-ngon-ngu-noi-viet", title: "Ngôn ngữ nói và ngôn ngữ viết" },
        ],
      },
      {
        title: "Chương 9. Viết",
        lessons: [
          { id: "11-viet-nghi-luan-xa-hoi", title: "Viết bài nghị luận về một vấn đề xã hội" },
          { id: "11-viet-nghi-luan-tac-pham", title: "Viết bài nghị luận về một tác phẩm văn học hoặc nghệ thuật" },
          { id: "11-viet-thuyet-minh", title: "Viết bài thuyết minh có lồng ghép các yếu tố khác" },
          { id: "11-viet-bao-cao-nghien-cuu", title: "Viết báo cáo nghiên cứu về một vấn đề tự nhiên, xã hội" },
        ],
      },
      {
        title: "Chương 10. Nói và nghe",
        lessons: [{ id: "11-noi-nghe", title: "Giới thiệu tác phẩm, tranh luận và nghe để đánh giá" }],
      },
    ],
    12: [
      {
        title: "Chương 1. Truyện truyền kì",
        lessons: [{ id: "12-truyen-truyen-ki", title: "Đọc truyện truyền kì: yếu tố kì ảo và hiện thực" }],
      },
      {
        title: "Chương 2. Truyện ngắn và tiểu thuyết hiện đại",
        lessons: [
          { id: "12-truyen-tieu-thuyet-hien-dai", title: "Truyện ngắn và tiểu thuyết hiện đại: ngôn ngữ, diễn biến tâm lí, hành động nhân vật" },
          { id: "12-phong-cach-van-hoc", title: "Phong cách cổ điển, lãng mạn và hiện thực" },
        ],
      },
      {
        title: "Chương 3. Thơ trữ tình hiện đại",
        lessons: [
          { id: "12-tho-tru-tinh-hien-dai", title: "Đọc thơ trữ tình hiện đại: ngôn từ, hình tượng, cảm xúc" },
          { id: "12-tho-tuong-trung-sieu-thuc", title: "Yếu tố tượng trưng và siêu thực trong thơ" },
        ],
      },
      {
        title: "Chương 4. Hài kịch",
        lessons: [{ id: "12-hai-kich", title: "Đọc hài kịch: tiếng cười, tình huống, thủ pháp trào phúng" }],
      },
      {
        title: "Chương 5. Kí",
        lessons: [{ id: "12-phong-su-nhat-ki-hoi-ki", title: "Phóng sự, nhật kí và hồi kí: tính phi hư cấu" }],
      },
      {
        title: "Chương 6. Hồ Chí Minh",
        lessons: [
          { id: "12-ho-chi-minh", title: "Tác gia Hồ Chí Minh" },
          { id: "12-tuyen-ngon-doc-lap", title: "Tuyên ngôn Độc lập" },
        ],
      },
      {
        title: "Chương 7. Văn bản nghị luận và văn bản thông tin",
        lessons: [
          { id: "12-van-ban-nghi-luan", title: "Văn bản nghị luận: đánh giá lập luận, bác bỏ, ngôn ngữ biểu cảm" },
          { id: "12-van-ban-thong-tin", title: "Văn bản thông tin: dữ liệu, độ tin cậy và cách trình bày" },
        ],
      },
      {
        title: "Chương 8. Tiếng Việt",
        lessons: [
          { id: "12-loi-logic-cau-mo-ho", title: "Lỗi logic, lỗi câu mơ hồ và cách sửa" },
          { id: "12-noi-mia-nghich-ngu", title: "Biện pháp nói mỉa và nghịch ngữ" },
          { id: "12-ngon-ngu-trang-trong-than-mat", title: "Ngôn ngữ trang trọng và ngôn ngữ thân mật" },
          { id: "12-giu-gin-phat-trien-tieng-viet", title: "Giữ gìn và phát triển tiếng Việt" },
          { id: "12-so-huu-tri-tue", title: "Tôn trọng quyền sở hữu trí tuệ và tránh đạo văn" },
        ],
      },
      {
        title: "Chương 9. Viết",
        lessons: [
          { id: "12-viet-nghi-luan-tuoi-tre", title: "Viết bài nghị luận về một vấn đề liên quan đến tuổi trẻ" },
          { id: "12-viet-so-sanh-hai-tac-pham", title: "Viết bài nghị luận so sánh, đánh giá hai tác phẩm văn học" },
          { id: "12-viet-bai-phat-bieu", title: "Viết bài phát biểu trong lễ phát động một phong trào" },
          { id: "12-viet-thu-trao-doi", title: "Viết thư trao đổi công việc hoặc một vấn đề đáng quan tâm" },
          { id: "12-viet-bao-cao-nghien-cuu", title: "Viết báo cáo kết quả của bài tập dự án" },
        ],
      },
      {
        title: "Chương 10. Tổng kết",
        lessons: [
          { id: "12-lich-su-van-hoc", title: "Lược sử văn học Việt Nam: các thời kì và thành tựu chính" },
          { id: "12-noi-nghe", title: "Thuyết trình, tranh luận có dùng phương tiện phi ngôn ngữ" },
        ],
      },
    ],
  },
  examPrep: {
    intro:
      "Đề thi tốt nghiệp môn Ngữ văn từ năm 2025 không hỏi lại bài trong sách giáo khoa: văn bản trong đề là văn bản bạn chưa học. Vì vậy ôn thi là luyện kĩ năng đọc và viết chứ không phải học thuộc văn mẫu. Đi lần lượt qua các chặng dưới đây.",
    stages: [
      {
        title: "Hiểu đề thi và cách chấm",
        text: "Đề làm trong 120 phút, gồm Đọc hiểu (4 điểm, 5 câu hỏi) và Viết (6 điểm: một đoạn văn khoảng 200 chữ, một bài văn khoảng 600 chữ). Biết giám khảo cho điểm ở đâu thì mới biết viết gì.",
        lessons: [
          { id: "on-cau-truc-de-thi", title: "Cấu trúc đề thi và cách chấm điểm" },
          { id: "on-phan-bo-thoi-gian", title: "Chia 120 phút làm bài thế nào" },
        ],
      },
      {
        title: "Đọc hiểu theo từng loại văn bản",
        text: "Năm câu hỏi đi từ nhận biết, thông hiểu đến vận dụng. Mỗi loại văn bản (thơ, truyện, kí, nghị luận, thông tin) có những thứ cần nhìn ra riêng.",
        lessons: [
          { id: "on-doc-hieu-cach-lam", title: "Năm câu đọc hiểu: hỏi gì, trả lời thế nào" },
          { id: "on-doc-hieu-tho", title: "Đọc hiểu văn bản thơ" },
          { id: "on-doc-hieu-truyen", title: "Đọc hiểu văn bản truyện" },
          { id: "on-doc-hieu-ki", title: "Đọc hiểu văn bản kí" },
          { id: "on-doc-hieu-nghi-luan", title: "Đọc hiểu văn bản nghị luận" },
          { id: "on-doc-hieu-thong-tin", title: "Đọc hiểu văn bản thông tin" },
          { id: "on-tac-dung-bien-phap-tu-tu", title: "Câu hỏi về biện pháp tu từ: gọi tên và nêu tác dụng" },
        ],
      },
      {
        title: "Viết đoạn văn nghị luận khoảng 200 chữ",
        text: "Câu 2 điểm. Văn bản đọc hiểu là văn bản văn học thì đoạn văn thường là nghị luận văn học; là văn bản nghị luận hay thông tin thì đoạn văn thường là nghị luận xã hội.",
        lessons: [
          { id: "on-viet-doan-nghi-luan-xa-hoi", title: "Viết đoạn nghị luận xã hội" },
          { id: "on-viet-doan-nghi-luan-van-hoc", title: "Viết đoạn nghị luận văn học" },
        ],
      },
      {
        title: "Viết bài văn nghị luận khoảng 600 chữ",
        text: "Câu 4 điểm, chiếm nhiều thời gian nhất. Tập lập dàn ý trong 5 phút trước khi viết, và tập cả hai kiểu bài vì đề có thể ra kiểu nào cũng được.",
        lessons: [
          { id: "on-viet-bai-nghi-luan-xa-hoi", title: "Viết bài nghị luận xã hội" },
          { id: "on-viet-bai-nghi-luan-van-hoc", title: "Viết bài nghị luận văn học về một văn bản chưa học" },
          { id: "on-viet-bai-so-sanh", title: "Viết bài so sánh hai đoạn trích, hai tác phẩm" },
          { id: "on-mo-bai-ket-bai", title: "Mở bài, kết bài và chuyển ý" },
          { id: "on-dan-chung-dien-dat", title: "Dẫn chứng, diễn đạt và những lỗi làm mất điểm" },
        ],
      },
      {
        title: "Ôn kiến thức nền của ba lớp",
        text: "Câu hỏi đọc hiểu dùng kiến thức thể loại và tiếng Việt của cả lớp 10, 11 và 12. Bài nào thấy còn mơ hồ thì mở lại ở các tab lớp học.",
        lessons: [
          { id: "10-bien-phap-tu-tu", title: "Ôn các biện pháp tu từ thường gặp" },
          { id: "10-truyen-ke", title: "Cốt truyện, người kể chuyện và điểm nhìn" },
          { id: "11-tho-cau-tu-hinh-anh", title: "Cấu tứ và hình ảnh trong thơ trữ tình" },
          { id: "12-tho-tru-tinh-hien-dai", title: "Đọc thơ trữ tình hiện đại: ngôn từ, hình tượng, cảm xúc" },
          { id: "12-truyen-tieu-thuyet-hien-dai", title: "Truyện ngắn và tiểu thuyết hiện đại: ngôn ngữ, diễn biến tâm lí, hành động nhân vật" },
          { id: "12-van-ban-nghi-luan", title: "Văn bản nghị luận: đánh giá lập luận, bác bỏ, ngôn ngữ biểu cảm" },
          { id: "12-lich-su-van-hoc", title: "Lược sử văn học Việt Nam: các thời kì và thành tựu chính" },
        ],
      },
      {
        title: "Luyện đề không tính giờ",
        text: "Làm các đề luyện ở dưới. Viết xong câu nào thì mở hướng dẫn chấm, tự cho điểm từng ý, xem dàn ý từng bước rồi viết lại phần còn yếu.",
      },
      {
        title: "Thi thử như thật",
        text: "Hai tháng cuối, mỗi tuần làm một đề thi thử trong đúng 120 phút, tốt nhất là viết tay ra giấy. Nộp bài rồi tự chấm thật chặt tay theo hướng dẫn chấm.",
      },
    ],
  },
};
