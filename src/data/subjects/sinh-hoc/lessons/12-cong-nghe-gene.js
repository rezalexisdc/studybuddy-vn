// Sinh học 12, chương 1 (Di truyền phân tử): Công nghệ gene: DNA tái tổ hợp và sinh vật biến đổi gene.
const r = String.raw;

const recombinantSteps = `<svg viewBox="0 0 360 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="cng-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.5">
<circle cx="50" cy="40" r="24"/>
<line x1="22" y1="118" x2="78" y2="118" stroke-width="6"/>
<line x1="78" y1="48" x2="112" y2="80"/>
<line x1="84" y1="114" x2="112" y2="80"/>
<line x1="112" y1="80" x2="166" y2="80" marker-end="url(#cng-arrow)"/>
<circle cx="198" cy="80" r="24"/>
<path d="M210,59.200 A24,24 0 0 1 210,100.800" stroke-width="6"/>
<line x1="230" y1="80" x2="268" y2="80" marker-end="url(#cng-arrow)"/>
<rect x="274" y="50" width="78" height="60" rx="28"/>
<circle cx="313" cy="80" r="12"/>
<path d="M319,69.600 A12,12 0 0 1 319,90.400" stroke-width="4"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="50" y="82">Plasmid</text>
<text x="52" y="142">Gene cần chuyển</text>
<text x="139" y="70">Cắt, nối</text>
<text x="198" y="124">DNA tái tổ hợp</text>
<text x="249" y="70">Đưa vào</text>
<text x="313" y="130">Tế bào nhận</text>
</g>
</svg>`;

