// GDKTPL 12, Chủ đề 9 (Một số vấn đề cơ bản của luật quốc tế): Các vùng biển theo Luật Biển quốc tế.
const r = String.raw;

// Sơ đồ các vùng biển: mỗi thanh là một vùng, các vạch đứt là mốc tính từ đường cơ sở (không theo tỉ lệ).
const soDoVungBien = r`<svg viewBox="0 0 340 232" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="12" fill="currentColor" stroke="none">
<text x="60" y="13" text-anchor="middle">Đường cơ sở</text>
<text x="110" y="29" text-anchor="middle">12</text>
<text x="160" y="29" text-anchor="middle">24</text>
<text x="300" y="29" text-anchor="middle">200</text>
<g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none">
<line x1="60" y1="18" x2="60" y2="226"/><line x1="110" y1="34" x2="110" y2="226"/><line x1="160" y1="34" x2="160" y2="226"/><line x1="300" y1="34" x2="300" y2="226"/>
</g>
<g stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.22">
<rect x="6" y="56" width="54" height="12"/>
<rect x="60" y="94" width="50" height="12"/>
<rect x="110" y="132" width="50" height="12"/>
<rect x="110" y="170" width="190" height="12"/>
<rect x="60" y="208" width="240" height="12"/>
</g>
<line x1="300" y1="214" x2="336" y2="214" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>
<text x="6" y="50">Nội thuỷ</text>
<text x="64" y="88">Lãnh hải</text>
<text x="114" y="126">Vùng tiếp giáp lãnh hải</text>
<text x="114" y="164">Vùng đặc quyền kinh tế</text>
<text x="64" y="202">Thềm lục địa (đáy biển và lòng đất)</text>
</svg>`;

