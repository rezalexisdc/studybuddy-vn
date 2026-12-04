// Vật lí 12, chương 4: Hiện tượng phóng xạ. Các tia phóng xạ.
const r = String.raw;

export default {
  title: "Hiện tượng phóng xạ. Các tia phóng xạ",
  goals: [
    r`Nêu được bản chất tự phát và ngẫu nhiên của hiện tượng phóng xạ.`,
    r`Phân biệt được các tia $\alpha$, $\beta^-$, $\beta^+$, $\gamma$ qua bản chất, khả năng ion hoá, khả năng đâm xuyên và độ lệch trong điện trường, từ trường.`,
    r`Viết được phương trình của các phân rã $\alpha$, $\beta^-$, $\beta^+$.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Năm 1896, Becquerel đặt một mẫu muối uranium lên tấm kính ảnh bọc kín bằng giấy đen rồi cất vào ngăn kéo tối. Vài ngày sau, tấm kính ảnh vẫn bị đen như đã phơi sáng. Mẫu muối đã tự phát ra một loại tia không nhìn thấy, xuyên qua được lớp giấy. Đó là lần đầu tiên con người phát hiện ra hiện tượng phóng xạ.`,
    },
    { type: "heading", text: "Hiện tượng phóng xạ" },
    {
      type: "key",
      title: "Phóng xạ",
      text: r`Phóng xạ là hiện tượng một hạt nhân không bền tự phát biến đổi thành hạt nhân khác, đồng thời phát ra các tia phóng xạ. Hạt nhân ban đầu gọi là hạt nhân mẹ, hạt nhân tạo thành gọi là hạt nhân con.`,
    },
    {
      type: "list",
      items: [
        r`Tự phát: sự phân rã do chính hạt nhân quyết định, không phụ thuộc vào nhiệt độ, áp suất hay việc chất đó ở dạng đơn chất hay hợp chất. Ta không thể làm cho nó nhanh lên hay chậm đi bằng cách đun nóng hay nén.`,
        r`Ngẫu nhiên: không thể biết trước một hạt nhân cụ thể sẽ phân rã lúc nào. Ta chỉ biết xác suất phân rã của nó. Với một số rất lớn hạt nhân thì quy luật thống kê mới hiện rõ (bài sau).`,
        r`Phóng xạ là phản ứng hạt nhân toả năng lượng và tuân theo các định luật bảo toàn số nucleon, điện tích.`,
      ],
    },
    { type: "heading", text: r`Phóng xạ $\alpha$` },
    {
      type: "key",
      title: r`Phân rã $\alpha$`,
      text: r`Tia $\alpha$ là dòng các hạt nhân helium $^4_2\mathrm{He}$. Phương trình: $^A_Z\mathrm{X} \rightarrow {}^{A-4}_{Z-2}\mathrm{Y} + {}^4_2\mathrm{He}$. Hạt nhân con có số nucleon giảm 4 và số proton giảm 2 (lùi 2 ô trong bảng tuần hoàn). Ví dụ: $^{226}_{88}\mathrm{Ra} \rightarrow {}^{222}_{86}\mathrm{Rn} + {}^4_2\mathrm{He}$.`,
    },
    { type: "heading", text: r`Phóng xạ $\beta$` },
    {
      type: "key",
      title: r`Phân rã $\beta^-$ và $\beta^+$`,
      text: r`Tia $\beta^-$ là dòng các electron $^{0}_{-1}\mathrm{e}$. Phương trình: $^A_Z\mathrm{X} \rightarrow {}^{A}_{Z+1}\mathrm{Y} + {}^{0}_{-1}\mathrm{e} + \tilde{\nu}$. Tia $\beta^+$ là dòng các positron $^{0}_{+1}\mathrm{e}$ (hạt có khối lượng bằng electron nhưng mang điện tích $+e$). Phương trình: $^A_Z\mathrm{X} \rightarrow {}^{A}_{Z-1}\mathrm{Y} + {}^{0}_{+1}\mathrm{e} + \nu$. Trong cả hai trường hợp, số nucleon $A$ không đổi.`,
    },
    {
      type: "text",
      text: r`Hạt nhân không chứa sẵn electron. Trong phân rã $\beta^-$, một neutron trong hạt nhân biến thành một proton và phát ra electron, nên $Z$ tăng 1. Trong phân rã $\beta^+$, một proton biến thành một neutron và phát ra positron, nên $Z$ giảm 1. Hạt $\nu$ (neutrino) và $\tilde{\nu}$ (phản neutrino) không mang điện, khối lượng rất nhỏ, gần như không tương tác với vật chất. Ví dụ: $^{14}_{6}\mathrm{C} \rightarrow {}^{14}_{7}\mathrm{N} + {}^{0}_{-1}\mathrm{e} + \tilde{\nu}$ và $^{18}_{9}\mathrm{F} \rightarrow {}^{18}_{8}\mathrm{O} + {}^{0}_{+1}\mathrm{e} + \nu$.`,
    },
    { type: "heading", text: r`Phóng xạ $\gamma$` },
    {
      type: "key",
      title: r`Tia $\gamma$`,
      text: r`Tia $\gamma$ là sóng điện từ có bước sóng rất ngắn (ngắn hơn tia X), tức là dòng các photon năng lượng cao. Sau khi phân rã $\alpha$ hoặc $\beta$, hạt nhân con thường ở trạng thái có năng lượng cao (trạng thái kích thích). Khi trở về trạng thái có năng lượng thấp hơn, nó phát ra tia $\gamma$. Phát tia $\gamma$ không làm thay đổi $A$ và $Z$ của hạt nhân.`,
    },
    { type: "heading", text: "So sánh tính chất các tia phóng xạ" },
    {
      type: "text",
      text: r`Các tia phóng xạ đều mang năng lượng và có thể ion hoá môi trường: khi đi qua vật chất, chúng làm bật electron ra khỏi nguyên tử. Tia nào ion hoá càng mạnh thì mất năng lượng càng nhanh, nên đâm xuyên càng kém.`,
    },
    {
      type: "table",
      table: {
        head: ["Tính chất", r`Tia $\alpha$`, r`Tia $\beta$`, r`Tia $\gamma$`],
        rows: [
          ["Bản chất", r`Hạt nhân $^4_2\mathrm{He}$`, r`Electron ($\beta^-$) hoặc positron ($\beta^+$)`, "Sóng điện từ bước sóng rất ngắn"],
          ["Điện tích", r`$+2e$`, r`$-e$ ($\beta^-$), $+e$ ($\beta^+$)`, "Không mang điện"],
          ["Tốc độ", r`Cỡ $2 \cdot 10^{7}\ \mathrm{m/s}$`, "Gần bằng tốc độ ánh sáng", "Bằng tốc độ ánh sáng"],
          ["Khả năng ion hoá", "Rất mạnh", "Yếu hơn tia α", "Yếu nhất"],
          ["Khả năng đâm xuyên", "Yếu: đi được vài cm trong không khí, bị tờ giấy chặn lại", "Trung bình: đi được vài mét trong không khí, bị lá nhôm dày vài mm chặn lại", "Mạnh nhất: xuyên qua được vài cm chì, chỉ yếu dần đi"],
          ["Trong điện trường, từ trường", "Bị lệch", "Bị lệch nhiều hơn, vì khối lượng nhỏ hơn rất nhiều", "Không bị lệch"],
        ],
      },
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg"><defs><marker id="px-m" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="3" fill="none"><path d="M100 30H300"/><path d="M100 170H300"/></g><rect x="14" y="86" width="44" height="28" fill="none" stroke="currentColor" stroke-width="1.5"/><g fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#px-m)"><path d="M58 100H326"/><path d="M58 100Q200 100 322 128"/><path d="M58 100Q170 100 268 40"/></g><g font-size="13" fill="currentColor"><text x="36" y="80" text-anchor="middle">nguồn</text><text x="200" y="22" text-anchor="middle">bản dương (+)</text><text x="200" y="190" text-anchor="middle">bản âm (−)</text><text x="276" y="56">β⁻</text><text x="312" y="86">γ</text><text x="300" y="146">α</text></g></svg>`,
      caption: r`Chùm tia phóng xạ đi qua điện trường giữa hai bản kim loại tích điện trái dấu: tia α lệch về phía bản âm, tia β⁻ lệch nhiều hơn về phía bản dương, tia γ đi thẳng.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg"><defs><marker id="px-n" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs><path d="M120 36V150" stroke="currentColor" stroke-width="2" fill="none"/><rect x="196" y="36" width="10" height="114" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><rect x="270" y="36" width="30" height="114" fill="currentColor" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><g fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#px-n)"><path d="M40 60H116"/><path d="M40 94H192"/><path d="M40 128H266"/></g><path d="M300 128H334" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#px-n)"/><g font-size="13" fill="currentColor"><text x="22" y="64" text-anchor="middle">α</text><text x="22" y="98" text-anchor="middle">β</text><text x="22" y="132" text-anchor="middle">γ</text><text x="120" y="24" text-anchor="middle">tờ giấy</text><text x="201" y="24" text-anchor="middle">nhôm vài mm</text><text x="290" y="24" text-anchor="middle">chì dày</text></g></svg>`,
      caption: r`Khả năng đâm xuyên: tờ giấy chặn được tia α, tấm nhôm dày vài mm chặn được tia β, còn tia γ xuyên qua cả tấm chì dày, chỉ yếu đi.`,
    },
    {
      type: "example",
      q: r`Đồng vị polonium $^{210}_{84}\mathrm{Po}$ phóng xạ $\alpha$. Đồng vị caesium $^{137}_{55}\mathrm{Cs}$ phóng xạ $\beta^-$. Viết phương trình của hai phân rã này. Cho biết nguyên tố có $Z = 82$ là chì (Pb), $Z = 56$ là barium (Ba).`,
      steps: [
        r`Phân rã $\alpha$: hạt nhân con có $A = 210 - 4 = 206$ và $Z = 84 - 2 = 82$, đó là chì.`,
        r`Phương trình: $^{210}_{84}\mathrm{Po} \rightarrow {}^{206}_{82}\mathrm{Pb} + {}^4_2\mathrm{He}$.`,
        r`Phân rã $\beta^-$: hạt nhân con có $A = 137$ (không đổi) và $Z = 55 + 1 = 56$, đó là barium.`,
        r`Phương trình: $^{137}_{55}\mathrm{Cs} \rightarrow {}^{137}_{56}\mathrm{Ba} + {}^{0}_{-1}\mathrm{e} + \tilde{\nu}$.`,
        r`Kiểm tra lại: ở mỗi phương trình, tổng số ở trên và tổng số ở dưới của hai vế đều bằng nhau.`,
      ],
    },
    {
      type: "example",
      q: r`Hạt nhân $^{238}_{92}\mathrm{U}$ sau một chuỗi phân rã $\alpha$ và $\beta^-$ biến thành hạt nhân bền $^{206}_{82}\mathrm{Pb}$. Chuỗi này có bao nhiêu phân rã $\alpha$ và bao nhiêu phân rã $\beta^-$?`,
      steps: [
        r`Gọi $x$ là số phân rã $\alpha$, $y$ là số phân rã $\beta^-$.`,
        r`Chỉ phân rã $\alpha$ làm giảm số nucleon (mỗi lần giảm 4): $238 - 4x = 206$, suy ra $x = 8$.`,
        r`Mỗi phân rã $\alpha$ làm $Z$ giảm 2, mỗi phân rã $\beta^-$ làm $Z$ tăng 1: $92 - 2x + y = 82$.`,
        r`Thay $x = 8$: $92 - 16 + y = 82$, suy ra $y = 6$.`,
        r`Vậy chuỗi có 8 phân rã $\alpha$ và 6 phân rã $\beta^-$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Phóng xạ là quá trình hạt nhân không bền tự phát biến đổi và phát ra tia phóng xạ, có tính ngẫu nhiên, không phụ thuộc điều kiện bên ngoài. Phân rã $\alpha$: $A$ giảm 4, $Z$ giảm 2. Phân rã $\beta^-$: $A$ không đổi, $Z$ tăng 1. Phân rã $\beta^+$: $A$ không đổi, $Z$ giảm 1. Tia $\gamma$ là sóng điện từ, không làm đổi $A$ và $Z$. Khả năng ion hoá giảm dần theo thứ tự $\alpha$, $\beta$, $\gamma$, còn khả năng đâm xuyên thì tăng dần theo thứ tự đó.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: cho rằng electron của tia $\beta^-$ bay ra từ lớp vỏ nguyên tử. Electron này sinh ra trong hạt nhân khi một neutron biến thành proton.`,
        r`Lỗi hay gặp: trong phân rã $\beta^-$ lại cho $Z$ giảm 1. Phát ra điện tích âm thì điện tích hạt nhân phải tăng: $Z$ tăng 1.`,
        r`Lỗi hay gặp: nghĩ tia ion hoá mạnh nhất thì đâm xuyên mạnh nhất. Thực tế ngược lại: tia $\alpha$ ion hoá mạnh nhất nhưng đâm xuyên kém nhất.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho một chùm tia phóng xạ đi vào vùng điện trường đều giữa hai bản kim loại tích điện trái dấu, theo phương song song với hai bản. Tia nào sau đây không bị lệch?`,
      options: [r`Tia $\alpha$.`, r`Tia $\beta^-$.`, r`Tia $\beta^+$.`, r`Tia $\gamma$.`],
      answer: 3,
      explain: r`Tia $\gamma$ là sóng điện từ, không mang điện nên không chịu lực điện và đi thẳng. Tia $\alpha$ và $\beta^+$ mang điện dương, tia $\beta^-$ mang điện âm nên đều bị lệch.`,
    },
    {
      kind: "choice",
      q: r`Hạt nhân radon $^{222}_{86}\mathrm{Rn}$ phóng xạ $\alpha$. Hạt nhân con tạo thành là`,
      options: [r`$^{218}_{84}\mathrm{Po}$.`, r`$^{222}_{87}\mathrm{Fr}$.`, r`$^{218}_{82}\mathrm{Pb}$.`, r`$^{226}_{88}\mathrm{Ra}$.`],
      answer: 0,
      steps: [
        r`Hạt $\alpha$ là $^4_2\mathrm{He}$.`,
        r`Bảo toàn số nucleon: $A = 222 - 4 = 218$.`,
        r`Bảo toàn điện tích: $Z = 86 - 2 = 84$.`,
        r`Hạt nhân con là $^{218}_{84}\mathrm{Po}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nguồn cobalt $^{60}_{27}\mathrm{Co}$ dùng trong y tế phóng xạ $\beta^-$ tạo thành hạt nhân nickel (Ni) ở trạng thái kích thích. Ngay sau đó hạt nhân nickel này phát ra tia $\gamma$ để trở về trạng thái cơ bản.`,
      statements: [
        {
          text: r`Hạt nhân nickel tạo thành có 28 proton.`,
          answer: true,
          explain: r`Phân rã $\beta^-$ làm $Z$ tăng 1: $Z = 27 + 1 = 28$. Hạt nhân con là $^{60}_{28}\mathrm{Ni}$.`,
        },
        {
          text: r`Sau phân rã $\beta^-$, số nucleon của hạt nhân giảm đi 1.`,
          answer: false,
          explain: r`Trong phân rã $\beta^-$, một neutron biến thành một proton nên tổng số nucleon vẫn là 60.`,
        },
        {
          text: r`Khi phát ra tia $\gamma$, hạt nhân nickel biến thành hạt nhân của nguyên tố khác.`,
          answer: false,
          explain: r`Tia $\gamma$ là sóng điện từ, không mang điện tích. Phát tia $\gamma$ chỉ làm giảm năng lượng của hạt nhân, không làm đổi $A$ và $Z$, nên hạt nhân vẫn là nickel.`,
        },
        {
          text: r`Một tấm nhôm dày vài milimét chặn được hầu hết tia $\beta^-$ của nguồn nhưng tia $\gamma$ vẫn xuyên qua được.`,
          answer: true,
          explain: r`Tia $\beta$ bị lá nhôm dày vài mm chặn lại. Tia $\gamma$ đâm xuyên mạnh hơn nhiều, phải dùng chì hoặc bê tông dày mới làm nó yếu đi đáng kể.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một học sinh đặt ống đếm tia phóng xạ gần một nguồn phóng xạ chỉ phát ra một loại tia. Khi chắn giữa nguồn và ống đếm một tờ giấy, số đếm gần như không đổi. Khi thay tờ giấy bằng tấm nhôm dày $5\ \mathrm{mm}$, số đếm giảm xuống gần bằng số đếm khi không có nguồn. Nguồn này phát ra tia gì?`,
      options: [r`Tia $\alpha$.`, r`Tia $\gamma$.`, r`Tia $\beta$.`, r`Chùm neutron.`],
      answer: 2,
      steps: [
        r`Tờ giấy không chặn được tia này, nên đó không phải là tia $\alpha$.`,
        r`Tấm nhôm dày $5\ \mathrm{mm}$ chặn gần hết tia này, nên đó không phải là tia $\gamma$ (tia $\gamma$ xuyên qua nhôm mỏng dễ dàng).`,
        r`Vậy nguồn phát ra tia $\beta$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Đồng vị fluorine $^{18}_{9}\mathrm{F}$ dùng trong chụp cắt lớp PET phóng xạ $\beta^+$. Hạt nhân con tạo thành là`,
      options: [r`$^{18}_{10}\mathrm{Ne}$.`, r`$^{18}_{8}\mathrm{O}$.`, r`$^{17}_{9}\mathrm{F}$.`, r`$^{14}_{7}\mathrm{N}$.`],
      answer: 1,
      steps: [
        r`Tia $\beta^+$ là positron $^{0}_{+1}\mathrm{e}$.`,
        r`Số nucleon không đổi: $A = 18$.`,
        r`Bảo toàn điện tích: $9 = Z + 1$, suy ra $Z = 8$.`,
        r`Hạt nhân con là $^{18}_{8}\mathrm{O}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hạt nhân thorium $^{232}_{90}\mathrm{Th}$ sau một chuỗi phân rã $\alpha$ và $\beta^-$ biến thành hạt nhân bền $^{208}_{82}\mathrm{Pb}$. Chuỗi này có bao nhiêu phân rã $\beta^-$?`,
      answer: "4",
      steps: [
        r`Gọi $x$ là số phân rã $\alpha$, $y$ là số phân rã $\beta^-$.`,
        r`Số nucleon: $232 - 4x = 208$, suy ra $x = 6$.`,
        r`Điện tích: $90 - 2x + y = 82$.`,
        r`Thay $x = 6$: $90 - 12 + y = 82$, suy ra $y = 4$.`,
        r`Vậy chuỗi có 4 phân rã $\beta^-$ (và 6 phân rã $\alpha$).`,
      ],
    },
  ],
};
