// Ngữ văn 10, chương 7: ôn các biện pháp tu từ thường gặp. Định dạng bài học: src/data/README.md.
export default {
  title: "Ôn các biện pháp tu từ thường gặp",
  goals: [
    "Nhận diện được so sánh, ẩn dụ, hoán dụ, nhân hoá, điệp, nói quá, nói giảm nói tránh, câu hỏi tu từ.",
    "Phân biệt được những cặp dễ nhầm: so sánh – ẩn dụ, ẩn dụ – hoán dụ.",
  ],
  blocks: [
    { type: "heading", text: "Biện pháp tu từ là gì?" },
    {
      type: "text",
      text: "Biện pháp tu từ là cách dùng từ ngữ, câu một cách đặc biệt để tăng sức gợi hình, gợi cảm cho lời nói. Bài ôn thi về cách trả lời câu hỏi tác dụng nằm ở chặng ôn thi; bài này giúp bạn gọi đúng tên.",
    },
    {
      type: "list",
      items: [
        "So sánh: đối chiếu A với B có nét giống nhau, có từ so sánh hoặc dấu hai chấm. “Trẻ em như búp trên cành.”",
        "Ẩn dụ: gọi A bằng tên B dựa trên nét giống nhau, không nói ra A. “Thuyền về có nhớ bến chăng.”",
        "Hoán dụ: gọi A bằng tên B dựa trên quan hệ gần gũi (bộ phận – toàn thể, vật chứa – vật bị chứa, dấu hiệu – sự vật, cụ thể – trừu tượng). “Bàn tay ta làm nên tất cả” (Hoàng Trung Thông; bàn tay chỉ con người lao động).",
        "Nhân hoá: gọi, tả, trò chuyện với vật như với người. “Trâu ơi, ta bảo trâu này.”",
        "Điệp: lặp từ, ngữ, cấu trúc để nhấn mạnh.",
        "Nói quá: phóng đại để nhấn mạnh. “Mồ hôi thánh thót như mưa ruộng cày.”",
        "Nói giảm nói tránh: nói nhẹ đi điều đau buồn, khó nói. “Bác đã đi rồi sao, Bác ơi!” (Tố Hữu).",
        "Câu hỏi tu từ: hỏi mà không cần trả lời, để bộc lộ cảm xúc hoặc khẳng định.",
      ],
    },
    {
      type: "key",
      title: "Mẹo phân biệt",
      text: "So sánh có cả A và B; ẩn dụ chỉ còn B. Ẩn dụ dựa trên sự giống nhau (thuyền – người đi, vì cùng đi xa); hoán dụ dựa trên sự gần gũi, liên quan (bàn tay – người lao động, vì bàn tay là một bộ phận của người).",
    },
    {
      type: "example",
      q: "Gọi tên biện pháp tu từ trong câu thơ: “Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay” (Tố Hữu, Việt Bắc).",
      steps: [
        "“Áo chàm” không chỉ chiếc áo mà chỉ người mặc áo: người dân Việt Bắc tiễn cán bộ về xuôi.",
        "Áo nhuộm chàm là trang phục quen thuộc của đồng bào miền núi phía Bắc. Quan hệ ở đây là dấu hiệu – sự vật (trang phục chỉ người), không phải sự giống nhau.",
        "Vì vậy đó là hoán dụ, không phải ẩn dụ.",
        "Tác dụng: nói gọn mà gợi, khắc hoạ người Việt Bắc giản dị, mộc mạc, gắn bó, làm cảnh chia tay thêm bịn rịn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu “Mặt trời của bắp thì nằm trên đồi / Mặt trời của mẹ, em nằm trên lưng” (Nguyễn Khoa Điềm) dùng biện pháp gì ở “mặt trời của mẹ”?",
      options: ["Hoán dụ", "Nói quá", "Ẩn dụ", "Nói giảm nói tránh"],
      answer: 2,
      explain: "“Mặt trời của mẹ” chỉ em bé (A không nói ra), dựa trên nét giống nhau: em là nguồn sống, niềm hi vọng, ấm áp như mặt trời. Đó là ẩn dụ.",
    },
    {
      kind: "choice",
      q: "Câu nào dùng biện pháp so sánh?",
      options: [
        "Trâu ơi, ta bảo trâu này.",
        "Công cha như núi Thái Sơn.",
        "Bàn tay ta làm nên tất cả.",
        "Thuyền về có nhớ bến chăng.",
      ],
      answer: 1,
      explain: "Có A (công cha), B (núi Thái Sơn) và từ so sánh “như”.",
    },
    {
      kind: "tf",
      q: "Gọi tên đúng hay sai?",
      statements: [
        { text: "“Mồ hôi thánh thót như mưa ruộng cày”: có nói quá kết hợp so sánh.", answer: true, explain: "Mồ hôi được phóng đại như mưa, nhấn mạnh nỗi vất vả." },
        { text: "“Bác đã đi rồi sao, Bác ơi!”: “đã đi” là nói giảm nói tránh.", answer: true, explain: "Nói “đi” thay cho “mất” để giảm nỗi đau." },
        { text: "“Trâu ơi, ta bảo trâu này”: hoán dụ.", answer: false, explain: "Trò chuyện với trâu như với người: nhân hoá." },
        { text: "“Thuyền về có nhớ bến chăng”: so sánh.", answer: false, explain: "Không có từ so sánh, không nói ra đối tượng thật (người đi, người ở): ẩn dụ." },
      ],
    },
    {
      kind: "choice",
      q: "Trong câu “Cả lớp im phăng phắc lắng nghe”, “cả lớp” là biện pháp gì?",
      options: ["Hoán dụ (vật chứa chỉ vật bị chứa)", "Ẩn dụ", "Nhân hoá", "So sánh"],
      answer: 0,
      explain: "“Lớp” (nơi chốn, tập thể) dùng để chỉ những học sinh trong lớp: hoán dụ.",
    },
  ],
};
