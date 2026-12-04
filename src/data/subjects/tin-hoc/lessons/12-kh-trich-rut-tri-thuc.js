// Tin học 12, chủ đề 7 (Khoa học máy tính): Máy tính và việc trích rút tri thức từ dữ liệu.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Máy tính và việc trích rút tri thức từ dữ liệu",
  goals: [
    r`Phân biệt dữ liệu, thông tin và tri thức.`,
    r`Biết một số kiểu tri thức máy tính tìm được trong dữ liệu: quy luật đi kèm, nhóm giống nhau, giá trị bất thường.`,
    r`Đọc được chương trình Python nhỏ đếm và tính tỉ lệ để tìm quy luật.`,
  ],
  blocks: [
    { type: "heading", text: "Từ dữ liệu đến tri thức" },
    {
      type: "list",
      items: [
        r`Dữ liệu: các con số, bản ghi thô, ví dụ "đơn 105: bánh mì, sữa".`,
        r`Thông tin: dữ liệu đã được xử lí, có ý nghĩa, ví dụ "hôm nay bán 230 ổ bánh mì".`,
        r`Tri thức: quy luật, hiểu biết rút ra từ rất nhiều thông tin, dùng để hành động, ví dụ "khách mua bánh mì buổi sáng thường mua thêm sữa, nên đặt sữa cạnh quầy bánh".`,
      ],
    },
    {
      type: "text",
      text: r`Việc tìm ra tri thức ẩn trong khối dữ liệu lớn gọi là khai phá dữ liệu. Máy tính làm được việc này nhờ tốc độ tính toán cao và các thuật toán (nhiều thuật toán thuộc học máy).`,
    },
    {
      type: "key",
      title: "Một số kiểu tri thức thường tìm",
      text: r`Quy luật đi kèm: những thứ hay xuất hiện cùng nhau (mua A thường mua B). Phân nhóm: chia đối tượng thành các nhóm giống nhau. Phân loại, dự đoán: đoán nhãn hay giá trị cho đối tượng mới. Phát hiện bất thường: tìm giá trị khác hẳn số đông, ví dụ giao dịch thẻ đáng ngờ.`,
    },
    {
      type: "example",
      q: r`Cửa hàng ghi lại 6 đơn hàng. Chương trình sau đếm số đơn có bánh mì và số đơn có cả bánh mì lẫn sữa. Chương trình in ra gì, và rút ra được điều gì?`,
      figure: code(`don = [["banh", "sua"], ["banh", "trung"],
       ["banh", "sua", "trung"], ["sua"],
       ["banh", "sua"], ["trung"]]
co_banh = 0
ca_hai = 0
for d in don:
    if "banh" in d:
        co_banh += 1
        if "sua" in d:
            ca_hai += 1
print(co_banh, ca_hai)`),
      steps: [
        r`Đơn 1 có bánh và sữa: $\texttt{co\_banh = 1}$, $\texttt{ca\_hai = 1}$.`,
        r`Đơn 2 có bánh, không có sữa: $\texttt{co\_banh = 2}$.`,
        r`Đơn 3 có bánh và sữa: $\texttt{co\_banh = 3}$, $\texttt{ca\_hai = 2}$. Đơn 4 không có bánh: bỏ qua.`,
        r`Đơn 5 có bánh và sữa: $\texttt{co\_banh = 4}$, $\texttt{ca\_hai = 3}$. Đơn 6 không có bánh: bỏ qua.`,
        { text: r`Chương trình in ra:`, figure: output(`4 3`) },
        r`Trong 4 đơn có bánh mì, 3 đơn có sữa: $3 : 4 = 75\%$. Quy luật: khách mua bánh mì thường mua kèm sữa. Với dữ liệu thật hàng nghìn đơn, quy luật này mới đáng tin.`,
      ],
    },
    {
      type: "example",
      q: r`Ngân hàng thấy thẻ của một khách thường chi 1,2 đến 1,4 triệu đồng mỗi giao dịch. Bỗng có giao dịch 9,8 triệu đồng ở nước ngoài lúc 3 giờ sáng. Máy tính xử lí thế nào?`,
      steps: [
        r`Máy tính đã học "thói quen" chi tiêu của khách từ dữ liệu nhiều tháng: số tiền, địa điểm, giờ giấc.`,
        r`Giao dịch mới khác hẳn thói quen ở cả ba mặt: số tiền gấp nhiều lần, ở nước ngoài, giờ bất thường.`,
        r`Đây là giá trị bất thường, có thể do thẻ bị đánh cắp thông tin.`,
        r`Hệ thống tạm chặn giao dịch và gửi tin nhắn hỏi khách xác nhận.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Câu nào sau đây là tri thức (chứ không chỉ là dữ liệu hay thông tin)?`,
      options: [
        r`"Đơn số 2031 có 2 cuốn vở và 1 bút bi"`,
        r`"Tháng 9 cửa hàng bán được 4500 cuốn vở"`,
        r`"Bảng ghi giá của 300 mặt hàng"`,
        r`"Đầu năm học, vở bán chạy gấp ba ngày thường; nên nhập thêm vở từ cuối tháng 8"`,
      ],
      answer: 3,
      explain: r`Tri thức là quy luật rút ra từ nhiều dữ liệu và dùng được để hành động. Một đơn hàng là dữ liệu thô, tổng số bán trong tháng là thông tin, còn quy luật theo mùa kèm quyết định nhập hàng là tri thức.`,
    },
    {
      kind: "choice",
      q: r`Ứng dụng xem phim gợi ý: "Người xem phim A thường xem cả phim B". Đây là kiểu tri thức nào?`,
      options: [r`Quy luật đi kèm`, r`Phát hiện bất thường`, r`Làm sạch dữ liệu`, r`Nén dữ liệu`],
      answer: 0,
      explain: r`Hai bộ phim thường được cùng một người xem là một quy luật đi kèm, tìm ra từ lịch sử xem của rất nhiều người.`,
    },
    {
      kind: "short",
      q: r`Trong 400 đơn hàng có mua bút, có 300 đơn mua thêm vở. Tỉ lệ đơn mua thêm vở trong số đơn có bút là bao nhiêu phần trăm?`,
      answer: "75",
      steps: [r`Tỉ lệ: $300 : 400 = 0{,}75$.`, r`Đổi ra phần trăm: $75\%$.`],
    },
    {
      kind: "tf",
      q: r`Một trường dùng máy tính phân tích điểm và số buổi đi học của học sinh trong 5 năm.`,
      statements: [
        {
          text: r`Máy tính có thể tìm ra quy luật như "học sinh nghỉ quá 10 buổi một học kì thường có điểm trung bình giảm".`,
          answer: true,
          explain: r`Đây là quy luật rút ra từ dữ liệu điểm và chuyên cần của nhiều học sinh qua nhiều năm: một ví dụ trích rút tri thức.`,
        },
        {
          text: r`Chia học sinh thành các nhóm có cách học giống nhau mà không đặt nhãn trước là bài toán phân nhóm.`,
          answer: true,
          explain: r`Không có nhãn sẵn, máy tự gom các học sinh giống nhau: đó là phân nhóm (phân cụm).`,
        },
        {
          text: r`Một quy luật tìm được từ dữ liệu của 5 học sinh là đủ tin cậy để áp dụng cho cả trường.`,
          answer: false,
          explain: r`5 học sinh quá ít, quy luật có thể chỉ là ngẫu nhiên. Cần dữ liệu đủ nhiều và đa dạng thì tri thức rút ra mới đáng tin.`,
        },
        {
          text: r`Vì máy tính tìm ra quy luật, nhà trường không cần giữ bí mật dữ liệu điểm của học sinh nữa.`,
          answer: false,
          explain: r`Điểm số gắn với từng học sinh là dữ liệu cá nhân. Dù dùng để phân tích, dữ liệu vẫn phải được bảo vệ và chỉ dùng đúng mục đích.`,
        },
      ],
    },
  ],
};
