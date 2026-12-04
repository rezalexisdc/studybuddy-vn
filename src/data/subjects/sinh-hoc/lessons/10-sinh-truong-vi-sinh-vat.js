// Sinh học 10, chương 6 (Sinh học vi sinh vật): Sinh trưởng và sinh sản của vi sinh vật.
const r = String.raw;

const stCurve = `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="st-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke-width="1.3" marker-end="url(#st-arrow)"><line x1="40" y1="190" x2="392" y2="190"/><line x1="40" y1="190" x2="40" y2="14"/></g>
<g stroke-width="1" stroke-dasharray="4 3" opacity="0.6"><line x1="102" y1="40" x2="102" y2="190"/><line x1="200" y1="40" x2="200" y2="190"/><line x1="295" y1="40" x2="295" y2="190"/></g>
<path d="M42 160 C70 160 88 160 104 152 L192 64 C204 54 214 52 230 52 L285 52 C310 52 330 70 385 112" fill="none" stroke-width="2.4"/>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="75" y="30">Tiềm phát</text><text x="151" y="30">Luỹ thừa</text><text x="247" y="30">Cân bằng</text><text x="342" y="30">Suy vong</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="75" y="140">chưa tăng</text><text x="166" y="140">tăng nhanh</text><text x="247" y="76">sinh = chết</text><text x="335" y="140">chết &gt; sinh</text></g>
<g stroke="none" font-size="11"><text x="388" y="208" text-anchor="end">Thời gian</text><text x="0" y="0" transform="translate(26 150) rotate(-90)">log số tế bào</text></g>
</svg>`;

