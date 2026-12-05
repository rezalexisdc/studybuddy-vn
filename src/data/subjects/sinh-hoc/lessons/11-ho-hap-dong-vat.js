// Sinh học 11, chương 2 (Trao đổi chất và chuyển hoá năng lượng ở động vật): Hô hấp ở động vật.
const r = String.raw;

const gill = `<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="hhdv-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke="none" font-weight="bold"><text x="12" y="20">Nước chảy qua mang</text><text x="12" y="132">Máu trong mao mạch mang</text></g>
<g fill="none" stroke-width="1.3"><rect x="40" y="30" width="300" height="46" rx="6"/><rect x="40" y="86" width="300" height="34" rx="6" stroke-dasharray="5 3"/></g>
<g stroke-width="1.5" marker-end="url(#hhdv-a)"><line x1="12" y1="53" x2="36" y2="53"/><line x1="344" y1="53" x2="370" y2="53"/>
<line x1="368" y1="103" x2="344" y2="103"/><line x1="36" y1="103" x2="12" y2="103"/></g>
<g stroke="none" text-anchor="middle" font-size="13">
<text x="77" y="58">100%</text><text x="152" y="58">70%</text><text x="227" y="58">40%</text><text x="302" y="58">15%</text>
<text x="77" y="108">90%</text><text x="152" y="108">60%</text><text x="227" y="108">30%</text><text x="302" y="108">5%</text>
</g>
<g stroke-width="1" stroke-dasharray="2 3" opacity="0.7"><line x1="115" y1="32" x2="115" y2="118"/><line x1="190" y1="32" x2="190" y2="118"/><line x1="265" y1="32" x2="265" y2="118"/></g>
<g stroke="none" font-size="11">
<text x="12" y="152">Số là mức bão hoà oxygen. Ở mọi vị trí, nước luôn</text>
<text x="12" y="168">giàu oxygen hơn máu một chút, nên oxygen khuếch tán</text>
<text x="12" y="184">vào máu suốt chiều dài mao mạch. Máu rời mang đạt</text>
<text x="12" y="200">khoảng 90%, cao hơn hẳn trường hợp chảy cùng chiều.</text>
</g>
</svg>`;

