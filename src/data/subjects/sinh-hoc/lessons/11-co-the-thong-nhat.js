// Sinh học 11, chương 6 (Cơ thể là một thể thống nhất): Mối quan hệ giữa các quá trình sinh lí.
const r = String.raw;

const links = `<svg viewBox="0 0 400 256" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="ct" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.2">
<rect x="140" y="98" width="120" height="44" rx="8"/>
<rect x="10" y="10" width="110" height="36" rx="6"/><rect x="280" y="10" width="110" height="36" rx="6"/>
<rect x="10" y="194" width="110" height="36" rx="6"/><rect x="280" y="194" width="110" height="36" rx="6"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="200" y="117">Tế bào</text><text x="200" y="133" font-size="11">hô hấp tạo ATP</text>
<text x="65" y="33">Tiêu hoá</text><text x="335" y="33">Hô hấp (phổi)</text>
<text x="65" y="217">Bài tiết (thận)</text><text x="335" y="217">Tuần hoàn</text>
</g>
<g stroke-width="1.3" marker-end="url(#ct)" fill="none">
<path d="M90 48 L160 96"/><path d="M310 48 L240 96"/>
<path d="M160 144 L90 192"/><path d="M240 144 L310 192"/>
</g>
<g stroke="none" font-size="11">
<text x="132" y="66">glucose,</text><text x="132" y="79">amino acid</text>
<text x="272" y="66" text-anchor="end">O₂</text>
<text x="70" y="166">urea, CO₂</text>
<text x="290" y="166">máu vận chuyển</text>
</g>
<text x="200" y="250" stroke="none" text-anchor="middle" font-size="11">Hệ thần kinh và hormone điều hoà tất cả</text>
</svg>`;

