// Vật lí 12, chương 4: Phản ứng hạt nhân. Phân hạch và nhiệt hạch.
const r = String.raw;

export default {
  title: "Phản ứng hạt nhân. Phân hạch và nhiệt hạch",
  goals: [
    r`Viết và cân bằng được phương trình phản ứng hạt nhân bằng định luật bảo toàn số nucleon và bảo toàn điện tích.`,
    r`Tính được năng lượng toả ra hoặc thu vào của một phản ứng hạt nhân từ khối lượng hoặc từ năng lượng liên kết.`,
    r`Mô tả được phản ứng phân hạch, phản ứng dây chuyền và phản ứng nhiệt hạch.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Mặt Trời đã chiếu sáng hơn 4 tỉ năm mà chưa tắt. Nếu Mặt Trời chỉ đốt cháy nhiên liệu như một đống than khổng lồ thì nó đã tắt từ lâu. Nguồn năng lượng của nó đến từ phản ứng giữa các hạt nhân, mạnh hơn phản ứng hoá học hàng triệu lần.`,
    },
    { type: "heading", text: "Phản ứng hạt nhân là gì?" },
    {
      type: "key",
      title: "Phản ứng hạt nhân",
      text: r`Phản ứng hạt nhân là quá trình biến đổi hạt nhân này thành hạt nhân khác. Có hai loại: phản ứng hạt nhân tự phát (một hạt nhân không bền tự phân rã, ví dụ phóng xạ) và phản ứng hạt nhân kích thích (các hạt nhân tương tác với nhau hoặc với hạt khác, ví dụ phân hạch, nhiệt hạch).`,
    },
    {
      type: "text",
      text: r`Phản ứng hoá học chỉ sắp xếp lại các electron ở lớp vỏ, các nguyên tố vẫn giữ nguyên. Phản ứng hạt nhân thì làm thay đổi chính hạt nhân, nên nguyên tố này có thể biến thành nguyên tố khác. Một số hạt hay gặp trong phương trình: proton $^1_1\mathrm{p}$, neutron $^1_0\mathrm{n}$, electron $^{0}_{-1}\mathrm{e}$, hạt $\alpha$ là $^4_2\mathrm{He}$.`,
    },
    { type: "heading", text: "Các định luật bảo toàn" },
    {
      type: "key",
      title: "Bảo toàn số nucleon và điện tích",
      text: r`Xét phản ứng $^{A_1}_{Z_1}\mathrm{A} + {}^{A_2}_{Z_2}\mathrm{B} \rightarrow {}^{A_3}_{Z_3}\mathrm{C} + {}^{A_4}_{Z_4}\mathrm{D}$. Bảo toàn số nucleon: $A_1 + A_2 = A_3 + A_4$ (tổng các số ở trên của hai vế bằng nhau). Bảo toàn điện tích: $Z_1 + Z_2 = Z_3 + Z_4$ (tổng các số ở dưới của hai vế bằng nhau).`,
    },
    {
      type: "text",
      text: r`Phản ứng hạt nhân còn tuân theo định luật bảo toàn năng lượng toàn phần (gồm cả năng lượng nghỉ $mc^2$ và động năng) và bảo toàn động lượng. Lưu ý: khối lượng nghỉ không được bảo toàn, và số proton, số neutron riêng từng loại cũng có thể thay đổi.`,
    },
    {
      type: "example",
      q: r`Khi hấp thụ một neutron, hạt nhân $^{235}_{92}\mathrm{U}$ có thể vỡ theo phương trình $^1_0\mathrm{n} + {}^{235}_{92}\mathrm{U} \rightarrow {}^{141}_{56}\mathrm{Ba} + {}^{A}_{Z}\mathrm{X} + 3\,{}^1_0\mathrm{n}$. Xác định hạt nhân X.`,
      steps: [
        r`Bảo toàn số nucleon: $1 + 235 = 141 + A + 3 \cdot 1$.`,
        r`Suy ra $A = 236 - 144 = 92$.`,
        r`Bảo toàn điện tích: $0 + 92 = 56 + Z + 3 \cdot 0$, suy ra $Z = 36$.`,
        r`Nguyên tố có $Z = 36$ là krypton. Vậy X là $^{92}_{36}\mathrm{Kr}$.`,
      ],
    },
    { type: "heading", text: "Năng lượng của phản ứng hạt nhân" },
    {
      type: "key",
      title: "Năng lượng toả ra hay thu vào",
      text: r`Gọi $m_{tr}$ là tổng khối lượng các hạt trước phản ứng, $m_s$ là tổng khối lượng các hạt sau phản ứng. Năng lượng của phản ứng: $W = (m_{tr} - m_s)c^2$. Nếu $W > 0$ (khối lượng giảm) thì phản ứng toả năng lượng. Nếu $W < 0$ (khối lượng tăng) thì phản ứng thu năng lượng, phải cung cấp năng lượng $|W|$ thì phản ứng mới xảy ra. Cũng có thể tính theo năng lượng liên kết: $W = E_{lk\,(sau)} - E_{lk\,(tr)}$, tức tổng năng lượng liên kết của các hạt nhân sau phản ứng trừ tổng năng lượng liên kết của các hạt nhân trước phản ứng.`,
    },
    {
      type: "text",
      text: r`Hiểu đơn giản: phản ứng toả năng lượng khi các hạt nhân tạo thành bền vững hơn các hạt nhân ban đầu. Hạt proton, neutron đứng riêng rẽ có năng lượng liên kết bằng 0.`,
    },
    {
      type: "example",
      q: r`Tính năng lượng toả ra của phản ứng $^2_1\mathrm{H} + {}^3_1\mathrm{H} \rightarrow {}^4_2\mathrm{He} + {}^1_0\mathrm{n}$. Cho khối lượng các hạt nhân: $m_\mathrm{D} = 2{,}01355\ \mathrm{amu}$, $m_\mathrm{T} = 3{,}01550\ \mathrm{amu}$, $m_\mathrm{He} = 4{,}00150\ \mathrm{amu}$, $m_n = 1{,}00866\ \mathrm{amu}$ và $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$.`,
      steps: [
        r`Khối lượng trước phản ứng: $m_{tr} = 2{,}01355 + 3{,}01550 = 5{,}02905\ \mathrm{amu}$.`,
        r`Khối lượng sau phản ứng: $m_s = 4{,}00150 + 1{,}00866 = 5{,}01016\ \mathrm{amu}$.`,
        r`Độ giảm khối lượng: $m_{tr} - m_s = 0{,}01889\ \mathrm{amu} > 0$, nên phản ứng toả năng lượng.`,
        r`$W = 0{,}01889 \cdot 931{,}5 \approx 17{,}6\ \mathrm{MeV}$.`,
        r`Vậy mỗi phản ứng toả ra khoảng $17{,}6\ \mathrm{MeV}$.`,
      ],
    },
    { type: "heading", text: "Phản ứng phân hạch" },
    {
      type: "key",
      title: "Phân hạch",
      text: r`Phân hạch là phản ứng trong đó một hạt nhân nặng vỡ thành hai hạt nhân nhẹ hơn, kèm theo vài neutron. Ví dụ: $^1_0\mathrm{n} + {}^{235}_{92}\mathrm{U} \rightarrow {}^{141}_{56}\mathrm{Ba} + {}^{92}_{36}\mathrm{Kr} + 3\,{}^1_0\mathrm{n}$. Mỗi phân hạch của $^{235}_{92}\mathrm{U}$ toả ra khoảng $200\ \mathrm{MeV}$.`,
    },
    {
      type: "text",
      text: r`Mỗi phân hạch của $^{235}_{92}\mathrm{U}$ sinh ra trung bình khoảng 2,5 neutron. Các neutron này có thể bắn vào những hạt nhân $^{235}_{92}\mathrm{U}$ khác, gây ra các phân hạch tiếp theo. Cứ thế, phản ứng nối tiếp nhau thành phản ứng phân hạch dây chuyền.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg"><defs><marker id="puhn-m" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#puhn-m)"><path d="M14 100H50"/><path d="M80 90L172 42"/><path d="M82 100H170"/><path d="M80 110L172 158"/><path d="M212 30L296 14"/><path d="M212 38L296 50"/><path d="M212 94L296 80"/><path d="M212 106L296 120"/><path d="M212 150L296 138"/><path d="M212 162L296 186"/></g><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="66" cy="100" r="15"/><circle cx="192" cy="34" r="15"/><circle cx="192" cy="100" r="15"/><circle cx="192" cy="166" r="15"/></g><g fill="#38b6ff" stroke="currentColor" stroke-width="1"><circle cx="112" cy="62" r="8"/><circle cx="112" cy="138" r="8"/><circle cx="244" cy="66" r="6"/><circle cx="244" cy="132" r="6"/></g><g font-size="12" fill="currentColor" text-anchor="middle"><text x="66" y="104">U</text><text x="192" y="38">U</text><text x="192" y="104">U</text><text x="192" y="170">U</text><text x="30" y="92">n</text><text x="140" y="92">n</text><text x="102" y="42">mảnh vỡ</text><text x="320" y="104">...</text></g></svg>`,
      caption: r`Phản ứng dây chuyền: một neutron (n) làm vỡ một hạt nhân U-235, các neutron sinh ra lại làm vỡ những hạt nhân U-235 khác.`,
    },
    {
      type: "list",
      items: [
        r`Nếu trung bình sau mỗi phân hạch có đúng 1 neutron gây được phân hạch tiếp theo thì phản ứng dây chuyền tự duy trì, năng lượng toả ra đều đặn. Lò phản ứng hạt nhân hoạt động ở chế độ này.`,
        r`Nếu con số đó nhỏ hơn 1 thì phản ứng tắt dần.`,
        r`Nếu con số đó lớn hơn 1 thì số phân hạch tăng rất nhanh, năng lượng toả ra dữ dội (bom nguyên tử).`,
        r`Muốn phản ứng dây chuyền duy trì được, khối nhiên liệu phải đủ lớn để neutron ít bị thoát ra ngoài. Khối lượng tối thiểu đó gọi là khối lượng tới hạn.`,
      ],
    },
    { type: "heading", text: "Phản ứng nhiệt hạch" },
    {
      type: "key",
      title: "Nhiệt hạch",
      text: r`Nhiệt hạch (còn gọi là tổng hợp hạt nhân) là phản ứng trong đó hai hạt nhân nhẹ kết hợp lại thành một hạt nhân nặng hơn. Ví dụ: $^2_1\mathrm{H} + {}^3_1\mathrm{H} \rightarrow {}^4_2\mathrm{He} + {}^1_0\mathrm{n}$, toả ra khoảng $17{,}6\ \mathrm{MeV}$.`,
    },
    {
      type: "text",
      text: r`Các hạt nhân đều mang điện dương nên đẩy nhau. Muốn chúng lại đủ gần để lực hạt nhân kéo chúng dính vào nhau, chúng phải chuyển động rất nhanh, tức nhiệt độ phải rất cao: cỡ hàng chục đến hàng trăm triệu kelvin. Vì thế phản ứng mới có tên là nhiệt hạch. Trong lòng Mặt Trời và các ngôi sao, hydrogen liên tục tổng hợp thành helium, đó là nguồn năng lượng của chúng.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Phân hạch", "Nhiệt hạch"],
        rows: [
          ["Quá trình", "Một hạt nhân nặng vỡ thành hai hạt nhân nhẹ hơn", "Hai hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn"],
          ["Điều kiện", "Hạt nhân nặng hấp thụ neutron", "Nhiệt độ rất cao (hàng chục triệu kelvin trở lên)"],
          ["Năng lượng", "Toả năng lượng", "Toả năng lượng"],
          ["Có ở đâu", "Lò phản ứng của nhà máy điện hạt nhân", "Mặt Trời và các ngôi sao"],
        ],
      },
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Phản ứng hạt nhân bảo toàn số nucleon, điện tích, năng lượng toàn phần và động lượng, nhưng không bảo toàn khối lượng nghỉ. Năng lượng phản ứng: $W = (m_{tr} - m_s)c^2 = E_{lk\,(sau)} - E_{lk\,(tr)}$, $W > 0$ là toả, $W < 0$ là thu. Phân hạch: hạt nhân nặng hấp thụ neutron rồi vỡ đôi, sinh thêm neutron nên có thể xảy ra dây chuyền. Nhiệt hạch: hai hạt nhân nhẹ kết hợp ở nhiệt độ rất cao, là nguồn năng lượng của Mặt Trời.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: cho rằng khối lượng được bảo toàn trong phản ứng hạt nhân. Chỉ số nucleon được bảo toàn, khối lượng nghỉ thì không.`,
        r`Lỗi hay gặp: lấy khối lượng sau trừ khối lượng trước nên sai dấu. Phản ứng toả năng lượng khi khối lượng sau nhỏ hơn khối lượng trước.`,
        r`Lỗi hay gặp: quên nhân hệ số khi cân bằng, ví dụ $3\,{}^1_0\mathrm{n}$ đóng góp 3 nucleon chứ không phải 1.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Năm 1919, Rutherford bắn hạt $\alpha$ vào khí nitrogen và thực hiện được phản ứng hạt nhân nhân tạo đầu tiên: $^4_2\mathrm{He} + {}^{14}_{7}\mathrm{N} \rightarrow {}^{17}_{8}\mathrm{O} + \mathrm{X}$. Hạt X là`,
      options: [r`neutron.`, r`electron.`, r`proton.`, r`positron.`],
      answer: 2,
      steps: [
        r`Bảo toàn số nucleon: $4 + 14 = 17 + A$, suy ra $A = 1$.`,
        r`Bảo toàn điện tích: $2 + 7 = 8 + Z$, suy ra $Z = 1$.`,
        r`Hạt có $A = 1$, $Z = 1$ là proton $^1_1\mathrm{p}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Xét phản ứng $^2_1\mathrm{H} + {}^2_1\mathrm{H} \rightarrow {}^3_2\mathrm{He} + {}^1_0\mathrm{n}$. Năng lượng liên kết của hạt nhân $^2_1\mathrm{H}$ là $2{,}23\ \mathrm{MeV}$, của hạt nhân $^3_2\mathrm{He}$ là $7{,}72\ \mathrm{MeV}$. Phản ứng này`,
      options: [r`toả năng lượng $3{,}26\ \mathrm{MeV}$.`, r`thu năng lượng $3{,}26\ \mathrm{MeV}$.`, r`toả năng lượng $5{,}49\ \mathrm{MeV}$.`, r`thu năng lượng $5{,}49\ \mathrm{MeV}$.`],
      answer: 0,
      steps: [
        r`Trước phản ứng có hai hạt nhân $^2_1\mathrm{H}$: tổng năng lượng liên kết là $2 \cdot 2{,}23 = 4{,}46\ \mathrm{MeV}$.`,
        r`Sau phản ứng: $^3_2\mathrm{He}$ có $7{,}72\ \mathrm{MeV}$, neutron tự do có năng lượng liên kết bằng 0.`,
        r`$W = 7{,}72 - 4{,}46 = 3{,}26\ \mathrm{MeV} > 0$.`,
        r`Phản ứng toả năng lượng $3{,}26\ \mathrm{MeV}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong lò phản ứng hạt nhân, một hạt nhân $^{235}_{92}\mathrm{U}$ hấp thụ một neutron rồi phân hạch theo phương trình $^1_0\mathrm{n} + {}^{235}_{92}\mathrm{U} \rightarrow {}^{95}_{39}\mathrm{Y} + {}^{138}_{53}\mathrm{I} + k\,{}^1_0\mathrm{n}$. Coi mỗi phân hạch toả ra $200\ \mathrm{MeV}$. Lấy $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$, $1\ \mathrm{MeV} = 1{,}6 \cdot 10^{-13}\ \mathrm{J}$, khối lượng mol của $^{235}_{92}\mathrm{U}$ là $235\ \mathrm{g/mol}$.`,
      statements: [
        {
          text: r`Số neutron sinh ra trong phản ứng trên là $k = 3$.`,
          answer: true,
          steps: [r`Bảo toàn số nucleon: $1 + 235 = 95 + 138 + k$.`, r`$k = 236 - 233 = 3$.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Nếu $1\ \mathrm{g}$ $^{235}_{92}\mathrm{U}$ phân hạch hết thì năng lượng toả ra khoảng $8{,}2 \cdot 10^{10}\ \mathrm{J}$.`,
          answer: true,
          steps: [
            r`Số hạt nhân trong $1\ \mathrm{g}$: $N = \dfrac{1}{235} \cdot 6{,}02 \cdot 10^{23} \approx 2{,}56 \cdot 10^{21}$.`,
            r`Năng lượng toả ra: $2{,}56 \cdot 10^{21} \cdot 200 = 5{,}12 \cdot 10^{23}\ \mathrm{MeV}$.`,
            r`Đổi ra jun: $5{,}12 \cdot 10^{23} \cdot 1{,}6 \cdot 10^{-13} \approx 8{,}2 \cdot 10^{10}\ \mathrm{J}$.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Tổng khối lượng nghỉ của các hạt sau phản ứng lớn hơn tổng khối lượng nghỉ của các hạt trước phản ứng.`,
          answer: false,
          explain: r`Phản ứng toả năng lượng nên tổng khối lượng nghỉ sau phản ứng phải nhỏ hơn trước phản ứng. Phần khối lượng giảm đi ứng với năng lượng toả ra.`,
        },
        {
          text: r`Để lò hoạt động ổn định với công suất không đổi, trung bình sau mỗi phân hạch phải có 3 neutron gây ra phân hạch tiếp theo.`,
          answer: false,
          explain: r`Muốn công suất không đổi thì trung bình mỗi phân hạch chỉ được có đúng 1 neutron gây ra phân hạch tiếp theo. Các neutron thừa được các thanh điều khiển hấp thụ. Nếu cả 3 neutron đều gây phân hạch thì số phân hạch tăng rất nhanh, không kiểm soát được.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao phản ứng nhiệt hạch chỉ xảy ra ở nhiệt độ rất cao?`,
      options: [
        r`Vì phản ứng nhiệt hạch là phản ứng thu năng lượng.`,
        r`Vì các hạt nhân phải có động năng lớn để thắng lực đẩy tĩnh điện và lại gần nhau.`,
        r`Vì ở nhiệt độ cao các hạt nhân nặng mới vỡ ra thành hạt nhân nhẹ.`,
        r`Vì nhiệt độ cao mới tạo ra đủ neutron để duy trì phản ứng dây chuyền.`,
      ],
      answer: 1,
      explain: r`Các hạt nhân đều mang điện dương nên đẩy nhau. Chỉ khi nhiệt độ rất cao, chúng mới chuyển động đủ nhanh để tiến lại gần nhau tới khoảng cách mà lực hạt nhân có tác dụng. Nhiệt hạch là phản ứng toả năng lượng và không cần neutron để duy trì.`,
    },
    {
      kind: "short",
      q: r`Bắn một proton vào hạt nhân $^{7}_{3}\mathrm{Li}$ thì xảy ra phản ứng $^1_1\mathrm{p} + {}^{7}_{3}\mathrm{Li} \rightarrow 2\,{}^4_2\mathrm{He}$. Cho khối lượng các hạt nhân: $m_p = 1{,}00728\ \mathrm{amu}$, $m_\mathrm{Li} = 7{,}01436\ \mathrm{amu}$, $m_\mathrm{He} = 4{,}00150\ \mathrm{amu}$ và $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Phản ứng toả ra bao nhiêu $\mathrm{MeV}$ (làm tròn đến hàng phần mười)?`,
      answer: "17,4",
      steps: [
        r`Khối lượng trước phản ứng: $m_{tr} = 1{,}00728 + 7{,}01436 = 8{,}02164\ \mathrm{amu}$.`,
        r`Khối lượng sau phản ứng: $m_s = 2 \cdot 4{,}00150 = 8{,}00300\ \mathrm{amu}$.`,
        r`Độ giảm khối lượng: $m_{tr} - m_s = 0{,}01864\ \mathrm{amu}$.`,
        r`$W = 0{,}01864 \cdot 931{,}5 \approx 17{,}36\ \mathrm{MeV}$.`,
        r`Làm tròn đến hàng phần mười: $17{,}4\ \mathrm{MeV}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Lò phản ứng của một nhà máy điện hạt nhân có công suất toả nhiệt $3\,000\ \mathrm{MW}$, dùng nhiên liệu $^{235}_{92}\mathrm{U}$. Coi mỗi phân hạch toả ra $200\ \mathrm{MeV}$. Lấy $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$, $1\ \mathrm{MeV} = 1{,}6 \cdot 10^{-13}\ \mathrm{J}$, khối lượng mol của $^{235}_{92}\mathrm{U}$ là $235\ \mathrm{g/mol}$. Mỗi ngày ($86\,400\ \mathrm{s}$) lò tiêu thụ bao nhiêu kilôgam $^{235}_{92}\mathrm{U}$ (làm tròn đến hàng phần mười)?`,
      answer: "3,2",
      steps: [
        r`Năng lượng toả ra trong một ngày: $E = 3\,000 \cdot 10^{6} \cdot 86\,400 = 2{,}592 \cdot 10^{14}\ \mathrm{J}$.`,
        r`Năng lượng mỗi phân hạch: $200 \cdot 1{,}6 \cdot 10^{-13} = 3{,}2 \cdot 10^{-11}\ \mathrm{J}$.`,
        r`Số phân hạch trong một ngày: $N = \dfrac{2{,}592 \cdot 10^{14}}{3{,}2 \cdot 10^{-11}} = 8{,}1 \cdot 10^{24}$.`,
        r`Khối lượng: $m = \dfrac{N}{N_A} \cdot 235 = \dfrac{8{,}1 \cdot 10^{24}}{6{,}02 \cdot 10^{23}} \cdot 235 \approx 3\,162\ \mathrm{g}$.`,
        r`Vậy mỗi ngày lò tiêu thụ khoảng $3{,}2\ \mathrm{kg}$ $^{235}_{92}\mathrm{U}$.`,
      ],
    },
  ],
};