export default {
  title: "Hô hấp ở động vật",
  goals: [
    r`Nêu được đặc điểm của bề mặt trao đổi khí và các hình thức trao đổi khí ở động vật.`,
    r`Giải thích được vì sao mang cá (dòng chảy ngược chiều) và phổi chim (hệ túi khí) trao đổi khí hiệu quả.`,
    r`Mô tả được cơ chế thông khí ở người và tính được lượng khí lưu thông, khí đến phế nang mỗi phút.`,
  ],
  blocks: [
    { type: "heading", text: "Hô hấp và bề mặt trao đổi khí" },
    {
      type: "text",
      text: r`Hô hấp ở động vật gồm hai việc gắn liền nhau: trao đổi khí với môi trường (lấy oxygen vào, thải carbon dioxide ra) và hô hấp tế bào (dùng oxygen phân giải chất hữu cơ, tạo ATP). Bài này nói về trao đổi khí. Khí đi qua bề mặt trao đổi khí bằng khuếch tán, từ nơi có nồng độ cao đến nơi có nồng độ thấp.`,
    },
    {
      type: "key",
      title: "Bốn đặc điểm của bề mặt trao đổi khí hiệu quả",
      text: r`(1) Diện tích bề mặt lớn. (2) Mỏng và luôn ẩm, để khí hoà tan và khuếch tán dễ. (3) Có nhiều mao mạch, máu có sắc tố hô hấp (như hemoglobin). (4) Có sự lưu thông khí, giữ cho nồng độ $\mathrm{O_2}$ và $\mathrm{CO_2}$ hai bên bề mặt luôn chênh lệch.`,
    },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Đại diện", "Đặc điểm chính"],
        rows: [
          ["Qua bề mặt cơ thể", "Động vật đơn bào, giun đất, giun dẹp", r`Khí khuếch tán thẳng qua da hoặc màng tế bào. Cơ thể nhỏ hoặc dẹp, da ẩm, nhiều mao mạch dưới da`],
          ["Hệ thống ống khí", "Côn trùng", r`Khí vào qua lỗ thở, theo ống khí phân nhánh đến sát từng tế bào. Máu không tham gia vận chuyển khí`],
          ["Mang", "Cá, tôm, cua, trai", r`Nhiều cung mang, phiến mang mỏng, dày mao mạch. Ở cá xương, nước chảy một chiều và ngược chiều với máu`],
          ["Phổi", "Lưỡng cư, bò sát, chim, thú", r`Lưỡng cư thở thêm qua da. Chim có thêm hệ túi khí. Thú có rất nhiều phế nang`],
        ],
      },
    },
    { type: "heading", text: "Mang cá: dòng chảy ngược chiều" },
    {
      type: "text",
      text: r`Nước chứa ít oxygen hơn không khí rất nhiều (khoảng vài chục lần), nên cá phải lấy oxygen thật hiệu quả. Khi cá há miệng, nắp mang đóng, nước tràn vào khoang miệng; khi cá ngậm miệng, nắp mang mở, nước bị ép qua mang rồi ra ngoài. Nhờ vậy nước đi qua mang gần như liên tục và một chiều.`,
    },
    {
      type: "figure",
      svg: gill,
      caption: r`Trong phiến mang, máu chảy ngược chiều với dòng nước (số liệu minh hoạ). Nếu máu chảy cùng chiều với nước, hai bên nhanh chóng cân bằng và máu chỉ đạt được khoảng một nửa mức bão hoà của nước.`,
    },
    {
      type: "key",
      title: "Vì sao ngược chiều lại hiệu quả",
      text: r`Máu nghèo oxygen gặp nước vừa mất bớt oxygen, máu đã giàu oxygen gặp nước vừa vào còn giàu nhất. Dọc suốt mao mạch luôn có chênh lệch nồng độ, nên oxygen khuếch tán vào máu trên toàn bộ chiều dài phiến mang. Cá xương lấy được khoảng $80\%$ lượng oxygen trong nước đi qua mang.`,
    },
    { type: "heading", text: "Phổi chim: không khí đi một chiều qua phổi" },
    {
      type: "list",
      items: [
        r`Chim có phổi nhỏ, gồm nhiều ống khí nhỏ (không có phế nang), nối với các túi khí trước và túi khí sau. Túi khí không trao đổi khí, chỉ co giãn như ống bễ.`,
        r`Khi hít vào: không khí giàu oxygen phần lớn đi vào túi khí sau; khí trong phổi được đẩy lên túi khí trước.`,
        r`Khi thở ra: khí giàu oxygen từ túi khí sau bị ép qua phổi; khí ở túi khí trước đi ra ngoài.`,
        r`Kết quả: cả lúc hít vào và thở ra đều có không khí giàu oxygen đi qua phổi theo một chiều, không còn khí cặn đọng lại. Vì vậy chim trao đổi khí hiệu quả nhất trong các động vật ở cạn, đủ cho nhu cầu năng lượng lớn khi bay.`,
      ],
    },
    { type: "heading", text: "Hô hấp ở người" },
    {
      type: "text",
      text: r`Không khí đi qua mũi, hầu, thanh quản, khí quản, phế quản rồi đến phế nang. Phổi người có khoảng 300 triệu phế nang, tổng diện tích bề mặt cỡ vài chục mét vuông. Phổi không tự co giãn mà đi theo lồng ngực.`,
    },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Hít vào", "Thở ra bình thường"],
        rows: [
          ["Cơ hoành", "Co, hạ xuống", "Giãn, nâng lên"],
          ["Cơ liên sườn ngoài", "Co, kéo xương sườn lên và ra", "Giãn, xương sườn hạ xuống"],
          ["Thể tích lồng ngực và phổi", "Tăng", "Giảm"],
          ["Áp suất trong phổi", "Giảm, thấp hơn khí quyển: khí đi vào", "Tăng, cao hơn khí quyển: khí đi ra"],
        ],
      },
    },
    {
      type: "key",
      title: "Khí lưu thông và khí đến phế nang",
      text: r`Lượng khí vào phổi mỗi phút $=$ thể tích khí lưu thông mỗi lần thở $\times$ nhịp thở. Không phải toàn bộ khí hít vào đều đến phế nang: khoảng 150 mL nằm lại ở đường dẫn khí (khoảng chết), không trao đổi khí. Khí đến phế nang mỗi phút $=$ (khí lưu thông mỗi lần $-$ khoảng chết) $\times$ nhịp thở.`,
    },
    {
      type: "example",
      q: r`Bạn An thở bình thường 15 lần/phút, mỗi lần 500 mL. Khi lo lắng, An thở nhanh và nông: 30 lần/phút, mỗi lần 250 mL. Coi khoảng chết là 150 mL. So sánh lượng khí vào phổi và khí đến phế nang mỗi phút trong hai trường hợp.`,
      steps: [
        r`Thở bình thường: khí vào phổi $= 500 \cdot 15 = 7500$ mL/phút.`,
        r`Khí đến phế nang $= (500 - 150) \cdot 15 = 5250$ mL/phút.`,
        r`Thở nhanh, nông: khí vào phổi $= 250 \cdot 30 = 7500$ mL/phút, bằng lúc thường.`,
        r`Khí đến phế nang $= (250 - 150) \cdot 30 = 3000$ mL/phút, giảm mạnh.`,
        r`Kết luận: cùng lượng khí vào phổi, nhưng thở nông làm khí đến phế nang chỉ còn 3000 mL so với 5250 mL. Thở sâu và chậm hiệu quả hơn.`,
      ],
    },
    {
      type: "text",
      text: r`Để bảo vệ hệ hô hấp: không hút thuốc lá (khói thuốc làm tê liệt lông rung, gây viêm phế quản, ung thư phổi); đeo khẩu trang nơi nhiều bụi; trồng nhiều cây xanh; tập thể dục đều để tăng dung tích sống.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Côn trùng có hệ tuần hoàn nhưng máu không vận chuyển khí: ống khí đưa oxygen thẳng đến tế bào.`,
        r`Túi khí của chim không trao đổi khí; trao đổi khí chỉ diễn ra ở phổi.`,
        r`Cá lên cạn chết không phải vì không khí ít oxygen (không khí giàu oxygen hơn nước). Cá chết vì các phiến mang dính lại và khô, diện tích trao đổi khí giảm mạnh.`,
        r`Thở ra bình thường là thụ động (cơ giãn). Chỉ khi thở ra gắng sức mới có thêm cơ liên sườn trong và cơ bụng co.`,
        r`Thở nhanh không có nghĩa là lấy được nhiều oxygen hơn: cần tính khí đến phế nang, không chỉ khí vào phổi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở châu chấu, oxygen được đưa đến các tế bào chủ yếu nhờ`,
      options: [
        r`máu chứa hemoglobin chảy trong hệ tuần hoàn hở.`,
        r`hệ thống ống khí phân nhánh đến sát các tế bào.`,
        r`khuếch tán qua toàn bộ bề mặt da.`,
        r`các phiến mang nằm hai bên bụng.`,
      ],
      answer: 1,
      explain: r`Côn trùng trao đổi khí bằng hệ thống ống khí: khí vào qua lỗ thở, theo các ống khí nhỏ dần đến tận tế bào. Hệ tuần hoàn của côn trùng không làm nhiệm vụ vận chuyển khí.`,
    },
    {
      kind: "choice",
      q: r`Khi người hít vào bình thường, điều nào sau đây xảy ra?`,
      options: [
        r`Cơ hoành và cơ liên sườn ngoài co, thể tích lồng ngực tăng, áp suất trong phổi giảm.`,
        r`Cơ hoành giãn và nâng lên, thể tích lồng ngực giảm.`,
        r`Cơ liên sườn ngoài giãn, áp suất trong phổi tăng.`,
        r`Phổi tự phồng lên, kéo lồng ngực giãn theo.`,
      ],
      answer: 0,
      explain: r`Hít vào là chủ động: cơ hoành co hạ xuống, cơ liên sườn ngoài co nâng xương sườn. Lồng ngực rộng ra, phổi giãn theo, áp suất trong phổi thấp hơn khí quyển nên không khí tràn vào. Phổi không có cơ nên không tự phồng lên.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào giúp chim trao đổi khí hiệu quả hơn thú?`,
      options: [
        r`Phổi chim có nhiều phế nang hơn phổi thú.`,
        r`Túi khí của chim có mạng mao mạch dày đặc để trao đổi khí.`,
        r`Chim thở ra chủ động còn thú thở ra thụ động.`,
        r`Không khí giàu oxygen đi qua phổi theo một chiều ở cả lúc hít vào và thở ra.`,
      ],
      answer: 3,
      explain: r`Nhờ hệ túi khí hoạt động như ống bễ, khí giàu oxygen đi qua các ống khí trong phổi theo một chiều ở cả hai pha, không có khí cặn. Phổi chim không có phế nang, và túi khí không trao đổi khí.`,
    },
    {
      kind: "tf",
      q: r`Người ta làm mô hình mang cá trong phòng thí nghiệm: nước giàu oxygen chảy qua một bên màng mỏng, máu nghèo oxygen chảy ở bên kia. Mô hình 1: máu chảy ngược chiều với nước; máu đi ra đạt $85\%$ mức bão hoà oxygen. Mô hình 2: máu chảy cùng chiều với nước; máu đi ra chỉ đạt $48\%$.`,
      statements: [
        {
          text: r`Ở mô hình 1, dọc suốt chiều dài màng, nồng độ oxygen trong nước luôn cao hơn trong máu.`,
          answer: true,
          explain: r`Khi chảy ngược chiều, máu ở mỗi vị trí luôn gặp nước giàu oxygen hơn nó, nên chênh lệch nồng độ được duy trì trên toàn bộ chiều dài.`,
        },
        {
          text: r`Ở mô hình 2, oxygen khuếch tán mạnh ở đoạn đầu rồi gần như ngừng khi nồng độ trong nước và máu xấp xỉ bằng nhau.`,
          answer: true,
          explain: r`Cùng chiều thì ở đầu vào chênh lệch lớn nhất; sau đó nước mất oxygen, máu nhận oxygen, hai bên tiến tới cân bằng ở khoảng một nửa. Kết quả $48\%$ phù hợp với điều này.`,
        },
        {
          text: r`Nếu ở cá thật, nước bị đẩy đi theo chiều ngược lại (từ khe mang vào miệng), hiệu quả lấy oxygen vẫn như cũ.`,
          answer: false,
          explain: r`Khi đó nước chảy cùng chiều với máu trong phiến mang, giống mô hình 2, nên hiệu quả giảm mạnh.`,
        },
        {
          text: r`Cá bị đưa lên cạn chết ngạt chủ yếu vì không khí chứa ít oxygen hơn nước.`,
          answer: false,
          explain: r`Không khí chứa nhiều oxygen hơn nước rất nhiều. Cá chết vì các phiến mang dính vào nhau và bị khô, diện tích trao đổi khí giảm mạnh.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một người thở 16 lần/phút, mỗi lần hít vào 500 mL không khí; khoảng chết của đường dẫn khí là 150 mL. Mỗi phút có bao nhiêu lít không khí đến được phế nang? (Viết số thập phân, nếu cần làm tròn đến hàng phần mười.)`,
      answer: "5,6",
      steps: [
        r`Mỗi lần thở, khí đến phế nang $= 500 - 150 = 350$ mL.`,
        r`Mỗi phút: $350 \cdot 16 = 5600$ mL.`,
        r`Đổi ra lít: $5600$ mL $= 5{,}6$ L.`,
        r`Đáp số: $5{,}6$.`,
      ],
    },
  ],
};
