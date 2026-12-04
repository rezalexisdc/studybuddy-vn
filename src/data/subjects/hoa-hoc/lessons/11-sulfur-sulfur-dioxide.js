// Hóa học 11, chương 2: Sulfur (tự nhiên, tính chất, ứng dụng) và sulfur dioxide (tính chất, ứng dụng, tác hại, mưa acid).
const r = String.raw;

export default {
  title: "Sulfur và sulfur dioxide",
  goals: [
    r`Nêu được trạng thái tự nhiên, tính chất vật lí và ứng dụng của sulfur.`,
    r`Giải thích được vì sao sulfur và sulfur dioxide vừa có tính oxi hóa, vừa có tính khử, viết được phản ứng minh họa.`,
    r`Nêu được ứng dụng, nguồn phát thải và tác hại của sulfur dioxide.`,
  ],
  blocks: [
    { type: "heading", text: "Sulfur" },
    {
      type: "text",
      text: r`Sulfur (S, Z = 16) ở chu kì 3, nhóm VIA. Trong tự nhiên, sulfur có ở dạng đơn chất quanh các miệng núi lửa, và ở dạng hợp chất trong quặng như pyrite ($\mathrm{FeS_2}$), thạch cao ($\mathrm{CaSO_4 \cdot 2H_2O}$), trong protein của cơ thể sống.`,
    },
    {
      type: "list",
      items: [
        r`Sulfur là chất rắn màu vàng, giòn, không tan trong nước.`,
        r`Sulfur có hai dạng thù hình thường gặp: sulfur tà phương và sulfur đơn tà.`,
      ],
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 124" font-family="sans-serif" font-size="13"><line x1="20" y1="60" x2="300" y2="60" stroke="currentColor" stroke-width="1.5"/><g fill="currentColor" text-anchor="middle"><circle cx="45" cy="60" r="4"/><circle cx="125" cy="60" r="4"/><circle cx="205" cy="60" r="4"/><circle cx="280" cy="60" r="4"/><text x="45" y="44" font-weight="bold">−2</text><text x="125" y="44" font-weight="bold">0</text><text x="205" y="44" font-weight="bold">+4</text><text x="280" y="44" font-weight="bold">+6</text><text x="45" y="84">H₂S</text><text x="125" y="84">S</text><text x="205" y="84">SO₂</text><text x="280" y="84">H₂SO₄</text><text x="165" y="116">S và SO₂ ở mức giữa: vừa oxi hóa, vừa khử</text></g></svg>`,
      caption: "Các số oxi hóa thường gặp của sulfur.",
    },
    {
      type: "key",
      title: "Sulfur vừa có tính oxi hóa, vừa có tính khử",
      text: r`Số oxi hóa 0 của S nằm giữa $-2$ và $+6$. Khi tác dụng với kim loại và hydrogen, S nhận electron (tính oxi hóa). Khi tác dụng với oxygen, S nhường electron (tính khử).`,
    },
    {
      type: "list",
      items: [
        r`Với kim loại (đun nóng): $\mathrm{Fe + S \to FeS}$. Riêng thủy ngân phản ứng ngay ở nhiệt độ thường: $\mathrm{Hg + S \to HgS}$. Vì vậy khi làm vỡ nhiệt kế thủy ngân, ta rắc bột sulfur lên chỗ thủy ngân rơi để thu gom.`,
        r`Với hydrogen (đun nóng): $\mathrm{H_2 + S \to H_2S}$.`,
        r`Với oxygen: $\mathrm{S + O_2 \to SO_2}$. Sulfur cháy với ngọn lửa màu xanh nhạt. Số oxi hóa của S tăng từ 0 lên $+4$.`,
      ],
    },
    {
      type: "text",
      text: r`Phần lớn sulfur khai thác được dùng để sản xuất sulfuric acid. Sulfur còn dùng để lưu hóa cao su (làm cao su bền và đàn hồi hơn), sản xuất diêm, thuốc trừ nấm, thuốc chữa bệnh ngoài da.`,
    },
    { type: "heading", text: "Sulfur dioxide" },
    {
      type: "text",
      text: r`Sulfur dioxide $\mathrm{SO_2}$ là chất khí không màu, mùi hắc, độc, nặng hơn không khí ($M = 64$) và tan nhiều trong nước.`,
    },
    {
      type: "list",
      items: [
        r`Là acidic oxide: $\mathrm{SO_2 + H_2O \rightleftharpoons H_2SO_3}$; tác dụng với dung dịch base: $\mathrm{SO_2 + 2NaOH \to Na_2SO_3 + H_2O}$.`,
        r`Tính khử (S từ $+4$ lên $+6$): $\mathrm{SO_2 + Br_2 + 2H_2O \to H_2SO_4 + 2HBr}$. Khí $\mathrm{SO_2}$ làm mất màu nước bromine. $\mathrm{SO_2}$ cũng làm mất màu dung dịch thuốc tím $\mathrm{KMnO_4}$.`,
        r`Tính khử với oxygen: $\mathrm{2SO_2 + O_2 \rightleftharpoons 2SO_3}$ (xúc tác $\mathrm{V_2O_5}$, khoảng 450 °C). Đây là một giai đoạn sản xuất sulfuric acid.`,
        r`Tính oxi hóa (S từ $+4$ xuống 0): $\mathrm{SO_2 + 2H_2S \to 3S + 2H_2O}$, tạo chất rắn màu vàng.`,
      ],
    },
    {
      type: "key",
      title: "Ứng dụng và tác hại",
      text: r`$\mathrm{SO_2}$ dùng để sản xuất sulfuric acid, tẩy trắng bột giấy, và với lượng nhỏ được phép dùng làm chất chống nấm mốc cho một số thực phẩm. $\mathrm{SO_2}$ sinh ra khi đốt than đá, dầu mỏ có lẫn sulfur, khi luyện quặng sulfide và từ núi lửa. Khí này gây hại cho đường hô hấp và là một nguyên nhân chính gây mưa acid.`,
    },
    {
      type: "example",
      q: r`Một nhà máy đốt 1 tấn than đá có chứa 2% sulfur về khối lượng. Coi toàn bộ sulfur cháy thành $\mathrm{SO_2}$. Tính khối lượng $\mathrm{SO_2}$ thải ra. Cho O = 16; S = 32.`,
      steps: [
        r`Khối lượng sulfur: $1000 \cdot 2\% = 20$ kg.`,
        r`$\mathrm{S + O_2 \to SO_2}$: 32 kg S tạo 64 kg $\mathrm{SO_2}$.`,
        r`Khối lượng $\mathrm{SO_2}$: $20 \cdot \dfrac{64}{32} = 40$ kg.`,
        r`Vậy mỗi tấn than này thải ra 40 kg $\mathrm{SO_2}$ nếu không được xử lí.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi làm vỡ nhiệt kế thủy ngân, chất bột nào sau đây được dùng để rắc lên thủy ngân rơi vãi rồi thu gom?`,
      options: [r`Bột than.`, r`Bột sắt.`, r`Bột sulfur.`, r`Cát.`],
      answer: 2,
      explain: r`Sulfur phản ứng với thủy ngân ngay ở nhiệt độ thường: $\mathrm{Hg + S \to HgS}$. Chất rắn $\mathrm{HgS}$ không bay hơi nên dễ thu gom, tránh hít phải hơi thủy ngân độc.`,
    },
    {
      kind: "choice",
      q: r`Trong phản ứng nào sau đây, $\mathrm{SO_2}$ đóng vai trò chất oxi hóa?`,
      options: [
        r`$\mathrm{SO_2 + 2H_2S \to 3S + 2H_2O}$.`,
        r`$\mathrm{SO_2 + Br_2 + 2H_2O \to H_2SO_4 + 2HBr}$.`,
        r`$\mathrm{2SO_2 + O_2 \rightleftharpoons 2SO_3}$.`,
        r`$\mathrm{SO_2 + 2NaOH \to Na_2SO_3 + H_2O}$.`,
      ],
      answer: 0,
      explain: r`Trong phản ứng với $\mathrm{H_2S}$, số oxi hóa của S trong $\mathrm{SO_2}$ giảm từ $+4$ xuống 0, nên $\mathrm{SO_2}$ là chất oxi hóa. Với $\mathrm{Br_2}$ và $\mathrm{O_2}$, $\mathrm{SO_2}$ là chất khử. Phản ứng với $\mathrm{NaOH}$ không thay đổi số oxi hóa.`,
    },
    {
      kind: "tf",
      q: r`Các phát biểu sau về sulfur và sulfur dioxide.`,
      statements: [
        {
          text: r`Dẫn khí $\mathrm{SO_2}$ vào nước bromine thì màu của nước bromine nhạt dần rồi mất.`,
          answer: true,
          explain: r`$\mathrm{SO_2 + Br_2 + 2H_2O \to H_2SO_4 + 2HBr}$. Bromine bị khử thành $\mathrm{HBr}$ không màu, nên dung dịch mất màu.`,
        },
        {
          text: r`$\mathrm{SO_2}$ là một basic oxide.`,
          answer: false,
          explain: r`$\mathrm{SO_2}$ tác dụng với nước tạo acid $\mathrm{H_2SO_3}$ và tác dụng với dung dịch base, nên là acidic oxide.`,
        },
        {
          text: r`Trong phản ứng $\mathrm{S + O_2 \to SO_2}$, sulfur là chất khử.`,
          answer: true,
          explain: r`Số oxi hóa của S tăng từ 0 lên $+4$. Chất có số oxi hóa tăng là chất khử.`,
        },
        {
          text: r`$\mathrm{SO_2}$ là chất khí không màu, không mùi.`,
          answer: false,
          explain: r`$\mathrm{SO_2}$ không màu nhưng có mùi hắc rất dễ nhận ra, và là khí độc.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Đun nóng hỗn hợp gồm 5,6 g bột sắt và 4,8 g bột sulfur trong điều kiện không có không khí, phản ứng xảy ra hoàn toàn. Khối lượng iron(II) sulfide ($\mathrm{FeS}$) thu được là bao nhiêu gam? Cho S = 32; Fe = 56.`,
      answer: "8,8",
      steps: [
        r`$n_{\mathrm{Fe}} = 5{,}6 : 56 = 0{,}1$ mol; $n_{\mathrm{S}} = 4{,}8 : 32 = 0{,}15$ mol.`,
        r`$\mathrm{Fe + S \to FeS}$ theo tỉ lệ 1 : 1, nên sulfur dư, sắt hết.`,
        r`$n_{\mathrm{FeS}} = n_{\mathrm{Fe}} = 0{,}1$ mol.`,
        r`$m_{\mathrm{FeS}} = 0{,}1 \cdot 88 = 8{,}8$ g.`,
      ],
    },
    {
      kind: "short",
      q: r`Đốt cháy hoàn toàn 2 kg than đá chứa 1,2% sulfur về khối lượng. Coi toàn bộ sulfur cháy thành $\mathrm{SO_2}$. Thể tích khí $\mathrm{SO_2}$ tạo thành, đo ở điều kiện chuẩn, là bao nhiêu lít? (Làm tròn kết quả đến hàng phần mười.) Cho S = 32; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      answer: "18,6",
      steps: [
        r`Khối lượng sulfur: $2000 \cdot 1{,}2\% = 24$ g.`,
        r`Số mol S: $24 : 32 = 0{,}75$ mol.`,
        r`$\mathrm{S + O_2 \to SO_2}$, nên $n_{\mathrm{SO_2}} = 0{,}75$ mol.`,
        r`$V = 0{,}75 \cdot 24{,}79 = 18{,}5925$ L.`,
        r`Làm tròn đến hàng phần mười: $V \approx 18{,}6$ L.`,
      ],
    },
  ],
};
