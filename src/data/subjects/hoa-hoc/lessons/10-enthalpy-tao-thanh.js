// Hóa học 10, chương 5: Phản ứng tỏa nhiệt, thu nhiệt; điều kiện chuẩn; biến thiên enthalpy chuẩn của phản ứng và enthalpy tạo thành chuẩn; sơ đồ biến thiên enthalpy.
const r = String.raw;

const SO_DO = `<svg viewBox="0 0 340 210" font-family="sans-serif" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1.2"><path d="M20 20 V185 H160"/><path d="M190 20 V185 H330"/></g><g fill="currentColor"><path d="M20 12 L15 24 L25 24 Z"/><path d="M190 12 L185 24 L195 24 Z"/><text x="90" y="203" text-anchor="middle" font-weight="bold">Phản ứng tỏa nhiệt</text><text x="260" y="203" text-anchor="middle" font-weight="bold">Phản ứng thu nhiệt</text><text x="28" y="16">Enthalpy</text><text x="198" y="16">Enthalpy</text></g><g stroke="currentColor" stroke-width="3"><path d="M35 60 H95"/><path d="M85 145 H145"/><path d="M205 145 H265"/><path d="M255 60 H315"/></g><g fill="currentColor" text-anchor="middle"><text x="65" y="52">Chất đầu</text><text x="115" y="165">Sản phẩm</text><text x="235" y="165">Chất đầu</text><text x="285" y="52">Sản phẩm</text></g><g stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" fill="none"><path d="M90 64 V132"/><path d="M260 141 V73"/></g><g fill="currentColor"><path d="M90 142 L85 130 L95 130 Z"/><path d="M260 63 L255 75 L265 75 Z"/><text x="96" y="104">ΔᵣH &lt; 0</text><text x="266" y="104">ΔᵣH &gt; 0</text></g></svg>`;

