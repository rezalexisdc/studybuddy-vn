// Ngữ văn 10, chương 4: đọc kịch bản chèo và tuồng. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc kịch bản chèo và tuồng",
  goals: [
    "Nêu được đặc điểm của chèo và tuồng: nhân vật, xung đột, lời thoại, tính ước lệ.",
    "Đọc hiểu một lớp chèo, lớp tuồng: nhân vật bộc lộ mình qua lời và hành động thế nào.",
  ],
  blocks: [
    { type: "heading", text: "Sân khấu dân gian" },
    {
      type: "text",
      text: "Chèo và tuồng là hai loại hình sân khấu truyền thống của người Việt. Kịch bản (văn bản) chỉ là một phần; khi diễn còn có hát, múa, nhạc, trống. Cả hai đều mang tính ước lệ, cách điệu: vài bước đi là đã qua một chặng đường dài, một cái roi là con ngựa, nhân vật bước ra tự giới thiệu mình với khán giả.",
    },
    {
      type: "list",
      items: [
        "Chèo: gắn với làng quê đồng bằng Bắc Bộ, tính trữ tình và trào lộng (gây cười); nhân vật quen thuộc là đào thương (người phụ nữ hiền thục, chịu nhiều oan khổ), hề chèo, mụ ác; lời thoại xen hát với các làn điệu dân ca. Ví dụ quen thuộc: chèo “Quan Âm Thị Kính”.",
        "Tuồng: tính bi hùng, đề cao trung nghĩa; nhân vật thường chia rõ trung – nịnh, chính – tà; lời thoại trau chuốt, nhiều điển cố. Cũng có tuồng đồ (tuồng hài) mang tính trào phúng.",
      ],
    },
    {
      type: "key",
      title: "Đọc một lớp chèo, tuồng: tìm xung đột",
      text: "Mỗi lớp diễn thường có một xung đột: thiện – ác, trung – nịnh, người bị oan – kẻ vu oan. Đọc lời thoại, hành động (chỉ dẫn sân khấu trong ngoặc) để thấy nhân vật thuộc phía nào, tính cách ra sao. Hề và các lời đối đáp vui thường dùng tiếng cười để phê phán.",
    },
    {
      type: "text",
      text: "Đọc lớp chèo ngắn sau (viết cho bài học này):\n“Mẹ chồng (quát): Con kia! Cơm chưa nấu, gạo chưa vo, mày ngồi đấy làm gì?\nNàng dâu (cúi đầu, hát): Thưa mẹ, con dậy từ canh năm / Ra đồng cấy lúa, về thăm cháo gà / Cháo này con nấu cho cha / Gạo kia con để mẹ và cơm trưa.\nHề (bước ra, nói với khán giả): Bà cụ nhà này mắt tinh lắm, chỉ có điều không nhìn thấy cái tốt của ai bao giờ!”",
    },
    {
      type: "example",
      q: "Phân tích xung đột và cách thể hiện nhân vật trong lớp chèo trên.",
      steps: [
        "Xung đột: mẹ chồng khắt khe, vô lí – nàng dâu hiền thảo, chịu đựng. Đây là xung đột quen thuộc của chèo.",
        "Mẹ chồng hiện lên qua lời quát, cách gọi “con kia”, “mày”: khắc nghiệt, coi thường con dâu.",
        "Nàng dâu hiện lên qua chỉ dẫn “cúi đầu” và lời hát: dậy từ sớm, làm lụng, chăm sóc cả nhà. Lời hát cho thấy nét trữ tình của chèo.",
        "Hề nói trực tiếp với khán giả: lời nói vui mà sắc, phê phán thói soi mói, bất công của mẹ chồng. Đó là tính trào lộng và tính ước lệ (nhân vật giao tiếp thẳng với khán giả).",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nhân vật đào thương trong chèo thường là ai?",
      options: [
        "Người phụ nữ hiền thục, đức hạnh, chịu nhiều oan khổ",
        "Một viên quan tham lam",
        "Người gây cười cho khán giả",
        "Một vị tướng hung bạo",
      ],
      answer: 0,
      explain: "Đào thương là vai nữ chính diện, đức hạnh, thường gặp oan trái, ví dụ Thị Kính.",
    },
    {
      kind: "choice",
      q: "Đặc điểm nào là của tuồng hơn là của chèo?",
      options: [
        "Gắn với làng quê, nhiều làn điệu dân ca",
        "Tính bi hùng, đề cao trung nghĩa, nhân vật chia rõ trung – nịnh",
        "Vai hề chèo gây cười",
        "Đào thương chịu oan khổ",
      ],
      answer: 1,
      explain: "Tuồng nổi bật tính bi hùng và lí tưởng trung nghĩa; các đặc điểm còn lại tiêu biểu cho chèo.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về chèo và tuồng.",
      statements: [
        { text: "Tính ước lệ là một đặc điểm của sân khấu chèo, tuồng.", answer: true, explain: "Động tác, đạo cụ, không gian đều được cách điệu." },
        { text: "Nhân vật chèo không bao giờ nói chuyện trực tiếp với khán giả.", answer: false, explain: "Nhân vật, nhất là hề, thường tự giới thiệu hoặc bình luận trực tiếp với khán giả." },
        { text: "Trong lớp chèo viết cho bài học, lời của hề mang tính phê phán.", answer: true, explain: "Hề khen “mắt tinh” để chê mẹ chồng chỉ thấy cái xấu của người khác." },
        { text: "Văn bản kịch bản chèo đã thể hiện đầy đủ một buổi diễn, không cần âm nhạc hay múa.", answer: false, explain: "Kịch bản chỉ là một phần; buổi diễn còn có hát, múa, nhạc, trống." },
      ],
    },
  ],
};