export default {
  title: "Mối quan hệ giữa các quá trình sinh lí trong cơ thể sinh vật",
  goals: [
    r`Giải thích được cơ thể là một hệ thống mở, tự điều chỉnh, trong đó các quá trình sinh lí liên quan chặt chẽ với nhau.`,
    r`Phân tích được mối quan hệ giữa trao đổi chất, sinh trưởng, phát triển, cảm ứng và sinh sản qua ví dụ ở thực vật và động vật.`,
    r`Vận dụng được hiểu biết đó để giải thích hiện tượng thực tế và đọc kết quả thí nghiệm.`,
  ],
  blocks: [
    { type: "heading", text: "Cơ thể là một hệ thống mở, tự điều chỉnh" },
    {
      type: "text",
      text: r`Cơ thể luôn trao đổi chất và năng lượng với môi trường: lấy vào chất dinh dưỡng, oxygen, nước; thải ra $\mathrm{CO_2}$, chất thải và nhiệt. Nhờ hệ thần kinh và hormone (ở động vật) hay hormone thực vật, cơ thể tự điều chỉnh để giữ ổn định môi trường trong và đáp ứng thay đổi bên ngoài.`,
    },
    {
      type: "key",
      title: "Thể thống nhất",
      text: r`Các quá trình trao đổi chất và chuyển hoá năng lượng, sinh trưởng và phát triển, cảm ứng, sinh sản không diễn ra tách rời. Quá trình này tạo điều kiện hoặc là kết quả của quá trình kia. Một cơ quan rối loạn sẽ ảnh hưởng đến cơ quan khác và cả cơ thể.`,
    },
    {
      type: "figure",
      svg: links,
      caption: r`Ở người, tiêu hoá và hô hấp cung cấp nguyên liệu, tuần hoàn vận chuyển, tế bào chuyển hoá tạo năng lượng, bài tiết thải chất thải.`,
    },
    { type: "heading", text: "Ví dụ ở thực vật" },
    {
      type: "list",
      items: [
        r`Rễ hút nước và khoáng; nước lên lá cung cấp cho quang hợp, thoát hơi nước tạo lực kéo nước lên.`,
        r`Lá quang hợp tạo chất hữu cơ, vận chuyển xuống rễ qua mạch rây để rễ hô hấp, lấy năng lượng hút khoáng chủ động.`,
        r`Chất hữu cơ và năng lượng là nguyên liệu cho sinh trưởng; khi cây đủ lớn và gặp điều kiện phù hợp (nhiệt độ, độ dài ngày) thì ra hoa, kết quả.`,
        r`Cảm ứng (hướng sáng, hướng nước) giúp cây lấy được nhiều ánh sáng, nước hơn cho quang hợp.`,
      ],
    },
    { type: "heading", text: "Ví dụ ở động vật và người" },
    {
      type: "text",
      text: r`Khi chạy, cơ cần nhiều ATP. Hệ thần kinh làm tim đập nhanh, mạnh và nhịp thở tăng, đưa nhiều oxygen và glucose đến cơ, thải nhanh $\mathrm{CO_2}$. Gan phân giải glycogen thành glucose dưới tác dụng của glucagon và adrenaline. Cơ thể nóng lên thì tuyến mồ hôi tiết nhiều, mạch máu da dãn để toả nhiệt; mất nước nhiều thì ADH tăng để thận giữ nước.`,
    },
    {
      type: "example",
      q: r`Một người bị suy thận nặng. Vì sao bệnh này có thể làm người đó bị phù, tăng huyết áp và rối loạn nhịp tim?`,
      steps: [
        r`Thận suy thì lọc và thải nước, muối kém: nước và $\mathrm{Na^+}$ ứ lại trong cơ thể.`,
        r`Thể tích máu tăng làm huyết áp tăng; nước thoát ra dịch mô nhiều gây phù.`,
        r`Thận không thải được $\mathrm{K^+}$ thì $\mathrm{K^+}$ máu tăng, ảnh hưởng đến điện thế màng của tế bào cơ tim, gây rối loạn nhịp tim.`,
        r`Kết luận: rối loạn ở hệ bài tiết kéo theo rối loạn hệ tuần hoàn, vì các hệ cơ quan phối hợp trong cân bằng nội môi.`,
      ],
    },
    {
      type: "example",
      q: r`Đo cường độ quang hợp và tốc độ tăng sinh khối của hai lô cây cùng giống: lô A được tưới đủ nước, lô B thiếu nước. Lô B có cường độ quang hợp chỉ bằng $40\%$ lô A. Nếu tốc độ tăng sinh khối tỉ lệ thuận với cường độ quang hợp và lô A tăng $25$ g mỗi tuần, lô B tăng bao nhiêu gam mỗi tuần? Giải thích mối quan hệ.`,
      steps: [
        r`Thiếu nước, khí khổng đóng để giảm thoát hơi nước, $\mathrm{CO_2}$ vào lá ít, nên quang hợp giảm.`,
        r`Quang hợp giảm thì ít chất hữu cơ cho sinh trưởng.`,
        r`Lô B tăng $25 \cdot 40\% = 10$ g mỗi tuần.`,
        r`Đây là ví dụ trao đổi nước liên quan đến quang hợp, và quang hợp liên quan đến sinh trưởng.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Hô hấp tế bào (trong ti thể) khác hô hấp ngoài (trao đổi khí ở phổi, mang); hai quá trình liên quan nhưng không phải một.`,
        r`Ở thực vật không có hệ thần kinh; sự phối hợp chủ yếu nhờ hormone thực vật và sự vận chuyển các chất trong mạch gỗ, mạch rây.`,
        r`Điều chỉnh ở cơ thể thường theo cơ chế liên hệ ngược: kết quả của một quá trình quay lại điều khiển chính quá trình đó.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi một người vận động mạnh, phản ứng nào sau đây giúp cung cấp đủ oxygen cho tế bào cơ?`,
      options: [
        r`Nhịp tim và nhịp thở đều giảm.`,
        r`Nhịp tim tăng, nhịp thở giảm.`,
        r`Nhịp tim và nhịp thở đều tăng.`,
        r`Nhịp tim giảm, nhịp thở tăng.`,
      ],
      answer: 2,
      explain: r`Thở nhanh, sâu giúp lấy nhiều oxygen vào máu; tim đập nhanh, mạnh giúp đưa máu giàu oxygen đến cơ nhanh hơn. Hô hấp ngoài và tuần hoàn phối hợp với nhau.`,
    },
    {
      kind: "choice",
      q: r`Ở thực vật, nếu rễ bị ngập úng lâu ngày thì cây bị héo, chủ yếu vì`,
      options: [
        r`rễ thiếu oxygen để hô hấp, không đủ năng lượng để hút nước và khoáng.`,
        r`lá quang hợp quá mạnh nên mất nhiều nước.`,
        r`mạch rây vận chuyển quá nhiều đường xuống rễ.`,
        r`khí khổng mở to làm cây thoát hơi nước quá nhiều.`,
      ],
      answer: 0,
      explain: r`Ngập úng làm đất thiếu oxygen, rễ hô hấp kém, thiếu ATP để hút khoáng chủ động, lông hút bị chết; cây hút nước kém nên héo. Hô hấp của rễ liên quan đến trao đổi nước và khoáng của cả cây.`,
    },
    {
      kind: "tf",
      q: r`Bàn về sự thống nhất trong cơ thể sinh vật.`,
      statements: [
        {
          text: r`Chất hữu cơ do lá tổng hợp được vận chuyển đến rễ chủ yếu qua mạch rây.`,
          answer: true,
          explain: r`Mạch rây vận chuyển chất hữu cơ từ lá (nơi tạo ra) đến các cơ quan dùng hoặc dự trữ như rễ, củ, quả.`,
        },
        {
          text: r`Ở người, khi glucose máu giảm, tuyến tuỵ tăng tiết insulin.`,
          answer: false,
          explain: r`Glucose máu giảm thì tuỵ tăng tiết glucagon (không phải insulin) để gan phân giải glycogen thành glucose.`,
        },
        {
          text: r`Rối loạn ở một hệ cơ quan có thể làm rối loạn hoạt động của các hệ cơ quan khác.`,
          answer: true,
          explain: r`Ví dụ suy thận gây tăng huyết áp, phù và rối loạn nhịp tim: các hệ liên quan chặt chẽ.`,
        },
        {
          text: r`Sinh sản ở thực vật diễn ra độc lập, không phụ thuộc vào sinh trưởng và dinh dưỡng của cây.`,
          answer: false,
          explain: r`Cây phải đạt đến tuổi và kích thước nhất định, tích luỹ đủ chất dinh dưỡng mới ra hoa; cây thiếu dinh dưỡng thường ra ít hoa, ít quả.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở một người, nhịp tim lúc nghỉ là $70$ lần/phút, mỗi lần tim co bóp đẩy $70$ mL máu vào động mạch chủ. Khi chạy, nhịp tim tăng lên $150$ lần/phút và mỗi lần đẩy $100$ mL máu. Lượng máu tim đẩy đi mỗi phút khi chạy gấp bao nhiêu lần lúc nghỉ? (Làm tròn đến hàng phần mười.)`,
      answer: "3,1",
      steps: [
        r`Lúc nghỉ: $70 \cdot 70 = 4900$ mL/phút.`,
        r`Khi chạy: $150 \cdot 100 = 15\,000$ mL/phút.`,
        r`Tỉ số: $\dfrac{15\,000}{4900} \approx 3{,}06$.`,
        r`Làm tròn: $3{,}1$ lần.`,
      ],
    },
  ],
};
