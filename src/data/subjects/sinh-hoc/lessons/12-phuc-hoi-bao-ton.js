// Sinh học 12, chương 8 (Sinh thái học phục hồi, bảo tồn và phát triển bền vững): Sinh thái học phục hồi và bảo tồn.
const r = String.raw;

const recoveryGraph = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="40" y1="180" x2="345" y2="180" stroke-width="1.5"/>
<line x1="40" y1="180" x2="40" y2="15" stroke-width="1.5"/>
<text x="195" y="205" stroke="none" text-anchor="middle">Thời gian</text>
<text x="18" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 18 100)">Độ đa dạng sinh học</text>
<line x1="110" y1="180" x2="110" y2="30" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.6"/>
<line x1="170" y1="180" x2="170" y2="30" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.6"/>
<polyline fill="none" stroke-width="2" points="40,50 110,50 150,145 170,150"/>
<polyline fill="none" stroke-width="2" points="170,150 210,110 250,80 290,63 335,56"/>
<polyline fill="none" stroke-width="2" stroke-dasharray="6 4" points="170,150 210,143 250,133 290,121 335,108"/>
<g stroke="none"><text x="75" y="42" text-anchor="middle">Ban đầu</text><text x="140" y="24" text-anchor="middle">Bị tác động</text><text x="330" y="46" text-anchor="end">Có biện pháp phục hồi</text><text x="330" y="138" text-anchor="end">Để tự phục hồi</text></g>
</svg>`;

export default {
  title: "Sinh thái học phục hồi và bảo tồn",
  goals: [
    r`Nêu được sinh thái học phục hồi và sinh thái học bảo tồn là gì, và các biện pháp chính của mỗi lĩnh vực.`,
    r`Giải thích được các nguyên nhân làm suy giảm đa dạng sinh học.`,
    r`Phân biệt được bảo tồn nguyên vị và bảo tồn chuyển vị qua các ví dụ.`,
    r`Phân tích được một tình huống thực tế để đề xuất cách phục hồi hoặc bảo tồn.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần phục hồi và bảo tồn?" },
    {
      type: "text",
      text: r`Hệ sinh thái cho con người thức ăn, nước sạch, không khí trong lành, thuốc chữa bệnh, và che chắn trước lũ lụt, bão, xói mòn. Một hệ sinh thái càng đa dạng thì càng ổn định trước những biến động.`,
    },
    {
      type: "text",
      text: r`Hoạt động của con người đang làm nhiều hệ sinh thái suy thoái và nhiều loài biến mất nhanh hơn mức tự nhiên. Hai lĩnh vực của sinh thái học ứng dụng ra đời để đối phó: sinh thái học bảo tồn (giữ lấy những gì còn lại) và sinh thái học phục hồi (sửa lại những gì đã hỏng).`,
    },
    {
      type: "key",
      title: "Ba cấp độ của đa dạng sinh học",
      text: r`Đa dạng sinh học gồm đa dạng di truyền (sự khác nhau về gene trong mỗi loài), đa dạng loài (số loài và độ phong phú của từng loài) và đa dạng hệ sinh thái. Bảo tồn phải giữ cả ba cấp độ.`,
    },
    { type: "heading", text: "Vì sao đa dạng sinh học suy giảm?" },
    {
      type: "list",
      items: [
        r`Mất nơi ở và nơi ở bị chia cắt: phá rừng, lấp đất ngập nước, làm đường, xây đô thị. Nơi ở bị chia nhỏ khiến quần thể bị tách thành các nhóm nhỏ, cô lập.`,
        r`Khai thác quá mức: săn bắt, đánh cá, khai thác gỗ nhanh hơn tốc độ sinh sản của loài.`,
        r`Ô nhiễm môi trường: thuốc trừ sâu, nước thải, rác thải nhựa, tràn dầu.`,
        r`Loài ngoại lai xâm hại: loài từ nơi khác đến, sinh sản nhanh, thiếu thiên địch, lấn át loài bản địa. Ở Việt Nam có ốc bươu vàng, cây mai dương, rùa tai đỏ.`,
        r`Biến đổi khí hậu: nhiệt độ tăng, nước biển dâng, thời tiết cực đoan làm đổi điều kiện sống nhanh hơn khả năng thích nghi của nhiều loài.`,
      ],
    },
    {
      type: "text",
      text: r`Quần thể càng nhỏ thì càng dễ tuyệt chủng. Số cá thể ít làm tăng giao phối gần và phiêu bạt di truyền, khiến đa dạng di truyền giảm, sức sống và khả năng thích nghi giảm theo. Một trận dịch hay một mùa khô hạn cũng đủ xoá sổ quần thể.`,
    },
    { type: "heading", text: "Sinh thái học bảo tồn" },
    {
      type: "key",
      title: "Sinh thái học bảo tồn",
      text: r`Sinh thái học bảo tồn là lĩnh vực vận dụng hiểu biết về sinh thái học để bảo vệ và duy trì đa dạng sinh học: giữ cho các loài không bị tuyệt chủng, giữ nơi ở của chúng và giữ các hệ sinh thái tự nhiên.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Bảo tồn nguyên vị (tại chỗ)", "Bảo tồn chuyển vị (ngoài nơi sống tự nhiên)"],
        rows: [
          ["Cách làm", "Bảo vệ loài ngay trong môi trường sống tự nhiên của nó", "Đưa loài ra khỏi nơi sống tự nhiên để nuôi, trồng, lưu giữ"],
          ["Ví dụ", "Vườn quốc gia, khu bảo tồn thiên nhiên, khu bảo tồn biển", "Vườn thú, vườn thực vật, trung tâm cứu hộ, ngân hàng gene, ngân hàng hạt giống"],
          ["Điểm mạnh", "Giữ được cả loài, nơi ở và các mối quan hệ sinh thái; loài tiếp tục thích nghi, tiến hoá", "Cứu được loài khi nơi ở đã mất hoặc quần thể quá nhỏ; nhân nuôi để thả lại tự nhiên"],
          ["Hạn chế", "Cần diện tích lớn, khó kiểm soát săn bắt và lấn chiếm", "Tốn kém, giữ được ít cá thể, loài dễ mất tập tính hoang dã"],
        ],
      },
    },
    {
      type: "text",
      text: r`Bảo tồn nguyên vị được ưu tiên, vì giữ một loài cũng phải giữ nơi nó sống. Bảo tồn chuyển vị là biện pháp bổ sung khi loài không thể tồn tại an toàn ngoài tự nhiên. Việt Nam có nhiều vườn quốc gia như Cúc Phương, Cát Tiên, Tràm Chim; ngoài ra còn có các trung tâm cứu hộ động vật hoang dã và ngân hàng gene cây trồng.`,
    },
    {
      type: "list",
      items: [
        r`Các biện pháp đi kèm: xây dựng và thực thi luật (cấm săn bắt, buôn bán loài nguy cấp), lập danh sách các loài cần bảo vệ (Sách Đỏ), kiểm soát loài ngoại lai.`,
        r`Tạo hành lang nối các mảnh nơi ở bị chia cắt để các cá thể di chuyển và giao phối với nhau.`,
        r`Giáo dục, tuyên truyền và giúp người dân quanh khu bảo tồn có sinh kế không phụ thuộc vào khai thác rừng.`,
      ],
    },
    {
      type: "example",
      q: r`Một khu rừng bị một con đường lớn cắt thành hai mảnh. Mảnh phía bắc còn 12 cá thể vượn, mảnh phía nam còn 9 cá thể; vượn không vượt qua được con đường. Hãy phân tích nguy cơ với loài vượn ở đây và đề xuất biện pháp bảo tồn.`,
      steps: [
        r`Xác định vấn đề: nơi ở bị chia cắt, một quần thể 21 cá thể bị tách thành hai quần thể rất nhỏ và cô lập (12 và 9 cá thể).`,
        r`Nguy cơ di truyền: quần thể nhỏ thì giao phối gần tăng và phiêu bạt di truyền mạnh, đa dạng di truyền giảm, sức sống và khả năng sinh sản giảm.`,
        r`Nguy cơ ngẫu nhiên: với chỉ khoảng mười cá thể, một đợt bệnh, cháy rừng hoặc lệch tỉ lệ giới tính cũng có thể làm quần thể biến mất.`,
        r`Biện pháp ưu tiên là bảo tồn nguyên vị: bảo vệ nghiêm ngặt cả hai mảnh rừng, và làm hành lang nối hai mảnh (trồng dải cây, làm cầu tán cây qua đường) để vượn qua lại, trao đổi gene.`,
        r`Biện pháp bổ sung là bảo tồn chuyển vị: nếu số lượng tiếp tục giảm thì nhân nuôi ở trung tâm cứu hộ rồi thả lại.`,
        r`Kết luận: nối lại nơi ở để hai nhóm nhỏ thành một quần thể lớn hơn là việc quan trọng nhất; nhân nuôi chỉ là giải pháp hỗ trợ.`,
      ],
    },
    { type: "heading", text: "Sinh thái học phục hồi" },
    {
      type: "key",
      title: "Sinh thái học phục hồi",
      text: r`Sinh thái học phục hồi là lĩnh vực vận dụng các nguyên lí sinh thái học để đưa một hệ sinh thái đã bị suy thoái hoặc bị phá huỷ trở về gần nhất với trạng thái tự nhiên ban đầu.`,
    },
    {
      type: "text",
      text: r`Một hệ sinh thái bị tác động nhẹ có thể tự phục hồi qua diễn thế sinh thái. Nhưng nếu bị tàn phá nặng (đất mất lớp màu, nguồn giống không còn, chất độc tồn lưu) thì tự phục hồi rất chậm hoặc không thể. Khi đó con người cần can thiệp để quá trình này diễn ra nhanh hơn.`,
    },
    {
      type: "figure",
      svg: recoveryGraph,
      caption: r`Sau khi bị tác động, hệ sinh thái có thể tự phục hồi (nét đứt) nhưng chậm. Các biện pháp phục hồi (nét liền) giúp nó trở về gần trạng thái ban đầu nhanh hơn.`,
    },
    {
      type: "list",
      items: [
        r`Loại bỏ nguyên nhân gây suy thoái trước tiên: ngừng xả thải, ngừng chặt phá, ngừng khai thác.`,
        r`Cải tạo môi trường bằng sinh vật: dùng vi sinh vật, nấm, thực vật để phân giải hoặc hấp thụ chất độc. Ví dụ dùng vi khuẩn phân giải dầu ở vùng biển bị tràn dầu, trồng cây có khả năng hấp thụ kim loại nặng trên đất ô nhiễm.`,
        r`Bổ sung sinh vật hoặc yếu tố còn thiếu cho hệ sinh thái: trồng cây họ Đậu để tăng nitrogen cho đất nghèo, trồng lại các loài cây bản địa, thả lại các loài động vật đã mất.`,
        r`Tạo điều kiện cho diễn thế tự nhiên: khoanh nuôi, bảo vệ để rừng tự tái sinh.`,
      ],
    },
    {
      type: "text",
      text: r`Ở Việt Nam, nhiều diện tích rừng ngập mặn ven biển đã được trồng lại, tiêu biểu là rừng ngập mặn Cần Giờ. Rừng trở lại kéo theo tôm, cua, cá, chim trở lại, đồng thời chắn sóng và giữ đất cho vùng ven biển.`,
    },
    {
      type: "example",
      q: r`Với mỗi việc làm sau, hãy cho biết đó là bảo tồn nguyên vị, bảo tồn chuyển vị hay phục hồi hệ sinh thái: (1) lập khu bảo tồn biển để bảo vệ rạn san hô còn tốt; (2) lưu giữ hạt của các giống lúa địa phương trong kho lạnh; (3) trồng cây bản địa trên bãi thải của một mỏ than đã đóng cửa; (4) nuôi sinh sản một loài rùa quý trong trung tâm cứu hộ.`,
      steps: [
        r`Câu hỏi cần tự đặt ra: đối tượng đang còn tốt và được giữ tại chỗ, được đưa đi nơi khác, hay đã hỏng và đang được sửa lại?`,
        r`(1) Rạn san hô còn tốt, được bảo vệ ngay tại nơi nó sống: bảo tồn nguyên vị.`,
        r`(2) Hạt giống được đưa khỏi đồng ruộng vào kho lạnh: bảo tồn chuyển vị (ngân hàng hạt giống, giữ đa dạng di truyền).`,
        r`(3) Bãi thải mỏ là hệ sinh thái đã bị phá huỷ, trồng cây bản địa để nó hồi lại: phục hồi hệ sinh thái.`,
        r`(4) Rùa được nuôi ngoài nơi sống tự nhiên: bảo tồn chuyển vị.`,
        r`Kết luận: (1) nguyên vị; (2) và (4) chuyển vị; (3) phục hồi.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Bảo tồn là giữ thứ đang còn. Phục hồi là sửa thứ đã suy thoái. Hai việc thường đi cùng nhau nhưng không phải là một.`,
        r`Vườn quốc gia là bảo tồn nguyên vị. Vườn thú, vườn thực vật, ngân hàng gene là bảo tồn chuyển vị.`,
        r`Không phải loài nhập từ nơi khác nào cũng là loài xâm hại. Loài ngoại lai xâm hại là loài lan rộng mất kiểm soát và gây hại cho loài bản địa, hệ sinh thái hoặc sản xuất.`,
        r`Phục hồi không chỉ là trồng thật nhiều cây. Trồng một loài cây ngoại lai trên diện rộng không trả lại được hệ sinh thái ban đầu.`,
        r`Trong đề thi tốt nghiệp, phần này thường hỏi nhận biết biện pháp qua ví dụ, hoặc cho một tình huống, một bảng số liệu về khu vực được phục hồi để nhận xét đúng sai.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đa dạng sinh học được xem xét ở ba cấp độ là`,
      options: [
        r`đa dạng di truyền, đa dạng loài và đa dạng hệ sinh thái.`,
        r`đa dạng cá thể, đa dạng quần thể và đa dạng quần xã.`,
        r`đa dạng thực vật, đa dạng động vật và đa dạng vi sinh vật.`,
        r`đa dạng trên cạn, đa dạng nước ngọt và đa dạng biển.`,
      ],
      answer: 0,
      explain: r`Ba cấp độ của đa dạng sinh học là đa dạng di truyền (gene), đa dạng loài và đa dạng hệ sinh thái.`,
    },
    {
      kind: "choice",
      q: r`Việc làm nào sau đây là bảo tồn nguyên vị?`,
      options: [
        r`Lưu giữ hạt giống cây rừng quý trong ngân hàng hạt giống.`,
        r`Nuôi hổ trong vườn thú để cho sinh sản.`,
        r`Thành lập vườn quốc gia để bảo vệ một khu rừng nguyên sinh và các loài sống trong đó.`,
        r`Giữ mô của một loài lan quý trong ống nghiệm ở phòng thí nghiệm.`,
      ],
      answer: 2,
      explain: r`Bảo tồn nguyên vị là bảo vệ loài ngay tại nơi sống tự nhiên của nó, như vườn quốc gia, khu bảo tồn. Ba việc còn lại đều đưa loài ra khỏi nơi sống tự nhiên, là bảo tồn chuyển vị.`,
    },
    {
      kind: "choice",
      q: r`Ốc bươu vàng được đưa vào Việt Nam để nuôi, sau đó thoát ra ruộng đồng, sinh sản rất nhanh, ăn lúa non và lấn át các loài ốc bản địa. Đây là ví dụ về nguyên nhân nào làm suy giảm đa dạng sinh học?`,
      options: [r`Khai thác quá mức.`, r`Biến đổi khí hậu.`, r`Mất nơi ở.`, r`Loài ngoại lai xâm hại.`],
      answer: 3,
      explain: r`Ốc bươu vàng là loài từ nơi khác đến, ở môi trường mới nó sinh sản nhanh, lan rộng và gây hại cho loài bản địa cũng như cây trồng: đó là loài ngoại lai xâm hại.`,
    },
    {
      kind: "choice",
      q: r`Trên một khu đất bị nhiễm kim loại nặng, người ta trồng một loài cây có khả năng hút và tích luỹ kim loại nặng trong thân lá, rồi định kì thu gom cây đem xử lí. Biện pháp này dựa trên nguyên tắc nào?`,
      options: [
        r`Tạo hành lang nối các nơi ở bị chia cắt.`,
        r`Dùng sinh vật để loại bỏ chất độc ra khỏi môi trường.`,
        r`Bảo tồn chuyển vị một loài thực vật quý hiếm.`,
        r`Nhập loài mới về để làm tăng số loài của khu vực.`,
      ],
      answer: 1,
      explain: r`Cây hấp thụ kim loại nặng từ đất, thu gom cây là mang chất độc đi khỏi khu đất. Đây là cách cải tạo môi trường bằng sinh vật trong phục hồi hệ sinh thái.`,
    },
    {
      kind: "tf",
      q: r`Một vùng đầm nuôi tôm ven biển bị bỏ hoang được trồng lại cây đước. Người ta theo dõi số loài trong khu vực này qua các năm và so với một khu rừng ngập mặn tự nhiên ở gần đó.`,
      table: {
        head: ["Chỉ tiêu", "Sau 1 năm", "Sau 5 năm", "Sau 10 năm", "Sau 15 năm", "Rừng tự nhiên"],
        rows: [
          ["Số loài cây ngập mặn", "1", "3", "6", "8", "12"],
          ["Số loài chim", "4", "11", "19", "27", "35"],
        ],
      },
      statements: [
        {
          text: r`Sau 15 năm, số loài chim ở khu vực phục hồi nhiều gấp hơn 6 lần so với sau 1 năm.`,
          answer: true,
          explain: r`$27 : 4 = 6{,}75$, tức là gấp hơn 6 lần.`,
        },
        {
          text: r`Sau 15 năm, khu vực phục hồi đã đạt độ đa dạng loài bằng rừng ngập mặn tự nhiên.`,
          answer: false,
          explain: r`Sau 15 năm mới có 8 loài cây và 27 loài chim, còn rừng tự nhiên có 12 loài cây và 35 loài chim. Phục hồi là một quá trình lâu dài.`,
        },
        {
          text: r`Trồng đước trên đầm tôm bỏ hoang là một biện pháp bảo tồn chuyển vị cây đước.`,
          answer: false,
          explain: r`Mục đích ở đây là đưa một hệ sinh thái đã bị phá huỷ trở lại gần trạng thái ban đầu: đó là phục hồi hệ sinh thái, không phải đưa loài ra khỏi nơi sống tự nhiên để lưu giữ.`,
        },
        {
          text: r`Số loài chim tăng dần vì rừng đước lớn lên tạo ra nơi ở và nguồn thức ăn cho các loài khác đến sống.`,
          answer: true,
          explain: r`Chỉ trồng một loài cây, nhưng khi cây lớn lên, môi trường thay đổi (có bóng che, mùn bã, nơi làm tổ, tôm cua cá), các loài khác tự đến. Đây là diễn thế sinh thái được con người khởi động.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Xét các nhận định sau về bảo tồn đa dạng sinh học.`,
      statements: [
        {
          text: r`Hành lang nối các mảnh rừng bị chia cắt giúp các cá thể di chuyển và trao đổi gene giữa các nhóm.`,
          answer: true,
          explain: r`Hành lang làm các nhóm nhỏ cô lập gắn lại thành một quần thể lớn hơn, giảm giao phối gần.`,
        },
        {
          text: r`Bảo tồn chuyển vị được ưu tiên hơn bảo tồn nguyên vị vì nó giữ loài trong chính môi trường sống tự nhiên của loài.`,
          answer: false,
          explain: r`Giữ loài trong môi trường sống tự nhiên là bảo tồn nguyên vị, và đây mới là biện pháp được ưu tiên. Bảo tồn chuyển vị là biện pháp bổ sung.`,
        },
        {
          text: r`Quần thể có ít cá thể và bị cô lập dễ suy giảm đa dạng di truyền do giao phối gần và phiêu bạt di truyền.`,
          answer: true,
          explain: r`Quần thể càng nhỏ thì giao phối gần càng nhiều và tác động của phiêu bạt di truyền càng mạnh, các allele dễ bị mất đi.`,
        },
        {
          text: r`Ngân hàng hạt giống lưu giữ nguồn gene của các giống cây trồng địa phương là một hình thức bảo tồn chuyển vị.`,
          answer: true,
          explain: r`Hạt giống được lưu giữ ngoài nơi sống tự nhiên (đồng ruộng, rừng) của cây, nên là bảo tồn chuyển vị, nhằm giữ đa dạng di truyền.`,
        },
      ],
    },
  ],
};
