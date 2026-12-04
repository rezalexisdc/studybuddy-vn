// Tin học 11, chủ đề 6 (Khoa học máy tính): Dữ liệu mảng hai chiều, dùng list lồng nhau của Python.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Dữ liệu mảng hai chiều",
  goals: [
    r`Hiểu mảng hai chiều là một bảng gồm hàng và cột, biểu diễn trong Python bằng list của các list.`,
    r`Truy cập phần tử bằng $\texttt{a[i][j]}$ và lấy được số hàng, số cột.`,
    r`Dùng hai vòng lặp lồng nhau để duyệt bảng, tính tổng từng hàng, từng cột.`,
  ],
  blocks: [
    { type: "heading", text: "Mảng hai chiều là gì?" },
    {
      type: "text",
      text: r`Nhiều dữ liệu có dạng bảng: bảng điểm (mỗi hàng một bạn, mỗi cột một môn), sơ đồ chỗ ngồi, bàn cờ. Mảng hai chiều lưu một bảng như vậy. Trong Python, ta viết nó là một list mà mỗi phần tử lại là một list: mỗi list con là một hàng.`,
    },
    {
      type: "figure",
      svg: code(`# 4 bạn, mỗi bạn 3 môn: Toán, Văn, Tin
diem = [[8, 7, 9],
        [6, 5, 7],
        [9, 8, 10],
        [7, 6, 5]]
print(diem[2][1])         # 8
print(diem[1])            # [6, 5, 7]
print(len(diem), len(diem[0]))   # 4 3`),
      caption: r`$\texttt{diem[2][1]}$: hàng 2 (bạn thứ ba), cột 1 (môn Văn)`,
    },
    {
      type: "table",
      table: {
        head: ["diem", "Cột 0", "Cột 1", "Cột 2"],
        rows: [
          ["Hàng 0", "8", "7", "9"],
          ["Hàng 1", "6", "5", "7"],
          ["Hàng 2", "9", "8", "10"],
          ["Hàng 3", "7", "6", "5"],
        ],
      },
    },
    {
      type: "key",
      title: "Chỉ số hàng trước, cột sau",
      text: r`$\texttt{a[i][j]}$ là phần tử ở hàng $i$, cột $j$; cả hai chỉ số đều bắt đầu từ 0. $\texttt{a[i]}$ là cả hàng $i$ (một list). Số hàng là $\texttt{len(a)}$, số cột là $\texttt{len(a[0])}$.`,
    },
    { type: "heading", text: "Duyệt bằng hai vòng lặp lồng nhau" },
    {
      type: "text",
      text: r`Vòng ngoài đi qua từng hàng, vòng trong đi qua từng cột của hàng đó. Với bảng $m$ hàng, $n$ cột, câu lệnh trong vòng trong chạy $m \cdot n$ lần. Có thể duyệt theo chỉ số ($\texttt{for i in range(len(a))}$) hoặc duyệt thẳng giá trị ($\texttt{for hang in a}$ rồi $\texttt{for x in hang}$).`,
    },
    {
      type: "text",
      text: r`Muốn tạo một bảng 3 hàng, 4 cột toàn số 0, viết $\texttt{a = [[0] * 4 for i in range(3)]}$.`,
    },
    {
      type: "example",
      q: r`Với bảng $\texttt{diem}$ ở trên, chương trình sau in ra gì?`,
      figure: code(`for i in range(len(diem)):
    tong = 0
    for j in range(len(diem[i])):
        tong += diem[i][j]
    print(i, tong)`),
      steps: [
        r`Vòng ngoài chạy $i$ từ 0 đến 3 (4 hàng). Mỗi hàng, $\texttt{tong}$ được đặt lại bằng 0.`,
        r`Vòng trong cộng 3 phần tử của hàng $i$. Hàng 0: $8 + 7 + 9 = 24$. Hàng 1: $6 + 5 + 7 = 18$.`,
        r`Hàng 2: $9 + 8 + 10 = 27$. Hàng 3: $7 + 6 + 5 = 18$.`,
        { text: r`Mỗi hàng in một dòng gồm chỉ số hàng và tổng điểm của bạn đó:`, figure: output(`0 24
1 18
2 27
3 18`) },
      ],
    },
    {
      type: "example",
      q: r`Vẫn với bảng $\texttt{diem}$, chương trình sau tính gì và in ra gì?`,
      figure: code(`for j in range(3):
    s = 0
    for i in range(4):
        s += diem[i][j]
    print(s / 4)`),
      steps: [
        r`Lần này vòng ngoài chạy theo cột $j$, vòng trong chạy theo hàng $i$: chương trình tính tổng từng cột, tức tổng điểm từng môn.`,
        r`Cột 0 (Toán): $8 + 6 + 9 + 7 = 30$, chia 4 được 7,5.`,
        r`Cột 1 (Văn): $7 + 5 + 8 + 6 = 26$, chia 4 được 6,5. Cột 2 (Tin): $9 + 7 + 10 + 5 = 31$, chia 4 được 7,75.`,
        { text: r`Chương trình in điểm trung bình của lớp ở từng môn:`, figure: output(`7.5
6.5
7.75`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho $\texttt{m = [[2, 4, 6], [1, 3, 5], [7, 8, 9]]}$. Câu lệnh $\texttt{print(m[2][0] + m[0][2])}$ in ra gì?`,
      options: [r`8`, r`13`, r`10`, r`11`],
      answer: 1,
      steps: [
        r`$\texttt{m[2]}$ là hàng thứ ba $\texttt{[7, 8, 9]}$, nên $\texttt{m[2][0]}$ là 7.`,
        r`$\texttt{m[0]}$ là hàng đầu $\texttt{[2, 4, 6]}$, nên $\texttt{m[0][2]}$ là 6.`,
        r`$7 + 6 = 13$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`m = [[3, 8, 1],
     [6, 2, 9]]
dem = 0
for hang in m:
    for x in hang:
        if x > 5:
            dem += 1
print(dem)`),
      options: [r`2`, r`4`, r`5`, r`3`],
      answer: 3,
      steps: [
        r`Hai vòng lặp đi qua cả 6 phần tử và đếm những số lớn hơn 5.`,
        r`Hàng đầu $\texttt{[3, 8, 1]}$: chỉ có 8.`,
        r`Hàng sau $\texttt{[6, 2, 9]}$: có 6 và 9.`,
        r`Tổng cộng 3 số, chương trình in ra 3.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho $\texttt{b = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]}$.`,
      statements: [
        {
          text: r`$\texttt{len(b)}$ bằng 3.`,
          answer: true,
          explain: r`$\texttt{b}$ có 3 phần tử, mỗi phần tử là một hàng. Vậy bảng có 3 hàng.`,
        },
        {
          text: r`$\texttt{len(b[0])}$ bằng 3.`,
          answer: false,
          explain: r`$\texttt{b[0]}$ là hàng đầu $\texttt{[1, 2, 3, 4]}$, có 4 phần tử. Bảng có 4 cột.`,
        },
        {
          text: r`Vòng lặp $\texttt{for i in range(3): print(b[i][i])}$ in ra lần lượt 1, 6, 11.`,
          answer: true,
          steps: [
            r`$i = 0$: $\texttt{b[0][0]}$ là 1.`,
            r`$i = 1$: $\texttt{b[1][1]}$ là 6.`,
            r`$i = 2$: $\texttt{b[2][2]}$ là 11.`,
          ],
        },
        {
          text: r`$\texttt{b[3][0]}$ bằng 9.`,
          answer: false,
          explain: r`Số 9 ở hàng 2, cột 0, tức là $\texttt{b[2][0]}$. Bảng chỉ có hàng 0, 1, 2 nên $\texttt{b[3][0]}$ gây lỗi $\texttt{IndexError}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`a = [[5, 1, 4],
     [2, 7, 3],
     [6, 0, 8]]
s = 0
for i in range(3):
    s += a[i][2]
print(s)`),
      options: [r`15`, r`20`, r`13`, r`14`],
      answer: 0,
      steps: [
        r`Chỉ số cột luôn là 2, chỉ số hàng $i$ chạy 0, 1, 2: chương trình cộng cột cuối cùng.`,
        r`$\texttt{a[0][2]}$ là 4, $\texttt{a[1][2]}$ là 3, $\texttt{a[2][2]}$ là 8.`,
        r`$4 + 3 + 8 = 15$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Câu lệnh nào tạo bảng 3 hàng, 4 cột, mọi phần tử bằng 0?`,
      options: [
        r`$\texttt{a = [[0] * 3 for i in range(4)]}$`,
        r`$\texttt{a = [0] * 12}$`,
        r`$\texttt{a = [[0] * 4 for i in range(3)]}$`,
        r`$\texttt{a = [0 * 4] * 3}$`,
      ],
      answer: 2,
      explain: r`$\texttt{[0] * 4}$ là một hàng có 4 số 0, và $\texttt{for i in range(3)}$ tạo 3 hàng như vậy. Phương án A tạo 4 hàng, 3 cột. $\texttt{[0] * 12}$ là mảng một chiều 12 phần tử. $\texttt{[0 * 4] * 3}$ là $\texttt{[0, 0, 0]}$, cũng chỉ là mảng một chiều.`,
    },
  ],
};
