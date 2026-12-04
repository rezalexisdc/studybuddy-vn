// Hóa học 10, chương 3: Liên kết ion: sự tạo thành ion, liên kết ion, tinh thể ion và tính chất của hợp chất ion.
const r = String.raw;

const TINH_THE_NACL = `<svg viewBox="0 0 320 190" font-family="sans-serif" font-size="12"><g stroke="currentColor" stroke-width="1" fill="none"><path d="M60 50 H180 V170 H60 Z"/><path d="M120 50 V170 M60 110 H180"/><path d="M60 50 L100 20 H220 L180 50 M220 20 V140 L180 170 M120 50 L160 20 M180 110 L220 80"/></g><g stroke="currentColor" stroke-width="1"><circle cx="60" cy="50" r="11" fill="currentColor" fill-opacity="0.5"/><circle cx="120" cy="50" r="6" fill="none"/><circle cx="180" cy="50" r="11" fill="currentColor" fill-opacity="0.5"/><circle cx="60" cy="110" r="6" fill="none"/><circle cx="120" cy="110" r="11" fill="currentColor" fill-opacity="0.5"/><circle cx="180" cy="110" r="6" fill="none"/><circle cx="60" cy="170" r="11" fill="currentColor" fill-opacity="0.5"/><circle cx="120" cy="170" r="6" fill="none"/><circle cx="180" cy="170" r="11" fill="currentColor" fill-opacity="0.5"/><circle cx="100" cy="20" r="6" fill="none"/><circle cx="160" cy="20" r="11" fill="currentColor" fill-opacity="0.5"/><circle cx="220" cy="20" r="6" fill="none"/><circle cx="220" cy="80" r="11" fill="currentColor" fill-opacity="0.5"/><circle cx="220" cy="140" r="6" fill="none"/></g><g fill="currentColor"><circle cx="250" cy="70" r="11" fill-opacity="0.5" stroke="currentColor"/><text x="268" y="74">Cl⁻</text><circle cx="250" cy="105" r="6" fill="none" stroke="currentColor"/><text x="268" y="109">Na⁺</text></g></svg>`;

