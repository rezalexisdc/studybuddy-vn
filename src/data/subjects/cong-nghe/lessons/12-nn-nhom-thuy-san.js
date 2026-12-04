// Công nghệ 12 (Nông nghiệp), chương 4: Các nhóm thuỷ sản.
const r = String.raw;

export default {
  title: "Các nhóm thuỷ sản",
  goals: [
    r`Phân loại được thuỷ sản theo đặc điểm sinh học, nguồn gốc, tính ăn, nhiệt độ và môi trường sống.`,
    r`Xếp được một số loài nuôi phổ biến ở nước ta vào đúng nhóm.`,
    r`Tính được độ mặn của nước pha trộn và xếp nước vào nhóm ngọt, lợ hoặc mặn.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải chia nhóm?" },
    {
      type: "text",
      text: r`Có hàng trăm loài thuỷ sản được nuôi. Chia chúng thành nhóm giúp người nuôi biết nhanh một loài cần nước gì, ăn gì, nuôi ở vùng nào. Cùng một loài có thể thuộc nhiều nhóm, tuỳ ta chia theo tiêu chí nào. Ví dụ cá rô phi là cá, là loài nhập nội, ăn tạp, ưa nước ấm và sống chủ yếu ở nước ngọt.`,
    },

    { type: "heading", text: "1. Theo đặc điểm sinh học" },
    {
      type: "list",
      items: [
        r`Cá: cá tra, cá chép, cá rô phi, cá mú, cá chẽm...`,
        r`Giáp xác (có vỏ cứng, lớn lên nhờ lột xác): tôm sú, tôm thẻ chân trắng, tôm càng xanh, tôm hùm, cua biển.`,
        r`Động vật thân mềm (nhuyễn thể): nghêu, sò huyết, hàu, ốc hương, mực.`,
        r`Rong, tảo: rong sụn, rong câu, tảo xoắn (spirulina).`,
        r`Bò sát, lưỡng cư: ba ba, cá sấu, ếch.`,
      ],
    },

    { type: "heading", text: "2. Theo nguồn gốc" },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Đặc điểm", "Ví dụ"],
        rows: [
          ["Loài bản địa", "Có sẵn trong tự nhiên ở nước ta, đã quen với khí hậu, nguồn nước trong nước", "Cá tra, cá basa, cá rô đồng, cá lóc, tôm sú, tôm càng xanh"],
          ["Loài nhập nội", "Có nguồn gốc ở nước khác, được đưa về nuôi vì lớn nhanh hoặc giá trị cao", "Cá rô phi (gốc châu Phi), tôm thẻ chân trắng (gốc châu Mỹ), cá hồi vân, cá tầm"],
        ],
      },
    },
    {
      type: "text",
      text: r`Loài nhập nội phải được nhà nước cho phép và kiểm dịch kĩ. Nếu thoát ra ngoài tự nhiên, chúng có thể cạnh tranh với loài bản địa hoặc mang bệnh lạ vào.`,
    },

    { type: "heading", text: "3. Theo tính ăn" },
    {
      type: "list",
      items: [
        r`Ăn thực vật: chủ yếu ăn rong, cỏ, tảo. Ví dụ cá trắm cỏ ăn cỏ, cá mè trắng ăn tảo (thực vật phù du).`,
        r`Ăn động vật: ăn cá nhỏ, tôm tép, côn trùng. Ví dụ cá lóc, cá chẽm, cá mú. Nhóm này cần thức ăn giàu protein.`,
        r`Ăn tạp: ăn được cả thức ăn thực vật và động vật. Ví dụ cá chép, cá rô phi, cá tra. Nhóm này dễ nuôi, thức ăn rẻ hơn.`,
      ],
    },

    { type: "heading", text: "4. Theo nhiệt độ" },
    {
      type: "list",
      items: [
        r`Nhóm nước ấm: ưa nước ấm quanh năm, phần lớn loài nuôi ở nước ta thuộc nhóm này (cá tra, cá rô phi, tôm sú, tôm thẻ chân trắng). Gặp rét đậm, nhóm này ăn kém, chậm lớn, có thể chết.`,
        r`Nhóm nước lạnh: ưa nước mát quanh năm, chịu nóng kém. Ví dụ cá hồi vân, cá tầm, ở nước ta chỉ nuôi được ở vùng núi cao có suối nước lạnh như Sa Pa, Lâm Đồng.`,
      ],
    },

    { type: "heading", text: "5. Theo môi trường sống (độ mặn)" },
    {
      type: "key",
      title: "Độ mặn và ba nhóm nước",
      text: r`Độ mặn là lượng muối hoà tan trong nước, tính bằng phần nghìn (‰): 1‰ là khoảng 1 g muối trong 1 kg (gần bằng 1 lít) nước. Nước ngọt có độ mặn dưới 0,5‰. Nước lợ từ 0,5‰ đến 30‰. Nước mặn trên 30‰.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Độ mặn", "Nơi nuôi", "Ví dụ"],
        rows: [
          ["Nước ngọt", "dưới 0,5‰", "Ao, hồ, sông, ruộng lúa", "Cá tra, cá chép, cá rô phi, tôm càng xanh"],
          ["Nước lợ", "0,5‰ đến 30‰", "Cửa sông, đầm phá, ao ven biển", "Tôm sú, tôm thẻ chân trắng, cua biển"],
          ["Nước mặn", "trên 30‰", "Biển, vịnh kín gió", "Cá mú, cá giò, tôm hùm"],
        ],
      },
    },
    {
      type: "text",
      text: r`Một số loài chịu được độ mặn thay đổi rộng, ví dụ tôm thẻ chân trắng và cá chẽm nuôi được ở cả nước lợ lẫn nước mặn. Dù vậy, không loài nào chịu được độ mặn thay đổi đột ngột.`,
    },

    {
      type: "example",
      q: r`Một trại tôm cần nước lợ để thuần hoá tôm giống. Kĩ thuật viên trộn 300 lít nước biển có độ mặn 32‰ với 500 lít nước ngọt (coi độ mặn bằng 0‰). Tính độ mặn của nước sau khi trộn (coi gần đúng 1 lít nước nặng 1 kg) và cho biết nước thuộc nhóm nào.`,
      steps: [
        r`Lượng muối có trong nước biển: $300 \times 32 = 9\,600$ g. Nước ngọt coi như không có muối.`,
        r`Tổng lượng nước sau khi trộn: $300 + 500 = 800$ lít, tức khoảng 800 kg.`,
        r`Độ mặn: $9\,600 : 800 = 12$ g muối trong 1 kg nước, tức 12‰.`,
        r`So sánh: $0{,}5 \le 12 \le 30$ nên đây là nước lợ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhóm nào sau đây gồm toàn loài nhập nội?`,
      options: [
        r`Cá tra, cá basa, cá rô đồng.`,
        r`Tôm sú, tôm càng xanh, cá lóc.`,
        r`Cá rô phi, tôm thẻ chân trắng, cá hồi vân.`,
        r`Cá lóc, cá rô phi, tôm sú.`,
      ],
      answer: 2,
      explain: r`Cá rô phi có gốc châu Phi, tôm thẻ chân trắng có gốc châu Mỹ, cá hồi vân là cá nước lạnh nhập về. Cá tra, cá basa, cá rô đồng, cá lóc, tôm sú, tôm càng xanh đều là loài bản địa.`,
    },
    {
      kind: "choice",
      q: r`Một mẫu nước ở cửa sông có độ mặn 18‰. Mẫu nước này thuộc nhóm`,
      options: [r`nước lợ.`, r`nước ngọt.`, r`nước mặn.`, r`nước siêu mặn.`],
      answer: 0,
      explain: r`Nước lợ có độ mặn từ 0,5‰ đến 30‰, và 18‰ nằm trong khoảng này. Nước ngọt dưới 0,5‰, nước mặn trên 30‰.`,
    },
    {
      kind: "choice",
      q: r`Loài nào sau đây thuộc nhóm ăn động vật?`,
      options: [r`Cá trắm cỏ.`, r`Cá mè trắng.`, r`Cá rô phi.`, r`Cá chẽm.`],
      answer: 3,
      explain: r`Cá chẽm ăn cá nhỏ, tôm tép nên thuộc nhóm ăn động vật. Cá trắm cỏ ăn cỏ, cá mè trắng ăn tảo (ăn thực vật), cá rô phi ăn tạp.`,
    },
    {
      kind: "tf",
      q: r`Một học sinh ghi chép về cá hồi vân nuôi ở Sa Pa như sau. Mỗi ý đúng hay sai?`,
      statements: [
        {
          text: r`Cá hồi vân là loài bản địa của Việt Nam.`,
          answer: false,
          explain: r`Cá hồi vân là loài nhập nội, được đưa về nuôi ở các vùng núi cao.`,
        },
        {
          text: r`Cá hồi vân thuộc nhóm thuỷ sản nước lạnh.`,
          answer: true,
          explain: r`Cá hồi vân cần nước mát quanh năm nên chỉ nuôi được ở nơi có suối nước lạnh.`,
        },
        {
          text: r`Có thể nuôi cá hồi vân trong ao ở đồng bằng sông Cửu Long quanh năm.`,
          answer: false,
          explain: r`Nước ao ở đồng bằng sông Cửu Long ấm quanh năm, quá nóng với cá nước lạnh.`,
        },
        {
          text: r`Theo đặc điểm sinh học, cá hồi vân và cá tra cùng thuộc nhóm cá.`,
          answer: true,
          explain: r`Cả hai đều là cá. Chúng khác nhau ở nguồn gốc và nhóm nhiệt độ chứ không khác ở nhóm sinh học.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một bể có 200 lít nước biển độ mặn 30‰. Cần thêm bao nhiêu lít nước ngọt (độ mặn 0‰) để nước trong bể có độ mặn 10‰? Coi gần đúng 1 lít nước nặng 1 kg.`,
      answer: "400",
      steps: [
        r`Lượng muối trong bể: $200 \times 30 = 6\,000$ g. Thêm nước ngọt không làm đổi lượng muối này.`,
        r`Để độ mặn là 10‰ thì tổng lượng nước phải là $6\,000 : 10 = 600$ lít.`,
        r`Lượng nước ngọt cần thêm: $600 - 200 = 400$ lít.`,
      ],
    },
  ],
};