export default {
  title: "Các vùng biển theo Luật Biển quốc tế",
  goals: [
    r`Kể được tên, chiều rộng và cách xác định năm vùng biển của quốc gia ven biển theo Công ước Luật Biển năm 1982.`,
    r`Phân biệt được chế độ pháp lí của từng vùng: chủ quyền, quyền chủ quyền, quyền tài phán.`,
    r`Xác định được một điểm trên biển thuộc vùng nào và ai được làm gì ở đó.`,
  ],
  blocks: [
    { type: "heading", text: "Công ước Luật Biển năm 1982 và đường cơ sở" },
    {
      type: "text",
      text: r`Công ước của Liên hợp quốc về Luật Biển (viết tắt UNCLOS) được thông qua năm 1982, có hiệu lực từ năm 1994. Việt Nam là thành viên của Công ước. Công ước quy định quốc gia ven biển có năm vùng biển: nội thuỷ, lãnh hải, vùng tiếp giáp lãnh hải, vùng đặc quyền kinh tế và thềm lục địa.`,
    },
    {
      type: "key",
      title: "Đường cơ sở",
      text: r`Đường cơ sở là đường do quốc gia ven biển xác định dọc theo bờ biển, dùng làm mốc để tính chiều rộng lãnh hải và các vùng biển khác. Phía trong đường cơ sở là nội thuỷ, phía ngoài là lãnh hải. Mọi con số 12, 24, 200 hải lí đều tính từ đường này. (1 hải lí bằng 1 852 m.)`,
    },
    {
      type: "figure",
      svg: soDoVungBien,
      caption: r`Các vùng biển của quốc gia ven biển. Số ghi phía trên là khoảng cách tính bằng hải lí kể từ đường cơ sở; hình không vẽ theo tỉ lệ. Thềm lục địa có thể kéo dài quá 200 hải lí nhưng không quá 350 hải lí.`,
    },
    { type: "heading", text: "Năm vùng biển" },
    {
      type: "table",
      table: {
        head: ["Vùng biển", "Phạm vi", "Quyền của quốc gia ven biển", "Tàu thuyền, quốc gia khác"],
        rows: [
          [
            r`Nội thuỷ`,
            r`Vùng nước nằm phía trong đường cơ sở.`,
            r`Chủ quyền hoàn toàn và tuyệt đối, như trên đất liền.`,
            r`Tàu thuyền nước ngoài muốn vào phải được phép.`,
          ],
          [
            r`Lãnh hải`,
            r`Rộng 12 hải lí tính từ đường cơ sở.`,
            r`Chủ quyền hoàn toàn và đầy đủ với vùng nước, vùng trời phía trên, đáy biển và lòng đất dưới đáy biển.`,
            r`Tàu thuyền được quyền đi qua không gây hại.`,
          ],
          [
            r`Vùng tiếp giáp lãnh hải`,
            r`Liền ngoài lãnh hải, rộng 12 hải lí; ranh giới ngoài cách đường cơ sở 24 hải lí.`,
            r`Quyền kiểm soát để ngăn ngừa và trừng trị vi phạm pháp luật về hải quan, thuế, y tế, nhập cư xảy ra trên lãnh thổ hoặc trong lãnh hải.`,
            r`Tự do hàng hải, hàng không.`,
          ],
          [
            r`Vùng đặc quyền kinh tế`,
            r`Liền ngoài lãnh hải, ranh giới ngoài cách đường cơ sở 200 hải lí.`,
            r`Quyền chủ quyền về thăm dò, khai thác, bảo tồn, quản lí tài nguyên (cá, dầu khí...). Quyền tài phán về đảo nhân tạo, công trình trên biển, nghiên cứu khoa học biển, bảo vệ môi trường biển.`,
            r`Tự do hàng hải, tự do hàng không, được đặt dây cáp và ống dẫn ngầm. Muốn đánh bắt, khai thác phải được quốc gia ven biển đồng ý.`,
          ],
          [
            r`Thềm lục địa`,
            r`Đáy biển và lòng đất dưới đáy biển, kéo dài tự nhiên từ đất liền ra ngoài lãnh hải. Ít nhất 200 hải lí, nhiều nhất 350 hải lí tính từ đường cơ sở.`,
            r`Quyền chủ quyền về thăm dò, khai thác tài nguyên của thềm lục địa (dầu khí, khoáng sản, sinh vật sống ở đáy).`,
            r`Được đặt dây cáp, ống dẫn ngầm. Không được thăm dò, khai thác nếu quốc gia ven biển chưa đồng ý.`,
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Ba mức quyền, từ mạnh đến yếu",
      text: r`Chủ quyền: quyền tối cao với lãnh thổ, có ở nội thuỷ và lãnh hải (hai vùng này là lãnh thổ quốc gia). Quyền chủ quyền: quyền riêng về kinh tế, tức là thăm dò, khai thác tài nguyên, có ở vùng đặc quyền kinh tế và thềm lục địa. Quyền tài phán: quyền cho phép, kiểm tra, xử lí một số hoạt động nhất định.`,
    },
    {
      type: "text",
      text: r`Quyền của quốc gia ven biển với thềm lục địa là đặc quyền: dù quốc gia ven biển chưa thăm dò, khai thác thì nước khác cũng không được làm việc đó nếu chưa được đồng ý.`,
    },
    { type: "heading", text: "Quyền đi qua không gây hại trong lãnh hải" },
    {
      type: "list",
      items: [
        r`Tàu thuyền của mọi quốc gia, có biển hay không có biển, đều được đi qua lãnh hải của nước khác mà không phải xin phép, miễn là không gây hại.`,
        r`Đi qua phải liên tục và nhanh chóng; chỉ được dừng, thả neo khi gặp sự cố, bất khả kháng hoặc để cứu người, tàu bị nạn.`,
        r`Không gây hại nghĩa là không làm phương hại đến hoà bình, trật tự, an ninh của quốc gia ven biển. Các việc sau bị coi là gây hại: đe doạ hoặc dùng vũ lực, luyện tập hay diễn tập với vũ khí, thu thập tin tức tình báo, đánh bắt hải sản, cố ý gây ô nhiễm nghiêm trọng, nghiên cứu, đo đạc.`,
        r`Tàu ngầm khi đi qua lãnh hải phải đi nổi trên mặt nước và treo cờ.`,
      ],
    },
    {
      type: "example",
      q: r`Nước A là quốc gia ven biển, không có vùng biển chồng lấn với nước nào. Tàu cá mang cờ nước B thả lưới đánh cá tại một điểm cách đường cơ sở của nước A 150 hải lí mà không có thoả thuận nào với nước A. Tàu B nói rằng họ đang ở ngoài lãnh hải nên được tự do đánh cá. Tàu B đúng hay sai?`,
      steps: [
        r`Xác định vùng biển: 150 hải lí lớn hơn 24 và nhỏ hơn 200, nên điểm này nằm trong vùng đặc quyền kinh tế của nước A.`,
        r`Quy tắc: trong vùng đặc quyền kinh tế, quốc gia ven biển có quyền chủ quyền về thăm dò, khai thác, bảo tồn và quản lí tài nguyên, trong đó có cá. Nước khác chỉ có tự do hàng hải, hàng không, đặt dây cáp và ống dẫn ngầm.`,
        r`Áp dụng: tàu B được đi lại qua vùng này, nhưng đánh cá là khai thác tài nguyên nên phải được nước A đồng ý. Tàu B không có thoả thuận nào.`,
        r`Kết luận: tàu B sai. Việc đánh cá này xâm phạm quyền chủ quyền của nước A trong vùng đặc quyền kinh tế. Lưu ý: không gọi là xâm phạm chủ quyền, vì vùng này không phải lãnh thổ.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`24 và 200 hải lí là tính từ đường cơ sở. Vì vậy vùng tiếp giáp lãnh hải chỉ rộng 12 hải lí, và phần vùng đặc quyền kinh tế nằm ngoài lãnh hải rộng 188 hải lí.`,
        r`"Chủ quyền" chỉ dùng cho nội thuỷ và lãnh hải. Với vùng đặc quyền kinh tế và thềm lục địa phải nói "quyền chủ quyền và quyền tài phán".`,
        r`Biên giới quốc gia trên biển là ranh giới ngoài của lãnh hải (12 hải lí), không phải mốc 200 hải lí.`,
        r`Quyền đi qua không gây hại chỉ có ở lãnh hải và chỉ dành cho tàu thuyền. Vào nội thuỷ phải xin phép. Máy bay không có quyền này ở vùng trời trên lãnh hải.`,
        r`Vùng đặc quyền kinh tế nói về vùng nước (và cả đáy biển bên dưới); thềm lục địa chỉ gồm đáy biển và lòng đất dưới đáy biển.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Công ước Luật Biển năm 1982, lãnh hải của quốc gia ven biển có chiều rộng tối đa là bao nhiêu, tính từ đường cơ sở?`,
      options: [r`200 hải lí.`, r`24 hải lí.`, r`350 hải lí.`, r`12 hải lí.`],
      answer: 3,
      explain: r`Lãnh hải rộng 12 hải lí tính từ đường cơ sở. 24 hải lí là ranh giới ngoài của vùng tiếp giáp lãnh hải, 200 hải lí là ranh giới ngoài của vùng đặc quyền kinh tế, 350 hải lí là giới hạn xa nhất của thềm lục địa.`,
    },
    {
      kind: "choice",
      q: r`Tàu chở hàng của nước C đi từ nước mình sang một nước khác. Trên đường, tàu đi liên tục, không dừng lại, qua một điểm cách đường cơ sở của nước A 8 hải lí và không làm việc gì khác ngoài đi qua. Nhận định nào đúng?`,
      options: [
        r`Tàu đã xâm phạm chủ quyền của nước A vì đi vào lãnh thổ nước A khi chưa xin phép.`,
        r`Tàu đang thực hiện quyền đi qua không gây hại trong lãnh hải của nước A.`,
        r`Tàu đang ở vùng đặc quyền kinh tế của nước A nên được tự do hàng hải.`,
        r`Tàu đang ở nội thuỷ của nước A nên buộc phải được nước A cho phép.`,
      ],
      answer: 1,
      steps: [
        r`Xác định vùng biển: điểm cách đường cơ sở 8 hải lí, phía ngoài đường cơ sở và chưa quá 12 hải lí, nên thuộc lãnh hải của nước A.`,
        r`Quy tắc: trong lãnh hải, tàu thuyền mọi quốc gia được đi qua không gây hại mà không phải xin phép, nếu đi liên tục, nhanh chóng và không làm phương hại đến hoà bình, trật tự, an ninh của quốc gia ven biển.`,
        r`Áp dụng: tàu C chỉ đi qua, liên tục, không dừng, không làm việc gì khác.`,
        r`Kết luận: tàu C đang thực hiện quyền đi qua không gây hại; nước A không được coi đó là xâm phạm chủ quyền.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hải quan nước A phát hiện tàu T vừa bốc hàng lậu lên bờ biển nước A rồi chạy ra khơi. Tàu T bị chặn lại tại điểm cách đường cơ sở của nước A 20 hải lí. Nước A kiểm tra, xử lí tàu T ở điểm này dựa trên quyền nào?`,
      options: [
        r`Quyền kiểm soát trong vùng tiếp giáp lãnh hải.`,
        r`Chủ quyền hoàn toàn và tuyệt đối trong nội thuỷ.`,
        r`Chủ quyền hoàn toàn và đầy đủ trong lãnh hải.`,
        r`Quyền chủ quyền về tài nguyên ở thềm lục địa.`,
      ],
      answer: 0,
      steps: [
        r`Xác định vùng biển: 20 hải lí lớn hơn 12 và nhỏ hơn 24, nên tàu T đang ở vùng tiếp giáp lãnh hải của nước A.`,
        r`Quy tắc: trong vùng tiếp giáp lãnh hải, quốc gia ven biển có quyền kiểm soát để ngăn ngừa và trừng trị các vi phạm pháp luật về hải quan, thuế, y tế, nhập cư đã xảy ra trên lãnh thổ hoặc trong lãnh hải của mình.`,
        r`Áp dụng: tàu T buôn lậu, tức là vi phạm pháp luật hải quan, ngay trên bờ biển nước A.`,
        r`Kết luận: nước A xử lí tàu T dựa trên quyền kiểm soát trong vùng tiếp giáp lãnh hải. Điểm này đã ở ngoài nội thuỷ và lãnh hải, còn quyền về tài nguyên thì không liên quan đến buôn lậu.`,
      ],
    },
    {
      kind: "choice",
      q: r`Vùng biển nào dưới đây thuộc lãnh thổ của quốc gia ven biển?`,
      options: [
        r`Vùng tiếp giáp lãnh hải và vùng đặc quyền kinh tế.`,
        r`Vùng đặc quyền kinh tế và thềm lục địa.`,
        r`Nội thuỷ và lãnh hải.`,
        r`Lãnh hải và vùng tiếp giáp lãnh hải.`,
      ],
      answer: 2,
      explain: r`Chỉ nội thuỷ và lãnh hải là lãnh thổ, nơi quốc gia ven biển có chủ quyền. Vùng tiếp giáp lãnh hải, vùng đặc quyền kinh tế và thềm lục địa nằm ngoài biên giới quốc gia trên biển; ở đó quốc gia ven biển có quyền chủ quyền và quyền tài phán.`,
    },
    {
      kind: "tf",
      q: r`Đọc tình huống sau. H là quốc gia ven biển, không có vùng biển chồng lấn với nước nào; thềm lục địa của H kéo dài tới 200 hải lí. Tại một điểm cách đường cơ sở của H 120 hải lí, công ty G của nước ngoài tự ý đặt giàn khoan thăm dò dầu khí dưới đáy biển. Gần đó, một tàu của nước K đang rải cáp viễn thông ngầm, và một máy bay dân dụng của nước L bay ngang qua bầu trời phía trên.`,
      statements: [
        {
          text: r`Điểm đặt giàn khoan nằm trong lãnh hải của H.`,
          answer: false,
          explain: r`Lãnh hải chỉ rộng 12 hải lí tính từ đường cơ sở. Điểm cách đường cơ sở 120 hải lí nằm trong vùng đặc quyền kinh tế và trên thềm lục địa của H.`,
        },
        {
          text: r`Việc công ty G thăm dò dầu khí khi chưa được H đồng ý đã xâm phạm quyền chủ quyền của H.`,
          answer: true,
          steps: [
            r`Điểm cách đường cơ sở 120 hải lí thuộc vùng đặc quyền kinh tế và thềm lục địa của H.`,
            r`Ở hai vùng này, H có quyền chủ quyền về thăm dò, khai thác tài nguyên, trong đó có dầu khí. Với thềm lục địa, đây là đặc quyền: chưa được H đồng ý thì không ai được thăm dò.`,
            r`G tự ý thăm dò nên đã xâm phạm quyền chủ quyền của H. Nhận định đúng.`,
          ],
        },
        {
          text: r`Tàu của nước K có quyền đặt dây cáp ngầm ở vùng biển này, miễn là tôn trọng các quyền của H theo Công ước Luật Biển 1982.`,
          answer: true,
          explain: r`Trong vùng đặc quyền kinh tế và trên thềm lục địa của nước khác, mọi quốc gia đều được đặt dây cáp và ống dẫn ngầm. Đặt cáp không phải là khai thác tài nguyên. Quốc gia ven biển không được cản trở việc này, nhưng được thoả thuận về tuyến đặt ống dẫn và đặt điều kiện với cáp đi vào lãnh thổ, lãnh hải của mình.`,
        },
        {
          text: r`Máy bay của nước L đã xâm phạm chủ quyền vùng trời của H.`,
          answer: false,
          explain: r`Vùng trời thuộc chủ quyền của H chỉ gồm khoảng không trên đất liền, nội thuỷ và lãnh hải. Phía trên vùng đặc quyền kinh tế, các nước được tự do hàng không.`,
        },
      ],
    },
  ],
};