export default {
  title: "Liên kết ion",
  goals: [
    r`Nêu được khái niệm ion, cation, anion và trình bày được sự tạo thành liên kết ion.`,
    r`Mô tả được cấu tạo của tinh thể ion (tinh thể NaCl).`,
    r`Giải thích được một số tính chất của hợp chất ion: nhiệt độ nóng chảy cao, dẫn điện khi nóng chảy hoặc tan trong nước.`,
  ],
  blocks: [
    { type: "heading", text: "Ion, cation và anion" },
    {
      type: "text",
      text: r`Nguyên tử trung hòa về điện. Khi nguyên tử nhường hoặc nhận electron, nó trở thành phần tử mang điện gọi là ion.`,
    },
    {
      type: "list",
      items: [
        r`Cation (ion dương): tạo thành khi nguyên tử nhường electron. Kim loại dễ tạo cation: $\mathrm{Na^+}$, $\mathrm{Ca^{2+}}$, $\mathrm{Al^{3+}}$.`,
        r`Anion (ion âm): tạo thành khi nguyên tử nhận electron. Phi kim dễ tạo anion: $\mathrm{F^-}$, $\mathrm{Cl^-}$, $\mathrm{O^{2-}}$, $\mathrm{S^{2-}}$.`,
        r`Ion đa nguyên tử: nhóm nguyên tử mang điện, ví dụ $\mathrm{NH_4^+}$, $\mathrm{OH^-}$, $\mathrm{NO_3^-}$, $\mathrm{SO_4^{2-}}$, $\mathrm{CO_3^{2-}}$.`,
      ],
    },
    { type: "heading", text: "Sự tạo thành liên kết ion" },
    {
      type: "key",
      title: "Liên kết ion",
      text: r`Liên kết ion là liên kết được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu. Liên kết ion thường hình thành giữa kim loại điển hình (nhóm IA, IIA) và phi kim điển hình (nhóm VIA, VIIA).`,
    },
    {
      type: "text",
      text: r`Ví dụ khi sodium cháy trong khí chlorine: mỗi nguyên tử Na nhường $1$ electron cho một nguyên tử Cl. $\mathrm{Na \to Na^+ + 1e}$ và $\mathrm{Cl + 1e \to Cl^-}$. Hai ion trái dấu hút nhau tạo sodium chloride: $\mathrm{Na^+ + Cl^- \to NaCl}$. Tổng số electron nhường bằng tổng số electron nhận, và hợp chất trung hòa về điện.`,
    },
    { type: "heading", text: "Tinh thể ion" },
    {
      type: "text",
      text: r`Ở thể rắn, hợp chất ion không tồn tại dưới dạng phân tử riêng lẻ. Các ion dương và âm sắp xếp xen kẽ, đều đặn trong không gian, tạo thành mạng tinh thể ion. Trong tinh thể NaCl, mỗi ion $\mathrm{Na^+}$ được bao quanh bởi $6$ ion $\mathrm{Cl^-}$ gần nhất, và ngược lại mỗi ion $\mathrm{Cl^-}$ được bao quanh bởi $6$ ion $\mathrm{Na^+}$.`,
    },
    {
      type: "figure",
      svg: TINH_THE_NACL,
      caption: "Một phần mạng tinh thể NaCl: các ion Na⁺ (nhỏ) và Cl⁻ (lớn) xếp xen kẽ.",
    },
    {
      type: "key",
      title: "Tính chất của hợp chất ion",
      text: r`Lực hút tĩnh điện giữa các ion rất mạnh nên hợp chất ion thường là chất rắn, cứng nhưng giòn, có nhiệt độ nóng chảy và nhiệt độ sôi cao (NaCl nóng chảy ở $801\,^\circ\mathrm{C}$). Nhiều hợp chất ion tan tốt trong nước. Ở thể rắn chúng không dẫn điện; khi nóng chảy hoặc tan trong nước thì dẫn điện vì các ion chuyển động tự do.`,
    },
    {
      type: "example",
      q: r`Trình bày sự hình thành liên kết ion trong calcium oxide $\mathrm{CaO}$ (Ca có $Z = 20$; O có $Z = 8$). Giải thích vì sao vôi sống $\mathrm{CaO}$ nóng chảy ở nhiệt độ rất cao (khoảng $2600\,^\circ\mathrm{C}$).`,
      steps: [
        r`Ca: $[\mathrm{Ar}]4s^2$, có $2$ electron lớp ngoài cùng, nhường $2$ electron: $\mathrm{Ca \to Ca^{2+} + 2e}$.`,
        r`O: $1s^2 2s^2 2p^4$, có $6$ electron lớp ngoài cùng, nhận $2$ electron: $\mathrm{O + 2e \to O^{2-}}$.`,
        r`Mỗi nguyên tử Ca nhường $2$ electron cho một nguyên tử O. Hai ion hút nhau: $\mathrm{Ca^{2+} + O^{2-} \to CaO}$.`,
        r`Trong tinh thể, các ion $\mathrm{Ca^{2+}}$ và $\mathrm{O^{2-}}$ đều mang điện tích $2$, lực hút tĩnh điện giữa chúng rất mạnh.`,
        r`Muốn nóng chảy phải phá vỡ mạng tinh thể ion bền này nên cần nhiệt độ rất cao.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Liên kết ion được hình thành bởi`,
      options: [
        r`cặp electron dùng chung giữa hai nguyên tử phi kim.`,
        r`lực hút tĩnh điện giữa các ion mang điện tích trái dấu.`,
        r`lực hút giữa các phân tử phân cực.`,
        r`các electron tự do trong mạng tinh thể kim loại.`,
      ],
      answer: 1,
      explain: r`Đây là định nghĩa liên kết ion. Cặp electron dùng chung tạo liên kết cộng hóa trị; electron tự do tạo liên kết kim loại.`,
    },
    {
      kind: "short",
      q: r`Cho các chất: $\mathrm{NaCl}$, $\mathrm{HCl}$, $\mathrm{K_2O}$, $\mathrm{CO_2}$, $\mathrm{MgO}$, $\mathrm{NH_3}$, $\mathrm{CaF_2}$, $\mathrm{H_2O}$. Có bao nhiêu chất chứa liên kết ion?`,
      answer: "4",
      steps: [
        r`Liên kết ion thường hình thành giữa kim loại điển hình (IA, IIA) và phi kim điển hình (VIA, VIIA).`,
        r`$\mathrm{NaCl}$ (Na và Cl), $\mathrm{K_2O}$ (K và O), $\mathrm{MgO}$ (Mg và O), $\mathrm{CaF_2}$ (Ca và F): liên kết ion.`,
        r`$\mathrm{HCl}$, $\mathrm{CO_2}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$ chỉ gồm phi kim: liên kết cộng hóa trị.`,
        r`Có $4$ chất chứa liên kết ion.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét tinh thể sodium chloride (muối ăn).`,
      statements: [
        {
          text: r`Trong tinh thể NaCl, mỗi ion $\mathrm{Na^+}$ được bao quanh bởi $6$ ion $\mathrm{Cl^-}$ gần nhất.`,
          answer: true,
          explain: r`Các ion xếp xen kẽ theo ba chiều; mỗi ion $\mathrm{Na^+}$ có $6$ ion $\mathrm{Cl^-}$ gần nhất ở trên, dưới, trước, sau, trái, phải.`,
        },
        {
          text: r`Muối ăn ở thể rắn dẫn điện tốt.`,
          answer: false,
          explain: r`Ở thể rắn, các ion bị giữ cố định trong mạng tinh thể nên không dẫn điện. Muối ăn chỉ dẫn điện khi nóng chảy hoặc tan trong nước.`,
        },
        {
          text: r`Dung dịch muối ăn dẫn điện được vì có các ion $\mathrm{Na^+}$ và $\mathrm{Cl^-}$ chuyển động tự do.`,
          answer: true,
          explain: r`Khi tan trong nước, mạng tinh thể bị phá vỡ, các ion chuyển động tự do và mang điện tích nên dung dịch dẫn điện.`,
        },
        {
          text: r`Muối ăn có nhiệt độ nóng chảy thấp vì lực hút giữa các ion yếu.`,
          answer: false,
          explain: r`Lực hút tĩnh điện giữa các ion trái dấu rất mạnh nên NaCl nóng chảy ở nhiệt độ cao, khoảng $801\,^\circ\mathrm{C}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nguyên tố X ở nhóm IIA và nguyên tố Y ở nhóm VIIA. Hợp chất ion tạo bởi X và Y có công thức là`,
      options: [r`$\mathrm{XY}$.`, r`$\mathrm{X_2Y}$.`, r`$\mathrm{XY_3}$.`, r`$\mathrm{XY_2}$.`],
      answer: 3,
      steps: [
        r`X nhóm IIA có $2$ electron lớp ngoài cùng, tạo ion $\mathrm{X^{2+}}$.`,
        r`Y nhóm VIIA có $7$ electron lớp ngoài cùng, tạo ion $\mathrm{Y^-}$.`,
        r`Để trung hòa điện tích: một ion $\mathrm{X^{2+}}$ cần hai ion $\mathrm{Y^-}$.`,
        r`Công thức: $\mathrm{XY_2}$ (ví dụ $\mathrm{MgCl_2}$, $\mathrm{CaF_2}$).`,
      ],
    },
    {
      kind: "short",
      q: r`Trong hợp chất aluminium oxide $\mathrm{Al_2O_3}$, tổng số electron mà các nguyên tử aluminium nhường đi để tạo một đơn vị công thức $\mathrm{Al_2O_3}$ là bao nhiêu?`,
      answer: "6",
      steps: [
        r`Mỗi nguyên tử Al nhường $3$ electron: $\mathrm{Al \to Al^{3+} + 3e}$.`,
        r`Một đơn vị $\mathrm{Al_2O_3}$ có $2$ nguyên tử Al: nhường $2 \cdot 3 = 6$ electron.`,
        r`Kiểm tra: $3$ nguyên tử O, mỗi nguyên tử nhận $2$ electron, cũng nhận $6$ electron. Đáp số: $6$.`,
      ],
    },
  ],
};
