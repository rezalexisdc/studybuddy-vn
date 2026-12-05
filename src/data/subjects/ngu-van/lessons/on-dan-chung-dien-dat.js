// Ôn thi tốt nghiệp, chặng 4: dẫn chứng, diễn đạt và những lỗi làm mất điểm. Định dạng bài học: src/data/README.md.
export default {
  title: "Dẫn chứng, diễn đạt và những lỗi làm mất điểm",
  goals: [
    "Chọn và đưa dẫn chứng đúng cách: cụ thể, chính xác, được phân tích.",
    "Nhận ra và sửa các lỗi diễn đạt hay gặp: câu sai ngữ pháp, lặp từ, dùng từ sai, văn sáo.",
    "Biết soát bài trong 5 phút cuối.",
  ],
  blocks: [
    { type: "heading", text: "Dẫn chứng: ít mà chắc" },
    {
      type: "list",
      items: [
        "Cụ thể: có người, có việc, có kết quả. “Nhiều người thành công nhờ chăm chỉ” không phải là dẫn chứng.",
        "Chính xác: tên người, tên tác phẩm, năm tháng phải đúng. Không chắc thì đừng dùng; một dẫn chứng đời thường bạn chứng kiến vẫn có giá trị.",
        "Đúng chỗ: dẫn chứng phải chứng minh đúng luận điểm của đoạn ấy.",
        "Được phân tích: sau dẫn chứng có một câu nói rõ nó chứng minh điều gì.",
      ],
    },
    {
      type: "key",
      title: "Công thức đưa dẫn chứng",
      text: "Câu dẫn (Có thể thấy điều đó qua…) + dẫn chứng gọn trong 1 – 2 câu + câu phân tích (Câu chuyện ấy cho thấy…).",
    },
    { type: "heading", text: "Năm lỗi diễn đạt hay gặp" },
    {
      type: "list",
      items: [
        "Câu thiếu chủ ngữ: “Qua bài thơ cho ta thấy tình yêu quê hương.” Sửa: “Bài thơ cho ta thấy…” hoặc “Qua bài thơ, ta thấy…”.",
        "Lặp từ: “Bài thơ rất hay. Bài thơ có nhiều hình ảnh hay. Bài thơ làm em xúc động.” Sửa: thay bằng “tác phẩm”, “những vần thơ ấy”, hoặc gộp câu.",
        "Dùng từ sai nghĩa: “Chúng ta cần phải khắc phục những thành tích đã đạt được.” (“khắc phục” dùng cho khó khăn, khuyết điểm). Sửa: “phát huy những thành tích…”.",
        "Văn sáo, chung chung: “Bài thơ đã để lại trong lòng người đọc những ấn tượng sâu sắc khó phai.” Câu này đúng cho mọi bài thơ, nên không nói được gì.",
        "Câu quá dài, nhiều vế lồng nhau, người đọc không biết đâu là ý chính. Sửa: tách thành hai ba câu ngắn.",
      ],
    },
    {
      type: "key",
      title: "Soát bài 5 phút",
      text: "1. Tên tác giả, tác phẩm, nhân vật đã viết đúng, viết hoa đúng chưa? 2. Câu mở mỗi đoạn có thiếu chủ ngữ không? 3. Lỗi chính tả hay gặp: l/n, s/x, ch/tr, dấu hỏi/ngã. 4. Đoạn văn 200 chữ có lỡ xuống dòng không? 5. Gạch xoá gọn bằng một nét, không tô đen.",
    },
    {
      type: "example",
      q: "Sửa đoạn văn sau cho hay hơn: “Qua câu chuyện cho thấy lòng tốt rất quan trọng. Lòng tốt rất quan trọng trong cuộc sống. Ví dụ như có nhiều người tốt. Lòng tốt đã để lại ấn tượng sâu sắc khó phai.”",
      steps: [
        "Tìm lỗi: câu 1 thiếu chủ ngữ (“Qua câu chuyện cho thấy”); câu 2 lặp lại câu 1; câu 3 là dẫn chứng chung chung; câu 4 là văn sáo.",
        "Sửa câu 1: “Câu chuyện cho thấy lòng tốt có sức mạnh lớn hơn ta tưởng.”",
        "Thay câu 2 bằng một lí lẽ: “Một việc tốt nhỏ có thể giúp một người vượt qua lúc khó khăn nhất, và người ấy lại tiếp tục giúp người khác.”",
        "Thay câu 3 bằng dẫn chứng cụ thể có phân tích: “Trong mùa dịch, những “cây ATM gạo” đã trao gạo miễn phí cho người lỡ việc; nhiều người nhận gạo hôm trước, hôm sau đã quay lại góp sức. Lòng tốt vì thế lan ra như một vòng tròn.”",
        "Bỏ câu 4, thay bằng câu chốt gắn với vấn đề: “Bởi vậy, đừng nghĩ việc tốt của mình quá nhỏ để có ý nghĩa.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu nào mắc lỗi thiếu chủ ngữ?",
      options: [
        "Bài thơ thể hiện tình yêu quê hương tha thiết.",
        "Qua bài thơ, ta thấy tình yêu quê hương tha thiết.",
        "Qua bài thơ đã thể hiện tình yêu quê hương tha thiết.",
        "Tình yêu quê hương được thể hiện tha thiết trong bài thơ.",
      ],
      answer: 2,
      explain: "“Qua bài thơ” là trạng ngữ; câu không còn chủ ngữ cho vị ngữ “đã thể hiện”. Sửa: bỏ “Qua” hoặc thêm chủ ngữ “tác giả”.",
    },
    {
      kind: "choice",
      q: "Từ nào nên thay vào chỗ sai trong câu: “Chúng ta phải khắc phục những truyền thống tốt đẹp của cha ông.”?",
      options: ["khắc phục → phát huy", "truyền thống → khó khăn", "cha ông → con cháu", "Câu đã đúng"],
      answer: 0,
      explain: "“Khắc phục” dùng cho khó khăn, khuyết điểm. Với truyền thống tốt đẹp phải dùng “phát huy”, “gìn giữ”.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về dẫn chứng trong bài nghị luận.",
      statements: [
        { text: "Dẫn chứng đời thường do chính mình chứng kiến vẫn có giá trị nếu cụ thể và đúng chỗ.", answer: true, explain: "Giám khảo đánh giá dẫn chứng có chứng minh được luận điểm hay không, không chỉ xem có nổi tiếng hay không." },
        { text: "Không nhớ chắc năm sinh của một nhân vật thì cứ đoán đại cho bài có vẻ hiểu biết.", answer: false, explain: "Dẫn chứng sai làm mất điểm và mất lòng tin. Không chắc thì bỏ chi tiết ấy." },
        { text: "Sau dẫn chứng nên có câu nói rõ dẫn chứng ấy chứng minh điều gì.", answer: true, explain: "Đó là phần phân tích dẫn chứng, biến ví dụ thành lập luận." },
        { text: "Càng nhiều dẫn chứng liệt kê liền nhau, bài càng thuyết phục.", answer: false, explain: "Liệt kê tên mà không phân tích thì không chứng minh được gì; một dẫn chứng phân tích kĩ tốt hơn." },
      ],
    },
    {
      kind: "choice",
      q: "Câu nào là câu văn sáo, nên tránh?",
      options: [
        "Chữ “chậm” trong “kim đi chậm” gợi đôi tay đã yếu của mẹ.",
        "Câu thơ đã để lại trong lòng người đọc biết bao ấn tượng sâu sắc khó phai.",
        "Loạt câu hỏi “nào đâu” cho thấy nỗi tiếc nuối của chàng trai.",
        "Hình ảnh hoa chanh gợi vẻ đẹp giản dị, hài hoà.",
      ],
      answer: 1,
      explain: "Câu này dùng được cho bất kì câu thơ nào, không phân tích gì cụ thể. Ba câu còn lại đều gắn với một chi tiết.",
    },
  ],
};
