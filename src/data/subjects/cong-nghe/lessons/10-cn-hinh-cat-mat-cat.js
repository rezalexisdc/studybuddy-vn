// Công nghệ 10 (Công nghiệp), chương 2: Hình cắt và mặt cắt.
// Hình vẽ: khối dài 80, rộng 40, cao 30, có lỗ thẳng đứng Ø20 ở giữa. Toạ độ đã kiểm tra bằng script.
const r = String.raw;

const SECTION = r`<svg viewBox="0 0 330 212" xmlns="http://www.w3.org/2000/svg" font-size="12">
<text x="110" y="20" fill="currentColor" text-anchor="middle" font-weight="bold">A – A</text>
<line x1="30" y1="37" x2="37" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="30" y1="44" x2="44" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="30" y1="51" x2="51" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="30" y1="58" x2="58" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="30" y1="65" x2="65" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="30" y1="72" x2="72" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="30" y1="79" x2="79" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="30" y1="86" x2="86" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="33" y1="90" x2="90" y2="33" stroke="currentColor" stroke-width="0.8"/><line x1="40" y1="90" x2="90" y2="40" stroke="currentColor" stroke-width="0.8"/><line x1="47" y1="90" x2="90" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="54" y1="90" x2="90" y2="54" stroke="currentColor" stroke-width="0.8"/><line x1="61" y1="90" x2="90" y2="61" stroke="currentColor" stroke-width="0.8"/><line x1="68" y1="90" x2="90" y2="68" stroke="currentColor" stroke-width="0.8"/><line x1="75" y1="90" x2="90" y2="75" stroke="currentColor" stroke-width="0.8"/><line x1="82" y1="90" x2="90" y2="82" stroke="currentColor" stroke-width="0.8"/><line x1="89" y1="90" x2="90" y2="89" stroke="currentColor" stroke-width="0.8"/>
<line x1="130" y1="37" x2="137" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="130" y1="44" x2="144" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="130" y1="51" x2="151" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="130" y1="58" x2="158" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="130" y1="65" x2="165" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="130" y1="72" x2="172" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="130" y1="79" x2="179" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="130" y1="86" x2="186" y2="30" stroke="currentColor" stroke-width="0.8"/><line x1="133" y1="90" x2="190" y2="33" stroke="currentColor" stroke-width="0.8"/><line x1="140" y1="90" x2="190" y2="40" stroke="currentColor" stroke-width="0.8"/><line x1="147" y1="90" x2="190" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="154" y1="90" x2="190" y2="54" stroke="currentColor" stroke-width="0.8"/><line x1="161" y1="90" x2="190" y2="61" stroke="currentColor" stroke-width="0.8"/><line x1="168" y1="90" x2="190" y2="68" stroke="currentColor" stroke-width="0.8"/><line x1="175" y1="90" x2="190" y2="75" stroke="currentColor" stroke-width="0.8"/><line x1="182" y1="90" x2="190" y2="82" stroke="currentColor" stroke-width="0.8"/><line x1="189" y1="90" x2="190" y2="89" stroke="currentColor" stroke-width="0.8"/>
<polygon points="30,30 190,30 190,90 30,90" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<line x1="90" y1="30" x2="90" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="130" y1="30" x2="130" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="110" y1="26" x2="110" y2="94" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<polygon points="30,120 190,120 190,200 30,200" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<circle cx="110" cy="160" r="20" stroke="currentColor" fill="none" stroke-width="2"/>
<line x1="82" y1="160" x2="138" y2="160" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<line x1="110" y1="132" x2="110" y2="188" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<line x1="16" y1="160" x2="26" y2="160" stroke="currentColor" stroke-width="2.5"/>
<line x1="194" y1="160" x2="204" y2="160" stroke="currentColor" stroke-width="2.5"/>
<line x1="21" y1="160" x2="21" y2="146" stroke="currentColor" stroke-width="1"/>
<polygon points="21,144 23.5,151.0 18.5,151.0" fill="currentColor"/>
<text x="21" y="138" fill="currentColor" text-anchor="middle">A</text>
<line x1="199" y1="160" x2="199" y2="146" stroke="currentColor" stroke-width="1"/>
<polygon points="199,144 201.5,151.0 196.5,151.0" fill="currentColor"/>
<text x="199" y="138" fill="currentColor" text-anchor="middle">A</text>
<text x="220" y="64" fill="currentColor">hình cắt</text>
<text x="220" y="164" fill="currentColor">hình chiếu bằng</text>
</svg>`;

