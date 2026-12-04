// Hóa học 12, chương 5: Thế điện cực chuẩn và dãy điện hóa của kim loại.
const r = String.raw;

export default {
  title: "Thế điện cực chuẩn và dãy điện hóa của kim loại",
  goals: [
    r`Viết được cặp oxi hóa – khử của kim loại và hiểu thế điện cực chuẩn $E^\circ$ cho biết điều gì.`,
    r`Dùng dãy điện hóa để so sánh tính khử của kim loại và tính oxi hóa của ion kim loại.`,
    r`Dự đoán được chiều phản ứng giữa hai cặp oxi hóa – khử bằng quy tắc alpha.`,
  ],
  blocks: [
    { type: "heading", text: "Cặp oxi hóa – khử của kim loại" },
    {
      type: "text",
      text: r`Nguyên tử kim loại M nhường electron thành ion $\mathrm{M^{n+}}$. Ngược lại, ion $\mathrm{M^{n+}}$ nhận electron thành M: $\mathrm{M^{n+} + ne \rightleftharpoons M}$. Ion $\mathrm{M^{n+}}$ là dạng oxi hóa, kim loại M là dạng khử. Hai dạng này tạo thành một cặp oxi hóa – khử, viết là $\mathrm{M^{n+}/M}$ (dạng oxi hóa viết trước).`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{Cu^{2+} + 2e \rightleftharpoons Cu}$: cặp $\mathrm{Cu^{2+}/Cu}$.`,
        r`$\mathrm{Ag^+ + e \rightleftharpoons Ag}$: cặp $\mathrm{Ag^+/Ag}$.`,
        r`$\mathrm{Fe^{3+} + e \rightleftharpoons Fe^{2+}}$: cặp $\mathrm{Fe^{3+}/Fe^{2+}}$ (cả hai dạng đều là ion).`,
      ],
    },
    { type: "heading", text: "Thế điện cực chuẩn" },
    {
      type: "text",
      text: r`Mỗi cặp oxi hóa – khử có một mức "kéo electron" riêng. Đại lượng đo mức này là thế điện cực chuẩn, kí hiệu $E^\circ$, đơn vị là vôn (V). Không đo được thế của một điện cực riêng lẻ, nên người ta chọn một mốc: điện cực hydrogen chuẩn (cặp $\mathrm{2H^+/H_2}$, nồng độ $\mathrm{H^+}$ là 1 M, áp suất khí $\mathrm{H_2}$ là 1 bar) được quy ước có $E^\circ = 0{,}00$ V. Thế của các cặp khác được so với mốc này, ở điều kiện chuẩn: nồng độ ion 1 M, thường xét ở 25 °C.`,
    },
    {
      type: "key",
      title: "Ý nghĩa của thế điện cực chuẩn",
      text: r`$E^\circ$ của cặp $\mathrm{M^{n+}/M}$ càng lớn thì ion $\mathrm{M^{n+}}$ có tính oxi hóa càng mạnh và kim loại M có tính khử càng yếu. $E^\circ$ càng nhỏ thì kim loại M có tính khử càng mạnh và ion $\mathrm{M^{n+}}$ có tính oxi hóa càng yếu.`,
    },
    { type: "heading", text: "Dãy điện hóa của kim loại" },
    {
      type: "text",
      text: r`Xếp các cặp oxi hóa – khử theo chiều $E^\circ$ tăng dần, ta được dãy điện hóa. Đi từ trên xuống dưới bảng: tính oxi hóa của dạng oxi hóa tăng dần, tính khử của dạng khử giảm dần.`,
    },
    {
      type: "table",
      table: {
        head: ["Cặp oxi hóa – khử", r`$E^\circ$ (V)`],
        rows: [
          [r`$\mathrm{K^+/K}$`, r`$-2{,}93$`],
          [r`$\mathrm{Na^+/Na}$`, r`$-2{,}71$`],
          [r`$\mathrm{Mg^{2+}/Mg}$`, r`$-2{,}37$`],
          [r`$\mathrm{Al^{3+}/Al}$`, r`$-1{,}66$`],
          [r`$\mathrm{Zn^{2+}/Zn}$`, r`$-0{,}76$`],
          [r`$\mathrm{Fe^{2+}/Fe}$`, r`$-0{,}44$`],
          [r`$\mathrm{Ni^{2+}/Ni}$`, r`$-0{,}26$`],
          [r`$\mathrm{Sn^{2+}/Sn}$`, r`$-0{,}14$`],
          [r`$\mathrm{Pb^{2+}/Pb}$`, r`$-0{,}13$`],
          [r`$\mathrm{2H^+/H_2}$`, r`$0{,}00$`],
          [r`$\mathrm{Cu^{2+}/Cu}$`, r`$+0{,}34$`],
          [r`$\mathrm{Fe^{3+}/Fe^{2+}}$`, r`$+0{,}77$`],
          [r`$\mathrm{Ag^+/Ag}$`, r`$+0{,}80$`],
          [r`$\mathrm{Au^{3+}/Au}$`, r`$+1{,}50$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Đọc bảng: K đứng đầu nên K là kim loại có tính khử mạnh nhất trong bảng, còn $\mathrm{K^+}$ là ion có tính oxi hóa yếu nhất. Vàng đứng cuối nên Au rất khó bị oxi hóa, còn $\mathrm{Au^{3+}}$ có tính oxi hóa mạnh nhất trong bảng.`,
    },
    { type: "heading", text: "Dự đoán chiều phản ứng: quy tắc alpha" },
    {
      type: "text",
      text: r`Vì sao sắt đẩy được đồng ra khỏi dung dịch $\mathrm{CuSO_4}$ mà đồng không đẩy được sắt? Ion $\mathrm{Cu^{2+}}$ kéo electron mạnh hơn ion $\mathrm{Fe^{2+}}$ (vì $E^\circ$ lớn hơn), nên electron chuyển từ Fe sang $\mathrm{Cu^{2+}}$ chứ không chuyển theo chiều ngược lại.`,
    },
    {
      type: "key",
      title: "Quy tắc alpha",
      text: r`Giữa hai cặp oxi hóa – khử, phản ứng xảy ra theo chiều: chất oxi hóa mạnh hơn (của cặp có $E^\circ$ lớn hơn) tác dụng với chất khử mạnh hơn (của cặp có $E^\circ$ nhỏ hơn), tạo ra chất oxi hóa yếu hơn và chất khử yếu hơn. Ví dụ: $\mathrm{Fe + Cu^{2+} \to Fe^{2+} + Cu}$.`,
    },
    {
      type: "key",
      title: "Kim loại tác dụng với dung dịch acid",
      text: r`Kim loại có $E^\circ_{\mathrm{M^{n+}/M}} < 0$ khử được ion $\mathrm{H^+}$ trong dung dịch $\mathrm{HCl}$, $\mathrm{H_2SO_4}$ loãng thành khí $\mathrm{H_2}$. Ví dụ: $\mathrm{Zn + 2H^+ \to Zn^{2+} + H_2}$. Kim loại có $E^\circ > 0$ như Cu, Ag, Au thì không.`,
    },
    {
      type: "text",
      text: r`Lưu ý: K, Na có tính khử rất mạnh nên phản ứng ngay với nước trong dung dịch. Vì vậy không dùng K, Na để đẩy kim loại khác ra khỏi dung dịch muối.`,
    },
    {
      type: "example",
      q: r`Cho $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V và $E^\circ_{\mathrm{Fe^{3+}/Fe^{2+}}} = +0{,}77$ V. Đồng có tan được trong dung dịch $\mathrm{FeCl_3}$ không? Nếu có, viết phương trình ion.`,
      steps: [
        r`So sánh: $+0{,}77 > +0{,}34$ nên $\mathrm{Fe^{3+}}$ là chất oxi hóa mạnh hơn $\mathrm{Cu^{2+}}$, còn Cu là chất khử mạnh hơn $\mathrm{Fe^{2+}}$.`,
        r`Theo quy tắc alpha: chất oxi hóa mạnh hơn ($\mathrm{Fe^{3+}}$) tác dụng với chất khử mạnh hơn (Cu). Phản ứng xảy ra.`,
        r`Sản phẩm là dạng còn lại của mỗi cặp: $\mathrm{Fe^{2+}}$ và $\mathrm{Cu^{2+}}$.`,
        r`Cân bằng electron: Cu nhường 2e, mỗi $\mathrm{Fe^{3+}}$ nhận 1e nên cần 2 ion $\mathrm{Fe^{3+}}$.`,
        r`Kết luận: đồng tan, $\mathrm{Cu + 2Fe^{3+} \to Cu^{2+} + 2Fe^{2+}}$. Phản ứng này không tạo ra sắt kim loại.`,
      ],
    },
    {
      type: "example",
      q: r`Dựa vào bảng dãy điện hóa ở trên, sắp xếp các ion $\mathrm{Cu^{2+}}$, $\mathrm{Al^{3+}}$, $\mathrm{Ag^+}$, $\mathrm{Fe^{2+}}$ theo chiều tính oxi hóa tăng dần.`,
      steps: [
        r`Tra $E^\circ$: $\mathrm{Al^{3+}/Al}$ là $-1{,}66$ V; $\mathrm{Fe^{2+}/Fe}$ là $-0{,}44$ V; $\mathrm{Cu^{2+}/Cu}$ là $+0{,}34$ V; $\mathrm{Ag^+/Ag}$ là $+0{,}80$ V.`,
        r`$E^\circ$ càng lớn thì tính oxi hóa của ion càng mạnh.`,
        r`Xếp $E^\circ$ tăng dần: $-1{,}66 < -0{,}44 < +0{,}34 < +0{,}80$.`,
        r`Kết luận: tính oxi hóa tăng dần theo thứ tự $\mathrm{Al^{3+}}$, $\mathrm{Fe^{2+}}$, $\mathrm{Cu^{2+}}$, $\mathrm{Ag^+}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho thế điện cực chuẩn: $E^\circ_{\mathrm{Zn^{2+}/Zn}} = -0{,}76$ V; $E^\circ_{\mathrm{Fe^{2+}/Fe}} = -0{,}44$ V; $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V; $E^\circ_{\mathrm{Ag^+/Ag}} = +0{,}80$ V. Ở điều kiện chuẩn, ion nào có tính oxi hóa mạnh nhất?`,
      options: [r`$\mathrm{Zn^{2+}}$`, r`$\mathrm{Fe^{2+}}$`, r`$\mathrm{Ag^+}$`, r`$\mathrm{Cu^{2+}}$`],
      answer: 2,
      explain: r`Thế điện cực chuẩn càng lớn thì dạng oxi hóa có tính oxi hóa càng mạnh. Cặp $\mathrm{Ag^+/Ag}$ có $E^\circ$ lớn nhất ($+0{,}80$ V) nên $\mathrm{Ag^+}$ có tính oxi hóa mạnh nhất. $\mathrm{Zn^{2+}}$ có $E^\circ$ nhỏ nhất nên có tính oxi hóa yếu nhất.`,
    },
    {
      kind: "choice",
      q: r`Cho $E^\circ_{\mathrm{Zn^{2+}/Zn}} = -0{,}76$ V; $E^\circ_{\mathrm{Fe^{2+}/Fe}} = -0{,}44$ V; $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V; $E^\circ_{\mathrm{Ag^+/Ag}} = +0{,}80$ V. Ở điều kiện chuẩn, phản ứng nào sau đây không xảy ra?`,
      options: [
        r`$\mathrm{Cu + Fe^{2+} \to Cu^{2+} + Fe}$`,
        r`$\mathrm{Fe + Cu^{2+} \to Fe^{2+} + Cu}$`,
        r`$\mathrm{Zn + Fe^{2+} \to Zn^{2+} + Fe}$`,
        r`$\mathrm{Cu + 2Ag^+ \to Cu^{2+} + 2Ag}$`,
      ],
      answer: 0,
      steps: [
        r`Phản ứng xảy ra khi chất khử thuộc cặp có $E^\circ$ nhỏ hơn, chất oxi hóa thuộc cặp có $E^\circ$ lớn hơn.`,
        r`Ba phản ứng Fe với $\mathrm{Cu^{2+}}$, Zn với $\mathrm{Fe^{2+}}$, Cu với $\mathrm{Ag^+}$ đều đúng điều kiện này nên xảy ra.`,
        r`Với Cu và $\mathrm{Fe^{2+}}$: chất khử Cu thuộc cặp có $E^\circ = +0{,}34$ V, lớn hơn $-0{,}44$ V của cặp $\mathrm{Fe^{2+}/Fe}$.`,
        r`Vậy Cu không khử được $\mathrm{Fe^{2+}}$: phản ứng $\mathrm{Cu + Fe^{2+}}$ không xảy ra.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong giờ thực hành, một nhóm học sinh có bốn lá kim loại: kẽm, sắt, đồng, bạc và các dung dịch $\mathrm{HCl}$ 1 M, $\mathrm{CuSO_4}$ 1 M, $\mathrm{FeCl_3}$ 1 M. Cho biết $E^\circ$ (V) của các cặp: $\mathrm{Zn^{2+}/Zn}$: $-0{,}76$; $\mathrm{Fe^{2+}/Fe}$: $-0{,}44$; $\mathrm{2H^+/H_2}$: $0{,}00$; $\mathrm{Cu^{2+}/Cu}$: $+0{,}34$; $\mathrm{Fe^{3+}/Fe^{2+}}$: $+0{,}77$; $\mathrm{Ag^+/Ag}$: $+0{,}80$.`,
      statements: [
        {
          text: r`Lá kẽm và lá sắt đều tan trong dung dịch $\mathrm{HCl}$ và có khí $\mathrm{H_2}$ thoát ra.`,
          answer: true,
          explain: r`Hai cặp $\mathrm{Zn^{2+}/Zn}$ và $\mathrm{Fe^{2+}/Fe}$ đều có $E^\circ < 0$, nên Zn và Fe khử được $\mathrm{H^+}$ thành $\mathrm{H_2}$.`,
        },
        {
          text: r`Nhúng lá đồng vào dung dịch $\mathrm{FeCl_3}$, đồng đẩy được sắt kim loại ra khỏi muối.`,
          answer: false,
          explain: r`Cu chỉ khử được $\mathrm{Fe^{3+}}$ thành $\mathrm{Fe^{2+}}$: $\mathrm{Cu + 2Fe^{3+} \to Cu^{2+} + 2Fe^{2+}}$. Cu không khử được $\mathrm{Fe^{2+}}$ thành Fe vì $+0{,}34 > -0{,}44$.`,
        },
        {
          text: r`Nhúng lá bạc vào dung dịch $\mathrm{CuSO_4}$, thấy đồng màu đỏ bám lên lá bạc.`,
          answer: false,
          explain: r`Cặp $\mathrm{Ag^+/Ag}$ có $E^\circ$ lớn hơn cặp $\mathrm{Cu^{2+}/Cu}$, nên Ag có tính khử yếu hơn Cu và không khử được $\mathrm{Cu^{2+}}$. Không có hiện tượng gì.`,
        },
        {
          text: r`Trong bốn kim loại trên, kẽm có tính khử mạnh nhất.`,
          answer: true,
          explain: r`Cặp $\mathrm{Zn^{2+}/Zn}$ có $E^\circ$ nhỏ nhất ($-0{,}76$ V) trong bốn cặp kim loại, nên Zn có tính khử mạnh nhất.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Cho $E^\circ$ (V) của các cặp: $\mathrm{Mg^{2+}/Mg}$: $-2{,}37$; $\mathrm{Fe^{2+}/Fe}$: $-0{,}44$; $\mathrm{Cu^{2+}/Cu}$: $+0{,}34$; $\mathrm{Ag^+/Ag}$: $+0{,}80$. Dãy nào xếp các kim loại theo chiều tính khử giảm dần?`,
      options: [r`Ag, Cu, Fe, Mg`, r`Mg, Cu, Fe, Ag`, r`Fe, Mg, Cu, Ag`, r`Mg, Fe, Cu, Ag`],
      answer: 3,
      explain: r`$E^\circ$ càng nhỏ thì kim loại có tính khử càng mạnh. Xếp $E^\circ$ tăng dần: $-2{,}37 < -0{,}44 < +0{,}34 < +0{,}80$, nên tính khử giảm dần theo thứ tự Mg, Fe, Cu, Ag. Dãy Ag, Cu, Fe, Mg là chiều tính khử tăng dần.`,
    },
    {
      kind: "short",
      q: r`Để thu hồi bạc từ dung dịch thải, người ta nhúng một lá đồng vào 250 mL dung dịch $\mathrm{AgNO_3}$ 0,4 M. Khi toàn bộ ion $\mathrm{Ag^+}$ đã phản ứng và bạc sinh ra bám hết vào lá đồng, khối lượng lá kim loại tăng bao nhiêu gam so với ban đầu? (Làm tròn kết quả đến hàng phần mười.) Cho nguyên tử khối: Cu = 64; Ag = 108.`,
      answer: "7,6",
      steps: [
        r`Phản ứng: $\mathrm{Cu + 2Ag^+ \to Cu^{2+} + 2Ag}$.`,
        r`Số mol $\mathrm{Ag^+}$: $0{,}25 \cdot 0{,}4 = 0{,}1$ mol.`,
        r`Số mol Cu tan: $0{,}1 : 2 = 0{,}05$ mol, tức $0{,}05 \cdot 64 = 3{,}2$ g.`,
        r`Khối lượng Ag bám vào: $0{,}1 \cdot 108 = 10{,}8$ g.`,
        r`Khối lượng lá kim loại tăng: $10{,}8 - 3{,}2 = 7{,}6$ g.`,
      ],
    },
  ],
};
