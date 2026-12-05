// Tin học 12, chủ đề 5 (chung): Dịch vụ sửa chữa và bảo trì máy tính.
const r = String.raw;

export default {
  title: "Dịch vụ sửa chữa và bảo trì máy tính",
  goals: [
    r`Kể được các công việc chính của người làm dịch vụ sửa chữa và bảo trì máy tính.`,
    r`Nêu được kiến thức, kĩ năng mà nghề này cần và các ngành học liên quan.`,
    r`Phân biệt được sửa chữa với bảo trì, lỗi phần cứng với lỗi phần mềm trong tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Nghề này làm những việc gì?" },
    {
      type: "text",
      text: r`Máy tính ở nhà, ở trường, ở cửa hàng, ở công ti đều có lúc trục trặc và đều cần được chăm sóc để chạy ổn định. Người làm dịch vụ sửa chữa và bảo trì máy tính (thường gọi là kĩ thuật viên máy tính) lo việc đó.`,
    },
    {
      type: "table",
      table: {
        head: ["Công việc", "Cụ thể là"],
        rows: [
          ["Lắp ráp", "Chọn linh kiện hợp với nhu cầu và hợp với nhau, lắp thành máy hoàn chỉnh; nâng cấp RAM, ổ cứng"],
          ["Cài đặt", "Cài hệ điều hành, trình điều khiển thiết bị (driver), phần mềm ứng dụng; kết nối máy in, mạng"],
          ["Chẩn đoán và sửa lỗi phần cứng", "Tìm linh kiện hỏng (nguồn, RAM, ổ cứng, màn hình, quạt...) rồi sửa hoặc thay"],
          ["Chẩn đoán và sửa lỗi phần mềm", "Xử lí lỗi hệ điều hành, phần mềm xung đột, máy nhiễm phần mềm độc hại"],
          ["Bảo trì định kì", "Vệ sinh bụi, kiểm tra quạt và nhiệt độ, cập nhật phần mềm, kiểm tra tình trạng ổ cứng"],
          ["Sao lưu và khôi phục dữ liệu", "Sao lưu dữ liệu trước khi sửa; đặt lịch sao lưu; khôi phục khi có sự cố"],
          ["Tư vấn", "Giúp khách chọn mua máy, linh kiện, phần mềm phù hợp với nhu cầu và số tiền có"],
        ],
      },
    },
    {
      type: "key",
      title: "Sửa chữa và bảo trì khác nhau thế nào?",
      text: r`Sửa chữa là khắc phục khi máy đã hỏng. Bảo trì là kiểm tra, chăm sóc đều đặn khi máy vẫn đang chạy tốt, để phòng hỏng hóc và kéo dài tuổi thọ của máy. Bảo trì tốt thì ít phải sửa chữa.`,
    },
    { type: "heading", text: "Lỗi phần cứng hay lỗi phần mềm?" },
    {
      type: "text",
      text: r`Lỗi phần cứng là hỏng hóc ở linh kiện, thiết bị: phải sửa hoặc thay linh kiện. Lỗi phần mềm nằm ở hệ điều hành, chương trình, thiết lập: xử lí bằng cách cài lại, cập nhật, chỉnh thiết lập, diệt phần mềm độc hại.
Cùng một triệu chứng có thể do cả hai loại. Máy chạy chậm có thể vì quá nhiều chương trình tự chạy lúc khởi động (phần mềm) hoặc vì ổ cứng sắp hỏng (phần cứng).`,
    },
    {
      type: "key",
      title: "Quy trình xử lí một máy lỗi",
      text: r`1) Hỏi người dùng: lỗi thế nào, từ khi nào, trước đó đã làm gì. 2) Sao lưu dữ liệu quan trọng nếu còn có thể. 3) Kiểm tra từ đơn giản đến phức tạp: dây cắm, nguồn điện, rồi phần mềm, rồi mới tháo máy. 4) Đổi thử từng thứ một để khoanh vùng nguyên nhân. 5) Khắc phục. 6) Chạy thử, bàn giao và dặn người dùng cách tránh lỗi lặp lại.`,
    },
    { type: "heading", text: "Cần biết gì, học ở đâu?" },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Nội dung"],
        rows: [
          ["Kiến thức", "Cấu tạo máy tính và chức năng từng linh kiện; hệ điều hành; mạng máy tính cơ bản; an toàn điện; phần mềm độc hại và cách phòng chống"],
          ["Kĩ năng nghề", "Tháo lắp chính xác, dùng dụng cụ đo và phần mềm kiểm tra; suy luận để tìm nguyên nhân; đọc tài liệu kĩ thuật (nhiều tài liệu bằng tiếng Anh)"],
          ["Kĩ năng mềm và thái độ", "Nghe và hỏi khách hàng, giải thích dễ hiểu; cẩn thận, kiên nhẫn; trung thực, giữ bí mật dữ liệu của khách; tự học vì công nghệ đổi mới liên tục"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngành học liên quan: ở trường nghề, cao đẳng có các ngành như Kĩ thuật sửa chữa, lắp ráp máy tính; Công nghệ kĩ thuật máy tính. Ở đại học có Công nghệ thông tin, Kĩ thuật máy tính, Mạng máy tính và truyền thông dữ liệu. Nhiều người bắt đầu bằng khoá học nghề ngắn hạn rồi học tiếp trong lúc làm việc.
Nhu cầu nhân lực: nhà nào, trường nào, cơ quan nào cũng có máy tính, nên ở đâu cũng cần người lắp đặt, sửa chữa và bảo trì. Có thể làm ở cửa hàng, trung tâm bảo hành, phòng kĩ thuật của trường học, bệnh viện, công ti, hoặc tự mở dịch vụ.`,
    },
    {
      type: "example",
      q: r`Cô văn thư của trường báo máy tính bàn bấm nút nguồn mà màn hình vẫn tối đen. Là kĩ thuật viên, em kiểm tra theo thứ tự nào để tìm nguyên nhân?`,
      steps: [
        r`Hỏi trước: máy bị từ khi nào, trước đó có mất điện, di chuyển máy hay cắm thêm gì không.`,
        r`Kiểm tra thứ đơn giản nhất: ổ cắm có điện không, dây nguồn của thân máy và của màn hình có lỏng không, màn hình đã bật chưa.`,
        r`Quan sát thân máy: đèn nguồn có sáng, quạt có quay không. Nếu có thì thân máy đã có điện, nghi vấn chuyển sang màn hình hoặc dây tín hiệu.`,
        r`Đổi thử từng thứ một: cắm màn hình này sang một máy khác đang chạy tốt. Màn hình vẫn lên hình bình thường, vậy màn hình không hỏng.`,
        r`Thay dây tín hiệu nối máy với màn hình bằng một dây tốt. Màn hình lên hình: nguyên nhân là dây tín hiệu hỏng.`,
        r`Kết luận: đây là lỗi phần cứng (dây tín hiệu). Thay dây, chạy thử rồi bàn giao. Nhờ kiểm tra từ đơn giản đến phức tạp nên không phải tháo máy.`,
      ],
    },
    {
      type: "example",
      q: r`Phòng máy của trường có 30 máy, hay bị chậm và treo vào đúng mùa thi. Nhà trường muốn tình trạng này không lặp lại. Kĩ thuật viên nên đề xuất gì?`,
      steps: [
        r`Nhận xét: lâu nay trường chỉ gọi thợ khi máy đã hỏng. Đó là sửa chữa. Muốn phòng trước thì cần bảo trì định kì.`,
        r`Lập lịch: mỗi học kì bảo trì một lần, vào lúc phòng máy ít dùng, trước mùa thi.`,
        r`Việc về phần cứng: vệ sinh bụi trong thân máy, kiểm tra quạt, kiểm tra tình trạng ổ cứng, dây cắm, chuột và bàn phím.`,
        r`Việc về phần mềm: cập nhật hệ điều hành và phần mềm diệt virus, gỡ chương trình không cần, dọn tệp rác, kiểm tra các phần mềm dùng cho thi.`,
        r`Sao lưu dữ liệu quan trọng và ghi sổ theo dõi tình trạng từng máy để lần sau biết máy nào hay lỗi.`,
        r`Kết luận: đề xuất một kế hoạch bảo trì định kì gồm vệ sinh, kiểm tra phần cứng, cập nhật phần mềm, sao lưu và ghi sổ theo dõi.`,
      ],
    },
    {
      type: "list",
      items: [
        r`Bảy nhóm việc: lắp ráp, cài đặt, sửa lỗi phần cứng, sửa lỗi phần mềm, bảo trì định kì, sao lưu, tư vấn.`,
        r`Sửa chữa là khi đã hỏng. Bảo trì là chăm sóc đều đặn để phòng hỏng.`,
        r`Luôn sao lưu dữ liệu trước khi sửa, kiểm tra từ đơn giản đến phức tạp.`,
        r`Nghề cần cả hiểu biết kĩ thuật, sự cẩn thận, trung thực và khả năng tự học.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việc nào sau đây là bảo trì định kì, không phải sửa chữa?`,
      options: [
        r`Sáu tháng một lần, vệ sinh bụi và kiểm tra quạt của các máy đang chạy bình thường`,
        r`Thay bộ nguồn cho máy vừa bị cháy nguồn`,
        r`Cài lại hệ điều hành cho máy không khởi động được`,
        r`Thay màn hình máy tính xách tay bị vỡ`,
      ],
      answer: 0,
      explain: r`Bảo trì làm đều đặn khi máy vẫn chạy tốt, để phòng hỏng hóc. Ba phương án còn lại đều là khắc phục sau khi máy đã hỏng, tức là sửa chữa.`,
    },
    {
      kind: "choice",
      q: r`Khách mang đến một máy tính xách tay bị lỗi hệ điều hành, cần cài lại. Trong máy có nhiều ảnh và tài liệu của khách. Kĩ thuật viên nên làm gì trước tiên?`,
      options: [
        r`Xoá sạch ổ cứng để cài cho nhanh`,
        r`Thay ổ cứng mới`,
        r`Hỏi khách về dữ liệu cần giữ và sao lưu dữ liệu đó`,
        r`Tháo máy để vệ sinh bụi`,
      ],
      answer: 2,
      explain: r`Cài lại hệ điều hành có thể làm mất dữ liệu. Vì vậy phải sao lưu dữ liệu quan trọng trước khi sửa. Dữ liệu của khách thường quý hơn chính chiếc máy.`,
    },
    {
      kind: "tf",
      q: r`Một máy tính ở thư viện trường dạo này khởi động rất lâu và hay hiện cửa sổ quảng cáo lạ. Kĩ thuật viên kiểm tra thì thấy máy bị nhiễm phần mềm độc hại do người dùng cài một chương trình tải từ trang web không rõ nguồn gốc.`,
      statements: [
        {
          text: r`Đây là lỗi phần cứng, phải thay linh kiện mới sửa được.`,
          answer: false,
          explain: r`Nguyên nhân là phần mềm độc hại, tức là lỗi phần mềm. Không có linh kiện nào hỏng nên không cần thay gì.`,
        },
        {
          text: r`Kĩ thuật viên có thể xử lí bằng cách quét và gỡ phần mềm độc hại, cập nhật phần mềm diệt virus.`,
          answer: true,
          explain: r`Lỗi phần mềm được xử lí bằng phần mềm: diệt phần mềm độc hại, gỡ chương trình lạ, cập nhật. Nếu nặng thì sao lưu dữ liệu rồi cài lại hệ điều hành.`,
        },
        {
          text: r`Sửa xong là hết việc, không cần nói gì thêm với thư viện.`,
          answer: false,
          explain: r`Bước cuối của quy trình là dặn người dùng cách tránh lỗi lặp lại. Ở đây là không cài chương trình tải từ nguồn không rõ. Tư vấn cũng là một phần công việc của nghề.`,
        },
        {
          text: r`Hỏi người dùng xem trước khi bị lỗi đã cài hay tải gì giúp tìm ra nguyên nhân nhanh hơn.`,
          answer: true,
          explain: r`Hỏi người dùng là bước đầu tiên của quy trình. Thông tin "vừa cài một chương trình lạ" chỉ ngay hướng kiểm tra phần mềm độc hại.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một máy tính bàn không lên hình. Kĩ thuật viên cắm màn hình của máy đó sang một máy khác đang chạy tốt thì màn hình hiển thị bình thường. Kết luận nào hợp lí?`,
      options: [
        r`Màn hình đã hỏng, cần thay`,
        r`Màn hình không hỏng, nguyên nhân nằm ở thân máy hoặc dây nối với màn hình`,
        r`Chắc chắn máy bị nhiễm virus`,
        r`Cả hai máy đều hỏng`,
      ],
      answer: 1,
      steps: [
        r`Đây là cách đổi thử từng thứ một để khoanh vùng nguyên nhân.`,
        r`Màn hình chạy tốt khi nối với máy khác, vậy màn hình không hỏng.`,
        r`Máy kia vẫn hiển thị bình thường nên máy kia cũng không hỏng.`,
        r`Những thứ chưa được loại trừ: thân máy ban đầu và dây nối nó với màn hình. Chưa có căn cứ nào để nói là do virus.`,
        r`Đáp án: màn hình không hỏng, nguyên nhân nằm ở thân máy hoặc dây nối với màn hình.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong lúc sửa máy, kĩ thuật viên nhìn thấy ảnh và tài liệu riêng của khách. Cách ứng xử nào đúng với đạo đức nghề nghiệp?`,
      options: [
        r`Chép một bản về máy mình để phòng khi khách cần`,
        r`Mở xem cho biết rồi thôi, miễn là không nói với ai`,
        r`Gửi cho đồng nghiệp xem để hỏi ý kiến`,
        r`Không xem, không sao chép ngoài phần cần sao lưu cho việc sửa, và giữ bí mật`,
      ],
      answer: 3,
      explain: r`Trung thực và giữ bí mật dữ liệu của khách là yêu cầu của nghề. Kĩ thuật viên chỉ đụng đến dữ liệu trong phạm vi cần cho việc sửa chữa và đã được khách đồng ý.`,
    },
  ],
};
