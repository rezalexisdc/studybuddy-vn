// Sinh học 12, chương 1 (Di truyền phân tử): DNA và quá trình tái bản DNA.
const r = String.raw;

const dnaPairs = `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<line x1="44" y1="30" x2="316" y2="30" stroke-width="2.5"/>
<line x1="44" y1="120" x2="316" y2="120" stroke-width="2.5"/>
<g stroke="none" text-anchor="middle" font-size="12"><text x="24" y="34">5'</text><text x="336" y="34">3'</text><text x="24" y="124">3'</text><text x="336" y="124">5'</text></g>
<g stroke="none" text-anchor="middle" font-size="15" font-weight="bold">
<text x="70" y="50">A</text><text x="114" y="50">T</text><text x="158" y="50">G</text><text x="202" y="50">C</text><text x="246" y="50">G</text><text x="290" y="50">A</text>
<text x="70" y="111">T</text><text x="114" y="111">A</text><text x="158" y="111">C</text><text x="202" y="111">G</text><text x="246" y="111">C</text><text x="290" y="111">T</text>
</g>
<g stroke-width="1.5" stroke-dasharray="3 3">
<line x1="67" y1="57" x2="67" y2="95"/><line x1="73" y1="57" x2="73" y2="95"/>
<line x1="111" y1="57" x2="111" y2="95"/><line x1="117" y1="57" x2="117" y2="95"/>
<line x1="152" y1="57" x2="152" y2="95"/><line x1="158" y1="57" x2="158" y2="95"/><line x1="164" y1="57" x2="164" y2="95"/>
<line x1="196" y1="57" x2="196" y2="95"/><line x1="202" y1="57" x2="202" y2="95"/><line x1="208" y1="57" x2="208" y2="95"/>
<line x1="240" y1="57" x2="240" y2="95"/><line x1="246" y1="57" x2="246" y2="95"/><line x1="252" y1="57" x2="252" y2="95"/>
<line x1="287" y1="57" x2="287" y2="95"/><line x1="293" y1="57" x2="293" y2="95"/>
</g>
<text x="180" y="143" stroke="none" text-anchor="middle" font-size="11">Nét đứt: liên kết hydrogen (A-T: 2, G-C: 3)</text>
</svg>`;

const fork = `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g stroke-width="2.5" fill="none">
<polyline points="30,25 230,95 340,95"/>
<polyline points="30,175 230,105 340,105"/>
</g>
<g stroke-width="2" stroke-dasharray="6 3" fill="none">
<line x1="30" y1="37" x2="180" y2="89.5"/>
<line x1="185" y1="108.75" x2="134" y2="126.6"/>
<line x1="120" y1="131.5" x2="44" y2="158.1"/>
</g>
<g stroke="none">
<polygon points="185,91.25 176.1,92.4 178.8,84.8"/>
<polygon points="130,128 138.9,129.1 136.2,121.6"/>
<polygon points="40,159.5 48.9,160.6 46.2,153.1"/>
</g>
<circle cx="236" cy="100" r="9" fill="none" stroke-width="1.5"/>
<g stroke="none">
<text x="10" y="22">3'</text><text x="10" y="44">5'</text>
<text x="10" y="166">3'</text><text x="10" y="188">5'</text>
<text x="344" y="92">5'</text><text x="344" y="114">3'</text>
<text x="40" y="92">Mạch liên tục (ở trên)</text>
<text x="40" y="112">Các đoạn Okazaki (ở dưới)</text>
<text x="236" y="80" text-anchor="middle">helicase</text>
<text x="290" y="135" text-anchor="middle">Chiều tháo xoắn</text>
</g>
<line x1="250" y1="145" x2="322" y2="145" stroke-width="1.5"/>
<polygon points="330,145 321,141 321,149" stroke="none"/>
</svg>`;

