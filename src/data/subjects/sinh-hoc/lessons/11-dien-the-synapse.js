// Sinh học 11, chương 3 (Cảm ứng ở sinh vật): Neuron, điện thế hoạt động và synapse.
const r = String.raw;

const dsNeuron = `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3">
<path d="M48 62 L28 40 L14 42 M28 40 L24 24"/><path d="M44 80 L18 86 L8 76 M18 86 L10 98"/><path d="M52 94 L36 116 L22 118 M36 116 L38 132"/><path d="M62 54 L66 32 L56 20 M66 32 L78 22"/>
<circle cx="66" cy="76" r="22"/>
<line x1="88" y1="76" x2="330" y2="76"/>
<path d="M330 76 L356 56 M330 76 L360 76 M330 76 L356 96"/>
</g>
<circle cx="66" cy="76" r="7" stroke="none" opacity="0.5"/>
<g stroke-width="1.2" fill="currentColor" fill-opacity="0.18">
<rect x="104" y="68" width="40" height="16" rx="8"/><rect x="152" y="68" width="40" height="16" rx="8"/><rect x="200" y="68" width="40" height="16" rx="8"/><rect x="248" y="68" width="40" height="16" rx="8"/>
</g>
<g stroke="none"><circle cx="359" cy="54" r="5"/><circle cx="364" cy="76" r="5"/><circle cx="359" cy="98" r="5"/></g>
<g stroke-width="0.8" opacity="0.7"><line x1="148" y1="88" x2="148" y2="108"/><line x1="220" y1="64" x2="220" y2="40"/><line x1="66" y1="99" x2="88" y2="124"/></g>
<g stroke="none">
<text x="6" y="14">sợi nhánh</text>
<text x="92" y="138">thân neuron (có nhân)</text>
<text x="148" y="122" text-anchor="middle">eo Ranvier</text>
<text x="220" y="34" text-anchor="middle">bao myelin</text>
<text x="268" y="122" text-anchor="middle">sợi trục</text>
<text x="394" y="130" text-anchor="end">chuỳ synapse</text>
</g>
<g stroke-width="0.8" opacity="0.7"><line x1="268" y1="110" x2="300" y2="80"/><line x1="370" y1="118" x2="362" y2="104"/></g>
</svg>`;

const dsActionPotential = `<svg viewBox="0 0 400 244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g stroke-width="1.2" fill="none"><line x1="50" y1="22" x2="50" y2="214"/><line x1="50" y1="214" x2="385" y2="214"/></g>
<g stroke-width="0.8" stroke-dasharray="4 3" opacity="0.6" fill="none"><line x1="50" y1="85" x2="385" y2="85"/><line x1="50" y1="155" x2="385" y2="155"/><line x1="50" y1="37" x2="156" y2="37"/><line x1="50" y1="189" x2="235" y2="189"/></g>
<path d="M50 175 L116 175 Q124 174 129 155 C138 110 146 37 156 37 C166 37 176 120 208 175 Q222 192 235 189 Q270 186 301 175 L380 175" fill="none" stroke-width="2"/>
<g stroke-width="1"><line x1="46" y1="37" x2="50" y2="37"/><line x1="46" y1="85" x2="50" y2="85"/><line x1="46" y1="155" x2="50" y2="155"/><line x1="46" y1="175" x2="50" y2="175"/><line x1="46" y1="189" x2="50" y2="189"/>
<line x1="50" y1="214" x2="50" y2="218"/><line x1="116" y1="214" x2="116" y2="218"/><line x1="182" y1="214" x2="182" y2="218"/><line x1="248" y1="214" x2="248" y2="218"/><line x1="314" y1="214" x2="314" y2="218"/><line x1="380" y1="214" x2="380" y2="218"/></g>
<g stroke="none" font-size="10" text-anchor="end"><text x="43" y="41">+35</text><text x="43" y="89">0</text><text x="43" y="159">−55</text><text x="43" y="175">−70</text><text x="43" y="193">−80</text></g>
<g stroke="none" font-size="10" text-anchor="middle"><text x="50" y="230">0</text><text x="116" y="230">1</text><text x="182" y="230">2</text><text x="248" y="230">3</text><text x="314" y="230">4</text><text x="380" y="230">5</text></g>
<g stroke="none"><text x="14" y="16">mV</text><text x="385" y="242" text-anchor="end">thời gian (ms)</text>
<text x="380" y="150" text-anchor="end">ngưỡng</text>
<text x="56" y="168">điện thế nghỉ</text>
<text x="132" y="98" text-anchor="end">khử cực</text><text x="132" y="111" text-anchor="end">(Na⁺ vào)</text>
<text x="186" y="98">tái phân cực</text><text x="186" y="111">(K⁺ ra)</text>
<text x="248" y="206">tăng phân cực</text>
</g>
</svg>`;

