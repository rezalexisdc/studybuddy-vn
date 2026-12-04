// Sinh học 11, chương 1 (Trao đổi chất và chuyển hoá năng lượng ở thực vật): Vai trò của các nguyên tố khoáng và dinh dưỡng nitrogen.
const r = String.raw;

const soilN = `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="nt-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="150" y="10" width="100" height="30" rx="6"/><rect x="10" y="90" width="120" height="40" rx="6"/><rect x="175" y="90" width="60" height="40" rx="6"/>
<rect x="310" y="90" width="70" height="40" rx="6"/><rect x="150" y="182" width="130" height="36" rx="6"/></g>
<g stroke="none" text-anchor="middle"><text x="200" y="30">N₂ khí quyển</text><text x="70" y="107">Chất hữu cơ</text><text x="70" y="122" font-size="11">(xác sinh vật)</text>
<text x="205" y="115">NH₄⁺</text><text x="345" y="115">NO₃⁻</text><text x="215" y="205">Rễ cây hấp thụ</text></g>
<g fill="none" stroke-width="1.4" marker-end="url(#nt-arr)"><line x1="200" y1="42" x2="204" y2="86"/><line x1="132" y1="110" x2="171" y2="110"/><line x1="237" y1="110" x2="306" y2="110"/>
<path d="M345 88 Q345 25 254 25"/><line x1="205" y1="132" x2="202" y2="178"/><line x1="340" y1="132" x2="272" y2="180"/></g>
<g stroke="none" font-size="11" text-anchor="middle"><text x="160" y="66">cố định N₂</text><text x="150" y="84">amon hoá</text><text x="272" y="102">nitrate hoá</text>
<text x="296" y="72">phản nitrate hoá</text></g>
</svg>`;

