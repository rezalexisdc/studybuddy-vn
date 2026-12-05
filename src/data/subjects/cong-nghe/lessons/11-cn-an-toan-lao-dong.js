// Công nghệ 11 (Công nghiệp), chương 4: An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí.
const r = String.raw;

export default {
  title: "An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí",
  goals: [
    r`Nhận biết được các nguy cơ gây tai nạn và bệnh nghề nghiệp trong xưởng cơ khí.`,
    r`Nêu được các biện pháp an toàn khi làm việc với máy cắt gọt, khi hàn và khi làm việc trong xưởng.`,
    r`Nêu được các nguồn gây ô nhiễm trong sản xuất cơ khí và cách hạn chế.`,
  ],
  blocks: [
    { type: "heading", text: "Xưởng cơ khí có những nguy cơ nào?" },
    {
      type: "table",
      table: {
        head: ["Nguy cơ", "Ví dụ"],
        rows: [
          ["Bộ phận máy chuyển động", "Mâm cặp, trục chính, mũi khoan, dây curoa cuốn tóc, tay áo, găng tay"],
          ["Phoi, mảnh vỡ văng bắn", "Phoi nóng, sắc khi tiện, phay; mảnh đá mài vỡ"],
          ["Điện giật", "Máy hở điện, dây điện hở, máy hàn hồ quang"],
          ["Nhiệt, cháy nổ", "Kim loại lỏng khi đúc, phôi nóng khi rèn, bình khí khi hàn khí"],
          ["Tia hồ quang, khói, bụi, tiếng ồn", "Hồ quang làm hại mắt, da; khói hàn, bụi mài gây bệnh phổi; tiếng ồn gây điếc nghề nghiệp"],
          ["Vật nặng", "Phôi, chi tiết rơi đè; nâng hạ sai tư thế gây đau lưng"],
        ],
      },
    },

    { type: "heading", text: "Biện pháp an toàn" },
    {
      type: "list",
      items: [
        r`Mặc quần áo bảo hộ gọn gàng, cài kín tay áo, buộc tóc dài, đi giày bảo hộ. Đeo kính bảo hộ khi cắt gọt, mài.`,
        r`Không đeo găng tay vải khi làm việc gần mâm cặp, mũi khoan đang quay, vì găng có thể bị cuốn vào máy kéo theo cả bàn tay.`,
        r`Kẹp chặt phôi và dao trước khi chạy máy. Rút chìa khoá mâm cặp ra ngay sau khi kẹp.`,
        r`Không dùng tay gạt phoi hoặc đo, sờ chi tiết khi máy đang chạy. Dùng móc hoặc chổi để dọn phoi, dừng máy rồi mới đo.`,
        r`Máy phải có che chắn ở các bộ phận chuyển động và được nối đất. Thấy máy hỏng, hở điện thì báo ngay, không tự sửa.`,
        r`Khi hàn: dùng mặt nạ hàn có kính lọc, găng tay da, đứng nơi khô ráo, thông gió tốt, xa chất dễ cháy; bình khí phải đặt đứng, xa nguồn nhiệt.`,
        r`Giữ xưởng gọn gàng, lối đi thông thoáng, có bình chữa cháy và tủ thuốc sơ cứu.`,
      ],
    },
    {
      type: "key",
      title: "Ba điều không bao giờ được làm",
      text: r`Không chạm tay vào phôi, dao, phoi khi máy đang quay. Không bỏ qua thiết bị che chắn và đồ bảo hộ. Không nhìn trực tiếp vào hồ quang hàn bằng mắt thường.`,
    },

    { type: "heading", text: "Bảo vệ môi trường" },
    {
      type: "table",
      table: {
        head: ["Nguồn ô nhiễm", "Cách hạn chế"],
        rows: [
          ["Dầu bôi trơn, dầu cắt gọt thải", "Thu gom vào thùng riêng, chuyển cho đơn vị có chức năng xử lí; không đổ xuống cống, xuống đất"],
          ["Phoi, phế liệu kim loại", "Phân loại theo kim loại, bán cho cơ sở tái chế"],
          ["Khói, bụi từ đúc, hàn, mài", "Lắp hệ thống hút và lọc bụi, khói"],
          ["Tiếng ồn", "Bảo dưỡng máy, đặt đệm chống rung, cách âm, người làm đeo nút tai"],
          ["Nước thải mạ, sơn", "Xử lí đạt chuẩn trước khi thải ra môi trường"],
        ],
      },
    },
    {
      type: "example",
      q: r`Ở một xưởng, An mặc áo dài tay không cài khuy, đeo găng tay vải, đứng máy khoan bàn. Khoan xong một lỗ, An lấy tay gạt phoi trong khi mũi khoan vẫn quay. Chỉ ra các lỗi và cách sửa.`,
      steps: [
        r`Lỗi 1: tay áo không cài, có thể bị mũi khoan cuốn vào. Sửa: cài kín tay áo hoặc xắn gọn, mặc quần áo bảo hộ.`,
        r`Lỗi 2: đeo găng tay vải khi đứng máy khoan, găng dễ bị cuốn theo mũi khoan. Sửa: không đeo găng vải khi làm gần bộ phận quay.`,
        r`Lỗi 3: dùng tay gạt phoi khi máy đang chạy, phoi sắc và nóng có thể cắt tay, tay có thể chạm mũi khoan. Sửa: dừng máy, dùng chổi hoặc móc để dọn phoi.`,
        r`Ngoài ra An cần đeo kính bảo hộ để phoi không văng vào mắt.`,
        r`Kết luận: An mắc ba lỗi về trang phục, găng tay và dọn phoi; cần sửa cả ba trước khi làm tiếp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi đang tiện, phoi quấn quanh chi tiết. Cách xử lí đúng là`,
      options: [
        r`dùng tay kéo phoi ra ngay cho nhanh.`,
        r`dùng găng tay vải để gỡ phoi khi máy quay chậm.`,
        r`dừng máy rồi dùng móc chuyên dụng gỡ phoi.`,
        r`thổi phoi bằng miệng.`,
      ],
      answer: 2,
      explain: r`Phoi sắc, nóng và có thể bị chi tiết đang quay cuốn theo. Phải dừng máy rồi dùng móc, không bao giờ dùng tay hay găng vải.`,
    },
    {
      kind: "choice",
      q: r`Khi hàn hồ quang, người thợ phải dùng mặt nạ hàn có kính lọc chủ yếu để`,
      options: [
        r`bảo vệ mắt và mặt khỏi ánh sáng, tia cực tím mạnh của hồ quang và xỉ bắn.`,
        r`giữ ấm khuôn mặt.`,
        r`nhìn rõ hơn trong bóng tối.`,
        r`tránh tiếng ồn.`,
      ],
      answer: 0,
      explain: r`Hồ quang phát ánh sáng rất chói và tia cực tím mạnh, có thể làm tổn thương mắt, bỏng da. Kính lọc chặn các tia này, mặt nạ che xỉ và kim loại bắn ra.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về an toàn và bảo vệ môi trường trong xưởng cơ khí.`,
      statements: [
        {
          text: r`Dầu cắt gọt đã dùng có thể đổ thẳng xuống cống thoát nước.`,
          answer: false,
          explain: r`Dầu thải gây ô nhiễm nước và đất. Phải thu gom riêng và giao cho đơn vị có chức năng xử lí.`,
        },
        {
          text: r`Phoi kim loại nên được phân loại để tái chế.`,
          answer: true,
          explain: r`Phoi thép, nhôm, đồng nấu lại được, vừa tiết kiệm tài nguyên vừa giảm rác thải.`,
        },
        {
          text: r`Chìa khoá mâm cặp phải được rút ra ngay sau khi kẹp phôi.`,
          answer: true,
          explain: r`Nếu quên chìa trên mâm cặp, khi bật máy chìa sẽ văng ra rất mạnh, có thể gây thương tích nặng.`,
        },
        {
          text: r`Có thể dùng tay sờ để kiểm tra độ nhẵn của chi tiết khi máy tiện vẫn đang quay chậm.`,
          answer: false,
          explain: r`Dù quay chậm, tay vẫn có thể bị cuốn hoặc cắt. Phải dừng hẳn máy rồi mới kiểm tra, đo đạc.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Biện pháp nào giúp giảm khói, bụi trong xưởng hàn và mài?`,
      options: [
        r`Đóng kín mọi cửa sổ.`,
        r`Lắp hệ thống hút và lọc khói, bụi tại chỗ làm việc.`,
        r`Tăng số giờ làm việc.`,
        r`Phun nước liên tục lên máy hàn.`,
      ],
      answer: 1,
      explain: r`Hút khói, bụi ngay tại nguồn rồi lọc trước khi thải ra ngoài là cách hiệu quả nhất. Phun nước lên máy hàn còn gây nguy cơ điện giật.`,
    },
    {
      kind: "choice",
      q: r`Vì sao không nên đeo găng tay vải khi đứng máy khoan?`,
      options: [
        r`Vì găng tay làm mũi khoan nhanh mòn.`,
        r`Vì găng tay làm chi tiết bị gỉ.`,
        r`Vì găng tay làm máy tốn điện hơn.`,
        r`Vì găng tay có thể bị mũi khoan đang quay cuốn vào, kéo theo bàn tay.`,
      ],
      answer: 3,
      explain: r`Sợi vải dễ vướng vào mũi khoan, trục quay. Máy rất khoẻ nên sẽ cuốn cả bàn tay vào, gây tai nạn nghiêm trọng.`,
    },
  ],
};