export default {
  title: "Sinh trưởng và sinh sản của vi sinh vật",
  goals: [
    r`Nêu được khái niệm sinh trưởng ở vi sinh vật, thời gian thế hệ, và tính được số tế bào theo công thức $N = N_0 \cdot 2^n$.`,
    r`Mô tả được bốn pha sinh trưởng của quần thể vi khuẩn trong nuôi cấy không liên tục, phân biệt với nuôi cấy liên tục; đọc được bảng số liệu sinh trưởng.`,
    r`Trình bày được các hình thức sinh sản và các yếu tố ảnh hưởng đến sinh trưởng của vi sinh vật; giải thích được cách bảo quản thực phẩm và dùng kháng sinh đúng.`,
  ],
  blocks: [
    { type: "heading", text: "Sinh trưởng của vi sinh vật" },
    {
      type: "text",
      text: r`Một tế bào vi khuẩn rất nhỏ và chỉ lớn lên một chút trước khi phân chia. Vì vậy, khi nói vi sinh vật "sinh trưởng", ta nói về cả quần thể: số tế bào tăng lên.`,
    },
    {
      type: "key",
      title: "Sinh trưởng và thời gian thế hệ",
      text: r`Sinh trưởng của quần thể vi sinh vật là sự tăng số lượng tế bào trong quần thể. Thời gian thế hệ ($g$) là thời gian từ khi một tế bào sinh ra đến khi nó phân chia, cũng là thời gian để số tế bào tăng gấp đôi. Sau $n$ thế hệ (tức thời gian $t = n \cdot g$), từ $N_0$ tế bào ban đầu thu được $N = N_0 \cdot 2^n$ tế bào.`,
    },
    {
      type: "text",
      text: r`Thời gian thế hệ khác nhau tuỳ loài và điều kiện. Trong điều kiện tối ưu, vi khuẩn E. coli có $g$ khoảng 20 phút, nhưng nhiều loài khác cần vài giờ, thậm chí cả ngày.`,
    },
    {
      type: "example",
      q: r`Vi khuẩn E. coli có thời gian thế hệ 20 phút. Cấy $10^3$ tế bào vào môi trường thích hợp, giả sử luôn sinh trưởng ở tốc độ này. Sau 3 giờ có bao nhiêu tế bào?`,
      steps: [
        r`Đổi: 3 giờ $= 180$ phút.`,
        r`Số thế hệ: $n = \dfrac{t}{g} = \dfrac{180}{20} = 9$.`,
        r`$N = N_0 \cdot 2^n = 10^3 \cdot 2^9 = 10^3 \cdot 512 = 512\,000$.`,
        r`Vậy sau 3 giờ có $5{,}12 \cdot 10^5$ tế bào.`,
      ],
    },
    { type: "heading", text: "Nuôi cấy không liên tục: bốn pha" },
    {
      type: "text",
      text: r`Nuôi cấy không liên tục là nuôi trong bình kín, không bổ sung chất dinh dưỡng, không lấy bớt chất thải. Đếm số tế bào theo thời gian rồi vẽ đồ thị logarit số tế bào, ta được đường cong sinh trưởng gồm bốn pha.`,
    },
    {
      type: "figure",
      svg: stCurve,
      caption: r`Đường cong sinh trưởng của quần thể vi khuẩn trong nuôi cấy không liên tục. Trục tung là logarit số tế bào, nên pha luỹ thừa là một đoạn thẳng đi lên.`,
    },
    {
      type: "table",
      table: {
        head: ["Pha", "Diễn biến"],
        rows: [
          ["Tiềm phát (lag)", "Vi khuẩn thích nghi với môi trường mới, tổng hợp enzyme cần thiết; số tế bào gần như chưa tăng"],
          ["Luỹ thừa (log)", "Vi khuẩn phân chia mạnh, số tế bào tăng theo luỹ thừa; thời gian thế hệ ngắn nhất và ổn định"],
          ["Cân bằng", "Chất dinh dưỡng cạn dần, chất độc tích luỹ; số tế bào sinh ra bằng số tế bào chết, số lượng đạt cực đại"],
          ["Suy vong", "Số tế bào chết nhiều hơn số tế bào sinh ra, quần thể giảm dần"],
        ],
      },
    },
    {
      type: "key",
      title: "Nuôi cấy liên tục",
      text: r`Nếu liên tục bổ sung chất dinh dưỡng mới và rút bớt dịch nuôi (chứa chất thải và một phần tế bào), quần thể không bị cạn thức ăn hay nhiễm độc, nên được giữ lâu ở pha luỹ thừa. Đây là cách sản xuất sinh khối, enzyme, kháng sinh ở quy mô công nghiệp. Vi sinh vật trong dạ dày, ruột động vật cũng sống theo kiểu "nuôi cấy liên tục".`,
    },
    {
      type: "example",
      q: r`Cấy $2 \cdot 10^3$ tế bào vi khuẩn vào môi trường mới. Bỏ qua pha tiềm phát, sau 2,5 giờ ở pha luỹ thừa đếm được $6{,}4 \cdot 10^4$ tế bào. Tính thời gian thế hệ.`,
      steps: [
        r`$2^n = \dfrac{N}{N_0} = \dfrac{6{,}4 \cdot 10^4}{2 \cdot 10^3} = 32$.`,
        r`$32 = 2^5$ nên $n = 5$ thế hệ.`,
        r`$g = \dfrac{t}{n} = \dfrac{150 \text{ phút}}{5} = 30$ phút.`,
      ],
    },
    { type: "heading", text: "Các hình thức sinh sản" },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Hình thức sinh sản", "Ví dụ"],
        rows: [
          ["Vi sinh vật nhân sơ", "Phân đôi (phổ biến nhất); nảy chồi; tạo bào tử (ngoại bào tử, bào tử đốt)", "Vi khuẩn E. coli phân đôi; xạ khuẩn tạo bào tử đốt"],
          ["Vi sinh vật nhân thực", "Phân đôi; nảy chồi; bào tử vô tính; bào tử hữu tính", "Trùng giày phân đôi; nấm men nảy chồi; nấm mốc tạo bào tử"],
        ],
      },
    },
    {
      type: "text",
      text: r`Một số vi khuẩn (như trực khuẩn gây uốn ván) tạo nội bào tử khi gặp điều kiện bất lợi. Nội bào tử có vỏ dày, chịu được nhiệt độ cao và khô hạn, nhưng mỗi tế bào chỉ tạo một nội bào tử, nên đây là hình thái nghỉ chứ không phải hình thức sinh sản.`,
    },
    { type: "heading", text: "Các yếu tố ảnh hưởng đến sinh trưởng" },
    {
      type: "list",
      items: [
        r`Chất dinh dưỡng: carbohydrate, protein, khoáng... và nhân tố sinh trưởng (một số amino acid, vitamin mà vi sinh vật không tự tổng hợp được).`,
        r`Chất ức chế: cồn ($70\%$), iodine, chlorine, hợp chất kim loại nặng, chất kháng sinh... dùng để sát trùng, khử trùng.`,
        r`Nhiệt độ: theo nhiệt độ thích hợp, có vi sinh vật ưa lạnh, ưa ấm, ưa nhiệt, siêu ưa nhiệt. Nhiệt độ cao làm biến tính protein, nhiệt độ thấp làm chậm hoạt động enzyme.`,
        r`pH, độ ẩm, áp suất thẩm thấu, ánh sáng và bức xạ. Ví dụ nồng độ muối, đường cao làm tế bào vi sinh vật mất nước (co nguyên sinh) nên không phân chia được.`,
      ],
    },
    {
      type: "key",
      title: "Kháng sinh và kháng kháng sinh",
      text: r`Kháng sinh là chất do vi sinh vật tạo ra (hoặc tổng hợp nhân tạo) có tác dụng ức chế hoặc tiêu diệt vi khuẩn một cách chọn lọc. Kháng sinh không diệt được virus. Dùng kháng sinh khi không cần, dùng sai liều hoặc bỏ dở giữa chừng tạo điều kiện cho vi khuẩn kháng thuốc sống sót và nhân lên. Chỉ dùng kháng sinh theo đơn của bác sĩ và uống đủ liều.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Ở pha tiềm phát, vi khuẩn không "ngủ": chúng tổng hợp enzyme rất mạnh, chỉ chưa phân chia nhiều.`,
        r`$N = N_0 \cdot 2^n$ chỉ đúng trong pha luỹ thừa; trong nuôi cấy không liên tục, quần thể không tăng mãi.`,
        r`Nhớ đổi đơn vị: $t$ và $g$ phải cùng đơn vị (cùng phút hoặc cùng giờ) trước khi tính $n = t : g$.`,
        r`Nội bào tử không phải bào tử sinh sản.`,
        r`Tủ lạnh làm vi sinh vật sinh trưởng chậm, không giết chết chúng; thức ăn để lâu trong tủ lạnh vẫn hỏng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong nuôi cấy không liên tục, pha nào vi khuẩn phân chia mạnh nhất, thời gian thế hệ ngắn nhất và ổn định?`,
      options: [r`Pha tiềm phát.`, r`Pha cân bằng.`, r`Pha luỹ thừa.`, r`Pha suy vong.`],
      answer: 2,
      explain: r`Ở pha luỹ thừa, chất dinh dưỡng còn dồi dào, chất độc chưa tích luỹ; vi khuẩn phân chia với tốc độ tối đa, số tế bào tăng theo luỹ thừa.`,
    },
    {
      kind: "choice",
      q: r`Trong nuôi cấy liên tục, quần thể vi khuẩn không có pha suy vong vì`,
      options: [
        r`chất dinh dưỡng luôn được bổ sung và chất thải được rút bớt ra ngoài.`,
        r`vi khuẩn trong nuôi cấy liên tục không bao giờ chết.`,
        r`bình nuôi được đậy kín hoàn toàn.`,
        r`vi khuẩn chuyển sang tạo nội bào tử.`,
      ],
      answer: 0,
      explain: r`Pha suy vong xảy ra khi chất dinh dưỡng cạn và chất độc tích luỹ. Nuôi cấy liên tục luôn bổ sung dinh dưỡng và lấy bớt dịch nuôi, nên quần thể được giữ ở pha luỹ thừa. Vi khuẩn vẫn có tế bào chết, chỉ là số sinh ra vượt số chết.`,
    },
    {
      kind: "choice",
      q: r`Ướp cá với nhiều muối hoặc ngâm quả trong đường đặc giúp bảo quản lâu vì`,
      options: [
        r`muối và đường là chất kháng sinh.`,
        r`muối và đường cung cấp thêm dinh dưỡng cho vi khuẩn có lợi.`,
        r`muối và đường làm nhiệt độ thực phẩm giảm.`,
        r`áp suất thẩm thấu cao làm tế bào vi sinh vật mất nước, không sinh trưởng được.`,
      ],
      answer: 3,
      explain: r`Môi trường nhiều muối hoặc đường có áp suất thẩm thấu cao; nước từ tế bào vi sinh vật đi ra ngoài (co nguyên sinh), tế bào không hoạt động và phân chia được.`,
    },
    {
      kind: "tf",
      q: r`Nuôi một chủng vi khuẩn trong bình kín, đếm số tế bào/mL theo thời gian: 0 giờ: $1{,}0 \cdot 10^4$; 2 giờ: $1{,}0 \cdot 10^4$; 4 giờ: $4{,}0 \cdot 10^4$; 6 giờ: $1{,}6 \cdot 10^5$; 8 giờ: $6{,}4 \cdot 10^5$; 10 giờ: $8{,}0 \cdot 10^5$; 12 giờ: $8{,}0 \cdot 10^5$; 16 giờ: $3{,}0 \cdot 10^5$.`,
      statements: [
        {
          text: r`Từ 0 đến 2 giờ, vi khuẩn chưa diễn ra hoạt động trao đổi chất.`,
          answer: false,
          explain: r`Đây là pha tiềm phát: số tế bào chưa tăng, nhưng vi khuẩn đang tổng hợp enzyme rất mạnh để thích nghi với môi trường mới.`,
        },
        {
          text: r`Từ 2 đến 8 giờ, thời gian thế hệ của vi khuẩn là 1 giờ.`,
          answer: true,
          steps: [
            r`$\dfrac{6{,}4 \cdot 10^5}{1{,}0 \cdot 10^4} = 64 = 2^6$, nên có $n = 6$ thế hệ.`,
            r`$g = 6 : 6 = 1$ giờ. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Từ 10 đến 12 giờ, số tế bào sinh ra xấp xỉ bằng số tế bào chết đi.`,
          answer: true,
          explain: r`Số tế bào giữ nguyên ở $8{,}0 \cdot 10^5$: quần thể ở pha cân bằng, số sinh ra bằng số chết.`,
        },
        {
          text: r`Sau 12 giờ, số tế bào giảm vì chất dinh dưỡng được bổ sung liên tục.`,
          answer: false,
          explain: r`Bình kín không được bổ sung dinh dưỡng. Số tế bào giảm (pha suy vong) vì chất dinh dưỡng cạn kiệt và chất độc tích luỹ.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một chủng vi khuẩn có thời gian thế hệ 20 phút. Cấy 200 tế bào vào môi trường thích hợp; giả sử chúng sinh trưởng ở pha luỹ thừa suốt thời gian nuôi. Sau 2 giờ có bao nhiêu nghìn tế bào? (Ghi số thập phân với dấu phẩy.)`,
      answer: "12,8",
      steps: [
        r`2 giờ $= 120$ phút, nên $n = 120 : 20 = 6$ thế hệ.`,
        r`$N = 200 \cdot 2^6 = 200 \cdot 64 = 12\,800$ tế bào.`,
        r`$12\,800$ tế bào $= 12{,}8$ nghìn tế bào.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở pha luỹ thừa, một quần thể vi khuẩn tăng từ $5 \cdot 10^2$ lên $8 \cdot 10^3$ tế bào trong 4 giờ. Thời gian thế hệ của vi khuẩn này là bao nhiêu phút?`,
      answer: "60",
      steps: [
        r`$2^n = \dfrac{8 \cdot 10^3}{5 \cdot 10^2} = 16 = 2^4$, nên $n = 4$.`,
        r`$g = \dfrac{t}{n} = \dfrac{240 \text{ phút}}{4} = 60$ phút.`,
      ],
    },
  ],
};