export default {
  title: "Vai trò của các nguyên tố khoáng và dinh dưỡng nitrogen",
  goals: [
    r`Phân biệt được nguyên tố đa lượng và vi lượng; nêu được vai trò cấu trúc và điều tiết của các nguyên tố khoáng, nhận biết được một số biểu hiện thiếu khoáng.`,
    r`Trình bày được các nguồn nitrogen cho cây, các quá trình chuyển hoá nitrogen trong đất, cố định nitrogen và quá trình đồng hoá nitrogen trong cây.`,
    r`Tính được lượng phân bón cần dùng và giải thích được nguyên tắc bón phân hợp lí.`,
  ],
  blocks: [
    { type: "heading", text: "Nguyên tố khoáng thiết yếu" },
    {
      type: "text",
      text: r`Một nguyên tố là thiết yếu khi thiếu nó cây không hoàn thành được chu trình sống, nó không thay thế được bằng nguyên tố khác, và nó tham gia trực tiếp vào chuyển hoá trong cây.`,
    },
    {
      type: "list",
      items: [
        r`Nguyên tố đa lượng (cây cần nhiều): C, H, O, N, P, K, S, Ca, Mg.`,
        r`Nguyên tố vi lượng (cây cần rất ít, nhưng vẫn không thể thiếu): Fe, Mn, B, Cl, Zn, Cu, Mo, Ni.`,
        r`Vai trò cấu trúc: tham gia cấu tạo chất sống, ví dụ N, P có trong nucleic acid và ATP; Mg có trong diệp lục.`,
        r`Vai trò điều tiết: là thành phần hoặc chất hoạt hoá enzyme, ví dụ Mo hoạt hoá enzyme khử nitrate; K điều chỉnh đóng mở khí khổng.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Nguyên tố", "Vai trò chính", "Biểu hiện khi thiếu"],
        rows: [
          ["N", "Thành phần protein, nucleic acid, diệp lục, ATP", "Cây còi cọc, lá vàng, bắt đầu từ lá già"],
          ["P", "Thành phần nucleic acid, ATP, phospholipid", "Lá nhỏ, lục đậm; rễ kém phát triển; sinh trưởng chậm"],
          ["K", "Điều chỉnh đóng mở khí khổng, hoạt hoá nhiều enzyme", "Lá vàng ở mép, có đốm chết, bắt đầu từ lá già"],
          ["Mg", "Thành phần diệp lục", "Lá già vàng giữa các gân lá"],
          ["Fe", "Cần cho tổng hợp diệp lục, thành phần chất truyền electron", "Lá non vàng giữa các gân lá"],
        ],
      },
    },
    {
      type: "key",
      title: "Lá già hay lá non vàng trước?",
      text: r`Nguyên tố di động trong cây (N, P, K, Mg) được chuyển từ lá già sang lá non khi thiếu, nên triệu chứng xuất hiện ở lá già trước. Nguyên tố ít di động (Fe, Ca) không chuyển đi được, nên lá non biểu hiện trước.`,
    },
    { type: "heading", text: "Nitrogen trong cây" },
    {
      type: "text",
      text: r`Nitrogen là nguyên tố cây cần nhiều nhất trong các nguyên tố khoáng. Rễ cây chỉ hấp thụ nitrogen ở hai dạng ion: $\mathrm{NH_4^+}$ (ammonium) và $\mathrm{NO_3^-}$ (nitrate). Cây không dùng được trực tiếp $\mathrm{N_2}$ trong không khí, cũng không dùng được nitrogen trong xác sinh vật khi chưa được vi sinh vật phân giải.`,
    },
    {
      type: "figure",
      svg: soilN,
      caption: r`Chuyển hoá nitrogen trong đất. Amon hoá, nitrate hoá và cố định nitrogen tạo ra dạng cây dùng được; phản nitrate hoá làm mất nitrogen trở lại khí quyển.`,
    },
    {
      type: "list",
      items: [
        r`Amon hoá: vi khuẩn phân giải chất hữu cơ chứa nitrogen thành $\mathrm{NH_4^+}$.`,
        r`Nitrate hoá: vi khuẩn chuyển $\mathrm{NH_4^+}$ thành $\mathrm{NO_2^-}$ (Nitrosomonas) rồi thành $\mathrm{NO_3^-}$ (Nitrobacter). Cần đất thoáng khí.`,
        r`Phản nitrate hoá: trong đất thiếu oxygen (ngập úng, bí chặt), vi khuẩn chuyển $\mathrm{NO_3^-}$ thành $\mathrm{N_2}$ bay đi, gây mất đạm. Vì thế cần làm đất tơi xốp, thoát nước tốt.`,
        r`Cố định nitrogen: vi khuẩn có enzyme nitrogenase khử $\mathrm{N_2}$ thành $\mathrm{NH_3}$. Có nhóm sống tự do (Azotobacter, vi khuẩn lam Anabaena) và nhóm cộng sinh (Rhizobium trong nốt sần rễ cây họ Đậu).`,
      ],
    },
    {
      type: "key",
      title: "Điều kiện để cố định nitrogen",
      text: r`Cần lực khử mạnh, ATP, enzyme nitrogenase và điều kiện kị khí (nitrogenase bị oxygen làm mất hoạt tính). Trong nốt sần, sắc tố leghemoglobin giữ oxygen ở mức thấp để bảo vệ nitrogenase.`,
    },
    { type: "heading", text: "Đồng hoá nitrogen trong cây" },
    {
      type: "list",
      items: [
        r`Khử nitrate: $\mathrm{NO_3^- \to NO_2^- \to NH_4^+}$, nhờ enzyme nitrate reductase và nitrite reductase (có Mo, Fe tham gia).`,
        r`Đồng hoá $\mathrm{NH_4^+}$: $\mathrm{NH_4^+}$ kết hợp với keto acid (sản phẩm của hô hấp) tạo amino acid (amin hoá); amino acid chuyển nhóm amin cho keto acid khác tạo amino acid mới (chuyển amin).`,
        r`Hình thành amide: amino acid kết hợp thêm $\mathrm{NH_4^+}$ tạo amide (như glutamine, asparagine). Cách này vừa giải độc $\mathrm{NH_4^+}$ dư thừa, vừa dự trữ nitrogen cho cây.`,
      ],
    },
    { type: "heading", text: "Bón phân hợp lí" },
    {
      type: "text",
      text: r`Bón phân hợp lí là bón đúng loại, đủ lượng, đúng lúc và đúng cách, dựa vào nhu cầu của từng loại cây, từng giai đoạn sinh trưởng, đặc điểm đất và thời tiết. Bón thiếu làm cây kém phát triển; bón thừa gây lãng phí, làm cây ngộ độc, ô nhiễm đất, nước và tích luỹ nitrate trong nông sản.`,
    },
    {
      type: "key",
      title: "Tính lượng phân bón",
      text: r`Bước 1: lượng nguyên tố còn thiếu $=$ nhu cầu của cây $-$ lượng đất cung cấp sẵn. Bước 2: lượng nguyên tố phải bón $=$ lượng còn thiếu $:$ hệ số sử dụng phân. Bước 3: lượng phân $=$ lượng nguyên tố phải bón $:$ tỉ lệ nguyên tố trong phân.`,
    },
    {
      type: "example",
      q: r`Để đạt năng suất mong muốn, một ruộng lúa cần $120$ kg N/ha. Đất cung cấp sẵn $30$ kg N/ha; cây chỉ sử dụng được $60\%$ lượng N bón vào. Phân urea chứa $46\%$ N. Cần bón bao nhiêu kg urea cho mỗi ha? (Làm tròn đến kg.)`,
      steps: [
        r`Lượng N cây còn thiếu: $120 - 30 = 90$ kg/ha.`,
        r`Vì cây chỉ dùng được $60\%$, lượng N phải bón: $90 : 0{,}6 = 150$ kg/ha.`,
        r`Lượng urea: $150 : 0{,}46 \approx 326{,}1$ kg/ha.`,
        r`Vậy cần bón khoảng $326$ kg urea mỗi ha.`,
      ],
    },
    {
      type: "example",
      q: r`Một cây trồng trong dung dịch dinh dưỡng có lá già vàng dần trong khi lá non vẫn xanh. Một cây khác có lá non vàng giữa các gân trong khi lá già vẫn xanh. Mỗi cây có thể thiếu nguyên tố nào trong hai nguyên tố N và Fe?`,
      steps: [
        r`Triệu chứng ở lá già trước cho thấy nguyên tố thiếu là nguyên tố di động: cây chuyển nó từ lá già sang lá non.`,
        r`N di động, Fe ít di động.`,
        r`Cây thứ nhất (lá già vàng) thiếu N.`,
        r`Cây thứ hai (lá non vàng giữa gân) thiếu Fe.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Vi lượng không có nghĩa là ít quan trọng: thiếu Mo hay Fe cây vẫn bị bệnh như thiếu nguyên tố đa lượng.`,
        r`Cây không hấp thụ $\mathrm{N_2}$; chỉ vi khuẩn có nitrogenase mới cố định được $\mathrm{N_2}$.`,
        r`Nitrate hoá cần oxygen; phản nitrate hoá xảy ra khi thiếu oxygen. Đừng đảo hai điều kiện.`,
        r`Cây không tích luỹ nhiều $\mathrm{NH_4^+}$ tự do vì nó gây độc; $\mathrm{NH_4^+}$ dư được chuyển thành amide.`,
        r`Khi tính phân bón, nhớ chia cho hệ số sử dụng trước, rồi mới chia cho tỉ lệ nguyên tố trong phân.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Rễ cây hấp thụ nitrogen ở dạng nào?`,
      options: [r`$\mathrm{N_2}$ và $\mathrm{NH_3}$.`, r`$\mathrm{NH_4^+}$ và $\mathrm{NO_3^-}$.`, r`$\mathrm{NO_2^-}$ và protein.`, r`Amino acid trong xác sinh vật.`],
      answer: 1,
      explain: r`Cây chỉ hấp thụ nitrogen dạng ion $\mathrm{NH_4^+}$ và $\mathrm{NO_3^-}$. Nitrogen trong xác sinh vật phải được vi khuẩn amon hoá, nitrate hoá thì cây mới dùng được.`,
    },
    {
      kind: "choice",
      q: r`Quá trình phản nitrate hoá làm mất nitrogen của đất xảy ra mạnh khi`,
      options: [
        r`đất bị ngập úng, thiếu oxygen.`,
        r`đất được cày xới tơi xốp.`,
        r`trồng cây họ Đậu có nốt sần.`,
        r`đất được bón nhiều phân hữu cơ hoai mục và thoáng khí.`,
      ],
      answer: 0,
      explain: r`Phản nitrate hoá do vi khuẩn kị khí thực hiện, chuyển $\mathrm{NO_3^-}$ thành $\mathrm{N_2}$. Đất ngập úng, bí chặt thiếu oxygen tạo điều kiện cho quá trình này.`,
    },
    {
      kind: "choice",
      q: r`Một cây có lá non vàng ở phần thịt lá giữa các gân, còn lá già vẫn xanh bình thường. Cây nhiều khả năng thiếu`,
      options: [r`nitrogen.`, r`magnesium.`, r`iron (Fe).`, r`potassium.`],
      answer: 2,
      explain: r`N, Mg, K đều di động nên khi thiếu, lá già biểu hiện trước. Fe ít di động nên lá non vàng trước.`,
    },
    {
      kind: "choice",
      q: r`Nguyên tố nào sau đây là nguyên tố vi lượng?`,
      options: [r`Nitrogen.`, r`Potassium.`, r`Magnesium.`, r`Molybdenum (Mo).`],
      answer: 3,
      explain: r`Mo là nguyên tố vi lượng, hoạt hoá enzyme khử nitrate và nitrogenase. N, K, Mg là nguyên tố đa lượng.`,
    },
    {
      kind: "tf",
      q: r`Trồng cây đậu trong ba chậu đất nghèo nitrogen. Chậu 1: đất đã khử trùng. Chậu 2: đất khử trùng rồi bổ sung vi khuẩn Rhizobium. Chậu 3: đất khử trùng, bón thêm $\mathrm{NH_4NO_3}$. Sau 6 tuần: chậu 1 cây còi, lá vàng, không có nốt sần; chậu 2 cây xanh tốt, rễ có nhiều nốt sần; chậu 3 cây xanh tốt, không có nốt sần.`,
      statements: [
        {
          text: r`Cây chậu 2 xanh tốt vì vi khuẩn trong nốt sần cố định $\mathrm{N_2}$ thành $\mathrm{NH_3}$ cung cấp cho cây.`,
          answer: true,
          explain: r`Rhizobium cộng sinh trong nốt sần có nitrogenase, khử $\mathrm{N_2}$ thành $\mathrm{NH_3}$, cây dùng để tổng hợp amino acid.`,
        },
        {
          text: r`Enzyme nitrogenase trong nốt sần hoạt động mạnh nhất khi có nhiều oxygen.`,
          answer: false,
          explain: r`Nitrogenase bị oxygen làm mất hoạt tính, cần điều kiện kị khí; leghemoglobin trong nốt sần giữ oxygen ở mức thấp.`,
        },
        {
          text: r`Ở chậu 1, lá già vàng trước lá non vì nitrogen là nguyên tố di động trong cây.`,
          answer: true,
          explain: r`Khi thiếu N, cây chuyển N từ lá già sang lá non, nên lá già vàng trước.`,
        },
        {
          text: r`$\mathrm{NH_4^+}$ cây chậu 3 hấp thụ được tích luỹ nguyên dạng với lượng lớn trong tế bào để dự trữ.`,
          answer: false,
          explain: r`$\mathrm{NH_4^+}$ tích luỹ nhiều sẽ gây độc. Cây chuyển nó thành amino acid và amide (glutamine, asparagine) để dùng và dự trữ.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một ruộng ngô cần $100$ kg N/ha. Đất cung cấp sẵn $20$ kg N/ha, hệ số sử dụng phân đạm là $80\%$. Phân urea chứa $46\%$ N. Cần bón bao nhiêu kg urea cho mỗi ha? (Làm tròn đến số nguyên.)`,
      answer: "217",
      steps: [
        r`Lượng N còn thiếu: $100 - 20 = 80$ kg/ha.`,
        r`Lượng N phải bón: $80 : 0{,}8 = 100$ kg/ha.`,
        r`Lượng urea: $100 : 0{,}46 \approx 217{,}4$ kg/ha.`,
        r`Làm tròn: $217$ kg/ha.`,
      ],
    },
  ],
};
