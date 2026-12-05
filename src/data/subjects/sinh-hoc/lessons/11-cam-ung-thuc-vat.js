// Sinh học 11, chương 3 (Cảm ứng ở sinh vật): Khái quát về cảm ứng và cảm ứng ở thực vật.
const r = String.raw;

const phototropism = `<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="cu" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<line x1="10" y1="170" x2="370" y2="170" stroke-width="1.5"/>
<g fill="none" stroke-width="1.4">
<path d="M80 170 V70"/><path d="M92 170 V70"/><path d="M80 70 Q86 58 92 70"/>
<path d="M250 170 Q248 110 280 76"/><path d="M262 170 Q262 116 290 84"/><path d="M280 76 Q292 70 290 84"/>
</g>
<g stroke-width="1.3" marker-end="url(#cu)">
<line x1="370" y1="60" x2="315" y2="75"/><line x1="370" y1="90" x2="315" y2="95"/>
</g>
<g stroke="none" font-size="11"><text x="330" y="50">ánh sáng</text></g>
<g stroke="none" font-size="11" text-anchor="middle">
<text x="86" y="190">Chiếu sáng đều:</text><text x="86" y="204">thân mọc thẳng</text>
<text x="256" y="190">Chiếu sáng một phía:</text><text x="256" y="204">thân uốn về phía sáng</text>
</g>
<g stroke="none" font-size="11">
<text x="196" y="120" text-anchor="end">phía tối:</text><text x="196" y="134" text-anchor="end">nhiều auxin,</text><text x="196" y="148" text-anchor="end">tế bào dài nhanh</text>
</g>
<path d="M200 130 L246 130" stroke-width="1" stroke-dasharray="3 3"/>
</svg>`;

