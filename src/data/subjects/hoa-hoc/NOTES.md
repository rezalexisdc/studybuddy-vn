# Hóa học: ghi chú cho phần code dùng chung

## Định dạng đề (đã đối chiếu)
`examFormats.js` đúng với môn Hóa học: 50 phút, phần I 18 câu x 0,25; phần II 4 câu đúng/sai; phần III 6 câu
trả lời ngắn x 0,25 (tổng 10 điểm). Đề năm 2026 giữ cấu trúc năm 2025. Khoảng 3/4 số câu thuộc lớp 12.

## Việc cần ở code dùng chung (chưa làm, vì không được sửa ngoài thư mục này)
1. **Dòng "Cho biết nguyên tử khối" ở đầu đề.** Đề thật in một dòng nguyên tử khối và ghi chú điều kiện chuẩn ở
   đầu đề. Định dạng `{ part1, part2, part3 }` không có chỗ cho dòng này, nên hiện mỗi câu cần tính đều tự ghi
   "Cho nguyên tử khối: ..." trong đề bài. Nếu thêm được trường `note` (hiện ở đầu trang đề) thì gọn hơn.
2. **mhchem.** Công thức viết bằng `\mathrm{}` nên dài; nếu nạp thêm phần mở rộng mhchem của KaTeX thì viết
   `\ce{H2SO4}` được. Không bắt buộc.

## Quy ước nội dung trong thư mục này
- Danh pháp theo chương trình 2018 (sodium, iron(III) chloride, ethanol, acetic acid, saccharose...). Kim loại
  quen thuộc ở dạng đơn chất, vật liệu gọi bằng tên tiếng Việt (sắt, đồng, nhôm, kẽm, bạc, vàng).
- Thể tích khí ở điều kiện chuẩn (25 °C, 1 bar): 24,79 L/mol. Hằng số Faraday: 96 500 C/mol.
- Nguyên tử khối dùng số nguyên như đề thi (Cl = 35,5; Cu = 64; Zn = 65; Ag = 108; Ba = 137).

## Trang bài học: tiêu đề không hiện được công thức
`Lesson.jsx` hiện `heading.text`, `key.title`, `example.title`, `figure.caption` và `title` của bài dưới dạng chữ
thường (không qua `MathText`). Các bài Hóa học vì vậy dùng kí tự Unicode (KMnO₄, Fe²⁺) hoặc tránh công thức ở
những chỗ đó. Nếu cho các trường này đi qua `MathText` thì viết được `$\mathrm{KMnO_4}$` như phần còn lại.

## KaTeX: `\text{}` với chữ có dấu
Ở chế độ strict của `check:content`, `\text{...}` trong công thức báo lỗi với một số chữ tiếng Việt có dấu (ví dụ
"ả" trong "sản phẩm", "ặ" trong "đặc"), dù có chữ khác như "ố" lại qua được. Các bài Hóa học vì vậy viết những chữ
này ra ngoài `$...$`. Nếu cho KaTeX `strict: "ignore"` (hoặc chỉ tắt cảnh báo `unknownSymbol`) thì viết được
`$\mathrm{HNO_3}$ (\text{đặc})` gọn hơn.
