// Hóa học 12, chương 5: Điện phân (nóng chảy, dung dịch, ứng dụng, định luật Faraday).
const r = String.raw;

export default {
  title: "Điện phân",
  goals: [
    r`Hiểu điện phân là gì và xác định được quá trình xảy ra ở cathode, anode.`,
    r`Viết được phương trình điện phân nóng chảy và điện phân dung dịch với điện cực trơ theo đúng thứ tự.`,
    r`Nêu được ứng dụng của điện phân: sản xuất nhôm, sản xuất $\mathrm{NaOH}$ và $\mathrm{Cl_2}$, tinh chế đồng, mạ điện.`,
    r`Tính được lượng chất hoặc thời gian điện phân bằng công thức $n_e = \dfrac{I \cdot t}{F}$.`,
  ],
  blocks: [
    { type: "heading", text: "Điện phân là gì?" },
    {
      type: "text",
      text: r`Pin Galvani dùng phản ứng oxi hóa – khử tự xảy ra để tạo ra dòng điện. Điện phân làm ngược lại: dùng dòng điện một chiều để ép một phản ứng oxi hóa – khử không tự xảy ra phải xảy ra. Điện phân là quá trình oxi hóa – khử xảy ra trên bề mặt các điện cực khi có dòng điện một chiều đi qua chất điện li nóng chảy hoặc dung dịch chất điện li.`,
    },
    {
      type: "key",
      title: "Điện cực trong bình điện phân",
      text: r`Cathode nối với cực âm của nguồn điện: cation đi về đây và nhận electron (quá trình khử). Anode nối với cực dương của nguồn điện: anion đi về đây và nhường electron (quá trình oxi hóa). Giống như ở pin, cathode luôn là nơi xảy ra sự khử, anode luôn là nơi xảy ra sự oxi hóa. Chỉ có dấu của điện cực là ngược với pin.`,
    },
    { type: "heading", text: "Điện phân nóng chảy" },
    {
      type: "text",
      text: r`Khi nóng chảy, hợp chất ion phân li thành các ion chuyển động tự do và không có nước. Cách này dùng để điều chế các kim loại hoạt động mạnh như Na, K, Mg, Ca, Al, vì ion của chúng rất khó bị khử.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{NaCl}$ nóng chảy. Cathode: $\mathrm{Na^+ + e \to Na}$. Anode: $\mathrm{2Cl^- \to Cl_2 + 2e}$. Phương trình chung: $\mathrm{2NaCl \to 2Na + Cl_2}$.`,
        r`$\mathrm{Al_2O_3}$ nóng chảy. Cathode: $\mathrm{Al^{3+} + 3e \to Al}$. Anode: $\mathrm{2O^{2-} \to O_2 + 4e}$. Phương trình chung: $\mathrm{2Al_2O_3 \to 4Al + 3O_2}$.`,
      ],
    },
    { type: "heading", text: "Điện phân dung dịch với điện cực trơ" },
    {
      type: "text",
      text: r`Trong dung dịch còn có nước, và nước cũng có thể bị khử hoặc bị oxi hóa. Vì vậy phải xét xem ở mỗi điện cực, chất nào bị điện phân trước. Điện cực trơ (than chì, platinum) chỉ dẫn điện, không tham gia phản ứng.`,
    },
    {
      type: "key",
      title: "Thứ tự ở cathode",
      text: r`Chất có tính oxi hóa mạnh hơn bị khử trước. Ví dụ dung dịch chứa $\mathrm{Ag^+}$ và $\mathrm{Cu^{2+}}$ thì $\mathrm{Ag^+}$ bị khử trước. Các ion kim loại từ $\mathrm{Al^{3+}}$ trở về trước trong dãy điện hóa ($\mathrm{K^+}$, $\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$, $\mathrm{Al^{3+}}$) không bị khử trong dung dịch. Khi đó nước bị khử: $\mathrm{2H_2O + 2e \to H_2 + 2OH^-}$.`,
    },
    {
      type: "key",
      title: "Thứ tự ở anode",
      text: r`Chất có tính khử mạnh hơn bị oxi hóa trước. Các ion $\mathrm{Cl^-}$, $\mathrm{Br^-}$ bị oxi hóa trước nước: $\mathrm{2Cl^- \to Cl_2 + 2e}$. Các ion $\mathrm{SO_4^{2-}}$, $\mathrm{NO_3^-}$ không bị oxi hóa. Khi đó nước bị oxi hóa: $\mathrm{2H_2O \to O_2 + 4H^+ + 4e}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Dung dịch", "Ở cathode", "Ở anode", "Phương trình chung"],
        rows: [
          [
            r`$\mathrm{CuSO_4}$`,
            r`$\mathrm{Cu^{2+} + 2e \to Cu}$`,
            r`$\mathrm{2H_2O \to O_2 + 4H^+ + 4e}$`,
            r`$\mathrm{2CuSO_4 + 2H_2O \to 2Cu + O_2 + 2H_2SO_4}$`,
          ],
          [
            r`$\mathrm{NaCl}$ (có màng ngăn)`,
            r`$\mathrm{2H_2O + 2e \to H_2 + 2OH^-}$`,
            r`$\mathrm{2Cl^- \to Cl_2 + 2e}$`,
            r`$\mathrm{2NaCl + 2H_2O \to 2NaOH + H_2 + Cl_2}$`,
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Điện phân dung dịch $\mathrm{NaCl}$ bão hòa có màng ngăn là cách sản xuất $\mathrm{NaOH}$, $\mathrm{Cl_2}$ và $\mathrm{H_2}$ trong công nghiệp. Màng ngăn giữ không cho $\mathrm{Cl_2}$ ở anode gặp $\mathrm{NaOH}$ ở cathode. Nếu bỏ màng ngăn, hai chất này phản ứng với nhau: $\mathrm{Cl_2 + 2NaOH \to NaCl + NaClO + H_2O}$. Dung dịch thu được là nước Javel, dùng để tẩy trắng và khử trùng.`,
    },
    { type: "heading", text: "Ứng dụng của điện phân" },
    {
      type: "list",
      items: [
        r`Sản xuất nhôm: điện phân $\mathrm{Al_2O_3}$ hòa tan trong cryolite ($\mathrm{Na_3AlF_6}$) nóng chảy. $\mathrm{Al_2O_3}$ nóng chảy ở trên 2000 °C, còn hỗn hợp với cryolite nóng chảy ở khoảng 900 – 1000 °C nên tiết kiệm nhiều năng lượng. Cryolite còn giúp hỗn hợp dẫn điện tốt hơn. Nhôm lỏng tạo ra ở cathode. Khí $\mathrm{O_2}$ sinh ra ở anode đốt cháy anode than chì thành $\mathrm{CO}$, $\mathrm{CO_2}$, nên anode bị ăn mòn dần và phải thay định kì.`,
        r`Tinh chế đồng: anode là đồng thô, cathode là lá đồng tinh khiết, dung dịch điện phân là $\mathrm{CuSO_4}$. Ở anode đồng tan ra: $\mathrm{Cu \to Cu^{2+} + 2e}$ (anode tan). Ở cathode: $\mathrm{Cu^{2+} + 2e \to Cu}$, đồng tinh khiết bám vào. Các kim loại quý như bạc, vàng không tan, lắng xuống đáy bình.`,
        r`Mạ điện: vật cần mạ là cathode, kim loại dùng để mạ là anode, dung dịch chứa ion của kim loại mạ. Ví dụ mạ bạc: anode là bạc, dung dịch chứa $\mathrm{Ag^+}$, bạc bám đều lên vật ở cathode.`,
      ],
    },
    { type: "heading", text: "Định luật Faraday" },
    {
      type: "text",
      text: r`Lượng chất sinh ra ở điện cực tỉ lệ với lượng điện đã đi qua bình điện phân. Điện lượng là $q = I \cdot t$. Một mol electron mang điện lượng $F = 96\,500$ C.`,
    },
    {
      type: "key",
      title: "Số mol electron trao đổi",
      text: r`$n_e = \dfrac{I \cdot t}{F}$, trong đó $I$ là cường độ dòng điện (A), $t$ là thời gian (giây), $F = 96\,500$ C/mol. Có $n_e$ rồi, dựa vào quá trình ở điện cực để suy ra số mol chất. Ví dụ $\mathrm{Cu^{2+} + 2e \to Cu}$ thì $n_{\mathrm{Cu}} = \dfrac{n_e}{2}$.`,
    },
    {
      type: "example",
      q: r`Điện phân dung dịch $\mathrm{CuSO_4}$ dư với điện cực trơ, cường độ dòng điện 2 A trong 1930 giây. Tính khối lượng đồng bám vào cathode. Cho Cu = 64; $F = 96\,500$ C/mol.`,
      steps: [
        r`Số mol electron: $n_e = \dfrac{I \cdot t}{F} = \dfrac{2 \cdot 1930}{96\,500} = 0{,}04$ mol.`,
        r`Ở cathode: $\mathrm{Cu^{2+} + 2e \to Cu}$.`,
        r`Số mol Cu: $n_{\mathrm{Cu}} = \dfrac{0{,}04}{2} = 0{,}02$ mol.`,
        r`Khối lượng Cu: $0{,}02 \cdot 64 = 1{,}28$ g.`,
      ],
    },
    {
      type: "example",
      q: r`Cần mạ một lớp bạc nặng 2,16 g lên một chiếc thìa bằng dòng điện 0,5 A. Tính thời gian mạ, coi hiệu suất là 100%. Cho Ag = 108; $F = 96\,500$ C/mol.`,
      steps: [
        r`Chiếc thìa là cathode: $\mathrm{Ag^+ + e \to Ag}$.`,
        r`Số mol Ag: $2{,}16 : 108 = 0{,}02$ mol, nên $n_e = 0{,}02$ mol.`,
        r`Từ $n_e = \dfrac{I \cdot t}{F}$ suy ra $t = \dfrac{n_e \cdot F}{I}$.`,
        r`$t = \dfrac{0{,}02 \cdot 96\,500}{0{,}5} = 3860$ giây.`,
        r`Vậy cần mạ trong 3860 giây, tức khoảng 64 phút.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong công nghiệp, người ta điện phân dung dịch $\mathrm{NaCl}$ bão hòa với điện cực trơ, có màng ngăn. Khí thoát ra ở cathode là`,
      options: [r`$\mathrm{H_2}$.`, r`$\mathrm{Cl_2}$.`, r`$\mathrm{O_2}$.`, r`$\mathrm{HCl}$.`],
      answer: 0,
      explain: r`Ion $\mathrm{Na^+}$ không bị khử trong dung dịch, nên ở cathode nước bị khử: $\mathrm{2H_2O + 2e \to H_2 + 2OH^-}$. Khí $\mathrm{Cl_2}$ sinh ra ở anode, không phải ở cathode.`,
    },
    {
      kind: "choice",
      q: r`Kim loại nào sau đây chỉ điều chế được bằng phương pháp điện phân nóng chảy, không thu được ở cathode khi điện phân dung dịch muối của nó?`,
      options: [r`Đồng.`, r`Bạc.`, r`Nhôm.`, r`Kẽm.`],
      answer: 2,
      explain: r`Ion $\mathrm{Al^{3+}}$ có tính oxi hóa rất yếu, trong dung dịch nước sẽ bị khử thay cho nó. Vì vậy nhôm được sản xuất bằng cách điện phân $\mathrm{Al_2O_3}$ nóng chảy. Các ion $\mathrm{Cu^{2+}}$, $\mathrm{Ag^+}$, $\mathrm{Zn^{2+}}$ đều bị khử được trong dung dịch.`,
    },
    {
      kind: "tf",
      q: r`Một nhà máy luyện nhôm điện phân $\mathrm{Al_2O_3}$ hòa tan trong cryolite nóng chảy, dùng các điện cực than chì. Cho nguyên tử khối: Al = 27.`,
      statements: [
        {
          text: r`Nhôm được tạo ra ở cathode.`,
          answer: true,
          explain: r`Ion $\mathrm{Al^{3+}}$ đi về cathode và bị khử: $\mathrm{Al^{3+} + 3e \to Al}$.`,
        },
        {
          text: r`Cryolite giúp hạ nhiệt độ nóng chảy của hỗn hợp, nhờ đó tiết kiệm năng lượng.`,
          answer: true,
          explain: r`$\mathrm{Al_2O_3}$ nóng chảy ở trên 2000 °C. Hòa tan trong cryolite thì hỗn hợp nóng chảy ở khoảng 900 – 1000 °C, đồng thời dẫn điện tốt hơn.`,
        },
        {
          text: r`Anode than chì không bị tiêu hao trong quá trình điện phân.`,
          answer: false,
          explain: r`Khí $\mathrm{O_2}$ sinh ra ở anode ở nhiệt độ cao đốt cháy than chì thành $\mathrm{CO}$ và $\mathrm{CO_2}$. Anode bị ăn mòn dần và phải thay định kì.`,
        },
        {
          text: r`Để thu được 5,4 kg nhôm, cần 600 mol electron đi qua bình điện phân (coi hiệu suất 100%).`,
          answer: true,
          steps: [
            r`Số mol Al: $5400 : 27 = 200$ mol.`,
            r`Ở cathode: $\mathrm{Al^{3+} + 3e \to Al}$, nên $n_e = 3 \cdot n_{\mathrm{Al}}$.`,
            r`$n_e = 3 \cdot 200 = 600$ mol. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Điện phân 200 mL dung dịch $\mathrm{CuSO_4}$ 0,5 M với điện cực trơ, cường độ dòng điện 5 A trong 1930 giây. Coi hiệu suất điện phân là 100%. Cho Cu = 64; $F = 96\,500$ C/mol.`,
      statements: [
        {
          text: r`Ở anode có khí $\mathrm{O_2}$ thoát ra.`,
          answer: true,
          explain: r`Ion $\mathrm{SO_4^{2-}}$ không bị oxi hóa, nên ở anode nước bị oxi hóa: $\mathrm{2H_2O \to O_2 + 4H^+ + 4e}$.`,
        },
        {
          text: r`Trong quá trình điện phân, pH của dung dịch tăng dần.`,
          answer: false,
          explain: r`Ở anode sinh ra ion $\mathrm{H^+}$ (dung dịch có thêm $\mathrm{H_2SO_4}$), nên pH của dung dịch giảm dần.`,
        },
        {
          text: r`Sau 1930 giây, trong dung dịch vẫn còn ion $\mathrm{Cu^{2+}}$.`,
          answer: true,
          steps: [
            r`Số mol $\mathrm{Cu^{2+}}$ ban đầu: $0{,}2 \cdot 0{,}5 = 0{,}1$ mol.`,
            r`Số mol electron: $n_e = \dfrac{5 \cdot 1930}{96\,500} = 0{,}1$ mol.`,
            r`Số mol $\mathrm{Cu^{2+}}$ bị khử: $0{,}1 : 2 = 0{,}05$ mol, nhỏ hơn $0{,}1$ mol.`,
            r`Còn $0{,}05$ mol $\mathrm{Cu^{2+}}$ trong dung dịch. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Khối lượng cathode tăng 6,4 g.`,
          answer: false,
          steps: [
            r`Số mol electron: $n_e = \dfrac{5 \cdot 1930}{96\,500} = 0{,}1$ mol.`,
            r`Ở cathode: $\mathrm{Cu^{2+} + 2e \to Cu}$, nên $n_{\mathrm{Cu}} = 0{,}05$ mol.`,
            r`Khối lượng Cu bám vào: $0{,}05 \cdot 64 = 3{,}2$ g, không phải 6,4 g. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một xưởng cơ khí mạ nickel lên một chi tiết bằng thép. Cần phủ 1,77 g nickel lên chi tiết, dùng dung dịch $\mathrm{NiSO_4}$ và dòng điện không đổi 2 A. Coi hiệu suất là 100%. Thời gian mạ là bao nhiêu giây? Cho Ni = 59; $F = 96\,500$ C/mol.`,
      answer: "2895",
      steps: [
        r`Chi tiết thép là cathode: $\mathrm{Ni^{2+} + 2e \to Ni}$.`,
        r`Số mol Ni: $1{,}77 : 59 = 0{,}03$ mol.`,
        r`Số mol electron: $n_e = 2 \cdot 0{,}03 = 0{,}06$ mol.`,
        r`Thời gian: $t = \dfrac{n_e \cdot F}{I} = \dfrac{0{,}06 \cdot 96\,500}{2}$.`,
        r`$t = 2895$ giây.`,
      ],
    },
    {
      kind: "short",
      q: r`Điện phân dung dịch $\mathrm{NaCl}$ bão hòa (điện cực trơ, có màng ngăn) với cường độ dòng điện 10 A trong 965 giây. Coi hiệu suất là 100% và dung dịch còn dư $\mathrm{NaCl}$. Thể tích khí $\mathrm{Cl_2}$ thu được ở anode, đo ở điều kiện chuẩn (25 °C, 1 bar), là bao nhiêu lít? (Làm tròn kết quả đến hàng phần trăm.) Cho $F = 96\,500$ C/mol; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      answer: "1,24",
      steps: [
        r`Số mol electron: $n_e = \dfrac{10 \cdot 965}{96\,500} = 0{,}1$ mol.`,
        r`Ở anode: $\mathrm{2Cl^- \to Cl_2 + 2e}$, nên $n_{\mathrm{Cl_2}} = 0{,}1 : 2 = 0{,}05$ mol.`,
        r`Thể tích: $V = 0{,}05 \cdot 24{,}79 = 1{,}2395$ L.`,
        r`Làm tròn đến hàng phần trăm: $V \approx 1{,}24$ L.`,
      ],
    },
  ],
};
