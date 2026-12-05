// Công nghệ 11 (Nông nghiệp), chương 2: Công nghệ sinh học trong chọn và nhân giống vật nuôi.
const r = String.raw;

export default {
  title: "Công nghệ sinh học trong chọn và nhân giống vật nuôi",
  goals: [
    r`Trình bày được ứng dụng của chỉ thị phân tử trong chọn giống vật nuôi.`,
    r`Mô tả được các bước của thụ tinh nhân tạo và cấy truyền phôi, nêu được lợi ích của mỗi kĩ thuật.`,
    r`Nêu được khái niệm nhân bản vô tính vật nuôi và ý nghĩa của nó.`,
  ],
  blocks: [
    { type: "heading", text: "1. Chọn giống nhờ chỉ thị phân tử" },
    {
      type: "text",
      text: r`Chọn giống truyền thống phải đợi con vật lớn lên, đẻ, cho sữa, cho thịt rồi mới biết tốt hay xấu. Việc đó tốn nhiều năm. Chỉ thị phân tử là một đoạn DNA nằm gần (liên kết với) gene quy định tính trạng mong muốn, có thể phát hiện bằng xét nghiệm.`,
    },
    {
      type: "key",
      title: "Chọn giống nhờ chỉ thị phân tử",
      text: r`Lấy mẫu (máu, lông, mô) của con non, tách DNA, dùng kĩ thuật sinh học phân tử để tìm chỉ thị. Con nào mang chỉ thị gắn với gene tốt (nhiều nạc, đẻ nhiều, kháng bệnh...) thì giữ lại làm giống. Ưu điểm: chọn được sớm ngay từ lúc mới sinh, chính xác, rút ngắn thời gian chọn giống, chọn được cả tính trạng khó đo (như khả năng kháng bệnh).`,
    },

    { type: "heading", text: "2. Thụ tinh nhân tạo" },
    {
      type: "text",
      text: r`Thụ tinh nhân tạo là lấy tinh dịch của con đực giống tốt, kiểm tra, pha loãng, bảo quản rồi dùng dụng cụ đưa tinh vào đường sinh dục con cái đang động dục, thay cho giao phối tự nhiên.`,
    },
    {
      type: "list",
      items: [
        r`Các bước: khai thác tinh dịch → đánh giá chất lượng tinh (màu, lượng, hoạt lực tinh trùng) → pha loãng → bảo quản (tinh lỏng dùng trong ít ngày; tinh đông lạnh giữ trong nitrogen lỏng ở khoảng −196 °C, dùng được nhiều năm) → phát hiện con cái động dục → dẫn tinh.`,
        r`Lợi ích: một con đực giống tốt phối được cho rất nhiều con cái, nhanh nhân rộng gen tốt; giảm số đực giống phải nuôi; vận chuyển tinh đi xa, nhập tinh từ nước ngoài dễ hơn nhập con giống; hạn chế lây bệnh qua giao phối.`,
        r`Kết hợp với kĩ thuật phân tách tinh trùng X và Y, có thể chủ động chọn giới tính đời con (ví dụ bò sữa cần nhiều bê cái).`,
      ],
    },

    { type: "heading", text: "3. Cấy truyền phôi" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ctp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="10" width="150" height="44" rx="6"/><rect x="180" y="10" width="150" height="44" rx="6"/><rect x="10" y="100" width="150" height="44" rx="6"/><rect x="180" y="100" width="150" height="44" rx="6"/><rect x="95" y="195" width="150" height="44" rx="6"/><path d="M85 56v40" marker-end="url(#ctp-arrow)"/><path d="M255 56v40" marker-end="url(#ctp-arrow)"/><path d="M85 146l60 46" marker-end="url(#ctp-arrow)"/><path d="M255 146l-60 46" marker-end="url(#ctp-arrow)"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="85" y="29">Bò cho phôi (giống tốt)</text><text x="85" y="45">gây siêu bài noãn</text><text x="255" y="29">Bò nhận phôi</text><text x="255" y="45">gây động dục đồng pha</text><text x="85" y="119">Phối tinh đực tốt,</text><text x="85" y="135">thu hoạch phôi</text><text x="255" y="119">Sẵn sàng</text><text x="255" y="135">nhận phôi</text><text x="170" y="214">Cấy phôi vào bò nhận,</text><text x="170" y="230">bò nhận mang thai, đẻ</text></g></svg>`,
      caption: "Các bước chính của cấy truyền phôi ở bò",
    },
    {
      type: "list",
      items: [
        r`Bò cho phôi là con cái giống tốt, được tiêm hormone để rụng nhiều trứng cùng lúc (siêu bài noãn), rồi phối với tinh của đực giống tốt.`,
        r`Sau vài ngày, thu các phôi từ tử cung bò cho phôi, kiểm tra, chọn phôi tốt. Phôi có thể cấy ngay hoặc đông lạnh để dùng sau.`,
        r`Bò nhận phôi là con cái khoẻ, giống bình thường, được xử lí hormone để chu kì sinh dục trùng với bò cho phôi (động dục đồng pha), nhờ vậy tử cung sẵn sàng nhận phôi.`,
        r`Bò nhận phôi mang thai hộ và đẻ ra bê mang đặc điểm di truyền của bò cho phôi và đực giống, không phải của bò nhận phôi.`,
      ],
    },
    {
      type: "key",
      title: "Lợi ích của cấy truyền phôi",
      text: r`Một con cái giống tốt bình thường chỉ đẻ một bê mỗi năm. Nhờ cấy truyền phôi, nó có thể có nhiều bê mỗi năm qua các con nhận phôi. Kĩ thuật này giúp nhân nhanh đàn giống tốt, vận chuyển phôi thay cho vận chuyển con giống, và giữ được nguồn gen quý dưới dạng phôi đông lạnh.`,
    },

    { type: "heading", text: "4. Nhân bản vô tính" },
    {
      type: "text",
      text: r`Nhân bản vô tính là tạo ra con vật từ một tế bào xôma (tế bào cơ thể) mà không qua thụ tinh. Nhân của tế bào xôma được chuyển vào một tế bào trứng đã bỏ nhân; tế bào này được kích thích phát triển thành phôi rồi cấy vào con cái mang thai hộ. Con sinh ra có bộ gen nhân giống hệt con cho tế bào. Ví dụ nổi tiếng là cừu Dolly ra đời năm 1996.`,
    },
    {
      type: "text",
      text: r`Ý nghĩa: nhân nhanh những cá thể đặc biệt quý, bảo tồn giống quý hiếm, phục vụ nghiên cứu. Hạn chế: tỉ lệ thành công còn thấp, chi phí cao, tạo ra các con giống hệt nhau về di truyền nên không làm tăng sự đa dạng.`,
    },

    {
      type: "example",
      q: r`Một trang trại có một bò cái HF cho sữa rất cao nhưng muốn có nhiều bê cái mang gen của nó càng nhanh càng tốt. Nên dùng kĩ thuật nào? Mô tả ngắn cách làm.`,
      steps: [
        r`Mục tiêu: nhân nhanh gen của một con cái quý, ưu tiên bê cái.`,
        r`Thụ tinh nhân tạo chỉ giúp con cái này có một bê mỗi lứa, không đủ nhanh.`,
        r`Chọn cấy truyền phôi: gây siêu bài noãn cho bò HF này, phối tinh đực giống tốt đã phân tách giới tính (tinh mang X).`,
        r`Thu phôi, cấy vào nhiều bò nhận phôi đã gây động dục đồng pha.`,
        r`Kết luận: dùng cấy truyền phôi kết hợp tinh phân tách giới tính, một năm có thể có nhiều bê cái mang gen của con bò quý.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ưu điểm nổi bật của chọn giống nhờ chỉ thị phân tử là`,
      options: [
        r`không cần lấy mẫu từ con vật.`,
        r`chọn được con giống tốt ngay từ khi còn non, rút ngắn thời gian chọn giống.`,
        r`làm con vật lớn nhanh hơn ngay sau khi xét nghiệm.`,
        r`thay thế hoàn toàn việc nuôi dưỡng, chăm sóc.`,
      ],
      answer: 1,
      explain: r`Chỉ thị phân tử phát hiện gen từ mẫu DNA nên không cần đợi con vật trưởng thành. Xét nghiệm không làm thay đổi con vật và không thay được nuôi dưỡng.`,
    },
    {
      kind: "choice",
      q: r`Tinh đông lạnh dùng trong thụ tinh nhân tạo thường được bảo quản trong`,
      options: [
        r`tủ lạnh gia đình ở 4 °C.`,
        r`nước đá ở 0 °C.`,
        r`nitrogen lỏng ở khoảng −196 °C.`,
        r`nhiệt độ phòng trong lọ kín.`,
      ],
      answer: 2,
      explain: r`Ở khoảng −196 °C trong nitrogen lỏng, tinh trùng ngừng hoạt động và giữ được nhiều năm. Ở 4 °C hay 0 °C chỉ giữ được tinh lỏng trong thời gian ngắn.`,
    },
    {
      kind: "tf",
      q: r`Về cấy truyền phôi ở bò:`,
      statements: [
        {
          text: r`Bò cho phôi được tiêm hormone để rụng nhiều trứng cùng lúc.`,
          answer: true,
          explain: r`Đây là gây siêu bài noãn, để thu được nhiều phôi trong một lần.`,
        },
        {
          text: r`Bê sinh ra mang đặc điểm di truyền của bò nhận phôi.`,
          answer: false,
          explain: r`Bò nhận phôi chỉ mang thai hộ. Gen của bê đến từ bò cho phôi và con đực cho tinh.`,
        },
        {
          text: r`Bò nhận phôi phải được gây động dục đồng pha với bò cho phôi.`,
          answer: true,
          explain: r`Chu kì sinh dục trùng nhau thì tử cung bò nhận mới ở trạng thái phù hợp để phôi bám và phát triển.`,
        },
        {
          text: r`Cấy truyền phôi làm giảm số bê mà một con cái giống tốt có thể có trong một năm.`,
          answer: false,
          explain: r`Ngược lại, kĩ thuật này giúp một con cái giống tốt có nhiều bê mỗi năm qua nhiều con nhận phôi.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong nhân bản vô tính, con vật sinh ra có bộ gen nhân giống hệt`,
      options: [
        r`con cái mang thai hộ.`,
        r`con cái cho tế bào trứng.`,
        r`con đực đã phối giống trước đó.`,
        r`con vật cho tế bào xôma.`,
      ],
      answer: 3,
      explain: r`Nhân của tế bào xôma được chuyển vào trứng đã bỏ nhân, nên bộ gen nhân của con sinh ra là của con cho tế bào xôma. Không có thụ tinh nên không có gen của con đực.`,
    },
    {
      kind: "choice",
      q: r`Lợi ích nào sau đây là của thụ tinh nhân tạo?`,
      options: [
        r`Một con đực giống tốt phối được cho rất nhiều con cái, kể cả ở nơi xa.`,
        r`Không cần phát hiện con cái động dục.`,
        r`Con cái đẻ nhiều con hơn ở mỗi lứa vì được tiêm hormone.`,
        r`Tạo ra các con vật giống hệt nhau về di truyền.`,
      ],
      answer: 0,
      explain: r`Tinh được pha loãng, bảo quản, vận chuyển đi xa nên một con đực phối được cho rất nhiều con cái. Vẫn phải phát hiện động dục để dẫn tinh đúng lúc. Tạo con giống hệt nhau là nhân bản vô tính.`,
    },
  ],
};
