// Tin học 11, chủ đề 6 (Khoa học máy tính): Phương pháp làm mịn dần trong thiết kế chương trình.
import { code } from "../code.js";
const r = String.raw;

const chuongTrinhDiem = `# Bước 1: nhập danh sách điểm
n = int(input())
diem = []
for i in range(n):
    diem.append(float(input()))
# Bước 2: tính điểm trung bình
tb = sum(diem) / n
# Bước 3: đếm điểm cao hơn trung bình
dem = 0
for d in diem:
    if d > tb:
        dem = dem + 1
# Bước 4: in kết quả
print(tb)
print(dem)`;

const chuongTrinhNguyenTo = `n = int(input())
dem = 0
for k in range(2, n + 1):
    la_nt = True
    for d in range(2, k):
        if k % d == 0:
            la_nt = False
            break
    if la_nt:
        dem = dem + 1
print(dem)`;

export default {
  title: "Phương pháp làm mịn dần trong thiết kế chương trình",
  goals: [
    r`Hiểu phương pháp làm mịn dần: đi từ các bước lớn, chia nhỏ dần cho đến khi viết được thành câu lệnh.`,
    r`Tự chia một bài toán thành các bước và làm mịn từng bước.`,
    r`Viết được chương trình Python hoàn chỉnh từ bản thiết kế đã làm mịn.`,
  ],
  blocks: [
    { type: "heading", text: "Bắt đầu từ đâu khi gặp bài toán lớn?" },
    {
      type: "text",
      text: r`Gặp một bài toán dài, viết ngay từng dòng lệnh rất dễ rối. Cách làm tốt hơn là nghĩ từ trên xuống: trước hết nêu vài bước lớn cần làm, chưa cần biết mỗi bước viết bằng lệnh gì. Sau đó lấy từng bước ra, chia thành các bước nhỏ hơn. Cứ thế cho đến khi mỗi bước đủ nhỏ để viết thẳng thành vài câu lệnh.`,
    },
    {
      type: "key",
      title: "Làm mịn dần (thiết kế từ trên xuống)",
      text: r`Chia bài toán thành các bước lớn, rồi lần lượt chia mỗi bước thành các bước nhỏ hơn, cụ thể hơn. Dừng làm mịn khi mọi bước đều viết được trực tiếp bằng câu lệnh của ngôn ngữ lập trình.`,
    },
    {
      type: "list",
      items: [
        r`Mỗi lần làm mịn chỉ tập trung vào một bước, không phải nghĩ cả bài toán cùng lúc.`,
        r`Các bước lớn ở mức đầu thường trở thành các phần, các chú thích hoặc các hàm của chương trình.`,
        r`Dễ phát hiện lỗi thiết kế sớm, trước khi viết code.`,
        r`Dễ chia việc: mỗi bạn trong nhóm có thể làm mịn và viết một bước.`,
      ],
    },
    {
      type: "example",
      q: r`Bài toán: nhập điểm của $n$ bạn trong tổ, in điểm trung bình của tổ và số bạn có điểm cao hơn điểm trung bình. Thiết kế bằng phương pháp làm mịn dần.`,
      steps: [
        r`Mức 1, các bước lớn: (1) nhập danh sách điểm; (2) tính điểm trung bình; (3) đếm số điểm cao hơn trung bình; (4) in kết quả.`,
        r`Làm mịn bước 1: nhập số $n$; tạo danh sách rỗng $\texttt{diem}$; lặp $n$ lần, mỗi lần nhập một điểm và thêm vào cuối danh sách.`,
        r`Làm mịn bước 2: tổng điểm chia cho $n$, viết được ngay là $\texttt{tb = sum(diem) / n}$.`,
        r`Làm mịn bước 3: đặt $\texttt{dem = 0}$; duyệt từng điểm $\texttt{d}$; nếu $\texttt{d > tb}$ thì tăng $\texttt{dem}$ thêm 1.`,
        { text: r`Mọi bước đã viết được bằng lệnh. Ghép lại, giữ các bước lớn làm chú thích:`, figure: code(chuongTrinhDiem) },
        r`Thử với $n = 4$, điểm 6, 8, 7, 9: trung bình $30 : 4 = 7{,}5$; có 8 và 9 cao hơn, nên in ra $\texttt{7.5}$ và $\texttt{2}$.`,
      ],
    },
    {
      type: "example",
      q: r`Bài toán: nhập số nguyên $n$, đếm xem từ 1 đến $n$ có bao nhiêu số nguyên tố.`,
      steps: [
        r`Mức 1: (1) nhập $n$; (2) đếm các số nguyên tố từ 2 đến $n$ (số 1 không phải số nguyên tố); (3) in số đếm được.`,
        r`Làm mịn bước 2: đặt $\texttt{dem = 0}$; với mỗi $k$ từ 2 đến $n$: (2.1) kiểm tra $k$ có là số nguyên tố; (2.2) nếu có thì tăng $\texttt{dem}$.`,
        r`Bước 2.1 vẫn chưa viết thẳng được, làm mịn tiếp: giả sử $\texttt{la\_nt = True}$; thử mọi $d$ từ 2 đến $k - 1$; nếu $k$ chia hết cho $d$ thì $\texttt{la\_nt = False}$ và dừng thử.`,
        { text: r`Đến đây mọi bước đều là câu lệnh. Chương trình hoàn chỉnh:`, figure: code(chuongTrinhNguyenTo) },
        r`Thử $n = 20$: các số nguyên tố là 2, 3, 5, 7, 11, 13, 17, 19, chương trình in 8.`,
      ],
    },
    {
      type: "text",
      text: r`Khi đã có chương trình chạy đúng, vẫn có thể làm mịn để tốt hơn. Ví dụ ở bước 2.1 chỉ cần thử $d$ khi $d \cdot d \le k$, vì nếu $k$ có ước lớn hơn $\sqrt{k}$ thì nó cũng có ước nhỏ hơn $\sqrt{k}$. Chương trình vẫn đúng mà chạy nhanh hơn nhiều khi $n$ lớn.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Câu nào mô tả đúng phương pháp làm mịn dần?`,
      options: [
        r`Viết ngay toàn bộ chương trình, sau đó sửa dần từng lỗi`,
        r`Viết chương trình thật ngắn để chạy nhanh hơn`,
        r`Chép một chương trình có sẵn rồi thay đổi tên biến`,
        r`Chia bài toán thành các bước lớn, rồi chia mỗi bước thành các bước nhỏ hơn cho đến khi viết được bằng câu lệnh`,
      ],
      answer: 3,
      explain: r`Làm mịn dần là thiết kế từ trên xuống: từ các bước lớn, chia nhỏ dần từng bước cho đến mức có thể viết trực tiếp thành câu lệnh.`,
    },
    {
      kind: "choice",
      q: r`Bài toán "in các số từ 1 đến $n$ chia hết cho 3 hoặc chia hết cho 5" được thiết kế: với mỗi $k$ từ 1 đến $n$, nếu $k$ thoả điều kiện thì in $k$. Bước "kiểm tra $k$ thoả điều kiện" được làm mịn thành câu lệnh nào?`,
      options: [
        r`$\texttt{if k \% 3 == 0 or k \% 5 == 0:}$`,
        r`$\texttt{if k \% 3 == 0 and k \% 5 == 0:}$`,
        r`$\texttt{if k \% 15 == 0:}$`,
        r`$\texttt{if k // 3 == 0 or k // 5 == 0:}$`,
      ],
      answer: 0,
      explain: r`"Chia hết cho 3 hoặc cho 5" nghĩa là chỉ cần một trong hai: dùng $\texttt{or}$ với phép lấy dư $\texttt{\%}$. Dùng $\texttt{and}$ (hay $\texttt{k \% 15}$) chỉ lấy số chia hết cho cả hai, còn $\texttt{//}$ là phép chia lấy phần nguyên, không kiểm tra được chia hết.`,
    },
    {
      kind: "short",
      q: r`Chạy chương trình đếm số nguyên tố trong ví dụ 2 với dữ liệu vào $n = 30$. Chương trình in ra số nào?`,
      answer: "10",
      steps: [
        r`Chương trình đếm các số nguyên tố từ 2 đến 30.`,
        r`Đến 20 có 8 số: 2, 3, 5, 7, 11, 13, 17, 19.`,
        r`Từ 21 đến 30 có thêm 23 và 29 (21, 25, 27 chia hết cho 3 hoặc 5; các số chẵn bị loại).`,
        r`Tổng $8 + 2 = 10$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Chạy chương trình tính điểm trong ví dụ 1 với dữ liệu vào: $n = 5$, các điểm 5, 9, 6, 8, 7.`,
      statements: [
        {
          text: r`Sau bước 1, danh sách $\texttt{diem}$ có 5 phần tử.`,
          answer: true,
          explain: r`Vòng lặp chạy $n = 5$ lần, mỗi lần thêm một điểm vào cuối danh sách.`,
        },
        {
          text: r`Điểm trung bình in ra là $\texttt{7.0}$.`,
          answer: true,
          steps: [r`Tổng $5 + 9 + 6 + 8 + 7 = 35$.`, r`$35 : 5 = 7$. Vì là phép chia $\texttt{/}$ nên in ra $\texttt{7.0}$. Phát biểu đúng.`],
        },
        {
          text: r`Chương trình in số bạn cao hơn trung bình là 3.`,
          answer: false,
          explain: r`Chỉ có 9 và 8 lớn hơn 7. Điểm 7 bằng trung bình, không "cao hơn", nên số in ra là 2.`,
        },
        {
          text: r`Có thể đổi chỗ bước 2 và bước 3 mà chương trình vẫn đúng.`,
          answer: false,
          explain: r`Bước 3 so sánh mỗi điểm với $\texttt{tb}$, nên phải tính $\texttt{tb}$ ở bước 2 trước. Đổi chỗ thì $\texttt{tb}$ chưa có giá trị và chương trình báo lỗi.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khi nào thì dừng làm mịn một bước?`,
      options: [
        r`Khi đã chia được đúng ba mức`,
        r`Khi bước đó có ít hơn năm chữ`,
        r`Khi bước đó có thể viết trực tiếp bằng một vài câu lệnh của ngôn ngữ lập trình`,
        r`Khi đã viết xong chú thích cho bước đó`,
      ],
      answer: 2,
      explain: r`Không có số mức cố định. Bước nào đã đủ cụ thể để viết thẳng thành câu lệnh thì dừng; bước nào còn mơ hồ thì làm mịn tiếp, như bước "kiểm tra số nguyên tố" ở ví dụ 2.`,
    },
  ],
};
