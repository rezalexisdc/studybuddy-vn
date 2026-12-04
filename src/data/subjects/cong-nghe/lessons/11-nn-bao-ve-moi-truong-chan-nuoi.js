// Công nghệ 11 (Nông nghiệp), chương 6: Sự cần thiết phải bảo vệ môi trường trong chăn nuôi.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Sự cần thiết phải bảo vệ môi trường trong chăn nuôi",
  goals: [
    r`Kể được các loại chất thải chăn nuôi: rắn, lỏng, khí.`,
    r`Phân tích được tác hại của chất thải chăn nuôi không được xử lí đối với môi trường, sức khoẻ con người và vật nuôi.`,
    r`Nêu được trách nhiệm của người chăn nuôi trong bảo vệ môi trường.`,
  ],
  blocks: [
    { type: "heading", text: "1. Chất thải chăn nuôi gồm những gì?" },
    {
      type: "table",
      table: {
        head: ["Loại", "Gồm", "Đặc điểm"],
        rows: [
          ["Chất thải rắn", "Phân, thức ăn thừa, chất độn chuồng, xác vật nuôi chết, bao bì, kim tiêm", "Nhiều chất hữu cơ, nitrogen, phosphorus; có thể chứa mầm bệnh, trứng giun sán"],
          ["Chất thải lỏng", "Nước tiểu, nước rửa chuồng, nước tắm cho vật nuôi", "Khối lượng lớn, chứa chất hữu cơ, mầm bệnh; dễ chảy vào nguồn nước"],
          ["Chất thải khí", r`Ammonia ($\mathrm{NH_3}$), hydrogen sulfide ($\mathrm{H_2S}$), methane ($\mathrm{CH_4}$), carbon dioxide ($\mathrm{CO_2}$), bụi`, "Sinh ra từ hô hấp của vật nuôi và sự phân huỷ phân, nước tiểu; gây mùi hôi; methane và carbon dioxide là khí nhà kính"],
        ],
      },
    },

    { type: "heading", text: "2. Tác hại khi không xử lí" },
    {
      type: "list",
      items: [
        r`Ô nhiễm nước: chất hữu cơ phân huỷ làm nước thiếu oxygen, có mùi; dư nitrogen, phosphorus làm tảo phát triển quá mức (phú dưỡng); mầm bệnh theo nước lan rộng, ảnh hưởng nguồn nước sinh hoạt và nuôi thuỷ sản.`,
        r`Ô nhiễm đất: tích tụ chất hữu cơ, kim loại nặng (từ khoáng bổ sung vào thức ăn), mầm bệnh, kí sinh trùng.`,
        r`Ô nhiễm không khí: mùi hôi của ammonia, hydrogen sulfide ảnh hưởng tới người dân xung quanh; khí nhà kính góp phần làm Trái Đất nóng lên.`,
        r`Ảnh hưởng sức khoẻ: người lao động và dân quanh trại dễ mắc bệnh hô hấp, bệnh lây từ động vật; vật nuôi trong chuồng nhiều khí độc thì chậm lớn, dễ bệnh.`,
        r`Gây mâu thuẫn trong cộng đồng và có thể bị xử phạt theo pháp luật về bảo vệ môi trường và chăn nuôi.`,
      ],
    },
    {
      type: "key",
      title: "Vì sao phải bảo vệ môi trường trong chăn nuôi?",
      text: r`Chăn nuôi càng tập trung, quy mô càng lớn thì chất thải dồn về một chỗ càng nhiều. Không xử lí thì ô nhiễm nước, đất, không khí, lan truyền dịch bệnh, hại sức khoẻ người và vật nuôi. Bảo vệ môi trường vừa là yêu cầu của pháp luật vừa là điều kiện để chăn nuôi phát triển bền vững.`,
    },

    { type: "heading", text: "3. Người chăn nuôi cần làm gì?" },
    {
      type: "list",
      items: [
        r`Xây chuồng đúng vị trí, xa khu dân cư và nguồn nước; có hệ thống thu gom chất thải riêng.`,
        r`Xử lí chất thải trước khi thải ra môi trường (biogas, ủ phân, đệm lót sinh học, chế phẩm vi sinh) và tận dụng làm phân bón, năng lượng.`,
        r`Dùng thức ăn cân đối dinh dưỡng, có thể bổ sung enzyme, probiotic để vật nuôi tiêu hoá tốt hơn, giảm lượng nitrogen thải ra.`,
        r`Không vứt xác vật nuôi chết ra sông, suối, đồng ruộng; xử lí theo hướng dẫn thú y.`,
        r`Tuân thủ quy định về khoảng cách, quy mô và xử lí chất thải trong chăn nuôi.`,
      ],
    },

    {
      type: "example",
      q: r`Một trại nuôi 1 000 con lợn thịt. Giả sử mỗi con thải trung bình 2,5 kg phân và 10 lít nước thải (nước tiểu, nước rửa chuồng) mỗi ngày. Tính lượng phân và nước thải của trại trong một ngày và trong 30 ngày. Nếu xả thẳng ra mương thì có tác hại gì?`,
      steps: [
        r`Phân mỗi ngày: $1\,000 \times 2{,}5 = 2\,500$ kg, tức 2,5 tấn.`,
        r`Nước thải mỗi ngày: $1\,000 \times 10 = 10\,000$ lít, tức 10 m³.`,
        r`Trong 30 ngày: phân $2{,}5 \times 30 = 75$ tấn; nước thải $10 \times 30 = 300$ m³.`,
        r`Xả thẳng ra mương: nước thiếu oxygen, bốc mùi, tảo phát triển quá mức, cá chết; mầm bệnh lan theo dòng nước; ảnh hưởng sức khoẻ người dân.`,
        r`Kết luận: mỗi tháng khoảng 75 tấn phân và 300 m³ nước thải, bắt buộc phải thu gom và xử lí.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khí nào sau đây sinh ra từ chất thải chăn nuôi và là khí nhà kính?`,
      options: [r`Oxygen.`, r`Nitrogen.`, r`Methane.`, r`Argon.`],
      answer: 2,
      explain: r`Methane sinh ra khi chất thải phân huỷ trong điều kiện thiếu oxygen và là khí nhà kính mạnh.`,
    },
    {
      kind: "choice",
      q: r`Chất thải nào sau đây thuộc nhóm chất thải lỏng trong chăn nuôi?`,
      options: [
        r`Nước tiểu và nước rửa chuồng.`,
        r`Phân khô và chất độn chuồng.`,
        r`Khí ammonia.`,
        r`Xác vật nuôi chết.`,
      ],
      answer: 0,
      explain: r`Nước tiểu, nước rửa chuồng là chất thải lỏng. Phân, chất độn, xác là chất thải rắn; ammonia là chất thải khí.`,
    },
    {
      kind: "tf",
      q: r`Về tác hại của chất thải chăn nuôi:`,
      statements: [
        {
          text: r`Chất thải chăn nuôi xả thẳng ra ao hồ có thể làm nước thiếu oxygen và gây phú dưỡng.`,
          answer: true,
          explain: r`Chất hữu cơ phân huỷ tiêu thụ oxygen; nitrogen, phosphorus dư thừa làm tảo phát triển quá mức.`,
        },
        {
          text: r`Mùi hôi quanh trại chăn nuôi chủ yếu do khí ammonia và hydrogen sulfide.`,
          answer: true,
          explain: r`Đây là hai khí có mùi đặc trưng sinh ra khi phân, nước tiểu phân huỷ.`,
        },
        {
          text: r`Khí độc trong chuồng không ảnh hưởng đến vật nuôi, chỉ ảnh hưởng đến người.`,
          answer: false,
          explain: r`Khí độc như ammonia kích ứng đường hô hấp của vật nuôi, làm chúng chậm lớn và dễ mắc bệnh hô hấp.`,
        },
        {
          text: r`Trại có 500 con lợn, mỗi con thải 2 kg phân mỗi ngày, thì mỗi tuần thải ra 7 tấn phân.`,
          answer: true,
          steps: [
            r`Mỗi ngày: $500 \times 2 = 1\,000$ kg $= 1$ tấn.`,
            r`Mỗi tuần: $1 \times 7 = 7$ tấn. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào góp phần giảm ô nhiễm môi trường trong chăn nuôi?`,
      options: [
        r`Vứt xác vật nuôi chết xuống suối.`,
        r`Xây chuồng sát nhà dân và giếng nước.`,
        r`Xả nước rửa chuồng ra đồng ruộng chưa qua xử lí.`,
        r`Thu gom chất thải đưa vào hầm biogas.`,
      ],
      answer: 3,
      explain: r`Biogas xử lí chất thải, giảm mùi, giảm mầm bệnh và tạo khí đốt. Các việc còn lại đều gây ô nhiễm và lây lan bệnh.`,
    },
    {
      kind: "choice",
      q: r`Vì sao chăn nuôi tập trung quy mô lớn càng cần chú trọng bảo vệ môi trường?`,
      options: [
        r`Vì vật nuôi ở trang trại lớn thải ít chất thải hơn.`,
        r`Vì lượng chất thải dồn về một chỗ rất lớn, không xử lí sẽ gây ô nhiễm nặng.`,
        r`Vì trang trại lớn không cần tuân thủ pháp luật.`,
        r`Vì trang trại lớn không có vật nuôi bị bệnh.`,
      ],
      answer: 1,
      explain: r`Mỗi con thải lượng tương tự nhau, nhưng nhiều con ở một chỗ thì tổng lượng chất thải rất lớn, vượt khả năng tự làm sạch của môi trường xung quanh.`,
    },
  ],
};