const dsSynapse = `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<defs><marker id="dsArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<path d="M188 6 V40 Q112 46 112 88 Q112 120 140 120 H260 Q288 120 288 88 Q288 46 212 40 V6" fill="none" stroke-width="1.5"/>
<line x1="80" y1="136" x2="330" y2="136" stroke-width="1.5"/>
<g fill="none" stroke-width="1.1"><circle cx="160" cy="76" r="10"/><circle cx="198" cy="66" r="10"/><circle cx="236" cy="78" r="10"/><circle cx="176" cy="102" r="10"/><circle cx="218" cy="104" r="10"/></g>
<g stroke="none">
<circle cx="157" cy="73" r="1.8"/><circle cx="163" cy="79" r="1.8"/><circle cx="195" cy="63" r="1.8"/><circle cx="201" cy="69" r="1.8"/><circle cx="233" cy="75" r="1.8"/><circle cx="239" cy="81" r="1.8"/>
<circle cx="173" cy="99" r="1.8"/><circle cx="179" cy="105" r="1.8"/><circle cx="215" cy="101" r="1.8"/><circle cx="221" cy="107" r="1.8"/>
<circle cx="172" cy="128" r="1.8"/><circle cx="186" cy="126" r="1.8"/><circle cx="200" cy="129" r="1.8"/><circle cx="214" cy="126" r="1.8"/><circle cx="228" cy="128" r="1.8"/>
<rect x="166" y="136" width="10" height="7"/><rect x="195" y="136" width="10" height="7"/><rect x="224" y="136" width="10" height="7"/>
</g>
<g stroke-width="1.3" marker-end="url(#dsArr)"><line x1="70" y1="88" x2="108" y2="88"/><line x1="300" y1="146" x2="300" y2="176"/></g>
<g stroke-width="0.8" opacity="0.7"><line x1="88" y1="116" x2="132" y2="119"/><line x1="88" y1="128" x2="164" y2="128"/><line x1="88" y1="141" x2="160" y2="138"/><line x1="290" y1="64" x2="246" y2="76"/><line x1="290" y1="110" x2="232" y2="140"/></g>
<g stroke="none">
<text x="182" y="20" text-anchor="end">chuỳ synapse</text>
<text x="66" y="92" text-anchor="end">Ca²⁺</text>
<text x="84" y="119" text-anchor="end">màng trước</text>
<text x="84" y="132" text-anchor="end">khe synapse</text>
<text x="84" y="145" text-anchor="end">màng sau</text>
<text x="294" y="58">bóng chứa</text><text x="294" y="71">acetylcholine</text>
<text x="294" y="108">thụ thể</text>
<text x="306" y="168">Na⁺ vào</text>
<text x="190" y="176" text-anchor="middle">tế bào sau synapse</text><text x="190" y="190" text-anchor="middle">(neuron, tế bào cơ hoặc tuyến)</text>
</g>
</svg>`;

