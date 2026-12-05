// Sinh học 11, chương 4 (Sinh trưởng và phát triển ở sinh vật): Khái quát về sinh trưởng, phát triển và sinh trưởng ở thực vật.
const r = String.raw;

const stTvRings = `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<circle cx="120" cy="125" r="103.5" fill="none" stroke-width="9" opacity="0.3"/>
<g fill="none" stroke-width="1"><circle cx="120" cy="125" r="108"/><circle cx="120" cy="125" r="99"/></g>
<circle cx="120" cy="125" r="91.5" fill="none" stroke-width="1" stroke-dasharray="3 3"/>
<g fill="none" stroke-width="3"><circle cx="120" cy="125" r="22"/><circle cx="120" cy="125" r="40"/><circle cx="120" cy="125" r="56"/><circle cx="120" cy="125" r="70"/><circle cx="120" cy="125" r="81"/><circle cx="120" cy="125" r="89"/></g>
<circle cx="120" cy="125" r="6" stroke="none" opacity="0.35"/>
<g stroke-width="0.8">
<line x1="187" y1="45" x2="246" y2="30"/>
<line x1="203" y1="77" x2="246" y2="66"/>
<line x1="210" y1="109" x2="246" y2="102"/>
<line x1="188" y1="143" x2="246" y2="140"/>
<line x1="172" y1="161" x2="246" y2="176"/>
<line x1="123" y1="130" x2="246" y2="212"/>
</g>
<g stroke="none">
<text x="250" y="34">Bần (vỏ ngoài)</text>
<text x="250" y="70">Libe thứ cấp</text>
<text x="250" y="106">Tầng phát sinh mạch</text>
<text x="250" y="144">Gỗ muộn (màu sẫm)</text>
<text x="250" y="180">Gỗ sớm (màu sáng)</text>
<text x="250" y="216">Ruột</text>
<text x="120" y="246" text-anchor="middle" font-size="11">6 vòng năm</text>
</g>
</svg>`;

