// Toán 10, chương 9: Thực hành tính xác suất theo định nghĩa cổ điển (dùng tổ hợp, sơ đồ hình cây, biến cố đối).
import { tree } from "../figures.js";

const r = String.raw;

// Rút lần lượt hai thẻ (không hoàn lại) từ ba thẻ ghi 1, 2, 3.
const figTree = tree({
  branches: [
    { p: "", name: "1", children: [{ p: "", name: "2: tổng 3" }, { p: "", name: "3: tổng 4" }] },
    { p: "", name: "2", children: [{ p: "", name: "1: tổng 3" }, { p: "", name: "3: tổng 5" }] },
    { p: "", name: "3", children: [{ p: "", name: "1: tổng 4" }, { p: "", name: "2: tổng 5" }] },
  ],
});

export default {
  title: "Thực hành tính xác suất theo định nghĩa cổ điển",
  goals: [
    r`Dùng hoán vị, chỉnh hợp, tổ hợp để đếm $n(\Omega)$ và $n(A)$, rồi tính xác suất.`,
    r`Dùng sơ đồ hình cây để liệt kê kết quả khi phép thử gồm nhiều bước.`,
    r`Dùng biến cố đối để tính xác suất của biến cố "có ít nhất một".`,
  ],
  blocks: [
    { type: "heading", text: "Các bước tính xác suất" },
    {
      type: "list",
      items: [
        r`Mô tả phép thử và đếm số phần tử của không gian mẫu $n(\Omega)$.`,
        r`Đếm số kết quả thuận lợi $n(A)$ (dùng quy tắc cộng, quy tắc nhân, hoán vị, chỉnh hợp, tổ hợp).`,
        r`Tính $P(A) = \dfrac{n(A)}{n(\Omega)}$.`,
      ],
    },
    {
      type: "text",
      text: r`Quan trọng: đếm $n(\Omega)$ và $n(A)$ theo cùng một cách. Nếu lấy cả nhóm một lúc (không thứ tự) thì dùng tổ hợp cho cả hai. Nếu có thứ tự (lần lượt, xếp hàng) thì cả hai đều phải tính thứ tự.`,
    },
    { type: "heading", text: "Dùng tổ hợp" },
    {
      type: "example",
      q: r`Một hộp có $6$ viên bi đỏ và $4$ viên bi xanh. Lấy ngẫu nhiên đồng thời $3$ viên. Tính xác suất để lấy được $2$ viên đỏ và $1$ viên xanh.`,
      steps: [
        r`Lấy $3$ viên từ $10$ viên, không thứ tự: $n(\Omega) = C_{10}^3 = 120$.`,
        r`Chọn $2$ đỏ từ $6$: $C_6^2 = 15$ cách. Chọn $1$ xanh từ $4$: $C_4^1 = 4$ cách.`,
        r`$n(A) = 15 \cdot 4 = 60$.`,
        r`$P(A) = \dfrac{60}{120} = \dfrac{1}{2}$.`,
      ],
    },
    { type: "heading", text: "Dùng biến cố đối" },
    {
      type: "key",
      title: "Biến cố có ít nhất một",
      text: r`Biến cố "có ít nhất một ..." thường gồm nhiều trường hợp. Biến cố đối của nó là "không có ... nào", chỉ có một trường hợp, nên dễ đếm hơn. Khi đó $P(A) = 1 - P(\overline{A})$.`,
    },
    {
      type: "example",
      q: r`Một tổ có $7$ bạn nam và $5$ bạn nữ. Chọn ngẫu nhiên $4$ bạn đi lao động. Tính xác suất để trong $4$ bạn có ít nhất $1$ bạn nữ.`,
      steps: [
        r`$n(\Omega) = C_{12}^4 = 495$.`,
        r`Gọi $A$ là biến cố "có ít nhất $1$ nữ". Biến cố đối $\overline{A}$: "cả $4$ bạn đều là nam".`,
        r`$n(\overline{A}) = C_7^4 = 35$, nên $P(\overline{A}) = \dfrac{35}{495} = \dfrac{7}{99}$.`,
        r`$P(A) = 1 - \dfrac{7}{99} = \dfrac{92}{99} \approx 0{,}93$.`,
      ],
    },
    { type: "heading", text: "Dùng sơ đồ hình cây" },
    {
      type: "example",
      q: r`Có ba thẻ ghi các số $1$, $2$, $3$. Rút ngẫu nhiên lần lượt hai thẻ (thẻ đã rút không trả lại). Tính xác suất để tổng hai số là số chẵn.`,
      figure: figTree,
      steps: [
        r`Lần thứ nhất có $3$ cách, lần thứ hai còn $2$ cách. Sơ đồ hình cây cho $n(\Omega) = 3 \cdot 2 = 6$ kết quả.`,
        r`Đọc tổng ở các lá: $3, 4, 3, 5, 4, 5$.`,
        r`Tổng chẵn (bằng $4$): kết quả $(1; 3)$ và $(3; 1)$, nên $n(A) = 2$.`,
        r`$P(A) = \dfrac{2}{6} = \dfrac{1}{3}$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Đếm $n(\Omega)$ có thứ tự nhưng $n(A)$ không thứ tự (hoặc ngược lại). Đếm trực tiếp biến cố "ít nhất một" bằng cách "chọn trước $1$ nữ rồi chọn $3$ người bất kì": cách này đếm lặp, cho kết quả sai.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chọn ngẫu nhiên $2$ người từ một nhóm gồm $5$ nam và $3$ nữ. Xác suất để cả $2$ người được chọn đều là nữ là`,
      options: [r`$\dfrac{3}{8}$`, r`$\dfrac{3}{28}$`, r`$\dfrac{9}{64}$`, r`$\dfrac{3}{14}$`],
      answer: 1,
      steps: [r`$n(\Omega) = C_8^2 = 28$.`, r`Chọn $2$ nữ từ $3$ nữ: $C_3^2 = 3$ cách.`, r`$P = \dfrac{3}{28}$.`],
    },
    {
      kind: "choice",
      q: r`Xếp ngẫu nhiên $5$ bạn $A$, $B$, $C$, $D$, $E$ thành một hàng ngang. Xác suất để $A$ và $B$ đứng cạnh nhau là`,
      options: [r`$\dfrac{1}{5}$`, r`$\dfrac{1}{10}$`, r`$\dfrac{4}{5}$`, r`$\dfrac{2}{5}$`],
      answer: 3,
      steps: [
        r`$n(\Omega) = 5! = 120$.`,
        r`Coi $A$ và $B$ là một "khối": xếp khối này cùng $C$, $D$, $E$ có $4! = 24$ cách.`,
        r`Trong khối, $A$ và $B$ đổi chỗ được $2$ cách. Vậy số cách xếp thuận lợi là $24 \cdot 2 = 48$.`,
        r`$P = \dfrac{48}{120} = \dfrac{2}{5}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một hộp có $10$ thẻ đánh số từ $1$ đến $10$. Rút ngẫu nhiên đồng thời $2$ thẻ.`,
      statements: [
        { text: r`Không gian mẫu có $90$ phần tử.`, answer: false, explain: r`Rút đồng thời nên không có thứ tự: $n(\Omega) = C_{10}^2 = 45$. Số $90 = A_{10}^2$ là khi rút lần lượt có thứ tự.` },
        {
          text: r`Xác suất để cả hai thẻ đều mang số lẻ là $\dfrac{2}{9}$.`,
          answer: true,
          steps: [r`Có $5$ thẻ số lẻ: chọn $2$ có $C_5^2 = 10$ cách.`, r`$P = \dfrac{10}{45} = \dfrac{2}{9}$. Mệnh đề đúng.`],
        },
        {
          text: r`Xác suất để tổng hai số là số chẵn bằng $\dfrac{1}{2}$.`,
          answer: false,
          steps: [
            r`Tổng chẵn khi hai số cùng lẻ hoặc cùng chẵn: $C_5^2 + C_5^2 = 10 + 10 = 20$ cách.`,
            r`$P = \dfrac{20}{45} = \dfrac{4}{9}$, không phải $\dfrac{1}{2}$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Xác suất để tích hai số là số chẵn bằng $\dfrac{7}{9}$.`,
          answer: true,
          steps: [r`Biến cố đối: tích lẻ, tức cả hai số đều lẻ, có xác suất $\dfrac{2}{9}$.`, r`Xác suất tích chẵn: $1 - \dfrac{2}{9} = \dfrac{7}{9}$. Mệnh đề đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một ứng dụng ngân hàng gửi mã xác thực gồm $4$ chữ số, mỗi chữ số được chọn ngẫu nhiên từ $0$ đến $9$ (có thể lặp lại). Tính xác suất để mã có ít nhất một chữ số $0$ (làm tròn đến hàng phần trăm).`,
      answer: "0,34",
      steps: [
        r`$n(\Omega) = 10^4 = 10\,000$.`,
        r`Biến cố đối: mã không có chữ số $0$, mỗi chữ số có $9$ cách: $9^4 = 6561$ mã.`,
        r`Xác suất không có chữ số $0$: $\dfrac{6561}{10\,000} = 0{,}6561$.`,
        r`Xác suất có ít nhất một chữ số $0$: $1 - 0{,}6561 = 0{,}3439 \approx 0{,}34$.`,
      ],
    },
    {
      kind: "short",
      q: r`Lớp 10A có $20$ bạn nam và $15$ bạn nữ. Cô giáo chọn ngẫu nhiên $3$ bạn đi dự hội nghị. Tính xác suất để $3$ bạn được chọn có cả nam và nữ (làm tròn đến hàng phần trăm).`,
      answer: "0,76",
      steps: [
        r`$n(\Omega) = C_{35}^3 = 6545$.`,
        r`Biến cố đối: $3$ bạn cùng giới. Toàn nam: $C_{20}^3 = 1140$. Toàn nữ: $C_{15}^3 = 455$.`,
        r`Số cách cùng giới: $1140 + 455 = 1595$.`,
        r`$P = 1 - \dfrac{1595}{6545} = \dfrac{4950}{6545} \approx 0{,}756$.`,
        r`Làm tròn: $0{,}76$.`,
      ],
    },
  ],
};
