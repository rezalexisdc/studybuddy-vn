// Hóa học 10, chương 4: Lập phương trình phản ứng oxi hóa – khử bằng phương pháp thăng bằng electron; ý nghĩa trong thực tiễn.
const r = String.raw;

export default {
  title: "Cân bằng phản ứng oxi hóa – khử bằng phương pháp thăng bằng electron",
  goals: [
    r`Lập được phương trình hóa học của phản ứng oxi hóa – khử theo bốn bước của phương pháp thăng bằng electron.`,
    r`Dùng tỉ lệ số mol từ phương trình đã cân bằng để tính toán, ví dụ trong chuẩn độ bằng thuốc tím.`,
    r`Nêu được một số phản ứng oxi hóa – khử quan trọng trong thực tiễn.`,
  ],
  blocks: [
    { type: "heading", text: "Nguyên tắc" },
    {
      type: "key",
      title: "Nguyên tắc thăng bằng electron",
      text: r`Trong phản ứng oxi hóa – khử, tổng số electron do chất khử nhường bằng tổng số electron mà chất oxi hóa nhận.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: xác định số oxi hóa của các nguyên tố có số oxi hóa thay đổi; tìm chất oxi hóa, chất khử.`,
        r`Bước 2: viết quá trình oxi hóa và quá trình khử.`,
        r`Bước 3: tìm hệ số thích hợp cho mỗi quá trình sao cho số electron nhường bằng số electron nhận (dùng bội chung nhỏ nhất).`,
        r`Bước 4: đặt hệ số vào chất oxi hóa, chất khử và sản phẩm tương ứng; cân bằng tiếp các nguyên tố còn lại, thường theo thứ tự: kim loại, gốc acid (hay môi trường), hydrogen, cuối cùng kiểm tra oxygen.`,
      ],
    },
    {
      type: "example",
      q: r`Lập phương trình phản ứng: $\mathrm{Al + HNO_3 \to Al(NO_3)_3 + NO + H_2O}$.`,
      steps: [
        r`Bước 1: Al từ $0$ lên $+3$ (chất khử); N từ $+5$ (trong $\mathrm{HNO_3}$) xuống $+2$ (trong NO): $\mathrm{HNO_3}$ là chất oxi hóa.`,
        r`Bước 2: oxi hóa $\mathrm{\overset{0}{Al} \to \overset{+3}{Al} + 3e}$; khử $\mathrm{\overset{+5}{N} + 3e \to \overset{+2}{N}}$.`,
        r`Bước 3: hai quá trình cùng trao đổi $3$ electron, nên hệ số đều là $1$.`,
        r`Bước 4: $\mathrm{1Al}$, $\mathrm{1Al(NO_3)_3}$, $\mathrm{1NO}$. Số N bên phải: $3 + 1 = 4$, nên cần $\mathrm{4HNO_3}$. Số H: $4$, nên có $\mathrm{2H_2O}$.`,
        r`Kiểm tra O: trái $4 \cdot 3 = 12$; phải $9 + 1 + 2 = 12$.`,
        r`Phương trình: $\mathrm{Al + 4HNO_3 \to Al(NO_3)_3 + NO + 2H_2O}$.`,
      ],
    },
    {
      type: "example",
      q: r`Lập phương trình phản ứng: $\mathrm{KMnO_4 + HCl \to KCl + MnCl_2 + Cl_2 + H_2O}$.`,
      steps: [
        r`Mn từ $+7$ xuống $+2$: $\mathrm{KMnO_4}$ là chất oxi hóa. Cl từ $-1$ lên $0$: HCl là chất khử.`,
        r`Khử: $\mathrm{\overset{+7}{Mn} + 5e \to \overset{+2}{Mn}}$. Oxi hóa: $\mathrm{2\overset{-1}{Cl} \to \overset{0}{Cl_2} + 2e}$.`,
        r`Bội chung nhỏ nhất của $5$ và $2$ là $10$: nhân quá trình khử với $2$, quá trình oxi hóa với $5$.`,
        r`Đặt hệ số: $\mathrm{2KMnO_4 \to 2MnCl_2}$, $\mathrm{5Cl_2}$; K: $\mathrm{2KCl}$.`,
        r`Cl bên phải: $2 + 2 \cdot 2 + 5 \cdot 2 = 16$, nên $\mathrm{16HCl}$; H: $16$, nên $\mathrm{8H_2O}$. Kiểm tra O: $8 = 8$.`,
        r`Phương trình: $\mathrm{2KMnO_4 + 16HCl \to 2KCl + 2MnCl_2 + 5Cl_2 + 8H_2O}$.`,
      ],
    },
    { type: "heading", text: "Phản ứng oxi hóa – khử trong thực tiễn" },
    {
      type: "list",
      items: [
        r`Đốt cháy nhiên liệu (than, xăng, gas) cung cấp năng lượng: $\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O}$.`,
        r`Luyện kim: khử oxide kim loại trong lò cao bằng $\mathrm{CO}$.`,
        r`Sự gỉ của kim loại, quá trình quang hợp, hô hấp, pin và acquy đều dựa trên phản ứng oxi hóa – khử.`,
        r`Chuẩn độ bằng thuốc tím: $\mathrm{10FeSO_4 + 2KMnO_4 + 8H_2SO_4 \to 5Fe_2(SO_4)_3 + K_2SO_4 + 2MnSO_4 + 8H_2O}$. Ion $\mathrm{MnO_4^-}$ (tím) bị khử thành $\mathrm{Mn^{2+}}$ gần như không màu, nên khi dư một giọt thuốc tím dung dịch có màu hồng nhạt: đó là điểm kết thúc chuẩn độ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: r`Cân bằng phương trình phản ứng của đồng với nitric acid đặc: $\mathrm{Cu + HNO_3 \to Cu(NO_3)_2 + NO_2 + H_2O}$ với hệ số là các số nguyên tối giản. Tổng các hệ số của phương trình là bao nhiêu?`,
      answer: "10",
      steps: [
        r`Cu từ $0$ lên $+2$: $\mathrm{Cu \to Cu^{2+} + 2e}$. N từ $+5$ xuống $+4$: $\mathrm{N^{+5} + 1e \to N^{+4}}$.`,
        r`Thăng bằng electron: $1$ Cu nhường $2$ electron, cần $2$ nguyên tử N nhận, nên có $\mathrm{2NO_2}$.`,
        r`N bên phải: $2$ (trong muối) $+ 2$ ($\mathrm{NO_2}$) $= 4$, nên $\mathrm{4HNO_3}$; H: $\mathrm{2H_2O}$.`,
        r`Phương trình: $\mathrm{Cu + 4HNO_3 \to Cu(NO_3)_2 + 2NO_2 + 2H_2O}$. Kiểm tra O: $12 = 6 + 4 + 2$.`,
        r`Tổng hệ số: $1 + 4 + 1 + 2 + 2 = 10$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong phương trình $\mathrm{MnO_2 + HCl \to MnCl_2 + Cl_2 + H_2O}$ đã cân bằng với hệ số nguyên tối giản, hệ số của HCl là`,
      options: [r`$2$.`, r`$4$.`, r`$6$.`, r`$8$.`],
      answer: 1,
      steps: [
        r`Mn: $+4 + 2e \to +2$. Cl: $2Cl^{-1} \to Cl_2 + 2e$. Hai quá trình cùng trao đổi $2$ electron.`,
        r`Hệ số: $\mathrm{1MnO_2}$, $\mathrm{1MnCl_2}$, $\mathrm{1Cl_2}$.`,
        r`Cl bên phải: $2 + 2 = 4$, nên $\mathrm{4HCl}$; H: $\mathrm{2H_2O}$; O: $2 = 2$.`,
        r`$\mathrm{MnO_2 + 4HCl \to MnCl_2 + Cl_2 + 2H_2O}$: hệ số của HCl là $4$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho phản ứng $\mathrm{Mg + HNO_3 \to Mg(NO_3)_2 + N_2O + H_2O}$. Sau khi cân bằng với hệ số nguyên tối giản, tỉ lệ số phân tử $\mathrm{HNO_3}$ đóng vai trò chất oxi hóa và số phân tử $\mathrm{HNO_3}$ tham gia phản ứng là`,
      options: [r`$1 : 5$.`, r`$1 : 4$.`, r`$2 : 5$.`, r`$1 : 10$.`],
      answer: 0,
      steps: [
        r`Mg: $0 \to +2 + 2e$. N: $2N^{+5} + 8e \to N_2^{+1}$ (hai nguyên tử N, mỗi nguyên tử nhận $4$ electron).`,
        r`Thăng bằng: $4$ Mg nhường $8$ electron cho $1$ phân tử $\mathrm{N_2O}$.`,
        r`$\mathrm{4Mg(NO_3)_2}$ chứa $8$ N; cộng $2$ N trong $\mathrm{N_2O}$: cần $\mathrm{10HNO_3}$; H: $\mathrm{5H_2O}$.`,
        r`$\mathrm{4Mg + 10HNO_3 \to 4Mg(NO_3)_2 + N_2O + 5H_2O}$.`,
        r`Chỉ $2$ phân tử $\mathrm{HNO_3}$ bị khử thành $\mathrm{N_2O}$. Tỉ lệ $2 : 10 = 1 : 5$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Để xác định nồng độ dung dịch $\mathrm{FeSO_4}$, người ta chuẩn độ bằng dung dịch $\mathrm{KMnO_4}$ trong môi trường $\mathrm{H_2SO_4}$: $\mathrm{10FeSO_4 + 2KMnO_4 + 8H_2SO_4 \to 5Fe_2(SO_4)_3 + K_2SO_4 + 2MnSO_4 + 8H_2O}$.`,
      statements: [
        {
          text: r`$\mathrm{KMnO_4}$ đóng vai trò chất oxi hóa, Mn từ $+7$ xuống $+2$.`,
          answer: true,
          explain: r`Mn trong $\mathrm{KMnO_4}$ có số oxi hóa $+7$, trong $\mathrm{MnSO_4}$ là $+2$: nhận $5$ electron, là chất oxi hóa.`,
        },
        {
          text: r`$\mathrm{H_2SO_4}$ là chất khử trong phản ứng.`,
          answer: false,
          explain: r`S trong $\mathrm{H_2SO_4}$ giữ số oxi hóa $+6$ ở mọi sản phẩm. $\mathrm{H_2SO_4}$ chỉ tạo môi trường acid. Chất khử là $\mathrm{FeSO_4}$ (Fe từ $+2$ lên $+3$).`,
        },
        {
          text: r`Cứ $1$ mol $\mathrm{KMnO_4}$ phản ứng vừa đủ với $5$ mol $\mathrm{FeSO_4}$.`,
          answer: true,
          explain: r`Theo phương trình, $2$ mol $\mathrm{KMnO_4}$ phản ứng với $10$ mol $\mathrm{FeSO_4}$, tức tỉ lệ $1 : 5$. Cũng có thể suy ra từ electron: mỗi Mn nhận $5$ electron, mỗi Fe nhường $1$ electron.`,
        },
        {
          text: r`Để oxi hóa hết $20{,}0$ mL dung dịch $\mathrm{FeSO_4}$ $0{,}1$ M cần $10{,}0$ mL dung dịch $\mathrm{KMnO_4}$ $0{,}02$ M.`,
          answer: false,
          steps: [
            r`$n_{\mathrm{FeSO_4}} = 0{,}020 \cdot 0{,}1 = 0{,}002$ mol.`,
            r`$n_{\mathrm{KMnO_4}} = \dfrac{0{,}002}{5} = 0{,}0004$ mol.`,
            r`$V = \dfrac{0{,}0004}{0{,}02} = 0{,}020$ L $= 20{,}0$ mL, không phải $10{,}0$ mL. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cân bằng phương trình phản ứng của đồng với nitric acid loãng: $\mathrm{Cu + HNO_3 \to Cu(NO_3)_2 + NO + H_2O}$ với hệ số nguyên tối giản. Hệ số của $\mathrm{HNO_3}$ là bao nhiêu?`,
      answer: "8",
      steps: [
        r`Cu: $0 \to +2 + 2e$. N: $+5 + 3e \to +2$.`,
        r`Bội chung nhỏ nhất của $2$ và $3$ là $6$: $3$ Cu và $2$ NO.`,
        r`N bên phải: $3 \cdot 2 + 2 = 8$, nên $\mathrm{8HNO_3}$; H: $\mathrm{4H_2O}$. Kiểm tra O: $24 = 18 + 2 + 4$.`,
        r`$\mathrm{3Cu + 8HNO_3 \to 3Cu(NO_3)_2 + 2NO + 4H_2O}$: hệ số của $\mathrm{HNO_3}$ là $8$.`,
      ],
    },
  ],
};
