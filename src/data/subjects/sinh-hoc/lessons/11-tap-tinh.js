// Sinh học 11, chương 3 (Cảm ứng ở sinh vật): Tập tính ở động vật.
const r = String.raw;

const ttPavlov = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<defs><marker id="ttArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.2">
<rect x="96" y="10" width="140" height="28" rx="6"/><rect x="272" y="10" width="120" height="28" rx="6"/>
<rect x="96" y="50" width="140" height="28" rx="6"/><rect x="272" y="50" width="120" height="28" rx="6"/>
<rect x="96" y="102" width="140" height="28" rx="6"/><rect x="272" y="102" width="120" height="28" rx="6"/>
<rect x="96" y="154" width="140" height="28" rx="6"/><rect x="272" y="154" width="120" height="28" rx="6"/>
</g>
<g stroke-width="1.3" marker-end="url(#ttArr)"><line x1="238" y1="24" x2="268" y2="24"/><line x1="238" y1="64" x2="268" y2="64"/><line x1="238" y1="116" x2="268" y2="116"/><line x1="238" y1="168" x2="268" y2="168"/></g>
<g stroke-width="0.8" opacity="0.5" stroke-dasharray="4 3"><line x1="8" y1="90" x2="392" y2="90"/><line x1="8" y1="142" x2="392" y2="142"/></g>
<g stroke="none" font-weight="bold"><text x="8" y="48">1. Trước</text><text x="8" y="120">2. Luyện tập</text><text x="8" y="172">3. Sau đó</text></g>
<g stroke="none" text-anchor="middle">
<text x="166" y="28">Thức ăn</text><text x="332" y="28">Tiết nước bọt</text>
<text x="166" y="68">Chỉ bật đèn</text><text x="332" y="68">Không tiết</text>
<text x="166" y="120">Bật đèn rồi cho ăn</text><text x="332" y="120">Tiết nước bọt</text>
<text x="166" y="172">Chỉ bật đèn</text><text x="332" y="172">Tiết nước bọt</text>
<text x="166" y="196" font-size="10">(sau nhiều lần lặp lại ở bước 2)</text>
</g>
</svg>`;

export default {
  title: "Tập tính ở động vật",
  goals: [
    r`Nêu được khái niệm tập tính, phân biệt tập tính bẩm sinh và tập tính học được, và kể được một số dạng tập tính phổ biến.`,
    r`Nhận ra được các hình thức học tập: in vết, quen nhờn, điều kiện hoá, học khôn, học xã hội.`,
    r`Đọc được số liệu thí nghiệm về học tập ở động vật và nêu được ứng dụng của tập tính trong đời sống.`,
  ],
  blocks: [
    { type: "heading", text: "Tập tính là gì" },
    {
      type: "key",
      title: "Tập tính",
      text: r`Tập tính là chuỗi phản ứng của động vật trả lời kích thích từ môi trường trong hoặc ngoài cơ thể, giúp động vật tồn tại và thích nghi. Cơ sở thần kinh của tập tính là các phản xạ: một tập tính thường gồm nhiều phản xạ nối tiếp nhau.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Tập tính bẩm sinh", "Tập tính học được"],
        rows: [
          ["Nguồn gốc", "Sinh ra đã có, do gene quy định", "Hình thành trong đời sống cá thể, qua học tập và kinh nghiệm"],
          ["Tính chất", "Đặc trưng cho loài, ít thay đổi", "Riêng của cá thể, thay đổi được"],
          ["Cơ sở thần kinh", "Chuỗi phản xạ không điều kiện", "Chuỗi phản xạ có điều kiện"],
          ["Ví dụ", "Nhện chăng tơ, chim non há miệng đòi mồi, ve kêu vào mùa hè", "Chuột tìm đường trong mê cung, khỉ làm xiếc, chim non học hót theo chim bố"],
        ],
      },
    },
    {
      type: "text",
      text: r`Nhiều tập tính là hỗn hợp: có phần bẩm sinh và được hoàn thiện nhờ học tập, ví dụ mèo con có sẵn bản năng vồ mồi nhưng phải học từ mèo mẹ mới bắt chuột giỏi. Động vật có hệ thần kinh càng phát triển và tuổi thọ càng dài thì càng có nhiều tập tính học được.`,
    },
    { type: "heading", text: "Một số dạng tập tính" },
    {
      type: "list",
      items: [
        r`Kiếm ăn: săn mồi một mình hoặc theo đàn, dự trữ thức ăn (sóc cất hạt cho mùa đông).`,
        r`Bảo vệ lãnh thổ: đánh dấu bằng nước tiểu, tiếng hót; xua đuổi kẻ xâm nhập cùng loài.`,
        r`Sinh sản: ve vãn, giao phối, làm tổ, chăm sóc con. Phần lớn là bẩm sinh.`,
        r`Di cư: chim, cá di chuyển xa theo mùa để kiếm ăn hoặc sinh sản; định hướng nhờ mặt trời, sao, từ trường.`,
        r`Xã hội: sống thành đàn có thứ bậc (gà, khỉ), hợp tác (kiến, ong), vị tha (ong thợ hi sinh để bảo vệ tổ).`,
      ],
    },
    { type: "heading", text: "Các hình thức học tập" },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Bản chất", "Ví dụ"],
        rows: [
          ["In vết", "Trong một thời gian ngắn ngay sau khi sinh (thời kì nhạy cảm), con non gắn bó và đi theo vật chuyển động đầu tiên nó thấy", "Ngỗng con mới nở đi theo người nuôi như đi theo mẹ"],
          ["Quen nhờn", "Kích thích lặp lại nhiều lần mà không kèm nguy hiểm hay lợi ích thì con vật thôi phản ứng", "Chim không còn sợ bù nhìn đứng yên trên ruộng"],
          ["Điều kiện hoá đáp ứng", "Liên kết một kích thích trung tính với một kích thích gây phản ứng bẩm sinh", "Chó tiết nước bọt khi thấy đèn sáng (thí nghiệm của Pavlov)"],
          ["Điều kiện hoá hành động", "Liên kết một hành động với phần thưởng hoặc hình phạt", "Chuột học cách nhấn nút để có thức ăn"],
          ["Học khôn", "Phối hợp kinh nghiệm cũ để giải quyết tình huống mới", "Tinh tinh chồng các thùng gỗ lên nhau để lấy chuối trên cao"],
          ["Học xã hội", "Học bằng cách quan sát, bắt chước con khác", "Khỉ trong đàn bắt chước một con khác rửa khoai trước khi ăn"],
        ],
      },
    },
    {
      type: "figure",
      svg: ttPavlov,
      caption: r`Điều kiện hoá đáp ứng. Ánh đèn lúc đầu không gây tiết nước bọt. Sau nhiều lần bật đèn ngay trước khi cho ăn, chỉ bật đèn cũng làm chó tiết nước bọt.`,
    },
    {
      type: "key",
      title: "Học tập và hệ thần kinh",
      text: r`Học tập là quá trình hình thành mối liên hệ mới giữa các neuron, nhờ đó con vật thay đổi tập tính theo kinh nghiệm. Học khôn chỉ có ở động vật có hệ thần kinh rất phát triển như linh trưởng, người.`,
    },
    {
      type: "example",
      q: r`Thả một con chuột vào mê cung và đo thời gian nó tìm tới chỗ có thức ăn qua 6 lần thử liên tiếp: $120$; $85$; $60$; $42$; $30$; $28$ giây. Nhận xét kết quả, cho biết đây là hình thức học tập nào, và tính thời gian ở lần 6 giảm bao nhiêu phần trăm so với lần 1.`,
      table: {
        head: ["Lần thử", "1", "2", "3", "4", "5", "6"],
        rows: [["Thời gian (s)", "120", "85", "60", "42", "30", "28"]],
      },
      steps: [
        r`Thời gian giảm nhanh ở các lần đầu rồi chậm lại và gần như không đổi ở lần 5, 6: con chuột đã học được đường đi.`,
        r`Chuột nhớ những lối rẽ dẫn tới thức ăn (phần thưởng) và bỏ những lối cụt, nên đây là điều kiện hoá hành động (học thử và sai).`,
        r`Mức giảm: $120 - 28 = 92$ giây.`,
        r`Tỉ lệ giảm: $\dfrac{92}{120} \approx 0{,}767 = 76{,}7\%$.`,
        r`Vậy thời gian ở lần 6 giảm khoảng $76{,}7\%$ so với lần 1.`,
      ],
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`Chăn nuôi: gõ kẻng trước giờ cho ăn để vật nuôi tập trung về đúng chỗ (điều kiện hoá).`,
        r`Huấn luyện: chó nghiệp vụ tìm ma tuý, chất nổ; động vật làm xiếc. Thưởng khi làm đúng là điều kiện hoá hành động.`,
        r`Nông nghiệp: dùng bù nhìn, tiếng động đuổi chim; nên đổi vị trí, hình dạng để chim không quen nhờn.`,
        r`Bảo tồn: cho chim non được ấp nhân tạo in vết với con rối giống chim mẹ, để sau này chúng nhận đúng đồng loại.`,
        r`Giáo dục: hình thành thói quen tốt cho trẻ bằng cách lặp lại và khen thưởng đúng lúc.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`In vết chỉ xảy ra trong thời kì nhạy cảm ngắn sau khi sinh và rất bền; quá thời kì đó thì khó hoặc không in vết được nữa.`,
        r`Quen nhờn là con vật thôi phản ứng với kích thích vô hại, không phải do mệt mỏi hay thụ thể bị hỏng.`,
        r`Điều kiện hoá đáp ứng: con vật thụ động nhận hai kích thích. Điều kiện hoá hành động: con vật phải tự làm một hành động rồi mới được thưởng hoặc phạt.`,
        r`Tập tính sinh sản và chăng tơ của nhện là bẩm sinh; tiếng hót đúng giọng của nhiều loài chim là tập tính hỗn hợp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một đàn gà con được ấp bằng máy. Ngay sau khi nở, chúng nhìn thấy một quả bóng màu đỏ được kéo qua lại, và sau đó chúng luôn đi theo quả bóng. Đây là hình thức học tập nào?`,
      options: [r`Quen nhờn.`, r`Học khôn.`, r`In vết.`, r`Học xã hội.`],
      answer: 2,
      explain: r`Con non mới nở gắn bó và đi theo vật chuyển động đầu tiên nó thấy trong thời kì nhạy cảm: đó là in vết.`,
    },
    {
      kind: "choice",
      q: r`Tập tính nào sau đây là tập tính bẩm sinh?`,
      options: [
        r`Nhện chăng tơ bắt mồi.`,
        r`Chó nghiệp vụ đánh hơi tìm chất nổ.`,
        r`Khỉ đi xe đạp trong rạp xiếc.`,
        r`Học sinh dừng xe khi đèn tín hiệu chuyển đỏ.`,
      ],
      answer: 0,
      explain: r`Nhện mới nở, chưa từng thấy nhện khác, vẫn chăng được tơ đúng kiểu của loài: đây là tập tính bẩm sinh do gene quy định. Ba tập tính kia đều phải huấn luyện hoặc học mới có.`,
    },
    {
      kind: "tf",
      q: r`Một nhà nghiên cứu thả nhẹ một chiếc lá khô lên mặt nước gần một con ốc nước ngọt, cứ 30 giây một lần. Số lần ốc thụt vào vỏ trong mỗi nhóm 10 lần thả như sau: nhóm 1: 10 lần; nhóm 2: 7 lần; nhóm 3: 4 lần; nhóm 4: 1 lần. Sau đó, nhà nghiên cứu chạm mạnh một chiếc que vào ốc, ốc lập tức thụt vào vỏ.`,
      statements: [
        {
          text: r`Kết quả cho thấy ốc đã quen nhờn với kích thích chiếc lá.`,
          answer: true,
          explain: r`Kích thích vô hại lặp lại nhiều lần thì số lần phản ứng giảm dần từ 10 xuống 1: đó là quen nhờn.`,
        },
        {
          text: r`Ở nhóm 4, ốc gần như không thụt vào vỏ vì thụ thể của ốc đã bị hỏng.`,
          answer: false,
          explain: r`Khi bị que chạm mạnh, ốc lập tức thụt vào vỏ, chứng tỏ thụ thể và đường dẫn truyền vẫn hoạt động. Ốc chỉ thôi phản ứng với chiếc lá vô hại.`,
        },
        {
          text: r`Từ nhóm 1 đến nhóm 4, số lần ốc thụt vào vỏ giảm $90\%$.`,
          answer: true,
          steps: [r`Mức giảm: $10 - 1 = 9$ lần.`, r`Tỉ lệ giảm: $\dfrac{9}{10} = 90\%$. Mệnh đề đúng.`],
        },
        {
          text: r`Đây là tập tính bẩm sinh, nên mọi con ốc đều cho kết quả giống hệt nhau.`,
          answer: false,
          explain: r`Quen nhờn là một hình thức học tập, hình thành trong đời sống của từng cá thể; số liệu có thể khác nhau giữa các con ốc.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một con chuột được huấn luyện trong mê cung. Ở lần thử thứ nhất, nó đi vào lối cụt $24$ lần; ở lần thử thứ tám, nó chỉ đi vào lối cụt $3$ lần. Số lần đi vào lối cụt đã giảm bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)`,
      answer: "87,5",
      steps: [
        r`Mức giảm: $24 - 3 = 21$ lần.`,
        r`Tỉ lệ giảm: $\dfrac{21}{24} = 0{,}875$.`,
        r`$0{,}875 = 87{,}5\%$. Đáp số: $87{,}5$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Người nuôi cá thường vỗ tay trước khi rải thức ăn xuống ao. Sau một thời gian, chỉ cần nghe tiếng vỗ tay là cá bơi tới chỗ rải thức ăn. Đây là hình thức học tập nào?`,
      options: [r`In vết.`, r`Điều kiện hoá đáp ứng.`, r`Học khôn.`, r`Quen nhờn.`],
      answer: 1,
      explain: r`Tiếng vỗ tay (kích thích trung tính) được lặp lại ngay trước thức ăn (kích thích gây phản ứng bẩm sinh). Cá liên kết hai kích thích nên chỉ nghe vỗ tay đã bơi tới: đó là điều kiện hoá đáp ứng, như thí nghiệm của Pavlov.`,
    },
  ],
};
