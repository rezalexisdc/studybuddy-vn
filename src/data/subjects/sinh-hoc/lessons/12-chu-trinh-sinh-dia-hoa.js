// Sinh học 12, chương 7 (Quần xã sinh vật và hệ sinh thái): Chu trình sinh địa hoá và sinh quyển.
const r = String.raw;

const nitrogen = `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="na" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.2"><rect x="140" y="8" width="120" height="30" rx="6"/><rect x="10" y="100" width="110" height="30" rx="6"/><rect x="280" y="100" width="110" height="30" rx="6"/><rect x="140" y="190" width="120" height="30" rx="6"/></g>
<g stroke="none" text-anchor="middle"><text x="200" y="28">N₂ khí quyển</text><text x="65" y="120">Thực vật, động vật</text><text x="335" y="120">NH₄⁺ trong đất</text><text x="200" y="210">NO₃⁻ trong đất</text></g>
<g stroke-width="1.3" fill="none" marker-end="url(#na)">
<path d="M262 30 Q330 50 335 96"/>
<path d="M122 124 Q200 150 276 124"/>
<path d="M335 134 Q330 190 264 204"/>
<path d="M140 204 Q70 190 65 134"/>
<path d="M150 190 Q110 110 175 42"/>
</g>
<g stroke="none" font-size="11" text-anchor="middle">
<text x="352" y="62">cố định đạm</text>
<text x="222" y="162">phân giải xác (amon hoá)</text>
<text x="350" y="178">nitrate hoá</text>
<text x="66" y="180">rễ hấp thụ</text>
<text x="96" y="82">phản nitrate hoá</text>
</g>
</svg>`;

