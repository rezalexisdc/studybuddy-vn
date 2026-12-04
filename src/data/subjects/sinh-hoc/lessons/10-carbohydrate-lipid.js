// Sinh học 10, chương 2 (Thành phần hoá học của tế bào): Carbohydrate và lipid.
const r = String.raw;

const clChuoi = `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke="none"><text x="14" y="20" font-weight="bold">Amylose (tinh bột): mạch không phân nhánh</text><text x="14" y="94" font-weight="bold">Glycogen: phân nhánh nhiều</text></g>
<g stroke-width="1.4"><line x1="33" y1="44" x2="41" y2="44"/><line x1="59" y1="44" x2="67" y2="44"/><line x1="85" y1="44" x2="93" y2="44"/><line x1="111" y1="44" x2="119" y2="44"/><line x1="137" y1="44" x2="145" y2="44"/><line x1="163" y1="44" x2="171" y2="44"/><line x1="189" y1="44" x2="197" y2="44"/><line x1="215" y1="44" x2="223" y2="44"/><line x1="241" y1="44" x2="249" y2="44"/><line x1="267" y1="44" x2="275" y2="44"/><line x1="293" y1="44" x2="301" y2="44"/><line x1="319" y1="44" x2="327" y2="44"/><line x1="345" y1="44" x2="353" y2="44"/><line x1="33" y1="118" x2="41" y2="118"/><line x1="59" y1="118" x2="67" y2="118"/><line x1="85" y1="118" x2="93" y2="118"/><line x1="111" y1="118" x2="119" y2="118"/><line x1="137" y1="118" x2="145" y2="118"/><line x1="163" y1="118" x2="171" y2="118"/><line x1="189" y1="118" x2="197" y2="118"/><line x1="215" y1="118" x2="223" y2="118"/><line x1="241" y1="118" x2="249" y2="118"/><line x1="267" y1="118" x2="275" y2="118"/><line x1="293" y1="118" x2="301" y2="118"/><line x1="319" y1="118" x2="327" y2="118"/><line x1="345" y1="118" x2="353" y2="118"/><line x1="81" y1="126" x2="87" y2="134"/><line x1="97" y1="150" x2="103" y2="158"/><line x1="117" y1="166" x2="125" y2="166"/><line x1="185" y1="126" x2="191" y2="134"/><line x1="201" y1="150" x2="207" y2="158"/><line x1="221" y1="166" x2="229" y2="166"/><line x1="289" y1="126" x2="295" y2="134"/><line x1="305" y1="150" x2="311" y2="158"/><line x1="325" y1="166" x2="333" y2="166"/></g>
<g stroke-width="1.2" fill="currentColor" fill-opacity="0.15"><polygon points="24.0,35.0 31.8,39.5 31.8,48.5 24.0,53.0 16.2,48.5 16.2,39.5"/><polygon points="50.0,35.0 57.8,39.5 57.8,48.5 50.0,53.0 42.2,48.5 42.2,39.5"/><polygon points="76.0,35.0 83.8,39.5 83.8,48.5 76.0,53.0 68.2,48.5 68.2,39.5"/><polygon points="102.0,35.0 109.8,39.5 109.8,48.5 102.0,53.0 94.2,48.5 94.2,39.5"/><polygon points="128.0,35.0 135.8,39.5 135.8,48.5 128.0,53.0 120.2,48.5 120.2,39.5"/><polygon points="154.0,35.0 161.8,39.5 161.8,48.5 154.0,53.0 146.2,48.5 146.2,39.5"/><polygon points="180.0,35.0 187.8,39.5 187.8,48.5 180.0,53.0 172.2,48.5 172.2,39.5"/><polygon points="206.0,35.0 213.8,39.5 213.8,48.5 206.0,53.0 198.2,48.5 198.2,39.5"/><polygon points="232.0,35.0 239.8,39.5 239.8,48.5 232.0,53.0 224.2,48.5 224.2,39.5"/><polygon points="258.0,35.0 265.8,39.5 265.8,48.5 258.0,53.0 250.2,48.5 250.2,39.5"/><polygon points="284.0,35.0 291.8,39.5 291.8,48.5 284.0,53.0 276.2,48.5 276.2,39.5"/><polygon points="310.0,35.0 317.8,39.5 317.8,48.5 310.0,53.0 302.2,48.5 302.2,39.5"/><polygon points="336.0,35.0 343.8,39.5 343.8,48.5 336.0,53.0 328.2,48.5 328.2,39.5"/><polygon points="362.0,35.0 369.8,39.5 369.8,48.5 362.0,53.0 354.2,48.5 354.2,39.5"/><polygon points="24.0,109.0 31.8,113.5 31.8,122.5 24.0,127.0 16.2,122.5 16.2,113.5"/><polygon points="50.0,109.0 57.8,113.5 57.8,122.5 50.0,127.0 42.2,122.5 42.2,113.5"/><polygon points="76.0,109.0 83.8,113.5 83.8,122.5 76.0,127.0 68.2,122.5 68.2,113.5"/><polygon points="102.0,109.0 109.8,113.5 109.8,122.5 102.0,127.0 94.2,122.5 94.2,113.5"/><polygon points="128.0,109.0 135.8,113.5 135.8,122.5 128.0,127.0 120.2,122.5 120.2,113.5"/><polygon points="154.0,109.0 161.8,113.5 161.8,122.5 154.0,127.0 146.2,122.5 146.2,113.5"/><polygon points="180.0,109.0 187.8,113.5 187.8,122.5 180.0,127.0 172.2,122.5 172.2,113.5"/><polygon points="206.0,109.0 213.8,113.5 213.8,122.5 206.0,127.0 198.2,122.5 198.2,113.5"/><polygon points="232.0,109.0 239.8,113.5 239.8,122.5 232.0,127.0 224.2,122.5 224.2,113.5"/><polygon points="258.0,109.0 265.8,113.5 265.8,122.5 258.0,127.0 250.2,122.5 250.2,113.5"/><polygon points="284.0,109.0 291.8,113.5 291.8,122.5 284.0,127.0 276.2,122.5 276.2,113.5"/><polygon points="310.0,109.0 317.8,113.5 317.8,122.5 310.0,127.0 302.2,122.5 302.2,113.5"/><polygon points="336.0,109.0 343.8,113.5 343.8,122.5 336.0,127.0 328.2,122.5 328.2,113.5"/><polygon points="362.0,109.0 369.8,113.5 369.8,122.5 362.0,127.0 354.2,122.5 354.2,113.5"/><polygon points="92.0,133.0 99.8,137.5 99.8,146.5 92.0,151.0 84.2,146.5 84.2,137.5"/><polygon points="108.0,157.0 115.8,161.5 115.8,170.5 108.0,175.0 100.2,170.5 100.2,161.5"/><polygon points="134.0,157.0 141.8,161.5 141.8,170.5 134.0,175.0 126.2,170.5 126.2,161.5"/><polygon points="196.0,133.0 203.8,137.5 203.8,146.5 196.0,151.0 188.2,146.5 188.2,137.5"/><polygon points="212.0,157.0 219.8,161.5 219.8,170.5 212.0,175.0 204.2,170.5 204.2,161.5"/><polygon points="238.0,157.0 245.8,161.5 245.8,170.5 238.0,175.0 230.2,170.5 230.2,161.5"/><polygon points="300.0,133.0 307.8,137.5 307.8,146.5 300.0,151.0 292.2,146.5 292.2,137.5"/><polygon points="316.0,157.0 323.8,161.5 323.8,170.5 316.0,175.0 308.2,170.5 308.2,161.5"/><polygon points="342.0,157.0 349.8,161.5 349.8,170.5 342.0,175.0 334.2,170.5 334.2,161.5"/></g>
<polygon points="240.0,187.0 247.8,191.5 247.8,200.5 240.0,205.0 232.2,200.5 232.2,191.5" stroke-width="1.2" fill="currentColor" fill-opacity="0.15"/>
<text x="254" y="200" stroke="none" font-size="11">= 1 phân tử glucose</text>
</svg>`;

