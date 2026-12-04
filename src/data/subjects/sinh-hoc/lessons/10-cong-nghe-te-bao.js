// Sinh học 10, chương 5 (Chu kì tế bào và phân bào): Công nghệ tế bào.
const r = String.raw;

const cnFlow = `<svg viewBox="0 0 400 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="cn-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="10" y="20" width="110" height="42" rx="6"/><rect x="145" y="20" width="110" height="42" rx="6"/><rect x="280" y="20" width="110" height="42" rx="6"/>
<rect x="280" y="118" width="110" height="42" rx="6"/><rect x="145" y="118" width="110" height="42" rx="6"/><rect x="10" y="118" width="110" height="42" rx="6"/></g>
<g stroke-width="1.4" fill="none" marker-end="url(#cn-arrow)"><line x1="121" y1="41" x2="142" y2="41"/><line x1="256" y1="41" x2="277" y2="41"/><line x1="335" y1="63" x2="335" y2="115"/>
<line x1="279" y1="139" x2="258" y2="139"/><line x1="144" y1="139" x2="123" y2="139"/><path d="M372 161 C392 200 318 200 330 164"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="65" y="38">Mẫu mô</text><text x="200" y="38">Khử trùng</text><text x="335" y="38">Mô sẹo</text>
<text x="335" y="136">Tạo nhiều chồi</text><text x="200" y="136">Tạo rễ</text><text x="65" y="136">Cây con</text></g>
<g stroke="none" text-anchor="middle" font-size="10.5"><text x="65" y="54">đỉnh sinh trưởng</text><text x="200" y="54">cấy lên thạch</text><text x="335" y="54">auxin ≈ cytokinin</text>
<text x="335" y="152">cytokinin cao</text><text x="200" y="152">auxin cao</text><text x="65" y="152">ra vườn ươm</text>
<text x="250" y="200">cấy chuyển nhiều lần</text></g>
</svg>`;

