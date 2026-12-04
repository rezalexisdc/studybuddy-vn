// Hóa học 11, chương 2: Đơn chất nitrogen (trạng thái tự nhiên, cấu tạo, tính chất, ứng dụng, sự cố định nitrogen).
const r = String.raw;

export default {
  title: "Đơn chất nitrogen",
  goals: [
    r`Nêu được trạng thái tự nhiên, tính chất vật lí và ứng dụng của nitrogen.`,
    r`Giải thích được vì sao nitrogen kém hoạt động ở nhiệt độ thường.`,
    r`Viết được phản ứng thể hiện tính oxi hóa và tính khử của nitrogen, tính được lượng chất trong các phản ứng đó.`,
  ],
  blocks: [
    { type: "heading", text: "Trạng thái tự nhiên và tính chất vật lí" },
    {
      type: "text",
      text: r`Nitrogen (N, Z = 7) ở chu kì 2, nhóm VA. Trong tự nhiên, nitrogen tồn tại ở dạng đơn chất $\mathrm{N_2}$, chiếm khoảng 78% thể tích không khí. Ở dạng hợp chất, nitrogen có trong protein, nucleic acid của cơ thể sống và trong một số khoáng chất như sodium nitrate.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{N_2}$ là chất khí không màu, không mùi, không vị, nhẹ hơn không khí một chút ($M = 28$).`,
        r`$\mathrm{N_2}$ tan rất ít trong nước.`,
        r`$\mathrm{N_2}$ hóa lỏng ở khoảng $-196$ °C. Nitrogen lỏng rất lạnh nên được dùng để làm lạnh nhanh và bảo quản mẫu sinh học.`,
      ],
    },
    { type: "heading", text: "Cấu tạo phân tử" },
    {
      type: "key",
      title: "Liên kết ba bền vững",
      text: r`Hai nguyên tử N liên kết với nhau bằng liên kết ba: $\mathrm{N \equiv N}$. Năng lượng liên kết rất lớn (khoảng 945 kJ/mol), nên phân tử $\mathrm{N_2}$ rất bền. Ở nhiệt độ thường, nitrogen khá trơ về mặt hóa học. Khi đun nóng, nitrogen phản ứng được với một số chất.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 124" font-family="sans-serif" font-size="13"><line x1="20" y1="60" x2="300" y2="60" stroke="currentColor" stroke-width="1.5"/><g fill="currentColor" text-anchor="middle"><circle cx="40" cy="60" r="4"/><circle cx="110" cy="60" r="4"/><circle cx="180" cy="60" r="4"/><circle cx="240" cy="60" r="4"/><circle cx="290" cy="60" r="4"/><text x="40" y="44" font-weight="bold">−3</text><text x="110" y="44" font-weight="bold">0</text><text x="180" y="44" font-weight="bold">+2</text><text x="240" y="44" font-weight="bold">+4</text><text x="290" y="44" font-weight="bold">+5</text><text x="40" y="84">NH₃</text><text x="110" y="84">N₂</text><text x="180" y="84">NO</text><text x="240" y="84">NO₂</text><text x="290" y="84">HNO₃</text><text x="70" y="116">tính oxi hóa</text><text x="200" y="116">tính khử</text></g><path d="M100 98 L40 98" stroke="currentColor" stroke-width="1.5"/><path d="M34 98 L42 94 L42 102 Z" fill="currentColor"/><path d="M120 98 L280 98" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M286 98 L278 94 L278 102 Z" fill="currentColor"/></svg>`,
      caption: "Một số số oxi hóa của nitrogen. N₂ ở số oxi hóa 0 nên vừa có tính oxi hóa, vừa có tính khử.",
    },
    { type: "heading", text: "Tính chất hóa học" },
    {
      type: "text",
      text: r`Số oxi hóa 0 của N trong $\mathrm{N_2}$ nằm giữa $-3$ và $+5$. Vì vậy nitrogen vừa có tính oxi hóa, vừa có tính khử. Tính oxi hóa thể hiện rõ hơn.`,
    },
    {
      type: "list",
      items: [
        r`Tác dụng với hydrogen (tính oxi hóa): $\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}$, cần nhiệt độ cao, áp suất cao và xúc tác sắt. Đây là phản ứng tổng hợp ammonia trong công nghiệp.`,
        r`Tác dụng với một số kim loại hoạt động (tính oxi hóa): $\mathrm{3Mg + N_2 \to Mg_3N_2}$ khi đun nóng. Số oxi hóa của N giảm từ 0 xuống $-3$.`,
        r`Tác dụng với oxygen (tính khử): $\mathrm{N_2 + O_2 \rightleftharpoons 2NO}$, chỉ xảy ra ở nhiệt độ rất cao (khoảng 3000 °C) hoặc khi có tia lửa điện. Số oxi hóa của N tăng từ 0 lên $+2$.`,
        r`Khí $\mathrm{NO}$ không màu, gặp oxygen trong không khí bị oxi hóa ngay thành khí $\mathrm{NO_2}$ màu nâu đỏ: $\mathrm{2NO + O_2 \to 2NO_2}$.`,
      ],
    },
    { type: "heading", text: "Sự cố định nitrogen và ứng dụng" },
    {
      type: "text",
      text: r`Cây không hấp thụ được $\mathrm{N_2}$ trong không khí. Cố định nitrogen là chuyển $\mathrm{N_2}$ thành hợp chất mà cây dùng được. Trong tự nhiên, sấm sét tạo ra $\mathrm{NO}$, rồi thành $\mathrm{NO_2}$ và cuối cùng là ion nitrate theo nước mưa xuống đất. Vi khuẩn ở nốt sần rễ cây họ đậu cũng cố định được nitrogen. Trong công nghiệp, con người cố định nitrogen bằng cách tổng hợp ammonia.`,
    },
    {
      type: "list",
      items: [
        r`Tổng hợp ammonia, từ đó sản xuất phân đạm và nitric acid.`,
        r`Bơm vào bao bì thực phẩm để đẩy oxygen ra, giữ thực phẩm lâu hỏng.`,
        r`Nitrogen lỏng dùng để bảo quản máu, tế bào và các mẫu sinh học khác.`,
        r`Trong công nghiệp, nitrogen được sản xuất bằng cách chưng cất phân đoạn không khí lỏng.`,
      ],
    },
    {
      type: "example",
      q: r`Cho 4,958 L khí $\mathrm{N_2}$ (đo ở điều kiện chuẩn) phản ứng với lượng dư khí $\mathrm{H_2}$ (nhiệt độ, áp suất, xúc tác thích hợp). Hiệu suất phản ứng là 25%. Tính khối lượng $\mathrm{NH_3}$ thu được. Cho N = 14; H = 1; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      steps: [
        r`Số mol $\mathrm{N_2}$: $4{,}958 : 24{,}79 = 0{,}2$ mol.`,
        r`$\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}$: theo lí thuyết $n_{\mathrm{NH_3}} = 2 \cdot 0{,}2 = 0{,}4$ mol.`,
        r`Hiệu suất 25%: $n_{\mathrm{NH_3}} = 0{,}4 \cdot 0{,}25 = 0{,}1$ mol.`,
        r`Khối lượng: $0{,}1 \cdot 17 = 1{,}7$ g.`,
      ],
    },
    {
      type: "example",
      q: r`Đốt nóng 3,6 g magnesium trong khí nitrogen dư, phản ứng xảy ra hoàn toàn. Tính khối lượng magnesium nitride thu được. Cho N = 14; Mg = 24.`,
      steps: [
        r`Số mol Mg: $3{,}6 : 24 = 0{,}15$ mol.`,
        r`$\mathrm{3Mg + N_2 \to Mg_3N_2}$, nên $n_{\mathrm{Mg_3N_2}} = 0{,}15 : 3 = 0{,}05$ mol.`,
        r`$M_{\mathrm{Mg_3N_2}} = 3 \cdot 24 + 2 \cdot 14 = 100$ g/mol.`,
        r`Khối lượng: $0{,}05 \cdot 100 = 5$ g.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở nhiệt độ thường, nitrogen khá trơ về mặt hóa học vì`,
      options: [
        r`nitrogen có độ âm điện nhỏ.`,
        r`phân tử $\mathrm{N_2}$ có liên kết ba rất bền.`,
        r`nitrogen là chất khí nhẹ hơn không khí.`,
        r`nitrogen tan rất ít trong nước.`,
      ],
      answer: 1,
      explain: r`Liên kết ba $\mathrm{N \equiv N}$ có năng lượng rất lớn (khoảng 945 kJ/mol). Muốn phản ứng phải phá liên kết này, nên ở nhiệt độ thường nitrogen hầu như không phản ứng. Nitrogen có độ âm điện khá lớn chứ không nhỏ.`,
    },
    {
      kind: "choice",
      q: r`Trong phản ứng $\mathrm{N_2 + O_2 \rightleftharpoons 2NO}$ (tia lửa điện), nitrogen đóng vai trò`,
      options: [
        r`chất oxi hóa.`,
        r`vừa là chất oxi hóa, vừa là chất khử.`,
        r`chất khử.`,
        r`không phải chất oxi hóa, cũng không phải chất khử.`,
      ],
      answer: 2,
      explain: r`Số oxi hóa của N tăng từ 0 (trong $\mathrm{N_2}$) lên $+2$ (trong $\mathrm{NO}$). Chất có số oxi hóa tăng là chất khử.`,
    },
    {
      kind: "tf",
      q: r`Các phát biểu sau về nitrogen.`,
      statements: [
        {
          text: r`Khí nitrogen chiếm khoảng 78% thể tích không khí.`,
          answer: true,
          explain: r`Không khí chứa khoảng 78% nitrogen và 21% oxygen về thể tích, còn lại là argon, carbon dioxide và các khí khác.`,
        },
        {
          text: r`Nitrogen tan nhiều trong nước.`,
          answer: false,
          explain: r`Phân tử $\mathrm{N_2}$ không phân cực, nên nitrogen tan rất ít trong nước.`,
        },
        {
          text: r`Trong phản ứng tổng hợp ammonia, nitrogen là chất oxi hóa.`,
          answer: true,
          explain: r`Trong $\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}$, số oxi hóa của N giảm từ 0 xuống $-3$. Chất có số oxi hóa giảm là chất oxi hóa.`,
        },
        {
          text: r`Trong phản ứng $\mathrm{3Mg + N_2 \to Mg_3N_2}$, số oxi hóa của N tăng từ 0 lên $+3$.`,
          answer: false,
          explain: r`Trong $\mathrm{Mg_3N_2}$, Mg có số oxi hóa $+2$, nên N có số oxi hóa $-3$. Số oxi hóa của N giảm từ 0 xuống $-3$, không phải tăng lên $+3$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một phòng thí nghiệm cần điều chế 6,8 g $\mathrm{NH_3}$ từ $\mathrm{N_2}$ và $\mathrm{H_2}$ dư. Hiệu suất phản ứng là 20%. Cần bao nhiêu lít khí $\mathrm{N_2}$ (đo ở điều kiện chuẩn)? (Làm tròn kết quả đến hàng phần mười.) Cho N = 14; H = 1; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      answer: "24,8",
      steps: [
        r`Số mol $\mathrm{NH_3}$ cần: $6{,}8 : 17 = 0{,}4$ mol.`,
        r`$\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}$: nếu hiệu suất 100% thì cần $0{,}4 : 2 = 0{,}2$ mol $\mathrm{N_2}$.`,
        r`Hiệu suất chỉ 20% nên cần $0{,}2 : 0{,}2 = 1$ mol $\mathrm{N_2}$.`,
        r`Thể tích: $1 \cdot 24{,}79 = 24{,}79$ L.`,
        r`Làm tròn đến hàng phần mười: $V \approx 24{,}8$ L.`,
      ],
    },
    {
      kind: "short",
      q: r`Coi không khí chứa 78% nitrogen về thể tích. Cần bao nhiêu lít không khí (đo ở điều kiện chuẩn) để có 0,5 mol $\mathrm{N_2}$? (Làm tròn kết quả đến hàng phần mười.) Ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      answer: "15,9",
      steps: [
        r`Thể tích $\mathrm{N_2}$: $0{,}5 \cdot 24{,}79 = 12{,}395$ L.`,
        r`$\mathrm{N_2}$ chiếm 78% thể tích không khí, nên $V_{\text{kk}} = 12{,}395 : 0{,}78$.`,
        r`$V_{\text{kk}} \approx 15{,}891$ L.`,
        r`Làm tròn đến hàng phần mười: $V_{\text{kk}} \approx 15{,}9$ L.`,
      ],
    },
  ],
};
