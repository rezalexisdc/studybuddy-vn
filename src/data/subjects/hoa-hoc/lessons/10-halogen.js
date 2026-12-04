// Hóa học 10, chương 7: Đơn chất halogen: trạng thái, màu sắc, xu hướng tính oxi hóa; phản ứng với kim loại, hydrogen, nước, dung dịch NaOH, phản ứng giữa các halogen; điều chế và ứng dụng chlorine.
const r = String.raw;

export default {
  title: "Đơn chất halogen",
  goals: [
    r`Nêu được trạng thái, màu sắc và xu hướng biến đổi nhiệt độ sôi, nhiệt độ nóng chảy của các halogen $\mathrm{F_2}$, $\mathrm{Cl_2}$, $\mathrm{Br_2}$, $\mathrm{I_2}$.`,
    r`Giải thích được tính oxi hóa giảm dần từ fluorine đến iodine; viết được phương trình phản ứng của halogen với kim loại, hydrogen, nước, dung dịch sodium hydroxide và muối halide.`,
    r`Trình bày được cách điều chế chlorine trong phòng thí nghiệm, trong công nghiệp và một số ứng dụng của halogen.`,
  ],
  blocks: [
    { type: "heading", text: "Nhóm VIIA: các halogen" },
    {
      type: "text",
      text: r`Nhóm VIIA gồm fluorine (F), chlorine (Cl), bromine (Br), iodine (I) và hai nguyên tố phóng xạ hiếm gặp. Nguyên tử halogen có $7$ electron lớp ngoài cùng ($ns^2 np^5$), chỉ thiếu $1$ electron để đạt cấu hình bền của khí hiếm. Vì vậy halogen rất dễ nhận thêm $1$ electron: chúng là những phi kim điển hình, có tính oxi hóa mạnh. Trong tự nhiên, halogen chỉ tồn tại ở dạng hợp chất, chủ yếu là muối halide như $\mathrm{NaCl}$ trong nước biển.`,
    },
    {
      type: "text",
      text: r`Đơn chất halogen là phân tử hai nguyên tử $\mathrm{X_2}$, liên kết cộng hóa trị không phân cực. Trong hợp chất, fluorine chỉ có số oxi hóa $-1$; chlorine, bromine, iodine có số oxi hóa $-1$ và còn có thể có $+1$, $+3$, $+5$, $+7$.`,
    },
    {
      type: "table",
      table: {
        head: ["Đơn chất", "Thể (25 °C)", "Màu", "Độ âm điện của nguyên tố"],
        rows: [
          [r`$\mathrm{F_2}$`, "Khí", "Lục nhạt (vàng nhạt)", r`$3{,}98$`],
          [r`$\mathrm{Cl_2}$`, "Khí", "Vàng lục", r`$3{,}16$`],
          [r`$\mathrm{Br_2}$`, "Lỏng", "Nâu đỏ", r`$2{,}96$`],
          [r`$\mathrm{I_2}$`, "Rắn", "Tím đen, dễ thăng hoa thành hơi màu tím", r`$2{,}66$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Từ $\mathrm{F_2}$ đến $\mathrm{I_2}$, phân tử lớn và nặng dần nên tương tác van der Waals giữa các phân tử mạnh dần: nhiệt độ nóng chảy, nhiệt độ sôi tăng dần và màu đậm dần. Các halogen đều độc; hơi chlorine và bromine gây tổn thương đường hô hấp.`,
    },
    {
      type: "key",
      title: "Xu hướng tính oxi hóa",
      text: r`Tính oxi hóa của các halogen giảm dần: $\mathrm{F_2 > Cl_2 > Br_2 > I_2}$. Từ F đến I, bán kính nguyên tử tăng, độ âm điện giảm, nên khả năng nhận electron giảm dần. Fluorine là phi kim có tính oxi hóa mạnh nhất.`,
    },
    { type: "heading", text: "Tính chất hóa học" },
    {
      type: "list",
      items: [
        r`Với kim loại: tạo muối halide. $\mathrm{2Na + Cl_2 \to 2NaCl}$. Chlorine đưa sắt lên số oxi hóa cao: $\mathrm{2Fe + 3Cl_2 \xrightarrow{t^\circ} 2FeCl_3}$, còn iodine yếu hơn chỉ tạo $\mathrm{FeI_2}$.`,
        r`Với hydrogen: tạo hydrogen halide $\mathrm{H_2 + X_2 \to 2HX}$. Fluorine nổ mạnh ngay cả trong bóng tối, ở nhiệt độ rất thấp. Hỗn hợp $\mathrm{H_2}$ và $\mathrm{Cl_2}$ nổ khi chiếu sáng. Bromine cần đun nóng. Iodine cần đun nóng mạnh và phản ứng là thuận nghịch.`,
        r`Với nước: fluorine phân hủy nước mãnh liệt $\mathrm{2F_2 + 2H_2O \to 4HF + O_2}$. Chlorine phản ứng một phần, thuận nghịch: $\mathrm{Cl_2 + H_2O \rightleftharpoons HCl + HClO}$ (nước chlorine). Bromine phản ứng chậm hơn, iodine hầu như không phản ứng.`,
        r`Với dung dịch $\mathrm{NaOH}$ ở nhiệt độ thường: $\mathrm{Cl_2 + 2NaOH \to NaCl + NaClO + H_2O}$. Dung dịch thu được là nước Javel, dùng để tẩy màu, sát khuẩn. Ở khoảng $70\,^\circ\mathrm{C}$: $\mathrm{3Cl_2 + 6NaOH \to 5NaCl + NaClO_3 + 3H_2O}$.`,
      ],
    },
    {
      type: "text",
      text: r`Trong phản ứng của chlorine với nước và với dung dịch $\mathrm{NaOH}$, một phần nguyên tử Cl (số oxi hóa $0$) xuống $-1$, phần còn lại lên $+1$ (hoặc $+5$). Chlorine vừa là chất oxi hóa vừa là chất khử: đây là phản ứng tự oxi hóa – tự khử.`,
    },
    { type: "heading", text: "Halogen mạnh đẩy halogen yếu" },
    {
      type: "text",
      text: r`Halogen có tính oxi hóa mạnh hơn đẩy được halogen yếu hơn ra khỏi dung dịch muối halide của nó:`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{Cl_2 + 2NaBr \to 2NaCl + Br_2}$ (dung dịch chuyển sang màu vàng nâu).`,
        r`$\mathrm{Cl_2 + 2KI \to 2KCl + I_2}$ và $\mathrm{Br_2 + 2NaI \to 2NaBr + I_2}$. Iodine sinh ra làm hồ tinh bột chuyển màu xanh tím.`,
        r`Ngược lại, $\mathrm{Br_2}$ không phản ứng với $\mathrm{NaCl}$, $\mathrm{I_2}$ không phản ứng với $\mathrm{NaBr}$ hay $\mathrm{NaCl}$.`,
      ],
    },
    { type: "heading", text: "Điều chế và ứng dụng chlorine" },
    {
      type: "list",
      items: [
        r`Trong phòng thí nghiệm: cho hydrochloric acid đặc tác dụng với chất oxi hóa mạnh. $\mathrm{MnO_2 + 4HCl \xrightarrow{t^\circ} MnCl_2 + Cl_2 + 2H_2O}$, hoặc $\mathrm{2KMnO_4 + 16HCl \to 2KCl + 2MnCl_2 + 5Cl_2 + 8H_2O}$ (không cần đun).`,
        r`Trong công nghiệp: điện phân dung dịch $\mathrm{NaCl}$ bão hòa có màng ngăn: $\mathrm{2NaCl + 2H_2O \to 2NaOH + H_2 + Cl_2}$. Cùng lúc thu được ba sản phẩm có ích.`,
        r`Ứng dụng: khử trùng nước sinh hoạt và nước bể bơi (nhờ $\mathrm{HClO}$ diệt vi khuẩn), sản xuất nước Javel, hydrochloric acid, nhựa PVC. Ngoài ra, hợp chất của fluorine có trong kem đánh răng ($\mathrm{NaF}$) và chất chống dính Teflon; cồn iodine dùng để sát trùng vết thương.`,
      ],
    },
    {
      type: "example",
      q: r`Cho $3{,}16$ gam $\mathrm{KMnO_4}$ tác dụng hết với dung dịch $\mathrm{HCl}$ đặc, dư. Tính thể tích khí $\mathrm{Cl_2}$ thu được ở điều kiện chuẩn ($25\,^\circ\mathrm{C}$, $1$ bar). Cho $\mathrm{K} = 39$, $\mathrm{Mn} = 55$, $\mathrm{O} = 16$; thể tích mol khí ở điều kiện chuẩn là $24{,}79$ L/mol. Làm tròn đến hàng phần trăm.`,
      steps: [
        r`$M_{\mathrm{KMnO_4}} = 39 + 55 + 4 \times 16 = 158$ g/mol, nên $n_{\mathrm{KMnO_4}} = \dfrac{3{,}16}{158} = 0{,}02$ mol.`,
        r`Phương trình: $\mathrm{2KMnO_4 + 16HCl \to 2KCl + 2MnCl_2 + 5Cl_2 + 8H_2O}$.`,
        r`Cứ $2$ mol $\mathrm{KMnO_4}$ tạo $5$ mol $\mathrm{Cl_2}$: $n_{\mathrm{Cl_2}} = \dfrac{0{,}02 \times 5}{2} = 0{,}05$ mol.`,
        r`$V = 0{,}05 \times 24{,}79 = 1{,}2395$ L.`,
        r`Làm tròn: khoảng $1{,}24$ L khí $\mathrm{Cl_2}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở điều kiện thường, halogen nào sau đây là chất lỏng màu nâu đỏ?`,
      options: [r`Chlorine.`, r`Bromine.`, r`Iodine.`, r`Fluorine.`],
      answer: 1,
      explain: r`Ở $25\,^\circ\mathrm{C}$, fluorine và chlorine là chất khí, iodine là chất rắn màu tím đen. Bromine là halogen duy nhất ở thể lỏng, có màu nâu đỏ và dễ bay hơi.`,
    },
    {
      kind: "choice",
      q: r`Phản ứng nào sau đây không xảy ra?`,
      options: [r`$\mathrm{Cl_2 + 2NaBr \to 2NaCl + Br_2}$`, r`$\mathrm{Cl_2 + 2KI \to 2KCl + I_2}$`, r`$\mathrm{Br_2 + 2NaCl \to 2NaBr + Cl_2}$`, r`$\mathrm{Br_2 + 2KI \to 2KBr + I_2}$`],
      answer: 2,
      steps: [
        r`Tính oxi hóa: $\mathrm{Cl_2 > Br_2 > I_2}$. Halogen mạnh hơn mới đẩy được halogen yếu hơn ra khỏi muối.`,
        r`$\mathrm{Cl_2}$ đẩy được $\mathrm{Br_2}$ và $\mathrm{I_2}$; $\mathrm{Br_2}$ đẩy được $\mathrm{I_2}$.`,
        r`$\mathrm{Br_2}$ yếu hơn $\mathrm{Cl_2}$ nên không đẩy được chlorine ra khỏi $\mathrm{NaCl}$. Phản ứng này không xảy ra.`,
      ],
    },
    {
      kind: "short",
      q: r`Đun nóng $8{,}7$ gam $\mathrm{MnO_2}$ với dung dịch $\mathrm{HCl}$ đặc, dư. Tính thể tích khí $\mathrm{Cl_2}$ (lít) thu được ở điều kiện chuẩn. Cho $\mathrm{Mn} = 55$, $\mathrm{O} = 16$; thể tích mol khí ở điều kiện chuẩn là $24{,}79$ L/mol. (Làm tròn kết quả đến hàng phần trăm.)`,
      answer: "2,48",
      steps: [
        r`$M_{\mathrm{MnO_2}} = 55 + 32 = 87$ g/mol, nên $n_{\mathrm{MnO_2}} = \dfrac{8{,}7}{87} = 0{,}1$ mol.`,
        r`$\mathrm{MnO_2 + 4HCl \xrightarrow{t^\circ} MnCl_2 + Cl_2 + 2H_2O}$: $1$ mol $\mathrm{MnO_2}$ tạo $1$ mol $\mathrm{Cl_2}$.`,
        r`$n_{\mathrm{Cl_2}} = 0{,}1$ mol, $V = 0{,}1 \times 24{,}79 = 2{,}479$ L.`,
        r`Làm tròn đến hàng phần trăm: $2{,}48$.`,
      ],
    },
    {
      kind: "short",
      q: r`Đốt $11{,}2$ gam bột sắt trong khí chlorine dư, phản ứng xảy ra hoàn toàn. Tính khối lượng muối (gam) thu được. Cho $\mathrm{Fe} = 56$, $\mathrm{Cl} = 35{,}5$. (Làm tròn kết quả đến hàng phần mười.)`,
      answer: "32,5",
      steps: [
        r`Chlorine có tính oxi hóa mạnh, đưa sắt lên số oxi hóa $+3$: $\mathrm{2Fe + 3Cl_2 \xrightarrow{t^\circ} 2FeCl_3}$.`,
        r`$n_{\mathrm{Fe}} = \dfrac{11{,}2}{56} = 0{,}2$ mol, nên $n_{\mathrm{FeCl_3}} = 0{,}2$ mol.`,
        r`$M_{\mathrm{FeCl_3}} = 56 + 3 \times 35{,}5 = 162{,}5$ g/mol.`,
        r`$m = 0{,}2 \times 162{,}5 = 32{,}5$ gam.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về tính chất hóa học của halogen.`,
      statements: [
        {
          text: r`Iodine có tính oxi hóa mạnh hơn bromine.`,
          answer: false,
          explain: r`Tính oxi hóa giảm dần từ $\mathrm{F_2}$ đến $\mathrm{I_2}$. Bromine mạnh hơn iodine, nên $\mathrm{Br_2}$ đẩy được $\mathrm{I_2}$ ra khỏi dung dịch $\mathrm{KI}$.`,
        },
        {
          text: r`Fluorine phản ứng mãnh liệt với nước, giải phóng khí oxygen.`,
          answer: true,
          explain: r`$\mathrm{2F_2 + 2H_2O \to 4HF + O_2}$. Fluorine oxi hóa được cả oxygen trong nước.`,
        },
        {
          text: r`Dẫn khí chlorine vào dung dịch $\mathrm{NaOH}$ ở nhiệt độ thường thu được nước Javel chứa $\mathrm{NaCl}$ và $\mathrm{NaClO}$.`,
          answer: true,
          explain: r`$\mathrm{Cl_2 + 2NaOH \to NaCl + NaClO + H_2O}$. Sodium hypochlorite $\mathrm{NaClO}$ có tính oxi hóa mạnh, dùng để tẩy màu và sát khuẩn.`,
        },
        {
          text: r`Sắt cháy trong khí chlorine tạo ra iron(II) chloride $\mathrm{FeCl_2}$.`,
          answer: false,
          explain: r`Chlorine có tính oxi hóa mạnh, đưa sắt lên số oxi hóa cao nhất $+3$, tạo iron(III) chloride $\mathrm{FeCl_3}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong phản ứng $\mathrm{Cl_2 + 2NaOH \to NaCl + NaClO + H_2O}$, chlorine đóng vai trò`,
      options: [r`chỉ là chất oxi hóa.`, r`chỉ là chất khử.`, r`không là chất oxi hóa, cũng không là chất khử.`, r`vừa là chất oxi hóa, vừa là chất khử.`],
      answer: 3,
      steps: [
        r`Trong $\mathrm{Cl_2}$, Cl có số oxi hóa $0$.`,
        r`Trong $\mathrm{NaCl}$, Cl có số oxi hóa $-1$: một nguyên tử Cl nhận electron, đóng vai trò chất oxi hóa.`,
        r`Trong $\mathrm{NaClO}$, Cl có số oxi hóa $+1$: nguyên tử Cl còn lại nhường electron, đóng vai trò chất khử.`,
        r`Vậy chlorine vừa là chất oxi hóa, vừa là chất khử.`,
      ],
    },
  ],
};
