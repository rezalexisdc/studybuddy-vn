// Công nghệ 12 (Nông nghiệp), chương 2: Quy luật sinh trưởng, phát triển của cây rừng.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Quy luật sinh trưởng, phát triển của cây rừng",
  goals: [
    r`Phân biệt được sinh trưởng và phát triển của cây rừng.`,
    r`Mô tả được bốn giai đoạn của cây rừng: non, gần thành thục, thành thục, già cỗi, và việc nên làm ở mỗi giai đoạn.`,
    r`Tính được tăng trưởng bình quân năm về chiều cao, đường kính của cây rừng.`,
  ],
  blocks: [
    { type: "heading", text: "Sinh trưởng và phát triển" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Sinh trưởng", "Phát triển"],
        rows: [
          ["Là gì", "Sự tăng lên về kích thước và khối lượng của cây", "Sự thay đổi về chất bên trong cây, đưa cây qua các giai đoạn sống"],
          ["Biểu hiện", "Cây cao thêm, thân to ra, tán rộng ra, rễ dài ra", "Cây ra hoa, kết quả, tạo hạt; rồi già đi"],
        ],
      },
    },
    {
      type: "text",
      text: r`Hai quá trình xảy ra cùng lúc và liên quan với nhau: cây phải sinh trưởng đến một mức nhất định mới ra hoa kết quả được.`,
    },

    { type: "heading", text: "Quy luật 1: sinh trưởng không đều theo thời gian" },
    {
      type: "text",
      text: r`Trong năm, cây rừng lớn nhanh vào mùa ấm, đủ mưa và lớn chậm vào mùa khô hoặc mùa lạnh. Ở nhiều loài cây, nhịp nhanh chậm này để lại trong gỗ những vòng đồng tâm gọi là vòng năm. Trong cả đời cây, tốc độ sinh trưởng cũng thay đổi: lúc đầu chậm, sau đó nhanh dần, rồi chậm lại khi cây già.`,
    },

    { type: "heading", text: "Quy luật 2: cây rừng sống qua bốn giai đoạn" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M40 195 L330 195"/><path d="M40 195 L40 15"/><path d="M40 190 C70 186 85 170 100 140 S140 60 175 48 S255 36 320 38" stroke-width="2.5"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"><path d="M100 195 L100 20"/><path d="M175 195 L175 20"/><path d="M260 195 L260 20"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="70" y="212">Non</text><text x="137" y="212">Gần thành thục</text><text x="217" y="212">Thành thục</text><text x="295" y="212">Già cỗi</text><text x="300" y="226" font-size="11">Tuổi cây</text><text x="20" y="25" font-size="11" text-anchor="start">Chiều cao</text></g></svg>`,
      caption: "Đường sinh trưởng chiều cao của cây rừng theo tuổi: lúc đầu chậm, tăng nhanh nhất ở giai đoạn gần thành thục, chậm lại rồi gần như dừng khi cây thành thục và già cỗi",
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Đặc điểm", "Việc nên làm"],
        rows: [
          ["Non", "Từ khi hạt nảy mầm đến khi cây ra hoa lần đầu. Lúc đầu cây lớn chậm, sau nhanh dần; chưa ra hoa; cây còn yếu, dễ bị cỏ dại lấn át", "Làm cỏ, xới đất, bón phân, chống trâu bò phá; tạo điều kiện cho cây lớn nhanh"],
          ["Gần thành thục", "Cây sinh trưởng mạnh nhất về chiều cao và đường kính, tán khép lại; bắt đầu ra hoa kết quả nhưng hạt còn ít", "Tỉa cành, tỉa thưa để cây còn lại có đủ ánh sáng và chỗ lớn"],
          ["Thành thục", "Sinh trưởng chậm dần, chiều cao gần như ổn định; ra hoa kết quả nhiều và đều, hạt tốt", "Thu hái hạt giống; khai thác gỗ ở rừng sản xuất"],
          ["Già cỗi", "Sinh trưởng rất yếu, ngọn và cành khô dần, dễ bị sâu bệnh, ra hoa kết quả giảm", "Khai thác, trồng lại hoặc tạo điều kiện cho rừng mới tái sinh"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Non: lớn chậm rồi nhanh dần, chưa ra hoa. Gần thành thục: lớn mạnh nhất, bắt đầu ra hoa. Thành thục: lớn chậm, hạt nhiều và tốt. Già cỗi: lớn rất yếu, khô ngọn, dễ sâu bệnh.`,
    },

    { type: "heading", text: "Các yếu tố ảnh hưởng" },
    {
      type: "list",
      items: [
        r`Khí hậu: nhiệt độ, lượng mưa, ánh sáng, gió.`,
        r`Đất: độ dày tầng đất, độ phì, độ ẩm của đất.`,
        r`Sinh vật: cỏ dại cạnh tranh, sâu bệnh, động vật phá hại; các cây khác trong rừng.`,
        r`Con người: chọn giống, chọn đất, mật độ trồng, chăm sóc, bảo vệ.`,
      ],
    },

    { type: "heading", text: "Đo và tính tăng trưởng" },
    {
      type: "text",
      text: r`Để biết cây lớn nhanh hay chậm, người ta đo chiều cao và đường kính thân. Đường kính thân luôn đo ở độ cao 1,3 m tính từ mặt đất (ngang ngực người đo), viết tắt là $D_{1,3}$. Đo ở cùng một độ cao thì mới so sánh được các cây với nhau. Nếu đo chu vi bằng thước dây thì đổi ra đường kính: $D = C : \pi$, lấy $\pi \approx 3{,}14$.`,
    },
    {
      type: "key",
      title: "Tăng trưởng bình quân năm",
      text: r`Tăng trưởng bình quân năm = giá trị của đại lượng ở tuổi $a$ : $a$ (năm). Ví dụ chiều cao: $\Delta H = H_a : a$. Tăng trưởng bình quân trong một khoảng thời gian (định kì) = (giá trị cuối − giá trị đầu) : số năm của khoảng đó.`,
    },
    {
      type: "example",
      q: r`Một cây keo 6 tuổi cao 15 m. Chu vi thân đo ở độ cao 1,3 m là 56,52 cm. Tính đường kính $D_{1,3}$, tăng trưởng bình quân năm về chiều cao và về đường kính (lấy $\pi \approx 3{,}14$).`,
      steps: [
        r`Đường kính: $D_{1,3} = 56{,}52 : 3{,}14 = 18$ cm.`,
        r`Tăng trưởng bình quân năm về chiều cao: $15 : 6 = 2{,}5$ m/năm.`,
        r`Tăng trưởng bình quân năm về đường kính: $18 : 6 = 3$ cm/năm.`,
        r`Kết luận: $D_{1,3} = 18$ cm; mỗi năm trung bình cây cao thêm 2,5 m và to thêm 3 cm đường kính.`,
      ],
    },
    {
      type: "example",
      q: r`Đo một cây lim trồng trong vườn thực vật: lúc 10 tuổi $D_{1,3} = 8$ cm, lúc 20 tuổi $D_{1,3} = 22$ cm. So sánh tăng trưởng bình quân năm về đường kính trong 10 năm đầu và trong khoảng từ 10 đến 20 tuổi.`,
      steps: [
        r`10 năm đầu: $8 : 10 = 0{,}8$ cm/năm.`,
        r`Đường kính tăng trong khoảng 10 đến 20 tuổi: $22 - 8 = 14$ cm.`,
        r`Tăng trưởng bình quân trong khoảng đó: $14 : 10 = 1{,}4$ cm/năm.`,
        r`Kết luận: từ 10 đến 20 tuổi cây lớn nhanh hơn 10 năm đầu (1,4 so với 0,8 cm/năm), đúng quy luật lúc đầu chậm, sau nhanh dần.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đường kính thân cây rừng được đo ở độ cao nào so với mặt đất?`,
      options: [r`0,5 m.`, r`1,0 m.`, r`1,3 m.`, r`2,0 m.`],
      answer: 2,
      explain: r`Quy ước chung là đo ở 1,3 m (ngang ngực người đo), viết $D_{1,3}$. Đo cùng một độ cao thì số liệu các cây mới so sánh được với nhau.`,
    },
    {
      kind: "choice",
      q: r`Giai đoạn nào cây rừng ra hoa kết quả nhiều, ổn định và thích hợp nhất để thu hái hạt giống?`,
      options: [r`Thành thục.`, r`Non.`, r`Gần thành thục.`, r`Già cỗi.`],
      answer: 0,
      explain: r`Giai đoạn thành thục cây ra hoa kết quả nhiều, đều, hạt tốt. Giai đoạn non chưa ra hoa, gần thành thục hạt còn ít, già cỗi ra hoa kết quả giảm.`,
    },
    {
      kind: "choice",
      q: r`Một cây bạch đàn 5 tuổi cao 14 m. Tăng trưởng bình quân năm về chiều cao của cây là`,
      options: [r`70 m/năm.`, r`9 m/năm.`, r`0,36 m/năm.`, r`2,8 m/năm.`],
      answer: 3,
      steps: [
        r`Tăng trưởng bình quân năm: $\Delta H = H_a : a$.`,
        r`$14 : 5 = 2{,}8$ m/năm.`,
        r`Vậy đáp án là 2,8 m/năm. Con số 0,36 là do chia ngược ($5 : 14$).`,
      ],
    },
    {
      kind: "short",
      q: r`Chu vi thân một cây thông đo ở độ cao 1,3 m là 78,5 cm. Cây 10 tuổi. Lấy $\pi \approx 3{,}14$, tính tăng trưởng bình quân năm về đường kính (cm/năm).`,
      answer: "2,5",
      steps: [
        r`Đường kính: $D_{1,3} = 78{,}5 : 3{,}14 = 25$ cm.`,
        r`Tăng trưởng bình quân năm: $25 : 10 = 2{,}5$ cm/năm.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh theo dõi một rừng keo trồng: lúc 3 tuổi cây cao trung bình 7,5 m, $D_{1,3}$ trung bình 6 cm; lúc 7 tuổi cao trung bình 17,5 m, $D_{1,3}$ trung bình 16 cm. Rừng đã khép tán, cây bắt đầu ra hoa.`,
      statements: [
        {
          text: r`Tăng trưởng bình quân năm về chiều cao lúc 7 tuổi là 2,5 m/năm.`,
          answer: true,
          steps: [r`$\Delta H = 17{,}5 : 7 = 2{,}5$ m/năm.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Trong khoảng từ 3 đến 7 tuổi, đường kính tăng trung bình 2 cm mỗi năm.`,
          answer: false,
          steps: [
            r`Đường kính tăng: $16 - 6 = 10$ cm trong $7 - 3 = 4$ năm.`,
            r`Tăng trưởng bình quân: $10 : 4 = 2{,}5$ cm/năm, không phải 2 cm/năm. Phát biểu sai.`,
          ],
        },
        {
          text: r`Rừng đã khép tán và cây bắt đầu ra hoa cho thấy rừng đang ở giai đoạn gần thành thục.`,
          answer: true,
          explain: r`Tán khép, cây sinh trưởng mạnh và bắt đầu ra hoa kết quả là đặc điểm của giai đoạn gần thành thục.`,
        },
        {
          text: r`Ở giai đoạn này không cần tỉa thưa vì cây còn non.`,
          answer: false,
          explain: r`Giai đoạn gần thành thục tán đã khép, cây chen nhau. Tỉa thưa, tỉa cành giúp cây còn lại đủ ánh sáng, lớn nhanh và cho gỗ tốt.`,
        },
      ],
    },
  ],
};
