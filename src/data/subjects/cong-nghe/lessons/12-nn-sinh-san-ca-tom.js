// Công nghệ 12 (Nông nghiệp), chương 6: Đặc điểm sinh sản của cá và tôm.
const r = String.raw;

export default {
  title: "Đặc điểm sinh sản của cá và tôm",
  goals: [
    r`Trình bày được đặc điểm sinh sản của cá: tuổi thành thục, mùa vụ, kiểu thụ tinh, kiểu trứng.`,
    r`Trình bày được đặc điểm sinh sản và các giai đoạn ấu trùng của tôm.`,
    r`Nêu được các bước cho cá đẻ nhân tạo bằng hormone và tính được số cá bột thu được từ một lần cho đẻ.`,
  ],
  blocks: [
    { type: "heading", text: "Đặc điểm sinh sản của cá" },
    {
      type: "list",
      items: [
        r`Tuổi thành thục khác nhau theo loài: cá rô phi chỉ vài tháng tuổi đã đẻ, còn cá trắm cỏ, cá tra phải nuôi vài năm mới đẻ.`,
        r`Mùa sinh sản: nhiều loài đẻ vào mùa xuân hè hoặc đầu mùa mưa, khi nước ấm lên, mưa nhiều, nước sông dâng và chảy mạnh. Những thay đổi này là tín hiệu kích thích cá đẻ.`,
        r`Thụ tinh ngoài: phần lớn cá đẻ trứng ra nước, cá đực phóng tinh lên trứng, trứng thụ tinh trong nước. Một số ít loài thụ tinh trong và đẻ con, như cá bảy màu.`,
        r`Sức sinh sản lớn: một cá cái có thể đẻ hàng chục nghìn đến hàng trăm nghìn trứng mỗi lần, nhưng ngoài tự nhiên phần lớn trứng và cá con bị chết hoặc bị ăn.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Kiểu trứng", "Đặc điểm", "Ví dụ"],
        rows: [
          ["Trứng trôi", "Trứng trương nước, lơ lửng và trôi theo dòng chảy; cần nước chảy để không chìm xuống đáy", "Cá mè, cá trắm, cá trôi"],
          ["Trứng dính", "Trứng có lớp vỏ dính, bám vào rong, cỏ, rễ cây, giá thể", "Cá chép, cá tra"],
          ["Ấp trứng trong miệng", "Cá mẹ ngậm trứng trong miệng cho đến khi nở, cá con còn nhỏ vẫn chui vào miệng mẹ khi gặp nguy hiểm", "Cá rô phi"],
        ],
      },
    },

    { type: "heading", text: "Cho cá đẻ nhân tạo" },
    {
      type: "text",
      text: r`Nhiều loài cá như cá mè, cá trắm, cá tra không tự đẻ trong ao nước tĩnh, vì thiếu các tín hiệu như dòng chảy, nước lên. Người ta thay các tín hiệu đó bằng cách tiêm hormone sinh sản (kích dục tố), ví dụ HCG, LHRH-a, hoặc dịch chiết tuyến yên (não thuỳ) của cá chép. Hormone làm trứng chín và rụng, cá đẻ đúng thời điểm người nuôi chủ động.`,
    },
    {
      type: "key",
      title: "Các bước cho cá đẻ nhân tạo",
      text: r`Nuôi vỗ cá bố mẹ (cho ăn đủ chất, nước tốt để tuyến sinh dục phát triển), chọn cá đã thành thục, tiêm hormone, cho cá đẻ trong bể có nước chảy hoặc vuốt trứng và tinh trộn với nhau (thụ tinh nhân tạo), rồi ấp trứng trong bình ấp hoặc bể ấp có dòng nước nhẹ cho đến khi nở thành cá bột.`,
    },

    { type: "heading", text: "Đặc điểm sinh sản của tôm" },
    {
      type: "text",
      text: r`Ở đây nói về tôm he, nhóm gồm tôm sú và tôm thẻ chân trắng. Tôm lớn lên nhờ lột xác: tôm bỏ lớp vỏ cũ, hút nước cho thân to ra rồi tạo vỏ mới. Vì vậy tôm lớn theo từng nấc sau mỗi lần lột xác chứ không lớn đều liên tục như cá.`,
    },
    {
      type: "list",
      items: [
        r`Tôm sống và đẻ ở biển. Con cái thường lớn hơn con đực.`,
        r`Khi giao phối (giao vĩ), con đực gắn túi tinh vào cơ quan chứa tinh của con cái. Với tôm sú, việc này xảy ra khi con cái vừa lột xác, vỏ còn mềm.`,
        r`Khi đẻ, con cái phóng trứng ra nước, trứng đi qua túi tinh và được thụ tinh trong nước. Tôm he không ôm trứng; khác với tôm càng xanh, con cái ôm trứng dưới bụng cho đến khi nở.`,
        r`Trứng nở thành ấu trùng, trải qua bốn giai đoạn và lột xác nhiều lần trước khi thành tôm con.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="20" width="64" height="40" rx="6"/><rect x="90" y="20" width="76" height="40" rx="6"/><rect x="188" y="20" width="76" height="40" rx="6"/><rect x="286" y="20" width="70" height="40" rx="6"/><rect x="150" y="110" width="120" height="40" rx="6"/><path d="M68 40 H86 M81 35 L86 40 L81 45"/><path d="M166 40 H184 M179 35 L184 40 L179 45"/><path d="M264 40 H282 M277 35 L282 40 L277 45"/><path d="M321 60 V130 H274 M279 125 L274 130 L279 135"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="36" y="44">Trứng</text><text x="128" y="44">Nauplius</text><text x="226" y="44">Zoea</text><text x="321" y="44">Mysis</text><text x="210" y="134">Postlarvae (PL)</text><text x="128" y="12" font-size="10">sống nhờ noãn hoàng</text><text x="226" y="12" font-size="10">ăn tảo</text><text x="316" y="12" font-size="10">ăn tảo, Artemia</text><text x="210" y="165" font-size="10">giống tôm trưởng thành thu nhỏ</text></g></svg>`,
      caption: "Vòng phát triển của ấu trùng tôm he: nauplius, zoea, mysis, postlarvae.",
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Đặc điểm chính"],
        rows: [
          ["Nauplius", "Rất nhỏ, chưa ăn thức ăn ngoài, sống nhờ noãn hoàng có sẵn"],
          ["Zoea", "Bắt đầu ăn, chủ yếu ăn tảo; rất nhạy cảm với môi trường"],
          ["Mysis", "Thân đã có dạng giống tôm hơn; ăn tảo và động vật phù du như ấu trùng Artemia"],
          ["Postlarvae", "Hình dạng như tôm trưởng thành thu nhỏ; đếm tuổi theo ngày: PL1, PL2... PL12 là 12 ngày sau khi thành postlarvae"],
        ],
      },
    },
    {
      type: "text",
      text: r`Trong trại giống, để tôm mẹ chín trứng nhanh và đẻ đúng lúc, người ta thường cắt bỏ một bên cuống mắt của tôm cái. Cuống mắt có tuyến tiết hormone ức chế sự phát triển của buồng trứng; bỏ bớt tuyến này thì buồng trứng phát triển nhanh hơn.`,
    },

    {
      type: "example",
      q: r`Một trại giống tiêm hormone cho một cá mè cái nặng 4 kg. Giả sử cá đẻ được 100 000 trứng cho mỗi kg khối lượng cá cái, tỉ lệ thụ tinh là 80% và tỉ lệ nở của trứng đã thụ tinh là 75%. Tính số cá bột thu được.`,
      steps: [
        r`Tổng số trứng đẻ ra: $4 \times 100\,000 = 400\,000$ trứng.`,
        r`Số trứng được thụ tinh: $400\,000 \times 80\% = 320\,000$ trứng.`,
        r`Số trứng nở thành cá bột: $320\,000 \times 75\% = 240\,000$ con.`,
        r`Kết luận: thu được khoảng 240 000 cá bột từ một cá cái.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trứng cá mè, cá trắm thuộc loại trứng trôi. Vì vậy khi ấp trứng các loài này cần`,
      options: [
        r`để trứng nằm yên dưới đáy bể.`,
        r`thả rong, cỏ cho trứng bám vào.`,
        r`giữ nước chuyển động nhẹ để trứng luôn lơ lửng.`,
        r`cho cá mẹ ngậm trứng trong miệng.`,
      ],
      answer: 2,
      explain: r`Trứng trôi cần dòng nước để lơ lửng; nằm yên dưới đáy sẽ thiếu oxygen và bị hỏng. Vì vậy người ta ấp trong bình ấp hoặc bể ấp có nước chảy nhẹ. Thả giá thể là cách dành cho trứng dính.`,
    },
    {
      kind: "choice",
      q: r`Ở giai đoạn ấu trùng nào, tôm chưa ăn thức ăn bên ngoài mà sống nhờ noãn hoàng?`,
      options: [r`Postlarvae.`, r`Nauplius.`, r`Mysis.`, r`Zoea.`],
      answer: 1,
      explain: r`Nauplius là giai đoạn đầu tiên ngay sau khi nở, sống nhờ noãn hoàng. Từ zoea tôm bắt đầu ăn tảo, mysis ăn thêm động vật phù du, postlarvae ăn như tôm con.`,
    },
    {
      kind: "choice",
      q: r`Tiêm hormone sinh sản cho cá bố mẹ trong sản xuất giống nhằm mục đích chính là`,
      options: [
        r`làm cá lớn nhanh hơn trước khi đẻ.`,
        r`giúp cá không bị bệnh.`,
        r`biến cá cái thành cá đực.`,
        r`làm trứng chín, rụng và cá đẻ vào đúng thời điểm người nuôi muốn.`,
      ],
      answer: 3,
      explain: r`Hormone thay cho các tín hiệu tự nhiên như dòng chảy, nước lên, giúp cá đẻ trong điều kiện trại giống và theo kế hoạch.`,
    },
    {
      kind: "tf",
      q: r`Các phát biểu sau về sinh sản của cá và tôm đúng hay sai?`,
      statements: [
        {
          text: r`Phần lớn các loài cá nuôi thụ tinh ngoài: trứng và tinh gặp nhau trong nước.`,
          answer: true,
          explain: r`Đây là kiểu thụ tinh phổ biến nhất ở cá. Chỉ một số ít loài như cá bảy màu thụ tinh trong và đẻ con.`,
        },
        {
          text: r`Tôm sú cái ôm trứng dưới bụng cho đến khi trứng nở, giống tôm càng xanh.`,
          answer: false,
          explain: r`Tôm sú (tôm he) đẻ trứng ra nước, không ôm trứng. Tôm càng xanh mới ôm trứng dưới bụng.`,
        },
        {
          text: r`Tôm lớn lên theo từng nấc, sau mỗi lần lột xác.`,
          answer: true,
          explain: r`Vỏ cứng không giãn ra được, nên tôm chỉ tăng kích thước khi lột bỏ vỏ cũ và tạo vỏ mới.`,
        },
        {
          text: r`Cá rô phi cái giữ trứng bằng cách dán trứng lên rong, cỏ.`,
          answer: false,
          explain: r`Cá rô phi cái ấp trứng trong miệng. Dán trứng lên giá thể là đặc điểm của các loài đẻ trứng dính như cá chép.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một trại giống cho 5 cá chép cái đẻ, mỗi con đẻ trung bình 120 000 trứng. Tỉ lệ thụ tinh 80%, tỉ lệ nở 50%. Thu được bao nhiêu nghìn cá bột?`,
      answer: "240",
      steps: [
        r`Tổng số trứng: $5 \times 120\,000 = 600\,000$ trứng.`,
        r`Số trứng thụ tinh: $600\,000 \times 80\% = 480\,000$ trứng.`,
        r`Số cá bột: $480\,000 \times 50\% = 240\,000$ con, tức 240 nghìn con.`,
      ],
    },
  ],
};
