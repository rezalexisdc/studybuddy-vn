// Công nghệ 12 (Nông nghiệp), chương 2: Kĩ thuật trồng rừng (cây con có bầu, cây con rễ trần, mật độ trồng).
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Kĩ thuật trồng rừng",
  goals: [
    r`Kể được các việc chuẩn bị trước khi trồng rừng: thời vụ, xử lí thực bì, làm đất, đào hố.`,
    r`Trình bày được các bước trồng rừng bằng cây con có bầu và bằng cây con rễ trần; so sánh hai cách.`,
    r`Tính được mật độ trồng (số cây/ha) từ cự li trồng và số cây giống cần chuẩn bị.`,
  ],
  blocks: [
    { type: "heading", text: "Thời vụ trồng rừng" },
    {
      type: "text",
      text: r`Cây con mới trồng cần đất ẩm để bén rễ. Vì vậy trồng rừng vào mùa có mưa, khi đất đã đủ ẩm và trời không quá nắng nóng. Ở miền Bắc thường trồng vào mùa xuân hoặc đầu hè. Ở những vùng có mùa mưa và mùa khô rõ rệt như Tây Nguyên, Nam Bộ, trồng vào đầu mùa mưa để cây có cả mùa mưa bén rễ trước khi mùa khô đến. Nên trồng vào ngày râm mát hoặc có mưa nhỏ.`,
    },

    { type: "heading", text: "Chuẩn bị đất trồng" },
    {
      type: "list",
      items: [
        r`Chọn loài cây hợp với đất, khí hậu và mục đích trồng (lấy gỗ, phòng hộ hay vừa lấy gỗ vừa phòng hộ).`,
        r`Xử lí thực bì: phát dọn cây bụi, cỏ dại, dây leo để cây con không bị che lấp, tranh nước và dinh dưỡng. Trên đất dốc nên phát theo băng, giữ lại các băng cỏ cây xen kẽ để chống xói mòn.`,
        r`Làm đất: thường đào hố, kích thước phổ biến 30 × 30 × 30 cm hoặc 40 × 40 × 40 cm. Khi đào, để riêng lớp đất mặt.`,
        r`Trên đất dốc, đào hố theo đường đồng mức và bố trí so le kiểu nanh sấu để giữ nước, giảm xói mòn.`,
        r`Bón lót phân (thường là phân chuồng hoai, phân lân) trộn với đất mặt, lấp đầy hố trước khi trồng ít ngày.`,
      ],
    },

    { type: "heading", text: "Mật độ trồng" },
    {
      type: "text",
      text: r`Mật độ trồng là số cây trồng trên một héc-ta. Mật độ phụ thuộc vào cự li trồng: khoảng cách giữa hai hàng và khoảng cách giữa hai cây trong một hàng. Mỗi cây chiếm một ô hình chữ nhật có diện tích bằng tích hai khoảng cách đó.`,
    },
    {
      type: "key",
      title: "Công thức mật độ",
      text: r`Mật độ (cây/ha) $= \dfrac{10\,000}{a \times b}$, với $a$ là khoảng cách hàng (m), $b$ là khoảng cách cây trong hàng (m), 10 000 là số m² của 1 ha. Ví dụ trồng $2 \times 2{,}5$ m thì mỗi cây chiếm 5 m², mật độ $10\,000 : 5 = 2\,000$ cây/ha.`,
    },
    {
      type: "text",
      text: r`Rừng trồng lấy gỗ nhỏ, chu kì ngắn thường trồng dày hơn. Rừng gỗ lớn trồng thưa hơn, hoặc trồng dày rồi tỉa thưa dần. Khi chuẩn bị cây giống, người ta thường lấy dư thêm một phần để trồng dặm cây chết.`,
    },

    { type: "heading", text: "Trồng bằng cây con có bầu" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 80 L100 80 L100 170 L220 170 L220 80 L310 80"/><rect x="138" y="110" width="44" height="60" rx="6" stroke-dasharray="5 3"/><path d="M130 80 Q160 66 190 80"/><path d="M160 112 L160 30"/><path d="M160 60 Q140 48 128 52 M160 48 Q180 36 194 40 M160 38 Q150 26 142 26"/><path d="M152 170 L146 186 M160 170 L160 190 M168 170 L175 186"/></g><g fill="currentColor" font-size="12"><text x="232" y="125">Hố trồng</text><text x="232" y="140">đã lấp đất</text><text x="12" y="125">Bầu đất</text><text x="12" y="140">(đã bỏ vỏ)</text><text x="196" y="64">Vun gốc</text></g><g stroke="currentColor" stroke-width="1"><path d="M70 130 L136 140"/><path d="M196 68 L180 74"/></g></svg>`,
      caption: "Mặt cắt hố trồng: bầu đất đặt thẳng giữa hố, đất lấp và nén chặt quanh bầu, gốc được vun cao hơn mặt đất",
    },
    {
      type: "list",
      items: [
        r`Bước 1. Tạo một lỗ ở giữa hố đã lấp đất, sâu hơn chiều cao bầu một chút.`,
        r`Bước 2. Rạch và bỏ vỏ bầu (túi nilon) nhẹ tay, không để vỡ bầu đất.`,
        r`Bước 3. Đặt bầu thẳng đứng giữa lỗ, cổ rễ ngang hoặc thấp hơn mặt đất một chút.`,
        r`Bước 4. Lấp đất quanh bầu và nén chặt từ ngoài vào. Không giẫm, nén lên bầu vì sẽ làm vỡ bầu, đứt rễ.`,
        r`Bước 5. Vun thêm đất quanh gốc cho cao hơn mặt đất vài cm để nước không đọng ở gốc.`,
      ],
    },

    { type: "heading", text: "Trồng bằng cây con rễ trần" },
    {
      type: "text",
      text: r`Cây con rễ trần là cây nhổ từ luống ươm, rễ không có đất bao quanh. Rễ trần rất dễ khô, nên trước khi trồng thường cắt bớt lá và rễ quá dài để giảm thoát hơi nước, nhúng rễ vào hồ đất sệt để giữ ẩm, che đậy khi vận chuyển và trồng ngay trong ngày.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1. Tạo lỗ trong hố, đủ sâu và rộng để rễ không bị gập.`,
        r`Bước 2. Đặt cây thẳng đứng, rễ duỗi thẳng tự nhiên, không cuộn, không gập ngược lên.`,
        r`Bước 3. Lấp một lớp đất nhỏ, mịn kín rễ, nén chặt; có thể kéo nhẹ cây lên một chút cho rễ duỗi thẳng.`,
        r`Bước 4. Lấp tiếp đất, nén chặt, rồi vun gốc.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Cây con có bầu", "Cây con rễ trần"],
        rows: [
          ["Ưu điểm", "Rễ được bầu đất bảo vệ, ít bị tổn thương; tỉ lệ sống cao; trồng được ở nơi đất xấu, khô hơn", "Cây nhẹ, vận chuyển dễ và rẻ; tạo cây con nhanh, chi phí thấp"],
          ["Nhược điểm", "Bầu nặng, tốn công và chi phí làm bầu, vận chuyển", "Rễ dễ khô, dễ tổn thương; tỉ lệ sống thấp hơn"],
          ["Dùng khi", "Hầu hết các loài cây, nhất là nơi điều kiện khó khăn", "Loài cây có bộ rễ khoẻ, dễ sống; đất tốt, đủ ẩm, thời tiết thuận lợi"],
        ],
      },
    },

    {
      type: "example",
      q: r`Một hộ cần trồng 2,4 ha keo với cự li hàng cách hàng 2,5 m, cây cách cây 2,5 m. Hộ chuẩn bị thêm 10% số cây để trồng dặm. Tính mật độ trồng, số hố cần đào và tổng số cây giống cần chuẩn bị.`,
      steps: [
        r`Diện tích mỗi cây chiếm: $2{,}5 \times 2{,}5 = 6{,}25$ m².`,
        r`Mật độ: $10\,000 : 6{,}25 = 1\,600$ cây/ha.`,
        r`Số hố cần đào: $1\,600 \times 2{,}4 = 3\,840$ hố.`,
        r`Cây dự phòng: $3\,840 \times 10\% = 384$ cây.`,
        r`Kết luận: mật độ 1 600 cây/ha, đào 3 840 hố, chuẩn bị $3\,840 + 384 = 4\,224$ cây giống.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trồng rừng với cự li 2 m × 2,5 m thì mật độ trồng là`,
      options: [r`2 000 cây/ha.`, r`4 000 cây/ha.`, r`5 000 cây/ha.`, r`2 222 cây/ha.`],
      answer: 0,
      steps: [
        r`Mỗi cây chiếm: $2 \times 2{,}5 = 5$ m².`,
        r`Mật độ: $10\,000 : 5 = 2\,000$ cây/ha.`,
        r`Vậy đáp án là 2 000 cây/ha. Các con số 5 000 và 4 000 là do chỉ chia cho một khoảng cách; 2 222 là do cộng hai khoảng cách ($10\,000 : 4{,}5$) thay vì nhân.`,
      ],
    },
    {
      kind: "choice",
      q: r`Khi trồng cây con có bầu, việc nào sau đây là SAI?`,
      options: [
        r`Rạch bỏ vỏ bầu nhẹ tay, không làm vỡ bầu đất.`,
        r`Đặt bầu thẳng đứng giữa lỗ trồng.`,
        r`Giẫm mạnh lên bầu đất cho chặt.`,
        r`Vun gốc cao hơn mặt đất để nước không đọng ở gốc.`,
      ],
      answer: 2,
      explain: r`Chỉ nén đất xung quanh bầu, từ ngoài vào. Giẫm lên bầu làm vỡ bầu, đứt rễ, cây dễ chết.`,
    },
    {
      kind: "choice",
      q: r`Vì sao người ta nhúng rễ cây con rễ trần vào hồ đất sệt trước khi đem trồng?`,
      options: [
        r`Để diệt hết sâu bệnh trên rễ.`,
        r`Để cây nặng hơn, dễ đứng thẳng.`,
        r`Để rễ mọc thêm ngay trong lúc vận chuyển.`,
        r`Để giữ ẩm cho rễ, rễ không bị khô trong lúc vận chuyển và chờ trồng.`,
      ],
      answer: 3,
      explain: r`Rễ trần không có đất bao quanh nên mất nước rất nhanh. Lớp hồ đất bám quanh rễ giữ ẩm, giúp cây dễ sống hơn sau khi trồng.`,
    },
    {
      kind: "short",
      q: r`Một lâm trường trồng 5 ha rừng với cự li 4 m × 2,5 m. Cần đào bao nhiêu hố?`,
      answer: "5000",
      steps: [
        r`Mỗi cây chiếm: $4 \times 2{,}5 = 10$ m².`,
        r`Mật độ: $10\,000 : 10 = 1\,000$ cây/ha.`,
        r`Số hố: $1\,000 \times 5 = 5\,000$ hố.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một xã ở Tây Nguyên chuẩn bị trồng 1,5 ha rừng trên đất dốc, đất khá khô và nghèo dinh dưỡng, cự li 3 m × 2 m.`,
      statements: [
        {
          text: r`Nên trồng vào đầu mùa mưa.`,
          answer: true,
          explain: r`Tây Nguyên có mùa khô kéo dài. Trồng đầu mùa mưa thì cây có cả mùa mưa để bén rễ trước khi vào mùa khô.`,
        },
        {
          text: r`Với điều kiện đất khô, nghèo, nên dùng cây con có bầu hơn là cây con rễ trần.`,
          answer: true,
          explain: r`Bầu đất bảo vệ rễ và giữ ẩm, cây có bầu cho tỉ lệ sống cao hơn ở nơi điều kiện khó khăn.`,
        },
        {
          text: r`Tổng số hố cần đào là 3 000 hố.`,
          answer: false,
          steps: [
            r`Mỗi cây chiếm: $3 \times 2 = 6$ m². Diện tích: 1,5 ha $= 15\,000$ m².`,
            r`Số hố: $15\,000 : 6 = 2\,500$ hố.`,
            r`Không phải 3 000 hố. Phát biểu sai.`,
          ],
        },
        {
          text: r`Trên đất dốc, nên đào hố thẳng hàng theo hướng dốc từ trên xuống dưới.`,
          answer: false,
          explain: r`Hố phải đào theo đường đồng mức, bố trí so le kiểu nanh sấu. Đào theo hướng dốc tạo thành rãnh dẫn nước chảy, làm xói mòn mạnh hơn.`,
        },
      ],
    },
  ],
};
