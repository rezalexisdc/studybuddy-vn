// Vật lí 12, chương 4: Độ hụt khối và năng lượng liên kết hạt nhân.
const r = String.raw;

export default {
  title: "Độ hụt khối và năng lượng liên kết hạt nhân",
  goals: [
    r`Dùng được hệ thức Einstein $E = mc^2$ và quy đổi $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$.`,
    r`Tính được độ hụt khối, năng lượng liên kết và năng lượng liên kết riêng của một hạt nhân.`,
    r`So sánh được mức độ bền vững của các hạt nhân dựa vào năng lượng liên kết riêng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Các proton trong hạt nhân đều mang điện dương nên đẩy nhau rất mạnh, vậy mà hạt nhân vẫn không vỡ ra. Lạ hơn nữa, nếu cân từng nucleon riêng rẽ rồi cộng lại thì kết quả luôn lớn hơn khối lượng của hạt nhân. Phần khối lượng "biến mất" ấy chính là chìa khoá để hiểu năng lượng hạt nhân.`,
    },
    { type: "heading", text: "Lực hạt nhân" },
    {
      type: "key",
      title: "Lực hạt nhân",
      text: r`Lực hạt nhân là lực hút rất mạnh giữa các nucleon, giữ chúng lại với nhau trong hạt nhân. Lực này không phụ thuộc vào điện tích (hút cả proton với proton, neutron với neutron, proton với neutron) và chỉ tác dụng khi hai nucleon ở rất gần nhau, trong phạm vi cỡ kích thước hạt nhân ($10^{-15}\ \mathrm{m}$).`,
    },
    {
      type: "text",
      text: r`Lực hạt nhân không phải là lực tĩnh điện, cũng không phải là lực hấp dẫn. Trong phạm vi hạt nhân, nó mạnh hơn lực đẩy tĩnh điện giữa các proton nên hạt nhân mới tồn tại được.`,
    },
    { type: "heading", text: "Khối lượng và năng lượng" },
    {
      type: "key",
      title: "Hệ thức Einstein",
      text: r`Một vật có khối lượng $m$ thì có năng lượng $E = mc^2$, trong đó $c = 3 \cdot 10^{8}\ \mathrm{m/s}$ là tốc độ ánh sáng trong chân không, $m$ tính bằng $\mathrm{kg}$ và $E$ tính bằng $\mathrm{J}$. Khối lượng và năng lượng luôn đi cùng nhau: khi khối lượng của một hệ giảm đi $\Delta m$ thì hệ đã toả ra năng lượng $\Delta m \cdot c^2$.`,
    },
    {
      type: "text",
      text: r`Trong vật lí hạt nhân, năng lượng thường đo bằng $\mathrm{MeV}$: $1\ \mathrm{MeV} = 1{,}6 \cdot 10^{-13}\ \mathrm{J}$. Từ $E = mc^2$ suy ra khối lượng có thể đo bằng đơn vị $\mathrm{MeV}/c^2$. Quy đổi cần nhớ: $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$, nghĩa là khối lượng $1\ \mathrm{amu}$ ứng với năng lượng $931{,}5\ \mathrm{MeV}$.`,
    },
    { type: "heading", text: "Độ hụt khối và năng lượng liên kết" },
    {
      type: "key",
      title: "Độ hụt khối",
      text: r`Khối lượng $m_\mathrm{X}$ của hạt nhân $^A_Z\mathrm{X}$ luôn nhỏ hơn tổng khối lượng các nucleon tạo thành nó. Độ chênh lệch đó gọi là độ hụt khối: $\Delta m = Z m_p + (A - Z) m_n - m_\mathrm{X}$, với $m_p$, $m_n$ là khối lượng của proton và neutron.`,
    },
    {
      type: "key",
      title: "Năng lượng liên kết",
      text: r`Năng lượng liên kết của hạt nhân là năng lượng tối thiểu cần cung cấp để tách hạt nhân thành các nucleon riêng rẽ: $E_{lk} = \Delta m \cdot c^2$. Nếu $\Delta m$ tính bằng $\mathrm{amu}$ thì $E_{lk} = \Delta m \cdot 931{,}5\ \mathrm{MeV}$. Đó cũng là năng lượng toả ra khi các nucleon riêng rẽ kết hợp lại thành hạt nhân.`,
    },
    {
      type: "example",
      q: r`Hạt nhân helium $^4_2\mathrm{He}$ có khối lượng $4{,}0015\ \mathrm{amu}$. Cho $m_p = 1{,}00728\ \mathrm{amu}$, $m_n = 1{,}00866\ \mathrm{amu}$ và $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Tính độ hụt khối và năng lượng liên kết của hạt nhân này.`,
      steps: [
        r`Hạt nhân có $Z = 2$ proton và $A - Z = 2$ neutron.`,
        r`Tổng khối lượng các nucleon: $2 \cdot 1{,}00728 + 2 \cdot 1{,}00866 = 4{,}03188\ \mathrm{amu}$.`,
        r`Độ hụt khối: $\Delta m = 4{,}03188 - 4{,}0015 = 0{,}03038\ \mathrm{amu}$.`,
        r`Năng lượng liên kết: $E_{lk} = 0{,}03038 \cdot 931{,}5 \approx 28{,}3\ \mathrm{MeV}$.`,
        r`Vậy muốn tách hạt nhân $^4_2\mathrm{He}$ thành 4 nucleon riêng rẽ cần ít nhất khoảng $28{,}3\ \mathrm{MeV}$.`,
      ],
    },
    { type: "heading", text: "Năng lượng liên kết riêng và độ bền vững" },
    {
      type: "text",
      text: r`Hạt nhân càng nhiều nucleon thì năng lượng liên kết thường càng lớn, nên không thể dùng $E_{lk}$ để so sánh độ bền của hai hạt nhân khác nhau. Muốn so sánh công bằng, ta chia đều năng lượng liên kết cho số nucleon.`,
    },
    {
      type: "key",
      title: "Năng lượng liên kết riêng",
      text: r`Năng lượng liên kết riêng là năng lượng liên kết tính cho một nucleon: $E_{lkr} = \dfrac{E_{lk}}{A}$, đơn vị thường dùng là $\mathrm{MeV/nucleon}$. Hạt nhân có năng lượng liên kết riêng càng lớn thì càng bền vững.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 -10 340 235" xmlns="http://www.w3.org/2000/svg"><defs><marker id="nllk-m" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M40 190H328" marker-end="url(#nllk-m)"/><path d="M40 190V14" marker-end="url(#nllk-m)"/><path d="M96.3 190v5M152.5 190v5M208.8 190v5M265 190v5M40 154h-5M40 118h-5M40 82h-5M40 46h-5"/></g><path d="M103 31.8V190" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"/><polyline points="42.2,170.0 43.4,143.7 44.5,62.7 47.9,89.2 53.5,51.8 58.0,46.4 85.0,35.2 103.0,31.8 134.5,33.0 175.0,37.0 202.0,40.1 261.6,47.4 274.0,48.3 307.8,53.7" fill="none" stroke="#38b6ff" stroke-width="2"/><g fill="currentColor"><circle cx="42.2" cy="170" r="2.5"/><circle cx="44.5" cy="62.7" r="2.5"/><circle cx="53.5" cy="51.8" r="2.5"/><circle cx="103" cy="31.8" r="2.5"/><circle cx="307.8" cy="53.7" r="2.5"/></g><g font-size="12" fill="currentColor"><text x="96.3" y="208" text-anchor="middle">50</text><text x="152.5" y="208" text-anchor="middle">100</text><text x="208.8" y="208" text-anchor="middle">150</text><text x="265" y="208" text-anchor="middle">200</text><text x="30" y="158" text-anchor="end">2</text><text x="30" y="122" text-anchor="end">4</text><text x="30" y="86" text-anchor="end">6</text><text x="30" y="50" text-anchor="end">8</text><text x="36" y="205" text-anchor="end">0</text><text x="322" y="222" text-anchor="end">số nucleon A</text><text x="48" y="4">Năng lượng liên kết riêng (MeV/nucleon)</text><text x="50" y="174">²H</text><text x="37" y="67" text-anchor="end" font-size="11">⁴He</text><text x="60" y="64">¹²C</text><text x="110" y="27">⁵⁶Fe</text><text x="290" y="72">²³⁸U</text></g></svg>`,
      caption: r`Năng lượng liên kết riêng theo số nucleon A. Đường cong cao nhất ở vùng quanh sắt (A khoảng 50 đến 80), thấp ở hai đầu.`,
    },
    {
      type: "list",
      items: [
        r`Các hạt nhân có số nucleon trung bình ($A$ khoảng từ 50 đến 80) có năng lượng liên kết riêng lớn nhất, khoảng $8{,}8\ \mathrm{MeV/nucleon}$. Chúng bền vững nhất, tiêu biểu là sắt $^{56}_{26}\mathrm{Fe}$.`,
        r`Các hạt nhân rất nhẹ (như $^2_1\mathrm{H}$) và rất nặng (như $^{238}_{92}\mathrm{U}$) có năng lượng liên kết riêng nhỏ hơn nên kém bền hơn.`,
        r`Vì vậy khi hạt nhân nhẹ kết hợp lại, hoặc hạt nhân nặng vỡ ra, để tạo thành hạt nhân bền hơn thì có năng lượng toả ra. Bài sau sẽ nói kĩ về hai quá trình này.`,
      ],
    },
    {
      type: "example",
      q: r`Hạt nhân sắt $^{56}_{26}\mathrm{Fe}$ có khối lượng $55{,}9207\ \mathrm{amu}$. Hạt nhân $^{235}_{92}\mathrm{U}$ có năng lượng liên kết $1\,783{,}5\ \mathrm{MeV}$. Cho $m_p = 1{,}00728\ \mathrm{amu}$, $m_n = 1{,}00866\ \mathrm{amu}$, $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Hạt nhân nào bền vững hơn?`,
      steps: [
        r`Hạt nhân sắt có 26 proton và $56 - 26 = 30$ neutron.`,
        r`Độ hụt khối: $\Delta m = 26 \cdot 1{,}00728 + 30 \cdot 1{,}00866 - 55{,}9207 = 0{,}52838\ \mathrm{amu}$.`,
        r`Năng lượng liên kết của sắt: $E_{lk} = 0{,}52838 \cdot 931{,}5 \approx 492{,}2\ \mathrm{MeV}$.`,
        r`Năng lượng liên kết riêng của sắt: $\dfrac{492{,}2}{56} \approx 8{,}79\ \mathrm{MeV/nucleon}$.`,
        r`Năng lượng liên kết riêng của $^{235}_{92}\mathrm{U}$: $\dfrac{1\,783{,}5}{235} \approx 7{,}59\ \mathrm{MeV/nucleon}$.`,
        r`Vì $8{,}79 > 7{,}59$ nên hạt nhân sắt bền vững hơn, dù năng lượng liên kết của nó nhỏ hơn.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Lực hạt nhân là lực hút rất mạnh, tầm ngắn giữa các nucleon. Độ hụt khối: $\Delta m = Z m_p + (A - Z) m_n - m_\mathrm{X}$. Năng lượng liên kết: $E_{lk} = \Delta m \cdot c^2$, với $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Năng lượng liên kết riêng $E_{lkr} = \dfrac{E_{lk}}{A}$ càng lớn thì hạt nhân càng bền. Các hạt nhân có $A$ trung bình, quanh sắt, là bền vững nhất.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: so sánh độ bền bằng năng lượng liên kết. Phải so sánh bằng năng lượng liên kết riêng.`,
        r`Lỗi hay gặp: lấy khối lượng hạt nhân trừ tổng khối lượng nucleon nên ra độ hụt khối âm. Tổng khối lượng các nucleon riêng rẽ luôn lớn hơn.`,
        r`Lỗi hay gặp: nhầm số neutron với số nucleon khi tính $\Delta m$. Số neutron là $A - Z$.`,
        r`Lỗi hay gặp: làm tròn khối lượng quá sớm. Độ hụt khối rất nhỏ nên phải giữ đủ các chữ số thập phân của đề bài.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đại lượng nào sau đây đặc trưng cho mức độ bền vững của hạt nhân?`,
      options: [r`Năng lượng liên kết riêng.`, r`Năng lượng liên kết.`, r`Độ hụt khối.`, r`Số nucleon.`],
      answer: 0,
      explain: r`Hạt nhân có năng lượng liên kết riêng (năng lượng liên kết tính cho một nucleon) càng lớn thì càng bền vững. Năng lượng liên kết và độ hụt khối thường lớn hơn ở hạt nhân nhiều nucleon, nên không dùng để so sánh độ bền được.`,
    },
    {
      kind: "choice",
      q: r`Hạt nhân deuterium $^2_1\mathrm{H}$ có khối lượng $2{,}01355\ \mathrm{amu}$. Cho $m_p = 1{,}00728\ \mathrm{amu}$, $m_n = 1{,}00866\ \mathrm{amu}$, $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Năng lượng liên kết của hạt nhân này xấp xỉ bằng`,
      options: [r`$4{,}45\ \mathrm{MeV}$.`, r`$1{,}11\ \mathrm{MeV}$.`, r`$1\,876\ \mathrm{MeV}$.`, r`$2{,}23\ \mathrm{MeV}$.`],
      answer: 3,
      steps: [
        r`Hạt nhân có 1 proton và 1 neutron.`,
        r`Độ hụt khối: $\Delta m = 1{,}00728 + 1{,}00866 - 2{,}01355 = 0{,}00239\ \mathrm{amu}$.`,
        r`Năng lượng liên kết: $E_{lk} = 0{,}00239 \cdot 931{,}5 \approx 2{,}23\ \mathrm{MeV}$.`,
        r`Chọn $2{,}23\ \mathrm{MeV}$. ($1{,}11\ \mathrm{MeV}$ là năng lượng liên kết riêng.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Hạt nhân $^{7}_{3}\mathrm{Li}$ có năng lượng liên kết $39{,}2\ \mathrm{MeV}$. Hạt nhân $^{16}_{8}\mathrm{O}$ có năng lượng liên kết $127{,}6\ \mathrm{MeV}$. Lấy $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$.`,
      statements: [
        {
          text: r`Năng lượng tối thiểu để tách một hạt nhân $^{16}_{8}\mathrm{O}$ thành 8 proton và 8 neutron riêng rẽ là khoảng $7{,}98\ \mathrm{MeV}$.`,
          answer: false,
          explain: r`Năng lượng tối thiểu để tách cả hạt nhân thành các nucleon riêng rẽ là năng lượng liên kết, tức $127{,}6\ \mathrm{MeV}$. Số $7{,}98\ \mathrm{MeV}$ là năng lượng liên kết tính cho một nucleon.`,
        },
        {
          text: r`Độ hụt khối của hạt nhân $^{16}_{8}\mathrm{O}$ xấp xỉ $0{,}137\ \mathrm{amu}$.`,
          answer: true,
          steps: [r`$E_{lk} = \Delta m \cdot 931{,}5\ \mathrm{MeV}$ nên $\Delta m = \dfrac{127{,}6}{931{,}5}$.`, r`$\Delta m \approx 0{,}137\ \mathrm{amu}$.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Hạt nhân $^{7}_{3}\mathrm{Li}$ bền vững hơn hạt nhân $^{16}_{8}\mathrm{O}$ vì nó có ít nucleon hơn.`,
          answer: false,
          steps: [
            r`Năng lượng liên kết riêng của Li-7: $\dfrac{39{,}2}{7} = 5{,}6\ \mathrm{MeV/nucleon}$.`,
            r`Năng lượng liên kết riêng của O-16: $\dfrac{127{,}6}{16} \approx 7{,}98\ \mathrm{MeV/nucleon}$.`,
            r`$7{,}98 > 5{,}6$ nên O-16 bền vững hơn. Phát biểu sai.`,
          ],
        },
        {
          text: r`Năng lượng liên kết riêng của hạt nhân $^{7}_{3}\mathrm{Li}$ là $5{,}6\ \mathrm{MeV/nucleon}$.`,
          answer: true,
          explain: r`$E_{lkr} = \dfrac{39{,}2}{7} = 5{,}6\ \mathrm{MeV/nucleon}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Theo hệ thức Einstein, một vật có khối lượng $1\ \mathrm{g}$ ứng với năng lượng bao nhiêu? Lấy $c = 3 \cdot 10^{8}\ \mathrm{m/s}$.`,
      options: [r`$3 \cdot 10^{5}\ \mathrm{J}$`, r`$9 \cdot 10^{13}\ \mathrm{J}$`, r`$9 \cdot 10^{16}\ \mathrm{J}$`, r`$3 \cdot 10^{11}\ \mathrm{J}$`],
      answer: 1,
      steps: [
        r`Đổi đơn vị: $m = 1\ \mathrm{g} = 10^{-3}\ \mathrm{kg}$.`,
        r`$E = mc^2 = 10^{-3} \cdot (3 \cdot 10^{8})^2$.`,
        r`$E = 10^{-3} \cdot 9 \cdot 10^{16} = 9 \cdot 10^{13}\ \mathrm{J}$.`,
        r`Chọn $9 \cdot 10^{13}\ \mathrm{J}$. (Nếu quên đổi gam sang kilôgam sẽ ra $9 \cdot 10^{16}\ \mathrm{J}$.)`,
      ],
    },
    {
      kind: "short",
      q: r`Hạt nhân carbon $^{12}_{6}\mathrm{C}$ có khối lượng $11{,}9967\ \mathrm{amu}$. Cho $m_p = 1{,}00728\ \mathrm{amu}$, $m_n = 1{,}00866\ \mathrm{amu}$, $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Tính năng lượng liên kết riêng của hạt nhân này theo đơn vị $\mathrm{MeV/nucleon}$ (làm tròn đến hàng phần trăm).`,
      answer: "7,68",
      steps: [
        r`Hạt nhân có 6 proton và 6 neutron.`,
        r`Tổng khối lượng nucleon: $6 \cdot 1{,}00728 + 6 \cdot 1{,}00866 = 12{,}09564\ \mathrm{amu}$.`,
        r`Độ hụt khối: $\Delta m = 12{,}09564 - 11{,}9967 = 0{,}09894\ \mathrm{amu}$.`,
        r`Năng lượng liên kết: $E_{lk} = 0{,}09894 \cdot 931{,}5 \approx 92{,}16\ \mathrm{MeV}$.`,
        r`Năng lượng liên kết riêng: $\dfrac{92{,}16}{12} \approx 7{,}68\ \mathrm{MeV/nucleon}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hạt nhân nhôm $^{27}_{13}\mathrm{Al}$ có khối lượng $26{,}9744\ \mathrm{amu}$. Cho $m_p = 1{,}00728\ \mathrm{amu}$, $m_n = 1{,}00866\ \mathrm{amu}$, $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Tính năng lượng liên kết của hạt nhân này theo đơn vị $\mathrm{MeV}$ (làm tròn đến hàng đơn vị).`,
      answer: "225",
      steps: [
        r`Hạt nhân có 13 proton và $27 - 13 = 14$ neutron.`,
        r`Tổng khối lượng nucleon: $13 \cdot 1{,}00728 + 14 \cdot 1{,}00866 = 27{,}21588\ \mathrm{amu}$.`,
        r`Độ hụt khối: $\Delta m = 27{,}21588 - 26{,}9744 = 0{,}24148\ \mathrm{amu}$.`,
        r`Năng lượng liên kết: $E_{lk} = 0{,}24148 \cdot 931{,}5 \approx 224{,}9\ \mathrm{MeV}$.`,
        r`Làm tròn đến hàng đơn vị: $225\ \mathrm{MeV}$.`,
      ],
    },
  ],
};
