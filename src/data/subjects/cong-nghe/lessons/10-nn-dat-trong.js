// Công nghệ 10 (Nông nghiệp), chương 2: Thành phần và tính chất của đất trồng.
const r = String.raw;

export default {
  title: "Thành phần và tính chất của đất trồng",
  goals: [
    r`Nêu được bốn thành phần của đất trồng và vai trò của từng thành phần với cây.`,
    r`Mô tả được cấu tạo của keo đất và giải thích khả năng hấp phụ, trao đổi ion của đất.`,
    r`Phân loại được đất chua, trung tính, kiềm theo pH và hiểu thế nào là độ phì nhiêu của đất.`,
  ],
  blocks: [
    { type: "heading", text: "Đất trồng gồm những gì?" },
    {
      type: "text",
      text: r`Đất trồng là lớp bề mặt tơi xốp của vỏ Trái Đất, nơi cây mọc và sinh sống. Đất trồng có bốn thành phần: phần rắn, phần lỏng, phần khí và sinh vật đất.`,
    },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Gồm những gì", "Vai trò với cây"],
        rows: [
          ["Phần rắn", "Chất khoáng (hạt cát, limon, sét) chiếm phần lớn; chất hữu cơ (xác sinh vật, mùn) chiếm phần nhỏ", "Giữ cho cây đứng vững; cung cấp chất dinh dưỡng"],
          ["Phần lỏng", "Nước trong đất, có hoà tan chất dinh dưỡng (gọi là dung dịch đất)", "Cung cấp nước và chất dinh dưỡng hoà tan cho rễ"],
          ["Phần khí", "Không khí trong các khe hở của đất: oxygen, carbon dioxide, nitrogen...", "Cung cấp oxygen cho rễ và sinh vật đất hô hấp"],
          ["Sinh vật đất", "Vi sinh vật (vi khuẩn, nấm, xạ khuẩn), giun đất, côn trùng, rễ cây", "Phân giải chất hữu cơ thành chất dinh dưỡng, làm đất tơi xốp"],
        ],
      },
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="20" y="30" width="300" height="44"/><line x1="155" y1="30" x2="155" y2="74"/><line x1="170" y1="30" x2="170" y2="74"/><line x1="245" y1="30" x2="245" y2="74"/></g><g fill="currentColor" fill-opacity="0.18"><rect x="20" y="30" width="135" height="44"/><rect x="155" y="30" width="15" height="44" fill-opacity="0.45"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="170" y="18">Thể tích một khối đất tốt (gần đúng)</text><text x="87" y="57">Khoáng ~45%</text><text x="162" y="100">Hữu cơ ~5%</text><line x1="162" y1="76" x2="162" y2="88" stroke="currentColor"/><text x="207" y="57">Nước ~25%</text><text x="282" y="57">Khí ~25%</text><text x="95" y="135">Phần rắn ~50%</text><text x="245" y="135">Khe hở ~50% (nước + khí)</text></g><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M20 115 h150"/><path d="M20 110 v10 M170 110 v10"/><path d="M170 115 h150"/><path d="M320 110 v10"/></g></svg>`,
      caption: "Ở một đất thịt tốt, phần rắn và khe hở chiếm khoảng một nửa thể tích mỗi bên. Khi trời mưa, nước chiếm chỗ của khí; khi khô hạn thì ngược lại",
    },

    { type: "heading", text: "Keo đất" },
    {
      type: "text",
      text: r`Keo đất là những hạt rất nhỏ trong đất (đường kính nhỏ hơn khoảng 1 micromet), không tan trong nước mà lơ lửng trong nước. Keo đất có tổng diện tích bề mặt rất lớn nên giữ được nhiều nước và chất dinh dưỡng.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="110" cy="105" r="28"/><circle cx="110" cy="105" r="48" stroke-dasharray="5 4"/><circle cx="110" cy="105" r="70"/><circle cx="110" cy="105" r="92" stroke-dasharray="2 5"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="110" y="109">Nhân</text><text x="110" y="70">− − −</text><text x="110" y="49">+ + +</text><text x="110" y="27">+   +</text></g><g fill="currentColor" font-size="12"><text x="215" y="60">Lớp ion quyết định điện</text><text x="215" y="76">(keo âm: điện tích âm)</text><text x="215" y="110">Lớp ion bất động</text><text x="215" y="150">Lớp ion khuếch tán</text><text x="215" y="166">(cation dễ trao đổi)</text></g><g stroke="currentColor" stroke-width="1"><line x1="150" y1="78" x2="212" y2="60"/><line x1="175" y1="104" x2="212" y2="106"/><line x1="190" y1="140" x2="212" y2="146"/></g></svg>`,
      caption: "Cấu tạo một hạt keo âm: nhân ở giữa, lớp ion quyết định điện mang điện âm, ngoài cùng là lớp ion bù (gồm lớp bất động và lớp khuếch tán) mang điện dương",
    },
    {
      type: "key",
      title: "Khả năng trao đổi ion của keo đất",
      text: r`Các ion ở lớp khuếch tán có thể đổi chỗ với các ion cùng dấu trong dung dịch đất. Nhờ vậy đất giữ lại chất dinh dưỡng (như $\mathrm{K^+}$, $\mathrm{Ca^{2+}}$, $\mathrm{NH_4^+}$) trên bề mặt keo, ít bị nước rửa trôi, rồi nhả dần cho cây. Đất càng nhiều keo (đất sét, đất nhiều mùn) thì khả năng hấp phụ càng mạnh.`,
    },

    { type: "heading", text: "Phản ứng của dung dịch đất" },
    {
      type: "text",
      text: r`Phản ứng của dung dịch đất cho biết đất chua, kiềm hay trung tính, đo bằng trị số pH. Đất chua có nhiều ion $\mathrm{H^+}$; đất kiềm có nhiều ion $\mathrm{OH^-}$, thường do có nhiều muối của natri, canxi như $\mathrm{Na_2CO_3}$, $\mathrm{CaCO_3}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại đất", "Trị số pH"],
        rows: [
          ["Đất chua", "Nhỏ hơn 6,5"],
          ["Đất trung tính", "Từ 6,5 đến 7,5"],
          ["Đất kiềm", "Lớn hơn 7,5"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Độ chua hoạt tính: do ion $\mathrm{H^+}$ trong dung dịch đất gây nên.`,
        r`Độ chua tiềm tàng: do ion $\mathrm{H^+}$ và $\mathrm{Al^{3+}}$ bám trên bề mặt keo đất gây nên. Khi các ion này bị đẩy ra dung dịch, đất chua thêm. Vì vậy đất thường có độ chua tiềm tàng lớn hơn độ chua hoạt tính.`,
        r`Phần lớn cây trồng sinh trưởng tốt ở đất hơi chua đến trung tính. Biết pH đất giúp chọn cây phù hợp và quyết định có cần bón vôi hay không.`,
      ],
    },

    { type: "heading", text: "Độ phì nhiêu của đất" },
    {
      type: "key",
      title: "Độ phì nhiêu",
      text: r`Độ phì nhiêu là khả năng của đất cung cấp đồng thời và liên tục nước, chất dinh dưỡng, không khí cho cây, không chứa chất độc hại, giúp cây đạt năng suất cao. Độ phì nhiêu tự nhiên do đất hình thành dưới thảm thực vật tự nhiên; độ phì nhiêu nhân tạo do con người tạo ra khi bón phân, làm đất, tưới tiêu, luân canh.`,
    },
    {
      type: "text",
      text: r`Đất phì nhiêu mới là điều kiện cần. Muốn năng suất cao còn cần giống tốt, thời tiết thuận lợi và chăm sóc đúng kĩ thuật.`,
    },

    {
      type: "example",
      q: r`Một nhóm học sinh đo pH của bốn mẫu đất: mẫu A có pH 4,8; mẫu B có pH 7,0; mẫu C có pH 8,2; mẫu D có pH 6,0. Hãy xếp loại từng mẫu và cho biết mẫu nào nên bón vôi.`,
      steps: [
        r`Nhớ ngưỡng: chua khi pH nhỏ hơn 6,5; trung tính khi pH từ 6,5 đến 7,5; kiềm khi pH lớn hơn 7,5.`,
        r`Mẫu A (4,8) và mẫu D (6,0) đều nhỏ hơn 6,5 nên là đất chua. Mẫu A chua hơn mẫu D vì pH thấp hơn.`,
        r`Mẫu B (7,0) nằm trong khoảng 6,5 đến 7,5 nên là đất trung tính.`,
        r`Mẫu C (8,2) lớn hơn 7,5 nên là đất kiềm.`,
        r`Kết luận: A và D là đất chua, cần bón vôi, trong đó A cần bón nhiều hơn. B trung tính, C kiềm thì không bón vôi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thành phần nào của đất cung cấp oxygen cho rễ cây hô hấp?`,
      options: [r`Phần rắn.`, r`Phần lỏng.`, r`Sinh vật đất.`, r`Phần khí.`],
      answer: 3,
      explain: r`Không khí nằm trong các khe hở của đất chứa oxygen cho rễ và sinh vật đất hô hấp. Vì vậy đất bị ngập úng lâu ngày (nước chiếm hết khe hở) làm rễ cây thiếu oxygen.`,
    },
    {
      kind: "choice",
      q: r`Một mẫu đất có pH bằng 7,2. Mẫu đất này là`,
      options: [r`đất chua.`, r`đất trung tính.`, r`đất kiềm.`, r`đất mặn.`],
      answer: 1,
      explain: r`pH 7,2 nằm trong khoảng 6,5 đến 7,5 nên là đất trung tính. Đất mặn là cách gọi theo lượng muối tan trong đất, không xếp theo pH.`,
    },
    {
      kind: "choice",
      q: r`Nhờ đâu đất giữ được các chất dinh dưỡng như $\mathrm{K^+}$, $\mathrm{NH_4^+}$, ít bị nước mưa rửa trôi?`,
      options: [
        r`Nhờ keo đất hấp phụ các ion này trên bề mặt và trao đổi dần với dung dịch đất.`,
        r`Nhờ phần khí của đất giữ chặt các ion.`,
        r`Nhờ các ion này không tan trong nước.`,
        r`Nhờ giun đất ăn và giữ lại các ion.`,
      ],
      answer: 0,
      explain: r`Keo đất (thường là keo âm) giữ các cation ở lớp ion khuếch tán. Các ion này đổi chỗ dần với ion trong dung dịch đất để cung cấp cho cây. Các muối kali, amoni đều dễ tan trong nước.`,
    },
    {
      kind: "tf",
      q: r`Đọc các phát biểu về keo đất và độ chua của đất.`,
      statements: [
        {
          text: r`Keo đất là những hạt rất nhỏ, tan hoàn toàn trong nước.`,
          answer: false,
          explain: r`Keo đất không tan trong nước mà ở trạng thái lơ lửng (huyền phù).`,
        },
        {
          text: r`Với keo âm, lớp ion quyết định điện mang điện tích âm.`,
          answer: true,
          explain: r`Keo âm là keo có lớp ion quyết định điện mang điện âm; lớp ion bù bên ngoài mang điện dương.`,
        },
        {
          text: r`Độ chua tiềm tàng do các ion $\mathrm{H^+}$ và $\mathrm{Al^{3+}}$ bám trên bề mặt keo đất gây nên.`,
          answer: true,
          explain: r`Đó là định nghĩa độ chua tiềm tàng. Độ chua hoạt tính mới là do $\mathrm{H^+}$ trong dung dịch đất.`,
        },
        {
          text: r`Đất cát nhiều keo hơn đất sét nên giữ chất dinh dưỡng tốt hơn.`,
          answer: false,
          explain: r`Đất cát có hạt to, ít keo nên giữ nước, giữ chất dinh dưỡng kém. Đất sét nhiều keo nên hấp phụ mạnh hơn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Độ phì nhiêu nhân tạo của đất được hình thành nhờ`,
      options: [
        r`thảm thực vật tự nhiên phát triển lâu năm trên đất.`,
        r`đá mẹ bị phong hoá thành đất.`,
        r`hoạt động sản xuất của con người như bón phân, làm đất, tưới tiêu, luân canh.`,
        r`mưa lớn rửa trôi lớp đất mặt.`,
      ],
      answer: 2,
      explain: r`Độ phì nhiêu nhân tạo do con người tạo ra trong quá trình canh tác. Thảm thực vật tự nhiên tạo nên độ phì nhiêu tự nhiên. Mưa lớn rửa trôi lớp đất mặt còn làm đất kém màu mỡ đi.`,
    },
  ],
};
