// Hóa học 10, chương 2: Xu hướng biến đổi bán kính, độ âm điện, tính kim loại, phi kim, acid – base trong chu kì và nhóm A.
const r = String.raw;

export default {
  title: "Xu hướng biến đổi tính chất trong chu kì và nhóm",
  goals: [
    r`Giải thích được xu hướng biến đổi bán kính nguyên tử và độ âm điện trong một chu kì và trong một nhóm A.`,
    r`So sánh được tính kim loại, tính phi kim của các nguyên tố dựa vào vị trí trong bảng tuần hoàn.`,
    r`Nêu được xu hướng biến đổi tính acid – base của oxide cao nhất và hydroxide tương ứng trong một chu kì.`,
  ],
  blocks: [
    { type: "heading", text: "Một ý để hiểu cả bài: lực hút của hạt nhân" },
    {
      type: "text",
      text: r`Mọi xu hướng trong bài này đều quy về một câu hỏi: hạt nhân hút electron lớp ngoài cùng mạnh hay yếu? Lực hút này phụ thuộc vào hai yếu tố. Điện tích hạt nhân càng lớn thì hút càng mạnh. Số lớp electron càng nhiều thì electron ngoài cùng càng ở xa hạt nhân và bị hút càng yếu.`,
    },
    {
      type: "list",
      items: [
        r`Trong một chu kì (đi từ trái sang phải): số lớp electron không đổi, điện tích hạt nhân tăng dần. Lực hút với electron lớp ngoài cùng mạnh dần.`,
        r`Trong một nhóm A (đi từ trên xuống dưới): số lớp electron tăng dần, electron lớp ngoài cùng ở xa hạt nhân dần. Dù điện tích hạt nhân tăng, lực hút với electron lớp ngoài cùng vẫn yếu dần.`,
      ],
    },
    { type: "heading", text: "Bán kính nguyên tử" },
    {
      type: "text",
      text: r`Hạt nhân hút electron lớp ngoài cùng càng mạnh thì lớp vỏ càng bị kéo sát vào, nguyên tử càng nhỏ. Thêm một lớp electron thì nguyên tử to hẳn ra.`,
    },
    {
      type: "key",
      title: "Xu hướng bán kính nguyên tử",
      text: r`Trong một chu kì, theo chiều tăng của điện tích hạt nhân, bán kính nguyên tử giảm dần. Trong một nhóm A, theo chiều tăng của điện tích hạt nhân, bán kính nguyên tử tăng dần.`,
    },
    { type: "heading", text: "Độ âm điện" },
    {
      type: "text",
      text: r`Độ âm điện là đại lượng đặc trưng cho khả năng hút electron của nguyên tử một nguyên tố khi tạo thành liên kết hóa học. Nguyên tử càng nhỏ và điện tích hạt nhân càng lớn thì hút electron liên kết càng mạnh, độ âm điện càng lớn. Fluorine có độ âm điện lớn nhất (3,98 theo thang Pauling).`,
    },
    {
      type: "key",
      title: "Xu hướng độ âm điện",
      text: r`Trong một chu kì, theo chiều tăng của điện tích hạt nhân, độ âm điện tăng dần. Trong một nhóm A, theo chiều tăng của điện tích hạt nhân, độ âm điện giảm dần.`,
    },
    { type: "heading", text: "Tính kim loại và tính phi kim" },
    {
      type: "text",
      text: r`Tính kim loại là tính dễ nhường electron của nguyên tử để thành ion dương. Tính phi kim là tính dễ nhận electron để thành ion âm. Hạt nhân hút electron lớp ngoài cùng càng yếu thì nguyên tử càng dễ nhường electron, tính kim loại càng mạnh. Hút càng mạnh thì càng khó nhường, càng dễ nhận thêm electron, tính phi kim càng mạnh.`,
    },
    {
      type: "key",
      title: "Xu hướng tính kim loại, tính phi kim",
      text: r`Trong một chu kì, theo chiều tăng của điện tích hạt nhân: tính kim loại giảm dần, tính phi kim tăng dần. Trong một nhóm A, theo chiều tăng của điện tích hạt nhân: tính kim loại tăng dần, tính phi kim giảm dần.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 200" font-family="sans-serif" font-size="12"><rect x="52" y="48" width="258" height="142" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/><line x1="52" y1="30" x2="296" y2="30" stroke="currentColor" stroke-width="2"/><path d="M310 30 L296 24 L296 36 Z" fill="currentColor"/><text x="180" y="18" text-anchor="middle" fill="currentColor">Chu kì: điện tích hạt nhân tăng</text><line x1="26" y1="48" x2="26" y2="176" stroke="currentColor" stroke-width="2"/><path d="M26 190 L20 176 L32 176 Z" fill="currentColor"/><text x="14" y="120" text-anchor="middle" transform="rotate(-90 14 120)" fill="currentColor">Nhóm A</text><g fill="currentColor"><text x="62" y="68" font-weight="bold">Trái sang phải:</text><text x="62" y="85">bán kính giảm, độ âm điện tăng,</text><text x="62" y="101">tính kim loại giảm, phi kim tăng</text><text x="62" y="134" font-weight="bold">Trên xuống dưới:</text><text x="62" y="151">bán kính tăng, độ âm điện giảm,</text><text x="62" y="167">tính kim loại tăng, phi kim giảm</text></g></svg>`,
      caption: "Tóm tắt xu hướng biến đổi trong một chu kì và trong một nhóm A.",
    },
    {
      type: "text",
      text: r`Hệ quả: kim loại mạnh nằm ở góc dưới bên trái của bảng (như K, Cs), phi kim mạnh nằm ở góc trên bên phải (như F, O, Cl), không kể các khí hiếm ở nhóm VIIIA.`,
    },
    { type: "heading", text: "Tính acid – base của oxide và hydroxide trong chu kì 3" },
    {
      type: "text",
      text: r`Oxide cao nhất là oxide trong đó nguyên tố có hóa trị cao nhất. Tính kim loại của nguyên tố càng mạnh thì oxide và hydroxide của nó có tính base càng mạnh. Tính phi kim càng mạnh thì oxide và hydroxide có tính acid càng mạnh. Bảng dưới đây cho thấy điều đó ở chu kì 3.`,
    },
    {
      type: "table",
      table: {
        head: ["Nguyên tố", "Oxide cao nhất", "Tính chất của oxide", "Hydroxide", "Tính chất của hydroxide"],
        rows: [
          ["Na", r`$\mathrm{Na_2O}$`, "Oxide base", r`$\mathrm{NaOH}$`, "Base mạnh"],
          ["Mg", r`$\mathrm{MgO}$`, "Oxide base", r`$\mathrm{Mg(OH)_2}$`, "Base yếu"],
          ["Al", r`$\mathrm{Al_2O_3}$`, "Oxide lưỡng tính", r`$\mathrm{Al(OH)_3}$`, "Hydroxide lưỡng tính"],
          ["Si", r`$\mathrm{SiO_2}$`, "Oxide acid", r`$\mathrm{H_2SiO_3}$`, "Acid yếu"],
          ["P", r`$\mathrm{P_2O_5}$`, "Oxide acid", r`$\mathrm{H_3PO_4}$`, "Acid trung bình"],
          ["S", r`$\mathrm{SO_3}$`, "Oxide acid", r`$\mathrm{H_2SO_4}$`, "Acid mạnh"],
          ["Cl", r`$\mathrm{Cl_2O_7}$`, "Oxide acid", r`$\mathrm{HClO_4}$`, "Acid rất mạnh"],
        ],
      },
    },
    {
      type: "key",
      title: "Xu hướng tính acid – base trong một chu kì",
      text: r`Trong một chu kì, theo chiều tăng của điện tích hạt nhân, tính base của oxide và hydroxide tương ứng giảm dần, đồng thời tính acid của chúng tăng dần.`,
    },
    {
      type: "text",
      text: r`Lưu ý: hydroxide của phi kim chính là acid có oxygen. Ví dụ hydroxide ứng với $\mathrm{SO_3}$ là $\mathrm{H_2SO_4}$. Oxide lưỡng tính như $\mathrm{Al_2O_3}$ tác dụng được với cả dung dịch acid và dung dịch base.`,
    },
    {
      type: "example",
      q: r`Cho các nguyên tố Na ($Z = 11$), Mg ($Z = 12$), Al ($Z = 13$), K ($Z = 19$). Sắp xếp các nguyên tố theo chiều bán kính nguyên tử tăng dần và theo chiều độ âm điện tăng dần.`,
      steps: [
        r`Xác định vị trí: Na, Mg, Al cùng ở chu kì 3, lần lượt thuộc nhóm IA, IIA, IIIA. K ở chu kì 4, nhóm IA, ngay dưới Na.`,
        r`Trong chu kì 3, điện tích hạt nhân tăng từ Na đến Al nên bán kính giảm: $\mathrm{Na > Mg > Al}$.`,
        r`Trong nhóm IA, K có nhiều hơn Na một lớp electron nên bán kính $\mathrm{K > Na}$.`,
        r`Bán kính tăng dần: Al, Mg, Na, K.`,
        r`Độ âm điện biến đổi ngược lại: tăng từ Na đến Al trong chu kì, và K nhỏ hơn Na trong nhóm.`,
        r`Độ âm điện tăng dần: K, Na, Mg, Al.`,
      ],
    },
    {
      type: "example",
      q: r`So sánh tính base của $\mathrm{NaOH}$, $\mathrm{Mg(OH)_2}$ và $\mathrm{Al(OH)_3}$.`,
      steps: [
        r`Na, Mg, Al cùng ở chu kì 3, xếp theo chiều điện tích hạt nhân tăng dần.`,
        r`Trong một chu kì, tính kim loại giảm dần: $\mathrm{Na > Mg > Al}$.`,
        r`Tính kim loại càng yếu thì tính base của hydroxide tương ứng càng yếu.`,
        r`Kết luận: tính base giảm dần theo thứ tự $\mathrm{NaOH}$, $\mathrm{Mg(OH)_2}$, $\mathrm{Al(OH)_3}$. Thực tế $\mathrm{NaOH}$ là base mạnh, $\mathrm{Mg(OH)_2}$ là base yếu, $\mathrm{Al(OH)_3}$ là hydroxide lưỡng tính.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho các nguyên tố F ($Z = 9$), P ($Z = 15$), S ($Z = 16$), Cl ($Z = 17$). Dãy nào xếp các nguyên tố theo chiều bán kính nguyên tử tăng dần?`,
      options: [r`F, Cl, S, P`, r`P, S, Cl, F`, r`F, P, S, Cl`, r`Cl, F, S, P`],
      answer: 0,
      steps: [
        r`P, S, Cl cùng ở chu kì 3, điện tích hạt nhân tăng dần nên bán kính giảm dần: $\mathrm{P > S > Cl}$.`,
        r`F và Cl cùng ở nhóm VIIA. F ở chu kì 2, có ít hơn Cl một lớp electron nên bán kính $\mathrm{F < Cl}$.`,
        r`Ghép lại: $\mathrm{F < Cl < S < P}$.`,
        r`Vậy bán kính tăng dần theo dãy F, Cl, S, P. Dãy P, S, Cl, F là chiều giảm dần.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong chu kì 3, đi từ Na đến Cl, bán kính nguyên tử giảm dần. Nguyên nhân chính là`,
      options: [
        r`số lớp electron của nguyên tử giảm dần.`,
        r`số electron ở lớp ngoài cùng giảm dần.`,
        r`điện tích hạt nhân tăng dần trong khi số lớp electron không đổi, nên hạt nhân hút electron lớp ngoài cùng mạnh dần.`,
        r`khối lượng nguyên tử tăng dần nên nguyên tử bị nén lại.`,
      ],
      answer: 2,
      explain: r`Các nguyên tử trong chu kì 3 đều có 3 lớp electron. Từ Na đến Cl, điện tích hạt nhân tăng từ $11+$ đến $17+$ nên lực hút với electron lớp ngoài cùng mạnh dần, lớp vỏ bị kéo sát vào hạt nhân. Số electron lớp ngoài cùng thật ra tăng từ 1 đến 7, còn khối lượng nguyên tử không quyết định kích thước nguyên tử.`,
    },
    {
      kind: "tf",
      q: r`Xét bốn nguyên tố: Mg ($Z = 12$), S ($Z = 16$), Cl ($Z = 17$) cùng ở chu kì 3 và Ca ($Z = 20$) ở chu kì 4, cùng nhóm IIA với Mg.`,
      statements: [
        {
          text: r`Bán kính nguyên tử của Ca lớn hơn của Mg.`,
          answer: true,
          explain: r`Ca và Mg cùng nhóm IIA. Ca ở chu kì 4, có nhiều hơn Mg một lớp electron nên bán kính nguyên tử lớn hơn.`,
        },
        {
          text: r`Tính kim loại của Mg mạnh hơn của Ca.`,
          answer: false,
          explain: r`Trong một nhóm A, theo chiều tăng của điện tích hạt nhân, tính kim loại tăng dần. Ca ở dưới Mg nên Ca có tính kim loại mạnh hơn.`,
        },
        {
          text: r`Độ âm điện của Cl lớn hơn của S.`,
          answer: true,
          explain: r`S và Cl cùng chu kì 3, Cl đứng sau S. Trong một chu kì, độ âm điện tăng dần theo chiều tăng của điện tích hạt nhân.`,
        },
        {
          text: r`$\mathrm{H_2SO_4}$ có tính acid mạnh hơn $\mathrm{HClO_4}$.`,
          answer: false,
          explain: r`Trong một chu kì, tính acid của hydroxide ứng với oxide cao nhất tăng dần. Cl đứng sau S nên $\mathrm{HClO_4}$ có tính acid mạnh hơn $\mathrm{H_2SO_4}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Cho Na ($Z = 11$), Mg ($Z = 12$), Al ($Z = 13$), K ($Z = 19$). Trong các hydroxide sau, chất nào có tính base mạnh nhất?`,
      options: [r`$\mathrm{Mg(OH)_2}$`, r`$\mathrm{NaOH}$`, r`$\mathrm{Al(OH)_3}$`, r`$\mathrm{KOH}$`],
      answer: 3,
      steps: [
        r`Tính kim loại của nguyên tố càng mạnh thì hydroxide tương ứng có tính base càng mạnh.`,
        r`Na, Mg, Al cùng chu kì 3: tính kim loại $\mathrm{Na > Mg > Al}$.`,
        r`K và Na cùng nhóm IA, K ở dưới Na: tính kim loại $\mathrm{K > Na}$.`,
        r`K có tính kim loại mạnh nhất nên $\mathrm{KOH}$ có tính base mạnh nhất.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho các oxide cao nhất của các nguyên tố chu kì 3: $\mathrm{Na_2O}$, $\mathrm{MgO}$, $\mathrm{Al_2O_3}$, $\mathrm{SiO_2}$, $\mathrm{P_2O_5}$, $\mathrm{SO_3}$, $\mathrm{Cl_2O_7}$. Có bao nhiêu chất trong dãy là oxide acid?`,
      answer: "4",
      steps: [
        r`$\mathrm{Na_2O}$ và $\mathrm{MgO}$ là oxide của kim loại mạnh: oxide base.`,
        r`$\mathrm{Al_2O_3}$ là oxide lưỡng tính, không xếp vào oxide acid.`,
        r`$\mathrm{SiO_2}$, $\mathrm{P_2O_5}$, $\mathrm{SO_3}$, $\mathrm{Cl_2O_7}$ là oxide của phi kim, ứng với các acid $\mathrm{H_2SiO_3}$, $\mathrm{H_3PO_4}$, $\mathrm{H_2SO_4}$, $\mathrm{HClO_4}$.`,
        r`Vậy có 4 oxide acid.`,
      ],
    },
    {
      kind: "choice",
      q: r`X, Y, T là ba nguyên tố có cấu hình electron lớp ngoài cùng lần lượt là $2s^2 2p^5$, $3s^2 3p^5$ và $3s^2 3p^3$. Dãy nào xếp các nguyên tố theo chiều tính phi kim tăng dần?`,
      options: [r`X, Y, T`, r`T, Y, X`, r`Y, T, X`, r`T, X, Y`],
      answer: 1,
      steps: [
        r`X có 2 lớp electron, 7 electron lớp ngoài cùng: chu kì 2, nhóm VIIA.`,
        r`Y: chu kì 3, nhóm VIIA. T: chu kì 3, nhóm VA.`,
        r`T và Y cùng chu kì 3, Y đứng sau T nên tính phi kim $\mathrm{T < Y}$.`,
        r`X và Y cùng nhóm VIIA, X ở trên Y nên tính phi kim $\mathrm{Y < X}$.`,
        r`Tính phi kim tăng dần: T, Y, X.`,
      ],
    },
  ],
};
