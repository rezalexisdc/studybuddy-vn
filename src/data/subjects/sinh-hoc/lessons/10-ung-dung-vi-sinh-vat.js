// Sinh học 10, chương 6 (Sinh học vi sinh vật): Vai trò và ứng dụng của vi sinh vật.
const r = String.raw;

const udCycle = `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="ud-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="115" y="8" width="170" height="44" rx="6"/><rect x="272" y="92" width="124" height="44" rx="6"/><rect x="115" y="178" width="170" height="44" rx="6"/><rect x="4" y="92" width="124" height="44" rx="6"/></g>
<g fill="none" stroke-width="1.4" marker-end="url(#ud-arrow)"><path d="M287 34 Q326 42 332 88"/><path d="M330 138 Q322 184 289 196"/><path d="M113 198 Q76 186 68 140"/><path d="M68 90 Q76 42 111 32"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="200" y="27">Sinh vật sản xuất</text><text x="334" y="111">Sinh vật tiêu thụ</text><text x="200" y="197">Xác, chất thải</text><text x="66" y="111">Chất vô cơ</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="200" y="43">thực vật, vi tảo, vi khuẩn lam</text><text x="334" y="127">động vật</text><text x="200" y="213">bị vi sinh vật phân giải</text><text x="66" y="127">CO₂, muối khoáng</text>
<text x="200" y="98">Vi sinh vật phân giải</text><text x="200" y="113">trả lại chất vô cơ</text><text x="200" y="128">cho cây dùng lại</text></g>
</svg>`;

