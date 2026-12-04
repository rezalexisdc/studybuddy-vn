// GDKTPL 12, chủ đề 4: Lập kế hoạch kinh doanh.
const r = String.raw;

export default {
  title: "Lập kế hoạch kinh doanh",
  goals: [
    r`Nêu được kế hoạch kinh doanh là gì và vì sao phải lập kế hoạch kinh doanh.`,
    r`Kể được các nội dung cơ bản của một bản kế hoạch kinh doanh.`,
    r`Sắp xếp được các bước lập kế hoạch kinh doanh và nhận ra từng bước trong một tình huống.`,
    r`Tính được doanh thu, chi phí, lợi nhuận dự kiến trong một kế hoạch đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Kế hoạch kinh doanh là gì?" },
    {
      type: "text",
      text: r`Trước khi mở một cửa hàng hay một công ty, người kinh doanh cần viết ra mình sẽ bán gì, bán cho ai, cần bao nhiêu tiền và làm theo trình tự nào. Bản viết đó gọi là kế hoạch kinh doanh.`,
    },
    {
      type: "key",
      title: "Kế hoạch kinh doanh",
      text: r`Kế hoạch kinh doanh là bản mô tả các hoạt động kinh doanh của một chủ thể trong một khoảng thời gian nhất định: ý tưởng, mục tiêu, các điều kiện thực hiện, cách tổ chức thực hiện và những rủi ro có thể gặp.`,
    },
    { type: "heading", text: "Vì sao cần lập kế hoạch kinh doanh?" },
    {
      type: "list",
      items: [
        r`Giúp chủ thể kinh doanh xác định rõ mục tiêu, hướng đi và từng việc phải làm, không làm theo cảm tính.`,
        r`Giúp nhìn ra điểm mạnh, điểm yếu của mình, biết thị trường, khách hàng và đối thủ đang ra sao.`,
        r`Giúp chủ động về vốn, nhân sự, nguyên liệu; lường trước rủi ro và có sẵn cách xử lí.`,
        r`Là căn cứ để kêu gọi vốn (vay ngân hàng, mời người góp vốn) và để theo dõi, đánh giá kết quả sau này.`,
      ],
    },
    {
      type: "text",
      text: r`Kế hoạch tốt làm tăng khả năng thành công, nhưng không bảo đảm chắc chắn có lãi. Khi thị trường thay đổi, kế hoạch phải được điều chỉnh.`,
    },
    { type: "heading", text: "Nội dung cơ bản của một bản kế hoạch kinh doanh" },
    {
      type: "table",
      table: {
        head: ["Nội dung", "Trả lời câu hỏi", "Ví dụ: quán nước ép gần trường học"],
        rows: [
          ["Ý tưởng kinh doanh", "Bán gì? Có gì mới, có gì hơn người khác?", "Nước ép trái cây tươi, ít đường, giao tận cổng trường"],
          ["Mục tiêu kinh doanh", "Muốn đạt gì, trong bao lâu?", "Bán 1 500 cốc mỗi tháng, hoà vốn sau 8 tháng"],
          ["Điều kiện thực hiện", "Sản phẩm, khách hàng, thị trường, đối thủ, vốn, nhân sự ra sao?", "Có 60 triệu đồng vốn; khách là học sinh, giáo viên; quanh trường có 2 quán trà sữa"],
          ["Kế hoạch hoạt động", "Làm những việc gì, ai làm, khi nào, tốn bao nhiêu?", "Kế hoạch mua trái cây, bán hàng, quảng cáo, thu chi từng tháng"],
          ["Rủi ro và biện pháp xử lí", "Điều xấu nào có thể xảy ra, ứng phó thế nào?", "Mùa mưa vắng khách thì bán thêm đồ uống nóng"],
        ],
      },
    },
    { type: "heading", text: "Các bước lập kế hoạch kinh doanh" },
    {
      type: "list",
      items: [
        r`Bước 1. Xác định định hướng, ý tưởng kinh doanh.`,
        r`Bước 2. Xác định mục tiêu kinh doanh (cụ thể, đo được, có thời hạn).`,
        r`Bước 3. Phân tích các điều kiện thực hiện ý tưởng: sản phẩm, khách hàng, thị trường, đối thủ, tài chính, nhân sự.`,
        r`Bước 4. Xác định chiến lược và lập kế hoạch chi tiết cho từng hoạt động: sản xuất, bán hàng, tiếp thị, tài chính, nhân sự.`,
        r`Bước 5. Đánh giá cơ hội, rủi ro và đề ra biện pháp xử lí.`,
      ],
    },
    {
      type: "key",
      title: "Nhớ thứ tự",
      text: r`Ý tưởng → mục tiêu → phân tích điều kiện → kế hoạch hoạt động → rủi ro và cách xử lí. Có ý tưởng rồi mới đặt mục tiêu; biết mình có gì rồi mới lên kế hoạch chi tiết.`,
    },
    {
      type: "key",
      title: "Ba con số của kế hoạch tài chính",
      text: r`Doanh thu = giá bán × số lượng bán. Lợi nhuận = doanh thu − tổng chi phí. Tổng chi phí gồm chi phí cố định (thuê mặt bằng, lương... không đổi theo số hàng bán) và chi phí thay đổi theo số hàng bán (nguyên liệu, bao bì...).`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Ý tưởng và mục tiêu: "bán nước ép ít đường" là ý tưởng; "bán 1 500 cốc mỗi tháng" là mục tiêu.`,
        r`Doanh thu và lợi nhuận: doanh thu là toàn bộ tiền bán hàng; phải trừ hết chi phí mới ra lợi nhuận.`,
        r`Khảo sát khách hàng, đối thủ, kiểm lại số vốn mình có là phân tích điều kiện thực hiện, chưa phải kế hoạch hoạt động.`,
      ],
    },
    {
      type: "example",
      q: r`Chị N lập kế hoạch mở quán nước ép. Chi phí cố định mỗi tháng (thuê chỗ, điện nước, lương một nhân viên) là 12 triệu đồng. Mỗi cốc bán 25 nghìn đồng, tiền trái cây và cốc cho mỗi cốc là 13 nghìn đồng. Mỗi tháng phải bán bao nhiêu cốc thì hoà vốn? Nếu bán được 1 500 cốc thì lãi bao nhiêu?`,
      steps: [
        r`Mỗi cốc bán ra còn lại: 25 − 13 = 12 nghìn đồng để bù chi phí cố định.`,
        r`Hoà vốn khi phần còn lại vừa đủ bù 12 triệu đồng: 12 000 000 : 12 000 = 1 000 cốc.`,
        r`Bán 1 500 cốc: doanh thu là 1 500 × 25 000 = 37,5 triệu đồng.`,
        r`Tổng chi phí: 12 triệu + 1 500 × 13 000 = 12 + 19,5 = 31,5 triệu đồng.`,
        r`Lợi nhuận: 37,5 − 31,5 = 6 triệu đồng. Vậy cần bán 1 000 cốc để hoà vốn; bán 1 500 cốc thì lãi 6 triệu đồng mỗi tháng.`,
      ],
    },
    {
      type: "example",
      q: r`Anh P muốn mở xưởng in áo đồng phục. Anh làm các việc sau: (1) lập bảng phân công, lịch nhập vải và dự toán thu chi từng tháng; (2) nghĩ ra cách in theo mẫu do khách tự vẽ; (3) dự tính nếu máy in hỏng thì thuê máy ở đâu; (4) đặt chỉ tiêu 400 áo mỗi tháng trong năm đầu; (5) tìm hiểu các xưởng in trong tỉnh và tính số vốn mình có. Hãy xếp các việc theo đúng thứ tự các bước lập kế hoạch kinh doanh.`,
      steps: [
        r`Việc (2) là tìm ra ý tưởng kinh doanh: bước 1.`,
        r`Việc (4) là đặt mục tiêu có con số và thời hạn: bước 2.`,
        r`Việc (5) là phân tích điều kiện thực hiện (đối thủ, tài chính): bước 3.`,
        r`Việc (1) là lập kế hoạch chi tiết cho các hoạt động: bước 4. Việc (3) là dự tính rủi ro và cách xử lí: bước 5.`,
        r`Thứ tự đúng: (2) → (4) → (5) → (1) → (3).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kế hoạch kinh doanh là`,
      options: [
        r`giấy do cơ quan nhà nước cấp, cho phép một chủ thể được kinh doanh.`,
        r`bản mô tả các hoạt động kinh doanh của chủ thể trong một khoảng thời gian nhất định.`,
        r`bản tổng kết lãi, lỗ của doanh nghiệp sau một năm hoạt động.`,
        r`hợp đồng mua bán giữa doanh nghiệp và khách hàng.`,
      ],
      answer: 1,
      explain: r`Kế hoạch kinh doanh do chính chủ thể kinh doanh lập ra trước khi làm, mô tả ý tưởng, mục tiêu, điều kiện, cách thực hiện và rủi ro trong một thời kì. Nó không phải giấy phép, không phải báo cáo kết quả và cũng không phải hợp đồng.`,
    },
    {
      kind: "choice",
      q: r`Chị M định mở tiệm bánh. Tuần này chị đi hỏi giá thuê mặt bằng, đếm số tiệm bánh trong phường, hỏi người dân quanh đó thích loại bánh nào và tính lại số tiền mình đang có. Chị M đang thực hiện bước nào khi lập kế hoạch kinh doanh?`,
      options: [
        r`Xác định ý tưởng kinh doanh.`,
        r`Xác định mục tiêu kinh doanh.`,
        r`Đánh giá rủi ro và biện pháp xử lí.`,
        r`Phân tích các điều kiện thực hiện ý tưởng kinh doanh.`,
      ],
      answer: 3,
      steps: [
        r`Chị M đã có ý tưởng (mở tiệm bánh) và đang đi tìm hiểu thực tế.`,
        r`Chị xem xét: thị trường và đối thủ (số tiệm bánh), khách hàng (thích bánh gì), tài chính (giá thuê, số tiền đang có).`,
        r`Đó chính là các điều kiện thực hiện ý tưởng: sản phẩm, khách hàng, thị trường, tài chính, nhân sự.`,
        r`Chị chưa đặt chỉ tiêu nào và chưa bàn tới rủi ro. Vậy chị đang phân tích các điều kiện thực hiện ý tưởng kinh doanh.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong kế hoạch mở quán cơm, anh K dự kiến mỗi ngày bán 40 suất, mỗi suất 30 nghìn đồng, bán 30 ngày một tháng. Chi phí nguyên liệu là 18 nghìn đồng mỗi suất; chi phí cố định là 9 triệu đồng mỗi tháng. Lợi nhuận dự kiến mỗi tháng là`,
      options: [r`5,4 triệu đồng.`, r`14,4 triệu đồng.`, r`27 triệu đồng.`, r`36 triệu đồng.`],
      answer: 0,
      steps: [
        r`Số suất bán trong tháng: 40 × 30 = 1 200 suất.`,
        r`Doanh thu: 1 200 × 30 000 = 36 triệu đồng.`,
        r`Chi phí nguyên liệu: 1 200 × 18 000 = 21,6 triệu đồng. Tổng chi phí: 21,6 + 9 = 30,6 triệu đồng.`,
        r`Lợi nhuận: 36 − 30,6 = 5,4 triệu đồng. (36 triệu đồng mới chỉ là doanh thu.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Anh T dự định mở cửa hàng sửa xe đạp điện ở phường K. Anh ghi vào sổ: trong năm đầu đón 300 lượt khách mỗi tháng và hoà vốn sau 10 tháng; anh có 80 triệu đồng tiền vốn và một người thợ phụ; anh đã đi xem và thấy quanh hai trường học gần đó chưa có tiệm sửa xe nào. Anh cho rằng như vậy là đủ, không cần nghĩ đến chuyện xấu vì "nghĩ tới rủi ro chỉ làm mình nản".`,
      statements: [
        {
          text: r`"Đón 300 lượt khách mỗi tháng và hoà vốn sau 10 tháng" là mục tiêu kinh doanh của anh T.`,
          answer: true,
          explain: r`Đây là kết quả anh T muốn đạt, có con số và có thời hạn, nên là mục tiêu kinh doanh.`,
        },
        {
          text: r`Những gì anh T ghi trong sổ đã đủ các nội dung cơ bản của một bản kế hoạch kinh doanh.`,
          answer: false,
          explain: r`Anh T mới có ý tưởng, mục tiêu và một phần phân tích điều kiện. Còn thiếu kế hoạch chi tiết cho các hoạt động và phần rủi ro, biện pháp xử lí.`,
        },
        {
          text: r`Việc đi xem quanh hai trường học đã có tiệm sửa xe nào chưa thuộc về phân tích điều kiện thực hiện ý tưởng kinh doanh.`,
          answer: true,
          explain: r`Tìm hiểu thị trường và đối thủ cạnh tranh là một phần của việc phân tích các điều kiện thực hiện ý tưởng.`,
        },
        {
          text: r`Anh T bỏ qua việc dự tính rủi ro là hợp lí, vì kế hoạch kinh doanh chỉ cần nêu những điều thuận lợi.`,
          answer: false,
          explain: r`Đánh giá rủi ro và chuẩn bị biện pháp xử lí là một bước bắt buộc phải có. Nhờ nó, người kinh doanh không bị động khi gặp khó khăn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ý nào dưới đây KHÔNG phải là lí do cần lập kế hoạch kinh doanh?`,
      options: [
        r`Giúp chủ thể kinh doanh xác định rõ mục tiêu và các việc phải làm.`,
        r`Giúp lường trước rủi ro và chuẩn bị cách ứng phó.`,
        r`Bảo đảm việc kinh doanh chắc chắn có lãi ngay từ đầu.`,
        r`Là căn cứ để kêu gọi vốn và đánh giá kết quả kinh doanh.`,
      ],
      answer: 2,
      explain: r`Kế hoạch kinh doanh giúp định hướng, chủ động nguồn lực, giảm rủi ro và thuyết phục người góp vốn. Nhưng không bản kế hoạch nào bảo đảm chắc chắn có lãi, vì thị trường luôn thay đổi.`,
    },
  ],
};