const clPhospho = `<svg viewBox="0 0 400 226" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<circle cx="40" cy="52" r="16" fill="currentColor" fill-opacity="0.15" stroke-width="1.3"/>
<g fill="none" stroke-width="2"><path d="M34 68 V160"/><path d="M46 68 V104 L54 116 V160"/></g>
<g stroke-width="1"><line x1="62" y1="52" x2="74" y2="52"/><line x1="62" y1="125" x2="74" y2="125"/></g>
<g stroke="none" font-size="11.5">
<text x="78" y="48">đầu ưa nước</text><text x="78" y="62">(có nhóm phosphate)</text>
<text x="78" y="121">hai đuôi kị nước</text><text x="78" y="135">(hai acid béo)</text>
</g>
<text x="40" y="186" text-anchor="middle" stroke="none" font-size="11">một phân tử</text>
<g fill="currentColor" fill-opacity="0.15" stroke-width="1.2">
<circle cx="222" cy="64" r="8"/><circle cx="242" cy="64" r="8"/><circle cx="262" cy="64" r="8"/><circle cx="282" cy="64" r="8"/><circle cx="302" cy="64" r="8"/><circle cx="322" cy="64" r="8"/><circle cx="342" cy="64" r="8"/><circle cx="362" cy="64" r="8"/><circle cx="382" cy="64" r="8"/>
<circle cx="222" cy="156" r="8"/><circle cx="242" cy="156" r="8"/><circle cx="262" cy="156" r="8"/><circle cx="282" cy="156" r="8"/><circle cx="302" cy="156" r="8"/><circle cx="322" cy="156" r="8"/><circle cx="342" cy="156" r="8"/><circle cx="362" cy="156" r="8"/><circle cx="382" cy="156" r="8"/>
</g>
<g stroke-width="1.5">
<path d="M219 72 V106 M225 72 V106 M239 72 V106 M245 72 V106 M259 72 V106 M265 72 V106 M279 72 V106 M285 72 V106 M299 72 V106 M305 72 V106 M319 72 V106 M325 72 V106 M339 72 V106 M345 72 V106 M359 72 V106 M365 72 V106 M379 72 V106 M385 72 V106"/>
<path d="M219 148 V114 M225 148 V114 M239 148 V114 M245 148 V114 M259 148 V114 M265 148 V114 M279 148 V114 M285 148 V114 M299 148 V114 M305 148 V114 M319 148 V114 M325 148 V114 M339 148 V114 M345 148 V114 M359 148 V114 M365 148 V114 M379 148 V114 M385 148 V114"/>
</g>
<g stroke="none" text-anchor="middle" font-size="11.5">
<text x="302" y="40">nước (ngoài tế bào)</text>
<text x="302" y="184">nước (trong tế bào)</text>
<text x="302" y="212" font-weight="bold">lớp kép phospholipid của màng</text>
</g>
</svg>`;

