// Lộ trình môn Công nghệ (Chương trình GDPT 2018). Cách viết: src/data/README.md.
// Môn này có hai định hướng, thi hai đề khác nhau:
//   - Nông nghiệp: lớp 10 Công nghệ trồng trọt, lớp 11 Công nghệ chăn nuôi, lớp 12 Lâm nghiệp - Thuỷ sản.
//   - Công nghiệp: lớp 10 Thiết kế và công nghệ, lớp 11 Công nghệ cơ khí, lớp 12 Công nghệ điện - điện tử.
// Mã bài: <lớp>-nn-... là định hướng Nông nghiệp, <lớp>-cn-... là định hướng Công nghiệp.
// Tên chương đi theo các mạch nội dung của chương trình; cách chia bài là của StudyBuddy (xem NOTES.md).
const NN = "Nông nghiệp";
const CN = "Công nghiệp";
const chapter = (track, n, name, lessons) => ({
  title: `Chương ${n}. ${name}`,
  track: track === NN ? "nn" : "cn",
  lessons: lessons.map(([id, title]) => ({ id, title })),
});
const pick = (...pairs) => pairs.map(([id, title]) => ({ id, title }));

export default {
  // The subject page shows a switch: each student sees only their own orientation's chapters, stages and tests.
  tracks: [
    { id: "nn", title: NN },
    { id: "cn", title: CN },
  ],
  grades: {
    10: [
      // Định hướng Nông nghiệp: Công nghệ trồng trọt
      chapter(NN, 1, "Giới thiệu chung về trồng trọt", [
        ["10-nn-gioi-thieu-trong-trot", "Vai trò và triển vọng của trồng trọt"],
        ["10-nn-cay-trong-yeu-to", "Cây trồng và các yếu tố chính trong trồng trọt"],
      ]),
      chapter(NN, 2, "Đất trồng", [
        ["10-nn-dat-trong", "Thành phần và tính chất của đất trồng"],
        ["10-nn-cai-tao-dat", "Sử dụng, cải tạo và bảo vệ đất trồng"],
        ["10-nn-gia-the", "Giá thể trồng cây"],
      ]),
      chapter(NN, 3, "Phân bón", [
        ["10-nn-phan-bon", "Các loại phân bón và đặc điểm"],
        ["10-nn-su-dung-phan-bon", "Sử dụng và bảo quản phân bón"],
        ["10-nn-phan-vi-sinh", "Công nghệ vi sinh trong sản xuất phân bón"],
      ]),
      chapter(NN, 4, "Công nghệ giống cây trồng", [
        ["10-nn-giong-cay-trong", "Khái niệm và vai trò của giống cây trồng"],
        ["10-nn-chon-tao-giong", "Các phương pháp chọn, tạo giống cây trồng"],
        ["10-nn-nhan-giong", "Nhân giống cây trồng"],
      ]),
      chapter(NN, 5, "Phòng trừ sâu, bệnh hại cây trồng", [
        ["10-nn-sau-benh-hai", "Tác hại của sâu, bệnh và các biện pháp phòng trừ"],
        ["10-nn-sau-hai-thuong-gap", "Một số sâu hại cây trồng thường gặp"],
        ["10-nn-benh-hai-thuong-gap", "Một số bệnh hại cây trồng thường gặp"],
        ["10-nn-che-pham-vi-sinh", "Công nghệ vi sinh trong phòng trừ sâu, bệnh"],
      ]),
      chapter(NN, 6, "Kĩ thuật trồng trọt", [
        ["10-nn-quy-trinh-trong-trot", "Quy trình trồng trọt"],
        ["10-nn-co-gioi-hoa", "Cơ giới hoá trong trồng trọt"],
        ["10-nn-thu-hoach-bao-quan", "Thu hoạch, bảo quản và chế biến sản phẩm trồng trọt"],
      ]),
      chapter(NN, 7, "Trồng trọt công nghệ cao", [
        ["10-nn-trong-trot-cong-nghe-cao", "Giới thiệu về trồng trọt công nghệ cao"],
        ["10-nn-khong-dung-dat", "Trồng cây không dùng đất: thuỷ canh và khí canh"],
      ]),
      chapter(NN, 8, "Bảo vệ môi trường trong trồng trọt", [
        ["10-nn-bao-ve-moi-truong-trong-trot", "Bảo vệ môi trường và xử lí chất thải trồng trọt"],
      ]),

      // Định hướng Công nghiệp: Thiết kế và công nghệ
      chapter(CN, 1, "Khái quát về công nghệ", [
        ["10-cn-cong-nghe-doi-song", "Khoa học, kĩ thuật, công nghệ và đời sống"],
        ["10-cn-he-thong-ki-thuat", "Hệ thống kĩ thuật"],
        ["10-cn-cong-nghe-pho-bien", "Một số công nghệ phổ biến"],
        ["10-cn-cong-nghe-moi", "Một số công nghệ mới"],
        ["10-cn-danh-gia-cong-nghe", "Đánh giá công nghệ"],
        ["10-cn-cach-mang-cong-nghiep", "Các cuộc cách mạng công nghiệp"],
        ["10-cn-nghe-ki-thuat", "Ngành nghề kĩ thuật, công nghệ"],
      ]),
      chapter(CN, 2, "Vẽ kĩ thuật", [
        ["10-cn-ban-ve-ki-thuat", "Bản vẽ kĩ thuật và tiêu chuẩn trình bày"],
        ["10-cn-hinh-chieu-vuong-goc", "Hình chiếu vuông góc"],
        ["10-cn-hinh-cat-mat-cat", "Hình cắt và mặt cắt"],
        ["10-cn-hinh-chieu-truc-do", "Hình chiếu trục đo"],
        ["10-cn-hinh-chieu-phoi-canh", "Hình chiếu phối cảnh"],
        ["10-cn-bieu-dien-ren", "Biểu diễn ren"],
        ["10-cn-ban-ve-co-khi", "Bản vẽ cơ khí: bản vẽ chi tiết và bản vẽ lắp"],
        ["10-cn-ban-ve-xay-dung", "Bản vẽ xây dựng"],
        ["10-cn-ve-voi-may-tinh", "Vẽ kĩ thuật với sự hỗ trợ của máy tính"],
      ]),
      chapter(CN, 3, "Thiết kế kĩ thuật", [
        ["10-cn-thiet-ke-ki-thuat", "Khái quát về thiết kế kĩ thuật"],
        ["10-cn-quy-trinh-thiet-ke", "Quy trình thiết kế kĩ thuật"],
        ["10-cn-yeu-to-thiet-ke", "Những yếu tố ảnh hưởng đến thiết kế kĩ thuật"],
        ["10-cn-nguyen-tac-thiet-ke", "Nguyên tắc thiết kế kĩ thuật"],
        ["10-cn-phuong-phap-thiet-ke", "Phương pháp và phương tiện hỗ trợ thiết kế"],
      ]),
    ],

    11: [
      // Định hướng Nông nghiệp: Công nghệ chăn nuôi
      chapter(NN, 1, "Giới thiệu chung về chăn nuôi", [
        ["11-nn-vai-tro-chan-nuoi", "Vai trò và triển vọng của chăn nuôi"],
        ["11-nn-vat-nuoi-phuong-thuc", "Phân loại vật nuôi và phương thức chăn nuôi"],
      ]),
      chapter(NN, 2, "Công nghệ giống vật nuôi", [
        ["11-nn-giong-vat-nuoi", "Khái niệm và vai trò của giống vật nuôi"],
        ["11-nn-chon-giong-vat-nuoi", "Chọn giống vật nuôi"],
        ["11-nn-nhan-giong-vat-nuoi", "Nhân giống vật nuôi"],
        ["11-nn-cnsh-giong-vat-nuoi", "Công nghệ sinh học trong chọn và nhân giống vật nuôi"],
      ]),
      chapter(NN, 3, "Công nghệ thức ăn chăn nuôi", [
        ["11-nn-nhu-cau-dinh-duong", "Nhu cầu dinh dưỡng, tiêu chuẩn ăn và khẩu phần ăn"],
        ["11-nn-thuc-an-chan-nuoi", "Các nhóm thức ăn chăn nuôi"],
        ["11-nn-san-xuat-thuc-an", "Sản xuất và chế biến thức ăn chăn nuôi"],
        ["11-nn-bao-quan-thuc-an", "Bảo quản thức ăn chăn nuôi"],
      ]),
      chapter(NN, 4, "Phòng, trị bệnh cho vật nuôi", [
        ["11-nn-phong-tri-benh-vat-nuoi", "Vai trò của phòng, trị bệnh trong chăn nuôi"],
        ["11-nn-benh-o-lon", "Một số bệnh phổ biến ở lợn"],
        ["11-nn-benh-o-gia-cam", "Một số bệnh phổ biến ở gia cầm"],
        ["11-nn-benh-o-trau-bo", "Một số bệnh phổ biến ở trâu, bò"],
        ["11-nn-cnsh-phong-tri-benh", "Công nghệ sinh học trong phòng, trị bệnh vật nuôi"],
      ]),
      chapter(NN, 5, "Công nghệ chăn nuôi", [
        ["11-nn-chuong-nuoi", "Chuồng nuôi và vệ sinh trong chăn nuôi"],
        ["11-nn-nuoi-duong-cham-soc", "Nuôi dưỡng và chăm sóc vật nuôi"],
        ["11-nn-vietgap-chan-nuoi", "Chăn nuôi theo tiêu chuẩn VietGAP"],
        ["11-nn-chan-nuoi-cong-nghe-cao", "Chăn nuôi công nghệ cao"],
        ["11-nn-bao-quan-che-bien-san-pham", "Bảo quản và chế biến sản phẩm chăn nuôi"],
      ]),
      chapter(NN, 6, "Bảo vệ môi trường trong chăn nuôi", [
        ["11-nn-bao-ve-moi-truong-chan-nuoi", "Sự cần thiết phải bảo vệ môi trường trong chăn nuôi"],
        ["11-nn-xu-li-chat-thai", "Xử lí chất thải chăn nuôi"],
      ]),

      // Định hướng Công nghiệp: Công nghệ cơ khí
      chapter(CN, 1, "Giới thiệu chung về cơ khí chế tạo", [
        ["11-cn-co-khi-che-tao", "Khái quát về cơ khí chế tạo"],
        ["11-cn-nghe-co-khi-che-tao", "Ngành nghề trong lĩnh vực cơ khí chế tạo"],
      ]),
      chapter(CN, 2, "Vật liệu cơ khí", [
        ["11-cn-vat-lieu-co-khi", "Tổng quan về vật liệu cơ khí"],
        ["11-cn-kim-loai-hop-kim", "Vật liệu kim loại và hợp kim"],
        ["11-cn-vat-lieu-phi-kim", "Vật liệu phi kim loại và vật liệu mới"],
      ]),
      chapter(CN, 3, "Các phương pháp gia công cơ khí", [
        ["11-cn-phuong-phap-gia-cong", "Khái quát về gia công cơ khí"],
        ["11-cn-duc-ren-han", "Đúc, gia công áp lực và hàn"],
        ["11-cn-cat-got", "Gia công cắt gọt: tiện, phay, khoan"],
        ["11-cn-quy-trinh-gia-cong", "Quy trình công nghệ gia công chi tiết"],
      ]),
      chapter(CN, 4, "Sản xuất cơ khí", [
        ["11-cn-qua-trinh-san-xuat", "Quá trình sản xuất cơ khí"],
        ["11-cn-tu-dong-hoa", "Tự động hoá sản xuất: dây chuyền, robot và cách mạng công nghiệp 4.0"],
        ["11-cn-an-toan-lao-dong", "An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí"],
      ]),
      chapter(CN, 5, "Giới thiệu chung về cơ khí động lực", [
        ["11-cn-co-khi-dong-luc", "Khái quát về cơ khí động lực"],
        ["11-cn-nghe-co-khi-dong-luc", "Ngành nghề trong lĩnh vực cơ khí động lực"],
      ]),
      chapter(CN, 6, "Động cơ đốt trong", [
        ["11-cn-dong-co-dot-trong", "Khái quát về động cơ đốt trong"],
        ["11-cn-nguyen-li-dong-co", "Nguyên lí làm việc của động cơ 4 kì và 2 kì"],
        ["11-cn-thong-so-dong-co", "Thể tích công tác, tỉ số nén và các thông số của động cơ"],
        ["11-cn-than-may-co-cau", "Thân máy và các cơ cấu của động cơ"],
        ["11-cn-boi-tron-lam-mat", "Hệ thống bôi trơn và hệ thống làm mát"],
        ["11-cn-nhien-lieu-danh-lua", "Hệ thống nhiên liệu, đánh lửa và khởi động"],
      ]),
      chapter(CN, 7, "Ô tô", [
        ["11-cn-o-to", "Khái quát về ô tô"],
        ["11-cn-truyen-luc", "Hệ thống truyền lực"],
        ["11-cn-banh-xe-treo-lai", "Bánh xe, hệ thống treo và hệ thống lái"],
        ["11-cn-phanh-dien-o-to", "Hệ thống phanh và trang bị điện của ô tô"],
        ["11-cn-su-dung-o-to", "Sử dụng, bảo dưỡng ô tô và an toàn giao thông"],
      ]),
    ],

    12: [
      // Định hướng Nông nghiệp: Lâm nghiệp - Thuỷ sản
      chapter(NN, 1, "Giới thiệu chung về lâm nghiệp", [
        ["12-nn-vai-tro-lam-nghiep", "Vai trò và triển vọng của lâm nghiệp"],
        ["12-nn-hoat-dong-lam-nghiep", "Các hoạt động lâm nghiệp cơ bản"],
        ["12-nn-suy-thoai-rung", "Nguyên nhân làm suy thoái tài nguyên rừng và cách khắc phục"],
      ]),
      chapter(NN, 2, "Trồng và chăm sóc rừng", [
        ["12-nn-vai-tro-trong-rung", "Vai trò, nhiệm vụ của trồng và chăm sóc rừng"],
        ["12-nn-sinh-truong-cay-rung", "Quy luật sinh trưởng, phát triển của cây rừng"],
        ["12-nn-ki-thuat-trong-rung", "Kĩ thuật trồng rừng"],
        ["12-nn-cham-soc-rung", "Kĩ thuật chăm sóc rừng"],
      ]),
      chapter(NN, 3, "Bảo vệ và khai thác tài nguyên rừng bền vững", [
        ["12-nn-bao-ve-rung", "Ý nghĩa, nhiệm vụ và biện pháp bảo vệ tài nguyên rừng"],
        ["12-nn-thuc-trang-rung", "Thực trạng trồng, chăm sóc, bảo vệ và khai thác rừng"],
        ["12-nn-khai-thac-rung", "Khai thác tài nguyên rừng bền vững"],
      ]),
      chapter(NN, 4, "Giới thiệu chung về thuỷ sản", [
        ["12-nn-vai-tro-thuy-san", "Vai trò và triển vọng của thuỷ sản"],
        ["12-nn-nhom-thuy-san", "Các nhóm thuỷ sản"],
        ["12-nn-phuong-thuc-nuoi", "Các phương thức nuôi thuỷ sản"],
      ]),
      chapter(NN, 5, "Môi trường nuôi thuỷ sản", [
        ["12-nn-yeu-cau-moi-truong-nuoi", "Yêu cầu chính của môi trường nuôi thuỷ sản"],
        ["12-nn-quan-li-moi-truong-nuoi", "Quản lí môi trường nuôi thuỷ sản"],
        ["12-nn-xu-li-moi-truong-nuoi", "Xử lí môi trường nuôi thuỷ sản"],
      ]),
      chapter(NN, 6, "Công nghệ giống thuỷ sản", [
        ["12-nn-vai-tro-giong-thuy-san", "Vai trò của giống trong nuôi thuỷ sản"],
        ["12-nn-sinh-san-ca-tom", "Đặc điểm sinh sản của cá và tôm"],
        ["12-nn-uong-nuoi-giong", "Kĩ thuật ương nuôi cá, tôm giống"],
        ["12-nn-cnsh-giong-thuy-san", "Công nghệ sinh học trong chọn và nhân giống thuỷ sản"],
      ]),
      chapter(NN, 7, "Công nghệ thức ăn thuỷ sản", [
        ["12-nn-thuc-an-thuy-san", "Thành phần dinh dưỡng và các nhóm thức ăn thuỷ sản"],
        ["12-nn-che-bien-thuc-an-thuy-san", "Chế biến và bảo quản thức ăn thuỷ sản"],
        ["12-nn-cnsh-thuc-an-thuy-san", "Công nghệ sinh học trong chế biến, bảo quản thức ăn thuỷ sản"],
      ]),
      chapter(NN, 8, "Công nghệ nuôi thuỷ sản", [
        ["12-nn-nuoi-ca", "Kĩ thuật nuôi cá thương phẩm"],
        ["12-nn-nuoi-tom", "Kĩ thuật nuôi tôm thương phẩm"],
        ["12-nn-tinh-toan-nuoi-thuy-san", "Tính toán trong nuôi thuỷ sản: mật độ, tỉ lệ sống, hệ số thức ăn, lợi nhuận"],
        ["12-nn-vietgap-thuy-san", "Nuôi thuỷ sản theo tiêu chuẩn VietGAP"],
        ["12-nn-nuoi-cong-nghe-cao", "Công nghệ cao trong nuôi thuỷ sản"],
        ["12-nn-bao-quan-che-bien-thuy-san", "Bảo quản và chế biến sản phẩm thuỷ sản"],
      ]),
      chapter(NN, 9, "Phòng, trị bệnh thuỷ sản", [
        ["12-nn-phong-benh-thuy-san", "Vai trò và biện pháp phòng, trị bệnh thuỷ sản"],
        ["12-nn-benh-thuy-san-pho-bien", "Một số bệnh thuỷ sản phổ biến"],
        ["12-nn-cnsh-benh-thuy-san", "Công nghệ sinh học trong phòng, trị bệnh thuỷ sản"],
      ]),
      chapter(NN, 10, "Bảo vệ và khai thác nguồn lợi thuỷ sản", [
        ["12-nn-bao-ve-nguon-loi", "Bảo vệ nguồn lợi thuỷ sản"],
        ["12-nn-khai-thac-nguon-loi", "Khai thác nguồn lợi thuỷ sản"],
      ]),

      // Định hướng Công nghiệp: Công nghệ điện - điện tử
      chapter(CN, 1, "Giới thiệu chung về kĩ thuật điện", [
        ["12-cn-ki-thuat-dien", "Khái quát về kĩ thuật điện"],
        ["12-cn-nghe-dien", "Ngành nghề trong lĩnh vực kĩ thuật điện"],
      ]),
      chapter(CN, 2, "Hệ thống điện quốc gia", [
        ["12-cn-he-thong-dien-quoc-gia", "Cấu trúc của hệ thống điện quốc gia"],
        ["12-cn-ba-pha", "Mạch điện xoay chiều ba pha"],
        ["12-cn-san-xuat-dien", "Các phương pháp sản xuất điện năng"],
        ["12-cn-mang-dien-san-xuat-nho", "Mạng điện sản xuất quy mô nhỏ"],
        ["12-cn-mang-dien-ha-ap", "Mạng điện hạ áp dùng trong sinh hoạt"],
      ]),
      chapter(CN, 3, "Hệ thống điện trong gia đình", [
        ["12-cn-he-thong-dien-gia-dinh", "Cấu trúc hệ thống điện trong gia đình"],
        ["12-cn-thiet-bi-dien-gia-dinh", "Thiết bị điện trong hệ thống điện gia đình"],
        ["12-cn-thiet-ke-mang-dien-gia-dinh", "Thiết kế và lắp đặt mạng điện trong gia đình"],
      ]),
      chapter(CN, 4, "An toàn và tiết kiệm điện năng", [
        ["12-cn-an-toan-dien", "An toàn điện"],
        ["12-cn-tiet-kiem-dien", "Tiết kiệm điện năng"],
      ]),
      chapter(CN, 5, "Giới thiệu chung về kĩ thuật điện tử", [
        ["12-cn-ki-thuat-dien-tu", "Khái quát về kĩ thuật điện tử"],
        ["12-cn-nghe-dien-tu", "Ngành nghề trong lĩnh vực kĩ thuật điện tử"],
      ]),
      chapter(CN, 6, "Linh kiện điện tử", [
        ["12-cn-dien-tro-tu-cuon-cam", "Điện trở, tụ điện và cuộn cảm"],
        ["12-cn-diode-transistor-ic", "Diode, transistor và mạch tích hợp IC"],
      ]),
      chapter(CN, 7, "Điện tử tương tự", [
        ["12-cn-tin-hieu-tuong-tu", "Tín hiệu tương tự, mạch khuếch đại và điều chế"],
        ["12-cn-khuech-dai-thuat-toan", "Khuếch đại thuật toán"],
      ]),
      chapter(CN, 8, "Điện tử số", [
        ["12-cn-cong-logic", "Tín hiệu số và các cổng logic cơ bản"],
        ["12-cn-mach-to-hop-mach-day", "Mạch tổ hợp và mạch dãy"],
      ]),
      chapter(CN, 9, "Vi điều khiển", [
        ["12-cn-vi-dieu-khien", "Khái quát về vi điều khiển"],
        ["12-cn-bo-mach-lap-trinh", "Bo mạch lập trình vi điều khiển"],
      ]),
    ],
  },

  examPrep: {
    intro:
      "Môn Công nghệ có hai đề thi riêng: Công nghệ – Nông nghiệp và Công nghệ – Công nghiệp. Bạn đăng kí định hướng nào thì thi đề đó. Hai đề cùng cấu trúc: 50 phút, 24 câu trắc nghiệm nhiều lựa chọn (6 điểm) và 4 câu đúng sai, mỗi câu 4 ý (4 điểm). Lộ trình và các đề dưới đây theo định hướng bạn chọn ở trên.",
    stages: [
      {
        track: "nn",
        title: "Thuỷ sản lớp 12: phần nhiều điểm nhất",
        text: "Trong đề tham khảo của Bộ, khoảng 10 trên 24 câu trắc nghiệm và 3 trên 4 câu đúng sai hỏi về thuỷ sản. Học kĩ môi trường nuôi, giống, thức ăn, kĩ thuật nuôi và phòng bệnh. Riêng bài tính toán (mật độ thả, tỉ lệ sống, hệ số thức ăn, lợi nhuận) phải làm thật thạo vì câu đúng sai thường kèm bảng số liệu.",
        lessons: pick(
          ["12-nn-nhom-thuy-san", "Các nhóm thuỷ sản"],
          ["12-nn-phuong-thuc-nuoi", "Các phương thức nuôi thuỷ sản"],
          ["12-nn-yeu-cau-moi-truong-nuoi", "Yêu cầu chính của môi trường nuôi thuỷ sản"],
          ["12-nn-quan-li-moi-truong-nuoi", "Quản lí môi trường nuôi thuỷ sản"],
          ["12-nn-sinh-san-ca-tom", "Đặc điểm sinh sản của cá và tôm"],
          ["12-nn-thuc-an-thuy-san", "Thành phần dinh dưỡng và các nhóm thức ăn thuỷ sản"],
          ["12-nn-nuoi-ca", "Kĩ thuật nuôi cá thương phẩm"],
          ["12-nn-nuoi-tom", "Kĩ thuật nuôi tôm thương phẩm"],
          ["12-nn-tinh-toan-nuoi-thuy-san", "Tính toán trong nuôi thuỷ sản: mật độ, tỉ lệ sống, hệ số thức ăn, lợi nhuận"],
          ["12-nn-vietgap-thuy-san", "Nuôi thuỷ sản theo tiêu chuẩn VietGAP"],
          ["12-nn-nuoi-cong-nghe-cao", "Công nghệ cao trong nuôi thuỷ sản"],
          ["12-nn-benh-thuy-san-pho-bien", "Một số bệnh thuỷ sản phổ biến"],
          ["12-nn-bao-ve-nguon-loi", "Bảo vệ nguồn lợi thuỷ sản"],
        ),
      },
      {
        track: "nn",
        title: "Lâm nghiệp lớp 12",
        text: "Khoảng 6 câu trắc nghiệm và 1 câu đúng sai. Nắm vai trò của rừng, các hoạt động lâm nghiệp, quy luật sinh trưởng của cây rừng, kĩ thuật trồng và chăm sóc rừng, các phương thức khai thác (khai thác trắng, khai thác dần, khai thác chọn).",
        lessons: pick(
          ["12-nn-vai-tro-lam-nghiep", "Vai trò và triển vọng của lâm nghiệp"],
          ["12-nn-suy-thoai-rung", "Nguyên nhân làm suy thoái tài nguyên rừng và cách khắc phục"],
          ["12-nn-sinh-truong-cay-rung", "Quy luật sinh trưởng, phát triển của cây rừng"],
          ["12-nn-ki-thuat-trong-rung", "Kĩ thuật trồng rừng"],
          ["12-nn-cham-soc-rung", "Kĩ thuật chăm sóc rừng"],
          ["12-nn-bao-ve-rung", "Ý nghĩa, nhiệm vụ và biện pháp bảo vệ tài nguyên rừng"],
          ["12-nn-khai-thac-rung", "Khai thác tài nguyên rừng bền vững"],
        ),
      },
      {
        track: "nn",
        title: "Ôn lại chăn nuôi lớp 11",
        text: "Khoảng 4 câu trắc nghiệm, chủ yếu ở mức nhận biết và thông hiểu: giống vật nuôi, thức ăn và khẩu phần, phòng trị bệnh, chăn nuôi công nghệ cao, xử lí chất thải.",
        lessons: pick(
          ["11-nn-vat-nuoi-phuong-thuc", "Phân loại vật nuôi và phương thức chăn nuôi"],
          ["11-nn-chon-giong-vat-nuoi", "Chọn giống vật nuôi"],
          ["11-nn-nhan-giong-vat-nuoi", "Nhân giống vật nuôi"],
          ["11-nn-nhu-cau-dinh-duong", "Nhu cầu dinh dưỡng, tiêu chuẩn ăn và khẩu phần ăn"],
          ["11-nn-phong-tri-benh-vat-nuoi", "Vai trò của phòng, trị bệnh trong chăn nuôi"],
          ["11-nn-chan-nuoi-cong-nghe-cao", "Chăn nuôi công nghệ cao"],
          ["11-nn-xu-li-chat-thai", "Xử lí chất thải chăn nuôi"],
        ),
      },
      {
        track: "nn",
        title: "Ôn lại trồng trọt lớp 10",
        text: "Khoảng 4 câu trắc nghiệm: đất trồng và giá thể, phân bón, giống cây trồng, phòng trừ sâu bệnh, trồng trọt công nghệ cao.",
        lessons: pick(
          ["10-nn-dat-trong", "Thành phần và tính chất của đất trồng"],
          ["10-nn-cai-tao-dat", "Sử dụng, cải tạo và bảo vệ đất trồng"],
          ["10-nn-phan-bon", "Các loại phân bón và đặc điểm"],
          ["10-nn-su-dung-phan-bon", "Sử dụng và bảo quản phân bón"],
          ["10-nn-nhan-giong", "Nhân giống cây trồng"],
          ["10-nn-sau-benh-hai", "Tác hại của sâu, bệnh và các biện pháp phòng trừ"],
          ["10-nn-khong-dung-dat", "Trồng cây không dùng đất: thuỷ canh và khí canh"],
        ),
      },
      {
        track: "nn",
        title: "Luyện đề không tính giờ",
        text: "Làm ba đề luyện ở dưới. Mỗi câu kiểm tra được ngay. Câu nào sai thì đọc lời giải, câu tính toán thì xem lời giải từng bước, rồi quay lại bài học tương ứng. Với câu đúng sai, hãy đọc kĩ đoạn tình huống và bảng số liệu trước khi xét từng ý.",
      },
      {
        track: "nn",
        title: "Thi thử như thật",
        text: "Hai tháng cuối, mỗi tuần làm một đề thi thử trong đúng 50 phút. Nên dành khoảng 25 phút cho 24 câu trắc nghiệm, 20 phút cho 4 câu đúng sai và 5 phút soát lại. Câu đúng sai phải đúng cả 4 ý mới được trọn 1 điểm, đúng 3 ý chỉ được 0,5 điểm, nên đừng làm vội.",
      },
      {
        track: "cn",
        title: "Lớp 12: kĩ thuật điện",
        text: "Đề Công nghiệp hỏi nhiều nhất về điện – điện tử lớp 12, nên bắt đầu từ đây. Nắm cấu trúc hệ thống điện quốc gia, mạch ba pha (nối hình sao, hình tam giác và quan hệ giữa điện áp dây, điện áp pha), mạng điện trong gia đình và các quy tắc an toàn điện. Bài tính toán (công suất, điện năng tiêu thụ, tiền điện) phải làm thật thạo.",
        lessons: pick(
          ["12-cn-he-thong-dien-quoc-gia", "Cấu trúc của hệ thống điện quốc gia"],
          ["12-cn-ba-pha", "Mạch điện xoay chiều ba pha"],
          ["12-cn-san-xuat-dien", "Các phương pháp sản xuất điện năng"],
          ["12-cn-mang-dien-ha-ap", "Mạng điện hạ áp dùng trong sinh hoạt"],
          ["12-cn-he-thong-dien-gia-dinh", "Cấu trúc hệ thống điện trong gia đình"],
          ["12-cn-thiet-bi-dien-gia-dinh", "Thiết bị điện trong hệ thống điện gia đình"],
          ["12-cn-thiet-ke-mang-dien-gia-dinh", "Thiết kế và lắp đặt mạng điện trong gia đình"],
          ["12-cn-an-toan-dien", "An toàn điện"],
          ["12-cn-tiet-kiem-dien", "Tiết kiệm điện năng"],
        ),
      },
      {
        track: "cn",
        title: "Lớp 12: kĩ thuật điện tử",
        text: "Học kĩ kí hiệu và cách đọc giá trị linh kiện (điện trở, tụ điện, cuộn cảm, diode, transistor), mạch khuếch đại thuật toán, các cổng logic và bảng chân lí, mạch tổ hợp, mạch dãy và vi điều khiển. Câu đúng sai hay cho một sơ đồ mạch rồi hỏi từng ý, nên hãy tập đọc sơ đồ.",
        lessons: pick(
          ["12-cn-dien-tro-tu-cuon-cam", "Điện trở, tụ điện và cuộn cảm"],
          ["12-cn-diode-transistor-ic", "Diode, transistor và mạch tích hợp IC"],
          ["12-cn-tin-hieu-tuong-tu", "Tín hiệu tương tự, mạch khuếch đại và điều chế"],
          ["12-cn-khuech-dai-thuat-toan", "Khuếch đại thuật toán"],
          ["12-cn-cong-logic", "Tín hiệu số và các cổng logic cơ bản"],
          ["12-cn-mach-to-hop-mach-day", "Mạch tổ hợp và mạch dãy"],
          ["12-cn-vi-dieu-khien", "Khái quát về vi điều khiển"],
          ["12-cn-bo-mach-lap-trinh", "Bo mạch lập trình vi điều khiển"],
        ),
      },
      {
        track: "cn",
        title: "Ôn lại cơ khí lớp 11",
        text: "Vật liệu cơ khí, các phương pháp gia công, sản xuất tự động; động cơ đốt trong (nguyên lí 4 kì và 2 kì, thể tích công tác, tỉ số nén) và các hệ thống trên ô tô.",
        lessons: pick(
          ["11-cn-vat-lieu-co-khi", "Tổng quan về vật liệu cơ khí"],
          ["11-cn-kim-loai-hop-kim", "Vật liệu kim loại và hợp kim"],
          ["11-cn-duc-ren-han", "Đúc, gia công áp lực và hàn"],
          ["11-cn-cat-got", "Gia công cắt gọt: tiện, phay, khoan"],
          ["11-cn-tu-dong-hoa", "Tự động hoá sản xuất: dây chuyền, robot và cách mạng công nghiệp 4.0"],
          ["11-cn-nguyen-li-dong-co", "Nguyên lí làm việc của động cơ 4 kì và 2 kì"],
          ["11-cn-thong-so-dong-co", "Thể tích công tác, tỉ số nén và các thông số của động cơ"],
          ["11-cn-than-may-co-cau", "Thân máy và các cơ cấu của động cơ"],
          ["11-cn-truyen-luc", "Hệ thống truyền lực"],
          ["11-cn-phanh-dien-o-to", "Hệ thống phanh và trang bị điện của ô tô"],
        ),
      },
      {
        track: "cn",
        title: "Ôn lại vẽ kĩ thuật và thiết kế lớp 10",
        text: "Hình chiếu vuông góc, hình cắt, mặt cắt, hình chiếu trục đo, cách đọc bản vẽ chi tiết và bản vẽ lắp; hệ thống kĩ thuật và quy trình thiết kế kĩ thuật.",
        lessons: pick(
          ["10-cn-he-thong-ki-thuat", "Hệ thống kĩ thuật"],
          ["10-cn-ban-ve-ki-thuat", "Bản vẽ kĩ thuật và tiêu chuẩn trình bày"],
          ["10-cn-hinh-chieu-vuong-goc", "Hình chiếu vuông góc"],
          ["10-cn-hinh-cat-mat-cat", "Hình cắt và mặt cắt"],
          ["10-cn-hinh-chieu-truc-do", "Hình chiếu trục đo"],
          ["10-cn-ban-ve-co-khi", "Bản vẽ cơ khí: bản vẽ chi tiết và bản vẽ lắp"],
          ["10-cn-quy-trinh-thiet-ke", "Quy trình thiết kế kĩ thuật"],
        ),
      },
      {
        track: "cn",
        title: "Luyện đề",
        text: "Đề luyện và đề thi thử riêng cho đề Công nghiệp đang được soạn. Trong lúc chờ, hãy làm hết phần luyện tập ở cuối mỗi bài trong các chặng trên. Khi luyện đề, nhớ chia giờ như thi thật: khoảng 25 phút cho 24 câu trắc nghiệm, 20 phút cho 4 câu đúng sai và 5 phút soát lại. Câu đúng sai phải đúng cả 4 ý mới được trọn 1 điểm.",
      },
    ],
  },
};
