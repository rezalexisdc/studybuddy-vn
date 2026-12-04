// Công nghệ 10 (Nông nghiệp), chương 6: Thu hoạch, bảo quản và chế biến sản phẩm trồng trọt.
const r = String.raw;

export default {
  title: "Thu hoạch, bảo quản và chế biến sản phẩm trồng trọt",
  goals: [
    r`Nêu được yêu cầu khi thu hoạch sản phẩm trồng trọt.`,
    r`Giải thích được cơ sở khoa học của các phương pháp bảo quản: làm khô, bảo quản lạnh, bảo quản trong khí quyển điều chỉnh.`,
    r`Kể được một số cách chế biến và tính được khối lượng nông sản sau khi sấy.`,
  ],
  blocks: [
    { type: "heading", text: "Thu hoạch" },
    {
      type: "list",
      items: [
        r`Đúng độ chín: mỗi sản phẩm có độ chín thu hoạch riêng. Lúa thu khi khoảng 85 đến 90% số hạt trên bông đã chín vàng; quả để vận chuyển xa thường hái khi vừa chín tới hoặc gần chín.`,
        r`Đúng lúc: chọn ngày khô ráo, thu vào lúc trời mát; tránh thu khi mưa hoặc nắng gắt.`,
        r`Đúng cách: thao tác nhẹ nhàng, dụng cụ sạch, tránh dập nát, xây xát; không để sản phẩm phơi nắng sau khi hái. Rau quả xây xát dễ bị vi sinh vật xâm nhập và thối hỏng nhanh.`,
        r`Đảm bảo thời gian cách li nếu trước đó có phun thuốc bảo vệ thực vật.`,
      ],
    },

    { type: "heading", text: "Vì sao nông sản bị hỏng?" },
    {
      type: "text",
      text: r`Sau khi thu hoạch, nông sản vẫn là cơ thể sống: chúng tiếp tục hô hấp, tiêu hao chất dinh dưỡng, toả nhiệt và mất nước. Đồng thời vi sinh vật (nấm mốc, vi khuẩn), côn trùng, chuột tấn công. Nhiệt độ cao, độ ẩm cao và nhiều oxygen làm các quá trình này diễn ra nhanh hơn. Mọi phương pháp bảo quản đều nhằm làm chậm hô hấp và hạn chế vi sinh vật, sâu mọt.`,
    },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cơ sở khoa học", "Thường dùng cho"],
        rows: [
          ["Làm khô (phơi, sấy)", "Giảm độ ẩm của sản phẩm xuống thấp, vi sinh vật và sâu mọt khó phát triển, hô hấp chậm lại", "Hạt (thóc, ngô, đậu), cà phê nhân, hồ tiêu, dược liệu, nông sản sấy"],
          ["Bảo quản lạnh", "Nhiệt độ thấp làm chậm hô hấp và kìm hãm vi sinh vật", "Rau, quả tươi, hoa cắt cành"],
          ["Bảo quản trong khí quyển điều chỉnh", "Giảm oxygen, tăng carbon dioxide trong kho kín (thường kết hợp lạnh) làm hô hấp của nông sản chậm lại", "Quả (táo, xoài, thanh long...) cần giữ tươi lâu"],
          ["Bảo quản kín, có chất hút ẩm hoặc khí trơ", "Ngăn ẩm, ngăn côn trùng, hạn chế oxygen", "Hạt giống, ngũ cốc trong silo, bao kín"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Ba kẻ thù của nông sản sau thu hoạch là nóng, ẩm và oxygen (cộng thêm vi sinh vật, sâu mọt). Làm khô bớt ẩm, làm lạnh bớt nóng, khí quyển điều chỉnh bớt oxygen. Thóc đưa vào kho bảo quản thường được làm khô đến độ ẩm khoảng 13 đến 14% trở xuống.`,
    },

    { type: "heading", text: "Chế biến" },
    {
      type: "list",
      items: [
        r`Chế biến làm tăng giá trị sản phẩm, kéo dài thời gian sử dụng, tạo ra nhiều món mới và giảm cảnh "được mùa mất giá".`,
        r`Một số cách: sấy khô (chuối sấy, vải sấy, mít sấy); sấy lạnh, sấy thăng hoa giữ màu và chất dinh dưỡng tốt hơn sấy nóng; muối chua (dưa cải, cà); làm bột (bột sắn, bột gạo); làm nước ép, mứt, đồ hộp; chế biến cà phê, chè.`,
        r`Chế biến phải bảo đảm vệ sinh an toàn thực phẩm và dùng phụ gia trong danh mục cho phép.`,
      ],
    },

    { type: "heading", text: "Tính khối lượng sau khi sấy" },
    {
      type: "key",
      title: "Chất khô không đổi",
      text: r`Khi sấy, chỉ có nước bay đi, khối lượng chất khô giữ nguyên. Khối lượng chất khô = khối lượng ban đầu × (100% − độ ẩm ban đầu). Khối lượng sau sấy = khối lượng chất khô : (100% − độ ẩm sau sấy).`,
    },
    {
      type: "example",
      q: r`Một hộ thu được 870 kg thóc có độ ẩm 20%. Thóc được sấy đến độ ẩm 13% để cất kho. Tính khối lượng thóc sau sấy và lượng nước đã bay hơi.`,
      steps: [
        r`Khối lượng chất khô: $870 \times (100\% - 20\%) = 870 \times 0{,}8 = 696$ kg.`,
        r`Sau sấy, chất khô chiếm $100\% - 13\% = 87\%$ khối lượng thóc.`,
        r`Khối lượng thóc sau sấy: $696 : 0{,}87 = 800$ kg.`,
        r`Nước bay hơi: $870 - 800 = 70$ kg.`,
        r`Kết luận: còn 800 kg thóc khô, đã mất 70 kg nước. Lưu ý: không lấy $20\% - 13\% = 7\%$ của 870 kg, vì cách đó cho kết quả sai.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cơ sở khoa học của bảo quản lạnh rau quả là`,
      options: [
        r`nhiệt độ thấp làm rau quả tăng hô hấp, chín nhanh hơn.`,
        r`nhiệt độ thấp làm rau quả mất hết nước.`,
        r`nhiệt độ thấp làm chậm hô hấp của rau quả và kìm hãm vi sinh vật.`,
        r`nhiệt độ thấp tạo thêm vitamin cho rau quả.`,
      ],
      answer: 2,
      explain: r`Lạnh làm mọi phản ứng sống chậm lại, kể cả hô hấp của nông sản và sự phát triển của vi sinh vật, nên rau quả tươi lâu hơn.`,
    },
    {
      kind: "choice",
      q: r`Trong bảo quản bằng khí quyển điều chỉnh, thành phần khí trong kho được thay đổi theo hướng`,
      options: [
        r`giảm oxygen, tăng carbon dioxide.`,
        r`tăng oxygen, giảm carbon dioxide.`,
        r`tăng oxygen và tăng hơi nước.`,
        r`giữ nguyên như không khí ngoài trời.`,
      ],
      answer: 0,
      explain: r`Ít oxygen và nhiều carbon dioxide làm hô hấp của nông sản chậm lại, nên giữ tươi lâu hơn.`,
    },
    {
      kind: "choice",
      q: r`Có 440 kg ngô hạt độ ẩm 20%, sấy đến độ ẩm 12%. Khối lượng ngô sau sấy là`,
      options: [r`404,8 kg.`, r`387,2 kg.`, r`352 kg.`, r`400 kg.`],
      answer: 3,
      steps: [
        r`Chất khô: $440 \times 0{,}8 = 352$ kg.`,
        r`Sau sấy chất khô chiếm 88%: $352 : 0{,}88 = 400$ kg.`,
        r`Vậy còn 400 kg ngô. Con số 404,8 kg là do lấy sai 8% của 440 kg; 352 kg mới chỉ là chất khô.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một hợp tác xã trồng xoài chuẩn bị thu hoạch để bán đi xa.`,
      statements: [
        {
          text: r`Nên hái xoài vào lúc trời mát, nhẹ tay để quả không dập, xây xát.`,
          answer: true,
          explain: r`Quả bị dập, xây xát tạo đường cho vi sinh vật xâm nhập, thối nhanh.`,
        },
        {
          text: r`Xoài để vận chuyển xa nên hái khi đã chín nẫu trên cây.`,
          answer: false,
          explain: r`Quả chín nẫu mềm, dễ dập và hỏng trên đường. Thường hái khi vừa chín tới hoặc gần chín.`,
        },
        {
          text: r`Có thể bảo quản xoài lạnh kết hợp khí quyển điều chỉnh để giữ tươi lâu hơn.`,
          answer: true,
          explain: r`Lạnh và ít oxygen cùng làm chậm hô hấp, kéo dài thời gian bảo quản.`,
        },
        {
          text: r`Sấy xoài thành xoài sấy là một cách bảo quản lạnh.`,
          answer: false,
          explain: r`Sấy là làm khô, một cách chế biến và bảo quản bằng giảm độ ẩm, không phải bảo quản lạnh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao phải làm khô thóc trước khi cất vào kho?`,
      options: [
        r`Để thóc nặng hơn, bán được giá cao.`,
        r`Để giảm độ ẩm, hạn chế nấm mốc, sâu mọt và làm chậm hô hấp của hạt.`,
        r`Để thóc nảy mầm nhanh trong kho.`,
        r`Để tăng lượng protein trong hạt.`,
      ],
      answer: 1,
      explain: r`Thóc ẩm hô hấp mạnh, nóng lên, dễ mốc và mọt. Làm khô giúp bảo quản được lâu; thóc khô nhẹ hơn chứ không nặng hơn.`,
    },
  ],
};
