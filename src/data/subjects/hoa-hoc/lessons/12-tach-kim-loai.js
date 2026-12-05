// Hóa học 12, chương 6: Kim loại trong tự nhiên, các phương pháp tách kim loại (nhiệt luyện, thủy luyện, điện phân), tái chế.
const r = String.raw;

export default {
  title: "Kim loại trong tự nhiên và phương pháp tách kim loại",
  goals: [
    r`Biết kim loại tồn tại trong tự nhiên ở dạng nào và nhận ra một số quặng phổ biến.`,
    r`Chọn được phương pháp tách phù hợp (nhiệt luyện, thủy luyện, điện phân) theo độ hoạt động của kim loại.`,
    r`Tính được lượng kim loại thu được từ quặng khi có hiệu suất.`,
    r`Nêu được lợi ích và các bước chung của việc tái chế kim loại.`,
  ],
  blocks: [
    { type: "heading", text: "Kim loại trong tự nhiên" },
    {
      type: "text",
      text: r`Kim loại có tính khử nên trong tự nhiên, hầu hết chúng đã bị oxi hóa và nằm trong hợp chất (oxide, sulfide, muối chloride, carbonate, silicate...). Chỉ một số ít kim loại rất kém hoạt động như vàng, bạc, platinum mới được tìm thấy ở dạng đơn chất.`,
    },
    {
      type: "table",
      table: {
        head: ["Quặng", "Thành phần chính", "Kim loại lấy ra"],
        rows: [
          ["Bauxite", r`$\mathrm{Al_2O_3 \cdot 2H_2O}$`, "Nhôm"],
          ["Hematite", r`$\mathrm{Fe_2O_3}$`, "Sắt"],
          ["Magnetite", r`$\mathrm{Fe_3O_4}$`, "Sắt"],
          ["Pyrite", r`$\mathrm{FeS_2}$`, "Sắt (chủ yếu dùng sản xuất sulfuric acid)"],
          ["Chalcopyrite", r`$\mathrm{CuFeS_2}$`, "Đồng"],
          ["Sphalerite", r`$\mathrm{ZnS}$`, "Kẽm"],
        ],
      },
    },
    {
      type: "text",
      text: r`Các kim loại nhóm IA, IIA thường nằm trong muối: sodium trong muối ăn NaCl của nước biển và mỏ muối, calcium trong đá vôi $\mathrm{CaCO_3}$. Trong vỏ Trái Đất, nhôm là kim loại phổ biến nhất, tiếp theo là sắt.`,
    },
    { type: "heading", text: "Nguyên tắc tách kim loại" },
    {
      type: "key",
      title: "Tách kim loại là khử ion kim loại",
      text: r`Trong hợp chất, kim loại ở dạng ion dương. Muốn có kim loại, phải khử ion đó: $\mathrm{M^{n+}} + ne \to \mathrm{M}$. Kim loại càng hoạt động thì ion của nó càng khó bị khử, nên cần phương pháp khử càng mạnh.`,
    },
    { type: "heading", text: "Phương pháp nhiệt luyện" },
    {
      type: "text",
      text: r`Dùng chất khử như C, CO, $\mathrm{H_2}$ hoặc kim loại mạnh (Al) để khử oxide kim loại ở nhiệt độ cao. Cách này dùng cho kim loại hoạt động trung bình và yếu như Zn, Fe, Sn, Pb, Cu.`,
    },
    {
      type: "list",
      items: [
        r`Luyện gang trong lò cao: $\mathrm{Fe_2O_3 + 3CO \xrightarrow{t^\circ} 2Fe + 3CO_2}$.`,
        r`Luyện kẽm: $\mathrm{ZnO + C \xrightarrow{t^\circ} Zn + CO}$.`,
        r`Khử bằng hydrogen: $\mathrm{CuO + H_2 \xrightarrow{t^\circ} Cu + H_2O}$.`,
        r`Phản ứng nhiệt nhôm: $\mathrm{2Al + Fe_2O_3 \xrightarrow{t^\circ} Al_2O_3 + 2Fe}$, dùng để hàn đường ray.`,
        r`Quặng sulfide phải được nung trong không khí để chuyển thành oxide trước: $\mathrm{2ZnS + 3O_2 \xrightarrow{t^\circ} 2ZnO + 2SO_2}$.`,
      ],
    },
    {
      type: "text",
      text: r`C, CO, $\mathrm{H_2}$ không khử được oxide của kim loại mạnh như $\mathrm{Na_2O}$, CaO, MgO, $\mathrm{Al_2O_3}$.`,
    },
    { type: "heading", text: "Phương pháp thủy luyện" },
    {
      type: "text",
      text: r`Gồm hai bước: hòa tan hợp chất của kim loại (hoặc kim loại) trong dung dịch thích hợp để tách khỏi đất đá, rồi dùng kim loại mạnh hơn khử ion kim loại trong dung dịch. Cách này dùng cho kim loại hoạt động yếu như Cu, Ag, Au.`,
    },
    {
      type: "list",
      items: [
        r`Tách đồng: $\mathrm{Fe + CuSO_4 \to FeSO_4 + Cu}$.`,
        r`Tách bạc: quặng bạc được hòa tan bằng dung dịch NaCN tạo ion phức $\mathrm{[Ag(CN)_2]^-}$, sau đó dùng bột kẽm: $\mathrm{Zn + 2[Ag(CN)_2]^- \to [Zn(CN)_4]^{2-} + 2Ag}$. Vàng được tách theo cách tương tự.`,
      ],
    },
    { type: "heading", text: "Phương pháp điện phân" },
    {
      type: "text",
      text: r`Dùng dòng điện một chiều để khử ion kim loại ở cathode (cực âm). Đây là cách khử mạnh nhất.`,
    },
    {
      type: "list",
      items: [
        r`Điện phân nóng chảy: dùng cho kim loại mạnh (K, Na, Ca, Mg, Al). Ví dụ điện phân NaCl nóng chảy: $\mathrm{2NaCl \to 2Na + Cl_2}$; điện phân $\mathrm{Al_2O_3}$ nóng chảy: $\mathrm{2Al_2O_3 \to 4Al + 3O_2}$ ($\mathrm{Al_2O_3}$ được hòa tan trong cryolite nóng chảy để hạ nhiệt độ nóng chảy).`,
        r`Điện phân dung dịch: dùng cho kim loại trung bình và yếu (Zn, Cu, Ag...). Ví dụ điện phân dung dịch $\mathrm{CuSO_4}$: $\mathrm{2CuSO_4 + 2H_2O \to 2Cu + O_2 + 2H_2SO_4}$.`,
        r`Không thể điện phân dung dịch muối để lấy Na, K, Ca, Mg, Al: ở cathode, nước bị khử thành $\mathrm{H_2}$ trước các ion kim loại này.`,
      ],
    },
    {
      type: "key",
      title: "Chọn phương pháp theo độ hoạt động",
      text: r`Kim loại mạnh (K, Na, Ca, Mg, Al): điện phân nóng chảy. Kim loại trung bình và yếu (Zn, Fe, Sn, Pb, Cu): nhiệt luyện, hoặc điện phân dung dịch. Kim loại yếu (Cu, Ag, Au): thủy luyện.`,
    },
    {
      type: "example",
      q: r`Một nhà máy dùng 10 tấn quặng hematite chứa 80% $\mathrm{Fe_2O_3}$ về khối lượng (còn lại là tạp chất không chứa sắt) để luyện gang. Hiệu suất của cả quá trình là 90%. a) Tính khối lượng sắt thu được. b) Nếu gang thu được chứa 96% sắt về khối lượng thì khối lượng gang là bao nhiêu? Cho nguyên tử khối: O = 16; Fe = 56.`,
      steps: [
        r`Khối lượng $\mathrm{Fe_2O_3}$ trong quặng: $10 \times 80\% = 8$ tấn.`,
        r`$M_{\mathrm{Fe_2O_3}} = 2 \times 56 + 3 \times 16 = 160$. Cứ 160 tấn $\mathrm{Fe_2O_3}$ chứa 112 tấn Fe.`,
        r`Khối lượng sắt theo lí thuyết: $8 \times \dfrac{112}{160} = 5{,}6$ tấn.`,
        r`Hiệu suất 90%: $m_{\mathrm{Fe}} = 5{,}6 \times 90\% = 5{,}04$ tấn.`,
        r`Gang chứa 96% sắt: $m_{\text{gang}} = \dfrac{5{,}04}{0{,}96} = 5{,}25$ tấn.`,
      ],
    },
    { type: "heading", text: "Tái chế kim loại" },
    {
      type: "text",
      text: r`Quặng là tài nguyên không tái tạo, còn khai thác và luyện quặng thì tốn nhiều năng lượng và thải ra nhiều khí, bụi, xỉ. Tái chế là lấy lại kim loại từ phế liệu (vỏ lon, sắt thép vụn, dây điện cũ, thiết bị điện tử hỏng...).`,
    },
    {
      type: "list",
      items: [
        r`Lợi ích: tiết kiệm quặng; tiết kiệm năng lượng (tái chế nhôm chỉ tốn một phần nhỏ năng lượng so với sản xuất nhôm từ quặng bauxite); giảm rác thải và khí thải; tạo việc làm.`,
        r`Quy trình chung: thu gom và phân loại phế liệu; xử lí sơ bộ (cắt, nghiền, ép, làm sạch); nấu chảy; tinh chế, loại tạp chất; đúc thành thỏi, tấm để dùng lại.`,
        r`Tái chế thủ công không đúng quy trình (đốt dây điện, nấu chì từ bình ắc quy...) gây ô nhiễm nặng và hại sức khỏe.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong công nghiệp, nhôm được sản xuất bằng phương pháp nào dưới đây?`,
      options: [
        r`Dùng khí CO khử $\mathrm{Al_2O_3}$ ở nhiệt độ cao.`,
        r`Điện phân nóng chảy $\mathrm{Al_2O_3}$ (có mặt cryolite).`,
        r`Điện phân dung dịch $\mathrm{AlCl_3}$.`,
        r`Dùng sắt khử ion $\mathrm{Al^{3+}}$ trong dung dịch.`,
      ],
      answer: 1,
      explain: r`Nhôm là kim loại mạnh, ion $\mathrm{Al^{3+}}$ rất khó bị khử nên phải điện phân nóng chảy $\mathrm{Al_2O_3}$. CO không khử được $\mathrm{Al_2O_3}$. Khi điện phân dung dịch, nước bị khử ở cathode chứ không phải $\mathrm{Al^{3+}}$. Sắt có tính khử yếu hơn nhôm nên không đẩy được nhôm.`,
    },
    {
      kind: "choice",
      q: r`Dẫn khí CO dư đi qua hỗn hợp bột gồm CuO, $\mathrm{Fe_2O_3}$, MgO và $\mathrm{Al_2O_3}$ nung nóng đến khi phản ứng xảy ra hoàn toàn. Chất rắn thu được gồm`,
      options: [
        r`Cu, Fe, Mg, Al.`,
        r`Cu, $\mathrm{Fe_2O_3}$, MgO, $\mathrm{Al_2O_3}$.`,
        r`Cu, Fe, Mg, $\mathrm{Al_2O_3}$.`,
        r`Cu, Fe, MgO, $\mathrm{Al_2O_3}$.`,
      ],
      answer: 3,
      explain: r`CO chỉ khử được oxide của kim loại trung bình và yếu: $\mathrm{CuO \to Cu}$, $\mathrm{Fe_2O_3 \to Fe}$. MgO và $\mathrm{Al_2O_3}$ là oxide của kim loại mạnh, không bị CO khử nên còn nguyên.`,
    },
    {
      kind: "choice",
      q: r`Quặng nào dưới đây là nguyên liệu chính để sản xuất nhôm?`,
      options: [r`Bauxite.`, r`Hematite.`, r`Sphalerite.`, r`Chalcopyrite.`],
      answer: 0,
      explain: r`Bauxite có thành phần chính là $\mathrm{Al_2O_3 \cdot 2H_2O}$. Hematite ($\mathrm{Fe_2O_3}$) là quặng sắt, sphalerite (ZnS) là quặng kẽm, chalcopyrite ($\mathrm{CuFeS_2}$) là quặng đồng.`,
    },
    {
      kind: "tf",
      q: r`Một cơ sở thu hồi bạc từ dung dịch chứa ion phức $\mathrm{[Ag(CN)_2]^-}$ (thu được khi hòa tan quặng bạc bằng dung dịch NaCN) bằng cách cho bột kẽm vào dung dịch: $\mathrm{Zn + 2[Ag(CN)_2]^- \to [Zn(CN)_4]^{2-} + 2Ag}$. Cho nguyên tử khối: Zn = 65; Ag = 108.`,
      statements: [
        {
          text: r`Cách tách bạc này thuộc phương pháp thủy luyện.`,
          answer: true,
          explain: r`Hợp chất của bạc được hòa tan vào dung dịch, rồi một kim loại mạnh hơn (kẽm) khử ion bạc trong dung dịch. Đó là phương pháp thủy luyện.`,
        },
        {
          text: r`Trong phản ứng trên, kẽm là chất oxi hóa.`,
          answer: false,
          explain: r`Kẽm nhường electron ($\mathrm{Zn}$ từ số oxi hóa 0 lên $+2$) nên là chất khử. Bạc trong phức (số oxi hóa $+1$) nhận electron, là chất oxi hóa.`,
        },
        {
          text: r`Nếu có $6{,}5$ g kẽm phản ứng thì thu được tối đa $10{,}8$ g bạc.`,
          answer: false,
          steps: [
            r`$n_{\mathrm{Zn}} = \dfrac{6{,}5}{65} = 0{,}1$ mol.`,
            r`Theo phương trình: $n_{\mathrm{Ag}} = 2n_{\mathrm{Zn}} = 0{,}2$ mol.`,
            r`$m_{\mathrm{Ag}} = 0{,}2 \times 108 = 21{,}6$ g.`,
            r`Thu được $21{,}6$ g bạc, không phải $10{,}8$ g. Phát biểu sai.`,
          ],
        },
        {
          text: r`Có thể dùng phương pháp tương tự (hòa tan rồi dùng kim loại mạnh hơn khử ion trong dung dịch) để sản xuất sodium từ muối ăn.`,
          answer: false,
          explain: r`Sodium là kim loại rất mạnh và phản ứng với nước, nên không thể tách ra từ dung dịch. Sodium được sản xuất bằng cách điện phân NaCl nóng chảy.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một trạm tái chế thu gom vỏ lon nhôm đã qua sử dụng, ép thành kiện, nấu chảy rồi đúc thành thỏi nhôm để bán cho nhà máy cán nhôm.`,
      statements: [
        {
          text: r`Tái chế nhôm giúp giảm lượng quặng bauxite phải khai thác.`,
          answer: true,
          explain: r`Nhôm lấy lại từ phế liệu thay cho nhôm sản xuất từ quặng, nên tiết kiệm tài nguyên quặng.`,
        },
        {
          text: r`Nấu chảy vỏ lon để tái chế tốn nhiều năng lượng hơn so với sản xuất cùng lượng nhôm từ quặng bauxite.`,
          answer: false,
          explain: r`Sản xuất nhôm từ quặng phải điện phân nóng chảy $\mathrm{Al_2O_3}$, tốn rất nhiều điện. Tái chế chỉ cần nấu chảy nhôm (nóng chảy ở 660 °C) nên tốn ít năng lượng hơn nhiều.`,
        },
        {
          text: r`Trước khi nấu chảy, phế liệu cần được phân loại để tách riêng nhôm khỏi sắt thép, nhựa và các vật liệu khác.`,
          answer: true,
          explain: r`Phân loại là bước đầu của quy trình tái chế. Lẫn kim loại khác hoặc nhựa sẽ làm nhôm thu được kém chất lượng và sinh thêm khí thải.`,
        },
        {
          text: r`Khi nấu chảy vỏ lon để đúc thỏi, nhôm kim loại được tạo ra nhờ phản ứng khử ion $\mathrm{Al^{3+}}$.`,
          answer: false,
          explain: r`Vỏ lon đã là nhôm kim loại. Nấu chảy chỉ là biến đổi vật lí (rắn sang lỏng), không cần khử ion $\mathrm{Al^{3+}}$ như khi sản xuất từ quặng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một nhà máy sản xuất nhôm từ quặng bauxite chứa 51% $\mathrm{Al_2O_3}$ về khối lượng (tạp chất không chứa nhôm). Hiệu suất của cả quá trình là 90%. Từ 4 tấn quặng, nhà máy thu được bao nhiêu kg nhôm? Cho nguyên tử khối: O = 16; Al = 27. (Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "972",
      steps: [
        r`Khối lượng $\mathrm{Al_2O_3}$: $4\,000 \times 51\% = 2\,040$ kg.`,
        r`$M_{\mathrm{Al_2O_3}} = 2 \times 27 + 3 \times 16 = 102$. Cứ 102 kg $\mathrm{Al_2O_3}$ chứa 54 kg Al.`,
        r`Khối lượng nhôm theo lí thuyết: $2\,040 \times \dfrac{54}{102} = 1\,080$ kg.`,
        r`Hiệu suất 90%: $1\,080 \times 90\% = 972$ kg.`,
      ],
    },
  ],
};