export default {
  title: "Hình cắt và mặt cắt",
  goals: [
    r`Phân biệt được hình cắt và mặt cắt.`,
    r`Nêu được đặc điểm và công dụng của hình cắt toàn bộ, hình cắt một nửa, hình cắt cục bộ, mặt cắt chập và mặt cắt rời.`,
    r`Đọc được kí hiệu mặt phẳng cắt và kí hiệu vật liệu (đường gạch gạch) trên bản vẽ.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải dùng hình cắt?" },
    {
      type: "text",
      text: r`Với vật có lỗ, rãnh hay khoang rỗng bên trong, hình chiếu thông thường phải vẽ rất nhiều nét đứt cho các cạnh khuất. Bản vẽ khi đó rối và khó đọc. Người ta tưởng tượng dùng một mặt phẳng cắt vật ra, bỏ phần ở giữa người quan sát và mặt phẳng cắt, rồi chiếu phần còn lại. Các cạnh bên trong khi ấy trở thành cạnh thấy và được vẽ bằng nét liền.`,
    },
    {
      type: "key",
      title: "Hình cắt và mặt cắt",
      text: r`Mặt cắt là hình biểu diễn phần vật thể nằm ngay trên mặt phẳng cắt (chỗ "vết cắt"). Hình cắt là hình biểu diễn mặt cắt cùng với các đường bao của phần vật thể ở phía sau mặt phẳng cắt. Phần tiếp xúc với mặt phẳng cắt luôn được kẻ kí hiệu vật liệu.`,
    },
    {
      type: "list",
      items: [
        r`Kí hiệu vật liệu kim loại là các đường gạch gạch bằng nét liền mảnh, song song, cách đều, thường nghiêng $45^\circ$ so với đường bao hoặc trục của hình.`,
        r`Vị trí mặt phẳng cắt được chỉ trên một hình chiếu khác bằng nét cắt (hai nét liền đậm ngắn ở hai đầu), mũi tên chỉ hướng nhìn và chữ cái in hoa, ví dụ A.`,
        r`Phía trên hình cắt ghi tên tương ứng, ví dụ "A – A".`,
      ],
    },
    { type: "figure", svg: SECTION, caption: "Khối có lỗ thẳng đứng. Mặt phẳng cắt A đi qua tâm lỗ; hình cắt A – A thay cho hình chiếu đứng." },
    {
      type: "text",
      text: r`Trên hình cắt A – A, hai thành của lỗ là cạnh thấy nên vẽ nét liền đậm. Phần vật liệu bị cắt nằm hai bên lỗ được kẻ gạch gạch. Khoảng giữa hai thành là lỗ rỗng nên không kẻ gạch.`,
    },

    { type: "heading", text: "Các loại hình cắt" },
    {
      type: "table",
      table: {
        head: ["Loại", "Cách cắt", "Dùng khi", "Đường giới hạn"],
        rows: [
          ["Hình cắt toàn bộ", "Dùng một mặt phẳng cắt toàn bộ vật thể", "Cần thấy toàn bộ cấu tạo bên trong", "Không có"],
          ["Hình cắt một nửa", "Một nửa vẽ hình cắt, một nửa vẽ hình chiếu, ghép lại", "Vật thể đối xứng, cần thấy cả bên trong lẫn bên ngoài", "Trục đối xứng, nét gạch chấm mảnh"],
          ["Hình cắt cục bộ", "Chỉ cắt một phần nhỏ của vật thể", "Chỉ cần thấy một chi tiết bên trong như một lỗ, một rãnh", "Nét lượn sóng"],
        ],
      },
    },

    { type: "heading", text: "Các loại mặt cắt" },
    {
      type: "table",
      table: {
        head: ["Loại", "Vị trí vẽ", "Đường bao mặt cắt"],
        rows: [
          ["Mặt cắt chập", "Vẽ ngay trên hình chiếu, chồng lên chỗ bị cắt", "Nét liền mảnh"],
          ["Mặt cắt rời", "Vẽ ngoài hình chiếu, gần vị trí cắt, nối với nhau bằng nét gạch chấm mảnh", "Nét liền đậm"],
        ],
      },
    },
    {
      type: "text",
      text: r`Mặt cắt thường dùng để biểu diễn tiết diện của thanh, trục, tay quay: ví dụ chỗ trục có rãnh then, hay tiết diện chữ I của một thanh dầm. Mặt cắt chập dùng khi hình dạng mặt cắt đơn giản và không làm rối hình chiếu; nếu không thì dùng mặt cắt rời.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Một ống trụ rỗng đối xứng, mặt ngoài có gờ, bên trong có lỗ bậc. Nên dùng loại hình cắt nào cho hình chiếu đứng, và vẽ ra sao?`,
      steps: [
        r`Vật đối xứng qua trục, cần thấy cả hình dạng bên ngoài (gờ) lẫn bên trong (lỗ bậc).`,
        r`Hình cắt toàn bộ cho thấy bên trong nhưng làm mất hình dạng bên ngoài. Hình chiếu thường thì bên trong toàn nét đứt.`,
        r`Chọn hình cắt một nửa: nửa này vẽ hình cắt có gạch gạch, nửa kia vẽ hình chiếu bên ngoài.`,
        r`Hai nửa ngăn cách bằng trục đối xứng vẽ nét gạch chấm mảnh, không vẽ nét liền đậm.`,
        r`Kết luận: dùng hình cắt một nửa, đường phân cách là trục đối xứng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hình cắt cục bộ được giới hạn với phần hình chiếu bằng nét gì?`,
      options: [r`Nét lượn sóng.`, r`Nét gạch chấm mảnh.`, r`Nét liền đậm.`, r`Nét đứt mảnh.`],
      answer: 0,
      explain: r`Hình cắt cục bộ chỉ cắt một phần nhỏ, ranh giới vẽ bằng nét lượn sóng. Nét gạch chấm mảnh là ranh giới của hình cắt một nửa.`,
    },
    {
      kind: "choice",
      q: r`Đường bao của mặt cắt rời được vẽ bằng`,
      options: [r`nét liền mảnh.`, r`nét đứt mảnh.`, r`nét lượn sóng.`, r`nét liền đậm.`],
      answer: 3,
      explain: r`Mặt cắt rời vẽ ngoài hình chiếu nên đường bao vẽ bằng nét liền đậm. Mặt cắt chập vẽ chồng lên hình chiếu nên đường bao dùng nét liền mảnh.`,
    },
    {
      kind: "choice",
      q: r`Điểm khác nhau giữa hình cắt và mặt cắt là`,
      options: [
        r`mặt cắt có kẻ gạch gạch, hình cắt thì không.`,
        r`hình cắt biểu diễn cả phần vật thể phía sau mặt phẳng cắt, mặt cắt chỉ biểu diễn phần nằm trên mặt phẳng cắt.`,
        r`hình cắt chỉ dùng cho vật không có lỗ.`,
        r`mặt cắt luôn lớn hơn hình cắt.`,
      ],
      answer: 1,
      explain: r`Cả hai đều kẻ gạch gạch ở phần tiếp xúc với mặt phẳng cắt. Hình cắt có thêm các đường bao phía sau mặt phẳng cắt, còn mặt cắt chỉ có "vết cắt".`,
    },
    {
      kind: "tf",
      q: r`Quan sát hình cắt A – A của khối có lỗ thẳng đứng trong bài.`,
      statements: [
        {
          text: r`Mặt phẳng cắt A đi qua tâm lỗ.`,
          answer: true,
          explain: r`Trên hình chiếu bằng, nét cắt và mũi tên A nằm trên đường tâm nằm ngang của lỗ.`,
        },
        {
          text: r`Phần lỗ rỗng giữa hai thành cũng được kẻ gạch gạch.`,
          answer: false,
          explain: r`Chỉ phần vật liệu tiếp xúc với mặt phẳng cắt mới kẻ gạch. Lỗ là khoảng rỗng nên để trống.`,
        },
        {
          text: r`Hai thành lỗ trên hình cắt vẽ bằng nét đứt vì nằm bên trong vật.`,
          answer: false,
          explain: r`Sau khi cắt, thành lỗ trở thành cạnh thấy nên vẽ nét liền đậm. Đây chính là lợi ích của hình cắt.`,
        },
        {
          text: r`Đường gạch gạch được vẽ bằng nét liền mảnh, nghiêng $45^\circ$.`,
          answer: true,
          explain: r`Đây là kí hiệu vật liệu kim loại trên mặt cắt.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một vật thể đối xứng, cần thể hiện cả hình dạng bên ngoài và cấu tạo bên trong trên cùng một hình biểu diễn. Nên dùng`,
      options: [r`hình cắt toàn bộ.`, r`mặt cắt chập.`, r`hình cắt một nửa.`, r`hình cắt cục bộ.`],
      answer: 2,
      explain: r`Hình cắt một nửa ghép nửa hình cắt với nửa hình chiếu, chỉ dùng được cho vật đối xứng, và cho thấy cả trong lẫn ngoài.`,
    },
  ],
};
