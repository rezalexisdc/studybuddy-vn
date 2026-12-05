// Hóa học 12, chương 6: Tính chất hóa học của kim loại (tính khử): với phi kim, nước, acid, dung dịch muối.
const r = String.raw;

export default {
  title: "Tính chất hóa học của kim loại",
  goals: [
    r`Giải thích được vì sao tính chất hóa học đặc trưng của kim loại là tính khử.`,
    r`Viết được phương trình hóa học của kim loại với phi kim, nước, dung dịch acid và dung dịch muối.`,
    r`Dùng được thế điện cực chuẩn $E^\circ$ để dự đoán phản ứng có xảy ra hay không.`,
    r`Giải được bài toán kim loại tác dụng với acid và bài toán nhúng thanh kim loại vào dung dịch muối.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao kim loại có tính khử?" },
    {
      type: "text",
      text: r`Nguyên tử kim loại có ít electron ở lớp ngoài cùng, bán kính lớn, nên hạt nhân giữ các electron này yếu. Trong phản ứng hóa học, kim loại luôn nhường electron, tức là bị oxi hóa.`,
    },
    {
      type: "key",
      title: "Tính chất hóa học đặc trưng: tính khử",
      text: r`$\mathrm{M \to M^{n+}} + ne$. Thế điện cực chuẩn $E^\circ_{\mathrm{M^{n+}/M}}$ càng nhỏ (càng âm) thì kim loại M có tính khử càng mạnh và ion $\mathrm{M^{n+}}$ có tính oxi hóa càng yếu.`,
    },
    { type: "heading", text: "Tác dụng với phi kim" },
    {
      type: "list",
      items: [
        r`Với oxygen: hầu hết kim loại (trừ Au, Ag, Pt) phản ứng tạo oxide. Ví dụ: $\mathrm{3Fe + 2O_2 \xrightarrow{t^\circ} Fe_3O_4}$; $\mathrm{4Al + 3O_2 \xrightarrow{t^\circ} 2Al_2O_3}$.`,
        r`Với chlorine: tạo muối chloride. Chlorine là chất oxi hóa mạnh nên đưa sắt lên số oxi hóa $+3$: $\mathrm{2Fe + 3Cl_2 \xrightarrow{t^\circ} 2FeCl_3}$.`,
        r`Với sulfur: tạo muối sulfide. Sulfur oxi hóa yếu hơn nên chỉ đưa sắt lên $+2$: $\mathrm{Fe + S \xrightarrow{t^\circ} FeS}$.`,
        r`Riêng thủy ngân phản ứng với sulfur ngay ở nhiệt độ thường: $\mathrm{Hg + S \to HgS}$. Vì vậy người ta rắc bột sulfur để thu gom thủy ngân rơi vãi khi vỡ nhiệt kế.`,
      ],
    },
    { type: "heading", text: "Tác dụng với nước" },
    {
      type: "text",
      text: r`Ở môi trường trung tính (pH = 7), cặp $\mathrm{2H_2O/H_2 + 2OH^-}$ có thế điện cực khoảng $-0{,}41$ V. Về nguyên tắc, kim loại có $E^\circ$ nhỏ hơn giá trị này có thể khử được nước. Thực tế còn tùy vào tốc độ phản ứng và lớp oxide, hydroxide bám trên bề mặt kim loại:`,
    },
    {
      type: "list",
      items: [
        r`K, Na, Ca, Ba... phản ứng mạnh với nước ngay ở nhiệt độ thường, tạo dung dịch base và khí hydrogen: $\mathrm{2Na + 2H_2O \to 2NaOH + H_2}$; $\mathrm{Ca + 2H_2O \to Ca(OH)_2 + H_2}$.`,
        r`Mg phản ứng rất chậm với nước lạnh, nhanh hơn với nước nóng.`,
        r`Zn, Fe chỉ phản ứng với hơi nước ở nhiệt độ cao, tạo oxide và khí hydrogen.`,
        r`Cu, Ag, Au... không phản ứng với nước ở bất kì nhiệt độ nào.`,
      ],
    },
    { type: "heading", text: "Tác dụng với dung dịch acid" },
    {
      type: "text",
      text: r`Với dung dịch HCl và $\mathrm{H_2SO_4}$ loãng, chất oxi hóa là ion $\mathrm{H^+}$. Cặp $\mathrm{2H^+/H_2}$ có $E^\circ = 0$ V, nên chỉ kim loại có $E^\circ_{\mathrm{M^{n+}/M}} < 0$ mới khử được $\mathrm{H^+}$ thành khí $\mathrm{H_2}$.`,
    },
    {
      type: "key",
      title: "Kim loại với HCl, sulfuric acid loãng",
      text: r`$\mathrm{Fe + 2HCl \to FeCl_2 + H_2}$; $\mathrm{2Al + 3H_2SO_4 \to Al_2(SO_4)_3 + 3H_2}$. Sắt chỉ lên $\mathrm{Fe^{2+}}$. Cu, Ag, Au có $E^\circ > 0$ nên không phản ứng. Số mol $\mathrm{H_2}$ = (số mol kim loại $\times$ hóa trị) : 2.`,
    },
    {
      type: "text",
      text: r`Với $\mathrm{H_2SO_4}$ đặc và $\mathrm{HNO_3}$, chất oxi hóa là $\mathrm{S^{+6}}$ và $\mathrm{N^{+5}}$, mạnh hơn $\mathrm{H^+}$ nhiều. Chúng oxi hóa được hầu hết kim loại (trừ Au, Pt), đưa kim loại lên số oxi hóa cao và không giải phóng $\mathrm{H_2}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Acid", "Sản phẩm khử thường gặp", "Ví dụ"],
        rows: [
          [r`$\mathrm{H_2SO_4}$ đặc, nóng`, r`$\mathrm{SO_2}$ (khí không màu, mùi hắc)`, r`$\mathrm{Cu + 2H_2SO_4 \xrightarrow{t^\circ} CuSO_4 + SO_2 + 2H_2O}$`],
          [r`$\mathrm{HNO_3}$ đặc`, r`$\mathrm{NO_2}$ (khí màu nâu đỏ)`, r`$\mathrm{Cu + 4HNO_3 \to Cu(NO_3)_2 + 2NO_2 + 2H_2O}$`],
          [r`$\mathrm{HNO_3}$ loãng`, r`NO (khí không màu, hóa nâu trong không khí)`, r`$\mathrm{3Cu + 8HNO_3 \to 3Cu(NO_3)_2 + 2NO + 4H_2O}$`],
        ],
      },
    },
    {
      type: "key",
      title: "Al, Fe, Cr bị thụ động",
      text: r`Al, Fe, Cr không tan trong $\mathrm{H_2SO_4}$ đặc, nguội và $\mathrm{HNO_3}$ đặc, nguội, vì bề mặt tạo một lớp oxide mỏng, bền, bảo vệ kim loại bên trong. Nhờ vậy có thể dùng thùng thép hoặc nhôm để chở các acid đặc, nguội này.`,
    },
    { type: "heading", text: "Tác dụng với dung dịch muối" },
    {
      type: "text",
      text: r`Kim loại mạnh hơn (không phản ứng với nước) khử được ion của kim loại yếu hơn trong dung dịch muối. Để dự đoán, xếp các cặp oxi hóa – khử theo chiều $E^\circ$ tăng dần:`,
    },
    {
      type: "table",
      table: {
        head: ["Cặp oxi hóa – khử", r`$\mathrm{Zn^{2+}/Zn}$`, r`$\mathrm{Fe^{2+}/Fe}$`, r`$\mathrm{2H^+/H_2}$`, r`$\mathrm{Cu^{2+}/Cu}$`, r`$\mathrm{Fe^{3+}/Fe^{2+}}$`, r`$\mathrm{Ag^+/Ag}$`],
        rows: [[r`$E^\circ$ (V)`, r`$-0{,}76$`, r`$-0{,}44$`, r`$0{,}00$`, r`$+0{,}34$`, r`$+0{,}77$`, r`$+0{,}80$`]],
      },
    },
    {
      type: "key",
      title: "Quy tắc dự đoán",
      text: r`Chất khử của cặp có $E^\circ$ nhỏ hơn phản ứng với chất oxi hóa của cặp có $E^\circ$ lớn hơn. Ví dụ $E^\circ_{\mathrm{Fe^{2+}/Fe}} < E^\circ_{\mathrm{Cu^{2+}/Cu}}$ nên $\mathrm{Fe + Cu^{2+} \to Fe^{2+} + Cu}$. Chiều ngược lại không xảy ra.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{Cu + 2AgNO_3 \to Cu(NO_3)_2 + 2Ag}$: đồng đẩy được bạc ra khỏi muối.`,
        r`$\mathrm{Cu + 2Fe^{3+} \to Cu^{2+} + 2Fe^{2+}}$: đồng tan trong dung dịch muối iron(III), nhưng chỉ khử $\mathrm{Fe^{3+}}$ về $\mathrm{Fe^{2+}}$, không tạo ra sắt.`,
        r`Na, K, Ca, Ba cho vào dung dịch muối thì phản ứng với nước trước. Ví dụ cho Na vào dung dịch $\mathrm{CuSO_4}$: có khí $\mathrm{H_2}$ thoát ra và kết tủa xanh $\mathrm{Cu(OH)_2}$, không thu được đồng.`,
      ],
    },
    {
      type: "example",
      q: r`Nhúng một thanh sắt vào dung dịch $\mathrm{CuSO_4}$. Sau một thời gian lấy thanh sắt ra, rửa nhẹ, làm khô và cân thì thấy khối lượng tăng $0{,}8$ g so với ban đầu. Coi toàn bộ đồng sinh ra bám trên thanh sắt. Tính khối lượng đồng đã bám vào thanh. Cho nguyên tử khối: Fe = 56; Cu = 64.`,
      steps: [
        r`Phương trình: $\mathrm{Fe + CuSO_4 \to FeSO_4 + Cu}$.`,
        r`Cứ 1 mol Fe tan ra (mất 56 g) thì có 1 mol Cu bám vào (thêm 64 g). Thanh kim loại tăng $64 - 56 = 8$ g.`,
        r`Số mol Fe đã phản ứng: $n = \dfrac{0{,}8}{8} = 0{,}1$ mol.`,
        r`Số mol Cu sinh ra cũng là $0{,}1$ mol.`,
        r`Khối lượng đồng bám vào: $0{,}1 \times 64 = 6{,}4$ g (và có $5{,}6$ g sắt đã tan).`,
      ],
    },
    {
      type: "example",
      q: r`Hòa tan hoàn toàn $5{,}4$ g nhôm trong dung dịch HCl dư. Tính thể tích khí hydrogen thu được ở điều kiện chuẩn (25 °C, 1 bar; 1 mol khí chiếm $24{,}79$ L). Cho nguyên tử khối: Al = 27.`,
      steps: [
        r`Phương trình: $\mathrm{2Al + 6HCl \to 2AlCl_3 + 3H_2}$.`,
        r`Số mol nhôm: $n_{\mathrm{Al}} = \dfrac{5{,}4}{27} = 0{,}2$ mol.`,
        r`Theo phương trình: $n_{\mathrm{H_2}} = \dfrac{3}{2} n_{\mathrm{Al}} = 0{,}3$ mol.`,
        r`Thể tích: $V = 0{,}3 \times 24{,}79 = 7{,}437$ L.`,
        r`Vậy thu được khoảng $7{,}44$ L khí hydrogen.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kim loại nào dưới đây phản ứng mạnh với nước ở nhiệt độ thường, tạo dung dịch base và giải phóng khí hydrogen?`,
      options: [r`Đồng (Cu).`, r`Sắt (Fe).`, r`Bạc (Ag).`, r`Potassium (K).`],
      answer: 3,
      explain: r`Potassium là kim loại kiềm, có tính khử rất mạnh: $\mathrm{2K + 2H_2O \to 2KOH + H_2}$. Sắt chỉ phản ứng với hơi nước ở nhiệt độ cao; đồng và bạc không phản ứng với nước.`,
    },
    {
      kind: "choice",
      q: r`Một công ty vận tải cần chở sulfuric acid đặc, nguội bằng xe bồn. Bồn chứa có thể làm bằng thép vì`,
      options: [
        r`sắt bị thụ động trong sulfuric acid đặc, nguội do tạo lớp oxide bền trên bề mặt.`,
        r`sắt có thế điện cực chuẩn dương nên không phản ứng với acid.`,
        r`sulfuric acid đặc không có tính oxi hóa.`,
        r`sắt phản ứng với acid tạo lớp muối iron(II) sulfate tan nhanh, bảo vệ thành bồn.`,
      ],
      answer: 0,
      explain: r`Al, Fe, Cr bị thụ động trong $\mathrm{H_2SO_4}$ đặc, nguội và $\mathrm{HNO_3}$ đặc, nguội: bề mặt kim loại tạo một lớp oxide mỏng, bền, ngăn acid tiếp xúc với kim loại bên trong. $E^\circ_{\mathrm{Fe^{2+}/Fe}} = -0{,}44$ V là giá trị âm, và sulfuric acid đặc có tính oxi hóa mạnh.`,
    },
    {
      kind: "choice",
      q: r`Cho $E^\circ_{\mathrm{Zn^{2+}/Zn}} = -0{,}76$ V; $E^\circ_{\mathrm{Fe^{2+}/Fe}} = -0{,}44$ V; $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V; $E^\circ_{\mathrm{Ag^+/Ag}} = +0{,}80$ V. Ở điều kiện chuẩn, phản ứng nào dưới đây KHÔNG xảy ra?`,
      options: [
        r`$\mathrm{Zn + Fe^{2+} \to Zn^{2+} + Fe}$.`,
        r`$\mathrm{Cu + 2Ag^+ \to Cu^{2+} + 2Ag}$.`,
        r`$\mathrm{Cu + Fe^{2+} \to Cu^{2+} + Fe}$.`,
        r`$\mathrm{Fe + Cu^{2+} \to Fe^{2+} + Cu}$.`,
      ],
      answer: 2,
      explain: r`Phản ứng xảy ra khi chất khử thuộc cặp có $E^\circ$ nhỏ hơn và chất oxi hóa thuộc cặp có $E^\circ$ lớn hơn. Cu thuộc cặp có $E^\circ = +0{,}34$ V, lớn hơn cặp $\mathrm{Fe^{2+}/Fe}$ ($-0{,}44$ V), nên Cu không khử được $\mathrm{Fe^{2+}}$. Ba phản ứng còn lại đều thỏa mãn quy tắc.`,
    },
    {
      kind: "tf",
      q: r`Trong giờ thực hành, một học sinh đánh sạch gỉ một chiếc đinh sắt rồi thả vào cốc chứa 100 mL dung dịch $\mathrm{CuSO_4}$ $0{,}5$ M màu xanh. Đinh sắt được lấy dư và để cho đến khi dung dịch mất hẳn màu xanh. Coi toàn bộ đồng sinh ra bám trên đinh. Cho $E^\circ_{\mathrm{Fe^{2+}/Fe}} = -0{,}44$ V; $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V; nguyên tử khối: Fe = 56; Cu = 64.`,
      statements: [
        {
          text: r`Trong phản ứng này, sắt là chất khử và ion $\mathrm{Cu^{2+}}$ là chất oxi hóa.`,
          answer: true,
          explain: r`$\mathrm{Fe \to Fe^{2+}} + 2e$ (sắt nhường electron, là chất khử); $\mathrm{Cu^{2+}} + 2e \to \mathrm{Cu}$ (ion $\mathrm{Cu^{2+}}$ nhận electron, là chất oxi hóa).`,
        },
        {
          text: r`Dung dịch sau phản ứng chứa muối iron(III) sulfate.`,
          answer: false,
          explain: r`Ion $\mathrm{Cu^{2+}}$ chỉ oxi hóa được sắt lên $\mathrm{Fe^{2+}}$: $\mathrm{Fe + CuSO_4 \to FeSO_4 + Cu}$. Dung dịch thu được chứa iron(II) sulfate, có màu lục rất nhạt.`,
        },
        {
          text: r`Có một lớp chất rắn màu đỏ bám trên bề mặt đinh sắt.`,
          answer: true,
          explain: r`Đồng sinh ra có màu đỏ, bám lên bề mặt đinh sắt.`,
        },
        {
          text: r`Khi phản ứng kết thúc, khối lượng chiếc đinh tăng $0{,}8$ g so với ban đầu.`,
          answer: false,
          steps: [
            r`Số mol $\mathrm{CuSO_4}$: $0{,}1 \times 0{,}5 = 0{,}05$ mol, phản ứng hết.`,
            r`Theo $\mathrm{Fe + CuSO_4 \to FeSO_4 + Cu}$: có $0{,}05$ mol Fe tan và $0{,}05$ mol Cu bám vào.`,
            r`Khối lượng đinh tăng: $0{,}05 \times (64 - 56) = 0{,}4$ g.`,
            r`Đinh chỉ tăng $0{,}4$ g, không phải $0{,}8$ g. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Để thu hồi bạc từ dung dịch $\mathrm{AgNO_3}$ thải ra sau khi tráng gương, một xưởng thủ công cho bột sắt vào dung dịch. Cho thế điện cực chuẩn của các cặp oxi hóa – khử:`,
      table: {
        head: ["Cặp oxi hóa – khử", r`$\mathrm{Fe^{2+}/Fe}$`, r`$\mathrm{Cu^{2+}/Cu}$`, r`$\mathrm{Fe^{3+}/Fe^{2+}}$`, r`$\mathrm{Ag^+/Ag}$`],
        rows: [[r`$E^\circ$ (V)`, r`$-0{,}44$`, r`$+0{,}34$`, r`$+0{,}77$`, r`$+0{,}80$`]],
      },
      statements: [
        {
          text: r`Sắt khử được ion $\mathrm{Ag^+}$ thành bạc kim loại.`,
          answer: true,
          explain: r`$E^\circ_{\mathrm{Fe^{2+}/Fe}} < E^\circ_{\mathrm{Ag^+/Ag}}$ nên $\mathrm{Fe + 2Ag^+ \to Fe^{2+} + 2Ag}$.`,
        },
        {
          text: r`Nếu dung dịch $\mathrm{AgNO_3}$ còn dư sau khi sắt tan hết thì ion $\mathrm{Fe^{2+}}$ tiếp tục bị oxi hóa thành $\mathrm{Fe^{3+}}$.`,
          answer: true,
          explain: r`$E^\circ_{\mathrm{Fe^{3+}/Fe^{2+}}} = +0{,}77$ V nhỏ hơn $E^\circ_{\mathrm{Ag^+/Ag}} = +0{,}80$ V, nên $\mathrm{Fe^{2+} + Ag^+ \to Fe^{3+} + Ag}$.`,
        },
        {
          text: r`Có thể thay bột sắt bằng bột đồng mà vẫn thu được bạc.`,
          answer: true,
          explain: r`$E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V nhỏ hơn $+0{,}80$ V nên $\mathrm{Cu + 2Ag^+ \to Cu^{2+} + 2Ag}$.`,
        },
        {
          text: r`Trong bốn cặp trên, ion $\mathrm{Fe^{3+}}$ là chất oxi hóa mạnh nhất.`,
          answer: false,
          explain: r`Cặp có $E^\circ$ lớn nhất là $\mathrm{Ag^+/Ag}$, nên $\mathrm{Ag^+}$ là chất oxi hóa mạnh nhất, mạnh hơn $\mathrm{Fe^{3+}}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một mẫu hợp kim dùng làm vỏ thiết bị chỉ gồm magnesium và nhôm, nặng $7{,}8$ g. Hòa tan hoàn toàn mẫu trong dung dịch HCl dư, thu được $9{,}916$ L khí hydrogen ở điều kiện chuẩn (1 mol khí chiếm $24{,}79$ L). Khối lượng nhôm trong mẫu là bao nhiêu gam? Cho nguyên tử khối: Mg = 24; Al = 27. (Làm tròn kết quả đến hàng phần mười.)`,
      answer: "5,4",
      steps: [
        r`Số mol khí: $n_{\mathrm{H_2}} = \dfrac{9{,}916}{24{,}79} = 0{,}4$ mol.`,
        r`Gọi $x$, $y$ là số mol Mg và Al. Khối lượng: $24x + 27y = 7{,}8$.`,
        r`$\mathrm{Mg + 2HCl \to MgCl_2 + H_2}$ và $\mathrm{2Al + 6HCl \to 2AlCl_3 + 3H_2}$ nên $x + 1{,}5y = 0{,}4$.`,
        r`Giải hệ: $x = 0{,}1$; $y = 0{,}2$.`,
        r`Khối lượng nhôm: $0{,}2 \times 27 = 5{,}4$ g.`,
      ],
    },
  ],
};
