// Hóa học 10, chương 1: Nguyên tố hóa học, kí hiệu nguyên tử, đồng vị và nguyên tử khối trung bình.
const r = String.raw;

export default {
  title: "Nguyên tố hóa học, đồng vị và nguyên tử khối trung bình",
  goals: [
    r`Nêu được khái niệm nguyên tố hóa học, số hiệu nguyên tử và kí hiệu nguyên tử.`,
    r`Nêu được khái niệm đồng vị và nhận ra các nguyên tử là đồng vị của nhau.`,
    r`Tính được nguyên tử khối trung bình từ phần trăm số nguyên tử các đồng vị, và tính ngược lại phần trăm đồng vị.`,
  ],
  blocks: [
    { type: "heading", text: "Nguyên tố hóa học" },
    {
      type: "key",
      title: "Nguyên tố hóa học",
      text: r`Nguyên tố hóa học là tập hợp những nguyên tử có cùng số đơn vị điện tích hạt nhân (cùng số proton $Z$). Số $Z$ quyết định nguyên tử thuộc nguyên tố nào: mọi nguyên tử có $Z = 8$ đều là oxygen.`,
    },
    {
      type: "text",
      text: r`Kí hiệu nguyên tử $^{A}_{Z}\mathrm{X}$ cho biết đầy đủ về một nguyên tử: X là kí hiệu nguyên tố, $Z$ là số hiệu nguyên tử, $A$ là số khối. Từ đó tính được số neutron $N = A - Z$.`,
    },
    { type: "heading", text: "Đồng vị" },
    {
      type: "text",
      text: r`Các nguyên tử của cùng một nguyên tố có thể có số neutron khác nhau. Ví dụ hydrogen có ba đồng vị: $^{1}_{1}\mathrm{H}$ (không có neutron), $^{2}_{1}\mathrm{H}$ (deuterium, 1 neutron) và $^{3}_{1}\mathrm{H}$ (tritium, 2 neutron).`,
    },
    {
      type: "key",
      title: "Đồng vị",
      text: r`Đồng vị là những nguyên tử của cùng một nguyên tố: cùng số proton nhưng khác số neutron, do đó khác số khối. Các đồng vị có tính chất hóa học gần như giống nhau vì có cùng số electron.`,
    },
    {
      type: "list",
      items: [
        r`Đồng vị bền và đồng vị phóng xạ: $^{12}\mathrm{C}$ bền; $^{14}\mathrm{C}$ phóng xạ, được dùng để xác định tuổi của mẫu vật cổ.`,
        r`Đồng vị phóng xạ $^{131}\mathrm{I}$ dùng trong chẩn đoán và điều trị bệnh tuyến giáp; $^{60}\mathrm{Co}$ dùng trong xạ trị.`,
      ],
    },
    { type: "heading", text: "Nguyên tử khối và nguyên tử khối trung bình" },
    {
      type: "text",
      text: r`Nguyên tử khối là khối lượng tương đối của một nguyên tử, tính bằng amu. Vì khối lượng electron rất nhỏ, nguyên tử khối xấp xỉ bằng số khối. Trong tự nhiên, mỗi nguyên tố thường là hỗn hợp nhiều đồng vị với tỉ lệ gần như không đổi, nên ta dùng nguyên tử khối trung bình.`,
    },
    {
      type: "key",
      title: "Công thức nguyên tử khối trung bình",
      text: r`$\overline{A} = \dfrac{a \cdot A_1 + b \cdot A_2 + \dots}{100}$, trong đó $a$, $b$, ... là phần trăm số nguyên tử của các đồng vị có số khối $A_1$, $A_2$, ... (tổng các phần trăm bằng $100$).`,
    },
    {
      type: "example",
      q: r`Chlorine trong tự nhiên gồm hai đồng vị: $^{35}\mathrm{Cl}$ chiếm $75{,}77\%$ và $^{37}\mathrm{Cl}$ chiếm $24{,}23\%$ số nguyên tử. Tính nguyên tử khối trung bình của chlorine (coi nguyên tử khối bằng số khối).`,
      steps: [
        r`Áp dụng công thức: $\overline{A} = \dfrac{75{,}77 \cdot 35 + 24{,}23 \cdot 37}{100}$.`,
        r`Tử số: $2651{,}95 + 896{,}51 = 3548{,}46$.`,
        r`$\overline{A} \approx 35{,}48$. Trong bài tập thường làm tròn là $35{,}5$.`,
      ],
    },
    {
      type: "example",
      q: r`Đồng có hai đồng vị $^{63}\mathrm{Cu}$ và $^{65}\mathrm{Cu}$. Nguyên tử khối trung bình của đồng là $63{,}54$. Tính phần trăm số nguyên tử của mỗi đồng vị.`,
      steps: [
        r`Gọi phần trăm số nguyên tử của $^{63}\mathrm{Cu}$ là $x$, của $^{65}\mathrm{Cu}$ là $100 - x$.`,
        r`$\dfrac{63x + 65(100 - x)}{100} = 63{,}54$.`,
        r`$6500 - 2x = 6354$, nên $x = 73$.`,
        r`$^{63}\mathrm{Cu}$ chiếm $73\%$, $^{65}\mathrm{Cu}$ chiếm $27\%$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Những nguyên tử nào sau đây là đồng vị của cùng một nguyên tố?`,
      options: [
        r`$^{40}_{18}\mathrm{Ar}$ và $^{40}_{20}\mathrm{Ca}$.`,
        r`$^{14}_{6}\mathrm{C}$ và $^{14}_{7}\mathrm{N}$.`,
        r`$^{16}_{8}\mathrm{O}$ và $^{18}_{8}\mathrm{O}$.`,
        r`$^{23}_{11}\mathrm{Na}$ và $^{24}_{12}\mathrm{Mg}$.`,
      ],
      answer: 2,
      explain: r`Đồng vị phải có cùng số proton $Z$. Chỉ $^{16}_{8}\mathrm{O}$ và $^{18}_{8}\mathrm{O}$ cùng có $Z = 8$ (khác số neutron: $8$ và $10$). Cặp Ar và Ca cùng số khối nhưng khác $Z$ nên là hai nguyên tố khác nhau.`,
    },
    {
      kind: "short",
      q: r`Boron có hai đồng vị bền $^{10}\mathrm{B}$ và $^{11}\mathrm{B}$; nguyên tử khối trung bình của boron là $10{,}81$. Đồng vị $^{10}\mathrm{B}$ chiếm bao nhiêu phần trăm số nguyên tử boron? (Làm tròn đến hàng đơn vị.)`,
      answer: "19",
      steps: [
        r`Gọi phần trăm $^{10}\mathrm{B}$ là $x$, thì $^{11}\mathrm{B}$ chiếm $100 - x$.`,
        r`$\dfrac{10x + 11(100 - x)}{100} = 10{,}81$.`,
        r`$1100 - x = 1081$, nên $x = 19$.`,
        r`$^{10}\mathrm{B}$ chiếm $19\%$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Hydrogen có hai đồng vị bền $^{1}\mathrm{H}$ và $^{2}\mathrm{H}$; chlorine có hai đồng vị bền $^{35}\mathrm{Cl}$ và $^{37}\mathrm{Cl}$.`,
      statements: [
        {
          text: r`Nguyên tử $^{2}\mathrm{H}$ có $1$ proton và $1$ neutron.`,
          answer: true,
          explain: r`$Z = 1$ nên có $1$ proton; $N = 2 - 1 = 1$ neutron.`,
        },
        {
          text: r`Hai đồng vị $^{35}\mathrm{Cl}$ và $^{37}\mathrm{Cl}$ có tính chất hóa học khác hẳn nhau vì có số khối khác nhau.`,
          answer: false,
          explain: r`Tính chất hóa học do lớp vỏ electron quyết định. Hai đồng vị có cùng $17$ electron nên tính chất hóa học gần như giống nhau.`,
        },
        {
          text: r`Từ các đồng vị trên tạo được $4$ loại phân tử $\mathrm{HCl}$ khác nhau về thành phần đồng vị.`,
          answer: true,
          steps: [
            r`Mỗi phân tử HCl có $1$ nguyên tử H và $1$ nguyên tử Cl.`,
            r`H có $2$ cách chọn, Cl có $2$ cách chọn.`,
            r`Số loại phân tử: $2 \cdot 2 = 4$ ($^{1}\mathrm{H}^{35}\mathrm{Cl}$, $^{1}\mathrm{H}^{37}\mathrm{Cl}$, $^{2}\mathrm{H}^{35}\mathrm{Cl}$, $^{2}\mathrm{H}^{37}\mathrm{Cl}$). Phát biểu đúng.`,
          ],
        },
        {
          text: r`Phân tử $^{2}\mathrm{H}^{37}\mathrm{Cl}$ có phân tử khối lớn nhất, xấp xỉ $38$.`,
          answer: false,
          explain: r`Phân tử khối của $^{2}\mathrm{H}^{37}\mathrm{Cl}$ xấp xỉ $2 + 37 = 39$. Đây đúng là phân tử nặng nhất, nhưng giá trị là $39$, không phải $38$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Carbon có hai đồng vị $^{12}\mathrm{C}$, $^{13}\mathrm{C}$; oxygen có ba đồng vị $^{16}\mathrm{O}$, $^{17}\mathrm{O}$, $^{18}\mathrm{O}$. Có thể tạo ra tối đa bao nhiêu loại phân tử $\mathrm{CO_2}$ khác nhau về thành phần đồng vị?`,
      answer: "12",
      steps: [
        r`Mỗi phân tử $\mathrm{CO_2}$ có $1$ nguyên tử C và $2$ nguyên tử O.`,
        r`Cặp hai nguyên tử O: hai nguyên tử giống nhau có $3$ cách ($^{16}\mathrm{O}$-$^{16}\mathrm{O}$, $^{17}\mathrm{O}$-$^{17}\mathrm{O}$, $^{18}\mathrm{O}$-$^{18}\mathrm{O}$); hai nguyên tử khác nhau có $3$ cách. Tổng $6$ cách.`,
        r`C có $2$ cách chọn.`,
        r`Số loại phân tử: $2 \cdot 6 = 12$.`,
      ],
    },
    {
      kind: "short",
      q: r`Chlorine gồm hai đồng vị $^{35}\mathrm{Cl}$ và $^{37}\mathrm{Cl}$, nguyên tử khối trung bình là $35{,}5$. Calcium có nguyên tử khối $40$. Phần trăm khối lượng của đồng vị $^{37}\mathrm{Cl}$ trong $\mathrm{CaCl_2}$ là bao nhiêu? (Làm tròn đến hàng phần mười.)`,
      answer: "16,7",
      steps: [
        r`Tìm phần trăm số nguyên tử: gọi $^{37}\mathrm{Cl}$ chiếm $x\%$, thì $35(100 - x) + 37x = 3550$, nên $x = 25$.`,
        r`Xét $1$ mol $\mathrm{CaCl_2}$: $M = 40 + 2 \cdot 35{,}5 = 111$ gam, chứa $2$ mol Cl.`,
        r`Số mol $^{37}\mathrm{Cl}$: $2 \cdot 0{,}25 = 0{,}5$ mol, có khối lượng $0{,}5 \cdot 37 = 18{,}5$ gam.`,
        r`Phần trăm khối lượng: $\dfrac{18{,}5}{111} \cdot 100\% \approx 16{,}67\%$, làm tròn: $16{,}7$.`,
      ],
    },
  ],
};