export default {
  title: "Phản ứng tỏa nhiệt, thu nhiệt và biến thiên enthalpy",
  goals: [
    r`Phân biệt được phản ứng tỏa nhiệt và phản ứng thu nhiệt, nêu được ví dụ trong đời sống.`,
    r`Nêu được điều kiện chuẩn, ý nghĩa của biến thiên enthalpy chuẩn $\Delta_r H^\circ_{298}$ và enthalpy tạo thành chuẩn $\Delta_f H^\circ_{298}$.`,
    r`Đọc và vẽ được sơ đồ biến thiên enthalpy; tính được nhiệt lượng tỏa ra hoặc thu vào theo lượng chất.`,
  ],
  blocks: [
    { type: "heading", text: "Phản ứng tỏa nhiệt và phản ứng thu nhiệt" },
    {
      type: "text",
      text: r`Hầu hết phản ứng hóa học đều kèm theo sự trao đổi nhiệt với môi trường. Phản ứng tỏa nhiệt giải phóng năng lượng dưới dạng nhiệt ra môi trường, làm môi trường nóng lên. Phản ứng thu nhiệt lấy nhiệt từ môi trường, nên thường phải đun nóng liên tục mới xảy ra được.`,
    },
    {
      type: "list",
      items: [
        r`Tỏa nhiệt: đốt cháy than, gas, xăng; phản ứng trung hòa acid với base; vôi sống $\mathrm{CaO}$ tác dụng với nước (tôi vôi); gỉ sắt hình thành.`,
        r`Thu nhiệt: nung đá vôi $\mathrm{CaCO_3}$ thành vôi sống; nhiệt phân $\mathrm{KMnO_4}$, $\mathrm{NaHCO_3}$; quá trình quang hợp của cây xanh (lấy năng lượng ánh sáng).`,
      ],
    },
    { type: "heading", text: "Biến thiên enthalpy của phản ứng" },
    {
      type: "text",
      text: r`Nhiệt lượng tỏa ra hay thu vào của một phản ứng ở áp suất không đổi gọi là biến thiên enthalpy của phản ứng, kí hiệu $\Delta_r H$ (chữ r là reaction, phản ứng), đơn vị kJ hoặc kcal. Để so sánh được các phản ứng với nhau, người ta đo ở cùng một điều kiện gọi là điều kiện chuẩn.`,
    },
    {
      type: "key",
      title: "Điều kiện chuẩn",
      text: r`Áp suất $1$ bar đối với chất khí, nồng độ $1\ \mathrm{mol/L}$ đối với chất tan trong dung dịch, nhiệt độ thường chọn là $25\,^\circ\mathrm{C}$ ($298$ K). Biến thiên enthalpy đo ở điều kiện chuẩn gọi là biến thiên enthalpy chuẩn, kí hiệu $\Delta_r H^\circ_{298}$.`,
    },
    {
      type: "text",
      text: r`Phương trình nhiệt hóa học là phương trình hóa học có ghi thêm trạng thái của các chất (s rắn, l lỏng, g khí, aq dung dịch) và giá trị $\Delta_r H^\circ_{298}$. Ví dụ:`,
    },
    {
      type: "text",
      text: r`$\mathrm{CH_4(g) + 2O_2(g) \to CO_2(g) + 2H_2O(l)} \quad \Delta_r H^\circ_{298} = -890{,}3\ \mathrm{kJ}$`,
    },
    {
      type: "text",
      text: r`Nghĩa là: khi $1$ mol $\mathrm{CH_4}$ cháy hết với $2$ mol $\mathrm{O_2}$ tạo $1$ mol $\mathrm{CO_2}$ và $2$ mol nước lỏng ở điều kiện chuẩn thì tỏa ra $890{,}3$ kJ. Giá trị $\Delta_r H$ ứng đúng với số mol ghi trong phương trình: nhân đôi hệ số thì $\Delta_r H$ cũng gấp đôi, viết phản ứng theo chiều ngược lại thì $\Delta_r H$ đổi dấu.`,
    },
    {
      type: "key",
      title: "Dấu của biến thiên enthalpy",
      text: r`Phản ứng tỏa nhiệt: $\Delta_r H < 0$ (hệ mất bớt năng lượng). Phản ứng thu nhiệt: $\Delta_r H > 0$ (hệ nhận thêm năng lượng). Giá trị tuyệt đối càng lớn thì nhiệt tỏa ra hoặc thu vào càng nhiều.`,
    },
    {
      type: "figure",
      svg: SO_DO,
      caption: "Sơ đồ biến thiên enthalpy: tỏa nhiệt thì sản phẩm thấp hơn chất đầu, thu nhiệt thì ngược lại.",
    },
    {
      type: "text",
      text: r`Trên sơ đồ biến thiên enthalpy, mức năng lượng của chất đầu và sản phẩm vẽ bằng hai vạch ngang, mũi tên đi từ chất đầu đến sản phẩm. Mũi tên hướng xuống là tỏa nhiệt, hướng lên là thu nhiệt.`,
    },
    { type: "heading", text: "Enthalpy tạo thành chuẩn" },
    {
      type: "key",
      title: "Enthalpy tạo thành chuẩn ΔfH°₂₉₈",
      text: r`Enthalpy tạo thành chuẩn (nhiệt tạo thành chuẩn) của một chất là biến thiên enthalpy của phản ứng tạo thành $1$ mol chất đó từ các đơn chất bền nhất, ở điều kiện chuẩn. Kí hiệu $\Delta_f H^\circ_{298}$ (f là formation), đơn vị kJ/mol. Đơn chất ở dạng bền nhất có $\Delta_f H^\circ_{298} = 0$.`,
    },
    {
      type: "text",
      text: r`Ví dụ $\mathrm{H_2(g) + \tfrac{1}{2}O_2(g) \to H_2O(l)}$ có $\Delta_r H^\circ_{298} = -285{,}8$ kJ, nên $\Delta_f H^\circ_{298}$ của $\mathrm{H_2O(l)}$ là $-285{,}8$ kJ/mol. Các đơn chất $\mathrm{O_2(g)}$, $\mathrm{H_2(g)}$, $\mathrm{C}$ (graphite), $\mathrm{Br_2(l)}$, $\mathrm{Na(s)}$ đều có $\Delta_f H^\circ_{298} = 0$. Còn ozone $\mathrm{O_3}$ hay kim cương không phải dạng bền nhất nên có enthalpy tạo thành khác $0$.`,
    },
    {
      type: "text",
      text: r`Chất có $\Delta_f H^\circ_{298}$ âm thường bền hơn về năng lượng so với các đơn chất tạo ra nó. Chất có $\Delta_f H^\circ_{298}$ dương thường kém bền, dễ phân hủy.`,
    },
    {
      type: "example",
      q: r`Cho phương trình nhiệt hóa học: $\mathrm{H_2(g) + \tfrac{1}{2}O_2(g) \to H_2O(l)} \quad \Delta_r H^\circ_{298} = -285{,}8\ \mathrm{kJ}$. Tính nhiệt lượng tỏa ra khi đốt cháy hoàn toàn $5$ gam $\mathrm{H_2}$ ở điều kiện chuẩn. Cho $\mathrm{H} = 1$.`,
      steps: [
        r`$\Delta_r H < 0$ nên phản ứng tỏa nhiệt: cứ $1$ mol $\mathrm{H_2}$ cháy thì tỏa ra $285{,}8$ kJ.`,
        r`Số mol $\mathrm{H_2}$: $n = \dfrac{5}{2} = 2{,}5$ mol.`,
        r`Nhiệt lượng tỉ lệ với số mol: $Q = 2{,}5 \times 285{,}8 = 714{,}5$ kJ.`,
        r`Vậy đốt cháy $5$ gam $\mathrm{H_2}$ tỏa ra $714{,}5$ kJ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Quá trình nào sau đây là phản ứng thu nhiệt?`,
      options: [r`Đốt cháy cồn trong đèn cồn.`, r`Cho vôi sống vào nước.`, r`Nung đá vôi trong lò để sản xuất vôi sống.`, r`Trung hòa dung dịch $\mathrm{HCl}$ bằng dung dịch $\mathrm{NaOH}$.`],
      answer: 2,
      explain: r`Nung đá vôi ($\mathrm{CaCO_3 \to CaO + CO_2}$) phải cung cấp nhiệt liên tục, ngừng đun thì phản ứng dừng: đây là phản ứng thu nhiệt. Đốt cồn, tôi vôi và phản ứng trung hòa đều tỏa nhiệt.`,
    },
    {
      kind: "choice",
      q: r`Chất nào sau đây có enthalpy tạo thành chuẩn $\Delta_f H^\circ_{298}$ bằng $0$?`,
      options: [r`$\mathrm{O_3(g)}$`, r`$\mathrm{Br_2(l)}$`, r`$\mathrm{H_2O(l)}$`, r`$\mathrm{Br_2(g)}$`],
      answer: 1,
      explain: r`Chỉ đơn chất ở dạng bền nhất ở điều kiện chuẩn mới có $\Delta_f H^\circ_{298} = 0$. Ở $25\,^\circ\mathrm{C}$, bromine bền ở thể lỏng nên $\mathrm{Br_2(l)}$ có giá trị $0$, còn $\mathrm{Br_2(g)}$ thì không. $\mathrm{O_3}$ không phải dạng bền nhất của oxygen, $\mathrm{H_2O}$ là hợp chất.`,
    },
    {
      kind: "tf",
      q: r`Cho phương trình nhiệt hóa học: $\mathrm{N_2(g) + O_2(g) \to 2NO(g)} \quad \Delta_r H^\circ_{298} = +180{,}6\ \mathrm{kJ}$.`,
      statements: [
        {
          text: r`Phản ứng trên là phản ứng tỏa nhiệt.`,
          answer: false,
          explain: r`$\Delta_r H^\circ_{298} = +180{,}6$ kJ $> 0$ nên phản ứng thu nhiệt. Trong thực tế, phản ứng này chỉ xảy ra ở nhiệt độ rất cao, như trong tia sét hoặc động cơ đốt trong.`,
        },
        {
          text: r`Trên sơ đồ biến thiên enthalpy, mức năng lượng của $\mathrm{2NO(g)}$ cao hơn của $\mathrm{N_2(g) + O_2(g)}$.`,
          answer: true,
          explain: r`Phản ứng thu nhiệt thì sản phẩm có enthalpy cao hơn chất đầu, mũi tên trên sơ đồ hướng lên.`,
        },
        {
          text: r`Enthalpy tạo thành chuẩn của $\mathrm{NO(g)}$ là $+90{,}3$ kJ/mol.`,
          answer: true,
          steps: [
            r`Enthalpy tạo thành tính cho $1$ mol chất, tạo từ các đơn chất bền $\mathrm{N_2}$ và $\mathrm{O_2}$.`,
            r`Phương trình tạo ra $2$ mol $\mathrm{NO}$ ứng với $+180{,}6$ kJ.`,
            r`Với $1$ mol: $180{,}6 : 2 = +90{,}3$ kJ/mol. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Phản ứng $\mathrm{2NO(g) \to N_2(g) + O_2(g)}$ có $\Delta_r H^\circ_{298} = +180{,}6$ kJ.`,
          answer: false,
          explain: r`Viết phản ứng theo chiều ngược lại thì $\Delta_r H$ đổi dấu: $\Delta_r H^\circ_{298} = -180{,}6$ kJ.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho phương trình nhiệt hóa học: $\mathrm{CH_4(g) + 2O_2(g) \to CO_2(g) + 2H_2O(l)} \quad \Delta_r H^\circ_{298} = -890{,}3\ \mathrm{kJ}$. Đốt cháy hoàn toàn $6{,}4$ gam $\mathrm{CH_4}$ thì tỏa ra bao nhiêu kJ nhiệt? Cho $\mathrm{C} = 12$, $\mathrm{H} = 1$. (Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "356",
      steps: [
        r`$M_{\mathrm{CH_4}} = 12 + 4 = 16$ g/mol.`,
        r`$n_{\mathrm{CH_4}} = \dfrac{6{,}4}{16} = 0{,}4$ mol.`,
        r`Cứ $1$ mol $\mathrm{CH_4}$ cháy tỏa ra $890{,}3$ kJ.`,
        r`$Q = 0{,}4 \times 890{,}3 = 356{,}12$ kJ.`,
        r`Làm tròn đến hàng đơn vị: $356$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho phương trình nhiệt hóa học: $\mathrm{N_2(g) + O_2(g) \to 2NO(g)} \quad \Delta_r H^\circ_{298} = +180{,}6\ \mathrm{kJ}$. Để tạo thành $6$ gam $\mathrm{NO}$ theo phản ứng trên ở điều kiện chuẩn, cần cung cấp bao nhiêu kJ nhiệt? Cho $\mathrm{N} = 14$, $\mathrm{O} = 16$. (Làm tròn kết quả đến hàng phần mười.)`,
      answer: "18,1",
      steps: [
        r`$n_{\mathrm{NO}} = \dfrac{6}{30} = 0{,}2$ mol.`,
        r`Theo phương trình, tạo $2$ mol $\mathrm{NO}$ cần thu vào $180{,}6$ kJ.`,
        r`Tạo $0{,}2$ mol $\mathrm{NO}$ cần: $Q = \dfrac{0{,}2 \times 180{,}6}{2} = 18{,}06$ kJ.`,
        r`Làm tròn đến hàng phần mười: $18{,}1$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trên sơ đồ biến thiên enthalpy của một phản ứng, vạch của sản phẩm nằm thấp hơn vạch của chất đầu. Kết luận nào sau đây đúng?`,
      options: [
        r`Phản ứng thu nhiệt, $\Delta_r H > 0$.`,
        r`Phản ứng tỏa nhiệt, $\Delta_r H > 0$.`,
        r`Phản ứng thu nhiệt, $\Delta_r H < 0$.`,
        r`Phản ứng tỏa nhiệt, $\Delta_r H < 0$.`,
      ],
      answer: 3,
      explain: r`Sản phẩm có enthalpy thấp hơn chất đầu nghĩa là hệ đã mất bớt năng lượng, phần năng lượng đó tỏa ra môi trường dưới dạng nhiệt. Vậy phản ứng tỏa nhiệt, $\Delta_r H$ (enthalpy của sản phẩm trừ enthalpy của chất đầu) $< 0$.`,
    },
  ],
};
