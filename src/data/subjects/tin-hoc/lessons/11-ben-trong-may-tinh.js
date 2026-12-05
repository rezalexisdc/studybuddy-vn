// Tin học 11, chủ đề 1 (chung): Bên trong máy tính.
const r = String.raw;

export default {
  title: "Bên trong máy tính",
  goals: [
    r`Nêu được vai trò của bộ xử lí trung tâm (CPU) và các bộ phận của nó: ALU, CU, thanh ghi, bộ nhớ đệm.`,
    r`Phân biệt được RAM với ROM, bộ nhớ trong với bộ nhớ ngoài (HDD, SSD); biết bo mạch chủ làm gì.`,
    r`Lập được bảng chân lí của các mạch lôgic AND, OR, NOT, XOR và hiểu cách máy cộng hai bit.`,
  ],
  blocks: [
    { type: "heading", text: "Các bộ phận chính" },
    {
      type: "text",
      text: r`Mở vỏ một chiếc máy tính để bàn, bạn thấy một tấm mạch lớn gắn nhiều linh kiện. Đó là bo mạch chủ (mainboard). Trên nó cắm bộ xử lí, các thanh RAM, và có dây nối tới ổ đĩa, bộ nguồn, các cổng kết nối. Bo mạch chủ là "đường phố" để các bộ phận trao đổi dữ liệu với nhau.`,
    },
    { type: "heading", text: "Bộ xử lí trung tâm (CPU)" },
    {
      type: "text",
      text: r`CPU (Central Processing Unit) thực hiện các lệnh của chương trình, nên được ví như bộ não của máy tính. Bên trong CPU có:`,
    },
    {
      type: "list",
      items: [
        r`Bộ số học và lôgic (ALU): làm các phép tính (cộng, trừ, nhân, chia) và phép so sánh, phép lôgic.`,
        r`Bộ điều khiển (CU): đọc từng lệnh, hiểu lệnh đó cần làm gì rồi điều khiển các bộ phận khác làm theo, đúng thứ tự.`,
        r`Thanh ghi (register): vài ô nhớ rất nhỏ nằm ngay trong CPU, giữ dữ liệu và lệnh đang xử lí. Đây là nơi nhớ nhanh nhất trong máy.`,
        r`Bộ nhớ đệm (cache): bộ nhớ nhanh, dung lượng nhỏ, giữ sẵn những dữ liệu vừa dùng hoặc sắp dùng, để CPU không phải đợi lấy từ RAM (chậm hơn nhiều).`,
      ],
    },
    {
      type: "text",
      text: r`Tốc độ CPU thường ghi bằng tần số xung nhịp, đơn vị GHz (tỉ nhịp mỗi giây). Ngày nay một CPU có nhiều lõi, mỗi lõi xử lí được một luồng công việc riêng.`,
    },
    { type: "heading", text: "Bộ nhớ trong và bộ nhớ ngoài" },
    {
      type: "table",
      table: {
        head: ["Loại", "Đặc điểm", "Khi mất điện"],
        rows: [
          ["RAM (bộ nhớ truy cập ngẫu nhiên)", "Chứa chương trình và dữ liệu đang dùng; đọc và ghi nhanh; dung lượng thường vài GB đến vài chục GB", "Mất hết dữ liệu"],
          ["ROM (bộ nhớ chỉ đọc)", "Chứa chương trình khởi động máy do nhà sản xuất ghi sẵn (ví dụ BIOS/UEFI); dung lượng nhỏ", "Vẫn giữ nguyên"],
          ["Ổ đĩa cứng HDD", "Ghi dữ liệu lên đĩa từ quay; dung lượng lớn, giá rẻ trên mỗi GB; chậm hơn SSD, sợ va đập", "Vẫn giữ nguyên"],
          ["Ổ thể rắn SSD", "Dùng chip nhớ flash, không có bộ phận chuyển động; nhanh hơn HDD nhiều, chịu va đập tốt hơn, giá cao hơn trên mỗi GB", "Vẫn giữ nguyên"],
        ],
      },
    },
    {
      type: "key",
      title: "Từ nhanh đến chậm",
      text: r`Thanh ghi, rồi bộ nhớ đệm, rồi RAM, rồi SSD, rồi HDD. Càng nhanh thì càng đắt và dung lượng càng nhỏ. Vì vậy máy tính dùng kết hợp: thứ đang dùng để ở chỗ nhanh, thứ cần lưu lâu để ở chỗ lớn và rẻ. RAM mất dữ liệu khi tắt máy, nên nhớ lưu bài trước khi tắt.`,
    },
    { type: "heading", text: "Mạch lôgic: máy tính tính bằng 0 và 1" },
    {
      type: "text",
      text: r`Bên trong CPU, mọi dữ liệu là các bit 0 và 1 (không có điện, có điện). Các phép tính được làm bằng những mạch nhỏ gọi là cổng lôgic. Mỗi cổng nhận một hoặc hai bit vào và cho một bit ra. Bảng liệt kê đầu ra cho mọi tổ hợp đầu vào gọi là bảng chân lí.`,
    },
    {
      type: "list",
      items: [
        r`NOT A: đảo bit. Vào 0 thì ra 1, vào 1 thì ra 0.`,
        r`A AND B: ra 1 chỉ khi cả hai đầu vào đều bằng 1.`,
        r`A OR B: ra 1 khi có ít nhất một đầu vào bằng 1.`,
        r`A XOR B: ra 1 khi hai đầu vào khác nhau.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["A", "B", "A AND B", "A OR B", "A XOR B", "NOT A"],
        rows: [
          ["0", "0", "0", "0", "0", "1"],
          ["0", "1", "0", "1", "1", "1"],
          ["1", "0", "0", "1", "1", "0"],
          ["1", "1", "1", "1", "0", "0"],
        ],
      },
    },
    {
      type: "key",
      title: "Số dòng của bảng chân lí",
      text: r`Mỗi đầu vào có 2 giá trị, nên với $n$ đầu vào bảng chân lí có $2^n$ dòng: 2 đầu vào có 4 dòng, 3 đầu vào có 8 dòng.`,
    },
    {
      type: "example",
      q: r`Cộng hai số nhị phân một bit A và B. Kết quả có hai bit: bit tổng S và bit nhớ C (nhớ sang hàng bên trái). Mạch làm việc này gọi là mạch cộng bán phần (half adder), với S = A XOR B và C = A AND B. Hãy lập bảng và kiểm tra phép cộng 1 + 1.`,
      table: {
        head: ["A", "B", "S = A XOR B", "C = A AND B", "Kết quả CS"],
        rows: [
          ["0", "0", "0", "0", "00 (bằng 0)"],
          ["0", "1", "1", "0", "01 (bằng 1)"],
          ["1", "0", "1", "0", "01 (bằng 1)"],
          ["1", "1", "0", "1", "10 (bằng 2)"],
        ],
      },
      steps: [
        r`Với A = 1, B = 1: hai đầu vào giống nhau nên S = 1 XOR 1 = 0.`,
        r`Cả hai đều bằng 1 nên C = 1 AND 1 = 1.`,
        r`Viết bit nhớ trước, bit tổng sau: CS = 10.`,
        r`Số nhị phân $10_2$ bằng $1 \cdot 2 + 0 = 2$ trong hệ thập phân, đúng với 1 + 1 = 2.`,
        r`Kiểm tra cả bảng: ba dòng còn lại cho 0, 1, 1, đều đúng. Chỉ hai cổng XOR và AND đã làm được phép cộng.`,
      ],
    },
    {
      type: "example",
      q: r`Tính giá trị X = (A AND B) OR (NOT C) khi A = 0, B = 1, C = 0. Sau đó cho biết bảng chân lí đầy đủ của X có bao nhiêu dòng.`,
      steps: [
        r`Tính trong ngoặc trước: A AND B = 0 AND 1 = 0 (không phải cả hai đều bằng 1).`,
        r`NOT C = NOT 0 = 1.`,
        r`X = 0 OR 1 = 1 (có ít nhất một đầu vào bằng 1).`,
        r`X có ba đầu vào A, B, C nên bảng chân lí có $2^3 = 8$ dòng.`,
        r`Kết quả: X = 1; bảng chân lí có 8 dòng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bộ phận nào trong CPU đọc và giải mã từng lệnh, rồi điều khiển các bộ phận khác thực hiện lệnh đó?`,
      options: [r`Bộ số học và lôgic (ALU)`, r`Bộ nhớ đệm (cache)`, r`Bộ điều khiển (CU)`, r`Ổ thể rắn (SSD)`],
      answer: 2,
      explain: r`Bộ điều khiển (Control Unit) điều phối việc thực hiện lệnh. ALU chỉ làm phép tính và phép lôgic. Cache là bộ nhớ nhanh. SSD là bộ nhớ ngoài, không nằm trong CPU.`,
    },
    {
      kind: "tf",
      q: r`Bạn Long đang soạn bài thì mất điện đột ngột, máy tắt. Xét các phát biểu sau.`,
      statements: [
        {
          text: r`Phần bài chưa lưu đang nằm trong RAM nên bị mất.`,
          answer: true,
          explain: r`RAM chỉ giữ dữ liệu khi có điện. Phần chưa lưu xuống ổ đĩa sẽ mất (trừ khi phần mềm có tự động lưu).`,
        },
        {
          text: r`Các tệp đã lưu trên ổ SSD trước đó vẫn còn.`,
          answer: true,
          explain: r`SSD là bộ nhớ ngoài, dùng chip flash, giữ dữ liệu khi mất điện.`,
        },
        {
          text: r`Chương trình khởi động trong ROM bị xoá, lần sau máy không khởi động được.`,
          answer: false,
          explain: r`ROM giữ nội dung khi mất điện. Lần sau bật máy, chương trình trong ROM vẫn chạy để khởi động máy.`,
        },
        {
          text: r`Ổ HDD đọc và ghi dữ liệu nhanh hơn RAM.`,
          answer: false,
          explain: r`Thứ tự từ nhanh đến chậm: thanh ghi, cache, RAM, SSD, HDD. HDD chậm hơn RAM rất nhiều.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Cho A = 1, B = 0, C = 1. Giá trị của X = (A OR B) AND (NOT C) là bao nhiêu?`,
      options: [r`X = 0`, r`X = 1`, r`X = 2`, r`Không xác định được`],
      answer: 0,
      steps: [
        r`A OR B = 1 OR 0 = 1.`,
        r`NOT C = NOT 1 = 0.`,
        r`X = 1 AND 0 = 0, vì AND chỉ ra 1 khi cả hai đầu vào bằng 1.`,
        r`Đáp án: X = 0. (Đầu ra của mạch lôgic chỉ có thể là 0 hoặc 1.)`,
      ],
    },
    {
      kind: "choice",
      q: r`Biểu thức nào cho kết quả giống hệt A XOR B với mọi giá trị của A và B?`,
      options: [
        r`(A AND B) OR (NOT (A OR B))`,
        r`(A OR B) AND (NOT (A AND B))`,
        r`A AND B`,
        r`NOT A`,
      ],
      answer: 1,
      steps: [
        r`A XOR B bằng 1 khi đúng một trong hai bằng 1: tức là "ít nhất một bằng 1" và "không phải cả hai bằng 1".`,
        r`"Ít nhất một bằng 1" là A OR B. "Không phải cả hai bằng 1" là NOT (A AND B). Nối bằng AND.`,
        r`Thử dòng A = 1, B = 1: (1 OR 1) AND NOT(1 AND 1) = 1 AND 0 = 0, khớp với XOR.`,
        r`Phương án (A AND B) OR NOT(A OR B) cho 1 khi A = B = 0, trong khi XOR cho 0: sai. A AND B và NOT A cũng sai ở ít nhất một dòng.`,
        r`Đáp án: (A OR B) AND (NOT (A AND B)).`,
      ],
    },
    {
      kind: "short",
      q: r`Một mạch lôgic có 4 đầu vào. Bảng chân lí đầy đủ của mạch có bao nhiêu dòng (không tính dòng tiêu đề)?`,
      answer: "16",
      steps: [
        r`Mỗi đầu vào nhận 2 giá trị: 0 hoặc 1.`,
        r`Với 4 đầu vào, số tổ hợp là $2 \cdot 2 \cdot 2 \cdot 2 = 2^4$.`,
        r`$2^4 = 16$. Đáp án: 16.`,
      ],
    },
  ],
};
