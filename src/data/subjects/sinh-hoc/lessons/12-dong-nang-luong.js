// Sinh học 12, chương 7 (Quần xã sinh vật và hệ sinh thái): Dòng năng lượng, hiệu suất sinh thái, tháp sinh thái.
const r = String.raw;

const flow = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="10" y="60" width="80" height="44" rx="6"/><rect x="150" y="60" width="80" height="44" rx="6"/><rect x="290" y="60" width="90" height="44" rx="6"/></g>
<g stroke="none" text-anchor="middle"><text x="50" y="80">Bậc 1</text><text x="50" y="96" font-size="11">sản xuất</text>
<text x="190" y="80">Bậc 2</text><text x="190" y="96" font-size="11">tiêu thụ bậc 1</text>
<text x="335" y="80">Bậc 3</text><text x="335" y="96" font-size="11">tiêu thụ bậc 2</text>
<text x="50" y="20">Ánh sáng</text></g>
<g stroke-width="1.4" marker-end="url(#fa)"><line x1="50" y1="26" x2="50" y2="56"/><line x1="92" y1="82" x2="146" y2="82"/><line x1="232" y1="82" x2="286" y2="82"/>
<line x1="50" y1="106" x2="50" y2="140"/><line x1="190" y1="106" x2="190" y2="140"/><line x1="335" y1="106" x2="335" y2="140"/></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="50" y="156">hô hấp (nhiệt),</text><text x="50" y="170">rơi rụng, chết</text>
<text x="190" y="156">hô hấp, chất thải,</text><text x="190" y="170">không tiêu hoá được</text>
<text x="335" y="156">hô hấp, chất thải,</text><text x="335" y="170">chết</text>
<text x="200" y="194">Phần lớn năng lượng mất đi ở mỗi bậc; chỉ khoảng 10% chuyển lên bậc sau</text></g>
</svg>`;

export default {
  title: "Dòng năng lượng, hiệu suất sinh thái và tháp sinh thái",
  goals: [
    r`Mô tả được dòng năng lượng đi qua hệ sinh thái và giải thích vì sao năng lượng giảm dần qua các bậc dinh dưỡng.`,
    r`Tính được hiệu suất sinh thái, sản lượng sơ cấp tinh và năng lượng ở các bậc dinh dưỡng.`,
    r`Phân biệt được ba loại tháp sinh thái và giải thích vì sao tháp năng lượng luôn có đáy rộng.`,
  ],
  blocks: [
    { type: "heading", text: "Dòng năng lượng" },
    {
      type: "text",
      text: r`Nguồn năng lượng của hầu hết hệ sinh thái là ánh sáng Mặt Trời. Sinh vật sản xuất chỉ dùng được một phần rất nhỏ (thường khoảng $0{,}1 - 1\%$, tối đa vài phần trăm) năng lượng ánh sáng chiếu xuống để tổng hợp chất hữu cơ. Năng lượng này đi theo chuỗi thức ăn lên các bậc dinh dưỡng cao hơn.`,
    },
    {
      type: "figure",
      svg: flow,
      caption: r`Năng lượng đi một chiều: từ ánh sáng qua các bậc dinh dưỡng rồi mất dần dưới dạng nhiệt.`,
    },
    {
      type: "key",
      title: "Năng lượng đi một chiều, vật chất đi theo vòng",
      text: r`Ở mỗi bậc dinh dưỡng, phần lớn năng lượng bị mất qua hô hấp (toả nhiệt), chất thải, phần rơi rụng và phần không được sử dụng. Năng lượng mất dưới dạng nhiệt không quay lại được, nên dòng năng lượng chỉ đi một chiều. Vật chất thì được sinh vật phân giải trả lại môi trường và quay vòng.`,
    },
    { type: "heading", text: "Sản lượng và hiệu suất sinh thái" },
    {
      type: "list",
      items: [
        r`Sản lượng sơ cấp thô: tổng chất hữu cơ (năng lượng) sinh vật sản xuất tạo ra nhờ quang hợp.`,
        r`Sản lượng sơ cấp tinh $=$ sản lượng sơ cấp thô $-$ phần dùng cho hô hấp của chính sinh vật sản xuất. Đây là phần làm thức ăn cho sinh vật tiêu thụ.`,
      ],
    },
    {
      type: "key",
      title: "Hiệu suất sinh thái",
      text: r`Hiệu suất sinh thái giữa hai bậc $= \dfrac{E_{n+1}}{E_n} \cdot 100\%$, với $E_n$ là năng lượng tích luỹ ở bậc $n$. Hiệu suất thường chỉ khoảng $10\%$ (dao động từ vài phần trăm đến khoảng $20\%$). Vì thế chuỗi thức ăn thường chỉ có 4 - 5 mắt xích.`,
    },
    {
      type: "example",
      q: r`Trong một hệ sinh thái, năng lượng tích luỹ ở sinh vật sản xuất là $1{,}2 \cdot 10^7$ kcal, ở sinh vật tiêu thụ bậc 1 là $1{,}2 \cdot 10^6$ kcal, ở sinh vật tiêu thụ bậc 2 là $9 \cdot 10^4$ kcal. Tính hiệu suất sinh thái giữa bậc dinh dưỡng 2 và 1, giữa bậc 3 và 2.`,
      steps: [
        r`Bậc 1 là sinh vật sản xuất, bậc 2 là tiêu thụ bậc 1, bậc 3 là tiêu thụ bậc 2.`,
        r`$H_{2/1} = \dfrac{1{,}2 \cdot 10^6}{1{,}2 \cdot 10^7} \cdot 100\% = 10\%$.`,
        r`$H_{3/2} = \dfrac{9 \cdot 10^4}{1{,}2 \cdot 10^6} \cdot 100\% = 7{,}5\%$.`,
        r`Vậy hiệu suất là $10\%$ và $7{,}5\%$: càng lên cao, năng lượng còn lại càng ít.`,
      ],
    },
    {
      type: "example",
      q: r`Một cánh đồng có sản lượng sơ cấp thô $3000$ g chất khô/m²/năm; cây dùng $60\%$ cho hô hấp. Biết hiệu suất sinh thái của sinh vật tiêu thụ bậc 1 là $10\%$. Tính sản lượng sơ cấp tinh và lượng chất khô tích luỹ ở sinh vật tiêu thụ bậc 1 trên mỗi m² mỗi năm.`,
      steps: [
        r`Phần hô hấp: $60\% \cdot 3000 = 1800$ g/m²/năm.`,
        r`Sản lượng sơ cấp tinh $= 3000 - 1800 = 1200$ g/m²/năm.`,
        r`Sinh vật tiêu thụ bậc 1 tích luỹ $10\% \cdot 1200 = 120$ g/m²/năm.`,
      ],
    },
    { type: "heading", text: "Tháp sinh thái" },
    {
      type: "table",
      table: {
        head: ["Loại tháp", "Xây dựng dựa trên", "Ghi chú"],
        rows: [
          ["Tháp số lượng", "Số cá thể ở mỗi bậc", "Có thể bị ngược, ví dụ một cây to nuôi rất nhiều sâu"],
          ["Tháp sinh khối", "Khối lượng chất sống trên một đơn vị diện tích hoặc thể tích", "Có thể bị ngược ở hệ dưới nước: thực vật nổi ít nhưng sinh sản rất nhanh"],
          ["Tháp năng lượng", "Năng lượng tích luỹ ở mỗi bậc trong một đơn vị thời gian", "Luôn có dạng chuẩn, đáy rộng; hoàn thiện nhất"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Tháp năng lượng không bao giờ ngược vì năng lượng luôn giảm khi chuyển lên bậc trên.`,
        r`Ứng dụng: ăn thực phẩm ở bậc dinh dưỡng thấp (thực vật) giúp tận dụng năng lượng tốt hơn; nuôi cá ăn thực vật cho năng suất cao hơn nuôi cá ăn thịt.`,
        r`Chỗ dễ nhầm: "sinh vật tiêu thụ bậc 2" ở bậc dinh dưỡng 3. Đọc kĩ đề hỏi bậc nào.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ sinh thái, năng lượng được truyền theo một chiều chủ yếu vì`,
      options: [
        r`sinh vật phân giải không sử dụng được năng lượng.`,
        r`năng lượng mất dưới dạng nhiệt không được sinh vật sử dụng lại.`,
        r`sinh vật sản xuất chỉ hấp thụ ánh sáng đỏ và xanh tím.`,
        r`chuỗi thức ăn luôn có đúng 4 mắt xích.`,
      ],
      answer: 1,
      explain: r`Năng lượng hô hấp toả ra dưới dạng nhiệt và thoát khỏi hệ; sinh vật không biến nhiệt trở lại thành năng lượng hoá học. Vì thế năng lượng không quay vòng như vật chất.`,
    },
    {
      kind: "choice",
      q: r`Loại tháp sinh thái nào luôn có dạng chuẩn (đáy rộng, đỉnh hẹp)?`,
      options: [r`Tháp số lượng.`, r`Tháp sinh khối.`, r`Tháp năng lượng.`, r`Tháp tuổi.`],
      answer: 2,
      explain: r`Năng lượng ở bậc trên luôn nhỏ hơn bậc dưới, nên tháp năng lượng luôn chuẩn. Tháp số lượng và tháp sinh khối có thể ngược.`,
    },
    {
      kind: "tf",
      q: r`Trong một chuỗi thức ăn: cỏ → thỏ → cáo → hổ, năng lượng tích luỹ ở cỏ là $8 \cdot 10^6$ kcal, ở thỏ là $6 \cdot 10^5$ kcal, ở cáo là $4{,}8 \cdot 10^4$ kcal, ở hổ là $2{,}4 \cdot 10^3$ kcal.`,
      statements: [
        {
          text: r`Hiệu suất sinh thái giữa thỏ và cỏ là $7{,}5\%$.`,
          answer: true,
          explain: r`$\dfrac{6 \cdot 10^5}{8 \cdot 10^6} = 0{,}075 = 7{,}5\%$.`,
        },
        {
          text: r`Hiệu suất sinh thái giữa cáo và thỏ là $8\%$.`,
          answer: true,
          explain: r`$\dfrac{4{,}8 \cdot 10^4}{6 \cdot 10^5} = 0{,}08 = 8\%$.`,
        },
        {
          text: r`Hiệu suất sinh thái giữa hổ và cáo cao nhất trong chuỗi.`,
          answer: false,
          explain: r`$\dfrac{2{,}4 \cdot 10^3}{4{,}8 \cdot 10^4} = 0{,}05 = 5\%$, thấp nhất trong ba giá trị ($7{,}5\%$, $8\%$, $5\%$).`,
        },
        {
          text: r`Hổ là sinh vật tiêu thụ bậc 4.`,
          answer: false,
          explain: r`Hổ ở bậc dinh dưỡng 4 nên là sinh vật tiêu thụ bậc 3.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong một hệ sinh thái, năng lượng tích luỹ ở bậc dinh dưỡng 1 là $2{,}4 \cdot 10^6$ kcal, bậc 2 là $1{,}8 \cdot 10^5$ kcal, bậc 3 là $1{,}2 \cdot 10^4$ kcal. Hiệu suất sinh thái giữa bậc 3 và bậc 2 là bao nhiêu phần trăm? (Làm tròn đến hàng phần trăm.)`,
      answer: "6,67",
      steps: [
        r`$H_{3/2} = \dfrac{E_3}{E_2} \cdot 100\% = \dfrac{1{,}2 \cdot 10^4}{1{,}8 \cdot 10^5} \cdot 100\%$.`,
        r`$= \dfrac{12\,000}{180\,000} \cdot 100\% \approx 6{,}666\ldots\%$.`,
        r`Làm tròn: $6{,}67$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong một chuỗi thức ăn có 4 bậc dinh dưỡng, sinh vật sản xuất tích luỹ $10^6$ kJ. Giả sử hiệu suất sinh thái giữa mọi bậc liền kề đều là $10\%$. Năng lượng tích luỹ ở bậc dinh dưỡng 4 là bao nhiêu kJ?`,
      answer: "1000",
      steps: [
        r`Bậc 2: $10^6 \cdot 0{,}1 = 10^5$ kJ.`,
        r`Bậc 3: $10^5 \cdot 0{,}1 = 10^4$ kJ.`,
        r`Bậc 4: $10^4 \cdot 0{,}1 = 10^3 = 1000$ kJ.`,
      ],
    },
  ],
};
