// Sinh học 12, chương 5 (Tiến hoá): Loài và các cơ chế hình thành loài.
const r = String.raw;

export default {
  title: "Loài và các cơ chế hình thành loài",
  goals: [
    r`Phát biểu được khái niệm loài sinh học và giải thích vì sao cách li sinh sản là tiêu chuẩn quan trọng nhất.`,
    r`Xếp được một tình huống vào đúng cơ chế cách li: trước hợp tử hay sau hợp tử.`,
    r`Trình bày được con đường hình thành loài khác khu vực địa lí và cùng khu vực địa lí.`,
    r`Tính được số nhiễm sắc thể của con lai và của thể song nhị bội trong hình thành loài bằng lai xa và đa bội hoá.`,
  ],
  blocks: [
    { type: "heading", text: "Loài sinh học là gì?" },
    {
      type: "text",
      text: r`Hai con vật trông giống nhau chưa chắc đã cùng loài, và hai con trông khác nhau chưa chắc đã khác loài. Chó cỏ và chó Phú Quốc khác nhau khá nhiều nhưng vẫn giao phối và sinh con bình thường, nên chúng cùng loài. Vì vậy với các loài sinh sản hữu tính, người ta không dựa vào hình dạng mà dựa vào khả năng sinh sản để phân biệt loài.`,
    },
    {
      type: "key",
      title: "Khái niệm loài sinh học",
      text: r`Loài là một hoặc một nhóm quần thể gồm các cá thể có khả năng giao phối với nhau trong tự nhiên, sinh ra đời con có sức sống và có khả năng sinh sản, đồng thời cách li sinh sản với các nhóm quần thể khác.`,
    },
    {
      type: "text",
      text: r`Cách li sinh sản giữ cho vốn gene của mỗi loài không bị trộn lẫn với loài khác. Nhờ đó mỗi loài giữ được các đặc điểm riêng. Khái niệm này chỉ dùng cho loài sinh sản hữu tính. Với loài sinh sản vô tính hoặc loài chỉ còn hoá thạch, người ta phải dùng thêm các tiêu chuẩn hình thái, hoá sinh, phân tử.`,
    },
    { type: "heading", text: "Các cơ chế cách li sinh sản" },
    {
      type: "text",
      text: r`Cách li sinh sản là những trở ngại sinh học ngăn hai loài tạo ra con lai hữu thụ. Mốc để chia nhóm là hợp tử. Trở ngại xảy ra trước khi có hợp tử gọi là cách li trước hợp tử. Trở ngại xảy ra sau khi đã có hợp tử gọi là cách li sau hợp tử.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Cơ chế", "Điều xảy ra", "Ví dụ"],
        rows: [
          [r`Trước hợp tử`, r`Cách li nơi ở (sinh cảnh)`, r`Sống cùng khu vực nhưng ở hai sinh cảnh khác nhau nên ít gặp nhau.`, r`Một loài rắn sống chủ yếu dưới nước, một loài cùng chi sống trên cạn.`],
          [r`Trước hợp tử`, r`Cách li tập tính`, r`Tập tính giao phối khác nhau (tiếng kêu, điệu múa, màu sắc gọi bạn tình) nên không chọn nhau.`, r`Con cái của mỗi loài đom đóm chỉ đáp lại kiểu nhấp nháy của con đực cùng loài.`],
          [r`Trước hợp tử`, r`Cách li thời gian (mùa vụ)`, r`Sinh sản vào mùa, tháng hoặc giờ khác nhau trong ngày.`, r`Hai loài cây cùng chi, một loài ra hoa mùa xuân, một loài ra hoa mùa thu.`],
          [r`Trước hợp tử`, r`Cách li cơ học`, r`Cấu tạo cơ quan sinh sản không khớp nên không giao phối hoặc không thụ phấn được.`, r`Hoa của hai loài có ống tràng dài ngắn khác nhau, mỗi loài chỉ hợp với một loài côn trùng thụ phấn.`],
          [r`Sau hợp tử`, r`Con lai không sống được`, r`Hợp tử tạo ra nhưng chết sớm, hoặc con lai chết non.`, r`Phôi lai giữa cừu và dê thường chết trong giai đoạn đầu.`],
          [r`Sau hợp tử`, r`Con lai bất thụ`, r`Con lai sống và khoẻ nhưng không tạo được giao tử bình thường.`, r`Ngựa cái lai với lừa đực sinh ra con la, con la không sinh sản được.`],
        ],
      },
    },
    {
      type: "text",
      text: r`Một số tài liệu còn kể thêm cách li giao tử: giao phối hoặc thụ phấn có xảy ra nhưng tinh trùng không thụ tinh được cho trứng của loài kia. Vì chưa có hợp tử nên đây vẫn là cách li trước hợp tử.`,
    },
    {
      type: "key",
      title: "Mẹo xếp nhóm",
      text: r`Hỏi một câu: "Đã có hợp tử chưa?". Chưa có hợp tử (không gặp, không chọn nhau, lệch mùa, không khớp cơ quan sinh sản) là cách li trước hợp tử. Đã có hợp tử nhưng con lai chết hoặc bất thụ là cách li sau hợp tử.`,
    },
    {
      type: "example",
      q: r`Xếp mỗi tình huống sau vào đúng cơ chế cách li sinh sản. (1) Hai loài ếch sống cùng một đầm, con đực mỗi loài có tiếng kêu riêng và con cái chỉ tìm đến tiếng kêu của loài mình. (2) Hai loài cá cùng hồ, một loài đẻ trứng vào tháng 3, một loài đẻ trứng vào tháng 9. (3) Hạt phấn của loài cây này rơi lên nhuỵ của loài cây kia, hạt lai được tạo ra nhưng cây con mọc lên thì chết trước khi ra hoa. (4) Con lai giữa hai loài chim lớn lên khoẻ mạnh nhưng không sinh sản được.`,
      steps: [
        r`Với từng tình huống, hỏi: đã có hợp tử chưa?`,
        r`(1) Con cái không chọn con đực loài khác nên không có giao phối, chưa có hợp tử. Nguyên nhân là tiếng kêu gọi bạn tình: cách li tập tính (trước hợp tử).`,
        r`(2) Hai loài sinh sản lệch nhau nửa năm nên giao tử không gặp nhau: cách li thời gian (trước hợp tử).`,
        r`(3) Đã có hạt lai, tức là đã có hợp tử, nhưng cây lai chết sớm: con lai không sống được (sau hợp tử).`,
        r`(4) Con lai sống khoẻ nhưng không sinh sản: con lai bất thụ (sau hợp tử).`,
        r`Kết luận: (1) và (2) là cách li trước hợp tử; (3) và (4) là cách li sau hợp tử.`,
      ],
    },
    { type: "heading", text: "Hình thành loài khác khu vực địa lí" },
    {
      type: "text",
      text: r`Hình thành loài là quá trình từ một loài ban đầu tạo ra loài mới cách li sinh sản với loài gốc. Con đường phổ biến nhất, nhất là ở động vật có khả năng phát tán mạnh, bắt đầu bằng cách li địa lí: núi, sông, biển, sa mạc chia cắt một quần thể thành các quần thể nhỏ.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: chướng ngại địa lí chia cắt quần thể, hoặc một nhóm cá thể phát tán đến vùng mới (ví dụ một hòn đảo). Dòng gene giữa các quần thể bị hạn chế.`,
        r`Bước 2: ở mỗi nơi, đột biến, chọn lọc tự nhiên và phiêu bạt di truyền làm tần số allele thay đổi theo những hướng khác nhau. Vốn gene của các quần thể khác nhau dần.`,
        r`Bước 3: sự khác biệt tích luỹ đến mức xuất hiện cách li sinh sản. Lúc này dù có gặp lại nhau, chúng cũng không giao phối được hoặc không sinh con lai hữu thụ. Loài mới đã hình thành.`,
      ],
    },
    {
      type: "key",
      title: "Vai trò của cách li địa lí",
      text: r`Cách li địa lí không tạo ra allele mới và không trực tiếp làm biến đổi kiểu gene. Nó chỉ ngăn dòng gene, nhờ đó giữ lại sự khác biệt về vốn gene do các nhân tố tiến hoá tạo ra. Cách li địa lí cũng không phải là cách li sinh sản: hai quần thể ở hai đảo có thể vẫn cùng một loài.`,
    },
    {
      type: "text",
      text: r`Con đường này thường diễn ra chậm, qua nhiều dạng trung gian. Các quần đảo là nơi dễ thấy nhất: mỗi đảo có điều kiện sống riêng và cách li tương đối với đảo khác, nên từ một loài ban đầu có thể hình thành nhiều loài.`,
    },
    { type: "heading", text: "Hình thành loài cùng khu vực địa lí" },
    {
      type: "text",
      text: r`Loài mới cũng có thể hình thành ngay trong khu vực sống của loài gốc, không cần chướng ngại địa lí. Điểm chung của các con đường này là có một cơ chế làm các cá thể trong cùng khu vực không còn giao phối tự do với nhau.`,
    },
    {
      type: "list",
      items: [
        r`Cách li tập tính: đột biến làm một nhóm cá thể thay đổi tập tính giao phối (ví dụ thích bạn tình có màu khác). Các cá thể này chỉ giao phối với nhau, lâu dần thành quần thể cách li sinh sản với quần thể gốc.`,
        r`Cách li sinh thái: trong cùng khu vực, hai nhóm cá thể thích nghi với hai ổ sinh thái khác nhau (ví dụ côn trùng sống và giao phối trên hai loài cây chủ khác nhau). Chúng ít gặp nhau khi sinh sản nên vốn gene khác dần. Con đường này hay gặp ở thực vật và động vật ít di chuyển.`,
        r`Lai xa và đa bội hoá: con lai giữa hai loài được nhân đôi bộ nhiễm sắc thể, tạo ra loài mới chỉ sau vài thế hệ. Đây là con đường nhanh nhất, phổ biến ở thực vật có hoa và dương xỉ, hiếm gặp ở động vật.`,
      ],
    },
    {
      type: "text",
      text: r`Vì sao phải đa bội hoá? Con lai khác loài mang một bộ đơn bội của loài A và một bộ đơn bội của loài B. Các nhiễm sắc thể này không tương đồng nên không bắt cặp bình thường trong giảm phân, con lai bất thụ. Khi bộ nhiễm sắc thể được nhân đôi, mỗi nhiễm sắc thể có một chiếc tương đồng với nó, giảm phân diễn ra bình thường và cây hữu thụ. Thể này gọi là thể song nhị bội (dị đa bội), mang $2n_A + 2n_B$ nhiễm sắc thể.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.5"><rect x="15" y="10" width="140" height="40" rx="6"/><rect x="205" y="10" width="140" height="40" rx="6"/><rect x="80" y="82" width="200" height="40" rx="6"/><rect x="80" y="154" width="200" height="40" rx="6"/></g>
<g stroke="none" text-anchor="middle"><text x="85" y="27">Loài A</text><text x="85" y="43">2nA = 18</text><text x="275" y="27">Loài B</text><text x="275" y="43">2nB = 18</text><text x="180" y="99">Con lai: nA + nB = 18</text><text x="180" y="115">bất thụ</text><text x="180" y="171">Thể song nhị bội: 2nA + 2nB = 36</text><text x="180" y="187">hữu thụ, là loài mới</text><text x="180" y="35">lai xa</text><text x="232" y="142">đa bội hoá</text></g>
<g fill="none" stroke-width="1.5"><line x1="85" y1="50" x2="150" y2="78"/><line x1="275" y1="50" x2="210" y2="78"/><line x1="180" y1="122" x2="180" y2="148"/></g>
<g stroke="none"><polygon points="150,78 140,78 144,70"/><polygon points="210,78 220,78 216,70"/><polygon points="180,152 175,143 185,143"/></g>
</svg>`,
      caption: r`Sơ đồ thí nghiệm lai cải củ ($2n = 18$) với cải bắp ($2n = 18$): con lai có $18$ nhiễm sắc thể và bất thụ, sau khi đa bội hoá thành dạng $36$ nhiễm sắc thể hữu thụ.`,
    },
    {
      type: "key",
      title: "Vì sao thể song nhị bội là loài mới?",
      text: r`Thể song nhị bội sinh sản hữu tính bình thường với nhau, nhưng khi lai trở lại với loài bố hoặc loài mẹ thì con lai bất thụ. Như vậy nó đã cách li sinh sản với cả hai loài gốc, dù vẫn mọc ngay cạnh chúng.`,
    },
    {
      type: "example",
      q: r`Loài thực vật A có $2n = 24$, loài thực vật B có $2n = 16$. Lai hai loài này rồi đa bội hoá con lai $F_1$. Tính số nhiễm sắc thể trong tế bào sinh dưỡng của con lai $F_1$ và của thể song nhị bội. Vì sao cây lai giữa thể song nhị bội với loài A bất thụ?`,
      steps: [
        r`Giao tử của loài A có $n_A = 24 : 2 = 12$ nhiễm sắc thể. Giao tử của loài B có $n_B = 16 : 2 = 8$ nhiễm sắc thể.`,
        r`Con lai $F_1$ nhận một giao tử của mỗi loài: $12 + 8 = 20$ nhiễm sắc thể. Các nhiễm sắc thể này không có chiếc tương đồng nên $F_1$ bất thụ.`,
        r`Đa bội hoá làm số nhiễm sắc thể tăng gấp đôi: $20 \cdot 2 = 40$, tức là $2n_A + 2n_B = 24 + 16 = 40$.`,
        r`Giao tử của thể song nhị bội có $n_A + n_B = 20$ nhiễm sắc thể. Gặp giao tử của loài A ($12$ nhiễm sắc thể), cây lai có $32$ nhiễm sắc thể: $24$ chiếc của A bắt cặp được, còn $8$ chiếc của B không có chiếc tương đồng.`,
        r`Vậy $F_1$ có $20$ nhiễm sắc thể, thể song nhị bội có $40$ nhiễm sắc thể. Cây lai trở lại với loài A bất thụ vì giảm phân bị rối loạn, chứng tỏ thể song nhị bội đã cách li sinh sản với loài gốc.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Cách li địa lí khác cách li sinh sản. Cách li địa lí chỉ là chướng ngại bên ngoài; cách li sinh sản là trở ngại sinh học bên trong cơ thể sinh vật.`,
        r`Có cách li địa lí chưa chắc có loài mới. Nếu vốn gene chưa khác đến mức cách li sinh sản thì hai quần thể vẫn là một loài.`,
        r`Con la sống khoẻ nhưng bất thụ. Đó là cách li sau hợp tử, không phải trước hợp tử, và ngựa với lừa vẫn là hai loài.`,
        r`Thể song nhị bội có $2n_A + 2n_B$ nhiễm sắc thể, không phải $n_A + n_B$ (đó là con lai chưa đa bội hoá).`,
        r`Trong đề thi tốt nghiệp, phần này thường hỏi: nhận ra dạng cách li từ một tình huống, vai trò của cách li địa lí, và tính số nhiễm sắc thể của thể song nhị bội.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Với các loài sinh sản hữu tính, tiêu chuẩn quan trọng nhất để kết luận hai quần thể thuộc hai loài khác nhau là`,
      options: [r`chúng có hình dạng bên ngoài khác nhau.`, r`chúng sống ở hai khu vực địa lí khác nhau.`, r`chúng cách li sinh sản với nhau.`, r`chúng ăn các loại thức ăn khác nhau.`],
      answer: 2,
      explain: r`Theo khái niệm loài sinh học, hai loài khác nhau thì không giao phối với nhau trong tự nhiên, hoặc có giao phối nhưng không sinh ra con lai hữu thụ. Hình dạng, nơi sống, thức ăn có thể khác nhau ngay giữa các quần thể của cùng một loài.`,
    },
    {
      kind: "choice",
      q: r`Hai loài cây cùng chi mọc xen nhau trên một sườn đồi. Loài thứ nhất nở hoa vào tháng 2, loài thứ hai nở hoa vào tháng 8, nên hạt phấn của loài này không thụ phấn cho loài kia. Đây là ví dụ về`,
      options: [r`cách li thời gian (mùa vụ).`, r`cách li nơi ở.`, r`cách li cơ học.`, r`cách li sau hợp tử.`],
      answer: 0,
      explain: r`Hai loài mọc cùng chỗ nên không phải cách li nơi ở. Chúng không thụ phấn cho nhau vì ra hoa lệch mùa, chưa có hợp tử nào được tạo ra: đây là cách li thời gian, thuộc nhóm trước hợp tử.`,
    },
    {
      kind: "choice",
      q: r`Trong phòng thí nghiệm, người ta cho tinh trùng của một loài cóc thụ tinh với trứng của một loài nhái. Hợp tử được tạo thành nhưng không phát triển thành nòng nọc. Hiện tượng này thuộc dạng`,
      options: [r`cách li tập tính.`, r`cách li cơ học.`, r`cách li nơi ở.`, r`cách li sau hợp tử.`],
      answer: 3,
      explain: r`Hợp tử đã hình thành rồi mới chết, nên trở ngại xảy ra sau thụ tinh: cách li sau hợp tử (con lai không sống được). Ba phương án còn lại đều là cách li trước hợp tử.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm chim từ đất liền bay ra một hòn đảo xa và lập thành quần thể mới. Sau rất nhiều thế hệ, chim trên đảo có mỏ to và dày hơn chim đất liền. Khi đem chim của hai nơi về nuôi chung, chúng không giao phối với nhau.`,
      statements: [
        { text: r`Khoảng cách biển là cách li địa lí, làm hạn chế dòng gene giữa quần thể trên đảo và quần thể đất liền.`, answer: true, explain: r`Chướng ngại địa lí làm các cá thể của hai quần thể hiếm khi gặp nhau, nên allele ít được trao đổi qua lại.` },
        { text: r`Việc chim hai nơi không giao phối với nhau dù được nuôi chung cho thấy giữa chúng đã có cách li sinh sản.`, answer: true, explain: r`Khi chướng ngại địa lí đã bị bỏ đi mà chúng vẫn không giao phối, trở ngại nằm ở chính sinh vật. Đó là cách li sinh sản, dấu hiệu của loài mới.` },
        { text: r`Điều kiện sống trên đảo đã trực tiếp tạo ra các allele quy định mỏ to để chim thích nghi.`, answer: false, explain: r`Allele mới do đột biến tạo ra một cách ngẫu nhiên. Môi trường trên đảo chỉ đóng vai trò chọn lọc: cá thể có mỏ phù hợp sống sót và sinh sản nhiều hơn.` },
        { text: r`Đây là ví dụ về hình thành loài cùng khu vực địa lí.`, answer: false, explain: r`Hai quần thể bị biển chia cắt trong suốt quá trình phân hoá, nên đây là hình thành loài khác khu vực địa lí.` },
      ],
    },
    {
      kind: "tf",
      q: r`Loài thực vật P có $2n = 20$, loài thực vật Q có $2n = 26$. Trong tự nhiên, hạt phấn của P thụ phấn cho Q tạo ra cây lai $F_1$. Một số cây $F_1$ được đa bội hoá thành thể song nhị bội.`,
      statements: [
        { text: r`Tế bào sinh dưỡng của cây lai $F_1$ (chưa đa bội hoá) có $23$ nhiễm sắc thể.`, answer: true, explain: r`$F_1$ nhận $n_P = 10$ và $n_Q = 13$ nhiễm sắc thể, tổng là $10 + 13 = 23$.` },
        { text: r`Cây lai $F_1$ sinh sản hữu tính bình thường vì mỗi nhiễm sắc thể của nó đều có một chiếc tương đồng.`, answer: false, explain: r`$F_1$ chỉ mang một bộ đơn bội của mỗi loài. Nhiễm sắc thể của P và của Q không tương đồng nên không bắt cặp bình thường trong giảm phân, $F_1$ bất thụ.` },
        { text: r`Thể song nhị bội có $46$ nhiễm sắc thể, gồm bộ lưỡng bội của P và bộ lưỡng bội của Q.`, answer: true, explain: r`Đa bội hoá nhân đôi $23$ nhiễm sắc thể thành $46 = 20 + 26 = 2n_P + 2n_Q$.` },
        { text: r`Thể song nhị bội hữu thụ và cách li sinh sản với cả P và Q nên được coi là loài mới.`, answer: true, explain: r`Mỗi nhiễm sắc thể của thể song nhị bội đều có chiếc tương đồng nên nó hữu thụ. Con lai giữa nó với P hoặc Q có các nhiễm sắc thể lẻ không bắt cặp được nên bất thụ. Như vậy nó đã cách li sinh sản với hai loài gốc.` },
      ],
    },
    {
      kind: "short",
      q: r`Loài cỏ M có $2n = 14$, loài cỏ N có $2n = 22$. Loài cỏ K được hình thành từ M và N bằng con đường lai xa và đa bội hoá (K là thể song nhị bội). Tế bào sinh dưỡng của loài K có bao nhiêu nhiễm sắc thể?`,
      answer: "36",
      steps: [
        r`Giao tử của M có $n_M = 7$, giao tử của N có $n_N = 11$ nhiễm sắc thể.`,
        r`Con lai giữa M và N có $7 + 11 = 18$ nhiễm sắc thể.`,
        r`Đa bội hoá nhân đôi số nhiễm sắc thể: $18 \cdot 2 = 36$.`,
        r`Vậy tế bào sinh dưỡng của loài K có $36$ nhiễm sắc thể ($2n_M + 2n_N = 14 + 22$).`,
      ],
    },
  ],
};
