// Công nghệ 12 (Công nghiệp), chương 9: Bo mạch lập trình vi điều khiển.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

// Vẽ một hàng chân cắm: n ô vuông nhỏ bắt đầu từ x, cách nhau 13.
const pins = (x, y, n) => {
  let d = "";
  for (let i = 0; i < n; i += 1) d += '<rect x="' + (x + 13 * i) + '" y="' + y + '" width="9" height="9"/>';
  return d;
};
const BOARD =
  r`<svg viewBox="0 0 330 200" xmlns="http://www.w3.org/2000/svg" font-size="11">
<g fill="none" stroke="currentColor" stroke-width="1.4">
<rect x="50" y="20" width="272" height="160" rx="8"/>
<rect x="4" y="40" width="44" height="34" rx="3"/><rect x="2" y="120" width="46" height="34" rx="3"/>
<rect x="150" y="80" width="110" height="34" rx="3"/>
<circle cx="80" cy="58" r="7"/><rect x="290" y="52" width="10" height="10"/>` +
  pins(120, 28, 14) +
  pins(100, 162, 6) +
  pins(210, 162, 6) +
  r`</g>
<g fill="currentColor" text-anchor="middle">
<text x="26" y="62">USB</text><text x="25" y="135">Jack</text><text x="25" y="148">nguồn</text>
<text x="205" y="101">Vi điều khiển</text><text x="80" y="82">Reset</text><text x="295" y="78">LED 13</text>
<text x="205" y="54">Chân số D13 ... D0</text>
<text x="133" y="155">Chân nguồn</text><text x="243" y="155">Chân tương tự A0...A5</text></g>
</svg>`;