export default {
  title: "Công nghệ tế bào",
  goals: [
    r`Nêu được khái niệm công nghệ tế bào và giải thích được nguyên lí dựa trên tính toàn năng, sự biệt hoá và phản biệt hoá của tế bào.`,
    r`Trình bày được quy trình và thành tựu của công nghệ tế bào thực vật (nuôi cấy mô, nuôi cấy hạt phấn, dung hợp tế bào trần) và động vật (nhân bản vô tính, cấy truyền phôi, tế bào gốc).`,
    r`Đọc được kết quả thí nghiệm về tỉ lệ hormone trong nuôi cấy mô và tính được số cây tạo ra khi nhân nhanh.`,
  ],
  blocks: [
    { type: "heading", text: "Công nghệ tế bào là gì?" },
    {
      type: "text",
      text: r`Từ một mẩu lá hay đỉnh chồi nhỏ bằng hạt gạo, phòng thí nghiệm có thể tạo ra hàng nghìn cây lan, cây chuối giống hệt nhau chỉ trong vài tháng. Đó là một thành tựu của công nghệ tế bào.`,
    },
    {
      type: "key",
      title: "Công nghệ tế bào",
      text: r`Công nghệ tế bào là ngành kĩ thuật nuôi cấy tế bào hoặc mô trong môi trường dinh dưỡng nhân tạo, vô trùng, để tạo ra các mô, cơ quan, cơ thể hoàn chỉnh hoặc các sản phẩm có ích.`,
    },
    { type: "heading", text: "Nguyên lí: toàn năng, biệt hoá, phản biệt hoá" },
    {
      type: "list",
      items: [
        r`Tính toàn năng: mỗi tế bào chứa đầy đủ hệ gene của cơ thể, nên trong điều kiện thích hợp có thể phát triển thành một cơ thể hoàn chỉnh. Tế bào thực vật thể hiện rõ tính toàn năng.`,
        r`Biệt hoá: tế bào chuyên hoá về cấu trúc và chức năng thành các loại tế bào khác nhau (tế bào lá, tế bào rễ...).`,
        r`Phản biệt hoá: tế bào đã biệt hoá quay về trạng thái chưa biệt hoá và lại phân chia mạnh. Nhờ đó, mẩu lá nuôi cấy có thể tạo thành mô sẹo.`,
      ],
    },
    {
      type: "text",
      text: r`Muốn điều khiển tế bào đi theo hướng mong muốn, người ta thay đổi thành phần môi trường nuôi cấy, quan trọng nhất là tỉ lệ hai hormone thực vật auxin và cytokinin.`,
    },
    {
      type: "table",
      table: {
        head: ["Tỉ lệ auxin / cytokinin", "Kết quả thường gặp"],
        rows: [
          ["Xấp xỉ cân bằng", "Mô sẹo (khối tế bào chưa biệt hoá) phát triển"],
          ["Cytokinin cao hơn", "Mô sẹo tạo chồi"],
          ["Auxin cao hơn", "Mô sẹo hoặc chồi tạo rễ"],
        ],
      },
    },
    { type: "heading", text: "Công nghệ tế bào thực vật" },
    {
      type: "figure",
      svg: cnFlow,
      caption: r`Quy trình nhân giống bằng nuôi cấy mô (vi nhân giống). Chồi được cấy chuyển nhiều lần để nhân số lượng trước khi cho ra rễ.`,
    },
    {
      type: "list",
      items: [
        r`Nuôi cấy mô (vi nhân giống): tạo nhanh số lượng lớn cây giống đồng nhất về di truyền, không phụ thuộc mùa vụ. Nuôi cấy từ đỉnh sinh trưởng (ít hoặc chưa nhiễm virus) cho cây sạch bệnh. Dùng cho lan, chuối, khoai tây, mía, hoa cúc... và bảo tồn giống quý hiếm.`,
        r`Nuôi cấy hạt phấn hoặc noãn chưa thụ tinh: tạo cây đơn bội $n$; dùng colchicine gây lưỡng bội hoá thành cây $2n$ đồng hợp tử về tất cả các gene, tức dòng thuần chủng, chỉ trong một thế hệ.`,
        r`Dung hợp tế bào trần (lai tế bào sinh dưỡng): loại bỏ thành tế bào của hai loài, cho hai tế bào trần hoà vào nhau, nuôi tế bào lai thành cây lai mang bộ NST của cả hai loài, điều mà lai hữu tính thường không làm được.`,
      ],
    },
    {
      type: "example",
      q: r`Từ 1 mẫu đỉnh sinh trưởng, người ta thu được 1 chồi. Cứ sau mỗi lần cấy chuyển (4 tuần), mỗi chồi tạo ra 5 chồi mới. Sau 5 lần cấy chuyển, đem toàn bộ chồi cho ra rễ thì có $90\%$ chồi thành cây con. Tính số cây con thu được.`,
      steps: [
        r`Sau mỗi lần cấy chuyển, số chồi nhân 5. Sau 5 lần: $5^5 = 3125$ chồi.`,
        r`Số cây con $= 90\% \cdot 3125 = 2812{,}5$.`,
        r`Số cây phải là số nguyên, lấy phần nguyên: khoảng 2812 cây con, sau 20 tuần, tất cả có cùng kiểu gene với cây mẹ.`,
      ],
    },
    { type: "heading", text: "Công nghệ tế bào động vật" },
    {
      type: "text",
      text: r`Tế bào động vật đã biệt hoá khó phản biệt hoá hơn tế bào thực vật, nên không thể nuôi một mẩu da thành con vật. Người ta dùng các cách khác.`,
    },
    {
      type: "list",
      items: [
        r`Nhân bản vô tính: chuyển nhân của tế bào sinh dưỡng vào tế bào trứng đã bị loại nhân, kích thích trứng phát triển thành phôi rồi cấy vào tử cung con cái mang thai hộ. Năm 1996, cừu Dolly ra đời theo cách này.`,
        r`Cấy truyền phôi: tách một phôi sớm thành nhiều phần, mỗi phần phát triển thành một phôi riêng, cấy vào nhiều con cái. Thu được nhiều con có kiểu gene giống nhau, nhân nhanh giống vật nuôi quý.`,
        r`Nuôi cấy tế bào gốc để tạo mô, cơ quan thay thế; tạo da nhân tạo chữa bỏng; điều trị một số bệnh máu bằng ghép tế bào gốc tạo máu.`,
      ],
    },
    {
      type: "example",
      q: r`Tạo cừu Dolly: lấy nhân tế bào tuyến vú của cừu A (mặt trắng), chuyển vào tế bào trứng đã bỏ nhân của cừu B (mặt đen), phôi được cấy vào tử cung cừu C (mặt đen). Dolly có mặt màu gì? Vì sao?`,
      steps: [
        r`Gene quy định tính trạng nằm chủ yếu trong nhân tế bào.`,
        r`Nhân của tế bào trứng (phôi) lấy từ cừu A, trứng của cừu B đã bị loại nhân.`,
        r`Cừu C chỉ mang thai hộ, không góp gene cho phôi.`,
        r`Vậy Dolly mang hệ gene nhân của cừu A nên có mặt trắng, giống cừu A.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Loại tế bào gốc", "Nguồn", "Khả năng biệt hoá"],
        rows: [
          ["Toàn năng", "Hợp tử, phôi rất sớm", "Mọi loại tế bào, kể cả tế bào tạo nhau thai"],
          ["Vạn năng", "Tế bào gốc phôi (khối tế bào trong phôi nang)", "Mọi loại tế bào của cơ thể"],
          ["Đa năng", "Tế bào gốc trưởng thành, ví dụ ở tuỷ xương", "Một số loại tế bào trong một nhóm, ví dụ các loại tế bào máu"],
        ],
      },
    },
    {
      type: "key",
      title: "Thành tựu đi cùng trách nhiệm",
      text: r`Công nghệ tế bào giúp nhân giống nhanh, bảo tồn loài quý, tạo giống mới và chữa bệnh. Nhưng nhân bản vô tính người và việc sử dụng phôi người gây nhiều tranh cãi về đạo đức, nên nhiều nước, trong đó có Việt Nam, cấm nhân bản vô tính người.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Cây tạo bằng nuôi cấy mô có kiểu gene giống hệt cây mẹ: không tạo ra giống mới, trừ khi kết hợp với dung hợp tế bào hoặc nuôi cấy hạt phấn.`,
        r`Con vật nhân bản giống cá thể cho nhân, không giống con cho trứng hay con mang thai hộ (chỉ khác một ít gene trong ti thể của trứng).`,
        r`Mô sẹo là khối tế bào chưa biệt hoá, không phải "mô bị tổn thương".`,
        r`Cytokinin cao kích thích ra chồi, auxin cao kích thích ra rễ. Đừng đảo ngược.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cơ sở khoa học của kĩ thuật nuôi cấy mô tế bào thực vật là`,
      options: [
        r`tế bào thực vật có thành cellulose bảo vệ.`,
        r`tế bào thực vật không bao giờ biệt hoá.`,
        r`các tế bào trong cây có kiểu gene khác nhau.`,
        r`tính toàn năng của tế bào cùng khả năng biệt hoá và phản biệt hoá.`,
      ],
      answer: 3,
      explain: r`Mỗi tế bào chứa đủ hệ gene (toàn năng); tế bào đã biệt hoá có thể phản biệt hoá thành mô sẹo, rồi lại biệt hoá thành chồi, rễ dưới tác động của hormone. Đó là cơ sở của nuôi cấy mô.`,
    },
    {
      kind: "choice",
      q: r`Trong một thí nghiệm nhân bản, nhân tế bào da của bò X được chuyển vào trứng đã bỏ nhân của bò Y; phôi được cấy vào tử cung bò Z. Bê con sinh ra có đặc điểm di truyền chủ yếu giống`,
      options: [r`bò Y.`, r`bò X.`, r`bò Z.`, r`trung gian giữa bò X và bò Y.`],
      answer: 1,
      explain: r`Hệ gene nhân quyết định phần lớn tính trạng, và nhân lấy từ bò X. Bò Y chỉ góp tế bào chất của trứng (một ít gene ti thể), bò Z chỉ mang thai hộ.`,
    },
    {
      kind: "choice",
      q: r`Để có cây khoai tây giống sạch virus với số lượng lớn, người ta thường nuôi cấy`,
      options: [
        r`hạt phấn rồi gây lưỡng bội hoá.`,
        r`tế bào lá đã nhiễm bệnh.`,
        r`đỉnh sinh trưởng của chồi.`,
        r`tế bào trần của hai loài khác nhau.`,
      ],
      answer: 2,
      explain: r`Mô phân sinh ở đỉnh sinh trưởng phân chia nhanh, virus ít hoặc chưa kịp xâm nhập, nên nuôi cấy đỉnh sinh trưởng cho cây con sạch virus, giữ nguyên kiểu gene của giống.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm nghiên cứu nuôi các mẩu mô sẹo thuốc lá giống nhau trên 4 môi trường chỉ khác nhau về hormone (mg/L), sau 5 tuần thu được: MT1 (auxin 2,0; cytokinin 0,2): mô sẹo ra nhiều rễ. MT2 (auxin 1,0; cytokinin 1,0): mô sẹo lớn nhanh, không ra rễ, chồi. MT3 (auxin 0,2; cytokinin 2,0): mô sẹo ra nhiều chồi. MT4 (không có hormone): mô sẹo gần như không lớn.`,
      statements: [
        {
          text: r`Tỉ lệ auxin/cytokinin cao kích thích mô sẹo tạo rễ.`,
          answer: true,
          explain: r`MT1 có auxin gấp 10 lần cytokinin và mô sẹo ra nhiều rễ.`,
        },
        {
          text: r`Muốn tạo cây con hoàn chỉnh, có thể nuôi mô sẹo trên MT3 để tạo chồi, rồi chuyển chồi sang MT1 để tạo rễ.`,
          answer: true,
          explain: r`MT3 (cytokinin cao) cho chồi, MT1 (auxin cao) cho rễ. Đây đúng là trình tự tạo chồi trước, tạo rễ sau trong vi nhân giống.`,
        },
        {
          text: r`Kết quả ở MT4 cho thấy mô sẹo thuốc lá phân chia tốt mà không cần hormone bổ sung.`,
          answer: false,
          explain: r`Ở MT4 mô sẹo gần như không lớn, chứng tỏ cần bổ sung auxin và cytokinin để tế bào phân chia. MT4 đóng vai trò lô đối chứng.`,
        },
        {
          text: r`Cây con tạo ra từ các mẩu mô sẹo này có kiểu gene khác nhau tuỳ môi trường nuôi cấy.`,
          answer: false,
          explain: r`Hormone chỉ điều khiển hướng biệt hoá, không làm thay đổi gene. Các cây con từ cùng một cây mẹ có kiểu gene giống nhau.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Từ 1 chồi ban đầu, mỗi lần cấy chuyển mỗi chồi tạo ra 6 chồi mới. Sau 4 lần cấy chuyển thu được bao nhiêu chồi?`,
      answer: "1296",
      steps: [
        r`Mỗi lần cấy chuyển, số chồi nhân 6.`,
        r`Sau 4 lần: $6^4 = 6 \cdot 6 \cdot 6 \cdot 6 = 1296$ chồi.`,
      ],
    },
    {
      kind: "short",
      q: r`Một cây có kiểu gene $AaBbDd$, ba cặp gene nằm trên ba cặp NST khác nhau. Nuôi cấy các hạt phấn của cây này rồi gây lưỡng bội hoá toàn bộ cây đơn bội. Theo lí thuyết, tối đa thu được bao nhiêu dòng thuần có kiểu gene khác nhau?`,
      answer: "8",
      steps: [
        r`Hạt phấn mang giao tử $n$. Cây $AaBbDd$ có 3 cặp gene dị hợp nên cho tối đa $2^3 = 8$ loại giao tử ($ABD$, $ABd$, ..., $abd$).`,
        r`Mỗi loại hạt phấn cho một cây đơn bội; lưỡng bội hoá tạo cây đồng hợp, ví dụ $ABD$ thành $AABBDD$.`,
        r`Vậy tối đa có 8 dòng thuần khác nhau.`,
      ],
    },
  ],
};