export default {
  title: "Khái quát về cảm ứng và cảm ứng ở thực vật",
  goals: [
    r`Nêu được khái niệm cảm ứng và các giai đoạn của một phản ứng cảm ứng.`,
    r`Phân biệt được hướng động (dương, âm) và ứng động (sinh trưởng, không sinh trưởng), kèm ví dụ.`,
    r`Giải thích được cơ chế hướng sáng bằng sự phân bố không đều của auxin, và đọc được kết quả thí nghiệm về hướng động.`,
  ],
  blocks: [
    { type: "heading", text: "Cảm ứng là gì" },
    {
      type: "key",
      title: "Cảm ứng",
      text: r`Cảm ứng là khả năng của sinh vật tiếp nhận kích thích từ môi trường (trong hoặc ngoài cơ thể) và trả lời kích thích đó, giúp sinh vật tồn tại và phát triển. Một phản ứng cảm ứng gồm các giai đoạn: tiếp nhận kích thích → dẫn truyền → xử lí thông tin → trả lời kích thích.`,
    },
    {
      type: "text",
      text: r`Ở thực vật không có hệ thần kinh. Kích thích được tiếp nhận bởi các thụ thể trong tế bào (ví dụ sắc tố nhận ánh sáng), thông tin được truyền bằng hormone và tín hiệu điện, và cây trả lời chủ yếu bằng sinh trưởng không đều hoặc thay đổi sức trương nước của tế bào. Vì vậy phản ứng của thực vật thường chậm và khó thấy hơn động vật.`,
    },
    { type: "heading", text: "Hướng động" },
    {
      type: "text",
      text: r`Hướng động là hình thức cảm ứng của cơ quan thực vật trước tác nhân kích thích đến từ một hướng xác định. Cơ quan mọc về phía kích thích là hướng động dương, mọc tránh xa là hướng động âm.`,
    },
    {
      type: "table",
      table: {
        head: ["Kiểu hướng động", "Tác nhân", "Ví dụ"],
        rows: [
          ["Hướng sáng", "Ánh sáng", "Ngọn cây mọc về phía sáng (dương); rễ mọc tránh ánh sáng (âm)"],
          ["Hướng trọng lực", "Trọng lực", "Rễ mọc xuống đất (dương); thân mọc lên (âm)"],
          ["Hướng nước", "Nguồn nước", "Rễ mọc về phía có nước"],
          ["Hướng hoá", "Hoá chất", "Rễ mọc về phía có phân bón, tránh nơi có chất độc; ống phấn mọc về phía noãn"],
          ["Hướng tiếp xúc", "Vật tiếp xúc", "Tua cuốn của mướp, bầu quấn quanh cọc"],
        ],
      },
    },
    {
      type: "figure",
      svg: phototropism,
      caption: r`Khi được chiếu sáng một phía, auxin dồn về phía tối của ngọn. Tế bào phía tối dãn dài nhanh hơn nên thân uốn cong về phía có ánh sáng.`,
    },
    {
      type: "key",
      title: "Cơ chế hướng động",
      text: r`Hướng động xảy ra do tốc độ sinh trưởng không đều ở hai phía của cơ quan. Ở thân, phía tối có nhiều auxin hơn nên tế bào dài nhanh hơn, thân uốn về phía sáng. Rễ nhạy cảm với auxin hơn thân: nồng độ auxin hơi cao đã ức chế sinh trưởng của rễ, nên rễ phản ứng ngược với thân.`,
    },
    { type: "heading", text: "Ứng động" },
    {
      type: "text",
      text: r`Ứng động là phản ứng của cây trước kích thích không định hướng (thay đổi ánh sáng ngày đêm, nhiệt độ, va chạm).`,
    },
    {
      type: "list",
      items: [
        r`Ứng động sinh trưởng: do tốc độ sinh trưởng không đều ở hai mặt của cơ quan, ví dụ hoa nở vào buổi sáng, khép lại buổi tối (hoa mười giờ, hoa tulip nở khi trời ấm).`,
        r`Ứng động không sinh trưởng: do thay đổi sức trương nước của tế bào chuyên hoá, phản ứng nhanh. Ví dụ lá cây trinh nữ cụp lại khi bị chạm; khí khổng đóng mở; lá cây bắt mồi khép lại.`,
      ],
    },
    {
      type: "example",
      q: r`Gieo hạt đậu vào một chậu đặt nằm ngang, trong buồng tối hoàn toàn. Vài ngày sau, rễ cây mọc cong xuống, thân mọc cong lên. Hãy giải thích. Nếu đặt chậu trên một bàn xoay quay chậm, đều quanh trục nằm ngang thì rễ và thân sẽ mọc thế nào?`,
      steps: [
        r`Trong tối nên không có hướng sáng; tác nhân ở đây là trọng lực.`,
        r`Auxin dồn về mặt dưới của rễ và thân đặt nằm ngang.`,
        r`Ở thân, mặt dưới nhiều auxin thì dài nhanh hơn, thân cong lên (hướng trọng lực âm). Ở rễ, mặt dưới nhiều auxin bị ức chế, mặt trên dài nhanh hơn, rễ cong xuống (hướng trọng lực dương).`,
        r`Trên bàn xoay quanh trục nằm ngang, mọi phía của cây lần lượt quay xuống dưới như nhau, auxin không dồn về một phía cố định.`,
        r`Vì vậy rễ và thân mọc thẳng theo hướng ban đầu (nằm ngang), không cong.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Hướng động có hướng xác định của kích thích; ứng động thì kích thích không định hướng. Cây trinh nữ cụp lá khi chạm là ứng động, không phải hướng tiếp xúc.`,
        r`Cùng một nồng độ auxin có thể kích thích thân nhưng ức chế rễ.`,
        r`Ứng động sinh trưởng liên quan đến sinh trưởng (không thuận nghịch nhanh); ứng động không sinh trưởng xảy ra nhanh và lặp lại được, do sức trương nước.`,
        r`Ứng dụng: trồng cây đủ ánh sáng, xới đất và bón phân đúng chỗ để rễ phát triển (hướng nước, hướng hoá), làm giàn cho cây leo.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hiện tượng nào sau đây là ứng động không sinh trưởng?`,
      options: [
        r`Ngọn cây trồng trong nhà mọc cong về phía cửa sổ.`,
        r`Rễ cây mọc sâu xuống đất.`,
        r`Lá cây trinh nữ cụp lại khi bị chạm vào.`,
        r`Hoa mười giờ nở vào buổi sáng.`,
      ],
      answer: 2,
      explain: r`Lá trinh nữ cụp lại nhanh do tế bào ở gốc lá thay đổi sức trương nước, không liên quan đến sinh trưởng. Hoa mười giờ nở là ứng động sinh trưởng; hai hiện tượng đầu là hướng động.`,
    },
    {
      kind: "choice",
      q: r`Ngọn cây mọc cong về phía ánh sáng là do`,
      options: [
        r`auxin tập trung ở phía được chiếu sáng, làm tế bào phía đó dài nhanh hơn.`,
        r`tế bào phía được chiếu sáng quang hợp mạnh hơn nên lớn nhanh hơn.`,
        r`ánh sáng phá huỷ hoàn toàn auxin ở phía tối.`,
        r`auxin tập trung ở phía tối, làm tế bào phía tối dài nhanh hơn.`,
      ],
      answer: 3,
      explain: r`Ánh sáng một phía làm auxin di chuyển về phía tối. Tế bào phía tối dãn dài nhanh hơn phía sáng, nên ngọn cong về phía có ánh sáng.`,
    },
    {
      kind: "tf",
      q: r`Một học sinh làm thí nghiệm với các cây mầm ngô cùng tuổi, trồng trong hộp chỉ có một khe sáng ở bên phải. Cây 1: để nguyên. Cây 2: cắt bỏ đỉnh ngọn. Cây 3: chụp một mũ không cho ánh sáng đi qua lên đỉnh ngọn. Cây 4: chụp một mũ trong suốt lên đỉnh ngọn. Sau 2 ngày, cây 1 và cây 4 cong sang phải; cây 2 và cây 3 mọc thẳng.`,
      statements: [
        {
          text: r`Đỉnh ngọn là nơi tiếp nhận kích thích ánh sáng.`,
          answer: true,
          explain: r`Cây bị cắt đỉnh (2) hoặc đỉnh bị che sáng (3) không cong; cây có đỉnh nhận được sáng (1, 4) thì cong. Vậy đỉnh ngọn tiếp nhận ánh sáng.`,
        },
        {
          text: r`Kết quả của cây 4 cho thấy việc chụp mũ làm cây mất khả năng hướng sáng.`,
          answer: false,
          explain: r`Cây 4 vẫn cong về phía sáng. Mũ trong suốt cho ánh sáng đi qua, nên không làm mất hướng sáng; cây 4 là đối chứng cho cây 3.`,
        },
        {
          text: r`Cây 1 cong sang phải là hướng sáng dương.`,
          answer: true,
          explain: r`Ngọn cây mọc về phía nguồn sáng (bên phải) là hướng sáng dương.`,
        },
        {
          text: r`Nếu đặt hộp trồng cây 1 lên một bàn xoay quay chậm, đều quanh trục thẳng đứng thì cây 1 vẫn cong sang phải.`,
          answer: false,
          explain: r`Khi hộp quay đều, khe sáng lần lượt chiếu vào mọi phía của ngọn như nhau, auxin không dồn mãi về một phía, nên cây mọc thẳng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Đo chiều dài tế bào ở hai phía của đoạn ngọn một cây mầm được chiếu sáng từ một phía: tế bào phía tối dài trung bình $84\ \mu m$, tế bào phía sáng dài trung bình $60\ \mu m$. Tế bào phía tối dài hơn phía sáng bao nhiêu phần trăm?`,
      answer: "40",
      steps: [
        r`Chênh lệch: $84 - 60 = 24\ \mu m$.`,
        r`So với phía sáng: $\dfrac{24}{60} = 0{,}4 = 40\%$.`,
        r`Đáp số: $40$.`,
      ],
    },
  ],
};
