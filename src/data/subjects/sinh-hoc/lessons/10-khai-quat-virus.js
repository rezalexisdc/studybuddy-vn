// Sinh học 10, chương 7 (Virus và ứng dụng): Khái quát về virus.
const r = String.raw;

const kvStructure = `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<circle cx="110" cy="105" r="58" fill="none" stroke-width="3"/>
<g stroke-width="1.6"><line x1="110" y1="47" x2="110" y2="38"/><line x1="139" y1="54.8" x2="143.5" y2="47"/><line x1="160.2" y1="76" x2="168" y2="71.5"/><line x1="168" y1="105" x2="177" y2="105"/>
<line x1="160.2" y1="134" x2="168" y2="138.5"/><line x1="139" y1="155.2" x2="143.5" y2="163"/><line x1="110" y1="163" x2="110" y2="172"/><line x1="81" y1="155.2" x2="76.5" y2="163"/>
<line x1="59.8" y1="134" x2="52" y2="138.5"/><line x1="52" y1="105" x2="43" y2="105"/><line x1="59.8" y1="76" x2="52" y2="71.5"/><line x1="81" y1="54.8" x2="76.5" y2="47"/></g>
<g stroke="none"><circle cx="110" cy="38" r="3"/><circle cx="143.5" cy="47" r="3"/><circle cx="168" cy="71.5" r="3"/><circle cx="177" cy="105" r="3"/><circle cx="168" cy="138.5" r="3"/><circle cx="143.5" cy="163" r="3"/>
<circle cx="110" cy="172" r="3"/><circle cx="76.5" cy="163" r="3"/><circle cx="52" cy="138.5" r="3"/><circle cx="43" cy="105" r="3"/><circle cx="52" cy="71.5" r="3"/><circle cx="76.5" cy="47" r="3"/></g>
<g fill="none" stroke-width="1.5"><polygon points="110,71 139.4,88 139.4,122 110,139 80.6,122 80.6,88"/><path d="M90 105 q5 -10 10 0 t10 0 t10 0 t10 0" stroke-width="2"/>
<polygon points="345,29 367.5,42 367.5,68 345,81 322.5,68 322.5,42"/><path d="M332 55 q4 -8 8 0 t8 0 t8 0" stroke-width="2"/>
<polygon points="345,120 362.3,130 362.3,150 345,160 327.7,150 327.7,130"/><path d="M336 140 q3 -6 6 0 t6 0 t6 0"/></g>
<rect x="341" y="160" width="8" height="32" fill="none" stroke-width="1.5"/>
<g stroke-width="1.5"><line x1="331" y1="192" x2="359" y2="192"/><line x1="334" y1="192" x2="320" y2="212"/><line x1="340" y1="192" x2="331" y2="214"/><line x1="350" y1="192" x2="359" y2="214"/><line x1="356" y1="192" x2="370" y2="212"/></g>
<g stroke-width="0.8"><line x1="186" y1="34" x2="146" y2="46"/><line x1="186" y1="74" x2="167" y2="89"/><line x1="186" y1="130" x2="140" y2="115"/><line x1="186" y1="166" x2="124" y2="108"/></g>
<g stroke="none" font-size="11.5"><text x="190" y="38">Gai glycoprotein</text><text x="190" y="78">Vỏ ngoài (lipid kép)</text><text x="190" y="134">Vỏ capsid (protein)</text><text x="190" y="170">Lõi nucleic acid</text></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="110" y="200">Virus có vỏ ngoài</text><text x="345" y="100">Virus trần</text><text x="345" y="232">Phage T4</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="110" y="215">(capsid dạng khối)</text></g>
</svg>`;

