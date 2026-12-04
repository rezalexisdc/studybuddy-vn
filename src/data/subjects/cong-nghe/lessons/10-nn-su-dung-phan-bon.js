// Công nghệ 10 (Nông nghiệp), chương 3: Sử dụng và bảo quản phân bón.
const r = String.raw;

export default {
  title: "Sử dụng và bảo quản phân bón",
  goals: [
    r`Phân biệt được bón lót, bón thúc, bón qua lá và chọn được loại phân phù hợp cho từng cách bón.`,
    r`Tính được lượng phân đơn (urea, supe lân, kali) cần bón để cung cấp một lượng N, $\mathrm{P_2O_5}$, $\mathrm{K_2O}$ cho trước.`,
    r`Nêu được cách bảo quản phân hoá học, phân hữu cơ và phân vi sinh.`,
  ],
  blocks: [
    { type: "heading", text: "Các cách bón phân" },
    {
      type: "table",
      table: {
        head: ["Cách bón", "Thời điểm", "Phân thường dùng"],
        rows: [
          ["Bón lót", "Trước khi gieo trồng, lúc làm đất", "Phân hữu cơ hoai mục, phân lân; có thể thêm một phần phân đạm, kali"],
          ["Bón thúc", "Trong lúc cây sinh trưởng, vào các giai đoạn cây cần nhiều chất (đẻ nhánh, ra hoa, nuôi quả...)", "Phân dễ tan, tác dụng nhanh: đạm, kali, NPK"],
          ["Bón qua lá", "Khi cây cần bổ sung nhanh, nhất là vi lượng", "Phân pha loãng thành dung dịch rồi phun lên lá"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Bón lót giúp cây có sẵn chất dinh dưỡng ngay khi bén rễ. Phân lân và phân hữu cơ phân giải chậm nên phải bón sớm.`,
        r`Bón thúc chia làm nhiều lần để cây dùng kịp, giảm mất phân do rửa trôi, bay hơi.`,
        r`Bón qua lá: pha đúng nồng độ ghi trên nhãn, phun vào lúc trời mát, không phun khi trời sắp mưa. Pha quá đặc làm cháy lá.`,
        r`Phân vi sinh có thể tẩm vào hạt giống trước khi gieo hoặc bón trực tiếp vào đất.`,
      ],
    },
    {
      type: "key",
      title: "Nguyên tắc bón phân: bốn đúng",
      text: r`Đúng loại phân (hợp với cây, với đất), đúng lúc (theo giai đoạn cây cần, theo thời tiết), đúng liều lượng (không thừa, không thiếu) và đúng cách (bón lót, bón thúc, bón qua lá, vùi phân vào đất). Ngoài ra cần bón cân đối giữa các chất và kết hợp phân hữu cơ với phân hoá học.`,
    },

    { type: "heading", text: "Tính lượng phân cần bón" },
    {
      type: "key",
      title: "Công thức",
      text: r`Lượng phân cần bón = lượng chất dinh dưỡng cần cung cấp : hàm lượng chất đó trong phân. Ví dụ urea có 46% N, muốn có $x$ kg N thì cần $x : 0{,}46$ kg urea. Nhớ đổi diện tích trước: 1 ha = 10 000 m²; một sào Bắc Bộ = 360 m².`,
    },
    {
      type: "example",
      q: r`Một thửa ruộng lúa rộng 5 000 m². Theo khuyến cáo, cả vụ cần bón 92 kg N/ha. Người trồng dùng phân urea (46% N), chia đều làm hai lần bón thúc. Tính lượng urea mỗi lần bón.`,
      steps: [
        r`Đổi diện tích: $5\,000$ m² $= 0{,}5$ ha.`,
        r`Lượng N cần cho thửa ruộng: $92 \times 0{,}5 = 46$ kg N.`,
        r`Lượng urea cần cả vụ: $46 : 0{,}46 = 100$ kg.`,
        r`Chia đều hai lần: $100 : 2 = 50$ kg.`,
        r`Kết luận: cả vụ cần 100 kg urea, mỗi lần bón thúc 50 kg.`,
      ],
    },
    {
      type: "example",
      q: r`Một vườn rau rộng 1 000 m² cần 9,2 kg N, 8 kg $\mathrm{P_2O_5}$ và 6 kg $\mathrm{K_2O}$. Có ba loại phân đơn: urea (46% N), supe lân (16% $\mathrm{P_2O_5}$), kali chloride (60% $\mathrm{K_2O}$). Tính lượng mỗi loại phân.`,
      steps: [
        r`Urea: $9{,}2 : 0{,}46 = 20$ kg.`,
        r`Supe lân: $8 : 0{,}16 = 50$ kg.`,
        r`Kali chloride: $6 : 0{,}6 = 10$ kg.`,
        r`Gợi ý cách bón: toàn bộ supe lân bón lót; urea và kali chia ra bón lót một phần, phần còn lại bón thúc.`,
        r`Kết luận: cần 20 kg urea, 50 kg supe lân và 10 kg kali chloride.`,
      ],
    },

    { type: "heading", text: "Bảo quản phân bón" },
    {
      type: "list",
      items: [
        r`Phân hoá học: để trong bao kín, nơi khô ráo, thoáng mát; không để lẫn các loại phân với nhau; xếp trên kệ, không đặt sát nền ẩm. Urea rất dễ hút ẩm, chảy nước nên phải buộc kín miệng bao.`,
        r`Phân hữu cơ: ủ thành đống, trát kín bên ngoài (bằng bùn hoặc phủ bạt) để giữ nhiệt, hạn chế mất đạm và không gây mùi, ruồi nhặng.`,
        r`Phân vi sinh: để nơi râm mát, tránh nắng chiếu trực tiếp và nhiệt độ cao; dùng hết trước hạn ghi trên bao.`,
        r`Mọi loại phân: để xa lương thực, thực phẩm, nguồn nước và xa tầm tay trẻ em.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Muốn cung cấp 23 kg N cho cây bằng phân urea (46% N) thì cần bao nhiêu kg urea?`,
      options: [r`10,6 kg.`, r`23 kg.`, r`50 kg.`, r`46 kg.`],
      answer: 2,
      steps: [r`Lượng urea = lượng N : hàm lượng N.`, r`$23 : 0{,}46 = 50$ kg.`, r`Vậy cần 50 kg urea. Đáp án 10,6 kg là do nhân nhầm $23 \times 0{,}46$.`],
    },
    {
      kind: "choice",
      q: r`Loại phân nào thích hợp nhất để bón lót?`,
      options: [
        r`Phân hữu cơ hoai mục và phân lân.`,
        r`Dung dịch phân vi lượng pha loãng.`,
        r`Phân đạm urea chia nhiều lần.`,
        r`Phân bón lá.`,
      ],
      answer: 0,
      explain: r`Phân hữu cơ và phân lân phân giải chậm, cần bón sớm để kịp chuyển thành dạng cây dùng được. Phân bón lá và phân vi lượng pha loãng dùng để phun; đạm urea dễ tan, dễ mất nên chủ yếu bón thúc chia nhiều lần.`,
    },
    {
      kind: "choice",
      q: r`Cần bón 36 kg $\mathrm{K_2O}$ bằng kali chloride (60% $\mathrm{K_2O}$). Lượng kali chloride cần dùng là`,
      options: [r`21,6 kg.`, r`36 kg.`, r`72 kg.`, r`60 kg.`],
      answer: 3,
      steps: [r`Lượng phân = lượng $\mathrm{K_2O}$ : hàm lượng $\mathrm{K_2O}$.`, r`$36 : 0{,}6 = 60$ kg.`, r`Vậy cần 60 kg kali chloride.`],
    },
    {
      kind: "tf",
      q: r`Nhà bạn Hà có một ruộng ngô rộng 2 sào Bắc Bộ (mỗi sào 360 m²). Khuyến cáo bón 150 kg N/ha. Gia đình dùng urea (46% N).`,
      statements: [
        {
          text: r`Diện tích ruộng là 0,072 ha.`,
          answer: true,
          steps: [r`$2 \times 360 = 720$ m².`, r`$720 : 10\,000 = 0{,}072$ ha. Phát biểu đúng.`],
        },
        {
          text: r`Ruộng ngô cần khoảng 10,8 kg N.`,
          answer: true,
          steps: [r`$150 \times 0{,}072 = 10{,}8$ kg N. Phát biểu đúng.`],
        },
        {
          text: r`Lượng urea cần bón là khoảng 5 kg.`,
          answer: false,
          steps: [
            r`Urea $= 10{,}8 : 0{,}46 \approx 23{,}5$ kg.`,
            r`Con số 5 kg là do nhân nhầm $10{,}8 \times 0{,}46 \approx 5$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nên bón toàn bộ urea một lần lúc gieo hạt để đỡ công.`,
          answer: false,
          explain: r`Urea dễ tan, dễ mất do rửa trôi và bay hơi. Nên chia làm nhiều lần, bón thúc theo các giai đoạn cây cần.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Cách bảo quản phân urea nào sau đây là đúng?`,
      options: [
        r`Đổ ra nền nhà cho thoáng.`,
        r`Buộc kín miệng bao, để nơi khô ráo, thoáng mát, kê cao khỏi nền.`,
        r`Trộn sẵn với vôi để dùng dần.`,
        r`Để ngoài sân cho nắng hong khô.`,
      ],
      answer: 1,
      explain: r`Urea hút ẩm mạnh, gặp ẩm sẽ chảy nước; để ngoài nắng mưa thì mất đạm. Không trộn urea với vôi vì sẽ làm mất đạm dưới dạng khí amoniac.`,
    },
  ],
};
