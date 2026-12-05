// Vật lí 10, chương 3: Lực ma sát.
const r = String.raw;

export default {
  title: "Lực ma sát",
  goals: [
    r`Phân biệt được lực ma sát nghỉ, ma sát trượt và ma sát lăn.`,
    r`Tính được lực ma sát trượt $F_{\text{ms}} = \mu N$ và nêu được những yếu tố nó phụ thuộc, không phụ thuộc.`,
    r`Kết hợp lực ma sát với định luật 2 Newton để tìm gia tốc, quãng đường của vật.`,
    r`Nêu được vài ví dụ ma sát có lợi, ma sát có hại.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Thử tưởng tượng một ngày ma sát biến mất. Em không bước đi được vì chân trượt trên mặt đất. Nút dây giày tự tuột, xe phanh không dừng. Ma sát đôi khi gây phiền, nhưng thiếu nó thì gần như mọi thứ đều hỏng. Bài này cho em biết ma sát lớn cỡ nào và tính nó ra sao.`,
    },
    { type: "heading", text: "Ba loại lực ma sát" },
    {
      type: "list",
      items: [
        r`Ma sát nghỉ: xuất hiện khi có lực tác dụng muốn làm vật trượt nhưng vật vẫn đứng yên. Nó cân bằng với thành phần lực song song mặt tiếp xúc, nên độ lớn thay đổi theo lực đẩy, đến một giá trị cực đại. Ví dụ: đẩy nhẹ tủ mà tủ chưa nhúc nhích.`,
        r`Ma sát trượt: xuất hiện khi vật trượt trên bề mặt vật khác, ngược chiều với vận tốc tương đối của vật. Ví dụ: thùng hàng trượt trên sàn, má phanh ép vào vành xe.`,
        r`Ma sát lăn: xuất hiện khi vật lăn trên bề mặt vật khác. Ma sát lăn nhỏ hơn ma sát trượt rất nhiều, vì thế người ta dùng bánh xe, ổ bi.`,
      ],
    },
    {
      type: "text",
      text: r`Muốn đẩy chiếc tủ, lúc đầu em phải đẩy mạnh để "bứt" nó ra khỏi chỗ đứng yên. Khi tủ đã trượt, đẩy nhẹ hơn một chút vẫn giữ được nó đi. Đó là vì ma sát nghỉ cực đại thường lớn hơn ma sát trượt một chút. Trong nhiều bài tập, ta coi hai lực này bằng nhau.`,
    },
    { type: "heading", text: "Độ lớn của lực ma sát trượt" },
    {
      type: "key",
      title: "Lực ma sát trượt",
      text: r`$F_{\text{ms}} = \mu N$, trong đó $N$ (N) là độ lớn áp lực vuông góc giữa hai mặt tiếp xúc, $\mu$ (không có đơn vị) là hệ số ma sát trượt. Lực ma sát trượt không phụ thuộc diện tích tiếp xúc và tốc độ của vật; nó phụ thuộc vào vật liệu và tình trạng của hai mặt tiếp xúc (thông qua $\mu$) và vào áp lực $N$.`,
    },
    {
      type: "text",
      text: r`Khi vật nằm trên mặt phẳng ngang và các lực khác đều nằm ngang, áp lực bằng trọng lượng: $N = mg$, nên $F_{\text{ms}} = \mu mg$. Nếu có lực kéo chếch lên hoặc mặt phẳng nghiêng thì $N$ khác $mg$, phải tính lại.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 180" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="130" x2="300" y2="130"/><g stroke-width="1"><path d="M40 130 l-10 10 M70 130 l-10 10 M100 130 l-10 10 M130 130 l-10 10 M160 130 l-10 10 M190 130 l-10 10 M220 130 l-10 10 M250 130 l-10 10 M280 130 l-10 10"/></g><rect x="110" y="80" width="90" height="50"/><line x1="155" y1="80" x2="155" y2="40"/><line x1="155" y1="105" x2="155" y2="160"/><line x1="110" y1="118" x2="60" y2="118"/><line x1="200" y1="105" x2="265" y2="105" stroke="#38b6ff" stroke-width="2.4"/><path d="M275 105 l-10 -4.5 v9 z" fill="#38b6ff" stroke="none"/><g fill="currentColor" stroke="none"><path d="M155 30 l-4.5 10 h9 z"/><path d="M155 170 l-4.5 -10 h9 z"/><path d="M50 118 l10 -4.5 v9 z"/><text x="167" y="44" font-size="15">N</text><text x="167" y="166" font-size="15">P</text><text x="240" y="96" font-size="15" text-anchor="middle">F</text><text x="62" y="108" font-size="15">F<tspan font-size="11" dy="4">ms</tspan></text></g></svg>`,
      caption: r`Thùng được kéo sang phải trên sàn ngang: ma sát trượt Fms hướng sang trái, ngược chiều chuyển động. Áp lực lên sàn có độ lớn bằng N.`,
    },
    {
      type: "example",
      q: r`Một thùng hàng $20\ \mathrm{kg}$ được kéo trượt trên sàn nằm ngang bằng lực $80\ \mathrm{N}$ theo phương ngang. Hệ số ma sát trượt giữa thùng và sàn là $\mu = 0{,}3$. Lấy $g = 10\ \mathrm{m/s^2}$. Tính lực ma sát và gia tốc của thùng.`,
      steps: [
        r`Mặt sàn ngang, lực kéo nằm ngang nên $N = mg = 20 \cdot 10 = 200\ \mathrm{N}$.`,
        r`Lực ma sát trượt: $F_{\text{ms}} = \mu N = 0{,}3 \cdot 200 = 60\ \mathrm{N}$.`,
        r`Định luật 2 Newton theo chiều chuyển động: $F - F_{\text{ms}} = ma$.`,
        r`$a = \dfrac{80 - 60}{20} = 1\ \mathrm{m/s^2}$.`,
      ],
    },
    {
      type: "example",
      q: r`Một quả bóng khúc côn cầu được đánh trượt trên mặt băng nằm ngang với vận tốc ban đầu $6\ \mathrm{m/s}$. Hệ số ma sát trượt giữa bóng và mặt băng là $0{,}1$. Lấy $g = 10\ \mathrm{m/s^2}$. Bóng trượt được bao xa thì dừng?`,
      steps: [
        r`Sau khi bị đánh, chỉ còn ma sát làm bóng chậm lại: $F_{\text{ms}} = \mu mg$.`,
        r`Gia tốc (chọn chiều dương theo chiều chuyển động): $a = -\dfrac{\mu mg}{m} = -\mu g = -0{,}1 \cdot 10 = -1\ \mathrm{m/s^2}$.`,
        r`Dùng $v^2 - v_0^2 = 2as$ với $v = 0$: $s = \dfrac{0 - 6^2}{2 \cdot (-1)}$.`,
        r`$s = 18\ \mathrm{m}$. Để ý: kết quả không phụ thuộc khối lượng của bóng.`,
      ],
    },
    { type: "heading", text: "Ma sát có lợi và có hại" },
    {
      type: "list",
      items: [
        r`Có lợi: giúp ta đi lại, giúp bánh xe bám đường, giữ đinh trong gỗ, giúp phanh xe. Muốn tăng ma sát: làm mặt nhám, khía rãnh lốp xe, rắc cát lên đường trơn.`,
        r`Có hại: làm mòn máy móc, tốn nhiên liệu, sinh nhiệt. Muốn giảm ma sát: tra dầu mỡ, làm nhẵn mặt, thay ma sát trượt bằng ma sát lăn (ổ bi, bánh xe).`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Ma sát nghỉ giữ vật đứng yên, độ lớn bằng lực muốn làm vật trượt (đến giá trị cực đại). Ma sát trượt: $F_{\text{ms}} = \mu N$, ngược chiều chuyển động, không phụ thuộc diện tích tiếp xúc và tốc độ. Trên mặt ngang, lực kéo nằm ngang: $N = mg$. Vật chỉ chịu ma sát trượt trên mặt ngang thì $|a| = \mu g$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: luôn lấy $N = mg$. Khi lực kéo chếch hoặc vật trên mặt phẳng nghiêng, $N$ khác $mg$.`,
        r`Lỗi hay gặp: tính ma sát nghỉ bằng $\mu N$ trong khi vật chưa trượt. Khi vật còn đứng yên, ma sát nghỉ chỉ bằng đúng lực đẩy.`,
        r`Lỗi hay gặp: nghĩ mặt tiếp xúc càng rộng thì ma sát trượt càng lớn. Ma sát trượt không phụ thuộc diện tích tiếp xúc.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Độ lớn của lực ma sát trượt KHÔNG phụ thuộc vào yếu tố nào sau đây?`,
      options: [r`Độ lớn áp lực giữa hai mặt tiếp xúc.`, r`Vật liệu của hai mặt tiếp xúc.`, r`Diện tích tiếp xúc giữa hai mặt.`, r`Tình trạng (nhẵn hay nhám) của hai mặt tiếp xúc.`],
      answer: 2,
      explain: r`$F_{\text{ms}} = \mu N$: phụ thuộc áp lực $N$ và hệ số $\mu$ (do vật liệu, tình trạng mặt tiếp xúc quyết định). Nó không phụ thuộc diện tích tiếp xúc.`,
    },
    {
      kind: "choice",
      q: r`Một khối gỗ $2\ \mathrm{kg}$ trượt trên sàn nằm ngang, hệ số ma sát trượt là $0{,}25$. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Độ lớn lực ma sát trượt tác dụng lên khối gỗ là`,
      options: [r`$0{,}5\ \mathrm{N}$.`, r`$4{,}9\ \mathrm{N}$.`, r`$19{,}6\ \mathrm{N}$.`, r`$78{,}4\ \mathrm{N}$.`],
      answer: 1,
      steps: [
        r`Sàn nằm ngang: $N = mg = 2 \cdot 9{,}8 = 19{,}6\ \mathrm{N}$.`,
        r`$F_{\text{ms}} = \mu N = 0{,}25 \cdot 19{,}6 = 4{,}9\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một chiếc tủ $40\ \mathrm{kg}$ đặt trên sàn nằm ngang. Hệ số ma sát trượt giữa tủ và sàn là $0{,}4$; coi lực ma sát nghỉ cực đại bằng lực ma sát trượt. Người ta đẩy tủ bằng lực nằm ngang. Lấy $g = 10\ \mathrm{m/s^2}$.`,
      statements: [
        {
          text: r`Khi đẩy bằng lực $100\ \mathrm{N}$ mà tủ vẫn đứng yên thì lực ma sát nghỉ tác dụng lên tủ là $100\ \mathrm{N}$.`,
          answer: true,
          explain: r`Tủ đứng yên nên hợp lực bằng 0: ma sát nghỉ cân bằng đúng với lực đẩy, bằng $100\ \mathrm{N}$ (nhỏ hơn giá trị cực đại $160\ \mathrm{N}$).`,
        },
        {
          text: r`Khi đẩy bằng lực $100\ \mathrm{N}$, lực ma sát tác dụng lên tủ là $160\ \mathrm{N}$.`,
          answer: false,
          explain: r`$160\ \mathrm{N}$ chỉ là giá trị cực đại. Nếu ma sát là $160\ \mathrm{N}$ trong khi lực đẩy chỉ $100\ \mathrm{N}$, tủ sẽ bị kéo ngược lại, điều vô lí. Ma sát nghỉ lúc này là $100\ \mathrm{N}$.`,
        },
        {
          text: r`Khi tủ đã trượt, lực ma sát trượt tác dụng lên tủ là $160\ \mathrm{N}$.`,
          answer: true,
          steps: [r`$N = mg = 40 \cdot 10 = 400\ \mathrm{N}$.`, r`$F_{\text{ms}} = \mu N = 0{,}4 \cdot 400 = 160\ \mathrm{N}$. Phát biểu đúng.`],
        },
        {
          text: r`Khi đẩy bằng lực $200\ \mathrm{N}$, tủ trượt với gia tốc $5\ \mathrm{m/s^2}$.`,
          answer: false,
          steps: [
            r`$200\ \mathrm{N} > 160\ \mathrm{N}$ nên tủ trượt, chịu ma sát trượt $160\ \mathrm{N}$.`,
            r`$a = \dfrac{F - F_{\text{ms}}}{m} = \dfrac{200 - 160}{40} = 1\ \mathrm{m/s^2}$.`,
            r`$5\ \mathrm{m/s^2}$ là kết quả khi quên ma sát. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một vật được truyền vận tốc $4\ \mathrm{m/s}$ rồi tự trượt trên sàn nằm ngang, dừng lại sau khi đi được $4\ \mathrm{m}$. Lấy $g = 10\ \mathrm{m/s^2}$. Hệ số ma sát trượt giữa vật và sàn bằng bao nhiêu (làm tròn đến hàng phần mười)?`,
      answer: "0,2",
      steps: [
        r`Độ lớn gia tốc: từ $v^2 - v_0^2 = 2as$ được $|a| = \dfrac{v_0^2}{2s} = \dfrac{4^2}{2 \cdot 4} = 2\ \mathrm{m/s^2}$.`,
        r`Chỉ có ma sát làm vật chậm lại: $\mu mg = m|a|$, nên $\mu = \dfrac{|a|}{g}$.`,
        r`$\mu = \dfrac{2}{10} = 0{,}2$.`,
      ],
    },
    {
      kind: "short",
      q: r`Kéo một thùng hàng $10\ \mathrm{kg}$ trượt thẳng đều trên sàn nằm ngang cần một lực kéo nằm ngang $35\ \mathrm{N}$. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Hệ số ma sát trượt giữa thùng và sàn bằng bao nhiêu (làm tròn đến hàng phần trăm)?`,
      answer: "0,36",
      steps: [
        r`Thùng trượt thẳng đều nên $F_{\text{ms}} = F = 35\ \mathrm{N}$.`,
        r`$N = mg = 10 \cdot 9{,}8 = 98\ \mathrm{N}$.`,
        r`$\mu = \dfrac{F_{\text{ms}}}{N} = \dfrac{35}{98} \approx 0{,}357 \approx 0{,}36$.`,
      ],
    },
  ],
};
