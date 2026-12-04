// Tin học 11, chủ đề 6 (Khoa học máy tính): Dữ liệu mảng một chiều, dùng list của Python.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Dữ liệu mảng một chiều",
  goals: [
    r`Hiểu mảng một chiều là gì và dùng list của Python để biểu diễn nó.`,
    r`Truy cập phần tử bằng chỉ số (bắt đầu từ 0, kể cả chỉ số âm), lấy độ dài bằng $\texttt{len}$, thêm phần tử bằng $\texttt{append}$.`,
    r`Viết và đọc được chương trình duyệt mảng để tính tổng, tìm giá trị lớn nhất, đếm phần tử thoả điều kiện.`,
  ],
  blocks: [
    { type: "heading", text: "Mảng một chiều là gì?" },
    {
      type: "text",
      text: r`Mảng một chiều là một dãy các phần tử xếp liền nhau, mỗi phần tử có một số thứ tự gọi là chỉ số. Thay vì tạo 40 biến cho điểm của 40 bạn, ta dùng một mảng chứa cả 40 điểm. Trong Python, mảng một chiều được biểu diễn bằng kiểu list: các phần tử đặt trong cặp ngoặc vuông, cách nhau bởi dấu phẩy.`,
    },
    {
      type: "figure",
      svg: code(`diem = [7, 9, 6, 8, 5]   # 5 phần tử
ten = ["An", "Bình", "Chi"]
rong = []                # mảng rỗng
print(diem[0], diem[4], len(diem))`),
      caption: r`Chương trình in ra 7 5 5: phần tử đầu, phần tử cuối và số phần tử`,
    },
    {
      type: "table",
      table: {
        head: ["Phần tử", "7", "9", "6", "8", "5"],
        rows: [
          ["Chỉ số", "0", "1", "2", "3", "4"],
          ["Chỉ số âm", "-5", "-4", "-3", "-2", "-1"],
        ],
      },
    },
    {
      type: "key",
      title: "Chỉ số trong Python",
      text: r`Mảng có $n$ phần tử thì chỉ số chạy từ $0$ đến $n - 1$. Phần tử đầu là $\texttt{a[0]}$, phần tử cuối là $\texttt{a[n - 1]}$, cũng viết được là $\texttt{a[-1]}$. Chỉ số âm đếm từ cuối lên: $\texttt{a[-2]}$ là phần tử áp cuối. Dùng chỉ số ngoài khoảng (ví dụ $\texttt{a[n]}$) thì chương trình báo lỗi $\texttt{IndexError}$.`,
    },
    { type: "heading", text: "Các thao tác thường dùng" },
    {
      type: "list",
      items: [
        r`$\texttt{len(a)}$: số phần tử của mảng.`,
        r`$\texttt{a[i] = x}$: gán giá trị mới cho phần tử có chỉ số $i$ (phần tử đó phải có sẵn).`,
        r`$\texttt{a.append(x)}$: thêm $x$ vào cuối mảng, độ dài tăng 1.`,
        r`$\texttt{sum(a)}$, $\texttt{max(a)}$, $\texttt{min(a)}$: tổng, giá trị lớn nhất, nhỏ nhất. Bài thi vẫn hay yêu cầu tự viết vòng lặp để tính những giá trị này.`,
      ],
    },
    { type: "heading", text: "Duyệt mảng" },
    {
      type: "text",
      text: r`Duyệt mảng là đi qua lần lượt từng phần tử. Có hai cách viết: duyệt theo chỉ số với $\texttt{for i in range(len(a))}$ (khi cần biết vị trí), hoặc duyệt thẳng giá trị với $\texttt{for x in a}$ (khi chỉ cần giá trị).`,
    },
    {
      type: "figure",
      svg: code(`a = [4, 1, 7]
for i in range(len(a)):
    print(i, a[i])   # in chỉ số và giá trị
for x in a:
    print(x)         # chỉ in giá trị`),
      caption: r`Vòng thứ nhất in 0 4, 1 1, 2 7. Vòng thứ hai in 4, 1, 7`,
    },
    {
      type: "example",
      q: r`Mảng $\texttt{diem}$ chứa điểm kiểm tra của 6 bạn. Chương trình sau in ra gì?`,
      figure: code(`diem = [7.5, 9, 6, 8.5, 5, 6]
tong = 0
dem = 0
for d in diem:
    tong += d
    if d >= 8:
        dem += 1
print(tong, tong / len(diem), dem)`),
      steps: [
        r`Vòng lặp đi qua từng điểm, cộng dồn vào $\texttt{tong}$ và đếm những điểm từ 8 trở lên.`,
        r`Tổng: $7{,}5 + 9 + 6 + 8{,}5 + 5 + 6 = 42$. Vì có số thực 7,5 nên $\texttt{tong}$ là số thực 42.0.`,
        r`$\texttt{len(diem)}$ bằng 6, nên điểm trung bình là $42 : 6 = 7$, in ra 7.0 (phép chia / luôn cho số thực).`,
        r`Các điểm từ 8 trở lên là 9 và 8,5, nên $\texttt{dem}$ bằng 2.`,
        { text: r`Chương trình in ra:`, figure: output(`42.0 7.0 2`) },
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau tìm giá trị lớn nhất mà không dùng $\texttt{max}$. Lần theo từng vòng lặp và cho biết kết quả.`,
      figure: code(`a = [14, 3, 27, 9, 27, 5]
ln = a[0]
vt = 0
for i in range(1, len(a)):
    if a[i] > ln:
        ln = a[i]
        vt = i
print(ln, vt)`),
      steps: [
        r`Bắt đầu: coi phần tử đầu là lớn nhất, $\texttt{ln = 14}$, $\texttt{vt = 0}$. Vòng lặp chạy $i$ từ 1 đến 5.`,
        r`$i = 1$: 3 không lớn hơn 14, giữ nguyên. $i = 2$: 27 > 14, nên $\texttt{ln = 27}$, $\texttt{vt = 2}$.`,
        r`$i = 3$: 9 không lớn hơn 27. $i = 4$: 27 không lớn hơn 27 (phép so sánh là > chứ không phải >=), giữ nguyên $\texttt{vt = 2}$.`,
        r`$i = 5$: 5 không lớn hơn 27. Vòng lặp kết thúc.`,
        { text: r`Chương trình in ra giá trị lớn nhất và vị trí đầu tiên của nó:`, figure: output(`27 2`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho $\texttt{a = [5, 8, 2, 9, 4]}$. Câu lệnh $\texttt{print(a[1] + a[-2])}$ in ra gì?`,
      options: [r`14`, r`12`, r`17`, r`13`],
      answer: 2,
      steps: [
        r`Chỉ số bắt đầu từ 0, nên $\texttt{a[1]}$ là phần tử thứ hai: 8.`,
        r`$\texttt{a[-2]}$ là phần tử áp cuối: 9.`,
        r`$8 + 9 = 17$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Mảng $\texttt{nhiet}$ lưu nhiệt độ cao nhất của 7 ngày trong tuần. Chương trình sau in ra gì?`,
      figure: code(`nhiet = [31, 28, 35, 33, 27, 36, 30]
dem = 0
for t in nhiet:
    if t >= 33:
        dem += 1
print(dem)`),
      options: [r`2`, r`3`, r`4`, r`5`],
      answer: 1,
      steps: [
        r`Chương trình đếm số ngày có nhiệt độ từ 33 trở lên.`,
        r`Duyệt lần lượt: 31 không, 28 không, 35 có, 33 có (vì dùng >=), 27 không, 36 có, 30 không.`,
        r`Có 3 ngày, chương trình in ra 3.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho đoạn chương trình sau.`,
      figure: code(`a = [4, 7, 1]
a.append(6)
a[0] = a[2] + a[3]
print(len(a), a)`),
      statements: [
        {
          text: r`Sau câu lệnh $\texttt{a.append(6)}$, mảng có 4 phần tử và $\texttt{a[-1]}$ bằng 6.`,
          answer: true,
          explain: r`$\texttt{append}$ thêm 6 vào cuối: $\texttt{a = [4, 7, 1, 6]}$. Phần tử cuối $\texttt{a[-1]}$ là 6.`,
        },
        {
          text: r`Sau dòng 3, $\texttt{a[0]}$ bằng $7 + 1 = 8$.`,
          answer: false,
          explain: r`$\texttt{a[2]}$ là 1 và $\texttt{a[3]}$ là 6 (chỉ số tính từ 0), nên $\texttt{a[0] = 1 + 6 = 7}$.`,
        },
        {
          text: r`Chương trình in ra $\texttt{4 [7, 7, 1, 6]}$.`,
          answer: true,
          steps: [
            r`Sau dòng 2: $\texttt{a = [4, 7, 1, 6]}$.`,
            r`Dòng 3 thay phần tử đầu bằng $1 + 6 = 7$: $\texttt{a = [7, 7, 1, 6]}$.`,
            r`$\texttt{len(a)}$ là 4, nên in ra $\texttt{4 [7, 7, 1, 6]}$.`,
          ],
        },
        {
          text: r`Viết thêm câu lệnh $\texttt{a[4] = 10}$ ở cuối chương trình sẽ thêm phần tử 10 vào mảng.`,
          answer: false,
          explain: r`Mảng có 4 phần tử, chỉ số lớn nhất là 3. Gán vào $\texttt{a[4]}$ gây lỗi $\texttt{IndexError}$. Muốn thêm phần tử phải dùng $\texttt{a.append(10)}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`a = [12, 45, 7, 45, 30]
vt = 0
for i in range(1, len(a)):
    if a[i] > a[vt]:
        vt = i
print(vt)`),
      options: [r`1`, r`3`, r`45`, r`4`],
      answer: 0,
      steps: [
        r`$\texttt{vt}$ giữ chỉ số của phần tử lớn nhất tìm được đến lúc đó, ban đầu là 0 (giá trị 12).`,
        r`$i = 1$: 45 > 12, nên $\texttt{vt = 1}$. $i = 2$: 7 không lớn hơn 45.`,
        r`$i = 3$: 45 không lớn hơn 45 (dấu > chứ không phải >=), $\texttt{vt}$ giữ là 1. $i = 4$: 30 không lớn hơn 45.`,
        r`Chương trình in ra chỉ số 1, không phải giá trị 45.`,
      ],
    },
    {
      kind: "choice",
      q: r`Mảng $\texttt{a}$ có 5 phần tử. Cách viết nào gây lỗi khi chạy?`,
      options: [r`$\texttt{a[0]}$`, r`$\texttt{a[-5]}$`, r`$\texttt{a[4]}$`, r`$\texttt{a[5]}$`],
      answer: 3,
      explain: r`Mảng 5 phần tử có chỉ số từ 0 đến 4, chỉ số âm từ $-1$ đến $-5$. $\texttt{a[-5]}$ là phần tử đầu tiên. Chỉ $\texttt{a[5]}$ nằm ngoài khoảng và gây lỗi $\texttt{IndexError}$.`,
    },
  ],
};
