// Toán 11, chương 8: Công thức nhân xác suất cho hai biến cố độc lập.
import { tree } from "../figures.js";

const r = String.raw;

// Tầng thứ nhất là An, tầng thứ hai là Bình; hai bạn ném độc lập. Chữ ở giữa cây (x = 130) được thu nhỏ
// để không đè lên các nhánh.
const figTree = tree({
  branches: [
    { p: "0,8", name: "Trúng", children: [{ p: "0,7", name: "Trúng" }, { p: "0,3", name: "Trượt" }] },
    { p: "0,2", name: "Trượt", children: [{ p: "0,7", name: "Trúng" }, { p: "0,3", name: "Trượt" }] },
  ],
}).replace(/(<text x="130" [^>]*)>/g, '$1 font-size="10">');

export default {
  title: "Công thức nhân xác suất cho hai biến cố độc lập",
  goals: [
    r`Dùng được công thức $P(AB) = P(A) \cdot P(B)$ cho hai biến cố độc lập.`,
    r`Kiểm tra được hai biến cố có độc lập hay không bằng công thức nhân.`,
    r`Phối hợp công thức nhân, công thức cộng và biến cố đối để tính xác suất trong bài toán thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Công thức nhân" },
    {
      type: "text",
      text: r`Nhắc lại: hai biến cố $A$ và $B$ độc lập nếu việc $A$ xảy ra hay không không làm thay đổi xác suất của $B$, và ngược lại. Ví dụ: gieo một đồng xu và tung một con xúc xắc; hai bạn ở hai lớp khác nhau cùng làm bài kiểm tra.`,
    },
    {
      type: "key",
      title: "Công thức nhân xác suất",
      text: r`Nếu $A$ và $B$ là hai biến cố độc lập thì $P(AB) = P(A) \cdot P(B)$. Ngược lại, nếu $P(AB) = P(A) \cdot P(B)$ thì $A$ và $B$ độc lập. Khi $A$ và $B$ độc lập, các cặp $A$ và $\overline{B}$, $\overline{A}$ và $B$, $\overline{A}$ và $\overline{B}$ cũng độc lập.`,
    },
    {
      type: "text",
      text: r`Công thức mở rộng cho nhiều biến cố độc lập: nếu $A_1, A_2, \ldots, A_n$ độc lập thì xác suất để tất cả cùng xảy ra bằng tích các xác suất $P(A_1) \cdot P(A_2) \cdots P(A_n)$.`,
    },
    {
      type: "example",
      q: r`Gieo một con xúc xắc cân đối. Xét các biến cố $A$: "Số chấm là số chẵn", $B$: "Số chấm chia hết cho $3$", $C$: "Số chấm không nhỏ hơn $4$". Hỏi $A$ và $B$ có độc lập không? $A$ và $C$ có độc lập không?`,
      steps: [
        r`$A = \{2; 4; 6\}$, $B = \{3; 6\}$, $C = \{4; 5; 6\}$. Do đó $P(A) = \dfrac{1}{2}$, $P(B) = \dfrac{1}{3}$, $P(C) = \dfrac{1}{2}$.`,
        r`$AB = \{6\}$, nên $P(AB) = \dfrac{1}{6}$. Lại có $P(A) \cdot P(B) = \dfrac{1}{2} \cdot \dfrac{1}{3} = \dfrac{1}{6}$.`,
        r`$P(AB) = P(A) \cdot P(B)$, nên $A$ và $B$ độc lập.`,
        r`$AC = \{4; 6\}$, nên $P(AC) = \dfrac{1}{3}$, còn $P(A) \cdot P(C) = \dfrac{1}{4}$. Hai số khác nhau.`,
        r`Vậy $A$ và $B$ độc lập; $A$ và $C$ không độc lập.`,
      ],
    },
    { type: "heading", text: "Phối hợp với công thức cộng và biến cố đối" },
    {
      type: "list",
      items: [
        r`"Cả hai cùng xảy ra": nhân các xác suất (khi độc lập).`,
        r`"Đúng một xảy ra": tách thành các trường hợp xung khắc, tính từng trường hợp bằng công thức nhân rồi cộng lại.`,
        r`"Ít nhất một xảy ra": dùng biến cố đối. Lấy $1$ trừ đi xác suất "không có biến cố nào xảy ra"; xác suất này lại tính bằng công thức nhân.`,
      ],
    },
    {
      type: "example",
      q: r`Hai bạn An và Bình cùng ném bóng vào rổ, mỗi người ném một quả, độc lập với nhau. Xác suất ném trúng của An là $0{,}8$, của Bình là $0{,}7$. Tính xác suất để: cả hai cùng ném trúng; chỉ có đúng một bạn ném trúng; có ít nhất một bạn ném trúng.`,
      figure: figTree,
      steps: [
        r`Gọi $A$: "An ném trúng", $B$: "Bình ném trúng". $A$, $B$ độc lập, $P(\overline{A}) = 0{,}2$, $P(\overline{B}) = 0{,}3$. Sơ đồ cây: tầng thứ nhất là An, tầng thứ hai là Bình.`,
        r`Cả hai trúng: $P(AB) = 0{,}8 \cdot 0{,}7 = 0{,}56$.`,
        r`Đúng một bạn trúng gồm hai trường hợp xung khắc $A\overline{B}$ và $\overline{A}B$: $0{,}8 \cdot 0{,}3 + 0{,}2 \cdot 0{,}7 = 0{,}24 + 0{,}14 = 0{,}38$.`,
        r`Không bạn nào trúng: $P(\overline{A}\,\overline{B}) = 0{,}2 \cdot 0{,}3 = 0{,}06$. Ít nhất một bạn trúng: $1 - 0{,}06 = 0{,}94$.`,
        r`Vậy ba xác suất lần lượt là $0{,}56$; $0{,}38$; $0{,}94$. Kiểm tra: $0{,}56 + 0{,}38 + 0{,}06 = 1$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: dùng $P(AB) = P(A) \cdot P(B)$ cho hai biến cố không độc lập, ví dụ lấy lần lượt hai viên bi từ cùng một hộp mà không trả lại. Lỗi thứ hai: tính "ít nhất một" bằng cách cộng các xác suất; tổng đó có thể vượt quá $1$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hai biến cố độc lập $A$, $B$ với $P(A) = 0{,}4$ và $P(B) = 0{,}5$. Khi đó $P(A \cup B)$ bằng`,
      options: [r`$0{,}9$`, r`$0{,}7$`, r`$0{,}2$`, r`$0{,}8$`],
      answer: 1,
      steps: [
        r`$A$, $B$ độc lập: $P(AB) = 0{,}4 \cdot 0{,}5 = 0{,}2$.`,
        r`Công thức cộng: $P(A \cup B) = P(A) + P(B) - P(AB)$.`,
        r`$P(A \cup B) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một xưởng có ba máy hoạt động độc lập. Trong một ca, xác suất bị hỏng của các máy lần lượt là $0{,}1$; $0{,}2$; $0{,}25$. Xác suất để trong ca đó có ít nhất một máy bị hỏng là`,
      options: [r`$0{,}54$`, r`$0{,}005$`, r`$0{,}55$`, r`$0{,}46$`],
      answer: 3,
      steps: [
        r`Biến cố đối: "Không máy nào hỏng". Xác suất không hỏng của ba máy: $0{,}9$; $0{,}8$; $0{,}75$.`,
        r`Ba máy độc lập, nên xác suất không máy nào hỏng là $0{,}9 \cdot 0{,}8 \cdot 0{,}75 = 0{,}54$.`,
        r`Xác suất có ít nhất một máy hỏng: $1 - 0{,}54 = 0{,}46$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Hộp I có $3$ viên bi đỏ và $2$ viên bi xanh. Hộp II có $4$ viên bi đỏ và $6$ viên bi xanh. Lấy ngẫu nhiên từ mỗi hộp một viên bi. Gọi $A$: "Viên bi lấy từ hộp I màu đỏ", $B$: "Viên bi lấy từ hộp II màu đỏ".`,
      statements: [
        {
          text: r`Xác suất để cả hai viên bi đều màu đỏ là $0{,}24$.`,
          answer: true,
          steps: [r`Hai lần lấy ở hai hộp khác nhau nên $A$, $B$ độc lập, $P(A) = \dfrac{3}{5} = 0{,}6$, $P(B) = \dfrac{4}{10} = 0{,}4$.`, r`$P(AB) = 0{,}6 \cdot 0{,}4 = 0{,}24$.`, r`Mệnh đề đúng.`],
        },
        {
          text: r`Xác suất để hai viên bi cùng màu là $0{,}48$.`,
          answer: true,
          steps: [r`Cùng màu gồm hai trường hợp xung khắc: cùng đỏ $AB$ và cùng xanh $\overline{A}\,\overline{B}$.`, r`$P(\overline{A}\,\overline{B}) = 0{,}4 \cdot 0{,}6 = 0{,}24$.`, r`Xác suất cùng màu: $0{,}24 + 0{,}24 = 0{,}48$. Mệnh đề đúng.`],
        },
        {
          text: r`Xác suất để có ít nhất một viên bi đỏ là $0{,}6$.`,
          answer: false,
          steps: [r`Biến cố đối: cả hai viên đều xanh, có xác suất $0{,}24$.`, r`Xác suất có ít nhất một viên đỏ: $1 - 0{,}24 = 0{,}76$.`, r`Không phải $0{,}6$. Mệnh đề sai.`],
        },
        {
          text: r`Hai biến cố $A$ và "Hai viên bi cùng màu" độc lập.`,
          answer: false,
          steps: [
            r`Gọi $C$: "Hai viên bi cùng màu", $P(C) = 0{,}48$. Biến cố $AC$ là "hai viên cùng đỏ", tức là $AB$: $P(AC) = 0{,}24$.`,
            r`$P(A) \cdot P(C) = 0{,}6 \cdot 0{,}48 = 0{,}288$.`,
            r`$P(AC) \neq P(A) \cdot P(C)$, nên $A$ và $C$ không độc lập. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một xạ thủ bắn $3$ viên đạn vào bia, các lần bắn độc lập, xác suất trúng mỗi lần là $0{,}6$. Tính xác suất để xạ thủ bắn trúng đúng $2$ viên (làm tròn kết quả đến hàng phần trăm).`,
      answer: "0,43",
      steps: [
        r`Đúng $2$ viên trúng gồm ba trường hợp xung khắc: trượt lần thứ nhất, hoặc thứ hai, hoặc thứ ba (hai lần còn lại trúng).`,
        r`Mỗi trường hợp có xác suất $0{,}6 \cdot 0{,}6 \cdot 0{,}4 = 0{,}144$ (công thức nhân cho ba lần bắn độc lập).`,
        r`Cộng lại: $3 \cdot 0{,}144 = 0{,}432$.`,
        r`Làm tròn: $0{,}43$.`,
      ],
    },
    {
      kind: "short",
      q: r`Gieo một đồng xu cân đối $n$ lần. Tìm số nguyên dương $n$ nhỏ nhất để xác suất xuất hiện ít nhất một lần mặt sấp lớn hơn $0{,}99$.`,
      answer: "7",
      steps: [
        r`Biến cố đối: cả $n$ lần đều ngửa. Các lần gieo độc lập, nên xác suất này là $\left(\dfrac{1}{2}\right)^n$.`,
        r`Cần $1 - \left(\dfrac{1}{2}\right)^n > 0{,}99 \Leftrightarrow \left(\dfrac{1}{2}\right)^n < 0{,}01 \Leftrightarrow 2^n > 100$.`,
        r`$2^6 = 64 < 100$ và $2^7 = 128 > 100$.`,
        r`Vậy $n$ nhỏ nhất là $7$.`,
      ],
    },
  ],
};
