// Sinh học 10, chương 2 (Thành phần hoá học của tế bào): Nucleic acid.
const r = String.raw;

const nuNucleotide = `<svg viewBox="0 0 360 100" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke-width="1.5"><line x1="68" y1="44" x2="126" y2="44"/><line x1="174" y1="44" x2="222" y2="44"/></g>
<g stroke-width="1.3" fill="currentColor" fill-opacity="0.15"><circle cx="50" cy="44" r="18"/><polygon points="150.0,20.0 172.8,36.6 164.1,63.4 135.9,63.4 127.2,36.6"/><rect x="222" y="28" width="110" height="32" rx="5"/></g>
<g stroke="none" text-anchor="middle"><text x="50" y="49" font-weight="bold">P</text><text x="277" y="49">A, T, G hoặc C</text>
<text x="50" y="88" font-size="11">nhóm phosphate</text><text x="150" y="88" font-size="11">đường deoxyribose</text><text x="277" y="88" font-size="11">base nitrogen</text></g>
</svg>`;

const nuXoanKep = `<svg viewBox="0 0 360 302" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke-width="2.2"><line x1="80" y1="40" x2="80" y2="262"/><line x1="280" y1="40" x2="280" y2="262"/></g>
<g stroke="none"><circle cx="80" cy="50" r="5"/><circle cx="280" cy="50" r="5"/><circle cx="80" cy="90" r="5"/><circle cx="280" cy="90" r="5"/><circle cx="80" cy="130" r="5"/><circle cx="280" cy="130" r="5"/><circle cx="80" cy="170" r="5"/><circle cx="280" cy="170" r="5"/><circle cx="80" cy="210" r="5"/><circle cx="280" cy="210" r="5"/><circle cx="80" cy="250" r="5"/><circle cx="280" cy="250" r="5"/></g>
<g stroke-width="1.2" fill="currentColor" fill-opacity="0.12"><rect x="84" y="59" width="86" height="22" rx="4"/><rect x="190" y="59" width="86" height="22" rx="4"/><rect x="84" y="99" width="86" height="22" rx="4"/><rect x="190" y="99" width="86" height="22" rx="4"/><rect x="84" y="139" width="86" height="22" rx="4"/><rect x="190" y="139" width="86" height="22" rx="4"/><rect x="84" y="179" width="86" height="22" rx="4"/><rect x="190" y="179" width="86" height="22" rx="4"/><rect x="84" y="219" width="86" height="22" rx="4"/><rect x="190" y="219" width="86" height="22" rx="4"/></g>
<g stroke-width="1.3" stroke-dasharray="3 2"><line x1="172" y1="66" x2="188" y2="66"/><line x1="172" y1="74" x2="188" y2="74"/><line x1="172" y1="104" x2="188" y2="104"/><line x1="172" y1="110" x2="188" y2="110"/><line x1="172" y1="116" x2="188" y2="116"/><line x1="172" y1="146" x2="188" y2="146"/><line x1="172" y1="154" x2="188" y2="154"/><line x1="172" y1="184" x2="188" y2="184"/><line x1="172" y1="190" x2="188" y2="190"/><line x1="172" y1="196" x2="188" y2="196"/><line x1="172" y1="226" x2="188" y2="226"/><line x1="172" y1="234" x2="188" y2="234"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold" font-size="14"><text x="127" y="75">A</text><text x="233" y="75">T</text><text x="127" y="115">G</text><text x="233" y="115">C</text><text x="127" y="155">T</text><text x="233" y="155">A</text><text x="127" y="195">C</text><text x="233" y="195">G</text><text x="127" y="235">A</text><text x="233" y="235">T</text></g>
<g stroke="none" text-anchor="middle"><text x="80" y="16">mạch 1</text><text x="280" y="16">mạch 2</text><text x="80" y="33">5'</text><text x="280" y="33">3'</text><text x="80" y="279">3'</text><text x="280" y="279">5'</text></g>
<path d="M296 70 h6 v40 h-6" fill="none" stroke-width="1.1"/><text x="308" y="94" stroke="none" font-size="11">3,4 Å</text>
<text x="180" y="296" text-anchor="middle" stroke="none" font-size="11">A – T: 2 liên kết hydrogen; G – C: 3 liên kết hydrogen</text>
</svg>`;

