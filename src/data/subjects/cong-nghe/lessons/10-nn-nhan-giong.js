// Công nghệ 10 (Nông nghiệp), chương 4: Nhân giống cây trồng.
const r = String.raw;

export default {
  title: "Nhân giống cây trồng",
  goals: [
    r`Phân biệt được nhân giống bằng hạt (hữu tính) với nhân giống vô tính.`,
    r`Mô tả được các bước giâm cành, chiết cành, ghép và nuôi cấy mô tế bào; nêu ưu điểm, hạn chế của từng cách.`,
    r`Tính được số cây tạo ra sau nhiều chu kì nhân giống bằng nuôi cấy mô.`,
  ],
  blocks: [
    { type: "heading", text: "Nhân giống bằng hạt" },
    {
      type: "text",
      text: r`Nhân giống bằng hạt là gieo hạt để có cây mới. Cách này đơn giản, nhân được nhiều cây, cây con có rễ cọc khoẻ, sống lâu. Nhưng với nhiều cây ăn quả, cây con mọc từ hạt có thể không giữ đúng đặc tính tốt của cây mẹ và lâu ra quả. Vì vậy hạt dùng nhiều cho lúa, ngô, rau, còn cây ăn quả, cây hoa thường nhân giống vô tính.`,
    },
    {
      type: "key",
      title: "Nhân giống vô tính",
      text: r`Nhân giống vô tính là tạo cây mới từ một bộ phận sinh dưỡng của cây mẹ (cành, thân, rễ, lá, mô tế bào), không qua thụ phấn. Cây con giữ nguyên đặc tính di truyền của cây mẹ.`,
    },

    { type: "heading", text: "Giâm cành" },
    {
      type: "list",
      items: [
        r`Cắt một đoạn cành, thân (gọi là hom) bánh tẻ, nghĩa là không quá non, không quá già, có mắt, mầm.`,
        r`Có thể nhúng gốc hom vào chất kích thích ra rễ, rồi cắm vào giá thể ẩm, để nơi râm mát, giữ ẩm.`,
        r`Hom ra rễ, ra lá thành cây mới. Dùng cho sắn, mía, khoai lang, rau muống, chè, hoa hồng...`,
        r`Ưu điểm: đơn giản, nhanh, nhân được nhiều cây. Hạn chế: một số cây khó ra rễ.`,
      ],
    },

    { type: "heading", text: "Chiết cành" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M20 170 L100 40"/><path d="M140 170 L220 40"/><path d="M260 170 L340 40"/></g><g fill="currentColor" fill-opacity="0.25"><path d="M52 118 L64 98 L72 103 L60 123 Z"/></g><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M52 118 L64 98 M60 123 L72 103"/><ellipse cx="186" cy="105" rx="18" ry="26" transform="rotate(32 186 105)"/><path d="M168 122 l-6 6 M204 88 l6 -6"/><ellipse cx="306" cy="105" rx="18" ry="26" transform="rotate(32 306 105)"/><path d="M296 118 q-10 8 -14 18 M300 122 q-4 10 -2 18 M312 120 q4 10 10 14"/><path d="M318 82 l10 -6 M314 78 l6 -10" stroke-dasharray="3 3"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="60" y="192">1. Khoanh, bóc vỏ, cạo sạch</text><text x="180" y="192">2. Bó bầu giá thể ẩm</text><text x="300" y="192">3. Rễ ra, cắt rời, đem trồng</text><text x="96" y="122" text-anchor="start">vết khoanh</text></g></svg>`,
      caption: "Ba bước chiết cành: rễ mọc ra từ mép trên vết khoanh, nơi chất dinh dưỡng từ lá dồn xuống bị chặn lại",
    },
    {
      type: "list",
      items: [
        r`Chọn cành bánh tẻ, khoẻ, ở giữa tán, phía có nhiều nắng.`,
        r`Khoanh vỏ một đoạn, bóc bỏ vỏ và cạo sạch lớp tế bào sát gỗ để vỏ không liền lại.`,
        r`Bó bầu bằng đất trộn phân hoặc giá thể ẩm (có thể bôi chất kích thích ra rễ ở mép trên vết khoanh), bọc nilon, buộc chặt hai đầu.`,
        r`Khi rễ mọc nhiều qua bầu, cắt cành khỏi cây mẹ, đem giâm vào vườn ươm hoặc trồng.`,
        r`Ưu điểm: cây giữ đặc tính cây mẹ, sớm ra hoa quả. Hạn chế: hệ số nhân thấp (mỗi cành chỉ được một cây), làm hại cây mẹ nếu chiết nhiều; cây chiết không có rễ cọc nên kém chịu gió bão.`,
      ],
    },

    { type: "heading", text: "Ghép" },
    {
      type: "list",
      items: [
        r`Ghép là gắn một bộ phận (mắt ghép hoặc cành ghép) của cây giống tốt lên một cây khác (gốc ghép), để chúng liền lại thành một cây.`,
        r`Gốc ghép chọn cây khoẻ, bộ rễ tốt, chống chịu tốt với đất và sâu bệnh. Cành ghép, mắt ghép lấy từ cây mẹ năng suất cao, chất lượng tốt.`,
        r`Điểm mấu chốt: lớp tượng tầng của gốc ghép và cành ghép phải áp sát nhau; buộc chặt vết ghép, dụng cụ sắc và sạch, thao tác nhanh.`,
        r`Các kiểu ghép thường gặp: ghép mắt, ghép cành (ghép nêm), ghép áp.`,
        r`Ưu điểm: kết hợp gốc khoẻ với ngọn tốt, cây sớm cho quả, giữ đặc tính cây mẹ.`,
      ],
    },

    { type: "heading", text: "Nuôi cấy mô tế bào" },
    {
      type: "text",
      text: r`Nuôi cấy mô dựa trên tính toàn năng của tế bào thực vật: mỗi tế bào mang đủ thông tin di truyền để phát triển thành cây hoàn chỉnh. Mẫu mô nhỏ được nuôi trong ống nghiệm, bình có môi trường dinh dưỡng và chất điều hoà sinh trưởng, trong phòng vô trùng.`,
    },
    {
      type: "list",
      items: [
        r`Các bước: chọn cây mẹ sạch bệnh để lấy mẫu; khử trùng mẫu; nuôi tạo chồi và nhân chồi; tạo rễ cho chồi; đưa cây con ra vườn ươm cho quen dần với môi trường bên ngoài; trồng.`,
        r`Ưu điểm: hệ số nhân rất cao, cây con đồng đều, sạch bệnh, giữ đặc tính cây mẹ, sản xuất được quanh năm.`,
        r`Hạn chế: cần phòng thí nghiệm, thiết bị và kĩ thuật cao, chi phí đầu tư lớn.`,
      ],
    },
    {
      type: "example",
      q: r`Một phòng nuôi cấy mô có 1 chồi chuối. Cứ sau mỗi chu kì 4 tuần, mỗi chồi nhân thành 4 chồi (đã tính cả chồi ban đầu). Sau 20 tuần có bao nhiêu chồi? Nếu 90% số chồi ra rễ và sống được ở vườn ươm thì được bao nhiêu cây con?`,
      steps: [
        r`Số chu kì: $20 : 4 = 5$ chu kì.`,
        r`Mỗi chu kì số chồi nhân lên 4 lần, nên sau 5 chu kì: $1 \times 4^5 = 1\,024$ chồi.`,
        r`Số cây con sống: $1\,024 \times 90\% = 921{,}6$.`,
        r`Số cây phải là số nguyên, không làm tròn lên khi cây chưa có, nên lấy 921 cây.`,
        r`Kết luận: sau 20 tuần có 1 024 chồi, cho khoảng 921 cây con. Chiết cành trong cùng thời gian chỉ được vài cây từ một cây mẹ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi ghép cây, điều quan trọng nhất để mắt ghép sống và liền với gốc ghép là`,
      options: [
        r`gốc ghép và cành ghép phải cùng chiều cao.`,
        r`phải ghép vào buổi trưa nắng.`,
        r`lớp tượng tầng của gốc ghép và mắt ghép (cành ghép) áp sát vào nhau.`,
        r`tưới thật nhiều phân đạm ngay sau khi ghép.`,
      ],
      answer: 2,
      explain: r`Tượng tầng là lớp tế bào phân chia mạnh; khi hai lớp tượng tầng tiếp xúc, chúng tạo mô liền vết ghép. Chiều cao, giờ nắng hay phân đạm không phải điều kiện quyết định.`,
    },
    {
      kind: "choice",
      q: r`Cơ sở khoa học của nuôi cấy mô tế bào thực vật là`,
      options: [
        r`tính toàn năng của tế bào thực vật.`,
        r`ưu thế lai ở đời F1.`,
        r`sự thụ phấn chéo giữa hai giống.`,
        r`đột biến do tia phóng xạ.`,
      ],
      answer: 0,
      explain: r`Mỗi tế bào thực vật có thể phát triển thành cây hoàn chỉnh trong điều kiện thích hợp. Nuôi cấy mô là nhân giống vô tính, không qua lai hay gây đột biến.`,
    },
    {
      kind: "choice",
      q: r`Hạn chế của cây trồng bằng cành chiết so với cây trồng từ hạt là`,
      options: [
        r`lâu ra quả hơn.`,
        r`không giữ được đặc tính của cây mẹ.`,
        r`cần phòng thí nghiệm vô trùng.`,
        r`không có rễ cọc nên kém chịu gió bão.`,
      ],
      answer: 3,
      explain: r`Cây chiết chỉ có rễ mọc từ bầu, không có rễ cọc ăn sâu. Cây chiết lại sớm ra quả và giữ đặc tính cây mẹ; nuôi cấy mô mới cần phòng thí nghiệm.`,
    },
    {
      kind: "choice",
      q: r`Từ 1 mẫu mô, cứ 3 tuần mỗi chồi nhân thành 3 chồi. Sau 12 tuần có bao nhiêu chồi?`,
      options: [r`12 chồi.`, r`81 chồi.`, r`36 chồi.`, r`27 chồi.`],
      answer: 1,
      steps: [r`Số chu kì: $12 : 3 = 4$.`, r`Số chồi: $3^4 = 81$.`, r`Vậy có 81 chồi. Đáp án 27 chồi là tính thiếu một chu kì.`],
    },
    {
      kind: "tf",
      q: r`Một nhà vườn muốn nhân giống một cây bưởi rất ngon trong vườn.`,
      statements: [
        {
          text: r`Gieo hạt của cây bưởi này chắc chắn cho cây con có quả ngon y hệt cây mẹ.`,
          answer: false,
          explain: r`Cây mọc từ hạt có thể khác cây mẹ do thụ phấn và tổ hợp gene mới; muốn giữ đúng đặc tính phải nhân giống vô tính.`,
        },
        {
          text: r`Chiết cành giúp có cây con sớm ra quả và giữ đặc tính quả ngon của cây mẹ.`,
          answer: true,
          explain: r`Chiết là nhân giống vô tính từ cành đã trưởng thành nên cây con giữ đặc tính cây mẹ và sớm ra quả.`,
        },
        {
          text: r`Có thể ghép mắt bưởi ngon lên gốc ghép là cây bưởi mọc từ hạt, khoẻ, bộ rễ tốt.`,
          answer: true,
          explain: r`Đây là cách làm phổ biến: gốc từ hạt có rễ cọc khoẻ, mắt ghép mang đặc tính quả ngon.`,
        },
        {
          text: r`Khi chiết, chỉ cần khoanh vỏ, không cần cạo lớp tế bào sát gỗ.`,
          answer: false,
          explain: r`Nếu không cạo sạch lớp tế bào sát gỗ, vỏ dễ liền lại, chất dinh dưỡng không dồn về vết khoanh và cành khó ra rễ.`,
        },
      ],
    },
  ],
};