export default {
  title: "Công nghệ gene: DNA tái tổ hợp và sinh vật biến đổi gene",
  goals: [
    r`Nêu được vai trò của enzyme cắt giới hạn, enzyme nối (ligase) và vector trong công nghệ DNA tái tổ hợp.`,
    r`Trình bày và giải thích được các bước tạo DNA tái tổ hợp và đưa vào tế bào nhận.`,
    r`Nêu được khái niệm sinh vật biến đổi gene và một số thành tựu ở vi sinh vật, thực vật, động vật.`,
    r`Nêu được các vấn đề an toàn sinh học và đạo đức khi tạo và dùng sinh vật biến đổi gene.`,
  ],
  blocks: [
    { type: "heading", text: "Công nghệ DNA tái tổ hợp là gì?" },
    {
      type: "text",
      text: r`Insulin là hormone chữa bệnh tiểu đường. Trước đây người ta phải tách insulin từ tuyến tuỵ của bò, lợn nên rất ít và đắt. Ngày nay vi khuẩn mang gene insulin của người sản xuất insulin với số lượng lớn. Làm được điều đó là nhờ công nghệ DNA tái tổ hợp.`,
    },
    {
      type: "key",
      title: "DNA tái tổ hợp",
      text: r`DNA tái tổ hợp là phân tử DNA được tạo ra trong ống nghiệm bằng cách nối các đoạn DNA từ những nguồn khác nhau, thường là gene cần chuyển nối với một vector. Công nghệ DNA tái tổ hợp là quy trình tạo ra DNA tái tổ hợp và đưa nó vào tế bào nhận để gene được nhân lên và biểu hiện.`,
    },
    {
      type: "text",
      text: r`Gene của loài này hoạt động được trong tế bào của loài khác vì mọi sinh vật đều dùng DNA làm vật chất di truyền và gần như dùng chung một bảng mã di truyền. Cùng một trình tự nucleotide sẽ được dịch thành cùng một chuỗi polypeptide.`,
    },

    { type: "heading", text: "Ba công cụ chính" },
    {
      type: "table",
      table: {
        head: ["Công cụ", "Việc nó làm", "Ví như"],
        rows: [
          ["Enzyme cắt giới hạn", "Nhận biết một trình tự nucleotide xác định và cắt DNA tại đó", "Cái kéo"],
          ["Enzyme nối (DNA ligase)", "Nối các đoạn DNA lại bằng liên kết giữa các nucleotide liền nhau", "Keo dán"],
          ["Vector (thể truyền)", "Mang gene cần chuyển vào tế bào nhận và giúp gene được nhân lên ở đó", "Xe chở hàng"],
        ],
      },
    },
    {
      type: "text",
      text: r`Mỗi loại enzyme cắt giới hạn chỉ cắt ở một trình tự riêng. Ví dụ EcoRI nhận biết trình tự $5'$-GAATTC-$3'$ và cắt giữa G và A trên mỗi mạch. Vết cắt so le để lại ở mỗi đầu một đoạn mạch đơn AATT, gọi là đầu dính. Hai đầu dính do cùng một enzyme tạo ra thì bổ sung với nhau nên dễ bắt cặp trở lại.`,
    },
    {
      type: "text",
      text: r`Vector thường dùng là plasmid (phân tử DNA vòng nhỏ trong tế bào vi khuẩn, tái bản độc lập với nhiễm sắc thể của vi khuẩn) hoặc virus đã được cải biến.`,
    },
    {
      type: "key",
      title: "Một plasmid làm vector cần có",
      text: r`(1) Điểm khởi đầu tái bản, để tự nhân lên trong tế bào nhận. (2) Vị trí cắt của enzyme cắt giới hạn, để chèn gene vào. (3) Gene đánh dấu, thường là gene kháng kháng sinh, để nhận ra tế bào nào đã nhận plasmid.`,
    },

    { type: "heading", text: "Các bước tạo DNA tái tổ hợp và chuyển gene" },
    { type: "figure", svg: recombinantSteps, caption: r`Gene cần chuyển (nét đậm) được nối vào plasmid tạo DNA tái tổ hợp, rồi được đưa vào tế bào nhận.` },
    {
      type: "list",
      items: [
        r`Bước 1. Tách DNA mang gene cần chuyển ra khỏi tế bào cho và tách plasmid ra khỏi vi khuẩn.`,
        r`Bước 2. Cắt DNA mang gene cần chuyển và cắt plasmid bằng cùng một loại enzyme cắt giới hạn để tạo các đầu dính bổ sung với nhau.`,
        r`Bước 3. Trộn hai loại DNA đã cắt với enzyme ligase. Gene cần chuyển được nối vào plasmid, tạo thành DNA tái tổ hợp.`,
        r`Bước 4. Đưa DNA tái tổ hợp vào tế bào nhận. Với vi khuẩn, người ta dùng dung dịch muối $\mathrm{CaCl_2}$ kết hợp sốc nhiệt hoặc dùng xung điện để màng tế bào cho DNA đi qua.`,
        r`Bước 5. Chọn lọc dòng tế bào mang DNA tái tổ hợp nhờ gene đánh dấu, rồi nuôi dòng tế bào đó để thu sản phẩm của gene.`,
      ],
    },
    {
      type: "text",
      text: r`Vì sao phải có bước chọn lọc? Sau bước 4 chỉ một phần rất nhỏ tế bào nhận được plasmid. Trong số plasmid đó lại có những plasmid tự đóng vòng mà không mang gene cần chuyển. Gene đánh dấu giúp loại các tế bào không nhận plasmid; muốn chắc tế bào có gene cần chuyển thì phải kiểm tra thêm.`,
    },
    {
      type: "example",
      q: r`Để vi khuẩn E. coli sản xuất insulin người, một nhóm nghiên cứu làm như sau. (1) Tách mRNA trưởng thành của gene insulin từ tế bào tuyến tuỵ người, dùng enzyme phiên mã ngược tạo ra DNA bổ sung (cDNA). (2) Cắt đoạn DNA mang gene này và plasmid có gene kháng ampicillin bằng cùng một enzyme cắt giới hạn. (3) Trộn chúng với ligase. (4) Đưa hỗn hợp vào E. coli vốn không kháng ampicillin. (5) Cấy vi khuẩn lên môi trường có ampicillin. Hãy giải thích lí do của các bước (1), (2), (5) và cho biết khuẩn lạc mọc ở bước (5) đã chắc chắn mang gene insulin chưa.`,
      steps: [
        r`Bước (1): gene của người có các đoạn intron xen giữa các đoạn exon. Vi khuẩn không có bộ máy cắt intron, nên nếu đưa nguyên gene lấy từ nhân vào thì vi khuẩn không tạo được insulin đúng.`,
        r`mRNA trưởng thành đã được cắt bỏ intron. cDNA tạo từ mRNA này chỉ chứa trình tự mã hoá liền mạch, vi khuẩn dịch mã được.`,
        r`Bước (2): cắt bằng cùng một enzyme thì đầu dính của gene và của plasmid bổ sung với nhau, nhờ đó bắt cặp được và ligase nối lại ở bước (3).`,
        r`Bước (5): tế bào không nhận plasmid thì không có gene kháng ampicillin nên chết. Chỉ tế bào đã nhận plasmid mới mọc thành khuẩn lạc.`,
        r`Tuy vậy plasmid có thể tự đóng vòng mà không gắn gene insulin. Tế bào nhận plasmid như vậy vẫn kháng ampicillin.`,
        r`Kết luận: khuẩn lạc mọc ở bước (5) chắc chắn có plasmid nhưng chưa chắc có gene insulin. Cần kiểm tra thêm, ví dụ xem khuẩn lạc có tạo insulin hay không.`,
      ],
    },

    { type: "heading", text: "Sinh vật biến đổi gene" },
    {
      type: "key",
      title: "Sinh vật biến đổi gene",
      text: r`Là sinh vật có hệ gene đã được con người làm biến đổi bằng công nghệ gene cho phù hợp với mục đích của mình. Có ba cách chính: đưa thêm một gene lạ vào hệ gene (sinh vật chuyển gene), làm biến đổi một gene có sẵn, hoặc loại bỏ hay làm bất hoạt một gene.`,
    },
    {
      type: "text",
      text: r`Cách đưa gene vào tế bào tuỳ theo nhóm sinh vật. Ở thực vật, người ta thường dùng vi khuẩn Agrobacterium mang plasmid Ti hoặc dùng súng bắn gene, rồi nuôi cấy tế bào đã nhận gene thành cây hoàn chỉnh. Ở động vật, DNA thường được tiêm vào hợp tử, sau đó phôi được cấy vào tử cung của con cái.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm sinh vật", "Thành tựu tiêu biểu"],
        rows: [
          ["Vi sinh vật", "Vi khuẩn E. coli sản xuất insulin, hormone sinh trưởng của người; nấm men sản xuất vaccine viêm gan B"],
          ["Thực vật", "Ngô, bông mang gene Bt của vi khuẩn nên kháng sâu; đậu tương kháng thuốc diệt cỏ; lúa \"gạo vàng\" giàu β-carotene"],
          ["Động vật", "Dê, cừu tiết protein chữa bệnh của người trong sữa; cá hồi mang gene hormone sinh trưởng lớn nhanh hơn"],
        ],
      },
    },

    { type: "heading", text: "An toàn sinh học và đạo đức" },
    {
      type: "text",
      text: r`Sinh vật biến đổi gene đem lại nhiều lợi ích: tăng năng suất, giảm dùng thuốc trừ sâu, tạo ra thuốc và vaccine giá rẻ. Nhưng công nghệ nào cũng có rủi ro cần được đánh giá và quản lí.`,
    },
    {
      type: "list",
      items: [
        r`Sức khoẻ: protein mới trong thực phẩm có thể gây dị ứng ở một số người, nên sản phẩm phải được kiểm tra an toàn trước khi lưu hành.`,
        r`Môi trường: gene chuyển có thể phát tán sang cây dại họ hàng qua hạt phấn; cây kháng sâu có thể ảnh hưởng đến các loài côn trùng không gây hại; sâu hại có thể dần kháng lại.`,
        r`Đạo đức: việc chỉnh sửa gene ở người, nhất là ở phôi và tế bào sinh dục, gây nhiều tranh luận vì thay đổi sẽ truyền cho các thế hệ sau.`,
        r`Quản lí: mỗi nước có luật về an toàn sinh học. Sinh vật biến đổi gene phải được đánh giá rủi ro, cấp phép và thực phẩm biến đổi gene phải được ghi nhãn theo quy định để người dùng biết và lựa chọn.`,
      ],
    },
    {
      type: "text",
      text: r`Trong đề thi tốt nghiệp, phần này thường hỏi: vai trò của từng enzyme và của vector, thứ tự các bước, cách chọn dòng tế bào mang DNA tái tổ hợp, và nhận ra đâu là thành tựu của công nghệ gene (phân biệt với gây đột biến, lai tạo, nhân bản vô tính, nuôi cấy mô).`,
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Enzyme cắt giới hạn cắt DNA, ligase nối DNA. DNA polymerase và RNA polymerase không làm hai việc này.`,
        r`Plasmid không phải là nhiễm sắc thể của vi khuẩn. Nó là DNA vòng nhỏ nằm riêng và tái bản độc lập.`,
        r`Cừu Dolly (nhân bản vô tính), dưa hấu không hạt (thể tam bội), giống cây tạo ra bằng chiếu xạ không phải là sinh vật biến đổi gene theo nghĩa của công nghệ gene.`,
        r`Tế bào mọc được trên môi trường có kháng sinh mới chứng tỏ có plasmid, chưa chứng tỏ có gene cần chuyển.`,
        r`DNA dạng vòng bị cắt ở $n$ vị trí cho $n$ đoạn; DNA dạng thẳng bị cắt ở $n$ vị trí cho $n + 1$ đoạn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong công nghệ DNA tái tổ hợp, enzyme dùng để nối gene cần chuyển với vector là`,
      options: [r`enzyme cắt giới hạn.`, r`DNA ligase.`, r`RNA polymerase.`, r`amylase.`],
      answer: 1,
      explain: r`DNA ligase tạo liên kết giữa các nucleotide ở chỗ nối, gắn gene cần chuyển vào vector. Enzyme cắt giới hạn làm việc ngược lại: cắt DNA ở trình tự nhận biết.`,
    },
    {
      kind: "choice",
      q: r`Khi tạo DNA tái tổ hợp, người ta cắt DNA mang gene cần chuyển và cắt plasmid bằng cùng một loại enzyme cắt giới hạn nhằm`,
      options: [
        r`làm cho plasmid tái bản nhanh hơn trong tế bào nhận.`,
        r`loại bỏ gene đánh dấu khỏi plasmid.`,
        r`tạo ra các đầu dính bổ sung với nhau để hai đoạn DNA dễ nối lại.`,
        r`phân huỷ hết DNA của tế bào nhận.`,
      ],
      answer: 2,
      explain: r`Cùng một enzyme cắt ở cùng một trình tự nên tạo ra các đầu dính giống nhau. Đầu dính của gene bắt cặp bổ sung với đầu dính của plasmid, sau đó ligase nối chúng lại.`,
    },
    {
      kind: "choice",
      q: r`Sinh vật nào sau đây là thành tựu của công nghệ gene?`,
      options: [
        r`Cừu Dolly được tạo ra bằng nhân bản vô tính.`,
        r`Dưa hấu tam bội không hạt.`,
        r`Giống lúa được chọn ra sau khi chiếu tia gamma lên hạt giống.`,
        r`Cây bông mang gene Bt của vi khuẩn nên kháng sâu.`,
      ],
      answer: 3,
      explain: r`Cây bông Bt mang gene của vi khuẩn do con người chuyển vào bằng công nghệ gene. Cừu Dolly là thành tựu của công nghệ tế bào, dưa hấu tam bội là đột biến số lượng nhiễm sắc thể, giống lúa chiếu xạ là gây đột biến nhân tạo.`,
    },
    {
      kind: "tf",
      q: r`Một plasmid mang hai gene đánh dấu: gene kháng ampicillin và gene kháng tetracycline. Vị trí cắt duy nhất của enzyme cắt giới hạn X nằm giữa gene kháng tetracycline, nên khi một gene lạ được chèn vào đó thì gene kháng tetracycline bị hỏng. Sau khi cắt bằng X, nối với gene cần chuyển và đưa vào vi khuẩn (vốn không kháng hai loại kháng sinh này), người ta lấy ba khuẩn lạc mọc trên môi trường không có kháng sinh rồi cấy mỗi khuẩn lạc sang hai môi trường. Kết quả như bảng.`,
      table: {
        head: ["Khuẩn lạc", "Môi trường có ampicillin", "Môi trường có tetracycline"],
        rows: [
          ["1", "Mọc", "Mọc"],
          ["2", "Mọc", "Không mọc"],
          ["3", "Không mọc", "Không mọc"],
        ],
      },
      statements: [
        {
          text: r`Vi khuẩn của khuẩn lạc 3 không nhận được plasmid.`,
          answer: true,
          explain: r`Plasmid nào cũng còn nguyên gene kháng ampicillin. Khuẩn lạc 3 không mọc trên ampicillin, tức là tế bào không có plasmid.`,
        },
        {
          text: r`Vi khuẩn của khuẩn lạc 1 mang plasmid đã gắn gene cần chuyển.`,
          answer: false,
          explain: r`Khuẩn lạc 1 kháng cả tetracycline, nghĩa là gene kháng tetracycline còn nguyên. Plasmid của nó đã tự đóng vòng lại mà không có gene chèn vào.`,
        },
        {
          text: r`Khuẩn lạc 2 là dòng vi khuẩn mang DNA tái tổ hợp.`,
          answer: true,
          steps: [
            r`Mọc trên ampicillin: tế bào có plasmid.`,
            r`Không mọc trên tetracycline: gene kháng tetracycline đã bị hỏng.`,
            r`Gene này hỏng vì có gene lạ chèn vào giữa. Vậy khuẩn lạc 2 mang DNA tái tổ hợp.`,
          ],
        },
        {
          text: r`Nếu vị trí cắt của X nằm giữa gene kháng ampicillin thay vì gene kháng tetracycline, thì dòng mang DNA tái tổ hợp sẽ mọc trên môi trường có tetracycline nhưng không mọc trên môi trường có ampicillin.`,
          answer: true,
          explain: r`Khi đó gene bị gene lạ làm hỏng là gene kháng ampicillin, còn gene kháng tetracycline vẫn nguyên. Kết quả đảo ngược so với thí nghiệm trên.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một plasmid dạng vòng dài $4\,800$ cặp nucleotide. Chọn một điểm mốc trên plasmid và đo theo một chiều, enzyme cắt giới hạn Y có ba vị trí cắt, cách điểm mốc lần lượt $300$, $1\,500$ và $3\,400$ cặp nucleotide. Cắt hoàn toàn plasmid bằng enzyme Y. Đoạn DNA ngắn nhất thu được dài bao nhiêu cặp nucleotide?`,
      answer: "1200",
      steps: [
        r`Plasmid dạng vòng bị cắt ở 3 vị trí thì cho 3 đoạn (không phải 4).`,
        r`Đoạn giữa vị trí thứ nhất và thứ hai: $1500 - 300 = 1200$ cặp.`,
        r`Đoạn giữa vị trí thứ hai và thứ ba: $3400 - 1500 = 1900$ cặp.`,
        r`Đoạn còn lại đi vòng qua điểm mốc: $4800 - 3400 + 300 = 1700$ cặp.`,
        r`Kiểm tra: $1200 + 1900 + 1700 = 4800$. Đoạn ngắn nhất dài $1200$ cặp nucleotide.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về sinh vật biến đổi gene.`,
      statements: [
        {
          text: r`Một trong những lo ngại về cây trồng biến đổi gene là gene chuyển có thể phát tán sang cây dại họ hàng qua hạt phấn.`,
          answer: true,
          explain: r`Hạt phấn của cây biến đổi gene có thể thụ phấn cho cây dại cùng họ hàng gần, đưa gene chuyển ra ngoài tự nhiên. Vì vậy cần đánh giá rủi ro trước khi trồng đại trà.`,
        },
        {
          text: r`Cây trồng biến đổi gene cần được đánh giá an toàn sinh học trước khi đưa vào sản xuất.`,
          answer: true,
          explain: r`Đánh giá rủi ro với sức khoẻ con người và với môi trường là yêu cầu bắt buộc trong quản lí sinh vật biến đổi gene.`,
        },
        {
          text: r`Sinh vật biến đổi gene nào cũng phải mang gene của một loài khác.`,
          answer: false,
          explain: r`Ngoài cách đưa thêm gene lạ, người ta còn tạo sinh vật biến đổi gene bằng cách làm biến đổi, loại bỏ hoặc làm bất hoạt một gene có sẵn của chính sinh vật đó.`,
        },
        {
          text: r`Insulin do vi khuẩn E. coli chuyển gene tạo ra có trình tự amino acid khác insulin của người vì vi khuẩn dùng bảng mã di truyền khác.`,
          answer: false,
          explain: r`Mã di truyền có tính phổ biến: vi khuẩn và người dùng chung bảng mã. Gene insulin của người vào vi khuẩn vẫn được dịch thành chuỗi polypeptide có trình tự amino acid như ở người.`,
        },
      ],
    },
  ],
};
