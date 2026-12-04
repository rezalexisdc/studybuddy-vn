// Tin học 11, chủ đề 6 (Khoa học máy tính): Đọc và ghi tệp văn bản trong Python.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Đọc và ghi tệp văn bản",
  goals: [
    r`Biết vì sao chương trình cần đọc, ghi dữ liệu trên tệp.`,
    r`Mở tệp bằng $\texttt{open}$ với các chế độ $\texttt{"r"}$, $\texttt{"w"}$, $\texttt{"a"}$ và dùng câu lệnh $\texttt{with}$.`,
    r`Đọc tệp bằng $\texttt{read}$, $\texttt{readline}$, $\texttt{readlines}$, ghi tệp bằng $\texttt{write}$, tách dòng thành số để tính toán.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần tệp?" },
    {
      type: "text",
      text: r`Biến trong chương trình mất hết khi chương trình kết thúc. Muốn giữ dữ liệu lâu dài (danh sách lớp, bảng điểm, kết quả tính toán), ta ghi nó ra tệp trên ổ đĩa. Lần sau chương trình chỉ cần đọc tệp, không phải nhập lại từ bàn phím. Tệp văn bản chứa các dòng chữ, mở được bằng Notepad hay bất kì trình soạn thảo nào.`,
    },
    {
      type: "figure",
      svg: code(`f = open("diem.txt", "r", encoding="utf-8")
noi_dung = f.read()
f.close()`),
      caption: r`Mở tệp, đọc, rồi đóng tệp. Tham số encoding="utf-8" giúp đọc đúng chữ tiếng Việt có dấu`,
    },
    {
      type: "table",
      table: {
        head: ["Chế độ", "Dùng để", "Tệp chưa có", "Tệp đã có"],
        rows: [
          [r`$\texttt{"r"}$`, "Đọc (mặc định)", r`Lỗi $\texttt{FileNotFoundError}$`, "Đọc từ đầu tệp"],
          [r`$\texttt{"w"}$`, "Ghi mới", "Tạo tệp mới", "Xoá hết nội dung cũ rồi ghi"],
          [r`$\texttt{"a"}$`, "Ghi thêm", "Tạo tệp mới", "Giữ nội dung cũ, ghi tiếp vào cuối"],
        ],
      },
    },
    {
      type: "key",
      title: "Dùng with để tệp tự đóng",
      text: r`Viết $\texttt{with open(...) as f:}$ rồi đặt các lệnh đọc, ghi thụt vào bên trong. Khi ra khỏi khối $\texttt{with}$, tệp tự động được đóng, kể cả khi có lỗi, nên không cần gọi $\texttt{f.close()}$. Quên đóng tệp sau khi ghi có thể làm dữ liệu chưa kịp lưu xuống đĩa.`,
    },
    { type: "heading", text: "Đọc tệp" },
    {
      type: "list",
      items: [
        r`$\texttt{f.read()}$: đọc cả tệp thành một xâu.`,
        r`$\texttt{f.readline()}$: đọc một dòng, mỗi lần gọi đọc dòng tiếp theo. Xâu đọc được còn giữ kí tự xuống dòng $\texttt{"\textbackslash n"}$ ở cuối.`,
        r`$\texttt{f.readlines()}$: đọc mọi dòng thành một list các xâu, mỗi xâu cũng giữ $\texttt{"\textbackslash n"}$.`,
        r`$\texttt{for dong in f:}$ đi qua từng dòng của tệp, cách hay dùng nhất.`,
      ],
    },
    {
      type: "text",
      text: r`Dữ liệu đọc từ tệp luôn là xâu. Dùng $\texttt{strip()}$ để bỏ dấu cách và $\texttt{"\textbackslash n"}$ ở hai đầu, $\texttt{split()}$ để tách dòng thành các phần theo dấu cách, rồi $\texttt{int()}$ hoặc $\texttt{float()}$ để đổi sang số.`,
    },
    { type: "heading", text: "Ghi tệp" },
    {
      type: "text",
      text: r`$\texttt{f.write(s)}$ ghi xâu $s$ vào tệp. Nó chỉ nhận xâu: muốn ghi số phải đổi bằng $\texttt{str()}$. Nó cũng không tự xuống dòng: muốn xuống dòng phải tự thêm $\texttt{"\textbackslash n"}$.`,
    },
    {
      type: "example",
      q: r`Tệp $\texttt{diem.txt}$ có nội dung như trong bảng. Chương trình sau in ra gì?`,
      table: {
        head: ["Dòng", r`Nội dung tệp $\texttt{diem.txt}$`],
        rows: [
          ["1", "An 8.5"],
          ["2", "Binh 7"],
          ["3", "Chi 9"],
        ],
      },
      figure: code(`tong = 0
with open("diem.txt", "r",
          encoding="utf-8") as f:
    for dong in f:
        ten, d = dong.split()
        tong += float(d)
print(tong)`),
      steps: [
        r`Vòng $\texttt{for dong in f}$ đọc lần lượt 3 dòng. Mỗi dòng có dạng tên, dấu cách, điểm.`,
        r`Dòng 1: $\texttt{"An 8.5\textbackslash n".split()}$ cho $\texttt{["An", "8.5"]}$ ($\texttt{split}$ tự bỏ $\texttt{"\textbackslash n"}$). $\texttt{float("8.5")}$ là 8.5, $\texttt{tong = 8.5}$.`,
        r`Dòng 2: điểm 7, $\texttt{tong = 15.5}$. Dòng 3: điểm 9, $\texttt{tong = 24.5}$.`,
        { text: r`Chương trình in ra:`, figure: output(`24.5`) },
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau ghi một tệp nhật kí rồi đọc lại. Nó in ra gì? Nếu chạy chương trình thêm một lần nữa thì in ra gì?`,
      figure: code(`with open("nk.txt", "w",
          encoding="utf-8") as f:
    f.write("Ngày 1\\n")
    f.write("Ngày 2\\n")
with open("nk.txt", "a",
          encoding="utf-8") as f:
    f.write("Ngày 3\\n")
with open("nk.txt", encoding="utf-8") as f:
    ds = f.readlines()
print(len(ds), ds[-1].strip())`),
      steps: [
        r`Chế độ $\texttt{"w"}$ tạo tệp (hoặc xoá sạch tệp cũ) rồi ghi 2 dòng.`,
        r`Chế độ $\texttt{"a"}$ giữ 2 dòng đó và ghi thêm "Ngày 3" vào cuối. Tệp có 3 dòng.`,
        r`Không ghi chế độ thì mặc định là $\texttt{"r"}$. $\texttt{readlines()}$ trả về list 3 xâu; xâu cuối là "Ngày 3" kèm $\texttt{"\textbackslash n"}$, $\texttt{strip()}$ bỏ kí tự này đi.`,
        { text: r`Chương trình in ra:`, figure: output(`3 Ngày 3`) },
        r`Chạy lại lần nữa, chế độ $\texttt{"w"}$ lại xoá hết nội dung cũ trước khi ghi, nên kết quả vẫn là 3 dòng, in ra như cũ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tệp $\texttt{log.txt}$ đã có dữ liệu. Muốn ghi thêm vài dòng mà không làm mất dữ liệu cũ, cần mở tệp ở chế độ nào?`,
      options: [r`$\texttt{"r"}$`, r`$\texttt{"w"}$`, r`$\texttt{"a"}$`, r`Chế độ nào cũng được`],
      answer: 2,
      explain: r`Chế độ $\texttt{"a"}$ (append) giữ nội dung cũ và ghi tiếp vào cuối tệp. $\texttt{"w"}$ xoá hết nội dung cũ, còn $\texttt{"r"}$ chỉ để đọc, không ghi được.`,
    },
    {
      kind: "choice",
      q: r`Tệp $\texttt{so.txt}$ có nội dung như trong bảng. Chương trình sau in ra gì?`,
      table: {
        head: ["Dòng", r`Nội dung tệp $\texttt{so.txt}$`],
        rows: [
          ["1", "3 8 5"],
          ["2", "10 4"],
        ],
      },
      figure: code(`with open("so.txt", encoding="utf-8") as f:
    a = f.read().split()
print(len(a), int(a[1]) + int(a[3]))`),
      options: [r`2 13`, r`5 18`, r`5 810`, r`5 13`],
      answer: 1,
      steps: [
        r`$\texttt{f.read()}$ đọc cả tệp thành một xâu gồm 2 dòng.`,
        r`$\texttt{split()}$ tách theo mọi dấu cách và dấu xuống dòng: $\texttt{["3", "8", "5", "10", "4"]}$, nên $\texttt{len(a)}$ là 5.`,
        r`$\texttt{a[1]}$ là xâu "8", $\texttt{a[3]}$ là xâu "10". Đổi sang số bằng $\texttt{int}$ rồi cộng: $8 + 10 = 18$. Nếu không đổi, phép cộng hai xâu sẽ ra "810".`,
        r`Chương trình in ra $\texttt{5 18}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho chương trình sau.`,
      figure: code(`with open("kq.txt", "w",
          encoding="utf-8") as f:
    for i in range(1, 4):
        f.write(str(i * i))`),
      statements: [
        {
          text: r`Sau khi chạy, tệp $\texttt{kq.txt}$ có 3 dòng.`,
          answer: false,
          explain: r`$\texttt{write}$ không tự xuống dòng. Ba số được ghi liền nhau trên cùng một dòng.`,
        },
        {
          text: r`Nội dung tệp $\texttt{kq.txt}$ là 149.`,
          answer: true,
          steps: [
            r`$i = 1$: ghi xâu "1". $i = 2$: ghi "4". $i = 3$: ghi "9".`,
            r`Các xâu nối liền nhau, nên tệp chứa 149.`,
          ],
        },
        {
          text: r`Bỏ $\texttt{str}$, viết $\texttt{f.write(i * i)}$ thì chương trình báo lỗi.`,
          answer: true,
          explain: r`$\texttt{write}$ chỉ nhận xâu. Truyền vào số nguyên sẽ gây lỗi $\texttt{TypeError}$.`,
        },
        {
          text: r`Nếu trước đó $\texttt{kq.txt}$ đã có dữ liệu thì dữ liệu cũ vẫn được giữ lại ở đầu tệp.`,
          answer: false,
          explain: r`Chế độ $\texttt{"w"}$ xoá hết nội dung cũ trước khi ghi. Muốn giữ lại phải dùng $\texttt{"a"}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Tệp $\texttt{ds.txt}$ có nội dung như trong bảng. Chương trình sau in ra gì?`,
      table: {
        head: ["Dòng", r`Nội dung tệp $\texttt{ds.txt}$`],
        rows: [
          ["1", "Lan"],
          ["2", "Minh"],
          ["3", "Hoa"],
        ],
      },
      figure: code(`with open("ds.txt", encoding="utf-8") as f:
    a = f.readline()
    b = f.readline()
print(b.strip())`),
      options: [r`Minh`, r`Lan`, r`Hoa`, r`Lan Minh`],
      answer: 0,
      steps: [
        r`Lần gọi $\texttt{readline()}$ đầu tiên đọc dòng thứ nhất: $\texttt{a}$ là "Lan" kèm $\texttt{"\textbackslash n"}$.`,
        r`Lần gọi thứ hai đọc tiếp dòng thứ hai: $\texttt{b}$ là "Minh" kèm $\texttt{"\textbackslash n"}$.`,
        r`$\texttt{strip()}$ bỏ $\texttt{"\textbackslash n"}$, chương trình in ra Minh.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chương trình mở một tệp chưa tồn tại bằng $\texttt{open("moi.txt", "r", encoding="utf-8")}$. Điều gì xảy ra?`,
      options: [
        r`Python tạo tệp rỗng rồi đọc`,
        r`Chương trình đọc được xâu rỗng`,
        r`Python tự chuyển sang chế độ ghi`,
        r`Chương trình báo lỗi FileNotFoundError`,
      ],
      answer: 3,
      explain: r`Chế độ đọc yêu cầu tệp phải có sẵn. Chỉ hai chế độ ghi $\texttt{"w"}$ và $\texttt{"a"}$ mới tự tạo tệp khi tệp chưa có.`,
    },
  ],
};
