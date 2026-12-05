// Lớp 12, chương 7: văn bản thông tin (dữ liệu, độ tin cậy, cách trình bày). Định dạng bài học: src/data/README.md.
export default {
  title: "Văn bản thông tin: dữ liệu, độ tin cậy và cách trình bày",
  goals: [
    "Đọc và hiểu dữ liệu (số liệu, biểu đồ) trong văn bản thông tin.",
    "Đánh giá độ tin cậy của thông tin qua nguồn, thời gian và cách dùng số liệu.",
    "Nhận ra cách trình bày thông tin và tác dụng của nó.",
  ],
  blocks: [
    { type: "heading", text: "Văn bản thông tin lớp 12" },
    {
      type: "text",
      text: "Văn bản thông tin cung cấp hiểu biết về một sự việc, hiện tượng. Ở lớp 12, bạn hay gặp bản tin, báo cáo, bài viết tổng hợp có số liệu. Việc của bạn không chỉ là hiểu thông tin, mà còn hỏi: thông tin này có đáng tin không, và nó được trình bày có rõ không?",
    },
    {
      type: "key",
      title: "Năm dấu hiệu của thông tin đáng tin",
      text: "1. Có nguồn rõ ràng: cơ quan, tổ chức, người nghiên cứu cụ thể.\n2. Có thời gian: số liệu năm nào, còn mới không.\n3. Số liệu cụ thể, có đơn vị, có phạm vi (khảo sát bao nhiêu người, ở đâu).\n4. Phân biệt sự thật và ý kiến: “72% học sinh…” là dữ liệu; “điều này thật đáng báo động” là ý kiến của người viết.\n5. Không cắt xén số liệu để dẫn người đọc đến kết luận sai.",
    },
    { type: "heading", text: "Các cách trình bày thông tin" },
    {
      type: "list",
      items: [
        "Theo trật tự thời gian: sự việc trước, sau.",
        "Theo quan hệ nhân quả: nguyên nhân, kết quả.",
        "Theo mức độ quan trọng: điều quan trọng nhất nói trước (hay gặp ở bản tin).",
        "Theo phân loại: chia đối tượng thành các nhóm.",
        "Kết hợp phương tiện phi ngôn ngữ: biểu đồ, bảng, hình ảnh, sơ đồ giúp thấy nhanh xu hướng.",
      ],
    },
    {
      type: "text",
      text: "Đọc đoạn tin sau, viết cho bài học này (số liệu giả định, chỉ để luyện tập):\n“Một khảo sát của Đoàn trường THPT X tháng 10 năm 2026 với 400 học sinh cho thấy: 68% dùng điện thoại hơn 4 giờ mỗi ngày ngoài giờ học; 21% dùng từ 2 đến 4 giờ; 11% dùng dưới 2 giờ. Trong nhóm dùng hơn 4 giờ, hơn một nửa cho biết thường ngủ sau 12 giờ đêm. Rõ ràng điện thoại đang huỷ hoại cả một thế hệ.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Đánh giá độ tin cậy của đoạn tin.”",
      steps: [
        "Nguồn: Đoàn trường THPT X; thời gian: tháng 10 năm 2026; phạm vi: 400 học sinh. Có đủ ba yếu tố, nên số liệu đáng tin ở mức một trường.",
        "Kiểm tra số liệu: 68% + 21% + 11% = 100%, khớp nhau.",
        "Phân biệt: các con số là dữ liệu; câu cuối “huỷ hoại cả một thế hệ” là ý kiến.",
        "Câu cuối khái quát quá rộng: khảo sát chỉ ở một trường, không đủ để nói về “cả một thế hệ”, và cũng chưa chứng minh điện thoại là nguyên nhân duy nhất của việc ngủ muộn.",
        "Kết luận: số liệu đáng tin trong phạm vi khảo sát; kết luận cuối thiếu cơ sở, cần thận trọng.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Nếu chuyển số liệu trên thành biểu đồ, nên chọn loại nào? Vì sao?”",
      steps: [
        "Số liệu cho thấy các phần của một tổng thể (100% học sinh chia thành ba nhóm).",
        "Biểu đồ tròn thể hiện tốt nhất tỉ lệ các phần trong một tổng.",
        "Tác dụng: người đọc thấy ngay nhóm hơn 4 giờ chiếm phần lớn, trực quan hơn đọc chữ.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Trong đoạn tin về khảo sát điện thoại, câu nào là ý kiến của người viết chứ không phải dữ liệu?",
      options: [
        "“68% dùng điện thoại hơn 4 giờ mỗi ngày ngoài giờ học”",
        "“11% dùng dưới 2 giờ”",
        "“Rõ ràng điện thoại đang huỷ hoại cả một thế hệ.”",
        "“Khảo sát… với 400 học sinh”",
      ],
      answer: 2,
      explain: "Ba lựa chọn kia là số liệu đo được; câu “huỷ hoại cả một thế hệ” là đánh giá chủ quan.",
    },
    {
      kind: "choice",
      q: "Yếu tố nào làm thông tin kém tin cậy nhất?",
      options: [
        "Không rõ nguồn, không rõ thời gian, chỉ ghi “theo một số chuyên gia”",
        "Ghi rõ cơ quan thực hiện khảo sát",
        "Ghi số người tham gia khảo sát",
        "Ghi năm thực hiện khảo sát",
      ],
      answer: 0,
      explain: "“Một số chuyên gia” không thể kiểm chứng; nguồn, thời gian, phạm vi rõ ràng mới làm thông tin đáng tin.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về văn bản thông tin.",
      statements: [
        { text: "Biểu đồ tròn phù hợp để thể hiện tỉ lệ các phần trong một tổng thể.", answer: true, explain: "Mỗi lát của biểu đồ tròn là một phần của 100%." },
        { text: "Một khảo sát ở một trường đủ để kết luận về học sinh cả nước.", answer: false, explain: "Phạm vi quá hẹp, chưa đại diện; kết luận phải nằm trong phạm vi dữ liệu." },
        { text: "Bản tin thường đưa thông tin quan trọng nhất lên đầu.", answer: true, explain: "Đây là cách trình bày theo mức độ quan trọng, giúp người đọc nắm ngay ý chính." },
        { text: "Số liệu cũ từ nhiều năm trước luôn đáng tin như số liệu mới.", answer: false, explain: "Thời gian ảnh hưởng đến độ tin cậy: tình hình có thể đã thay đổi." },
      ],
    },
    {
      kind: "choice",
      q: "Đoạn văn “Mưa lớn kéo dài khiến nước sông dâng cao. Vì thế nhiều xã ven sông bị ngập, đường liên xã bị chia cắt.” trình bày thông tin theo cách nào?",
      options: ["Theo trật tự không gian", "Theo quan hệ nhân quả", "Theo mức độ quan trọng", "Theo phân loại"],
      answer: 1,
      explain: "Mưa lớn (nguyên nhân) dẫn đến nước dâng, ngập, chia cắt (kết quả); từ “vì thế” là dấu hiệu.",
    },
  ],
};
