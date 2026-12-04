// Tin học 10, chủ đề 5 (chung): Một số lệnh làm việc với xâu kí tự.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Một số lệnh làm việc với xâu kí tự",
  goals: [
    r`Dùng được các lệnh $\texttt{find}$, $\texttt{count}$, $\texttt{replace}$, $\texttt{upper}$, $\texttt{lower}$, $\texttt{strip}$.`,
    r`Tách xâu thành danh sách bằng $\texttt{split}$ và ghép danh sách thành xâu bằng $\texttt{join}$.`,
    r`Kết hợp các lệnh với vòng lặp để xử lí dữ liệu dạng văn bản.`,
  ],
  blocks: [
    {
      type: "table",
      table: {
        head: ["Lệnh", "Tác dụng", "Ví dụ với t = \"hoc tin hoc\""],
        rows: [
          [r`$\texttt{t.find(x)}$`, "Vị trí đầu tiên của xâu con x, không có thì -1", r`$\texttt{t.find("tin")}$ là 4`],
          [r`$\texttt{t.count(x)}$`, "Số lần x xuất hiện", r`$\texttt{t.count("hoc")}$ là 2`],
          [r`$\texttt{t.replace(a, b)}$`, "Thay mọi a bằng b", r`$\texttt{t.replace("hoc", "lam")}$ là "lam tin lam"`],
          [r`$\texttt{t.upper()}$, $\texttt{t.lower()}$`, "Đổi sang chữ hoa, chữ thường", r`"HOC TIN HOC"`],
          [r`$\texttt{t.strip()}$`, "Bỏ dấu cách thừa ở hai đầu", r`$\texttt{"  ab  ".strip()}$ là "ab"`],
          [r`$\texttt{t.split()}$`, "Tách theo dấu cách thành danh sách", r`["hoc", "tin", "hoc"]`],
          [r`$\texttt{s.join(ds)}$`, "Ghép các xâu trong ds, xen giữa là s", r`$\texttt{"-".join(["12", "05"])}$ là "12-05"`],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`Các lệnh này không sửa xâu gốc mà trả về giá trị mới, nên phải gán lại: $\texttt{t = t.upper()}$. $\texttt{split(",")}$ tách theo dấu phẩy. Kết quả của $\texttt{split}$ là danh sách các xâu: muốn tính toán phải đổi bằng $\texttt{int}$ hoặc $\texttt{float}$.`,
    },
    {
      type: "example",
      q: r`Tính tổng các số trong xâu $\texttt{"3,4,5"}$. Chương trình in ra gì?`,
      figure: code(`tong = 0
for x in "3,4,5".split(","):
    tong += int(x)
print(tong)`),
      steps: [
        r`$\texttt{split(",")}$ cho danh sách $\texttt{["3", "4", "5"]}$ (các xâu).`,
        r`Mỗi xâu được đổi sang số nguyên rồi cộng: $3 + 4 + 5 = 12$.`,
        { text: r`In ra:`, figure: output(`12`) },
      ],
    },
    {
      type: "example",
      q: r`Lấy chữ cái đầu (viết hoa) của mỗi từ trong họ tên. Chương trình in ra gì?`,
      figure: code(`ten = "nguyen van an"
kq = ""
for w in ten.split():
    kq += w[0].upper()
print(kq)`),
      steps: [
        r`$\texttt{ten.split()}$ cho $\texttt{["nguyen", "van", "an"]}$.`,
        r`Với mỗi từ lấy kí tự đầu $\texttt{w[0]}$ rồi đổi thành chữ hoa: N, V, A.`,
        { text: r`Ghép lại, in ra:`, figure: output(`NVA`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`$\texttt{"hoc tin hoc".find("x")}$ cho kết quả nào?`,
      options: [r`0`, r`Báo lỗi`, r`-1`, r`None`],
      answer: 2,
      explain: r`$\texttt{find}$ trả về $-1$ khi không tìm thấy xâu con (khác với $\texttt{index}$ của danh sách, vốn báo lỗi).`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`ds = "7 8.5 9".split()
print(len(ds), ds[1])`),
      options: [r`3 8.5`, r`7 8.5`, r`3 7`, r`2 8`],
      answer: 0,
      explain: r`Tách theo dấu cách được 3 phần tử $\texttt{["7", "8.5", "9"]}$; phần tử chỉ số 1 là "8.5".`,
    },
    {
      kind: "choice",
      q: r`Sau các lệnh $\texttt{s = "Tin"}$ và $\texttt{s.upper()}$, lệnh $\texttt{print(s)}$ in ra`,
      options: [r`TIN`, r`tin`, r`Báo lỗi`, r`Tin`],
      answer: 3,
      explain: r`$\texttt{s.upper()}$ trả về xâu mới "TIN" nhưng không gán lại cho $\texttt{s}$, nên $\texttt{s}$ vẫn là "Tin".`,
    },
    {
      kind: "tf",
      q: r`Cho $\texttt{s = "  Hoc Tin Hoc  "}$ (có hai dấu cách ở mỗi đầu).`,
      statements: [
        { text: r`$\texttt{s.strip()}$ là "Hoc Tin Hoc".`, answer: true, explain: r`$\texttt{strip}$ bỏ dấu cách ở hai đầu, giữ các dấu cách bên trong.` },
        { text: r`$\texttt{s.count("Hoc")}$ bằng 2.`, answer: true, explain: r`"Hoc" xuất hiện hai lần.` },
        { text: r`$\texttt{s.lower().count("hoc")}$ bằng 1.`, answer: false, explain: r`Sau khi đổi thành chữ thường, "hoc" xuất hiện 2 lần.` },
        { text: r`$\texttt{len(s.strip())}$ bằng 15.`, answer: false, explain: r`$\texttt{len(s)}$ là 15; sau khi bỏ 4 dấu cách ở hai đầu còn 11.` },
      ],
    },
  ],
};
