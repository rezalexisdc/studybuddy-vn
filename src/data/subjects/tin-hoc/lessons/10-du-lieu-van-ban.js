// Tin học 10, chủ đề 1 (chung): Biểu diễn văn bản: ASCII và Unicode.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Biểu diễn văn bản: ASCII và Unicode",
  goals: [
    r`Hiểu máy tính lưu chữ bằng cách gán cho mỗi kí tự một mã số rồi lưu mã đó ở dạng nhị phân.`,
    r`Biết bảng mã ASCII (7 bit, 128 kí tự), bảng mã mở rộng 8 bit, và vì sao cần Unicode.`,
    r`Tính được số byte của một xâu khi mã hoá UTF-8; dùng được $\texttt{ord}$ và $\texttt{chr}$ trong Python.`,
  ],
  blocks: [
    { type: "heading", text: "Mỗi kí tự là một con số" },
    {
      type: "text",
      text: r`Máy tính chỉ lưu được các bit 0 và 1. Để lưu chữ, người ta lập một bảng mã: mỗi kí tự (chữ cái, chữ số, dấu câu, dấu cách) được gán một số nguyên gọi là mã của kí tự. Máy lưu mã đó ở hệ nhị phân. Khi hiển thị, máy tra ngược bảng mã để vẽ ra đúng kí tự.`,
    },
    { type: "heading", text: "Bảng mã ASCII" },
    {
      type: "text",
      text: r`ASCII (đọc là "át-xơ-ki") là bảng mã ra đời từ những năm 1960 ở Mỹ. Nó dùng 7 bit nên có $2^7 = 128$ mã, từ 0 đến 127. Các mã 0 đến 31 và 127 là kí tự điều khiển (như xuống dòng), không in ra được. Mã 32 là dấu cách. Các mã còn lại là chữ cái tiếng Anh, chữ số và dấu câu.`,
    },
    {
      type: "table",
      table: {
        head: ["Kí tự", "Mã thập phân", "Mã nhị phân (8 bit)"],
        rows: [
          ["dấu cách", "32", "00100000"],
          ["0 ... 9", "48 ... 57", "00110000 ... 00111001"],
          ["A ... Z", "65 ... 90", "01000001 ... 01011010"],
          ["a ... z", "97 ... 122", "01100001 ... 01111010"],
        ],
      },
    },
    {
      type: "key",
      title: "Ba mốc cần nhớ",
      text: r`'0' = 48, 'A' = 65, 'a' = 97. Các chữ cái và chữ số nối tiếp nhau theo thứ tự, nên 'B' = 66, 'C' = 67, 'b' = 98. Chữ thường hơn chữ hoa tương ứng đúng 32 đơn vị. Chú ý: kí tự '5' có mã 53, khác với số 5.`,
    },
    {
      type: "example",
      q: r`Viết dãy bit lưu chữ "Hi" theo mã ASCII, mỗi kí tự dùng 1 byte.`,
      steps: [
        r`'H' đứng sau 'A' 7 vị trí, nên mã là $65 + 7 = 72$. 'i' đứng sau 'a' 8 vị trí, nên mã là $97 + 8 = 105$.`,
        r`Đổi 72 ra nhị phân: $72 = 64 + 8 = 1001000_2$, thêm 0 cho đủ 8 bit: $01001000$.`,
        r`Đổi 105: $105 = 64 + 32 + 8 + 1 = 1101001_2$, thành $01101001$.`,
        r`Chữ "Hi" được lưu là $01001000\ 01101001$, tổng cộng 2 byte.`,
      ],
    },
    { type: "heading", text: "Bảng mã mở rộng và chữ Việt" },
    {
      type: "text",
      text: r`ASCII không có chữ có dấu. Người ta mở rộng lên 8 bit (256 mã): 128 mã đầu giữ như ASCII, 128 mã sau dành cho kí tự riêng của từng ngôn ngữ. Nhưng 128 chỗ không đủ cho tiếng Việt (chữ Việt có dấu, cả hoa lẫn thường, nhiều hơn 128 kí tự), và mỗi nước dùng 128 chỗ đó một kiểu. Ở Việt Nam từng có nhiều bảng mã khác nhau như TCVN3 (ABC), VNI. Văn bản gõ bằng bảng mã này mở trên máy dùng bảng mã khác sẽ bị lỗi phông, ra những kí tự lạ.`,
    },
    { type: "heading", text: "Unicode và UTF-8" },
    {
      type: "text",
      text: r`Unicode là bảng mã chung cho mọi chữ viết trên thế giới: chữ Việt, chữ Hán, chữ Ả Rập, cả biểu tượng cảm xúc. Mỗi kí tự có một mã duy nhất; Unicode có chỗ cho hơn một triệu mã. 128 mã đầu tiên của Unicode trùng với ASCII. Ở Việt Nam, văn bản hành chính dùng phông chữ theo Unicode.`,
    },
    {
      type: "text",
      text: r`UTF-8 là cách lưu mã Unicode phổ biến nhất (hầu hết các trang web dùng nó). Mỗi kí tự chiếm từ 1 đến 4 byte: kí tự càng có mã nhỏ thì càng ít byte.`,
    },
    {
      type: "table",
      table: {
        head: ["Kí tự", "Số byte trong UTF-8"],
        rows: [
          ["Kí tự ASCII: a, B, 7, dấu cách, dấu chấm", "1"],
          ["Một số chữ Việt: đ, ă, â, ê, ô, ơ, ư, à, á, é, ò ...", "2"],
          ["Nhiều chữ Việt có dấu khác: ạ, ả, ấ, ệ, ộ, ữ, ẵ ...", "3"],
          ["Biểu tượng cảm xúc (emoji)", "4"],
        ],
      },
    },
    {
      type: "key",
      title: "Số kí tự khác số byte",
      text: r`Với chữ không dấu, số byte UTF-8 bằng số kí tự. Với chữ Việt có dấu, số byte lớn hơn số kí tự. Ví dụ "Việt Nam" có 8 kí tự nhưng chiếm 10 byte: chữ ệ chiếm 3 byte, 7 kí tự còn lại mỗi kí tự 1 byte. (Tính theo kiểu gõ dựng sẵn, kiểu thông dụng nhất.)`,
    },
    { type: "heading", text: "Mã kí tự trong Python" },
    {
      type: "text",
      text: r`Python dùng Unicode cho xâu kí tự. Hàm $\texttt{ord(c)}$ cho mã của kí tự $\texttt{c}$; hàm $\texttt{chr(n)}$ cho kí tự có mã $\texttt{n}$. Hàm $\texttt{len(s)}$ đếm số kí tự, còn $\texttt{len(s.encode("utf-8"))}$ đếm số byte khi lưu xâu theo UTF-8.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra những gì?`,
      figure: code(`s = "Học"
print(ord("H"), ord("c"))
print(len(s))
print(len(s.encode("utf-8")))
print(chr(72) + chr(105))`),
      steps: [
        r`Dòng 2: mã của 'H' là 72, của 'c' là $97 + 2 = 99$. In ra $\texttt{72 99}$.`,
        r`Dòng 3: xâu có 3 kí tự H, ọ, c. In ra 3.`,
        r`Dòng 4: H và c mỗi chữ 1 byte, ọ chiếm 3 byte. Tổng $1 + 3 + 1 = 5$. In ra 5.`,
        r`Dòng 5: $\texttt{chr(72)}$ là 'H', $\texttt{chr(105)}$ là 'i'. Nối lại được Hi.`,
        { text: r`Kết quả:`, figure: output(`72 99
3
5
Hi`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bảng mã ASCII dùng bao nhiêu bit cho mỗi kí tự và có bao nhiêu kí tự?`,
      options: [r`8 bit, 256 kí tự`, r`7 bit, 128 kí tự`, r`16 bit, 65 536 kí tự`, r`7 bit, 256 kí tự`],
      answer: 1,
      explain: r`ASCII dùng 7 bit nên có $2^7 = 128$ mã, từ 0 đến 127. 8 bit với 256 kí tự là bảng mã mở rộng.`,
    },
    {
      kind: "short",
      q: r`Biết mã ASCII của 'a' là 97. Mã ASCII của chữ 'G' (hoa) là bao nhiêu?`,
      answer: "71",
      steps: [
        r`Chữ hoa có mã nhỏ hơn chữ thường tương ứng 32 đơn vị, nên 'A' = $97 - 32 = 65$.`,
        r`'G' là chữ cái thứ 7, đứng sau 'A' 6 vị trí.`,
        r`Mã của 'G' là $65 + 6 = 71$. Đáp án: 71.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chương trình Python dưới đây in ra gì?`,
      figure: code(`c = "d"
print(chr(ord(c) - 32))
print(ord("7") - ord("0"))`),
      options: [r`D và 7`, r`d và 7`, r`D và 55`, r`Báo lỗi`],
      answer: 0,
      steps: [
        r`$\texttt{ord("d")}$ = 100. Trừ 32 được 68.`,
        r`$\texttt{chr(68)}$ là 'D' (vì 'A' = 65, D đứng sau A 3 vị trí). Dòng 2 in D.`,
        r`$\texttt{ord("7")}$ = 55, $\texttt{ord("0")}$ = 48. Hiệu là 7. Dòng 3 in 7.`,
        r`Đáp án: D và 7. Đây là cách đổi chữ thường thành chữ hoa và đổi kí tự chữ số thành số.`,
      ],
    },
    {
      kind: "short",
      q: r`Xâu "Đà Nẵng" (gõ kiểu dựng sẵn) chiếm bao nhiêu byte khi mã hoá UTF-8?`,
      answer: "11",
      steps: [
        r`Xâu có 7 kí tự: Đ, à, dấu cách, N, ẵ, n, g.`,
        r`Đ và à mỗi chữ 2 byte: 4 byte.`,
        r`ẵ chiếm 3 byte.`,
        r`Dấu cách, N, n, g là kí tự ASCII, mỗi kí tự 1 byte: 4 byte.`,
        r`Tổng: $4 + 3 + 4 = 11$ byte. Đáp án: 11.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bạn Hùng gửi tệp văn bản tiếng Việt soạn từ lâu bằng bảng mã TCVN3 cho bạn. Máy của bạn chỉ dùng Unicode, nên chữ hiện ra toàn kí tự lạ. Xét các phát biểu sau.`,
      statements: [
        {
          text: r`Lỗi xảy ra vì hai máy dùng hai bảng mã khác nhau, cùng một mã số được hiểu thành hai kí tự khác nhau.`,
          answer: true,
          explain: r`Văn bản chỉ lưu các mã số. Máy nhận tra mã đó trong bảng mã của nó, nếu khác bảng mã lúc soạn thì ra kí tự khác.`,
        },
        {
          text: r`Unicode chỉ có chữ cái tiếng Anh nên không hiển thị được tiếng Việt.`,
          answer: false,
          explain: r`Unicode có mã cho chữ viết của hầu hết các ngôn ngữ, gồm đầy đủ chữ Việt có dấu.`,
        },
        {
          text: r`Chuyển văn bản sang Unicode (dùng công cụ chuyển mã) là cách khắc phục hợp lí.`,
          answer: true,
          explain: r`Công cụ chuyển mã đổi từng mã TCVN3 sang mã Unicode tương ứng; sau đó máy nào dùng Unicode cũng đọc đúng.`,
        },
        {
          text: r`Trong UTF-8, xâu "Tin học" chiếm đúng 7 byte vì có 7 kí tự.`,
          answer: false,
          steps: [
            r`"Tin học" có 7 kí tự, trong đó chữ ọ có dấu.`,
            r`ọ chiếm 3 byte, 6 kí tự còn lại (T, i, n, dấu cách, h, c) mỗi kí tự 1 byte.`,
            r`Tổng $6 + 3 = 9$ byte, không phải 7. Phát biểu sai.`,
          ],
        },
      ],
    },
  ],
};