export default {
  title: "Vai trò và ứng dụng của vi sinh vật",
  goals: [
    r`Trình bày được vai trò của vi sinh vật trong tự nhiên và đối với con người.`,
    r`Nêu được các ứng dụng của vi sinh vật trong nông nghiệp, thực phẩm, y dược và xử lí môi trường, giải thích được cơ sở khoa học của chúng.`,
    r`Phân tích được số liệu thí nghiệm đơn giản về ứng dụng vi sinh vật và kể được một số ngành nghề liên quan.`,
  ],
  blocks: [
    { type: "heading", text: "Vai trò của vi sinh vật trong tự nhiên" },
    {
      type: "text",
      text: r`Nếu không có vi sinh vật, lá rụng, xác động vật và chất thải sẽ chất đống mãi mà không mục. Cây cối dần thiếu khoáng và $\mathrm{CO_2}$, sự sống trên Trái Đất sẽ khó duy trì.`,
    },
    {
      type: "figure",
      svg: udCycle,
      caption: r`Vi sinh vật phân giải xác và chất thải thành chất vô cơ, khép kín vòng tuần hoàn vật chất trong tự nhiên.`,
    },
    {
      type: "list",
      items: [
        r`Phân giải: biến xác sinh vật, chất thải thành chất vô cơ ($\mathrm{CO_2}$, muối khoáng), trả lại cho cây.`,
        r`Sản xuất: vi tảo và vi khuẩn lam quang hợp, tạo chất hữu cơ và oxygen, là thức ăn khởi đầu của nhiều chuỗi thức ăn dưới nước.`,
        r`Cố định nitrogen: vi khuẩn nốt sần ở rễ cây họ Đậu, một số vi khuẩn lam biến $\mathrm{N_2}$ trong không khí thành dạng cây hấp thụ được.`,
        r`Cộng sinh: vi sinh vật trong dạ cỏ trâu, bò phân giải cellulose; vi khuẩn trong ruột người giúp tiêu hoá và tổng hợp một số vitamin (như vitamin K).`,
      ],
    },
    {
      type: "text",
      text: r`Bên cạnh đó, một số vi sinh vật gây bệnh cho người, động vật, thực vật, làm hỏng thực phẩm và đồ vật. Hiểu vi sinh vật giúp ta tận dụng loài có lợi và phòng chống loài có hại.`,
    },
    { type: "heading", text: "Ứng dụng của vi sinh vật" },
    {
      type: "table",
      table: {
        head: ["Lĩnh vực", "Ứng dụng", "Cơ sở khoa học"],
        rows: [
          ["Nông nghiệp", "Phân bón vi sinh; thuốc trừ sâu sinh học (vi khuẩn Bt, nấm xanh, nấm bạch cương); ủ chua thức ăn chăn nuôi", "Vi khuẩn cố định nitrogen, phân giải lân; vi sinh vật gây bệnh đặc hiệu cho sâu hại; lên men lactic"],
          ["Thực phẩm", "Sữa chua, dưa muối, nước mắm, tương, rượu, bia, giấm, bánh mì", "Lên men lactic, lên men rượu, phân giải protein, vi khuẩn acetic biến ethanol thành acetic acid"],
          ["Y dược", "Kháng sinh, vaccine, insulin, men vi sinh (probiotic)", "Vi sinh vật tổng hợp chất kháng khuẩn; vi khuẩn mang gene người sản xuất protein"],
          ["Môi trường", "Xử lí nước thải, rác hữu cơ, dầu tràn; sản xuất khí sinh học (biogas)", "Phân giải chất hữu cơ; vi khuẩn cổ sinh methane khi không có oxygen"],
          ["Công nghiệp", "Enzyme cho bột giặt, chế biến thực phẩm; ethanol sinh học", "Vi sinh vật tổng hợp và tiết enzyme với lượng lớn"],
        ],
      },
    },
    {
      type: "key",
      title: "Thuốc kháng sinh đầu tiên",
      text: r`Năm 1928, Alexander Fleming nhận thấy quanh khuẩn lạc nấm mốc Penicillium mọc nhầm trên đĩa nuôi tụ cầu khuẩn có một vùng vi khuẩn không mọc được. Chất do nấm tiết ra, penicillin, trở thành kháng sinh đầu tiên được dùng rộng rãi, cứu sống hàng triệu người.`,
    },
    {
      type: "example",
      q: r`So với thuốc trừ sâu hoá học, chế phẩm vi khuẩn Bt (vi khuẩn tạo protein tinh thể độc với ấu trùng một số loài sâu) có những ưu điểm gì? Giải thích.`,
      steps: [
        r`Protein độc của Bt chỉ được hoạt hoá trong ruột (môi trường kiềm) của ấu trùng một số loài côn trùng: diệt sâu hại mà ít ảnh hưởng đến người, gia súc và thiên địch.`,
        r`Chế phẩm là protein và tế bào vi khuẩn, dễ bị phân huỷ: không tồn dư lâu trên nông sản và trong đất.`,
        r`Không làm ô nhiễm nguồn nước như nhiều hoá chất bảo vệ thực vật.`,
        r`Nhược điểm: tác dụng chậm hơn, phụ thuộc thời tiết. Vậy Bt an toàn, đặc hiệu và thân thiện môi trường hơn.`,
      ],
    },
    {
      type: "example",
      q: r`Một bể xử lí nước thải dùng vi sinh vật. Nước thải vào bể có chỉ số BOD (lượng oxygen vi sinh vật cần để phân giải chất hữu cơ) là $250$ mg/L, nước ra còn $40$ mg/L. Tính hiệu suất xử lí BOD.`,
      steps: [
        r`Lượng BOD đã giảm: $250 - 40 = 210$ mg/L.`,
        r`Hiệu suất $= \dfrac{210}{250} \cdot 100\% = 84\%$.`,
        r`Vậy vi sinh vật trong bể đã loại bỏ $84\%$ chất hữu cơ (tính theo BOD).`,
      ],
    },
    { type: "heading", text: "Ngành nghề liên quan" },
    {
      type: "text",
      text: r`Vi sinh vật học là nền tảng của nhiều ngành: công nghệ sinh học, công nghệ thực phẩm, dược học, y học (xét nghiệm vi sinh), nông nghiệp (bảo vệ thực vật, phân bón), kĩ thuật môi trường. Người làm nghề cần nắm vững kĩ thuật vô trùng, nuôi cấy và tuân thủ an toàn sinh học.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`"Vi sinh vật" không đồng nghĩa với "vi trùng gây bệnh": phần lớn vi sinh vật vô hại hoặc có lợi.`,
        r`Kháng sinh diệt vi khuẩn, không diệt được virus. Uống kháng sinh khi bị cảm cúm do virus là vô ích và có hại.`,
        r`Làm giấm dùng vi khuẩn acetic, cần oxygen; làm rượu dùng nấm men, lên men không cần oxygen. Rượu để hở lâu ngày bị chua là do vi khuẩn acetic.`,
        r`Biogas là khí methane do vi khuẩn cổ tạo ra trong điều kiện không có oxygen, không phải do nấm men.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chế phẩm Bt dùng để diệt sâu hại cây trồng chứa`,
      options: [
        r`virus gây bệnh cho người.`,
        r`vi khuẩn tạo protein độc đối với ấu trùng một số loài côn trùng.`,
        r`nấm men lên men rượu.`,
        r`vi khuẩn cố định nitrogen.`,
      ],
      answer: 1,
      explain: r`Bt là vi khuẩn Bacillus thuringiensis, tạo protein tinh thể độc với ấu trùng một số loài côn trùng; protein này hầu như không độc với người và động vật có xương sống.`,
    },
    {
      kind: "choice",
      q: r`Vai trò nào của vi sinh vật giúp khép kín vòng tuần hoàn vật chất trong tự nhiên?`,
      options: [
        r`Phân giải xác sinh vật và chất thải thành chất vô cơ.`,
        r`Gây bệnh cho động vật và thực vật.`,
        r`Làm hỏng thực phẩm.`,
        r`Tạo nội bào tử chịu nhiệt.`,
      ],
      answer: 0,
      explain: r`Vi sinh vật phân giải chất hữu cơ thành $\mathrm{CO_2}$, muối khoáng; sinh vật sản xuất dùng lại chúng để tổng hợp chất hữu cơ. Nhờ đó vật chất được quay vòng.`,
    },
    {
      kind: "choice",
      q: r`Penicillin, kháng sinh đầu tiên được dùng rộng rãi, được tạo ra bởi`,
      options: [r`vi khuẩn lactic.`, r`nấm men bia.`, r`virus kí sinh vi khuẩn.`, r`nấm mốc Penicillium.`],
      answer: 3,
      explain: r`Penicillin do nấm mốc Penicillium tiết ra. Fleming phát hiện tác dụng diệt khuẩn của nó năm 1928.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh trộn sữa tươi với một ít sữa chua làm "men", chia vào 4 hũ, ủ ở 4 nhiệt độ khác nhau. Sau 6 giờ đo pH: hũ $4\,^\circ\mathrm{C}$: $6{,}5$; hũ $25\,^\circ\mathrm{C}$: $5{,}8$; hũ $42\,^\circ\mathrm{C}$: $4{,}4$; hũ $60\,^\circ\mathrm{C}$: $6{,}5$. Biết sữa tươi ban đầu có pH $6{,}6$.`,
      statements: [
        {
          text: r`Ở $60\,^\circ\mathrm{C}$, vi khuẩn lactic sinh trưởng mạnh nhất.`,
          answer: false,
          explain: r`Hũ $60\,^\circ\mathrm{C}$ gần như không giảm pH: vi khuẩn lactic bị ức chế hoặc chết ở nhiệt độ này.`,
        },
        {
          text: r`Trong bốn nhiệt độ thử, $42\,^\circ\mathrm{C}$ thích hợp nhất cho việc làm sữa chua.`,
          answer: true,
          explain: r`pH giảm mạnh nhất (từ $6{,}6$ xuống $4{,}4$) ở $42\,^\circ\mathrm{C}$, chứng tỏ vi khuẩn lactic lên men mạnh nhất.`,
        },
        {
          text: r`pH giảm chủ yếu do khí $\mathrm{CO_2}$ hoà tan vào sữa.`,
          answer: false,
          explain: r`Vi khuẩn lactic biến đường lactose thành lactic acid; acid này làm pH giảm. Lên men lactic đồng hình không tạo $\mathrm{CO_2}$.`,
        },
        {
          text: r`Cất sữa chua đã làm xong vào tủ lạnh giúp làm chậm việc sữa chua bị chua thêm.`,
          answer: true,
          explain: r`Hũ $4\,^\circ\mathrm{C}$ cho thấy ở nhiệt độ thấp vi khuẩn lactic hoạt động rất chậm, nên sữa chua giữ được vị lâu hơn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Nước thải của một xưởng chế biến thực phẩm có chỉ số COD (phản ánh lượng chất hữu cơ gây ô nhiễm) là $1200$ mg/L. Sau khi qua hệ thống xử lí bằng vi sinh vật, COD còn $180$ mg/L. Hiệu suất xử lí COD là bao nhiêu phần trăm?`,
      answer: "85",
      steps: [
        r`COD đã giảm: $1200 - 180 = 1020$ mg/L.`,
        r`Hiệu suất $= \dfrac{1020}{1200} \cdot 100\% = 85\%$.`,
      ],
    },
  ],
};