export default {
  title: "Khái quát về virus",
  goals: [
    r`Nêu được khái niệm và các đặc điểm của virus; giải thích được vì sao virus là kí sinh nội bào bắt buộc.`,
    r`Trình bày được cấu tạo của virus (lõi nucleic acid, vỏ capsid, vỏ ngoài) và các dạng cấu trúc: xoắn, khối, hỗn hợp.`,
    r`Phân loại được virus theo vật chất di truyền, tế bào chủ, vỏ ngoài; phân tích được thí nghiệm về vật chất di truyền của virus.`,
  ],
  blocks: [
    { type: "heading", text: "Virus được phát hiện như thế nào?" },
    {
      type: "text",
      text: r`Cuối thế kỉ XIX, cây thuốc lá ở nhiều vùng bị bệnh khảm: lá có các đốm vàng xanh loang lổ. Năm 1892, Ivanovsky lọc dịch ép lá bệnh qua màng lọc giữ được vi khuẩn, nhưng dịch lọc vẫn gây bệnh cho cây lành. Năm 1898, Beijerinck chứng minh tác nhân này chỉ nhân lên được trong tế bào sống và gọi nó là virus.`,
    },
    {
      type: "example",
      q: r`Từ thí nghiệm trên, các nhà khoa học rút ra được điều gì về tác nhân gây bệnh khảm thuốc lá? Biết rằng tác nhân này không mọc được trên mọi môi trường nuôi cấy vi khuẩn.`,
      steps: [
        r`Dịch lọc qua màng lọc vi khuẩn vẫn gây bệnh: tác nhân nhỏ hơn vi khuẩn, không thấy được dưới kính hiển vi quang học.`,
        r`Không mọc trên môi trường nuôi cấy nhân tạo: tác nhân không tự sống, không tự nhân lên ngoài tế bào.`,
        r`Nhân lên được trong tế bào lá sống: tác nhân kí sinh bắt buộc trong tế bào.`,
        r`Kết luận: đó là một dạng sống rất nhỏ, kí sinh nội bào bắt buộc, sau này được gọi là virus khảm thuốc lá (TMV).`,
      ],
    },
    { type: "heading", text: "Khái niệm và đặc điểm của virus" },
    {
      type: "key",
      title: "Virus",
      text: r`Virus là dạng sống chưa có cấu tạo tế bào, kích thước siêu nhỏ (phần lớn khoảng $20 - 300$ nm, chỉ thấy dưới kính hiển vi điện tử), cấu tạo gồm vỏ protein và lõi nucleic acid. Virus chỉ nhân lên được trong tế bào sống của sinh vật khác (kí sinh nội bào bắt buộc).`,
    },
    {
      type: "list",
      items: [
        r`Chỉ chứa một loại nucleic acid: DNA hoặc RNA (không bao giờ cả hai).`,
        r`Không có ribosome, không có hệ enzyme chuyển hoá và tạo năng lượng riêng, nên phải dùng nguyên liệu, enzyme, ribosome và ATP của tế bào chủ.`,
        r`Ngoài tế bào, virus chỉ là một hạt (virion) không trao đổi chất, không sinh trưởng; vào tế bào chủ, nó điều khiển tế bào tạo ra virus mới.`,
        r`Không bị kháng sinh tiêu diệt, vì kháng sinh tác động vào các cấu trúc và quá trình chuyển hoá mà virus không có.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Vi khuẩn", "Virus"],
        rows: [
          ["Cấu tạo tế bào", "Có (tế bào nhân sơ)", "Không"],
          ["Nucleic acid", "Cả DNA và RNA", "Chỉ DNA hoặc chỉ RNA"],
          ["Ribosome", "Có", "Không"],
          ["Sinh sản", "Phân đôi, tự sống được trên môi trường nhân tạo", "Chỉ nhân lên trong tế bào chủ sống"],
          ["Bị kháng sinh tiêu diệt", "Có (nhiều loại)", "Không"],
        ],
      },
    },
    { type: "heading", text: "Cấu tạo của virus" },
    {
      type: "figure",
      svg: kvStructure,
      caption: r`Cấu tạo virus. Mọi virus đều có lõi nucleic acid và vỏ capsid (hợp thành nucleocapsid); một số virus có thêm vỏ ngoài với các gai glycoprotein.`,
    },
    {
      type: "list",
      items: [
        r`Lõi nucleic acid (hệ gene): DNA hoặc RNA, mạch đơn hoặc mạch kép, mang thông tin di truyền của virus.`,
        r`Vỏ capsid: gồm nhiều đơn vị protein (capsomere) xếp theo một trật tự nhất định, bao bọc và bảo vệ lõi.`,
        r`Vỏ ngoài (chỉ có ở một số virus như virus cúm, HIV, SARS-CoV-2): lớp lipid kép lấy từ màng tế bào chủ, trên đó có gai glycoprotein giúp virus nhận biết và bám vào tế bào chủ. Virus không có vỏ ngoài gọi là virus trần.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Dạng cấu trúc", "Cách sắp xếp capsomere", "Ví dụ"],
        rows: [
          ["Xoắn", "Xếp theo chiều xoắn của nucleic acid, virus có hình que hoặc sợi", "Virus khảm thuốc lá (TMV)"],
          ["Khối", "Xếp thành khối đa diện (thường 20 mặt tam giác đều)", "Adenovirus, virus bại liệt"],
          ["Hỗn hợp", "Đầu dạng khối, đuôi dạng xoắn", "Phage T4 (virus kí sinh vi khuẩn)"],
        ],
      },
    },
    { type: "heading", text: "Phân loại virus" },
    {
      type: "list",
      items: [
        r`Theo vật chất di truyền: virus DNA (adenovirus, virus viêm gan B, phage T4) và virus RNA (HIV, virus cúm, SARS-CoV-2, TMV).`,
        r`Theo tế bào chủ: virus kí sinh ở vi khuẩn (phage), ở nấm, ở thực vật, ở động vật và người.`,
        r`Theo vỏ ngoài: virus có vỏ ngoài và virus trần. Virus có vỏ ngoài dễ bị bất hoạt bởi xà phòng, cồn vì các chất này phá lớp lipid; vì thế rửa tay bằng xà phòng phòng được cúm, COVID-19.`,
      ],
    },
    {
      type: "example",
      q: r`Dưới kính hiển vi điện tử, ảnh của một hạt virus cúm đường kính $100$ nm có đường kính $5$ mm. Kính đã phóng đại bao nhiêu lần?`,
      steps: [
        r`Đổi cùng đơn vị: $5$ mm $= 5 \cdot 10^6$ nm.`,
        r`Độ phóng đại bằng kích thước ảnh chia kích thước thật: $\dfrac{5 \cdot 10^6}{100} = 5 \cdot 10^4$.`,
        r`Vậy kính phóng đại $50\,000$ lần, vượt xa giới hạn khoảng $1000 - 2000$ lần của kính hiển vi quang học.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Virus không phải vi khuẩn: không có cấu tạo tế bào, không có ribosome, không bị kháng sinh tiêu diệt.`,
        r`Vỏ ngoài của virus không do virus tự tổng hợp hoàn toàn: lớp lipid lấy từ màng tế bào chủ, chỉ các gai glycoprotein do gene virus quy định.`,
        r`Capsid có ở mọi virus; vỏ ngoài chỉ có ở một số virus.`,
        r`"Phage" là virus kí sinh vi khuẩn, không phải tế bào thực bào của người.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Virus là sinh vật kí sinh nội bào bắt buộc vì`,
      options: [
        r`virus có kích thước lớn hơn vi khuẩn.`,
        r`virus có cả DNA và RNA.`,
        r`virus không có ribosome và hệ enzyme chuyển hoá riêng.`,
        r`virus có thành tế bào bằng peptidoglycan.`,
      ],
      answer: 2,
      explain: r`Không có ribosome, không có enzyme chuyển hoá và tạo ATP, virus phải dùng bộ máy của tế bào chủ để tổng hợp các thành phần của mình. Virus nhỏ hơn vi khuẩn, chỉ có một loại nucleic acid và không có thành tế bào.`,
    },
    {
      kind: "choice",
      q: r`Phage T4 có đầu dạng khối đa diện và đuôi dạng xoắn. Phage T4 thuộc dạng cấu trúc`,
      options: [r`xoắn.`, r`hỗn hợp.`, r`khối.`, r`có vỏ ngoài.`],
      answer: 1,
      explain: r`Kết hợp hai kiểu sắp xếp capsomere (khối ở đầu, xoắn ở đuôi) là cấu trúc hỗn hợp. Phage T4 không có vỏ ngoài.`,
    },
    {
      kind: "choice",
      q: r`Lớp lipid kép trong vỏ ngoài của virus cúm có nguồn gốc từ`,
      options: [
        r`màng tế bào chủ mà virus đã nhiễm.`,
        r`thành tế bào của vi khuẩn.`,
        r`gene của virus mã hoá trực tiếp lipid.`,
        r`lõi nucleic acid của virus.`,
      ],
      answer: 0,
      explain: r`Khi virus cúm rời tế bào chủ bằng cách nảy chồi, nó mang theo một phần màng tế bào chủ làm vỏ ngoài; gene virus chỉ quy định các protein gai gắn trên đó.`,
    },
    {
      kind: "tf",
      q: r`Virus khảm thuốc lá (TMV) gồm lõi RNA và vỏ protein. Hai chủng A và B gây vết bệnh khác nhau trên lá. Người ta tách RNA của chủng A, trộn với vỏ protein của chủng B để tạo virus "lai", rồi nhiễm vào cây thuốc lá lành. Cây bị bệnh, và virus tách ra từ lá bệnh được phân tích.`,
      statements: [
        {
          text: r`Virus con thu được có RNA của chủng A.`,
          answer: true,
          explain: r`RNA chủng A được tế bào lá sao chép để tạo hệ gene cho các virus con.`,
        },
        {
          text: r`Virus con thu được có vỏ protein của chủng B.`,
          answer: false,
          explain: r`Vỏ protein của virus con được tổng hợp theo thông tin trên RNA chủng A, nên là vỏ protein của chủng A. Vỏ chủng B ban đầu không được nhân lên.`,
        },
        {
          text: r`Lá bệnh có vết bệnh đặc trưng của chủng B.`,
          answer: false,
          explain: r`Đặc điểm gây bệnh do hệ gene quyết định. Hệ gene là RNA chủng A nên vết bệnh giống chủng A.`,
        },
        {
          text: r`Thí nghiệm chứng tỏ vật chất di truyền của TMV là RNA chứ không phải protein.`,
          answer: true,
          explain: r`Các đặc điểm của virus con (cả RNA lẫn vỏ, triệu chứng bệnh) đều theo nguồn cung cấp RNA, nên RNA là vật chất mang thông tin di truyền.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một virus có đường kính $120$ nm được chụp dưới kính hiển vi điện tử với độ phóng đại $50\,000$ lần. Đường kính của virus trên ảnh là bao nhiêu milimét?`,
      answer: "6",
      steps: [
        r`Kích thước ảnh $= 120 \cdot 50\,000 = 6\,000\,000$ nm.`,
        r`$1$ mm $= 10^6$ nm, nên $6\,000\,000$ nm $= 6$ mm.`,
      ],
    },
    {
      kind: "short",
      q: r`Một tế bào vi khuẩn dài $2$ µm. Nếu xếp các hạt virus có đường kính $80$ nm sát nhau thành một hàng dọc theo chiều dài tế bào thì được bao nhiêu hạt?`,
      answer: "25",
      steps: [
        r`Đổi: $2$ µm $= 2000$ nm.`,
        r`Số hạt $= 2000 : 80 = 25$.`,
      ],
    },
  ],
};