export default {
  title: "Khái quát về sinh trưởng, phát triển và sinh trưởng ở thực vật",
  goals: [
    r`Phân biệt được sinh trưởng với phát triển và nêu được mối quan hệ giữa chúng.`,
    r`Trình bày được vị trí, vai trò của các loại mô phân sinh; phân biệt sinh trưởng sơ cấp với sinh trưởng thứ cấp.`,
    r`Đọc được vòng năm trên lát cắt thân gỗ và tính được tốc độ sinh trưởng từ số liệu đo.`,
  ],
  blocks: [
    { type: "heading", text: "Sinh trưởng và phát triển" },
    {
      type: "key",
      title: "Hai khái niệm",
      text: r`Sinh trưởng là sự tăng kích thước và khối lượng của cơ thể do tăng số lượng và kích thước tế bào. Phát triển là toàn bộ các biến đổi diễn ra trong vòng đời của sinh vật, gồm ba quá trình liên quan với nhau: sinh trưởng, phân hoá tế bào và phát sinh hình thái các cơ quan.`,
    },
    {
      type: "list",
      items: [
        r`Sinh trưởng là một phần của phát triển và là cơ sở cho phát triển: cây phải đủ lớn mới ra hoa.`,
        r`Phát triển lại điều chỉnh sinh trưởng: khi cây chuyển sang ra hoa, tạo quả, nhiều cây sinh trưởng chậm lại.`,
        r`Vòng đời (chu kì sống) là khoảng thời gian từ khi cơ thể hình thành đến khi cơ thể đó sinh sản ra thế hệ sau. Tuổi thọ là thời gian sống của một cá thể.`,
      ],
    },
    { type: "heading", text: "Mô phân sinh: nơi cây sinh trưởng" },
    {
      type: "text",
      text: r`Thực vật sinh trưởng suốt đời nhưng chỉ ở những vị trí có mô phân sinh. Mô phân sinh gồm các tế bào chưa phân hoá, còn khả năng phân chia liên tục để tạo tế bào mới.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại mô phân sinh", "Vị trí", "Vai trò"],
        rows: [
          ["Mô phân sinh đỉnh", "Đỉnh chồi (ngọn, chồi nách) và đỉnh rễ", "Làm thân, rễ dài ra (sinh trưởng sơ cấp)"],
          ["Mô phân sinh lóng", "Gốc các lóng ở cây một lá mầm (lúa, ngô, tre)", "Làm lóng dài ra, thân cao lên"],
          ["Mô phân sinh bên", "Tầng phát sinh mạch và tầng sinh bần, xếp thành vòng trong thân, rễ cây hai lá mầm thân gỗ", "Làm thân, rễ to ra (sinh trưởng thứ cấp)"],
        ],
      },
    },
    {
      type: "key",
      title: "Sinh trưởng sơ cấp và thứ cấp",
      text: r`Sinh trưởng sơ cấp làm cây dài ra, do mô phân sinh đỉnh (và mô phân sinh lóng), có ở cả cây một lá mầm và hai lá mầm. Sinh trưởng thứ cấp làm cây to ra theo chiều ngang, do mô phân sinh bên, chủ yếu có ở cây hai lá mầm thân gỗ (và cây hạt trần). Cây một lá mầm như lúa, ngô hầu như không có sinh trưởng thứ cấp.`,
    },
    { type: "heading", text: "Sinh trưởng thứ cấp và vòng năm" },
    {
      type: "list",
      items: [
        r`Tầng phát sinh mạch phân chia tạo gỗ thứ cấp ở phía trong và libe thứ cấp ở phía ngoài. Gỗ tạo ra nhiều hơn libe nên thân to dần chủ yếu nhờ gỗ.`,
        r`Tầng sinh bần ở phía ngoài tạo lớp bần (vỏ ngoài) bảo vệ thân.`,
        r`Ở vùng có mùa rõ rệt, gỗ tạo ra lúc thuận lợi (mùa mưa, mùa xuân) có mạch to, thành mỏng, màu sáng: gỗ sớm. Gỗ tạo ra lúc kém thuận lợi có mạch nhỏ, thành dày, màu sẫm: gỗ muộn.`,
      ],
    },
    {
      type: "figure",
      svg: stTvRings,
      caption: r`Lát cắt ngang thân cây gỗ (sơ đồ). Mỗi vòng năm gồm một lớp gỗ sớm và một lớp gỗ muộn. Tầng phát sinh mạch (vòng nét đứt) nằm giữa gỗ và libe.`,
    },
    {
      type: "key",
      title: "Vòng năm",
      text: r`Một lớp gỗ sớm cộng một lớp gỗ muộn tạo thành một vòng năm, ứng với một năm sinh trưởng. Đếm số vòng năm ở gốc cây cho biết tuổi cây. Vòng rộng là năm cây lớn nhanh (đủ nước, ấm), vòng hẹp là năm điều kiện bất lợi (hạn hán, sâu bệnh).`,
    },
    {
      type: "text",
      text: r`Phần gỗ phía ngoài, màu nhạt, còn vận chuyển nước gọi là dác. Phần gỗ phía trong, màu sẫm, không còn dẫn nước, chủ yếu nâng đỡ cây, gọi là lõi.`,
    },
    {
      type: "example",
      q: r`Người ta đo bề rộng 6 vòng năm ngoài cùng của một cây gỗ (vòng ngoài cùng hình thành năm 2025): năm 2020: 4,2 mm; 2021: 4,0 mm; 2022: 1,3 mm; 2023: 3,8 mm; 2024: 4,1 mm; 2025: 3,9 mm. Năm nào có thể đã xảy ra hạn hán? Trong 6 năm này, đường kính thân tăng trung bình bao nhiêu mm mỗi năm?`,
      steps: [
        r`Vòng năm 2022 hẹp hơn hẳn các năm khác (1,3 mm so với khoảng 4 mm): năm đó cây sinh trưởng kém, có thể do hạn hán.`,
        r`Tổng bề rộng 6 vòng: $4{,}2 + 4{,}0 + 1{,}3 + 3{,}8 + 4{,}1 + 3{,}9 = 21{,}3$ mm.`,
        r`Bán kính tăng trung bình $21{,}3 : 6 = 3{,}55$ mm/năm.`,
        r`Mỗi vòng năm làm dày thêm cả hai phía của thân, nên đường kính tăng gấp đôi bán kính: $2 \cdot 3{,}55 = 7{,}1$ mm/năm.`,
        r`Vậy năm 2022 có thể bị hạn; đường kính thân tăng trung bình khoảng $7{,}1$ mm mỗi năm.`,
      ],
    },
    { type: "heading", text: "Các nhân tố ảnh hưởng đến sinh trưởng ở thực vật" },
    {
      type: "table",
      table: {
        head: ["Nhóm nhân tố", "Ví dụ và ảnh hưởng"],
        rows: [
          ["Bên trong", "Đặc điểm di truyền của loài, giống (cây tre lớn nhanh, cây lim lớn chậm); hormone thực vật"],
          ["Nhiệt độ", "Mỗi loài có nhiệt độ tối thiểu, tối ưu và tối đa cho sinh trưởng"],
          ["Nước", "Cần cho tế bào dãn dài; thiếu nước cây chậm lớn, vòng năm hẹp"],
          ["Ánh sáng", "Cung cấp năng lượng cho quang hợp; cây mọc trong tối thân vươn dài, yếu, lá vàng"],
          ["Dinh dưỡng khoáng", "Thiếu nitrogen, phosphorus... cây còi cọc"],
        ],
      },
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Sinh trưởng và phát triển không phải hai quá trình tách rời: sinh trưởng nằm trong phát triển.`,
        r`Cây một lá mầm cao lên nhờ mô phân sinh đỉnh và mô phân sinh lóng, nhưng hầu như không to ra nhờ tầng phát sinh mạch.`,
        r`Tầng phát sinh mạch tạo gỗ ở phía trong, libe ở phía ngoài, không phải ngược lại.`,
        r`Vòng năm rõ ở vùng có mùa rõ rệt. Cây ở vùng nhiệt đới ẩm quanh năm có thể có vòng năm mờ, đếm không chính xác.`,
        r`Một vòng năm làm bán kính tăng bằng bề rộng vòng đó, còn đường kính tăng gấp đôi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thân cây xoài to ra theo chiều ngang chủ yếu nhờ hoạt động của`,
      options: [r`mô phân sinh đỉnh thân.`, r`mô phân sinh lóng.`, r`tầng phát sinh mạch.`, r`mô phân sinh đỉnh rễ.`],
      answer: 2,
      explain: r`Xoài là cây hai lá mầm thân gỗ. Tầng phát sinh mạch (mô phân sinh bên) tạo gỗ và libe thứ cấp làm thân to ra. Mô phân sinh đỉnh và mô phân sinh lóng làm cây dài ra.`,
    },
    {
      kind: "choice",
      q: r`Trong một vòng năm, lớp gỗ muộn khác lớp gỗ sớm ở chỗ`,
      options: [
        r`mạch gỗ nhỏ, thành tế bào dày, màu sẫm hơn.`,
        r`mạch gỗ to, thành tế bào mỏng, màu sáng hơn.`,
        r`do tầng sinh bần tạo ra.`,
        r`nằm ở phía ngoài tầng phát sinh mạch.`,
      ],
      answer: 0,
      explain: r`Gỗ muộn hình thành lúc điều kiện kém thuận lợi, tế bào nhỏ, thành dày nên màu sẫm. Cả gỗ sớm và gỗ muộn đều do tầng phát sinh mạch tạo ra về phía trong.`,
    },
    {
      kind: "tf",
      q: r`Đo chiều cao trung bình của một ruộng ngô sau khi gieo: ngày 10: 12 cm; ngày 30: 48 cm; ngày 50: 128 cm; ngày 70: 190 cm; ngày 90: 198 cm.`,
      statements: [
        {
          text: r`Tốc độ sinh trưởng trung bình từ ngày 10 đến ngày 30 là $1{,}8$ cm/ngày.`,
          answer: true,
          explain: r`$(48 - 12) : 20 = 36 : 20 = 1{,}8$ cm/ngày.`,
        },
        {
          text: r`Cây ngô lớn nhanh nhất trong khoảng từ ngày 50 đến ngày 70.`,
          answer: false,
          steps: [
            r`Ngày 30 - 50: $(128 - 48) : 20 = 4$ cm/ngày.`,
            r`Ngày 50 - 70: $(190 - 128) : 20 = 3{,}1$ cm/ngày.`,
            r`Nhanh nhất là khoảng ngày 30 - 50, không phải ngày 50 - 70.`,
          ],
        },
        {
          text: r`Từ ngày 70 đến ngày 90 tốc độ tăng chiều cao giảm mạnh, chỉ còn $0{,}4$ cm/ngày.`,
          answer: true,
          explain: r`$(198 - 190) : 20 = 0{,}4$ cm/ngày. Lúc này cây chuyển sang trổ cờ, tạo bắp nên sinh trưởng chiều cao chậm lại.`,
        },
        {
          text: r`Ngô tăng chiều cao chủ yếu nhờ tầng phát sinh mạch.`,
          answer: false,
          explain: r`Ngô là cây một lá mầm, cao lên nhờ mô phân sinh đỉnh và mô phân sinh lóng; ngô hầu như không có tầng phát sinh mạch hoạt động.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cây gỗ bị đốn có đường kính phần gỗ ở gốc là 42 cm. Giả sử các vòng năm có bề rộng trung bình 3,5 mm và bỏ qua phần ruột. Cây khoảng bao nhiêu tuổi? (Làm tròn đến hàng đơn vị.)`,
      answer: "60",
      steps: [
        r`Bán kính phần gỗ $= 42 : 2 = 21$ cm $= 210$ mm.`,
        r`Mỗi vòng năm làm bán kính tăng $3{,}5$ mm.`,
        r`Số vòng năm $= 210 : 3{,}5 = 60$.`,
        r`Mỗi vòng ứng với một năm, nên cây khoảng $60$ tuổi.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cắt ngang thân cây lúa và thân cây bưởi cùng 1 năm tuổi. Nhận xét nào đúng?`,
      options: [
        r`Cả hai đều có vòng năm rõ.`,
        r`Thân lúa có tầng phát sinh mạch, thân bưởi thì không.`,
        r`Cả hai cây đều chỉ có sinh trưởng sơ cấp.`,
        r`Thân bưởi có sinh trưởng thứ cấp, thân lúa hầu như không có.`,
      ],
      answer: 3,
      explain: r`Bưởi là cây hai lá mầm thân gỗ, có tầng phát sinh mạch nên thân to ra (sinh trưởng thứ cấp). Lúa là cây một lá mầm, chỉ dài ra nhờ mô phân sinh đỉnh và mô phân sinh lóng, không có vòng năm.`,
    },
  ],
};