export default {
  title: "Chu trình sinh địa hoá và sinh quyển",
  goals: [
    r`Nêu được khái niệm chu trình sinh địa hoá và mô tả được chu trình carbon, nitrogen, nước.`,
    r`Giải thích được vai trò của vi sinh vật và tác động của con người lên các chu trình (hiệu ứng nhà kính, phú dưỡng).`,
    r`Nêu được khái niệm sinh quyển và các khu sinh học chính trên Trái Đất.`,
  ],
  blocks: [
    { type: "heading", text: "Chu trình sinh địa hoá" },
    {
      type: "key",
      title: "Chu trình sinh địa hoá",
      text: r`Chu trình sinh địa hoá là sự trao đổi liên tục các nguyên tố hoá học giữa môi trường và quần xã sinh vật: sinh vật lấy chất từ môi trường, chuyển qua chuỗi thức ăn, rồi trả lại môi trường nhờ hô hấp, bài tiết và phân giải. Một chu trình gồm: tổng hợp chất, tuần hoàn trong tự nhiên, phân giải và lắng đọng một phần.`,
    },
    { type: "heading", text: "Chu trình carbon" },
    {
      type: "list",
      items: [
        r`Thực vật, tảo lấy $\mathrm{CO_2}$ từ khí quyển (hoặc nước) qua quang hợp để tạo chất hữu cơ; carbon đi qua chuỗi thức ăn.`,
        r`$\mathrm{CO_2}$ trở lại khí quyển qua hô hấp của sinh vật, phân giải xác, đốt nhiên liệu và cháy rừng.`,
        r`Một phần carbon lắng đọng lâu dài trong than đá, dầu mỏ, đá vôi, không quay vòng ngay.`,
        r`Con người đốt nhiên liệu hoá thạch và phá rừng làm $\mathrm{CO_2}$ trong khí quyển tăng, làm tăng hiệu ứng nhà kính và Trái Đất nóng lên.`,
      ],
    },
    { type: "heading", text: "Chu trình nitrogen" },
    {
      type: "text",
      text: r`Khí quyển chứa khoảng $78\%$ $\mathrm{N_2}$, nhưng thực vật không dùng trực tiếp được. Thực vật hấp thụ nitrogen ở dạng $\mathrm{NH_4^+}$ và $\mathrm{NO_3^-}$. Vi sinh vật đóng vai trò chính trong chu trình này.`,
    },
    {
      type: "figure",
      svg: nitrogen,
      caption: r`Chu trình nitrogen rút gọn. Cố định đạm: vi khuẩn như Rhizobium (cộng sinh ở nốt sần cây họ Đậu) và vi khuẩn lam. Phản nitrate hoá trả $\mathrm{N_2}$ về khí quyển.`,
    },
    {
      type: "table",
      table: {
        head: ["Quá trình", "Biến đổi", "Do ai thực hiện"],
        rows: [
          ["Cố định đạm", r`$\mathrm{N_2} \to \mathrm{NH_4^+}$`, "Vi khuẩn cố định đạm (tự do hoặc cộng sinh), vi khuẩn lam; ngoài ra sấm sét và công nghiệp phân bón"],
          ["Amon hoá", r`Chất hữu cơ $\to \mathrm{NH_4^+}$`, "Vi khuẩn, nấm phân giải"],
          ["Nitrate hoá", r`$\mathrm{NH_4^+} \to \mathrm{NO_2^-} \to \mathrm{NO_3^-}$`, r`Vi khuẩn nitrate hoá (cần $\mathrm{O_2}$)`],
          ["Phản nitrate hoá", r`$\mathrm{NO_3^-} \to \mathrm{N_2}$`, r`Vi khuẩn phản nitrate hoá, mạnh ở đất thiếu $\mathrm{O_2}$, ngập nước`],
        ],
      },
    },
    {
      type: "text",
      text: r`Vì thế nông dân xới đất cho thoáng (hạn chế phản nitrate hoá) và trồng xen, luân canh cây họ Đậu (tăng đạm cho đất). Bón quá nhiều phân đạm, phân trôi xuống ao hồ gây phú dưỡng: tảo phát triển mạnh, khi chết bị phân giải làm cạn oxygen, cá chết.`,
    },
    { type: "heading", text: "Chu trình nước và sinh quyển" },
    {
      type: "text",
      text: r`Nước bốc hơi từ đại dương, mặt đất và qua thoát hơi nước của cây, ngưng tụ thành mây rồi rơi xuống thành mưa, thấm vào đất hoặc chảy ra sông, biển. Rừng giữ nước, điều hoà dòng chảy; phá rừng làm tăng lũ lụt và hạn hán.`,
    },
    {
      type: "key",
      title: "Sinh quyển",
      text: r`Sinh quyển gồm toàn bộ sinh vật trên Trái Đất cùng các nhân tố môi trường vô sinh nơi chúng sống, trong các lớp đất, nước, không khí. Sinh quyển chia thành các khu sinh học (biome) đặc trưng bởi khí hậu và thảm thực vật.`,
    },
    {
      type: "list",
      items: [
        r`Khu sinh học trên cạn, theo vĩ độ từ cực về xích đạo: đồng rêu đới lạnh, rừng lá kim phương Bắc, rừng lá rộng ôn đới, thảo nguyên, sa mạc, rừng mưa nhiệt đới (đa dạng sinh học cao nhất).`,
        r`Khu sinh học dưới nước: nước ngọt (sông, hồ) và nước mặn (ven bờ, rạn san hô, biển khơi).`,
      ],
    },
    {
      type: "example",
      q: r`Một ruộng lúa bị ngập úng lâu ngày, cây lúa vàng lá do thiếu đạm dù trước đó đã bón đủ phân. Giải thích và đề xuất cách khắc phục.`,
      steps: [
        r`Đất ngập úng thiếu $\mathrm{O_2}$.`,
        r`Thiếu $\mathrm{O_2}$ làm vi khuẩn phản nitrate hoá hoạt động mạnh, chuyển $\mathrm{NO_3^-}$ thành $\mathrm{N_2}$ bay vào khí quyển: đất mất đạm.`,
        r`Đồng thời vi khuẩn nitrate hoá (cần $\mathrm{O_2}$) hoạt động kém, và rễ thiếu $\mathrm{O_2}$ để hô hấp nên hút khoáng kém.`,
        r`Khắc phục: tháo nước, xới đất cho thoáng, rồi bón bổ sung phân đạm hợp lí.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong chu trình nitrogen, quá trình nào trả nitrogen từ đất về khí quyển?`,
      options: [r`Cố định đạm.`, r`Amon hoá.`, r`Nitrate hoá.`, r`Phản nitrate hoá.`],
      answer: 3,
      explain: r`Vi khuẩn phản nitrate hoá chuyển $\mathrm{NO_3^-}$ thành $\mathrm{N_2}$, đưa nitrogen trở lại khí quyển.`,
    },
    {
      kind: "choice",
      q: r`Hoạt động nào sau đây của con người làm tăng hàm lượng $\mathrm{CO_2}$ trong khí quyển nhiều nhất?`,
      options: [r`Trồng rừng phòng hộ.`, r`Đốt nhiên liệu hoá thạch.`, r`Trồng xen cây họ Đậu.`, r`Xây dựng khu bảo tồn.`],
      answer: 1,
      explain: r`Đốt than, dầu, khí đưa lượng carbon lắng đọng hàng triệu năm trở lại khí quyển dưới dạng $\mathrm{CO_2}$, làm tăng hiệu ứng nhà kính.`,
    },
    {
      kind: "tf",
      q: r`Bàn về chu trình sinh địa hoá.`,
      statements: [
        {
          text: r`Thực vật hấp thụ nitrogen chủ yếu ở dạng $\mathrm{N_2}$ trong không khí.`,
          answer: false,
          explain: r`Thực vật không dùng trực tiếp được $\mathrm{N_2}$; chúng hấp thụ $\mathrm{NH_4^+}$ và $\mathrm{NO_3^-}$ qua rễ.`,
        },
        {
          text: r`Vi khuẩn Rhizobium sống cộng sinh trong nốt sần rễ cây họ Đậu có khả năng cố định đạm.`,
          answer: true,
          explain: r`Rhizobium có enzyme nitrogenase, chuyển $\mathrm{N_2}$ thành $\mathrm{NH_4^+}$ cung cấp cho cây.`,
        },
        {
          text: r`Một phần carbon có thể lắng đọng lâu dài trong than đá, dầu mỏ, đá vôi.`,
          answer: true,
          explain: r`Đây là phần vật chất tạm thời ra khỏi chu trình, có thể bị giữ hàng triệu năm.`,
        },
        {
          text: r`Năng lượng và vật chất trong hệ sinh thái đều được tuần hoàn.`,
          answer: false,
          explain: r`Vật chất tuần hoàn qua các chu trình sinh địa hoá, còn năng lượng chỉ đi một chiều và mất dần dưới dạng nhiệt.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khu sinh học nào có độ đa dạng sinh học cao nhất?`,
      options: [r`Đồng rêu đới lạnh.`, r`Rừng lá kim phương Bắc.`, r`Sa mạc.`, r`Rừng mưa nhiệt đới.`],
      answer: 3,
      explain: r`Rừng mưa nhiệt đới nóng ẩm quanh năm, nhiều tầng tán, nên có số loài lớn nhất trong các khu sinh học trên cạn.`,
    },
  ],
};