export default {
  title: "Carbohydrate và lipid",
  goals: [
    r`Phân biệt được các loại carbohydrate (đường đơn, đường đôi, đường đa) và nêu được vai trò của chúng.`,
    r`Phân biệt được mỡ, phospholipid, steroid; giải thích được vì sao phospholipid tạo nên lớp kép của màng tế bào.`,
    r`Tính được số phân tử nước giải phóng hoặc tiêu tốn khi tổng hợp và thuỷ phân các phân tử đường.`,
  ],
  blocks: [
    { type: "heading", text: "Carbohydrate" },
    {
      type: "text",
      text: r`Carbohydrate (đường) được cấu tạo từ ba nguyên tố C, H, O, thường theo công thức chung $(\mathrm{CH_2O})_n$. Carbohydrate được cấu tạo theo nguyên tắc đa phân: đơn phân là các đường đơn, nối với nhau bằng liên kết glycoside.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại", "Ví dụ", "Có ở đâu, làm gì"],
        rows: [
          ["Đường đơn (monosaccharide)", r`Glucose, fructose, galactose ($\mathrm{C_6H_{12}O_6}$); ribose, deoxyribose (5 carbon)`, "Glucose là nguồn năng lượng chính của tế bào; ribose và deoxyribose có trong RNA và DNA"],
          ["Đường đôi (disaccharide)", "Saccharose = glucose + fructose; lactose = glucose + galactose; maltose = glucose + glucose", "Saccharose có trong mía, củ cải đường; lactose trong sữa; maltose trong mạch nha"],
          ["Đường đa (polysaccharide)", "Tinh bột, glycogen, cellulose, chitin", "Dự trữ năng lượng (tinh bột ở thực vật, glycogen ở động vật và nấm); cấu trúc (cellulose ở thành tế bào thực vật, chitin ở thành tế bào nấm và vỏ côn trùng)"],
        ],
      },
    },
    {
      type: "figure",
      svg: clChuoi,
      caption: r`Tinh bột và glycogen đều là chuỗi glucose. Glycogen phân nhánh nhiều hơn nên có nhiều đầu mạch, enzyme cắt ra glucose nhanh khi cơ thể cần năng lượng.`,
    },
    {
      type: "list",
      items: [
        r`Cellulose cũng gồm các glucose, nhưng kiểu liên kết khác tinh bột nên mạch thẳng, các mạch song song gắn với nhau bằng liên kết hydrogen thành sợi rất bền. Người không có enzyme phân giải cellulose; trâu, bò tiêu hoá được nhờ vi sinh vật trong dạ cỏ.`,
        r`Vai trò chung của carbohydrate: cung cấp và dự trữ năng lượng; làm vật liệu cấu trúc; một số kết hợp với protein, lipid trên màng tế bào giúp các tế bào nhận biết nhau.`,
      ],
    },
    {
      type: "key",
      title: "Nước trong tổng hợp và thuỷ phân",
      text: r`Mỗi liên kết glycoside hình thành giải phóng 1 phân tử nước. Nối $n$ phân tử đường đơn thành một mạch thì có $n - 1$ liên kết và giải phóng $n - 1$ phân tử $\mathrm{H_2O}$. Ngược lại, thuỷ phân hoàn toàn mạch đó cần $n - 1$ phân tử $\mathrm{H_2O}$.`,
    },
    {
      type: "example",
      q: r`Một mạch amylose gồm $800$ glucose ($\mathrm{C_6H_{12}O_6}$, khối lượng phân tử $180$). Khi tạo mạch này giải phóng bao nhiêu phân tử nước? Tính khối lượng phân tử của mạch.`,
      steps: [
        r`Số liên kết glycoside: $800 - 1 = 799$, nên giải phóng $799$ phân tử nước.`,
        r`Tổng khối lượng 800 glucose: $800 \cdot 180 = 144\,000$.`,
        r`Khối lượng nước mất đi: $799 \cdot 18 = 14\,382$.`,
        r`Khối lượng phân tử mạch: $144\,000 - 14\,382 = 129\,618$.`,
      ],
    },
    { type: "heading", text: "Lipid" },
    {
      type: "text",
      text: r`Lipid là nhóm chất rất đa dạng, có chung đặc điểm: không tan trong nước, tan trong dung môi hữu cơ (xăng, ether...). Lipid không được cấu tạo theo nguyên tắc đa phân.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại lipid", "Cấu tạo", "Vai trò"],
        rows: [
          ["Mỡ, dầu (triglyceride)", "1 glycerol liên kết với 3 acid béo; tạo mỗi liên kết giải phóng 1 phân tử nước", "Dự trữ năng lượng; cách nhiệt, bảo vệ. Mỡ động vật nhiều acid béo no, rắn ở nhiệt độ phòng; dầu thực vật nhiều acid béo không no, lỏng"],
          ["Phospholipid", "1 glycerol liên kết với 2 acid béo và 1 nhóm phosphate", "Thành phần chính của mọi màng tế bào"],
          ["Steroid", "Khung gồm 4 vòng carbon", "Cholesterol (màng tế bào động vật); hormone sinh dục như testosterone, estrogen"],
          ["Sắc tố, vitamin", "Carotenoid; vitamin A, D, E, K", "Hấp thụ ánh sáng (carotenoid); tham gia nhiều hoạt động sống"],
        ],
      },
    },
    {
      type: "figure",
      svg: clPhospho,
      caption: r`Đầu phosphate ưa nước, hai đuôi acid béo kị nước. Trong nước, phospholipid tự xếp thành lớp kép: các đầu quay ra nước, các đuôi giấu vào giữa.`,
    },
    {
      type: "key",
      title: "Lipid dự trữ nhiều năng lượng",
      text: r`Cùng một khối lượng, mỡ cho năng lượng khoảng gấp đôi carbohydrate (khoảng 9 kcal so với 4 kcal mỗi gam), vì phân tử acid béo có nhiều liên kết C-H và ít oxygen. Vì vậy động vật dự trữ năng lượng lâu dài dưới dạng mỡ.`,
    },
    {
      type: "example",
      q: r`Một con gấu tích luỹ $20$ kg mỡ trước mùa ngủ đông. Nếu thay bằng glycogen, cần bao nhiêu kg glycogen để dự trữ cùng năng lượng? Lấy 1 g mỡ cho 9 kcal, 1 g carbohydrate cho 4 kcal.`,
      steps: [
        r`Năng lượng trong $20$ kg $= 20\,000$ g mỡ: $20\,000 \cdot 9 = 180\,000$ kcal.`,
        r`Khối lượng glycogen cần: $\dfrac{180\,000}{4} = 45\,000$ g $= 45$ kg.`,
        r`Vậy cần $45$ kg glycogen, nặng gấp hơn hai lần. (Thực tế còn nặng hơn nữa vì glycogen được dự trữ kèm nhiều nước.) Dự trữ bằng mỡ giúp cơ thể nhẹ hơn nhiều.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Saccharose (đường mía) là glucose + fructose; lactose (đường sữa) là glucose + galactose. Đừng lẫn hai loại.`,
        r`Tinh bột dự trữ ở thực vật; glycogen dự trữ ở động vật và nấm. Cellulose không phải chất dự trữ mà là chất cấu trúc.`,
        r`Lipid không phải đa phân. Acid béo không phải là "đơn phân" của lipid.`,
        r`Phospholipid có 2 acid béo, mỡ có 3 acid béo.`,
        r`Mạch $n$ đơn phân có $n - 1$ liên kết, không phải $n$ liên kết.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Saccharose (đường mía) được tạo thành từ`,
      options: [r`hai phân tử glucose.`, r`glucose và galactose.`, r`fructose và galactose.`, r`glucose và fructose.`],
      answer: 3,
      explain: r`Saccharose = glucose + fructose. Maltose là hai glucose; lactose là glucose + galactose.`,
    },
    {
      kind: "choice",
      q: r`Loại carbohydrate dự trữ năng lượng trong gan và cơ của người là`,
      options: [r`tinh bột.`, r`glycogen.`, r`cellulose.`, r`chitin.`],
      answer: 1,
      explain: r`Động vật và nấm dự trữ carbohydrate dưới dạng glycogen. Tinh bột là chất dự trữ của thực vật; cellulose và chitin là chất cấu trúc.`,
    },
    {
      kind: "tf",
      q: r`Xét các nhận định về lipid.`,
      statements: [
        {
          text: r`Phân tử phospholipid có một đầu ưa nước và hai đuôi kị nước.`,
          answer: true,
          explain: r`Đúng. Đầu chứa nhóm phosphate ưa nước; hai đuôi là hai acid béo kị nước.`,
        },
        {
          text: r`Lipid là đại phân tử được cấu tạo theo nguyên tắc đa phân với đơn phân là acid béo.`,
          answer: false,
          explain: r`Sai. Lipid không cấu tạo theo nguyên tắc đa phân. Ví dụ mỡ chỉ gồm 1 glycerol và 3 acid béo.`,
        },
        {
          text: r`Dầu thực vật thường ở dạng lỏng ở nhiệt độ phòng vì chứa nhiều acid béo không no.`,
          answer: true,
          explain: r`Đúng. Acid béo không no có chỗ gấp khúc nên các phân tử khó xếp sát nhau, làm dầu ở dạng lỏng.`,
        },
        {
          text: r`Cùng một khối lượng, carbohydrate cho nhiều năng lượng hơn lipid.`,
          answer: false,
          explain: r`Sai. Lipid cho khoảng 9 kcal/g, carbohydrate khoảng 4 kcal/g, nên lipid cho gấp khoảng hai lần.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một học sinh làm thí nghiệm với hồ tinh bột và thuốc thử iodine (iodine gặp tinh bột cho màu xanh tím). Kết quả ghi trong bảng. Kết luận nào đúng?`,
      table: {
        head: ["Ống", "Thành phần (để 15 phút ở 37 °C)", "Màu khi nhỏ iodine"],
        rows: [
          ["1", "Hồ tinh bột + nước cất", "Xanh tím"],
          ["2", "Hồ tinh bột + nước bọt", "Không có màu xanh tím"],
          ["3", "Hồ tinh bột + nước bọt đã đun sôi", "Xanh tím"],
        ],
      },
      options: [
        r`Nước cất phân giải được tinh bột.`,
        r`Iodine phân giải tinh bột ở ống 2.`,
        r`Nước bọt chứa chất phân giải tinh bột, chất này bị mất hoạt tính khi đun sôi.`,
        r`Tinh bột ở ống 3 đã bị phân giải hết.`,
      ],
      answer: 2,
      steps: [
        r`Ống 1 (đối chứng): vẫn xanh tím, nên nước cất không phân giải tinh bột.`,
        r`Ống 2: mất màu xanh tím, nên tinh bột đã bị phân giải bởi một chất trong nước bọt (enzyme amylase).`,
        r`Ống 3: nước bọt đun sôi thì tinh bột còn nguyên, nên chất đó bị nhiệt độ cao làm mất hoạt tính.`,
        r`Vậy kết luận đúng: nước bọt chứa chất phân giải tinh bột và chất này mất hoạt tính khi đun sôi.`,
      ],
    },
    {
      kind: "short",
      q: r`Thuỷ phân hoàn toàn một mạch amylose gồm $2500$ phân tử glucose cần bao nhiêu phân tử nước?`,
      answer: "2499",
      steps: [
        r`Mạch $2500$ glucose có $2500 - 1 = 2499$ liên kết glycoside.`,
        r`Mỗi liên kết bị cắt cần 1 phân tử nước.`,
        r`Đáp số: $2499$.`,
      ],
    },
    {
      kind: "short",
      q: r`Maltose được tạo từ hai phân tử glucose ($\mathrm{C_6H_{12}O_6}$, khối lượng phân tử $180$) và giải phóng một phân tử nước (khối lượng $18$). Khối lượng phân tử của maltose là bao nhiêu?`,
      answer: "342",
      steps: [
        r`Hai glucose: $2 \cdot 180 = 360$.`,
        r`Trừ một phân tử nước: $360 - 18 = 342$.`,
        r`Kiểm tra bằng công thức $\mathrm{C_{12}H_{22}O_{11}}$: $12 \cdot 12 + 22 \cdot 1 + 11 \cdot 16 = 342$. Đáp số: $342$.`,
      ],
    },
  ],
};
