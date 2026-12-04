// Công nghệ 12 (Công nghiệp), chương 3: Thiết kế và lắp đặt mạng điện trong gia đình.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Thiết kế và lắp đặt mạng điện trong gia đình",
  goals: [
    r`Nêu được các bước thiết kế và các bước lắp đặt mạng điện trong gia đình.`,
    r`Tính được công suất, dòng điện của một mạch điện 220 V.`,
    r`Chọn được tiết diện dây dẫn và aptomat phù hợp cho một mạch điện.`,
  ],
  blocks: [
    { type: "heading", text: "Các bước thiết kế" },
    {
      type: "list",
      items: [
        r`Bước 1. Xác định nhu cầu: liệt kê các đồ dùng điện trong từng phòng, công suất và vị trí đặt của chúng.`,
        r`Bước 2. Vẽ sơ đồ: sơ đồ nguyên lí (cách nối các phần tử với nhau) và sơ đồ lắp đặt (vị trí thật của dây, công tắc, ổ cắm, đèn trên mặt bằng nhà).`,
        r`Bước 3. Tính toán và chọn thiết bị: tính công suất, dòng điện mỗi mạch; chọn dây dẫn, aptomat, công tắc, ổ cắm phù hợp.`,
        r`Bước 4. Lập bảng dự trù vật liệu, thiết bị và chi phí.`,
      ],
    },
    { type: "heading", text: "Tính toán cho một mạch 220 V" },
    {
      type: "key",
      title: "Công suất và dòng điện",
      text: r`Công suất của mạch bằng tổng công suất các đồ dùng có thể dùng cùng lúc trên mạch đó: $P = P_1 + P_2 + \dots$ Dòng điện tính toán: $I = \dfrac{P}{U}$ với $U = 220$ V (coi hệ số công suất bằng 1).`,
    },
    {
      type: "key",
      title: "Chọn dây dẫn",
      text: r`Tiết diện lõi dây cần ít nhất là $S = \dfrac{I}{J}$, trong đó $J$ là mật độ dòng điện cho phép của dây (A/mm², do đề bài hoặc nhà sản xuất cho). Sau đó chọn cỡ dây có bán trên thị trường lớn hơn và gần nhất, ví dụ trong dãy 1; 1,5; 2,5; 4; 6; 10 mm².`,
    },
    {
      type: "key",
      title: "Chọn aptomat",
      text: r`Chọn aptomat có dòng điện định mức lớn hơn dòng điện tính toán và gần nhất trong dãy có bán, ví dụ 6; 10; 16; 20; 25; 32; 40; 50; 63 A. Điện áp định mức của aptomat phải không nhỏ hơn điện áp mạch (220 V).`,
    },
    {
      type: "text",
      text: r`Chọn aptomat quá lớn thì khi quá tải nó không nhảy, dây nóng có thể gây cháy. Chọn quá nhỏ thì aptomat nhảy liên tục khi dùng bình thường. Dây quá nhỏ so với dòng điện sẽ nóng, nhanh hỏng lớp cách điện.`,
    },
    {
      type: "example",
      q: r`Mạch ổ cắm nhà bếp có thể dùng cùng lúc: nồi cơm điện 700 W, ấm siêu tốc 1 800 W và tủ lạnh 150 W. Điện áp 220 V. Dây đồng có mật độ dòng cho phép $J = 6$ A/mm². Chọn tiết diện dây và aptomat cho mạch.`,
      steps: [
        r`Công suất mạch: $P = 700 + 1\,800 + 150 = 2\,650$ W.`,
        r`Dòng điện: $I = 2\,650 : 220 \approx 12{,}05$ A.`,
        r`Tiết diện tối thiểu: $S = 12{,}05 : 6 \approx 2{,}01$ mm². Chọn cỡ lớn hơn gần nhất: 2,5 mm².`,
        r`Aptomat: cần dòng định mức lớn hơn 12,05 A, gần nhất trong dãy là 16 A.`,
        r`Kết luận: dùng dây đồng 2,5 mm² và aptomat 16 A.`,
      ],
    },
    {
      type: "example",
      q: r`Tổng công suất các đồ dùng có thể dùng cùng lúc trong cả một ngôi nhà là 6 600 W, điện áp 220 V. Với $J = 6$ A/mm², chọn dây cho mạch chính và aptomat tổng.`,
      steps: [
        r`Dòng điện mạch chính: $I = 6\,600 : 220 = 30$ A.`,
        r`Tiết diện tối thiểu: $S = 30 : 6 = 5$ mm². Chọn dây 6 mm².`,
        r`Aptomat tổng: lớn hơn 30 A và gần nhất là 32 A.`,
        r`Kết luận: dây mạch chính 6 mm², aptomat tổng 32 A.`,
      ],
    },
    { type: "heading", text: "Các bước lắp đặt" },
    {
      type: "list",
      items: [
        r`Chuẩn bị: đọc kĩ sơ đồ; chuẩn bị dụng cụ (kìm, tua vít, bút thử điện, đồng hồ vạn năng, khoan) và vật liệu đúng như bảng dự trù.`,
        r`Vạch dấu: đánh dấu vị trí bảng điện, công tắc, ổ cắm, đèn và đường đi của dây.`,
        r`Lắp ống, hộp: khoan, đục tường hoặc lắp nẹp, ống luồn dây theo đường đã vạch.`,
        r`Đi dây và lắp thiết bị: luồn dây trong ống; lắp aptomat, công tắc, ổ cắm, đèn; nối dây chắc chắn, đúng màu dây, công tắc trên dây pha.`,
        r`Kiểm tra: kiểm tra thông mạch và cách điện bằng đồng hồ, khi chắc chắn không có chạm chập mới đóng điện chạy thử.`,
      ],
    },
    {
      type: "key",
      title: "An toàn khi lắp đặt",
      text: r`Luôn cắt điện (ngắt aptomat tổng) và dùng bút thử điện kiểm tra lại trước khi làm việc. Không đi dây trần, không để mối nối hở; mối nối phải được bọc cách điện kín và nằm trong hộp nối.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mạch chiếu sáng và quạt của một phòng có tổng công suất 1 900 W, điện áp 220 V. Aptomat phù hợp nhất cho mạch (chọn trong dãy 6; 10; 16; 20 A) là`,
      options: [r`6 A.`, r`10 A.`, r`16 A.`, r`20 A.`],
      answer: 1,
      steps: [
        r`Dòng điện: $I = 1\,900 : 220 \approx 8{,}64$ A.`,
        r`Cần dòng định mức lớn hơn 8,64 A và gần nhất.`,
        r`6 A nhỏ hơn dòng tính toán; 10 A là mức lớn hơn gần nhất. Chọn 10 A.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bình nóng lạnh 3 000 W, điện áp 220 V. Dây đồng có $J = 6$ A/mm². Cỡ dây phù hợp (trong dãy 1,5; 2,5; 4; 6 mm²) là`,
      options: [r`6 mm².`, r`1,5 mm².`, r`4 mm².`, r`2,5 mm².`],
      answer: 3,
      steps: [
        r`Dòng điện: $I = 3\,000 : 220 \approx 13{,}64$ A.`,
        r`Tiết diện tối thiểu: $S = 13{,}64 : 6 \approx 2{,}27$ mm².`,
        r`Cỡ lớn hơn gần nhất là 2,5 mm².`,
      ],
    },
    {
      kind: "choice",
      q: r`Thứ tự đúng của các bước thiết kế mạng điện gia đình là`,
      options: [
        r`chọn aptomat → xác định nhu cầu → vẽ sơ đồ → dự trù vật liệu.`,
        r`vẽ sơ đồ → dự trù vật liệu → xác định nhu cầu → tính toán.`,
        r`xác định nhu cầu → vẽ sơ đồ → tính toán, chọn thiết bị → dự trù vật liệu.`,
        r`dự trù vật liệu → tính toán → vẽ sơ đồ → xác định nhu cầu.`,
      ],
      answer: 2,
      explain: r`Phải biết nhà dùng những gì trước, rồi mới vẽ sơ đồ, tính toán chọn thiết bị, cuối cùng lập bảng dự trù vật liệu và chi phí.`,
    },
    {
      kind: "tf",
      q: r`Một phòng ngủ có mạch ổ cắm dùng cùng lúc: điều hoà 1 100 W, máy tính 300 W và đèn bàn 30 W. Điện áp 220 V, dây đồng $J = 6$ A/mm².`,
      statements: [
        {
          text: r`Dòng điện tính toán của mạch là 6,5 A.`,
          answer: true,
          steps: [r`$P = 1\,100 + 300 + 30 = 1\,430$ W.`, r`$I = 1\,430 : 220 = 6{,}5$ A. Phát biểu đúng.`],
        },
        {
          text: r`Aptomat 6 A là phù hợp cho mạch này.`,
          answer: false,
          steps: [r`Dòng tính toán là 6,5 A, lớn hơn 6 A.`, r`Aptomat 6 A sẽ nhảy khi dùng bình thường. Phải chọn 10 A. Phát biểu sai.`],
        },
        {
          text: r`Tiết diện lõi dây tối thiểu khoảng 1,08 mm², nên chọn dây 1,5 mm².`,
          answer: true,
          steps: [r`$S = 6{,}5 : 6 \approx 1{,}08$ mm².`, r`Cỡ lớn hơn gần nhất trong dãy 1; 1,5; 2,5 mm² là 1,5 mm². Phát biểu đúng.`],
        },
        {
          text: r`Có thể đấu nối dây khi mạch vẫn có điện nếu người thợ đeo găng tay vải.`,
          answer: false,
          explain: r`Găng tay vải không phải dụng cụ cách điện. Phải cắt điện và kiểm tra bằng bút thử điện trước khi đấu nối.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao không nên chọn aptomat có dòng định mức quá lớn so với dòng điện tính toán của mạch?`,
      options: [
        r`Vì khi mạch quá tải, aptomat không nhảy, dây có thể bị nóng và gây cháy.`,
        r`Vì aptomat lớn làm điện áp giảm.`,
        r`Vì aptomat lớn làm tăng số điện trên công tơ.`,
        r`Vì aptomat lớn không đóng được mạch.`,
      ],
      answer: 0,
      explain: r`Aptomat phải nhảy khi dòng điện vượt mức an toàn của mạch. Nếu định mức quá lớn, dây đã quá tải mà aptomat vẫn chưa tác động, dây nóng lên và có thể gây cháy.`,
    },
  ],
};
