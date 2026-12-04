// GDKTPL 12, Chủ đề 9 (Một số vấn đề cơ bản của luật quốc tế): Những vấn đề chung về pháp luật quốc tế.
const r = String.raw;

export default {
  title: "Những vấn đề chung về pháp luật quốc tế",
  goals: [
    r`Nêu được khái niệm, vai trò của pháp luật quốc tế.`,
    r`Kể tên và nhận ra được bảy nguyên tắc cơ bản của pháp luật quốc tế trong một tình huống cụ thể.`,
    r`Giải thích được mối quan hệ giữa pháp luật quốc tế và pháp luật quốc gia.`,
  ],
  blocks: [
    { type: "heading", text: "Pháp luật quốc tế là gì?" },
    {
      type: "text",
      text: r`Trong một nước, Nhà nước ban hành pháp luật và buộc mọi người tuân theo. Giữa các nước với nhau thì không có "nhà nước chung" nào đứng trên. Vì vậy các quốc gia phải tự ngồi lại, thoả thuận ra những quy tắc chung. Những quy tắc đó là pháp luật quốc tế.`,
    },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Pháp luật quốc tế là hệ thống các nguyên tắc và quy phạm pháp luật do các quốc gia và các chủ thể khác của pháp luật quốc tế thoả thuận xây dựng nên, trên cơ sở tự nguyện và bình đẳng, để điều chỉnh các quan hệ giữa họ với nhau trong mọi lĩnh vực của đời sống quốc tế.`,
    },
    {
      type: "list",
      items: [
        r`Chủ thể: trước hết là các quốc gia; ngoài ra có các tổ chức quốc tế liên chính phủ (Liên hợp quốc, ASEAN, WTO...) và các dân tộc đang đấu tranh giành quyền tự quyết.`,
        r`Cách hình thành: do các chủ thể thoả thuận, không ai áp đặt cho ai. Hình thức chủ yếu là điều ước quốc tế (hiệp định, công ước, hiến chương...) và tập quán quốc tế.`,
        r`Cách bảo đảm thực hiện: chính các chủ thể tự nguyện thực hiện; khi có vi phạm thì các chủ thể dùng những biện pháp mà pháp luật quốc tế cho phép.`,
      ],
    },
    { type: "heading", text: "Vai trò của pháp luật quốc tế" },
    {
      type: "list",
      items: [
        r`Điều chỉnh quan hệ giữa các quốc gia và các chủ thể khác, tạo cơ sở để các nước thiết lập quan hệ ngoại giao, hữu nghị và hợp tác trong chính trị, kinh tế, thương mại, khoa học, văn hoá, môi trường...`,
        r`Là cơ sở để giữ gìn hoà bình, an ninh quốc tế, bảo vệ quyền con người và giải quyết tranh chấp giữa các nước một cách hoà bình.`,
        r`Bảo vệ quyền và lợi ích chính đáng của mỗi quốc gia, nhất là các nước nhỏ, trước sự áp đặt của nước khác.`,
      ],
    },
    { type: "heading", text: "Bảy nguyên tắc cơ bản" },
    {
      type: "text",
      text: r`Đây là những nguyên tắc nền tảng, bắt buộc với mọi quốc gia, được ghi trong Hiến chương Liên hợp quốc và Tuyên bố năm 1970 của Đại hội đồng Liên hợp quốc về các nguyên tắc của luật quốc tế. Mọi điều ước, mọi hành vi của quốc gia đều không được trái với chúng.`,
    },
    {
      type: "table",
      table: {
        head: ["Nguyên tắc", "Nội dung chính", "Hành vi vi phạm (ví dụ)"],
        rows: [
          [
            r`1. Cấm dùng vũ lực hoặc đe doạ dùng vũ lực`,
            r`Không xâm lược, không dùng lực lượng vũ trang hay doạ dùng để chống lại nước khác.`,
            r`Đưa quân chiếm đất nước láng giềng; doạ nổ súng để ép nước khác nhượng bộ.`,
          ],
          [
            r`2. Giải quyết tranh chấp quốc tế bằng biện pháp hoà bình`,
            r`Tranh chấp phải được giải quyết bằng đàm phán, trung gian, hoà giải, trọng tài, toà án quốc tế...`,
            r`Từ chối mọi biện pháp hoà bình, tìm cách giải quyết bằng sức mạnh.`,
          ],
          [
            r`3. Không can thiệp vào công việc nội bộ của quốc gia khác`,
            r`Mỗi nước tự quyết định chế độ chính trị, kinh tế, xã hội của mình.`,
            r`Tài trợ, trang bị vũ khí cho một nhóm nhằm lật đổ chính phủ nước khác.`,
          ],
          [
            r`4. Các quốc gia có nghĩa vụ hợp tác với nhau`,
            r`Hợp tác để giữ gìn hoà bình, phát triển kinh tế, giải quyết vấn đề chung (dịch bệnh, môi trường...).`,
            r`Cố tình che giấu thông tin về dịch bệnh nguy hiểm đang lây qua biên giới.`,
          ],
          [
            r`5. Quyền bình đẳng và tự quyết của các dân tộc`,
            r`Mỗi dân tộc tự chọn con đường phát triển, không bị nước ngoài áp đặt, đô hộ.`,
            r`Duy trì chế độ thuộc địa, ngăn một dân tộc lập quốc gia độc lập.`,
          ],
          [
            r`6. Bình đẳng về chủ quyền giữa các quốc gia`,
            r`Nước lớn hay nhỏ, giàu hay nghèo đều bình đẳng về quyền và nghĩa vụ, đều được tôn trọng độc lập, toàn vẹn lãnh thổ.`,
            r`Ép nước nhỏ kí hiệp định bất bình đẳng.`,
          ],
          [
            r`7. Tận tâm, thiện chí thực hiện cam kết quốc tế`,
            r`Đã cam kết thì phải làm đầy đủ, trung thực; không lấy luật trong nước làm lí do để không thực hiện.`,
            r`Đã phê chuẩn hiệp định nhưng không làm theo.`,
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Ngoại lệ của nguyên tắc cấm dùng vũ lực",
      text: r`Hiến chương Liên hợp quốc chỉ cho phép dùng vũ lực trong hai trường hợp: quốc gia tự vệ khi bị tấn công vũ trang, và hành động theo quyết định của Hội đồng Bảo an Liên hợp quốc để giữ gìn hoà bình, an ninh quốc tế.`,
    },
    { type: "heading", text: "Quan hệ giữa pháp luật quốc tế và pháp luật quốc gia" },
    {
      type: "text",
      text: r`Đây là hai hệ thống pháp luật độc lập nhưng tác động qua lại, không hệ thống nào "đứng trên" một cách tuyệt đối.`,
    },
    {
      type: "list",
      items: [
        r`Pháp luật quốc gia ảnh hưởng đến pháp luật quốc tế: mỗi nước tham gia đàm phán điều ước dựa trên lợi ích và pháp luật của mình. Những quy định tiến bộ của các nước là nguồn để hình thành và phát triển pháp luật quốc tế.`,
        r`Pháp luật quốc tế tác động trở lại pháp luật quốc gia: khi đã là thành viên của điều ước, quốc gia phải sửa đổi, bổ sung hoặc ban hành luật mới cho phù hợp với cam kết. Nhờ đó pháp luật quốc gia tiến bộ, hoàn thiện hơn.`,
      ],
    },
    {
      type: "key",
      title: "Một câu để nhớ",
      text: r`Pháp luật quốc gia là cơ sở để xây dựng pháp luật quốc tế. Pháp luật quốc tế thúc đẩy pháp luật quốc gia phát triển, hoàn thiện.`,
    },
    {
      type: "example",
      q: r`Nước A và nước B kí hiệp định, trong đó A cam kết không cấm nhập khẩu trái cây của B. Hai nước đều đã phê chuẩn. Một năm sau, Quốc hội nước A thông qua luật cấm nhập trái cây của B để bảo vệ nông dân trong nước. Khi B phản đối, A trả lời: "Chúng tôi chỉ làm theo luật của nước mình". Nước A đã vi phạm nguyên tắc nào?`,
      steps: [
        r`Việc đã xảy ra: A tự nguyện kí và phê chuẩn hiệp định với B, sau đó ban hành luật trái với điều mình đã cam kết.`,
        r`Nguyên tắc liên quan: tận tâm, thiện chí thực hiện cam kết quốc tế. Quốc gia phải thực hiện đầy đủ điều ước mình là thành viên và không được viện dẫn pháp luật trong nước để từ chối.`,
        r`Áp dụng: lí do "làm theo luật của nước mình" không được chấp nhận. Lẽ ra A phải giữ cho luật trong nước phù hợp với hiệp định, hoặc đàm phán lại với B.`,
        r`Kết luận: nước A vi phạm nguyên tắc tận tâm, thiện chí thực hiện cam kết quốc tế. Tình huống cũng cho thấy pháp luật quốc tế đòi hỏi pháp luật quốc gia phải điều chỉnh cho phù hợp.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Chỉ đe doạ, chưa nổ súng cũng đã vi phạm: nguyên tắc cấm cả việc đe doạ dùng vũ lực.`,
        r`Pháp luật quốc tế không do một cơ quan nào đứng trên các nước ban hành. Liên hợp quốc không phải là "nhà nước của thế giới".`,
        r`Không can thiệp vào công việc nội bộ khác với nghĩa vụ hợp tác: giúp đỡ theo đề nghị của nước sở tại là hợp tác; áp đặt, tác động để thay đổi chế độ của nước khác là can thiệp.`,
        r`Tự vệ khi bị tấn công vũ trang không vi phạm nguyên tắc cấm dùng vũ lực.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Pháp luật quốc tế được hình thành bằng cách nào?`,
      options: [
        r`Do Liên hợp quốc ban hành và buộc tất cả các nước thực hiện.`,
        r`Do các quốc gia và các chủ thể khác thoả thuận xây dựng trên cơ sở tự nguyện, bình đẳng.`,
        r`Do các nước lớn soạn ra rồi các nước nhỏ thực hiện theo.`,
        r`Do cơ quan lập pháp của từng nước ban hành riêng cho nước mình.`,
      ],
      answer: 1,
      explain: r`Giữa các quốc gia không có cơ quan lập pháp chung đứng trên. Pháp luật quốc tế là kết quả thoả thuận tự nguyện, bình đẳng giữa các quốc gia và các chủ thể khác. Luật do từng nước tự ban hành cho mình là pháp luật quốc gia.`,
    },
    {
      kind: "choice",
      q: r`Nước A và nước B có chung một con sông. Cho rằng B lấy quá nhiều nước, A đưa quân đội vượt biên giới, chiếm vùng đất có đập nước của B. Hành vi của nước A trực tiếp vi phạm nguyên tắc nào của pháp luật quốc tế?`,
      options: [
        r`Các quốc gia có nghĩa vụ hợp tác với nhau.`,
        r`Quyền bình đẳng và tự quyết của các dân tộc.`,
        r`Tận tâm, thiện chí thực hiện cam kết quốc tế.`,
        r`Cấm dùng vũ lực hoặc đe doạ dùng vũ lực trong quan hệ quốc tế.`,
      ],
      answer: 3,
      steps: [
        r`Việc đã xảy ra: A dùng quân đội vượt biên giới và chiếm một phần lãnh thổ của B.`,
        r`Quy tắc: pháp luật quốc tế cấm các quốc gia dùng vũ lực chống lại toàn vẹn lãnh thổ của nước khác. Ngoại lệ chỉ có tự vệ khi bị tấn công vũ trang và hành động theo quyết định của Hội đồng Bảo an.`,
        r`Áp dụng: A không bị tấn công vũ trang, cũng không có quyết định nào của Hội đồng Bảo an. Tranh chấp về nước sông không phải lí do để dùng quân đội.`,
        r`Kết luận: A vi phạm nguyên tắc cấm dùng vũ lực hoặc đe doạ dùng vũ lực.`,
      ],
    },
    {
      kind: "choice",
      q: r`Sau khi trở thành thành viên của một công ước quốc tế về quyền trẻ em, nước M sửa luật trong nước để nâng mức bảo vệ trẻ em cho phù hợp với công ước. Việc làm này thể hiện điều gì?`,
      options: [
        r`Pháp luật quốc tế tác động, thúc đẩy pháp luật quốc gia hoàn thiện.`,
        r`Pháp luật quốc gia là cơ sở hình thành pháp luật quốc tế.`,
        r`Pháp luật quốc tế thay thế hoàn toàn pháp luật quốc gia.`,
        r`Nước M bị can thiệp vào công việc nội bộ.`,
      ],
      answer: 0,
      steps: [
        r`Việc đã xảy ra: M tự nguyện tham gia công ước, rồi sửa luật của mình theo công ước.`,
        r`Quy tắc: khi là thành viên của điều ước, quốc gia phải thực hiện cam kết, trong đó có việc sửa đổi, bổ sung luật trong nước cho phù hợp.`,
        r`Áp dụng: đây là chiều tác động từ pháp luật quốc tế đến pháp luật quốc gia. Luật của M vẫn do M ban hành nên không bị "thay thế"; M tự nguyện tham gia nên không phải bị can thiệp.`,
        r`Kết luận: pháp luật quốc tế tác động, thúc đẩy pháp luật quốc gia hoàn thiện.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chính phủ nước X bí mật cấp tiền và vũ khí cho một nhóm vũ trang ở nước Y để nhóm này lật đổ chính phủ hợp pháp của nước Y. Nước X đã vi phạm nguyên tắc nào?`,
      options: [
        r`Các quốc gia có nghĩa vụ hợp tác với nhau.`,
        r`Tận tâm, thiện chí thực hiện cam kết quốc tế.`,
        r`Không can thiệp vào công việc nội bộ của quốc gia khác.`,
        r`Giải quyết tranh chấp quốc tế bằng biện pháp hoà bình.`,
      ],
      answer: 2,
      explain: r`Ai cầm quyền, chế độ chính trị ra sao là công việc nội bộ của nước Y. Nước X giúp một nhóm lật đổ chính phủ nước Y là can thiệp vào công việc đó. Tình huống không nói đến một tranh chấp hay một cam kết nào giữa X và Y.`,
    },
    {
      kind: "tf",
      q: r`Đọc tình huống sau. Hai nước P và Q tranh chấp một đoạn biên giới. Nước P đề nghị đàm phán. Nước Q từ chối, điều tàu chiến đến sát khu vực tranh chấp và tuyên bố sẽ nổ súng nếu P không rút đi. Về sau, nhờ một nước thứ ba đứng ra hoà giải, hai nước kí hiệp định phân định biên giới và cùng phê chuẩn. Tuy vậy, Q không rút lực lượng khỏi khu vực mà hiệp định xác định thuộc về P.`,
      statements: [
        {
          text: r`Đề nghị đàm phán của nước P phù hợp với nguyên tắc giải quyết tranh chấp quốc tế bằng biện pháp hoà bình.`,
          answer: true,
          explain: r`Đàm phán là biện pháp hoà bình đầu tiên và phổ biến nhất để giải quyết tranh chấp giữa các nước.`,
        },
        {
          text: r`Nước Q mới tuyên bố sẽ nổ súng chứ chưa nổ súng nên chưa vi phạm nguyên tắc nào của pháp luật quốc tế.`,
          answer: false,
          explain: r`Nguyên tắc cấm cả việc đe doạ dùng vũ lực. Điều tàu chiến đến và doạ nổ súng để ép nước khác đã là vi phạm.`,
        },
        {
          text: r`Việc hai nước nhờ nước thứ ba hoà giải là một biện pháp hoà bình để giải quyết tranh chấp.`,
          answer: true,
          explain: r`Trung gian, hoà giải cùng với đàm phán, trọng tài, toà án quốc tế đều là biện pháp hoà bình.`,
        },
        {
          text: r`Vì là quốc gia có chủ quyền nên nước Q có quyền không thực hiện hiệp định mà mình đã phê chuẩn.`,
          answer: false,
          explain: r`Q đã tự nguyện kí và phê chuẩn thì phải thực hiện đầy đủ theo nguyên tắc tận tâm, thiện chí thực hiện cam kết quốc tế. Chủ quyền không phải lí do để nuốt lời.`,
        },
      ],
    },
  ],
};