export default {
  title: "Nucleic acid",
  goals: [
    r`Mô tả được cấu tạo của nucleotide và cấu trúc của DNA, RNA; nêu được chức năng của DNA và các loại RNA.`,
    r`Vận dụng được nguyên tắc bổ sung (A với T, G với C) để tính số nucleotide mỗi loại, chiều dài và số liên kết hydrogen của một đoạn DNA.`,
    r`Nêu được một số ứng dụng của hiểu biết về DNA trong đời sống: xác định huyết thống, pháp y, chẩn đoán bệnh.`,
  ],
  blocks: [
    { type: "heading", text: "Nucleotide: đơn phân của nucleic acid" },
    {
      type: "text",
      text: r`Có hai loại nucleic acid: DNA (deoxyribonucleic acid) và RNA (ribonucleic acid). Cả hai đều là đại phân tử cấu tạo theo nguyên tắc đa phân, đơn phân là nucleotide. Mỗi nucleotide gồm ba thành phần: một nhóm phosphate, một phân tử đường 5 carbon (pentose) và một base nitrogen.`,
    },
    {
      type: "figure",
      svg: nuNucleotide,
      caption: r`Cấu tạo một nucleotide của DNA. Bốn loại nucleotide của DNA chỉ khác nhau ở base nitrogen: A (adenine), T (thymine), G (guanine), C (cytosine).`,
    },
    {
      type: "text",
      text: r`Các nucleotide trong một mạch nối với nhau bằng liên kết phosphodiester (giữa nhóm phosphate của nucleotide này và đường của nucleotide kế tiếp), tạo chuỗi polynucleotide. Mỗi mạch có hai đầu khác nhau, kí hiệu đầu 5' và đầu 3'.`,
    },
    { type: "heading", text: "Cấu trúc của DNA" },
    {
      type: "text",
      text: r`Năm 1953, J. Watson và F. Crick công bố mô hình chuỗi xoắn kép của DNA, dựa trên ảnh nhiễu xạ tia X của R. Franklin và M. Wilkins cùng các số liệu phân tích thành phần base.`,
    },
    {
      type: "figure",
      svg: nuXoanKep,
      caption: r`Hai mạch DNA (vẽ duỗi thẳng) song song, ngược chiều nhau. Các base ở phía trong liên kết theo nguyên tắc bổ sung. Trong thực tế hai mạch xoắn quanh một trục.`,
    },
    {
      type: "list",
      items: [
        r`DNA gồm hai chuỗi polynucleotide song song và ngược chiều nhau (một mạch $5' \to 3'$, mạch kia $3' \to 5'$), xoắn đều quanh một trục theo chiều từ trái sang phải.`,
        r`Khung đường – phosphate ở phía ngoài; các base quay vào trong và liên kết với base của mạch kia bằng liên kết hydrogen.`,
        r`Đường kính chuỗi xoắn khoảng 20 Å; mỗi chu kì xoắn gồm 10 cặp nucleotide, dài 34 Å; hai cặp nucleotide kế tiếp cách nhau 3,4 Å.`,
      ],
    },
    {
      type: "key",
      title: "Nguyên tắc bổ sung",
      text: r`A của mạch này luôn liên kết với T của mạch kia bằng 2 liên kết hydrogen; G luôn liên kết với C bằng 3 liên kết hydrogen. Biết trình tự một mạch thì suy ra được trình tự mạch kia. Hệ quả trong một phân tử DNA mạch kép: $A = T$, $G = C$, nên $A + G = T + C$ và $\%A + \%G = 50\%$.`,
    },
    {
      type: "key",
      title: "Công thức cho một đoạn DNA mạch kép",
      text: r`Gọi $N$ là tổng số nucleotide. $N = 2A + 2G$. Chiều dài $L = \dfrac{N}{2} \cdot 3{,}4$ Å. Số liên kết hydrogen $H = 2A + 3G$. Số chu kì xoắn $= \dfrac{N}{20}$. Đổi đơn vị: $1$ nm $= 10$ Å, $1$ µm $= 10^4$ Å.`,
    },
    {
      type: "example",
      q: r`Một gene có $2000$ nucleotide, trong đó A chiếm $20\%$. Tính số nucleotide mỗi loại, chiều dài, số liên kết hydrogen và số chu kì xoắn của gene.`,
      steps: [
        r`$A = T = 20\% \cdot 2000 = 400$.`,
        r`$\%G = 50\% - 20\% = 30\%$, nên $G = C = 30\% \cdot 2000 = 600$.`,
        r`Chiều dài: $L = \dfrac{2000}{2} \cdot 3{,}4 = 3400$ Å.`,
        r`Liên kết hydrogen: $H = 2 \cdot 400 + 3 \cdot 600 = 800 + 1800 = 2600$.`,
        r`Số chu kì xoắn: $\dfrac{2000}{20} = 100$.`,
        r`Vậy $A = T = 400$, $G = C = 600$; $L = 3400$ Å; $H = 2600$; có 100 chu kì xoắn.`,
      ],
    },
    {
      type: "example",
      q: r`Một đoạn DNA có $2400$ nucleotide và $3100$ liên kết hydrogen. Tính số nucleotide mỗi loại.`,
      steps: [
        r`Ta có $N = 2A + 2G = 2400$ và $H = 2A + 3G = 3100$.`,
        r`Lấy $H - N$: $(2A + 3G) - (2A + 2G) = G$, nên $G = 3100 - 2400 = 700$.`,
        r`$A = \dfrac{N}{2} - G = 1200 - 700 = 500$.`,
        r`Vậy $A = T = 500$, $G = C = 700$. Kiểm tra: $2 \cdot 500 + 3 \cdot 700 = 3100$, đúng.`,
      ],
    },
    {
      type: "text",
      text: r`Chỉ với 4 loại nucleotide, một đoạn mạch dài $n$ nucleotide có thể có $4^n$ trình tự khác nhau. Phân tử DNA dài hàng triệu cặp nucleotide nên số trình tự khả dĩ gần như vô hạn. Vì vậy DNA vừa đa dạng (mỗi loài, mỗi người một trình tự riêng) vừa đặc thù.`,
    },
    { type: "heading", text: "Chức năng của DNA" },
    {
      type: "text",
      text: r`DNA mang, bảo quản và truyền đạt thông tin di truyền. Thông tin nằm ở trình tự các nucleotide: trình tự trên gene quy định trình tự amino acid của protein. DNA bền vì có rất nhiều liên kết hydrogen giữa hai mạch, nhưng mỗi liên kết lại yếu nên hai mạch dễ tách ra khi tái bản (nhân đôi) hoặc phiên mã. Nhờ nguyên tắc bổ sung, DNA được sao chép chính xác và truyền cho tế bào con.`,
    },
    { type: "heading", text: "RNA" },
    {
      type: "text",
      text: r`RNA thường chỉ có một mạch. Nucleotide của RNA có đường ribose (không phải deoxyribose) và base U (uracil) thay cho T; ba base còn lại là A, G, C. RNA được tổng hợp từ khuôn là một mạch của gene, theo nguyên tắc bổ sung.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại RNA", "Cấu trúc", "Chức năng"],
        rows: [
          ["mRNA (RNA thông tin)", "Mạch đơn, thẳng", "Mang thông tin từ gene đến ribosome để làm khuôn tổng hợp protein"],
          ["tRNA (RNA vận chuyển)", "Mạch đơn cuộn lại, có đoạn các base liên kết bổ sung; có bộ ba đối mã", "Vận chuyển amino acid đến ribosome"],
          ["rRNA (RNA ribosome)", "Mạch đơn, nhiều đoạn liên kết bổ sung", "Cùng protein cấu tạo nên ribosome"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ứng dụng: mỗi người có trình tự DNA riêng (trừ sinh đôi cùng trứng). Phân tích DNA giúp xác định huyết thống, tìm thủ phạm hoặc nhận dạng nạn nhân trong pháp y, chẩn đoán bệnh di truyền và phát hiện tác nhân gây bệnh như virus.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`$A = T$ và $G = C$ chỉ đúng với DNA mạch kép. RNA mạch đơn hoặc một mạch của DNA thì không nhất thiết.`,
        r`$\%A + \%G = 50\%$, không phải $\%A + \%T = 50\%$.`,
        r`Chiều dài tính theo số cặp nucleotide ($\dfrac{N}{2}$), không phải theo $N$.`,
        r`A – T có 2 liên kết hydrogen, G – C có 3. Đoạn DNA nhiều cặp G – C thì bền hơn, khó tách hai mạch hơn.`,
        r`Liên kết hydrogen nối hai mạch với nhau; liên kết phosphodiester nối các nucleotide trong cùng một mạch.`,
        r`RNA có ribose và U; DNA có deoxyribose và T.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Điểm khác nhau giữa nucleotide của RNA và nucleotide của DNA là`,
      options: [
        r`RNA có đường deoxyribose và base T.`,
        r`nucleotide của RNA không có nhóm phosphate.`,
        r`RNA có đường ribose và base U thay cho T.`,
        r`RNA có 5 loại base nitrogen.`,
      ],
      answer: 2,
      explain: r`Nucleotide của RNA có đường ribose (DNA có deoxyribose) và base U thay cho T. Cả hai đều có nhóm phosphate; RNA cũng chỉ có 4 loại base: A, U, G, C.`,
    },
    {
      kind: "choice",
      q: r`Một phân tử DNA mạch kép có số nucleotide loại A chiếm $30\%$. Số nucleotide loại G chiếm`,
      options: [r`$30\%$.`, r`$20\%$.`, r`$70\%$.`, r`$40\%$.`],
      answer: 1,
      explain: r`Trong DNA mạch kép $\%A + \%G = 50\%$, nên $\%G = 50\% - 30\% = 20\%$.`,
    },
    {
      kind: "tf",
      q: r`Một gene có $2400$ nucleotide, trong đó G chiếm $30\%$.`,
      statements: [
        {
          text: r`Gene có $720$ nucleotide loại C.`,
          answer: true,
          explain: r`$C = G = 30\% \cdot 2400 = 720$.`,
        },
        {
          text: r`Chiều dài của gene là $8160$ Å.`,
          answer: false,
          explain: r`$L = \dfrac{2400}{2} \cdot 3{,}4 = 4080$ Å. Con số $8160$ là do nhân cả $2400$ với $3{,}4$, quên chia 2.`,
        },
        {
          text: r`Gene có $3120$ liên kết hydrogen.`,
          answer: true,
          steps: [r`$\%A = 50\% - 30\% = 20\%$, nên $A = T = 480$; $G = C = 720$.`, r`$H = 2 \cdot 480 + 3 \cdot 720 = 960 + 2160 = 3120$. Nhận định đúng.`],
        },
        {
          text: r`Tỉ lệ $\dfrac{A + T}{G + C}$ của gene bằng $1$.`,
          answer: false,
          explain: r`$\dfrac{A + T}{G + C} = \dfrac{960}{1440} = \dfrac{2}{3}$, không bằng 1. Luôn bằng 1 là tỉ lệ $\dfrac{A + G}{T + C}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một gene dài $5100$ Å, có số nucleotide loại A chiếm $30\%$. Gene có bao nhiêu liên kết hydrogen?`,
      answer: "3600",
      steps: [
        r`Số cặp nucleotide: $\dfrac{5100}{3{,}4} = 1500$, nên $N = 3000$.`,
        r`$A = T = 30\% \cdot 3000 = 900$.`,
        r`$\%G = 50\% - 30\% = 20\%$, nên $G = C = 600$.`,
        r`$H = 2 \cdot 900 + 3 \cdot 600 = 1800 + 1800 = 3600$. Đáp số: $3600$.`,
      ],
    },
    {
      kind: "short",
      q: r`Với 4 loại nucleotide A, T, G, C, có thể tạo được tối đa bao nhiêu trình tự khác nhau cho một đoạn mạch đơn dài 6 nucleotide?`,
      answer: "4096",
      steps: [
        r`Mỗi vị trí có 4 lựa chọn.`,
        r`6 vị trí: $4^6$.`,
        r`$4^6 = 4096$. Đáp số: $4096$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Phân tích thành phần base (tính theo %) của ba mẫu nucleic acid, thu được bảng dưới. Kết luận nào phù hợp nhất?`,
      table: {
        head: ["Mẫu", "A", "T", "U", "G", "C"],
        rows: [
          ["Mẫu 1", "30", "30", "0", "20", "20"],
          ["Mẫu 2", "22", "0", "28", "30", "20"],
          ["Mẫu 3", "25", "33", "0", "24", "18"],
        ],
      },
      options: [
        r`Mẫu 2 là DNA mạch kép.`,
        r`Mẫu 3 là RNA.`,
        r`Mẫu 1 là DNA mạch đơn.`,
        r`Mẫu 1 là DNA mạch kép, mẫu 2 là RNA.`,
      ],
      answer: 3,
      steps: [
        r`Mẫu 2 có U, không có T: đó là RNA.`,
        r`Mẫu 1 và mẫu 3 có T, không có U: đó là DNA.`,
        r`Mẫu 1 có $A = T = 30$, $G = C = 20$: đúng nguyên tắc bổ sung, phù hợp với DNA mạch kép.`,
        r`Mẫu 3 có $A \ne T$, $G \ne C$: là DNA mạch đơn.`,
        r`Vậy kết luận phù hợp: mẫu 1 là DNA mạch kép, mẫu 2 là RNA.`,
      ],
    },
  ],
};
