// Công nghệ 11 (Nông nghiệp), chương 6: Xử lí chất thải chăn nuôi.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Xử lí chất thải chăn nuôi",
  goals: [
    r`Mô tả được nguyên lí và cách làm của công nghệ biogas, ủ phân compost, đệm lót sinh học.`,
    r`Nêu được ứng dụng của công nghệ vi sinh trong xử lí chất thải chăn nuôi.`,
    r`Chọn được biện pháp xử lí chất thải phù hợp với quy mô chăn nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "1. Công nghệ biogas (khí sinh học)" },
    {
      type: "text",
      text: r`Phân và nước thải được đưa vào hầm kín. Trong điều kiện không có oxygen (yếm khí), vi sinh vật phân huỷ chất hữu cơ, tạo ra khí sinh học. Thành phần chính của khí sinh học là methane (chiếm khoảng 50 đến 70%), còn lại chủ yếu là carbon dioxide và một ít khí khác như hydrogen sulfide.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg"><defs><marker id="bg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 60h320"/><path d="M110 60v80a60 40 0 0 0 120 0v-80"/><path d="M110 105h120" stroke-dasharray="4 3"/><path d="M40 60l70 60"/><path d="M300 60l-70 60"/><path d="M170 60v-35h70" marker-end="url(#bg-arrow)"/><path d="M20 35l25 22" marker-end="url(#bg-arrow)"/><path d="M290 70l30 -12" marker-end="url(#bg-arrow)"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="64" y="25">Phân, nước thải vào</text><text x="290" y="28">Khí: bếp, đèn,</text><text x="290" y="43">máy phát điện</text><text x="170" y="90">Khí sinh học</text><text x="170" y="140">Chất thải phân huỷ</text><text x="170" y="155">yếm khí</text><text x="288" y="92" font-size="11">Bã, nước sau</text><text x="288" y="106" font-size="11">xử lí: phân bón</text></g></svg>`,
      caption: "Sơ đồ hầm biogas: chất thải vào một đầu, khí thu ở trên, bã thải ra ở đầu kia",
    },
    {
      type: "list",
      items: [
        r`Lợi ích: tạo khí đốt để đun nấu, thắp sáng, chạy máy phát điện; giảm mùi hôi và mầm bệnh; giảm phát thải methane ra không khí; bã và nước thải sau hầm dùng làm phân bón.`,
        r`Lưu ý: hầm phải kín; nạp chất thải đều đặn; không đưa vào hầm thuốc sát trùng, hoá chất (diệt vi sinh vật trong hầm); khí sinh học dễ cháy, phải đề phòng rò rỉ, cháy nổ; nước sau hầm vẫn cần xử lí thêm trước khi thải ra môi trường.`,
      ],
    },

    { type: "heading", text: "2. Ủ phân compost" },
    {
      type: "text",
      text: r`Ủ compost là ủ phân chuồng trộn với phụ phẩm (rơm, lá, trấu) và chế phẩm vi sinh trong điều kiện có không khí (hiếu khí). Vi sinh vật phân huỷ chất hữu cơ, sinh nhiệt làm nhiệt độ đống ủ tăng cao (có thể trên 50 °C). Nhiệt độ cao diệt phần lớn mầm bệnh, trứng giun sán và hạt cỏ dại. Sản phẩm là phân hữu cơ hoai mục, tơi xốp, ít mùi, bón tốt cho cây trồng.`,
    },
    {
      type: "list",
      items: [
        r`Trộn phân với chất độn để đống ủ tơi, đủ ẩm (nắm thấy ẩm tay nhưng không chảy nước).`,
        r`Rắc chế phẩm vi sinh theo lớp, đánh đống, che phủ để giữ ẩm, giữ nhiệt và tránh mưa.`,
        r`Định kì đảo trộn để cấp không khí cho vi sinh vật hiếu khí.`,
      ],
    },

    { type: "heading", text: "3. Đệm lót sinh học" },
    {
      type: "text",
      text: r`Nền chuồng được rải một lớp dày vật liệu như trấu, mùn cưa, phôi bào trộn với chế phẩm vi sinh có lợi. Vật nuôi sống trên lớp đệm. Phân, nước tiểu rơi xuống được vi sinh vật phân huỷ ngay tại chỗ.`,
    },
    {
      type: "list",
      items: [
        r`Ưu điểm: giảm mùi hôi, giảm ruồi; không phải rửa chuồng nên tiết kiệm nước và công; không có nước thải; vật nuôi ít stress. Đệm sau khi dùng là phân bón hữu cơ.`,
        r`Hạn chế: phù hợp với quy mô vừa và nhỏ, mật độ nuôi thấp hơn; phải đảo đệm, bổ sung chế phẩm định kì; mùa nóng đệm lên men sinh nhiệt, cần chuồng thoáng.`,
      ],
    },

    { type: "heading", text: "4. Công nghệ vi sinh và các biện pháp khác" },
    {
      type: "list",
      items: [
        r`Chế phẩm vi sinh: phun vào chuồng, trộn vào thức ăn hoặc cho vào hầm, hố chứa để tăng tốc phân huỷ, khử mùi.`,
        r`Máy ép tách phân: tách nước thải thành phần rắn (làm phân bón, nuôi giun) và phần lỏng (đưa vào biogas, hồ sinh học).`,
        r`Nuôi giun quế bằng phân: giun ăn phân, tạo phân giun tốt cho cây; giun làm thức ăn giàu protein cho gà, cá.`,
        r`Hồ sinh học: nước thải sau biogas được lắng, xử lí bằng vi sinh vật và thực vật thuỷ sinh trước khi thải ra môi trường.`,
      ],
    },
    {
      type: "key",
      title: "So sánh nhanh",
      text: r`Biogas: yếm khí, ra khí đốt, hợp với chất thải lỏng và quy mô vừa, lớn. Compost: hiếu khí, nhiệt cao diệt mầm bệnh, ra phân bón, hợp với chất thải rắn. Đệm lót sinh học: xử lí ngay trong chuồng, không có nước thải, hợp với quy mô nhỏ và vừa.`,
    },

    {
      type: "example",
      q: r`Một hộ nuôi 20 con lợn. Mỗi con thải khoảng 2 kg phân mỗi ngày. Giả sử 1 kg phân lợn trong hầm biogas sinh ra khoảng 0,05 m³ khí. Một bếp gas sinh học dùng khoảng 0,4 m³ khí mỗi giờ. Tính lượng khí mỗi ngày và số giờ đun bếp được.`,
      steps: [
        r`Phân mỗi ngày: $20 \times 2 = 40$ kg.`,
        r`Khí sinh học mỗi ngày: $40 \times 0{,}05 = 2$ m³.`,
        r`Số giờ đun bếp: $2 : 0{,}4 = 5$ giờ.`,
        r`Như vậy khí từ chuồng lợn đủ đun nấu cho một gia đình mỗi ngày, đồng thời chuồng bớt mùi hôi.`,
        r`Kết luận: khoảng 2 m³ khí mỗi ngày, đun được khoảng 5 giờ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thành phần chính của khí sinh học tạo ra từ hầm biogas là`,
      options: [r`oxygen.`, r`methane.`, r`hydrogen.`, r`nitrogen.`],
      answer: 1,
      explain: r`Khí sinh học chủ yếu là methane (khoảng 50 đến 70%), còn lại chủ yếu là carbon dioxide. Methane là khí cháy được nên dùng làm khí đốt.`,
    },
    {
      kind: "choice",
      q: r`Trong ủ phân compost, mầm bệnh và hạt cỏ dại bị tiêu diệt chủ yếu nhờ`,
      options: [
        r`nhiệt độ cao sinh ra khi vi sinh vật hiếu khí phân huỷ chất hữu cơ.`,
        r`ánh sáng mặt trời chiếu vào đống ủ.`,
        r`đống ủ được ngâm hoàn toàn trong nước.`,
        r`khí methane sinh ra trong đống ủ.`,
      ],
      answer: 0,
      explain: r`Ủ compost là hiếu khí; vi sinh vật hoạt động mạnh làm đống ủ nóng lên, nhiệt độ cao diệt mầm bệnh, trứng giun sán và hạt cỏ.`,
    },
    {
      kind: "tf",
      q: r`Về các biện pháp xử lí chất thải chăn nuôi:`,
      statements: [
        {
          text: r`Hầm biogas phân huỷ chất thải trong điều kiện yếm khí.`,
          answer: true,
          explain: r`Hầm kín, không có oxygen; vi sinh vật yếm khí phân huỷ chất hữu cơ tạo khí sinh học.`,
        },
        {
          text: r`Có thể đổ thuốc sát trùng chuồng vào hầm biogas để hầm sinh khí tốt hơn.`,
          answer: false,
          explain: r`Thuốc sát trùng diệt cả vi sinh vật trong hầm, làm hầm giảm hoặc ngừng sinh khí.`,
        },
        {
          text: r`Chuồng dùng đệm lót sinh học hầu như không có nước thải rửa chuồng.`,
          answer: true,
          explain: r`Phân, nước tiểu được phân huỷ ngay trong đệm nên không cần rửa chuồng hằng ngày.`,
        },
        {
          text: r`Một hộ có 30 con lợn, mỗi con thải 2 kg phân mỗi ngày, 1 kg phân sinh 0,05 m³ khí; vậy hầm sinh 6 m³ khí mỗi ngày.`,
          answer: false,
          steps: [
            r`Phân mỗi ngày: $30 \times 2 = 60$ kg.`,
            r`Khí: $60 \times 0{,}05 = 3$ m³ mỗi ngày, không phải 6 m³. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Biện pháp nào xử lí chất thải ngay trong chuồng nuôi, không cần rửa chuồng?`,
      options: [r`Hầm biogas.`, r`Hồ sinh học.`, r`Đệm lót sinh học.`, r`Máy ép tách phân.`],
      answer: 2,
      explain: r`Đệm lót sinh học được rải ngay trên nền chuồng; vi sinh vật trong đệm phân huỷ chất thải tại chỗ.`,
    },
    {
      kind: "choice",
      q: r`Vì sao khí sinh học dùng được để đun nấu, thắp sáng?`,
      options: [
        r`Vì có nhiều oxygen.`,
        r`Vì có nhiều carbon dioxide.`,
        r`Vì có nhiều hơi nước.`,
        r`Vì chứa nhiều methane, là khí cháy được.`,
      ],
      answer: 3,
      explain: r`Methane cháy toả nhiều nhiệt nên dùng làm nhiên liệu. Carbon dioxide và hơi nước không cháy.`,
    },
  ],
};