export default {
  title: "DNA và quá trình tái bản DNA",
  goals: [
    r`Mô tả được cấu trúc của DNA và nguyên tắc bổ sung giữa hai mạch.`,
    r`Tính được số nucleotide từng loại, chiều dài và số liên kết hydrogen của một gene.`,
    r`Trình bày được các bước tái bản DNA, vai trò của từng enzyme, mạch liên tục và mạch gián đoạn.`,
    r`Tính được số phân tử DNA con và số nucleotide môi trường cung cấp sau $k$ lần tái bản.`,
  ],
  blocks: [
    { type: "heading", text: "Cấu trúc của DNA" },
    {
      type: "text",
      text: r`DNA là một đại phân tử cấu tạo từ nhiều đơn phân gọi là nucleotide. Mỗi nucleotide gồm ba phần: đường deoxyribose, nhóm phosphate và một trong bốn loại base: A (adenine), T (thymine), G (guanine), C (cytosine). Các nucleotide trên một mạch nối với nhau bằng liên kết phosphodiester, tạo thành chuỗi polynucleotide có chiều $5' \to 3'$.`,
    },
    {
      type: "text",
      text: r`Phân tử DNA gồm hai mạch polynucleotide xoắn quanh nhau và chạy ngược chiều nhau: mạch này $5' \to 3'$ thì mạch kia $3' \to 5'$. Hai mạch giữ lấy nhau bằng liên kết hydrogen giữa các base đứng đối diện.`,
    },
    {
      type: "key",
      title: "Nguyên tắc bổ sung",
      text: r`A của mạch này chỉ liên kết với T của mạch kia bằng 2 liên kết hydrogen. G chỉ liên kết với C bằng 3 liên kết hydrogen. Vì vậy trong một phân tử DNA mạch kép luôn có $A = T$ và $G = C$.`,
    },
    {
      type: "figure",
      svg: dnaPairs,
      caption: r`Một đoạn DNA mạch kép. Hai mạch ngược chiều nhau, các base bắt cặp theo nguyên tắc bổ sung.`,
    },
    {
      type: "text",
      text: r`Nhờ nguyên tắc bổ sung, chỉ cần biết trình tự một mạch là suy ra được mạch còn lại. Trình tự nucleotide chính là thông tin di truyền. DNA có chức năng mang, bảo quản và truyền đạt thông tin di truyền qua các thế hệ tế bào và cơ thể.`,
    },

    { type: "heading", text: "Các công thức đếm trên gene" },
    {
      type: "text",
      text: r`Đề thi rất hay cho một gene (một đoạn DNA mạch kép) rồi hỏi số nucleotide, chiều dài hoặc số liên kết hydrogen. Gọi $N$ là tổng số nucleotide của gene, $L$ là chiều dài, $H$ là số liên kết hydrogen. Mỗi cặp nucleotide dài $3{,}4$ Å dọc theo trục của phân tử.`,
    },
    {
      type: "key",
      title: "Ba công thức phải thuộc",
      text: r`Tổng số nucleotide: $N = 2A + 2G$, nên $A + G = \dfrac{N}{2}$ và $\%A + \%G = 50\%$. Chiều dài: $L = \dfrac{N}{2} \cdot 3{,}4$ (Å). Số liên kết hydrogen: $H = 2A + 3G$. Đổi đơn vị: $1$ nm $= 10$ Å.`,
    },
    {
      type: "list",
      items: [
        r`Chiều dài tính theo số cặp nucleotide ($\frac{N}{2}$), không phải theo $N$, vì hai mạch nằm song song.`,
        r`Từ $H = 2A + 3G$ và $N = 2A + 2G$ suy ra $G = H - N$. Công thức này giúp tính rất nhanh.`,
        r`Trên từng mạch đơn không bắt buộc $A = T$. Nếu gọi hai mạch là 1 và 2 thì $A_1 = T_2$, $T_1 = A_2$, $G_1 = C_2$, $C_1 = G_2$, và $A = A_1 + A_2$.`,
        r`Gene có tỉ lệ cặp G-C càng cao thì càng nhiều liên kết hydrogen, hai mạch càng khó tách nhau.`,
      ],
    },
    {
      type: "example",
      q: r`Một gene dài $4760$ Å và có $3640$ liên kết hydrogen. Tính số nucleotide từng loại của gene. Nếu gene này tái bản liên tiếp 3 lần thì môi trường cung cấp bao nhiêu nucleotide loại A?`,
      steps: [
        r`Số cặp nucleotide: $\dfrac{N}{2} = \dfrac{4760}{3{,}4} = 1400$, nên $N = 2800$.`,
        r`Ta có hệ: $A + G = 1400$ và $2A + 3G = 3640$.`,
        r`Lấy phương trình sau trừ hai lần phương trình đầu: $G = 3640 - 2800 = 840$.`,
        r`Suy ra $A = 1400 - 840 = 560$. Vậy $A = T = 560$, $G = C = 840$.`,
        r`Sau 3 lần tái bản có $2^3 = 8$ gene, trong đó phần nguyên liệu của 1 gene là có sẵn từ đầu.`,
        r`Số A môi trường cung cấp: $560 \cdot (2^3 - 1) = 560 \cdot 7 = 3920$.`,
      ],
    },

    { type: "heading", text: "Quá trình tái bản DNA" },
    {
      type: "text",
      text: r`Tái bản là quá trình tạo ra hai phân tử DNA con giống hệt phân tử DNA mẹ. Nó diễn ra trước khi tế bào phân chia (ở tế bào nhân thực là pha S của kì trung gian), nhờ đó mỗi tế bào con nhận đủ một bộ thông tin di truyền.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1, tháo xoắn: enzyme helicase cắt các liên kết hydrogen, tách hai mạch của DNA mẹ, tạo ra chạc tái bản hình chữ Y. Cả hai mạch đều được dùng làm khuôn.`,
        r`Bước 2, tổng hợp mạch mới: enzyme tạo một đoạn mồi RNA ngắn, sau đó DNA polymerase gắn các nucleotide tự do vào đầu $3'$ của mạch đang kéo dài theo nguyên tắc bổ sung với mạch khuôn (A với T, G với C).`,
        r`Bước 3, hoàn thiện: đoạn mồi được thay bằng DNA, enzyme ligase nối các đoạn DNA rời thành mạch liền. Mỗi mạch mới xoắn lại với mạch khuôn của nó thành một phân tử DNA con.`,
      ],
    },
    {
      type: "text",
      text: r`DNA polymerase chỉ nối thêm nucleotide vào đầu $3'$, nên mạch mới luôn dài ra theo chiều $5' \to 3'$. Hai mạch khuôn lại ngược chiều nhau. Vì thế ở mỗi chạc tái bản, một mạch mới được tổng hợp liên tục theo chiều tháo xoắn, còn mạch kia phải tổng hợp ngắt quãng thành từng đoạn ngắn gọi là đoạn Okazaki, ngược với chiều tháo xoắn.`,
    },
    {
      type: "figure",
      svg: fork,
      caption: r`Một chạc tái bản. Nét liền là hai mạch khuôn của DNA mẹ, nét đứt là mạch mới, mũi tên chỉ chiều kéo dài ($5' \to 3'$). Trên mạch khuôn $3' \to 5'$, mạch mới được tổng hợp liên tục. Trên mạch khuôn $5' \to 3'$, mạch mới gồm các đoạn Okazaki.`,
    },
    {
      type: "table",
      table: {
        head: ["Enzyme", "Việc làm trong tái bản"],
        rows: [
          ["Helicase", "Tách hai mạch của DNA mẹ (cắt liên kết hydrogen)"],
          ["Enzyme tổng hợp mồi", "Tạo đoạn mồi RNA ngắn để bắt đầu mạch mới"],
          ["DNA polymerase", r`Lắp nucleotide theo nguyên tắc bổ sung, kéo dài mạch mới theo chiều $5' \to 3'$`],
          ["Ligase", "Nối các đoạn Okazaki thành mạch liền"],
        ],
      },
    },
    {
      type: "key",
      title: "Hai nguyên tắc của tái bản",
      text: r`Nguyên tắc bổ sung: nucleotide của mạch mới bắt cặp với nucleotide của mạch khuôn (A với T, G với C). Nguyên tắc bán bảo toàn: mỗi phân tử DNA con có một mạch cũ của DNA mẹ và một mạch mới tổng hợp. Nhờ hai nguyên tắc này, hai DNA con giống nhau và giống DNA mẹ.`,
    },
    {
      type: "text",
      text: r`DNA vòng của vi khuẩn thường chỉ có một điểm khởi đầu tái bản. DNA của sinh vật nhân thực rất dài nên có nhiều điểm khởi đầu cùng hoạt động, giúp rút ngắn thời gian tái bản.`,
    },

    { type: "heading", text: "Đếm sau k lần tái bản" },
    {
      type: "text",
      text: r`Mỗi lần tái bản, số phân tử DNA tăng gấp đôi. Hai mạch của phân tử DNA ban đầu không mất đi: chúng nằm trong hai phân tử DNA con khác nhau, dù tái bản bao nhiêu lần.`,
    },
    {
      type: "key",
      title: "Một phân tử DNA tái bản k lần liên tiếp",
      text: r`Số DNA con: $2^k$. Số DNA con còn chứa mạch cũ: $2$. Số DNA con có cả hai mạch mới: $2^k - 2$. Số nucleotide môi trường cung cấp: $N \cdot (2^k - 1)$; riêng từng loại: $A_{mt} = T_{mt} = A \cdot (2^k - 1)$, $G_{mt} = C_{mt} = G \cdot (2^k - 1)$. Nếu ban đầu có $a$ phân tử thì nhân mọi kết quả với $a$.`,
    },
    {
      type: "example",
      q: r`Một phân tử DNA của vi khuẩn chỉ chứa nitrogen nặng $\mathrm{^{15}N}$ được chuyển sang môi trường chỉ có $\mathrm{^{14}N}$ và tái bản liên tiếp 4 lần. Trong các phân tử DNA con, có bao nhiêu phân tử chỉ chứa $\mathrm{^{14}N}$? Phân tử còn chứa $\mathrm{^{15}N}$ chiếm bao nhiêu phần trăm?`,
      steps: [
        r`Sau 4 lần tái bản có $2^4 = 16$ phân tử DNA con.`,
        r`Mọi mạch mới đều lấy nguyên liệu từ môi trường nên chỉ chứa $\mathrm{^{14}N}$. Chỉ hai mạch ban đầu chứa $\mathrm{^{15}N}$.`,
        r`Theo nguyên tắc bán bảo toàn, hai mạch $\mathrm{^{15}N}$ nằm trong 2 phân tử khác nhau. Mỗi phân tử này có một mạch $\mathrm{^{15}N}$ và một mạch $\mathrm{^{14}N}$.`,
        r`Số phân tử chỉ chứa $\mathrm{^{14}N}$: $16 - 2 = 14$.`,
        r`Tỉ lệ phân tử còn chứa $\mathrm{^{15}N}$: $\dfrac{2}{16} = 12{,}5\%$. Không còn phân tử nào chỉ chứa $\mathrm{^{15}N}$.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Viết ngược số liên kết hydrogen: đúng là $H = 2A + 3G$ (A-T có 2, G-C có 3), không phải $3A + 2G$.`,
        r`Tính chiều dài bằng $N \cdot 3{,}4$. Phải dùng số cặp: $L = \frac{N}{2} \cdot 3{,}4$ Å.`,
        r`Nhầm số nucleotide môi trường cung cấp ($N \cdot (2^k - 1)$) với tổng số nucleotide trong tất cả DNA con ($N \cdot 2^k$).`,
        r`Cho rằng mạch gián đoạn được tổng hợp theo chiều $3' \to 5'$. Sai: từng đoạn Okazaki vẫn được tổng hợp theo chiều $5' \to 3'$, chỉ là ngược với chiều tháo xoắn.`,
        r`Trong đề thi, dạng này thường nằm ở phần trả lời ngắn (tính $H$, $N$, số nucleotide môi trường cung cấp) và ở câu đúng/sai về thí nghiệm $\mathrm{^{15}N}$, $\mathrm{^{14}N}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một mạch của đoạn DNA có trình tự $5'$-ATGCCGTT-$3'$. Trình tự của mạch bổ sung với nó là`,
      options: [r`$3'$-ATGCCGTT-$5'$.`, r`$5'$-TACGGCAA-$3'$.`, r`$3'$-TACGGCAA-$5'$.`, r`$3'$-UACGGCAA-$5'$.`],
      answer: 2,
      explain: r`Hai mạch ngược chiều nhau và bắt cặp A với T, G với C. Đối diện đầu $5'$ là đầu $3'$ của mạch kia, nên mạch bổ sung là $3'$-TACGGCAA-$5'$. Phương án có U là sai vì DNA không có uracil; phương án $5'$-TACGGCAA-$3'$ sai chiều.`,
    },
    {
      kind: "choice",
      q: r`Trong tái bản DNA, enzyme nối các đoạn Okazaki lại với nhau thành mạch liền là`,
      options: [r`ligase.`, r`helicase.`, r`DNA polymerase.`, r`RNA polymerase.`],
      answer: 0,
      explain: r`Ligase tạo liên kết nối các đoạn DNA rời. Helicase tách hai mạch, DNA polymerase kéo dài mạch mới, còn RNA polymerase là enzyme của quá trình phiên mã.`,
    },
    {
      kind: "tf",
      q: r`Một đoạn DNA mạch kép có $1800$ cặp nucleotide, trong đó G chiếm $30\%$ tổng số nucleotide.`,
      statements: [
        {
          text: r`Đoạn DNA này có $720$ nucleotide loại T.`,
          answer: true,
          steps: [
            r`$N = 1800 \cdot 2 = 3600$.`,
            r`$G = C = 30\% \cdot 3600 = 1080$.`,
            r`$A = T = \dfrac{3600}{2} - 1080 = 720$.`,
          ],
        },
        {
          text: r`Đoạn DNA này có $4320$ liên kết hydrogen.`,
          answer: false,
          steps: [
            r`$A = 720$, $G = 1080$.`,
            r`$H = 2A + 3G = 2 \cdot 720 + 3 \cdot 1080 = 1440 + 3240$.`,
            r`$H = 4680$. Con số $4320$ là do tính nhầm thành $3A + 2G$.`,
          ],
        },
        {
          text: r`Khi đoạn DNA này tái bản liên tiếp 2 lần, môi trường cung cấp $14\,400$ nucleotide.`,
          answer: false,
          steps: [
            r`Sau 2 lần tái bản có $2^2 = 4$ đoạn DNA, tổng cộng $4 \cdot 3600 = 14\,400$ nucleotide.`,
            r`Trong đó $3600$ nucleotide của đoạn ban đầu là có sẵn.`,
            r`Môi trường chỉ cung cấp $3600 \cdot (2^2 - 1) = 10\,800$ nucleotide.`,
          ],
        },
        {
          text: r`Đoạn DNA này dài $612$ nm.`,
          answer: true,
          explain: r`$L = 1800 \cdot 3{,}4 = 6120$ Å. Vì $1$ nm $= 10$ Å nên $L = 612$ nm.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một gene dài $408$ nm và có $3100$ liên kết hydrogen. Gene này có bao nhiêu nucleotide loại G?`,
      answer: "700",
      steps: [
        r`Đổi đơn vị: $408$ nm $= 4080$ Å.`,
        r`Số cặp nucleotide: $\dfrac{4080}{3{,}4} = 1200$, nên $N = 2400$.`,
        r`$H = 2A + 3G = (2A + 2G) + G = N + G$.`,
        r`$G = H - N = 3100 - 2400 = 700$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một gene có $400$ nucleotide loại A. Sau một số lần tái bản liên tiếp, môi trường đã cung cấp cho gene này tổng cộng $12\,400$ nucleotide loại A. Gene đã tái bản bao nhiêu lần?`,
      answer: "5",
      steps: [
        r`Số A môi trường cung cấp sau $k$ lần tái bản: $A \cdot (2^k - 1)$.`,
        r`$400 \cdot (2^k - 1) = 12\,400$, nên $2^k - 1 = 31$.`,
        r`$2^k = 32 = 2^5$.`,
        r`Vậy gene đã tái bản 5 lần.`,
      ],
    },
    {
      kind: "short",
      q: r`Có 8 phân tử DNA chỉ chứa $\mathrm{^{15}N}$ được chuyển sang môi trường chỉ có $\mathrm{^{14}N}$. Mỗi phân tử tái bản liên tiếp 3 lần. Trong tổng số phân tử DNA con tạo ra, có bao nhiêu phân tử chỉ chứa $\mathrm{^{14}N}$?`,
      answer: "48",
      steps: [
        r`Mỗi phân tử ban đầu cho $2^3 = 8$ phân tử con, nên tổng số là $8 \cdot 8 = 64$ phân tử.`,
        r`8 phân tử ban đầu có $8 \cdot 2 = 16$ mạch chứa $\mathrm{^{15}N}$.`,
        r`Theo nguyên tắc bán bảo toàn, 16 mạch này nằm trong 16 phân tử con khác nhau.`,
        r`Số phân tử chỉ chứa $\mathrm{^{14}N}$: $64 - 16 = 48$.`,
      ],
    },
  ],
};