export default {
  title: "Neuron, điện thế hoạt động và synapse",
  goals: [
    r`Mô tả được cấu tạo của neuron và giải thích được cơ chế hình thành điện thế nghỉ, điện thế hoạt động.`,
    r`So sánh được sự lan truyền xung thần kinh trên sợi có và không có bao myelin, và tính được tốc độ dẫn truyền.`,
    r`Trình bày được cấu tạo, quá trình truyền tin qua synapse hoá học, và giải thích được tác động của một số chất độc, thuốc lên synapse.`,
  ],
  blocks: [
    { type: "heading", text: "Cấu tạo neuron" },
    {
      type: "text",
      text: r`Neuron là tế bào thần kinh, đơn vị cấu tạo và chức năng của hệ thần kinh. Mỗi neuron có thân chứa nhân, nhiều sợi nhánh ngắn nhận tin, và một sợi trục dài truyền tin đi. Đầu tận cùng của sợi trục phân nhánh, mỗi nhánh kết thúc bằng một chuỳ synapse.`,
    },
    {
      type: "figure",
      svg: dsNeuron,
      caption: r`Neuron có bao myelin. Bao myelin bọc sợi trục thành từng đoạn, ngắt quãng ở các eo Ranvier. Tin đi theo một chiều: sợi nhánh → thân → sợi trục → chuỳ synapse.`,
    },
    { type: "heading", text: "Điện thế nghỉ" },
    {
      type: "key",
      title: "Điện thế nghỉ",
      text: r`Điện thế nghỉ là sự chênh lệch điện thế giữa hai bên màng neuron khi neuron không bị kích thích. Phía trong màng tích điện âm so với phía ngoài, khoảng $-70\ \mathrm{mV}$.`,
    },
    {
      type: "list",
      items: [
        r`Nồng độ $\mathrm{K^+}$ bên trong tế bào cao hơn bên ngoài; nồng độ $\mathrm{Na^+}$ bên ngoài cao hơn bên trong.`,
        r`Khi nghỉ, màng cho $\mathrm{K^+}$ đi qua dễ hơn nhiều so với $\mathrm{Na^+}$. $\mathrm{K^+}$ thấm ra ngoài, mang theo điện tích dương, nên mặt trong màng trở nên âm.`,
        r`Bơm $\mathrm{Na^+ - K^+}$ dùng năng lượng ATP, liên tục đưa $\mathrm{Na^+}$ ra và đưa $\mathrm{K^+}$ vào, giữ cho chênh lệch nồng độ không mất đi.`,
      ],
    },
    { type: "heading", text: "Điện thế hoạt động" },
    {
      type: "text",
      text: r`Khi bị kích thích đủ mạnh, điện thế màng ở một điểm biến đổi nhanh trong vài mili giây rồi trở lại. Biến đổi đó là điện thế hoạt động, còn gọi là xung thần kinh. Kích thích phải làm điện thế màng tăng tới ngưỡng (khoảng $-55\ \mathrm{mV}$) thì mới xuất hiện xung.`,
    },
    {
      type: "figure",
      svg: dsActionPotential,
      caption: r`Đồ thị điện thế màng tại một điểm trên sợi trục khi có điện thế hoạt động đi qua.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Điện thế màng", "Nguyên nhân"],
        rows: [
          ["Khử cực (mất phân cực) và đảo cực", r`Từ $-70$ tăng nhanh qua $0$ lên khoảng $+35\ \mathrm{mV}$`, r`Cổng $\mathrm{Na^+}$ mở, $\mathrm{Na^+}$ ồ ạt đi vào trong`],
          ["Tái phân cực", r`Giảm từ đỉnh về khoảng $-70\ \mathrm{mV}$`, r`Cổng $\mathrm{Na^+}$ đóng, cổng $\mathrm{K^+}$ mở, $\mathrm{K^+}$ đi ra ngoài`],
          ["Tăng phân cực", r`Xuống thấp hơn điện thế nghỉ một chút rồi trở lại`, r`Cổng $\mathrm{K^+}$ đóng chậm, $\mathrm{K^+}$ vẫn tiếp tục đi ra`],
        ],
      },
    },
    {
      type: "text",
      text: r`Sau đó bơm $\mathrm{Na^+ - K^+}$ đưa các ion về đúng vị trí ban đầu. Trong lúc điểm đó đang có xung, nó chưa thể phát xung mới; nhờ vậy xung chỉ đi tiếp về phía trước, không quay ngược lại.`,
    },
    { type: "heading", text: "Lan truyền xung thần kinh" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Sợi không có bao myelin", "Sợi có bao myelin"],
        rows: [
          ["Cách lan truyền", "Liên tục, lần lượt từ điểm này sang điểm kế bên", "Nhảy cóc từ eo Ranvier này sang eo Ranvier kế tiếp"],
          ["Tốc độ", "Chậm (thường vài m/s)", "Nhanh (có thể tới khoảng 100 m/s)"],
          ["Năng lượng", "Tốn nhiều hơn", "Tiết kiệm hơn"],
          ["Gặp ở", "Phần lớn động vật không xương sống, một số sợi ở người", "Phần lớn sợi thần kinh của động vật có xương sống"],
        ],
      },
    },
    {
      type: "text",
      text: r`Bao myelin có bản chất phospholipid, cách điện. Xung không thể sinh ra ở đoạn có bao bọc, nên chỉ xuất hiện ở các eo Ranvier và "nhảy" qua các đoạn myelin.`,
    },
    {
      type: "example",
      q: r`Kích thích một đầu sợi thần kinh của ếch và đặt hai điện cực ghi trên sợi: điện cực 1 cách điểm kích thích $2\ \mathrm{cm}$, điện cực 2 cách điểm kích thích $8\ \mathrm{cm}$. Xung tới điện cực 1 sau $0{,}5\ \mathrm{ms}$ và tới điện cực 2 sau $1{,}5\ \mathrm{ms}$ kể từ lúc kích thích. Tính tốc độ lan truyền xung, và cho biết sợi này nhiều khả năng có bao myelin hay không.`,
      steps: [
        r`Dùng hiệu giữa hai điện cực để bỏ qua thời gian kích thích chưa thành xung ở đầu sợi.`,
        r`Quãng đường giữa hai điện cực: $8 - 2 = 6\ \mathrm{cm} = 0{,}06\ \mathrm{m}$.`,
        r`Thời gian: $1{,}5 - 0{,}5 = 1\ \mathrm{ms} = 0{,}001\ \mathrm{s}$.`,
        r`Tốc độ: $v = \dfrac{0{,}06}{0{,}001} = 60\ \mathrm{m/s}$.`,
        r`Tốc độ $60\ \mathrm{m/s}$ là rất nhanh, nên sợi này nhiều khả năng có bao myelin, xung lan truyền nhảy cóc.`,
      ],
    },
    { type: "heading", text: "Synapse" },
    {
      type: "text",
      text: r`Synapse là diện tiếp xúc giữa một neuron với neuron khác, hoặc với tế bào cơ, tế bào tuyến. Có synapse điện và synapse hoá học; ở người và động vật, synapse hoá học là phổ biến. Một synapse hoá học gồm chuỳ synapse với màng trước, khe synapse, và màng sau có các thụ thể.`,
    },
    {
      type: "figure",
      svg: dsSynapse,
      caption: r`Synapse hoá học dùng chất truyền tin acetylcholine. Chuỳ synapse chứa các bóng chứa chất truyền tin; màng sau có thụ thể tiếp nhận chất đó.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: Xung thần kinh tới chuỳ synapse làm mở kênh $\mathrm{Ca^{2+}}$; $\mathrm{Ca^{2+}}$ đi vào chuỳ.`,
        r`Bước 2: $\mathrm{Ca^{2+}}$ làm các bóng chứa gắn vào màng trước và giải phóng acetylcholine vào khe synapse.`,
        r`Bước 3: Acetylcholine gắn vào thụ thể ở màng sau, làm kênh $\mathrm{Na^+}$ mở, màng sau khử cực và xuất hiện xung thần kinh mới.`,
        r`Bước 4: Enzyme acetylcholinesterase ở màng sau phân giải acetylcholine thành acetate và choline. Hai chất này quay về chuỳ synapse để tổng hợp lại acetylcholine.`,
      ],
    },
    {
      type: "key",
      title: "Tin truyền qua synapse hoá học theo một chiều",
      text: r`Chỉ màng trước có chất truyền tin, chỉ màng sau có thụ thể, nên tin chỉ đi từ màng trước sang màng sau. Việc giải phóng và khuếch tán chất truyền tin cần thời gian, nên mỗi synapse làm xung chậm lại một chút (thường khoảng $0{,}5\ \mathrm{ms}$).`,
    },
    {
      type: "table",
      table: {
        head: ["Chất", "Tác động lên synapse", "Hậu quả"],
        rows: [
          ["Thuốc trừ sâu nhóm phospho hữu cơ", "Ức chế acetylcholinesterase, acetylcholine không bị phân giải", "Màng sau bị kích thích liên tục, cơ co cứng, co giật"],
          ["Curare (độc tố tẩm tên)", "Chiếm chỗ thụ thể của acetylcholine ở màng sau", "Xung không qua được synapse thần kinh – cơ, cơ bị liệt"],
          ["Độc tố botulinum (độc tố thịt hộp hỏng)", "Ngăn giải phóng acetylcholine từ chuỳ synapse", "Cơ không co được, có thể liệt cơ hô hấp"],
          ["Ma tuý, nicotine", "Làm rối loạn việc giải phóng, gắn hoặc thu hồi chất truyền tin ở nhiều synapse của não", "Gây nghiện, tổn thương hệ thần kinh"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một người phun thuốc trừ sâu nhóm phospho hữu cơ không đeo khẩu trang, sau đó bị co giật cơ, chảy nhiều nước bọt. Biết thuốc này ức chế enzyme acetylcholinesterase. Giải thích triệu chứng.`,
      steps: [
        r`Bình thường, acetylcholinesterase phân giải acetylcholine ngay sau khi nó gắn vào màng sau, nên mỗi xung chỉ gây một lần kích thích.`,
        r`Enzyme bị ức chế thì acetylcholine không bị phân giải, tích tụ trong khe synapse.`,
        r`Acetylcholine tiếp tục gắn vào thụ thể, màng sau bị kích thích liên tục.`,
        r`Ở synapse thần kinh – cơ, cơ co liên tục, gây co giật; ở các synapse điều khiển tuyến, tuyến nước bọt tiết nhiều.`,
        r`Vậy triệu chứng do acetylcholine tích tụ, kích thích màng sau không dừng.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Điện thế nghỉ âm ở mặt trong màng, chủ yếu do $\mathrm{K^+}$ thấm ra ngoài, không phải do $\mathrm{Na^+}$ đi vào.`,
        r`Khử cực do $\mathrm{Na^+}$ đi vào; tái phân cực do $\mathrm{K^+}$ đi ra. Bơm $\mathrm{Na^+ - K^+}$ không tạo ra xung, nó chỉ khôi phục nồng độ ion.`,
        r`Kích thích dưới ngưỡng không gây xung; kích thích trên ngưỡng gây xung có biên độ như nhau (mạnh hơn thì tần số xung tăng, không phải xung cao hơn).`,
        r`Myelin làm xung nhanh hơn vì xung nhảy qua các đoạn được bọc, không phải vì xung "chạy" trong bao myelin.`,
        r`Synapse hoá học truyền tin một chiều; trên sợi trục bị kích thích ở giữa thì xung lan ra cả hai phía.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở trạng thái nghỉ, mặt trong màng neuron tích điện âm so với mặt ngoài chủ yếu là do`,
      options: [
        r`$\mathrm{Na^+}$ đi từ ngoài vào trong qua màng.`,
        r`$\mathrm{Ca^{2+}}$ đi từ trong ra ngoài qua màng.`,
        r`$\mathrm{K^+}$ thấm từ trong ra ngoài, vì màng nghỉ dễ cho $\mathrm{K^+}$ đi qua.`,
        r`các ion $\mathrm{Cl^-}$ bị bơm hết ra ngoài.`,
      ],
      answer: 2,
      explain: r`Bên trong có nhiều $\mathrm{K^+}$ và màng nghỉ cho $\mathrm{K^+}$ đi qua dễ, nên $\mathrm{K^+}$ thấm ra ngoài, mang điện tích dương đi, để lại mặt trong âm. $\mathrm{Na^+}$ đi vào là nguyên nhân của khử cực, không phải điện thế nghỉ.`,
    },
    {
      kind: "choice",
      q: r`Một con chuột bị trúng chất độc làm thụ thể acetylcholine ở màng sau của synapse thần kinh – cơ bị chiếm chỗ. Hiện tượng nào sau đây xảy ra?`,
      options: [
        r`Cơ co liên tục vì acetylcholine tích tụ trong khe synapse.`,
        r`Cơ không co được vì xung không truyền được sang tế bào cơ.`,
        r`Chuỳ synapse ngừng nhận $\mathrm{Ca^{2+}}$.`,
        r`Xung truyền ngược từ tế bào cơ về neuron.`,
      ],
      answer: 1,
      explain: r`Acetylcholine vẫn được giải phóng nhưng không gắn được vào thụ thể, nên màng sau (tế bào cơ) không khử cực, cơ không co. Đây là cách curare gây liệt.`,
    },
    {
      kind: "tf",
      q: r`Đồ thị điện thế màng tại một điểm trên sợi trục như sau: từ $0$ đến $1\ \mathrm{ms}$ giữ ở $-70\ \mathrm{mV}$; lúc $1{,}6\ \mathrm{ms}$ đạt đỉnh $+35\ \mathrm{mV}$; lúc $2{,}4\ \mathrm{ms}$ trở về $-70\ \mathrm{mV}$; lúc $2{,}8\ \mathrm{ms}$ xuống thấp nhất $-80\ \mathrm{mV}$; lúc $3{,}8\ \mathrm{ms}$ trở lại $-70\ \mathrm{mV}$ (như đồ thị trong bài).`,
      statements: [
        {
          text: r`Trong khoảng từ $1{,}2$ đến $1{,}6\ \mathrm{ms}$, cổng $\mathrm{Na^+}$ mở và $\mathrm{Na^+}$ đi vào trong tế bào.`,
          answer: true,
          explain: r`Đây là giai đoạn điện thế tăng nhanh lên đỉnh (khử cực, đảo cực), do $\mathrm{Na^+}$ đi vào.`,
        },
        {
          text: r`Biên độ của điện thế hoạt động, tính từ điện thế nghỉ đến đỉnh, là $105\ \mathrm{mV}$.`,
          answer: true,
          steps: [r`Biên độ $= (+35) - (-70)$.`, r`$= 35 + 70 = 105\ \mathrm{mV}$. Mệnh đề đúng.`],
        },
        {
          text: r`Trong khoảng từ $1{,}6$ đến $2{,}4\ \mathrm{ms}$, $\mathrm{K^+}$ đi từ ngoài vào trong tế bào.`,
          answer: false,
          explain: r`Đó là giai đoạn tái phân cực: cổng $\mathrm{K^+}$ mở và $\mathrm{K^+}$ đi từ trong ra ngoài, làm mặt trong âm trở lại.`,
        },
        {
          text: r`Điện thế xuống $-80\ \mathrm{mV}$ lúc $2{,}8\ \mathrm{ms}$ là do bơm $\mathrm{Na^+ - K^+}$ bơm quá nhiều $\mathrm{Na^+}$ vào trong.`,
          answer: false,
          explain: r`Tăng phân cực xảy ra vì cổng $\mathrm{K^+}$ đóng chậm, $\mathrm{K^+}$ vẫn tiếp tục đi ra. Bơm $\mathrm{Na^+ - K^+}$ đưa $\mathrm{Na^+}$ ra ngoài, không đưa vào.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một sợi thần kinh không có bao myelin dẫn truyền xung với tốc độ $2\ \mathrm{m/s}$. Xung cần bao nhiêu mili giây để đi hết một đoạn sợi dài $15\ \mathrm{cm}$?`,
      answer: "75",
      steps: [
        r`Đổi: $15\ \mathrm{cm} = 0{,}15\ \mathrm{m}$.`,
        r`Thời gian $t = \dfrac{0{,}15}{2} = 0{,}075\ \mathrm{s}$.`,
        r`$0{,}075\ \mathrm{s} = 75\ \mathrm{ms}$. Đáp số: $75$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hai sợi thần kinh cùng dài $0{,}6\ \mathrm{m}$: sợi có bao myelin dẫn truyền $90\ \mathrm{m/s}$, sợi không có bao myelin dẫn truyền $1{,}5\ \mathrm{m/s}$. Xung kích thích đồng thời ở đầu hai sợi. Xung trên sợi không có myelin tới đầu kia muộn hơn bao nhiêu mili giây? (Làm tròn đến hàng đơn vị.)`,
      answer: "393",
      steps: [
        r`Sợi không myelin: $t_1 = \dfrac{0{,}6}{1{,}5} = 0{,}4\ \mathrm{s} = 400\ \mathrm{ms}$.`,
        r`Sợi có myelin: $t_2 = \dfrac{0{,}6}{90} \approx 0{,}00667\ \mathrm{s} \approx 6{,}67\ \mathrm{ms}$.`,
        r`Chênh lệch: $400 - 6{,}67 \approx 393{,}3\ \mathrm{ms}$.`,
        r`Làm tròn: $393$.`,
      ],
    },
  ],
};
