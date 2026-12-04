// Địa lí 10, chương 5: Thuỷ quyển và nước trên lục địa. Số liệu sông S là số liệu giả định.
const Q = [410, 320, 300, 380, 820, 1650, 2600, 3100, 2400, 1300, 800, 520];

export default {
  title: "Thuỷ quyển và nước trên lục địa",
  goals: [
    "Nêu được khái niệm thuỷ quyển và vòng tuần hoàn của nước.",
    "Trình bày được các nhân tố ảnh hưởng đến chế độ nước sông; nêu được đặc điểm của hồ, nước băng tuyết và nước ngầm.",
    "Tính được lưu lượng trung bình năm, xác định mùa lũ và tính tổng lượng nước của sông.",
  ],
  blocks: [
    { type: "heading", text: "Thuỷ quyển" },
    {
      type: "text",
      text: "Thuỷ quyển là lớp nước trên Trái Đất: nước trong biển và đại dương, nước trên lục địa (sông, hồ, băng tuyết, nước ngầm) và hơi nước trong khí quyển. Khoảng 97% lượng nước là nước mặn ở biển và đại dương. Nước ngọt chỉ chiếm phần nhỏ, và phần lớn số đó lại nằm trong băng ở hai cực và trên núi cao.",
    },
    {
      type: "list",
      items: [
        "Vòng tuần hoàn nhỏ: nước biển bốc hơi, ngưng tụ thành mây rồi mưa ngay xuống biển.",
        "Vòng tuần hoàn lớn: hơi nước từ biển được gió đưa vào đất liền, gây mưa (hoặc tuyết). Nước theo sông và dòng ngầm chảy trở lại biển.",
      ],
    },
    { type: "heading", text: "Sông và chế độ nước sông" },
    {
      type: "text",
      text: "Chế độ nước sông là sự thay đổi lượng nước của sông trong năm, gồm mùa lũ (nước lớn) và mùa cạn (nước nhỏ). Nó chịu ảnh hưởng của nhiều nhân tố:",
    },
    {
      type: "list",
      items: [
        "Nguồn cung cấp nước: ở vùng nóng, mưa là nguồn chính nên mùa lũ trùng mùa mưa. Ở vùng ôn đới lạnh và núi cao, băng tuyết tan vào mùa xuân - hạ làm nước sông lên. Ở vùng đá dễ thấm, nước ngầm góp phần điều hoà dòng chảy.",
        "Địa thế: sông chảy qua miền núi dốc thì nước chảy nhanh, lũ lên nhanh; qua đồng bằng thì nước chảy chậm.",
        "Thực vật: rừng giữ nước, làm nước mưa thấm từ từ, nên giảm lũ và giữ nước cho mùa cạn.",
        "Hồ, đầm: chứa nước khi lũ và trả nước khi cạn, điều hoà chế độ nước sông.",
      ],
    },
    {
      type: "key",
      title: "Lưu lượng và tổng lượng nước",
      text: "Lưu lượng là lượng nước chảy qua mặt cắt ngang của sông trong 1 giây (m³/s). Lưu lượng trung bình năm = tổng lưu lượng 12 tháng : 12. Tháng lũ là tháng có lưu lượng từ mức trung bình năm trở lên. Tổng lượng nước năm = lưu lượng trung bình năm × số giây trong năm (365 × 24 × 3 600 = 31 536 000 giây).",
    },
    {
      type: "example",
      q: "Dựa vào bảng lưu lượng nước của sông S, tính lưu lượng trung bình năm (làm tròn đến một chữ số thập phân), xác định mùa lũ và tính tổng lượng nước trong năm (tỉ m³, làm tròn đến một chữ số thập phân).",
      table: {
        head: ["Tháng", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
        rows: [["Lưu lượng (m³/s)", ...Q.map(String)]],
      },
      steps: [
        "Tổng 12 tháng: 410 + 320 + 300 + 380 + 820 + 1 650 + 2 600 + 3 100 + 2 400 + 1 300 + 800 + 520 = 14 600 m³/s.",
        "Lưu lượng trung bình năm: 14 600 : 12 ≈ 1 216,7 m³/s.",
        "Các tháng có lưu lượng từ 1 216,7 m³/s trở lên: tháng 6 đến tháng 10. Mùa lũ kéo dài 5 tháng, đỉnh lũ vào tháng 8.",
        "Tổng lượng nước (dùng giá trị chưa làm tròn 14 600 : 12): 14 600 : 12 × 31 536 000 = 38 368 800 000 m³.",
        "Đổi ra tỉ m³ và làm tròn: khoảng 38,4 tỉ m³.",
      ],
    },
    { type: "heading", text: "Hồ, băng tuyết và nước ngầm" },
    {
      type: "list",
      items: [
        "Hồ: chỗ trũng chứa nước trên lục địa. Theo nguồn gốc có hồ kiến tạo (do đứt gãy, sụt lún), hồ băng hà, hồ miệng núi lửa, hồ móng ngựa (khúc uốn của sông bị bỏ lại) và hồ nhân tạo (hồ thuỷ điện, hồ thuỷ lợi).",
        "Băng tuyết: tập trung ở hai cực và trên núi cao, là kho nước ngọt lớn nhất của Trái Đất.",
        "Nước ngầm: nước nằm trong các lớp đất đá dưới mặt đất, chủ yếu do nước mưa và nước mặt thấm xuống. Là nguồn nước sinh hoạt quan trọng, nhưng dễ bị cạn kiệt và ô nhiễm nếu khai thác quá mức.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Một con sông có lưu lượng trung bình năm 1 200 m³/s. Tổng lượng nước của sông trong một năm (365 ngày) là bao nhiêu tỉ m³? (Làm tròn đến một chữ số thập phân.)",
      answer: "37,8",
      steps: [
        "Số giây trong năm: 365 × 24 × 3 600 = 31 536 000 giây.",
        "Tổng lượng nước: 1 200 × 31 536 000 = 37 843 200 000 m³.",
        "Đổi ra tỉ m³: khoảng 37,84.",
        "Làm tròn đến một chữ số thập phân: 37,8 tỉ m³.",
      ],
    },
    {
      kind: "short",
      q: "Một con sông có tổng lưu lượng 12 tháng là 8 520 m³/s. Lưu lượng trung bình năm là bao nhiêu m³/s?",
      answer: "710",
      steps: ["Lưu lượng trung bình năm = tổng 12 tháng : 12.", "8 520 : 12 = 710 m³/s."],
    },
    {
      kind: "choice",
      q: "Ở vùng nhiệt đới, nhân tố nào ảnh hưởng nhiều nhất đến chế độ nước của sông?",
      options: ["Băng tuyết tan.", "Hồ và đầm.", "Chế độ mưa.", "Nước ngầm."],
      answer: 2,
      explain: "Vùng nhiệt đới hầu như không có băng tuyết, nước sông chủ yếu do mưa cung cấp, nên mùa lũ trùng với mùa mưa.",
    },
    {
      kind: "choice",
      q: "Vì sao trồng rừng ở thượng nguồn giúp giảm lũ cho vùng hạ lưu?",
      options: [
        "Rừng giữ nước, làm nước mưa thấm từ từ xuống đất và chảy chậm ra sông.",
        "Rừng làm cho lượng mưa ở thượng nguồn giảm hẳn.",
        "Rừng làm nước sông bốc hơi hết.",
        "Rừng làm lòng sông sâu hơn.",
      ],
      answer: 0,
      explain: "Tán lá, thảm mục và rễ cây giữ nước mưa, cho nước thấm xuống đất rồi chảy ra sông chậm hơn, nên lũ không lên quá nhanh và mùa cạn vẫn còn nước.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về nước trên lục địa.",
      statements: [
        {
          text: "Phần lớn nước ngọt trên Trái Đất nằm ở dạng băng.",
          answer: true,
          explain: "Băng ở hai cực và trên núi cao chứa phần lớn nước ngọt; nước sông, hồ chỉ là phần rất nhỏ.",
        },
        {
          text: "Hồ móng ngựa được hình thành do miệng núi lửa đã tắt.",
          answer: false,
          explain: "Hồ móng ngựa là khúc uốn cũ của sông bị bỏ lại khi sông đổi dòng. Hồ hình thành trong miệng núi lửa gọi là hồ miệng núi lửa.",
        },
        {
          text: "Trong vòng tuần hoàn lớn, nước bốc hơi từ biển có thể rơi xuống đất liền rồi theo sông chảy về biển.",
          answer: true,
          explain: "Đó chính là vòng tuần hoàn lớn: biển, khí quyển, lục địa rồi trở về biển.",
        },
        {
          text: "Nước ngầm là nguồn nước vô tận, khai thác bao nhiêu cũng không cạn.",
          answer: false,
          explain: "Nước ngầm được bổ sung rất chậm. Khai thác quá mức làm mực nước hạ thấp, đất sụt lún, ven biển còn bị nhiễm mặn.",
        },
      ],
    },
  ],
};
