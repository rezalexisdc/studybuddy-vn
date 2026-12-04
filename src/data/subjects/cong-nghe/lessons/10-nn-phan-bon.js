// Công nghệ 10 (Nông nghiệp), chương 3: Các loại phân bón và đặc điểm.
const r = String.raw;

export default {
  title: "Các loại phân bón và đặc điểm",
  goals: [
    r`Phân biệt được ba nhóm phân bón: phân hoá học, phân hữu cơ, phân vi sinh và nêu được đặc điểm của từng nhóm.`,
    r`Đọc được nhãn phân NPK và tính được lượng N, $\mathrm{P_2O_5}$, $\mathrm{K_2O}$ có trong một bao phân.`,
  ],
  blocks: [
    { type: "heading", text: "Phân bón là gì?" },
    {
      type: "text",
      text: r`Phân bón là sản phẩm cung cấp chất dinh dưỡng cho cây hoặc giúp cải tạo đất để tăng năng suất, chất lượng cây trồng. Cây cần nhiều nhất ba nguyên tố đa lượng là đạm (N), lân (P) và kali (K); ngoài ra cần các nguyên tố trung lượng (canxi, magie, lưu huỳnh) và vi lượng (sắt, kẽm, đồng, bo...) với lượng nhỏ.`,
    },

    { type: "heading", text: "Phân hoá học (phân vô cơ)" },
    {
      type: "text",
      text: r`Phân hoá học được sản xuất trong nhà máy từ nguyên liệu khoáng hoặc khí. Có phân đơn (chứa một nguyên tố đa lượng) và phân hỗn hợp, phân phức hợp (chứa từ hai nguyên tố đa lượng trở lên).`,
    },
    {
      type: "table",
      table: {
        head: ["Loại phân", "Ví dụ và hàm lượng gần đúng", "Ghi chú"],
        rows: [
          ["Phân đạm", "Urea khoảng 46% N; amoni sulfate (phân SA) khoảng 21% N", "Rất dễ tan, cây hấp thu nhanh; dễ mất do bay hơi, rửa trôi"],
          ["Phân lân", r`Supe lân khoảng 16 đến 20% $\mathrm{P_2O_5}$; phân lân nung chảy khoảng 15 đến 17% $\mathrm{P_2O_5}$`, "Phần lớn khó tan, cây hấp thu chậm nên thường dùng bón lót"],
          ["Phân kali", r`Kali chloride (kali đỏ) khoảng 60% $\mathrm{K_2O}$; kali sulfate khoảng 50% $\mathrm{K_2O}$`, "Dễ tan, cây dùng nhanh"],
          ["Phân hỗn hợp, phức hợp", "NPK 16-16-8, NPK 20-20-15; DAP 18-46-0", "Một lần bón có nhiều chất, tiện cho người dùng"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Ưu điểm: tỉ lệ chất dinh dưỡng cao, thành phần rõ ràng; phần lớn dễ tan nên cây dùng được ngay, hiệu quả nhanh; gọn, dễ vận chuyển.`,
        r`Hạn chế: có ít nguyên tố dinh dưỡng trong một loại phân; không cải tạo được đất; bón nhiều, bón lâu năm không kèm phân hữu cơ làm đất chua, chai cứng, gây ô nhiễm nguồn nước.`,
      ],
    },
    {
      type: "key",
      title: "Đọc nhãn phân NPK",
      text: r`Ba số trên bao phân NPK lần lượt là phần trăm khối lượng của N, $\mathrm{P_2O_5}$ và $\mathrm{K_2O}$. Ví dụ NPK 16-16-8 nghĩa là 100 kg phân có 16 kg N, 16 kg $\mathrm{P_2O_5}$ và 8 kg $\mathrm{K_2O}$. Lân và kali được tính quy đổi ra $\mathrm{P_2O_5}$ và $\mathrm{K_2O}$, không phải tính theo P và K nguyên chất.`,
    },

    { type: "heading", text: "Phân hữu cơ" },
    {
      type: "list",
      items: [
        r`Gồm phân chuồng (phân gia súc, gia cầm trộn chất độn), phân xanh (cây, lá vùi vào đất), phân rác, phụ phẩm trồng trọt ủ hoai, phân hữu cơ chế biến công nghiệp.`,
        r`Đặc điểm: chứa nhiều nguyên tố dinh dưỡng (đa lượng, trung lượng, vi lượng) nhưng tỉ lệ thấp và không cố định; phải được vi sinh vật phân giải thì cây mới dùng được nên hiệu quả chậm, kéo dài.`,
        r`Ưu điểm lớn nhất: bổ sung mùn, làm đất tơi xốp, tăng khả năng giữ nước, giữ phân, nuôi vi sinh vật có ích, tức là cải tạo đất.`,
        r`Lưu ý: phải ủ hoai trước khi bón để diệt mầm bệnh, trứng giun sán, hạt cỏ dại.`,
      ],
    },

    { type: "heading", text: "Phân vi sinh" },
    {
      type: "list",
      items: [
        r`Là phân chứa các vi sinh vật sống có ích (cố định đạm, phân giải lân, phân giải chất hữu cơ...) trộn với chất mang như than bùn.`,
        r`Đặc điểm: không trực tiếp chứa nhiều chất dinh dưỡng mà nhờ vi sinh vật làm tăng chất dinh dưỡng cho cây; mỗi loại chỉ hợp với một hoặc một nhóm cây; hiệu quả chậm.`,
        r`Ưu điểm: an toàn với người, cây, đất và môi trường. Hạn chế: thời hạn sử dụng ngắn, dễ mất tác dụng nếu bảo quản sai (nắng, nóng).`,
      ],
    },

    {
      type: "example",
      q: r`Một bao phân NPK 20-20-15 nặng 50 kg. Tính khối lượng N, $\mathrm{P_2O_5}$ và $\mathrm{K_2O}$ có trong bao phân.`,
      steps: [
        r`Đọc nhãn: phân có 20% N, 20% $\mathrm{P_2O_5}$ và 15% $\mathrm{K_2O}$ theo khối lượng.`,
        r`Khối lượng N: $50 \times 20\% = 10$ kg.`,
        r`Khối lượng $\mathrm{P_2O_5}$: $50 \times 20\% = 10$ kg.`,
        r`Khối lượng $\mathrm{K_2O}$: $50 \times 15\% = 7{,}5$ kg.`,
        r`Kết luận: bao phân có 10 kg N, 10 kg $\mathrm{P_2O_5}$ và 7,5 kg $\mathrm{K_2O}$; phần còn lại là các chất khác và chất độn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đặc điểm nào là của phân hữu cơ?`,
      options: [
        r`Tỉ lệ chất dinh dưỡng cao, dễ tan, cây dùng được ngay.`,
        r`Chỉ chứa một nguyên tố dinh dưỡng.`,
        r`Chứa nhiều nguyên tố dinh dưỡng nhưng tỉ lệ thấp, hiệu quả chậm và cải tạo được đất.`,
        r`Chứa vi sinh vật sống trộn với chất mang.`,
      ],
      answer: 2,
      explain: r`Phân hữu cơ có đủ loại nguyên tố nhưng hàm lượng thấp, phải phân giải mới dùng được, đồng thời bổ sung mùn cho đất. Phương án đầu là đặc điểm phân hoá học, phương án cuối là phân vi sinh.`,
    },
    {
      kind: "choice",
      q: r`Trên bao phân ghi "NPK 16-16-8". Con số 8 cho biết`,
      options: [
        r`phân có 8% $\mathrm{K_2O}$ theo khối lượng.`,
        r`phân có 8% kali nguyên chất (K).`,
        r`phân có 8% N.`,
        r`bao phân nặng 8 kg.`,
      ],
      answer: 0,
      explain: r`Ba số lần lượt là % N, % $\mathrm{P_2O_5}$ và % $\mathrm{K_2O}$. Số thứ ba là kali, tính quy đổi ra $\mathrm{K_2O}$ chứ không phải K nguyên chất.`,
    },
    {
      kind: "choice",
      q: r`Một bao phân NPK 16-16-8 nặng 25 kg chứa bao nhiêu kg N?`,
      options: [r`1,6 kg.`, r`2 kg.`, r`16 kg.`, r`4 kg.`],
      answer: 3,
      steps: [r`Phân có 16% N.`, r`Khối lượng N: $25 \times 16\% = 4$ kg.`, r`Vậy bao phân chứa 4 kg N.`],
    },
    {
      kind: "tf",
      q: r`Đọc các phát biểu về phân hoá học và phân vi sinh.`,
      statements: [
        {
          text: r`Bón nhiều phân hoá học trong thời gian dài mà không bón phân hữu cơ có thể làm đất chua và chai cứng.`,
          answer: true,
          explain: r`Nhiều phân hoá học có tính chua và không bổ sung mùn, nên đất dần chua, mất kết cấu tơi xốp.`,
        },
        {
          text: r`Phần lớn phân lân khó tan nên thường được dùng để bón lót.`,
          answer: true,
          explain: r`Lân cần thời gian để hoà tan và chuyển thành dạng cây hút được, nên bón sớm từ lúc làm đất.`,
        },
        {
          text: r`Mỗi loại phân vi sinh dùng được cho mọi loại cây trồng.`,
          answer: false,
          explain: r`Ví dụ phân vi sinh chứa vi khuẩn nốt sần chỉ hợp với cây họ đậu. Mỗi loại phân vi sinh hợp với một hoặc một nhóm cây.`,
        },
        {
          text: r`Phân vi sinh có thể để ngoài nắng nóng lâu ngày mà không mất tác dụng.`,
          answer: false,
          explain: r`Phân vi sinh chứa vi sinh vật sống, gặp nắng, nóng thì vi sinh vật chết, phân mất tác dụng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao phân chuồng cần được ủ hoai trước khi bón?`,
      options: [
        r`Để phân chuồng có thêm nhiều đạm hoá học.`,
        r`Để diệt mầm bệnh, trứng giun sán, hạt cỏ dại và giúp chất dinh dưỡng chuyển sang dạng cây dễ dùng.`,
        r`Để phân chuồng trở thành phân vi sinh.`,
        r`Để phân chuồng không còn chất hữu cơ.`,
      ],
      answer: 1,
      explain: r`Trong lúc ủ, nhiệt độ đống phân tăng cao diệt mầm bệnh và hạt cỏ; vi sinh vật phân giải chất hữu cơ thành dạng cây dễ hấp thu. Phân ủ vẫn là phân hữu cơ, vẫn giàu chất hữu cơ.`,
    },
  ],
};
