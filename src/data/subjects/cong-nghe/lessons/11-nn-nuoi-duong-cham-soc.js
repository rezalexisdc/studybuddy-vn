// Công nghệ 11 (Nông nghiệp), chương 5: Nuôi dưỡng và chăm sóc vật nuôi.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Nuôi dưỡng và chăm sóc vật nuôi",
  goals: [
    r`Nêu được đặc điểm và kĩ thuật nuôi dưỡng, chăm sóc vật nuôi non.`,
    r`Nêu được kĩ thuật nuôi dưỡng, chăm sóc vật nuôi đực giống và cái sinh sản.`,
    r`Nêu được kĩ thuật nuôi vật nuôi lấy thịt và tính được lượng thức ăn theo giai đoạn.`,
  ],
  blocks: [
    { type: "heading", text: "1. Vật nuôi non" },
    {
      type: "text",
      text: r`Vật nuôi non (lợn con, bê, nghé, gà con...) có đặc điểm: điều tiết thân nhiệt chưa tốt nên dễ bị lạnh; chức năng tiêu hoá chưa hoàn chỉnh; khả năng miễn dịch còn yếu, nhận kháng thể chủ yếu từ sữa đầu của mẹ.`,
    },
    {
      type: "list",
      items: [
        r`Cho bú sữa đầu càng sớm càng tốt sau khi đẻ. Sữa đầu giàu dinh dưỡng và chứa kháng thể giúp con non chống bệnh.`,
        r`Giữ ấm: lót ổ, dùng đèn sưởi, quây úm gà con; tránh gió lùa.`,
        r`Tập ăn sớm thức ăn dễ tiêu để bộ máy tiêu hoá phát triển và chuẩn bị cai sữa.`,
        r`Bổ sung chất còn thiếu: ví dụ lợn con thường được tiêm bổ sung sắt vì sữa mẹ ít sắt.`,
        r`Cho vận động, tắm nắng; giữ chuồng sạch, khô; tiêm phòng theo lịch.`,
      ],
    },

    { type: "heading", text: "2. Vật nuôi đực giống" },
    {
      type: "list",
      items: [
        r`Mục tiêu: đực khoẻ, không quá béo hay quá gầy, hăng hái, tinh dịch nhiều và chất lượng tốt.`,
        r`Thức ăn đủ năng lượng, giàu protein chất lượng cao, đủ khoáng và vitamin (nhất là vitamin A, E).`,
        r`Cho vận động thường xuyên; chuồng riêng, sạch, thoáng mát.`,
        r`Khai thác tinh hoặc cho phối giống với tần suất hợp lí, không khai thác quá mức.`,
        r`Kiểm tra định kì khối lượng và chất lượng tinh dịch để điều chỉnh khẩu phần.`,
      ],
    },

    { type: "heading", text: "3. Vật nuôi cái sinh sản" },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Yêu cầu nuôi dưỡng, chăm sóc"],
        rows: [
          ["Chuẩn bị phối giống", "Đủ dinh dưỡng để con cái khoẻ, không quá béo; theo dõi động dục để phối đúng lúc"],
          ["Mang thai", "Cung cấp đủ dinh dưỡng cho mẹ và cho thai phát triển, nhất là giai đoạn cuối thai kì; tránh để quá béo vì dễ đẻ khó; tránh va chạm, xô đuổi"],
          ["Đẻ và nuôi con", "Chuẩn bị ổ đẻ sạch, ấm; theo dõi khi đẻ; tăng thức ăn và nước uống để tiết nhiều sữa"],
          ["Sau cai sữa", "Hồi phục thể trạng để nhanh động dục lại, chuẩn bị lứa sau"],
        ],
      },
    },

    { type: "heading", text: "4. Vật nuôi lấy thịt" },
    {
      type: "text",
      text: r`Giai đoạn đầu, vật nuôi phát triển mạnh xương và cơ, nên cần khẩu phần giàu protein. Giai đoạn cuối (vỗ béo), cơ thể tích luỹ thêm mỡ, khẩu phần có thể tăng năng lượng, giảm tỉ lệ protein. Thường chia thức ăn theo giai đoạn (ví dụ lợn tập ăn, lợn con sau cai sữa, lợn choai, lợn vỗ béo) với tỉ lệ protein giảm dần.`,
    },
    {
      type: "key",
      title: "Nguyên tắc chung",
      text: r`Nuôi dưỡng: cho ăn đúng nhu cầu từng loại, từng giai đoạn. Chăm sóc: giữ ấm hoặc chống nóng, vệ sinh, vận động, tiêm phòng, theo dõi sức khoẻ hằng ngày. Con non: sữa đầu, giữ ấm, tập ăn sớm. Đực giống: khoẻ, không béo, giàu protein, vận động. Cái sinh sản: đủ chất theo giai đoạn, không quá béo.`,
    },

    {
      type: "example",
      q: r`Một đàn 40 lợn thịt ở giai đoạn vỗ béo, khối lượng trung bình 80 kg mỗi con. Lượng thức ăn mỗi ngày bằng khoảng 3,5% khối lượng cơ thể. Tính lượng thức ăn cả đàn cần trong 1 ngày và trong 1 tuần.`,
      steps: [
        r`Thức ăn cho 1 con mỗi ngày: $80 \times 3{,}5\% = 2{,}8$ kg.`,
        r`Cả đàn mỗi ngày: $40 \times 2{,}8 = 112$ kg.`,
        r`Một tuần: $112 \times 7 = 784$ kg.`,
        r`Lượng này thay đổi khi lợn lớn lên, nên phải cân lại định kì để điều chỉnh.`,
        r`Kết luận: 112 kg mỗi ngày, 784 kg mỗi tuần.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao phải cho con non bú sữa đầu càng sớm càng tốt?`,
      options: [
        r`Vì sữa đầu chứa kháng thể và giàu dinh dưỡng, giúp con non chống bệnh.`,
        r`Vì sữa đầu ít dinh dưỡng, giúp con non quen dần.`,
        r`Vì sữa đầu chứa nhiều sắt nên không cần bổ sung sắt.`,
        r`Vì sữa đầu giúp con non cai sữa ngay.`,
      ],
      answer: 0,
      explain: r`Con non sinh ra có miễn dịch yếu, nhận kháng thể chủ yếu từ sữa đầu. Sữa đầu không giàu sắt, nên lợn con vẫn thường phải bổ sung sắt.`,
    },
    {
      kind: "choice",
      q: r`Yêu cầu nào đúng khi nuôi đực giống?`,
      options: [
        r`Nuôi càng béo càng tốt.`,
        r`Khai thác tinh càng nhiều lần càng tốt.`,
        r`Nhốt chật, hạn chế vận động để tiết kiệm năng lượng.`,
        r`Khẩu phần giàu protein chất lượng cao, đủ vitamin, cho vận động, không để quá béo.`,
      ],
      answer: 3,
      explain: r`Đực giống quá béo hoặc bị khai thác quá mức thì giảm hăng hái và chất lượng tinh. Cần protein, vitamin, vận động và khai thác hợp lí.`,
    },
    {
      kind: "tf",
      q: r`Về nuôi dưỡng, chăm sóc các loại vật nuôi:`,
      statements: [
        {
          text: r`Lợn con thường được tiêm bổ sung sắt vì sữa mẹ chứa ít sắt.`,
          answer: true,
          explain: r`Thiếu sắt làm lợn con thiếu máu, chậm lớn; bổ sung sắt là việc làm thường quy.`,
        },
        {
          text: r`Cái sinh sản mang thai nên được nuôi thật béo để đẻ dễ.`,
          answer: false,
          explain: r`Con cái quá béo dễ đẻ khó và nuôi con kém. Cần đủ dinh dưỡng nhưng không để quá béo.`,
        },
        {
          text: r`Giai đoạn đầu của vật nuôi lấy thịt cần khẩu phần giàu protein để phát triển cơ, xương.`,
          answer: true,
          explain: r`Con non và con choai phát triển mạnh cơ, xương nên cần nhiều protein; giai đoạn vỗ béo mới tăng năng lượng.`,
        },
        {
          text: r`Vật nuôi non điều tiết thân nhiệt tốt nên không cần giữ ấm.`,
          answer: false,
          explain: r`Con non điều tiết thân nhiệt kém, rất dễ bị lạnh; phải sưởi, lót ổ, tránh gió lùa.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một đàn 25 bê nặng trung bình 120 kg, ăn lượng chất khô bằng khoảng 3% khối lượng cơ thể mỗi ngày. Lượng chất khô cả đàn cần mỗi ngày là`,
      options: [r`3,6 kg.`, r`75 kg.`, r`90 kg.`, r`900 kg.`],
      answer: 2,
      steps: [
        r`Mỗi con: $120 \times 3\% = 3{,}6$ kg chất khô.`,
        r`Cả đàn: $25 \times 3{,}6 = 90$ kg.`,
        r`Đáp án 90 kg. Con số 3,6 kg chỉ là của một con.`,
      ],
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây giúp vật nuôi non làm quen dần với thức ăn để chuẩn bị cai sữa?`,
      options: [
        r`Cho nhịn ăn vài ngày.`,
        r`Tập ăn sớm thức ăn dễ tiêu.`,
        r`Chỉ cho uống nước lã.`,
        r`Cho ăn thức ăn thô cứng như rơm khô ngay từ khi mới đẻ.`,
      ],
      answer: 1,
      explain: r`Tập ăn sớm với thức ăn dễ tiêu kích thích bộ máy tiêu hoá phát triển, giúp con non cai sữa không bị sốc.`,
    },
  ],
};
