// Tin học 12, chủ đề 7 (Khoa học máy tính): Làm quen với khoa học dữ liệu.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Làm quen với khoa học dữ liệu",
  goals: [
    r`Biết khoa học dữ liệu là gì và các bước chính của nó.`,
    r`Hiểu vì sao phải làm sạch dữ liệu trước khi phân tích.`,
    r`Đọc được một chương trình Python nhỏ xử lí và tính toán trên dữ liệu.`,
  ],
  blocks: [
    { type: "heading", text: "Khoa học dữ liệu là gì?" },
    {
      type: "text",
      text: r`Khoa học dữ liệu là lĩnh vực dùng toán học, thống kê và máy tính để rút ra thông tin, tri thức có ích từ dữ liệu, giúp con người hiểu vấn đề và ra quyết định. Ví dụ: từ dữ liệu bán hàng biết mặt hàng nào bán chạy mùa nào; từ dữ liệu thời tiết nhiều năm dự báo mùa mưa.`,
    },
    {
      type: "key",
      title: "Các bước chính",
      text: r`1) Đặt câu hỏi cần trả lời. 2) Thu thập dữ liệu. 3) Làm sạch dữ liệu: bỏ hoặc sửa giá trị thiếu, sai, trùng lặp. 4) Phân tích: tính toán, thống kê, dùng học máy. 5) Trực quan hoá: vẽ biểu đồ để dễ thấy xu hướng. 6) Rút ra kết luận và trình bày.`,
    },
    { type: "heading", text: "Dữ liệu lớn và vai trò của máy tính" },
    {
      type: "text",
      text: r`Dữ liệu lớn là dữ liệu có khối lượng rất lớn, sinh ra rất nhanh và đa dạng (số, văn bản, ảnh, video). Con người không thể xử lí bằng tay. Máy tính có bộ xử lí mạnh, bộ nhớ lớn, xử lí song song trên nhiều máy, cùng các thư viện lập trình, nên làm được việc lưu trữ, tính toán và vẽ biểu đồ trên dữ liệu khổng lồ trong thời gian ngắn.`,
    },
    {
      type: "example",
      q: r`Danh sách điểm sau có giá trị $-1$ đánh dấu học sinh vắng thi (dữ liệu thiếu). Chương trình làm sạch dữ liệu rồi tính điểm trung bình. Chương trình in ra gì?`,
      figure: code(`diem = [7.5, 8.0, -1, 9.0, 6.5, -1, 8.5]
hop_le = []
for d in diem:
    if d >= 0:
        hop_le.append(d)
tb = sum(hop_le) / len(hop_le)
print(len(hop_le), round(tb, 2))`),
      steps: [
        r`Vòng lặp duyệt từng điểm, chỉ giữ điểm không âm vào danh sách $\texttt{hop\_le}$: bỏ hai giá trị $-1$.`,
        r`$\texttt{hop\_le = [7.5, 8.0, 9.0, 6.5, 8.5]}$, có 5 phần tử.`,
        r`Tổng: $7{,}5 + 8 + 9 + 6{,}5 + 8{,}5 = 39{,}5$.`,
        r`Trung bình: $39{,}5 : 5 = 7{,}9$.`,
        { text: r`Chương trình in ra:`, figure: output(`5 7.9`) },
        r`Nếu không làm sạch mà tính luôn cả hai giá trị $-1$, trung bình chỉ còn $37{,}5 : 7 \approx 5{,}36$: kết luận sai hẳn. Đó là lí do phải làm sạch dữ liệu trước.`,
      ],
    },
    {
      type: "example",
      q: r`Nhiệt độ cao nhất 7 ngày trong tuần được lưu trong danh sách. Chương trình sau in ra gì?`,
      figure: code(`nhiet = [31, 33, 35, 34, 30, 36, 32]
nong = 0
for t in nhiet:
    if t >= 34:
        nong += 1
print(max(nhiet), nong)`),
      steps: [
        r`$\texttt{max(nhiet)}$ cho giá trị lớn nhất trong danh sách: 36.`,
        r`Vòng lặp đếm số ngày có nhiệt độ từ 34 trở lên.`,
        r`Các ngày đạt: 35, 34, 36. Vậy $\texttt{nong = 3}$.`,
        { text: r`Chương trình in ra:`, figure: output(`36 3`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việc nào sau đây thuộc bước làm sạch dữ liệu?`,
      options: [
        r`Vẽ biểu đồ cột về doanh thu từng tháng`,
        r`Xoá các dòng bị nhập trùng và sửa giá trị tuổi ghi nhầm là 150`,
        r`Đặt câu hỏi "mặt hàng nào bán chạy nhất?"`,
        r`Trình bày kết luận trước ban giám đốc`,
      ],
      answer: 1,
      explain: r`Làm sạch dữ liệu là phát hiện và xử lí dữ liệu thiếu, sai, trùng lặp trước khi phân tích. Vẽ biểu đồ là trực quan hoá, đặt câu hỏi là bước đầu, trình bày là bước cuối.`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra giá trị nào?`,
      figure: code(`luot = [120, 0, 95, 140, 0, 110]
tong = 0
dem = 0
for x in luot:
    if x > 0:
        tong += x
        dem += 1
print(tong // dem)`),
      options: [r`77`, r`116`, r`465`, r`93`],
      answer: 1,
      steps: [
        r`Chỉ cộng các giá trị lớn hơn 0: $120 + 95 + 140 + 110 = 465$, đếm được 4 giá trị.`,
        r`$\texttt{tong // dem}$ là phép chia lấy phần nguyên: $465 // 4 = 116$ (vì $4 \cdot 116 = 464$).`,
        r`Chương trình in ra 116.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một ứng dụng giao đồ ăn thu thập hàng triệu đơn hàng mỗi ngày: thời gian đặt, món ăn, vị trí, đánh giá bằng chữ và ảnh chụp món ăn.`,
      statements: [
        {
          text: r`Dữ liệu này có đặc điểm của dữ liệu lớn: khối lượng lớn, sinh ra nhanh và nhiều dạng khác nhau.`,
          answer: true,
          explain: r`Hàng triệu đơn mỗi ngày (khối lượng, tốc độ), gồm số, văn bản và ảnh (đa dạng): đúng các đặc điểm của dữ liệu lớn.`,
        },
        {
          text: r`Có thể phân tích dữ liệu này hiệu quả chỉ bằng cách đọc thủ công từng đơn hàng.`,
          answer: false,
          explain: r`Hàng triệu bản ghi mỗi ngày vượt xa sức đọc của con người. Cần máy tính và phần mềm để lưu trữ và phân tích.`,
        },
        {
          text: r`Vẽ biểu đồ số đơn hàng theo giờ trong ngày giúp nhìn nhanh giờ cao điểm.`,
          answer: true,
          explain: r`Trực quan hoá biến bảng số dài thành hình ảnh, giúp thấy ngay xu hướng như các giờ có nhiều đơn nhất.`,
        },
        {
          text: r`Kết luận rút ra từ dữ liệu luôn đúng, kể cả khi dữ liệu thu thập bị thiếu và sai nhiều.`,
          answer: false,
          explain: r`Dữ liệu sai thì kết luận cũng dễ sai. Vì vậy bước làm sạch dữ liệu rất quan trọng.`,
        },
      ],
    },
  ],
};
