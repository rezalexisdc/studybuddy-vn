// Công nghệ 12 (Nông nghiệp), chương 1: Các hoạt động lâm nghiệp cơ bản.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Các hoạt động lâm nghiệp cơ bản",
  goals: [
    r`Kể được các hoạt động lâm nghiệp cơ bản: quản lí, bảo vệ, phát triển, sử dụng rừng, chế biến và thương mại lâm sản.`,
    r`Nhận ra một việc làm cụ thể thuộc hoạt động lâm nghiệp nào.`,
    r`Tính được tỉ lệ che phủ rừng của một địa phương.`,
  ],
  blocks: [
    { type: "heading", text: "Năm nhóm hoạt động" },
    {
      type: "text",
      text: r`Mọi việc con người làm với rừng có thể xếp vào năm nhóm. Các nhóm nối tiếp nhau thành một vòng: quản lí để biết rừng ở đâu, của ai; bảo vệ để rừng không mất; phát triển để có thêm rừng và rừng tốt hơn; sử dụng để có lâm sản và dịch vụ; chế biến, buôn bán để lâm sản có giá trị cao hơn.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg"><defs><marker id="hdln-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="120" y="10" width="100" height="40" rx="8"/><rect x="235" y="85" width="100" height="40" rx="8"/><rect x="200" y="190" width="120" height="40" rx="8"/><rect x="20" y="190" width="120" height="40" rx="8"/><rect x="5" y="85" width="100" height="40" rx="8"/><path d="M220 40 L262 82" marker-end="url(#hdln-arrow)"/><path d="M285 128 L270 186" marker-end="url(#hdln-arrow)"/><path d="M198 210 L144 210" marker-end="url(#hdln-arrow)"/><path d="M60 186 L50 128" marker-end="url(#hdln-arrow)"/><path d="M80 82 L118 42" marker-end="url(#hdln-arrow)"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="170" y="35">Quản lí rừng</text><text x="285" y="110">Bảo vệ rừng</text><text x="260" y="215">Phát triển rừng</text><text x="80" y="215">Sử dụng rừng</text><text x="55" y="103">Chế biến,</text><text x="55" y="118">thương mại</text></g></svg>`,
      caption: "Năm nhóm hoạt động lâm nghiệp nối tiếp nhau thành một vòng",
    },

    { type: "heading", text: "1. Quản lí rừng" },
    {
      type: "list",
      items: [
        r`Điều tra, kiểm kê rừng: biết diện tích, loại rừng, trữ lượng gỗ, các loài cây, loài vật.`,
        r`Lập quy hoạch, kế hoạch: vùng nào để rừng đặc dụng, phòng hộ, sản xuất.`,
        r`Giao rừng, cho thuê rừng cho tổ chức, hộ gia đình, cộng đồng để rừng có chủ cụ thể.`,
        r`Theo dõi diễn biến rừng (rừng tăng, giảm ở đâu) và ban hành, thực hiện các quy định về rừng.`,
      ],
    },

    { type: "heading", text: "2. Bảo vệ rừng" },
    {
      type: "list",
      items: [
        r`Phòng cháy, chữa cháy rừng.`,
        r`Phòng trừ sâu bệnh hại rừng.`,
        r`Ngăn chặn chặt phá rừng, khai thác lâm sản và săn bắt động vật rừng trái phép, lấn chiếm đất rừng.`,
        r`Bảo tồn các loài thực vật, động vật rừng quý hiếm.`,
      ],
    },

    { type: "heading", text: "3. Phát triển rừng" },
    {
      type: "text",
      text: r`Phát triển rừng là làm cho rừng nhiều hơn và tốt hơn. Có thể trồng mới hoặc giúp rừng tự mọc lại.`,
    },
    {
      type: "table",
      table: {
        head: ["Việc làm", "Nội dung"],
        rows: [
          ["Trồng rừng mới", "Trồng rừng trên đất trống, đồi núi trọc chưa có rừng"],
          ["Trồng lại rừng", "Trồng rừng ngay sau khi khai thác hoặc sau khi rừng bị cháy, bị phá"],
          ["Khoanh nuôi, xúc tiến tái sinh", "Bảo vệ một khu đất còn cây con, gốc chồi để rừng tự mọc lại; có thể trồng bổ sung, phát dây leo"],
          ["Làm giàu rừng", "Trồng thêm cây có giá trị vào rừng nghèo để rừng có giá trị cao hơn"],
          ["Nuôi dưỡng rừng", "Chăm sóc, tỉa thưa, tỉa cành để cây còn lại lớn nhanh, rừng khoẻ"],
        ],
      },
    },

    { type: "heading", text: "4. Sử dụng rừng" },
    {
      type: "list",
      items: [
        r`Khai thác gỗ và lâm sản ngoài gỗ theo kế hoạch, đúng quy định của từng loại rừng.`,
        r`Du lịch sinh thái, nghỉ dưỡng, giải trí trong rừng.`,
        r`Nghiên cứu khoa học, giảng dạy, thực tập.`,
        r`Cung cấp dịch vụ môi trường rừng: giữ nước cho thuỷ điện, nhà máy nước; hấp thụ carbon.`,
      ],
    },

    { type: "heading", text: "5. Chế biến và thương mại lâm sản" },
    {
      type: "text",
      text: r`Gỗ và lâm sản được chế biến thành ván, đồ gỗ nội thất, giấy, dăm gỗ, viên nén, đồ mây tre đan, dược liệu..., rồi bán trong nước và xuất khẩu. Lâm sản phải có nguồn gốc hợp pháp, nhất là khi xuất khẩu.`,
    },
    {
      type: "key",
      title: "Nhớ năm hoạt động",
      text: r`Quản lí, bảo vệ, phát triển, sử dụng rừng, chế biến và thương mại lâm sản. Trồng rừng thuộc phát triển rừng; chữa cháy, phòng trừ sâu bệnh thuộc bảo vệ rừng; khai thác gỗ, du lịch sinh thái thuộc sử dụng rừng.`,
    },

    { type: "heading", text: "Tỉ lệ che phủ rừng" },
    {
      type: "key",
      title: "Công thức",
      text: r`Tỉ lệ che phủ rừng (%) = diện tích có rừng : tổng diện tích tự nhiên × 100. Diện tích có rừng gồm cả rừng tự nhiên và rừng trồng.`,
    },
    {
      type: "example",
      q: r`Một huyện có tổng diện tích tự nhiên 48 000 ha. Năm trước, huyện có 15 600 ha rừng tự nhiên và 4 080 ha rừng trồng. Năm nay huyện trồng mới thêm 720 ha rừng trên đất trống. Tính tỉ lệ che phủ rừng năm trước và năm nay.`,
      steps: [
        r`Diện tích có rừng năm trước: $15\,600 + 4\,080 = 19\,680$ ha.`,
        r`Tỉ lệ che phủ năm trước: $19\,680 : 48\,000 \times 100 = 41\%$.`,
        r`Diện tích có rừng năm nay: $19\,680 + 720 = 20\,400$ ha.`,
        r`Tỉ lệ che phủ năm nay: $20\,400 : 48\,000 \times 100 = 42{,}5\%$.`,
        r`Kết luận: năm trước 41%, năm nay 42,5%, tăng 1,5 điểm phần trăm nhờ trồng rừng mới (hoạt động phát triển rừng).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việc kiểm kê diện tích, trữ lượng gỗ và các loài cây trong một khu rừng thuộc hoạt động nào?`,
      options: [r`Quản lí rừng.`, r`Phát triển rừng.`, r`Sử dụng rừng.`, r`Chế biến lâm sản.`],
      answer: 0,
      explain: r`Điều tra, kiểm kê để biết rừng có gì, ở đâu là việc của quản lí rừng. Có số liệu này mới lập được kế hoạch bảo vệ, trồng và khai thác.`,
    },
    {
      kind: "choice",
      q: r`Trồng thêm cây gỗ quý vào một khu rừng nghèo để nâng giá trị của rừng gọi là`,
      options: [r`trồng rừng mới.`, r`khai thác chọn.`, r`làm giàu rừng.`, r`kiểm kê rừng.`],
      answer: 2,
      explain: r`Làm giàu rừng là trồng bổ sung cây có giá trị vào rừng đã có nhưng nghèo. Trồng rừng mới là trồng trên đất chưa có rừng.`,
    },
    {
      kind: "choice",
      q: r`Một xã có diện tích tự nhiên 6 400 ha, trong đó có 2 880 ha rừng. Tỉ lệ che phủ rừng của xã là`,
      options: [r`28,8%.`, r`35%.`, r`222%.`, r`45%.`],
      answer: 3,
      steps: [
        r`Tỉ lệ che phủ = diện tích có rừng : diện tích tự nhiên × 100.`,
        r`$2\,880 : 6\,400 \times 100 = 45\%$.`,
        r`Vậy tỉ lệ che phủ rừng là 45%. Con số 222% là do chia ngược.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một hộ gia đình được giao 10 ha rừng sản xuất. Trong năm, hộ làm các việc sau.`,
      statements: [
        {
          text: r`Phát đường băng cản lửa quanh rừng trước mùa khô là hoạt động bảo vệ rừng.`,
          answer: true,
          explain: r`Đường băng cản lửa ngăn đám cháy lan rộng, thuộc phòng cháy chữa cháy rừng, tức là bảo vệ rừng.`,
        },
        {
          text: r`Trồng lại keo ngay sau khi khai thác là hoạt động sử dụng rừng.`,
          answer: false,
          explain: r`Trồng lại rừng sau khai thác thuộc phát triển rừng. Khai thác gỗ mới là sử dụng rừng.`,
        },
        {
          text: r`Bán gỗ cho xưởng làm ván ép là một khâu của thương mại lâm sản.`,
          answer: true,
          explain: r`Mua bán gỗ, lâm sản là thương mại lâm sản; xưởng làm ván ép là khâu chế biến tiếp theo.`,
        },
        {
          text: r`Hộ được tự ý chuyển 10 ha rừng này sang trồng cây ăn quả mà không cần xin phép.`,
          answer: false,
          explain: r`Rừng được giao phải dùng đúng mục đích. Chuyển rừng sang mục đích khác phải được cơ quan có thẩm quyền cho phép theo quy định của pháp luật.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây thuộc hoạt động sử dụng rừng?`,
      options: [
        r`Chữa cháy rừng.`,
        r`Tổ chức du lịch sinh thái trong vườn quốc gia.`,
        r`Khoanh nuôi cho rừng tự tái sinh.`,
        r`Giao rừng cho cộng đồng thôn bản.`,
      ],
      answer: 1,
      explain: r`Du lịch sinh thái là dùng cảnh quan rừng để tạo ra dịch vụ, thuộc sử dụng rừng. Chữa cháy là bảo vệ, khoanh nuôi là phát triển, giao rừng là quản lí rừng.`,
    },
  ],
};
