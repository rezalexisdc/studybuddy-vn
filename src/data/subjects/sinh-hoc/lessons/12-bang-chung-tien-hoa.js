// Sinh học 12, chương 5 (Tiến hoá): Các bằng chứng tiến hoá.
const r = String.raw;

const treeFigure = `<svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="2">
<line x1="230" y1="30" x2="280" y2="30"/><line x1="230" y1="70" x2="280" y2="70"/><line x1="230" y1="30" x2="230" y2="70"/>
<line x1="150" y1="50" x2="230" y2="50"/><line x1="150" y1="110" x2="280" y2="110"/><line x1="150" y1="50" x2="150" y2="110"/>
<line x1="60" y1="80" x2="150" y2="80"/><line x1="60" y1="150" x2="280" y2="150"/><line x1="60" y1="80" x2="60" y2="150"/>
<line x1="25" y1="115" x2="60" y2="115"/>
</g>
<g stroke="none"><text x="288" y="34">Loài M</text><text x="288" y="74">Loài N</text><text x="288" y="114">Loài P</text><text x="288" y="154">Loài Q</text>
<text x="4" y="135" font-size="11">Tổ tiên</text><text x="4" y="149" font-size="11">chung</text></g>
</svg>`;

export default {
  title: "Các bằng chứng tiến hoá",
  goals: [
    r`Nêu được các nhóm bằng chứng tiến hoá: hoá thạch, giải phẫu so sánh, tế bào học và sinh học phân tử.`,
    r`Phân biệt được cơ quan tương đồng, cơ quan tương tự và cơ quan thoái hoá qua ví dụ cụ thể.`,
    r`Đọc được bảng số liệu về sai khác amino acid hoặc nucleotide để suy ra loài nào có họ hàng gần hơn.`,
  ],
  blocks: [
    { type: "heading", text: "Bằng chứng tiến hoá là gì?" },
    {
      type: "text",
      text: r`Tiến hoá diễn ra rất chậm, không ai ngồi xem được một loài biến thành loài khác. Vì vậy các nhà khoa học phải dựa vào những "dấu vết" mà quá trình này để lại. Những dấu vết cho thấy các loài sinh vật có chung nguồn gốc và đã biến đổi theo thời gian được gọi là bằng chứng tiến hoá.`,
    },
    {
      type: "list",
      items: [
        r`Bằng chứng trực tiếp: hoá thạch.`,
        r`Bằng chứng gián tiếp: giải phẫu so sánh, tế bào học, sinh học phân tử.`,
      ],
    },
    { type: "heading", text: "Bằng chứng hoá thạch" },
    {
      type: "text",
      text: r`Hoá thạch là di tích của sinh vật sống ở các thời đại trước, được giữ lại trong các lớp đất đá, hổ phách hoặc băng. Đó có thể là bộ xương, vỏ, dấu chân, vết in của lá, hoặc cả cơ thể được bảo quản nguyên vẹn.`,
    },
    {
      type: "text",
      text: r`Tuổi của hoá thạch được xác định nhờ các đồng vị phóng xạ có trong hoá thạch hoặc trong lớp đất đá chứa nó. Khi sắp xếp hoá thạch theo tuổi, ta biết loài nào xuất hiện trước, loài nào xuất hiện sau, loài nào đã tuyệt chủng. Có những hoá thạch mang đặc điểm trung gian giữa hai nhóm sinh vật, cho thấy nhóm này đã phát sinh từ nhóm kia.`,
    },
    {
      type: "key",
      title: "Hoá thạch là bằng chứng trực tiếp",
      text: r`Hoá thạch cho thấy chính các sinh vật đã từng sống trong quá khứ và thứ tự xuất hiện của chúng. Vì thế đây là bằng chứng trực tiếp về lịch sử phát triển của sinh giới. Các bằng chứng còn lại đều là gián tiếp: ta so sánh các loài đang sống rồi suy ra quan hệ họ hàng.`,
    },
    { type: "heading", text: "Bằng chứng giải phẫu so sánh" },
    {
      type: "text",
      text: r`Khi so sánh cấu tạo cơ thể của các loài, ta gặp ba kiểu cơ quan. Điểm mấu chốt để phân biệt là nguồn gốc của cơ quan, không phải hình dạng hay chức năng hiện tại.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Cơ quan tương đồng", "Cơ quan tương tự", "Cơ quan thoái hoá"],
        rows: [
          ["Nguồn gốc", "Cùng nguồn gốc (bắt nguồn từ cùng một cơ quan ở tổ tiên chung)", "Khác nguồn gốc", "Cùng nguồn gốc với một cơ quan phát triển ở loài tổ tiên"],
          ["Chức năng hiện tại", "Có thể rất khác nhau", "Giống nhau", "Đã giảm hoặc không còn chức năng ban đầu"],
          ["Phản ánh", "Tiến hoá phân li, các loài có chung tổ tiên", "Tiến hoá hội tụ (đồng quy): sống trong điều kiện giống nhau nên có hình thái giống nhau", "Các loài có chung tổ tiên"],
          ["Ví dụ", "Tay người, cánh dơi, vây ngực cá voi, chân trước của mèo", "Cánh chim và cánh côn trùng; mang cá và mang tôm", "Ruột thừa, xương cùng ở người; xương đai hông rất nhỏ của cá voi"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chi trước của các loài thú trông rất khác nhau: tay người để cầm nắm, cánh dơi để bay, vây cá voi để bơi. Nhưng bên trong, các xương vẫn sắp xếp theo cùng một trật tự: xương cánh tay, xương cẳng tay, xương cổ tay, xương bàn, xương ngón. Cách giải thích hợp lí nhất là các loài này thừa hưởng kiểu cấu tạo đó từ một tổ tiên chung, sau đó mỗi loài biến đổi theo lối sống riêng.`,
    },
    {
      type: "text",
      text: r`Ở thực vật cũng vậy. Gai xương rồng và tua cuốn của cây đậu Hà Lan đều là lá biến dạng, nên là cơ quan tương đồng. Còn gai hoa hồng do lớp biểu bì của thân tạo ra, nên gai hoa hồng và gai xương rồng chỉ là cơ quan tương tự.`,
    },
    {
      type: "key",
      title: "Cách nhớ nhanh",
      text: r`Tương đồng: cùng gốc, khác việc, chứng tỏ chung tổ tiên. Tương tự: khác gốc, cùng việc, không chứng tỏ họ hàng gần. Thoái hoá: cùng gốc với cơ quan của tổ tiên nhưng nay tiêu giảm, cũng là một dạng cơ quan tương đồng.`,
    },
    { type: "heading", text: "Bằng chứng tế bào học và sinh học phân tử" },
    {
      type: "list",
      items: [
        r`Tế bào học: mọi sinh vật đều được cấu tạo từ tế bào, tế bào chỉ sinh ra từ tế bào có trước. Tế bào của các loài đều có màng sinh chất, tế bào chất và vật chất di truyền.`,
        r`Vật chất di truyền của tế bào ở mọi loài đều là DNA, cấu tạo từ 4 loại nucleotide A, T, G, C.`,
        r`Các loài dùng chung một bảng mã di truyền (trừ một vài ngoại lệ nhỏ).`,
        r`Protein của các loài đều được cấu tạo từ khoảng 20 loại amino acid.`,
      ],
    },
    {
      type: "text",
      text: r`Những điểm giống nhau ở mức cơ bản như vậy rất khó là ngẫu nhiên. Chúng cho thấy toàn bộ sinh giới có chung nguồn gốc.`,
    },
    {
      type: "text",
      text: r`Sinh học phân tử còn cho phép "đo" mức độ họ hàng. Từ khi hai loài tách khỏi tổ tiên chung, đột biến tích luỹ dần trong DNA của mỗi loài. Hai loài tách nhau càng muộn thì càng có ít thời gian tích luỹ sai khác. Vì thế trình tự nucleotide của cùng một gene, hoặc trình tự amino acid của cùng một loại protein, càng giống nhau thì hai loài có họ hàng càng gần.`,
    },
    {
      type: "key",
      title: "Quy tắc đọc bảng sai khác",
      text: r`So sánh cùng một gene hoặc cùng một loại protein ở các loài: số sai khác càng ít (tỉ lệ giống nhau càng cao) thì quan hệ họ hàng càng gần, tức là hai loài tách khỏi tổ tiên chung càng muộn.`,
    },
    {
      type: "example",
      q: r`Người ta so sánh trình tự amino acid của cùng một loại protein ở bốn loài động vật M, N, P, Q. Bảng dưới đây ghi số amino acid sai khác giữa từng cặp loài. Hãy xác định quan hệ họ hàng giữa bốn loài.`,
      table: {
        head: ["Loài", "Loài M", "Loài N", "Loài P", "Loài Q"],
        rows: [
          ["Loài M", "0", "2", "8", "15"],
          ["Loài N", "2", "0", "8", "15"],
          ["Loài P", "8", "8", "0", "15"],
          ["Loài Q", "15", "15", "15", "0"],
        ],
      },
      steps: [
        r`Tìm cặp có số sai khác nhỏ nhất: M và N chỉ khác nhau 2 amino acid. Đây là hai loài có họ hàng gần nhất.`,
        r`Xét loài P: P khác M và khác N đều 8 amino acid, nhiều hơn 2 nhưng ít hơn 15. Vậy P tách khỏi nhánh chung với M và N sớm hơn so với lúc M và N tách nhau.`,
        r`Xét loài Q: Q khác cả ba loài còn lại 15 amino acid, nhiều nhất. Vậy Q tách ra sớm nhất, có họ hàng xa nhất với ba loài kia.`,
        {
          text: r`Kết luận: M và N gần nhau nhất, rồi đến P, xa nhất là Q. Quan hệ này được vẽ thành cây phát sinh như hình.`,
          figure: treeFigure,
        },
      ],
    },
    {
      type: "example",
      q: r`Xếp mỗi cặp sau vào đúng loại: (1) cánh dơi và tay người; (2) cánh chim sẻ và cánh ong; (3) gai xương rồng và tua cuốn của đậu Hà Lan; (4) gai xương rồng và gai hoa hồng. Những cặp nào là bằng chứng về nguồn gốc chung của các loài?`,
      steps: [
        r`Hỏi câu quan trọng nhất cho từng cặp: hai cơ quan có cùng nguồn gốc không?`,
        r`(1) Cánh dơi và tay người đều là chi trước của thú, cùng kiểu sắp xếp xương: cùng nguồn gốc, khác chức năng. Đây là cơ quan tương đồng.`,
        r`(2) Cánh chim là chi trước có xương, cánh ong là nếp gấp của lớp vỏ ngoài (vỏ kitin) ở phần ngực, không có xương: khác nguồn gốc, cùng chức năng bay. Đây là cơ quan tương tự.`,
        r`(3) Gai xương rồng và tua cuốn đậu Hà Lan đều là lá biến dạng: cơ quan tương đồng.`,
        r`(4) Gai xương rồng là lá biến dạng, gai hoa hồng do biểu bì thân tạo thành: khác nguồn gốc, cơ quan tương tự.`,
        r`Kết luận: cặp (1) và (3) là cơ quan tương đồng nên là bằng chứng về nguồn gốc chung. Cặp (2) và (4) là cơ quan tương tự, chỉ phản ánh tiến hoá hội tụ.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Thấy "cùng chức năng" là vội chọn tương đồng. Sai: cùng chức năng mà khác nguồn gốc là tương tự.`,
        r`Cơ quan tương tự không chứng minh hai loài có họ hàng gần. Nó cho thấy môi trường giống nhau có thể chọn lọc ra hình thái giống nhau.`,
        r`Chỉ hoá thạch là bằng chứng trực tiếp. Giải phẫu so sánh, tế bào học, sinh học phân tử đều là gián tiếp.`,
        r`Khi đọc bảng: "số sai khác" càng nhỏ thì càng gần, còn "tỉ lệ giống nhau" càng lớn thì càng gần. Đọc kĩ bảng cho đại lượng nào.`,
        r`Trong đề thi tốt nghiệp, phần này thường hỏi: nhận ra loại bằng chứng, phân loại một cặp cơ quan, hoặc đọc bảng sai khác để sắp xếp quan hệ họ hàng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bằng chứng nào sau đây là bằng chứng tiến hoá trực tiếp?`,
      options: [
        r`Tế bào của mọi loài đều có màng sinh chất.`,
        r`Các loài dùng chung một bảng mã di truyền.`,
        r`Xương của một loài bò sát cổ được tìm thấy trong lớp đá trầm tích.`,
        r`Chi trước của mèo và cánh dơi có kiểu sắp xếp xương giống nhau.`,
      ],
      answer: 2,
      explain: r`Bộ xương trong lớp đá là hoá thạch, tức là di tích của chính sinh vật đã sống trong quá khứ, nên là bằng chứng trực tiếp. Ba phương án còn lại là bằng chứng tế bào học, sinh học phân tử và giải phẫu so sánh, đều là gián tiếp.`,
    },
    {
      kind: "choice",
      q: r`Cặp cơ quan nào sau đây là cơ quan tương tự?`,
      options: [
        r`Mang cá chép và mang tôm.`,
        r`Tay người và vây ngực cá voi.`,
        r`Cánh dơi và chân trước của ngựa.`,
        r`Gai xương rồng và tua cuốn của đậu Hà Lan.`,
      ],
      answer: 0,
      explain: r`Mang cá và mang tôm cùng làm nhiệm vụ trao đổi khí trong nước nhưng có nguồn gốc khác nhau, nên là cơ quan tương tự. Tay người, vây ngực cá voi, cánh dơi, chân trước của ngựa đều là chi trước của thú (tương đồng). Gai xương rồng và tua cuốn đậu Hà Lan đều là lá biến dạng (tương đồng).`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về bằng chứng giải phẫu so sánh.`,
      statements: [
        {
          text: r`Cơ quan tương đồng phản ánh sự tiến hoá phân li từ một tổ tiên chung.`,
          answer: true,
          explain: r`Các cơ quan tương đồng bắt nguồn từ cùng một cơ quan ở tổ tiên, sau đó biến đổi theo các hướng khác nhau ở từng loài.`,
        },
        {
          text: r`Cánh chim và cánh bướm là cơ quan tương đồng vì cùng dùng để bay.`,
          answer: false,
          explain: r`Cùng chức năng nhưng khác nguồn gốc (cánh chim là chi trước có xương, cánh bướm thì không) nên đây là cơ quan tương tự.`,
        },
        {
          text: r`Ruột thừa của người là một ví dụ về cơ quan thoái hoá.`,
          answer: true,
          explain: r`Ruột thừa cùng nguồn gốc với phần manh tràng phát triển ở nhiều loài thú ăn thực vật, nhưng ở người đã tiêu giảm.`,
        },
        {
          text: r`Cơ quan tương tự là bằng chứng cho thấy hai loài mới tách khỏi một tổ tiên chung gần đây.`,
          answer: false,
          explain: r`Cơ quan tương tự có nguồn gốc khác nhau. Chúng giống nhau do các loài chịu sự chọn lọc trong điều kiện sống giống nhau (tiến hoá hội tụ), không cho biết hai loài có họ hàng gần.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`So sánh trình tự amino acid của cùng một chuỗi polypeptide ở loài X với bốn loài khác, người ta được số amino acid sai khác như bảng. Loài nào có quan hệ họ hàng gần với loài X nhất?`,
      table: {
        head: ["Loài so sánh với X", "Loài 1", "Loài 2", "Loài 3", "Loài 4"],
        rows: [["Số amino acid sai khác", "27", "12", "45", "3"]],
      },
      options: [r`Loài 1.`, r`Loài 2.`, r`Loài 3.`, r`Loài 4.`],
      answer: 3,
      explain: r`Số sai khác càng ít thì họ hàng càng gần. Loài 4 chỉ khác loài X 3 amino acid, ít nhất trong bốn loài. Thứ tự từ gần đến xa là: loài 4, loài 2, loài 1, loài 3.`,
    },
    {
      kind: "tf",
      q: r`Một đoạn gồm 15 nucleotide trên mạch mã hoá của cùng một gene ở bốn loài có trình tự như bảng (các vị trí đã được xếp thẳng hàng với nhau).`,
      table: {
        head: ["Loài", "Trình tự (5' đến 3')"],
        rows: [
          ["Loài 1", "ATG CCA GTT AAC GGA"],
          ["Loài 2", "ATG CCA GTT AAC GGT"],
          ["Loài 3", "ATG CCT GTC AAC GGT"],
          ["Loài 4", "ATA CGT GTC TAC GCT"],
        ],
      },
      statements: [
        {
          text: r`Trình tự của loài 2 khác trình tự của loài 1 ở đúng 1 vị trí.`,
          answer: true,
          explain: r`Chỉ khác ở nucleotide cuối cùng: A ở loài 1, T ở loài 2.`,
        },
        {
          text: r`Trình tự của loài 3 khác trình tự của loài 1 ở 2 vị trí.`,
          answer: false,
          explain: r`Khác ở 3 vị trí: vị trí 6 (A thành T), vị trí 9 (T thành C) và vị trí 15 (A thành T).`,
        },
        {
          text: r`Đây là bằng chứng giải phẫu so sánh.`,
          answer: false,
          explain: r`So sánh trình tự nucleotide của gene là bằng chứng sinh học phân tử.`,
        },
        {
          text: r`Theo đoạn trình tự này, loài 4 có họ hàng xa loài 1 nhất.`,
          answer: true,
          steps: [
            r`Đếm số vị trí khác loài 1: loài 2 khác 1 vị trí, loài 3 khác 3 vị trí.`,
            r`Loài 4 khác loài 1 ở các vị trí 3, 5, 6, 9, 10, 14, 15: tất cả 7 vị trí.`,
            r`7 là số sai khác lớn nhất nên loài 4 có họ hàng xa loài 1 nhất.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Khi so sánh một đoạn gene dài 500 cặp nucleotide ở hai loài, người ta thấy có 35 vị trí khác nhau, các vị trí còn lại giống nhau. Tỉ lệ giống nhau của đoạn gene này giữa hai loài là bao nhiêu phần trăm?`,
      answer: "93",
      steps: [
        r`Số vị trí giống nhau: $500 - 35 = 465$.`,
        r`Tỉ lệ giống nhau: $\dfrac{465}{500} = 0{,}93 = 93\%$.`,
        r`Đáp số: 93.`,
      ],
    },
  ],
};