export default {
  title: "Bo mạch lập trình vi điều khiển",
  goals: [
    r`Nêu được cấu tạo chung và các nhóm chân của một bo mạch lập trình vi điều khiển (lấy Arduino Uno làm ví dụ).`,
    r`Kể được các bước viết và nạp chương trình cho bo mạch.`,
    r`Đọc hiểu được chương trình nháy đèn LED và tính được thời gian, tần số nháy.`,
  ],
  blocks: [
    { type: "heading", text: "Bo mạch lập trình là gì?" },
    {
      type: "text",
      text: r`Một con chip vi điều khiển đứng một mình thì khó dùng: phải tự làm mạch nguồn, mạch nạp chương trình, mạch tạo xung nhịp. Bo mạch lập trình vi điều khiển là một tấm mạch in có sẵn vi điều khiển cùng các mạch hỗ trợ đó và các hàng chân cắm. Người học chỉ cần cắm cáp USB, viết chương trình và nối thêm đèn, cảm biến, motor là làm được sản phẩm.`,
    },
    {
      type: "text",
      text: r`Bo mạch phổ biến nhất trong trường học là Arduino Uno, dùng vi điều khiển ATmega328P. Arduino là phần cứng và phần mềm nguồn mở nên có rất nhiều bo tương thích, tài liệu và thư viện miễn phí.`,
    },
    { type: "figure", svg: BOARD, caption: "Sơ đồ đơn giản của một bo mạch kiểu Arduino Uno." },

    { type: "heading", text: "Các nhóm chân và bộ phận" },
    {
      type: "list",
      items: [
        r`Chân số (digital): 14 chân D0 đến D13. Mỗi chân đặt được là chân vào (đọc nút bấm, cảm biến bật tắt) hoặc chân ra (bật tắt LED, còi, rơ le), chỉ có hai mức: thấp (0 V) và cao (5 V). Một số chân có dấu ~ xuất được xung PWM để chỉnh độ sáng đèn, tốc độ motor. D0, D1 dùng cho giao tiếp nối tiếp với máy tính.`,
        r`Chân tương tự (analog): 6 chân A0 đến A5, đọc điện áp từ 0 đến 5 V qua bộ ADC 10 bit, cho giá trị số từ 0 đến 1 023. Dùng đọc biến trở, cảm biến ánh sáng, cảm biến nhiệt độ.`,
        r`Chân nguồn: 5V, 3.3V để cấp điện cho cảm biến và mạch ngoài; GND là chân nối đất (0 V); Vin là chân đưa nguồn ngoài vào.`,
        r`Cấp nguồn cho bo: qua cổng USB (5 V, cũng là đường nạp chương trình) hoặc qua jack nguồn một chiều (thường dùng 7 đến 12 V, mạch ổn áp trên bo hạ xuống 5 V).`,
        r`Nút Reset để chạy lại chương trình từ đầu; một LED nhỏ gắn sẵn trên bo nối với chân 13, tiện để thử chương trình đầu tiên.`,
      ],
    },
    {
      type: "key",
      title: "An toàn cho bo mạch",
      text: r`Mỗi chân chỉ cho dòng nhỏ đi qua: LED phải có điện trở hạn dòng, còn motor, bơm, đèn lớn phải điều khiển qua transistor hoặc rơ le, không nối thẳng vào chân. Không đưa điện áp lớn hơn 5 V vào chân số và chân tương tự. Rút nguồn trước khi đấu nối lại dây.`,
    },

    { type: "heading", text: "Viết và nạp chương trình" },
    {
      type: "list",
      items: [
        r`Bước 1: cài phần mềm lập trình (như Arduino IDE) trên máy tính, nối bo với máy tính bằng cáp USB.`,
        r`Bước 2: chọn đúng loại bo và cổng kết nối trong phần mềm.`,
        r`Bước 3: viết chương trình (ngôn ngữ dựa trên C/C++). Mỗi chương trình có hai phần: setup() chạy một lần khi cấp điện hoặc nhấn Reset, loop() chạy lặp lại mãi mãi.`,
        r`Bước 4: kiểm tra (dịch) chương trình để tìm lỗi, rồi nạp vào bo. Bo tự chạy chương trình ngay sau khi nạp.`,
      ],
    },
    { type: "text", text: r`Chương trình nháy đèn LED ở chân 13, từng dòng và ý nghĩa:` },
    {
      type: "table",
      table: {
        head: ["Câu lệnh", "Ý nghĩa"],
        rows: [
          ["void setup() {", "Bắt đầu phần cài đặt, chạy một lần."],
          ["pinMode(13, OUTPUT);", "Đặt chân 13 là chân ra."],
          ["}", "Kết thúc phần cài đặt."],
          ["void loop() {", "Bắt đầu phần lặp, chạy đi chạy lại mãi."],
          ["digitalWrite(13, HIGH);", "Đưa chân 13 lên mức cao (5 V): LED sáng."],
          ["delay(500);", "Chờ 500 ms (nửa giây)."],
          ["digitalWrite(13, LOW);", "Đưa chân 13 xuống mức thấp (0 V): LED tắt."],
          ["delay(500);", "Chờ thêm 500 ms."],
          ["} (hết loop)", "Quay lại đầu phần lặp."],
        ],
      },
    },
    {
      type: "example",
      q: r`Với chương trình nháy đèn ở trên, LED nháy bao nhiêu lần trong một phút? Nếu sửa cả hai lệnh thành delay(250) thì sao?`,
      steps: [
        r`Một lần nháy gồm sáng 500 ms và tắt 500 ms: $500 + 500 = 1\,000$ ms $= 1$ s.`,
        r`Một phút có 60 s, nên LED nháy $60 : 1 = 60$ lần.`,
        r`Sửa thành delay(250): một lần nháy mất $250 + 250 = 500$ ms $= 0{,}5$ s.`,
        r`Số lần nháy mỗi phút: $60 : 0{,}5 = 120$ lần.`,
        r`Kết luận: 60 lần mỗi phút; sửa thành delay(250) thì nháy nhanh gấp đôi, 120 lần mỗi phút.`,
      ],
    },
    {
      type: "example",
      q: r`Một biến trở nối vào chân A0. Lệnh analogRead(A0) trả về giá trị 614. Điện áp ở chân A0 khoảng bao nhiêu vôn (làm tròn đến một chữ số thập phân)?`,
      steps: [
        r`ADC 10 bit đổi 0 V thành 0 và 5 V thành 1 023, tỉ lệ thuận.`,
        r`Điện áp: $U = \dfrac{614 \times 5}{1\,023}$.`,
        r`$U \approx 3{,}0$ V.`,
        r`Kết luận: điện áp ở chân A0 khoảng 3,0 V.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bo Arduino Uno có bao nhiêu chân vào tương tự (analog)?`,
      options: [r`14 chân.`, r`6 chân.`, r`13 chân.`, r`8 chân.`],
      answer: 1,
      explain: r`Uno có 6 chân vào tương tự A0 đến A5. Còn 14 là số chân số D0 đến D13.`,
    },
    {
      kind: "choice",
      q: r`Trong phần loop() của một chương trình có: bật LED, delay(200), tắt LED, delay(800). LED nháy bao nhiêu lần mỗi phút?`,
      options: [r`120 lần.`, r`75 lần.`, r`300 lần.`, r`60 lần.`],
      answer: 3,
      steps: [
        r`Một lần nháy: sáng 200 ms rồi tắt 800 ms, tổng $200 + 800 = 1\,000$ ms $= 1$ s.`,
        r`Một phút có 60 s.`,
        r`Số lần nháy: $60 : 1 = 60$ lần.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về bo mạch kiểu Arduino Uno và chương trình cho nó.`,
      statements: [
        {
          text: r`Phần setup() của chương trình được chạy lặp đi lặp lại mãi mãi.`,
          answer: false,
          explain: r`setup() chỉ chạy một lần khi cấp điện hoặc nhấn Reset. Phần chạy lặp lại là loop().`,
        },
        {
          text: r`Lệnh analogRead(A0) trả về 614 thì điện áp ở chân A0 khoảng 3,0 V.`,
          answer: true,
          steps: [r`$U = \dfrac{614 \times 5}{1\,023}$.`, r`$U \approx 3{,}0$ V. Phát biểu đúng.`],
        },
        {
          text: r`Giá trị đọc được ở chân tương tự nằm trong khoảng từ 0 đến 1 023.`,
          answer: true,
          explain: r`ADC 10 bit cho $2^{10} = 1\,024$ mức, đánh số từ 0 đến 1 023.`,
        },
        {
          text: r`Có thể nối thẳng một động cơ bơm nước vào chân số để bật tắt bằng lệnh digitalWrite.`,
          answer: false,
          explain: r`Chân số chỉ cho dòng nhỏ. Động cơ phải được điều khiển qua transistor hoặc rơ le, có nguồn riêng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nối một LED vào chân số (mức cao 5 V) qua điện trở. LED cần điện áp 2 V và dòng 15 mA. Điện trở hạn dòng cần là`,
      options: [r`$200\ \Omega$.`, r`$133\ \Omega$.`, r`$333\ \Omega$.`, r`$75\ \Omega$.`],
      answer: 0,
      steps: [
        r`Điện áp trên điện trở: $5 - 2 = 3$ V.`,
        r`Dòng điện: $15$ mA $= 0{,}015$ A.`,
        r`$R = \dfrac{3}{0{,}015} = 200\ \Omega$. Trong thực tế hay chọn điện trở chuẩn gần nhất lớn hơn, như $220\ \Omega$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Câu lệnh nào đặt chân 13 làm chân ra?`,
      options: [r`digitalWrite(13, HIGH);`, r`delay(13);`, r`pinMode(13, OUTPUT);`, r`analogRead(A0);`],
      answer: 2,
      explain: r`pinMode đặt chế độ cho chân: OUTPUT là chân ra, INPUT là chân vào. digitalWrite chỉ đưa chân lên mức cao hay thấp, thường dùng sau khi đã đặt chân là chân ra.`,
    },
  ],
};
