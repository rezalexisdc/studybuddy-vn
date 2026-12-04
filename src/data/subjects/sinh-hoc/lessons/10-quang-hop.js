// Sinh học 10, chương 4 (Trao đổi chất và chuyển hoá năng lượng ở tế bào): Quang hợp và hoá tổng hợp.
const r = String.raw;

const qhCycle = `<svg viewBox="0 0 400 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="qh10-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.4"><ellipse cx="90" cy="115" rx="70" ry="40"/><ellipse cx="310" cy="115" rx="70" ry="40"/></g>
<g fill="none" stroke-width="1.4" marker-end="url(#qh10-arr)">
<path d="M150 94 Q200 55 250 94"/><path d="M250 136 Q200 175 150 136"/>
<line x1="44" y1="30" x2="64" y2="74"/><line x1="310" y1="157" x2="310" y2="186"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="90" y="112" font-weight="bold">Lục lạp</text><text x="90" y="129" font-size="11">quang hợp</text>
<text x="310" y="112" font-weight="bold">Ti thể</text><text x="310" y="129" font-size="11">hô hấp</text>
<text x="200" y="62">glucose, O₂</text><text x="200" y="176">CO₂, H₂O</text>
<text x="38" y="22">Ánh sáng</text><text x="300" y="204" font-size="11">ATP cho hoạt động sống, nhiệt</text>
</g>
</svg>`;

export default {
  title: "Quang hợp và hoá tổng hợp",
  goals: [
    r`Nêu được khái niệm, phương trình tổng quát và vai trò của quang hợp; tóm tắt được hai pha của quang hợp ở mức tế bào.`,
    r`Giải thích được mối quan hệ giữa quang hợp ở lục lạp và hô hấp ở ti thể; tính được cân bằng $\mathrm{O_2}$, $\mathrm{CO_2}$ từ số liệu đo.`,
    r`Nêu được khái niệm hoá tổng hợp, các nhóm vi khuẩn hoá tổng hợp và vai trò của chúng.`,
  ],
  blocks: [
    { type: "heading", text: "Quang hợp (quang tổng hợp)" },
    {
      type: "text",
      text: r`Quang hợp là quá trình sinh vật dùng năng lượng ánh sáng để tổng hợp chất hữu cơ từ $\mathrm{CO_2}$ và nước. Sinh vật quang hợp gồm thực vật, tảo và vi khuẩn lam (đều giải phóng $\mathrm{O_2}$), cùng một số vi khuẩn quang hợp khác. Ở thực vật và tảo, quang hợp diễn ra trong lục lạp.`,
    },
    {
      type: "key",
      title: "Phương trình tổng quát",
      text: r`$\mathrm{6CO_2 + 12H_2O \to C_6H_{12}O_6 + 6O_2 + 6H_2O}$ (cần ánh sáng và sắc tố quang hợp). Oxygen giải phóng có nguồn gốc từ nước.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Pha sáng", "Pha tối (chu trình Calvin)"],
        rows: [
          ["Nơi diễn ra", "Màng thylakoid", "Chất nền (stroma) lục lạp"],
          ["Diễn biến chính", r`Sắc tố hấp thụ ánh sáng; quang phân li nước giải phóng $\mathrm{O_2}$; tạo ATP và NADPH`, r`Dùng ATP và NADPH để cố định và khử $\mathrm{CO_2}$ thành đường`],
          ["Năng lượng", "Quang năng thành hoá năng trong ATP, NADPH", "Hoá năng trong ATP, NADPH thành hoá năng trong đường"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở lớp 10 chỉ cần nắm hai pha ở mức tế bào như trên. Diễn biến chi tiết, số ATP và NADPH của chu trình Calvin, các con đường C3, C4, CAM sẽ học ở lớp 11 (Quang hợp ở thực vật).`,
    },
    {
      type: "example",
      q: r`Chiếu ánh sáng đã tách thành dải màu (qua lăng kính) lên một sợi tảo lục đặt trong nước có vi khuẩn hiếu khí (cần $\mathrm{O_2}$). Sau một thời gian, vi khuẩn tụ tập nhiều nhất ở đoạn tảo nhận ánh sáng đỏ và xanh tím, rất ít ở đoạn nhận ánh sáng lục. Giải thích.`,
      steps: [
        r`Vi khuẩn hiếu khí tụ tập nơi có nhiều $\mathrm{O_2}$.`,
        r`$\mathrm{O_2}$ do quang hợp tạo ra, nên nơi vi khuẩn tụ tập nhiều là nơi tảo quang hợp mạnh.`,
        r`Diệp lục hấp thụ mạnh ánh sáng đỏ và xanh tím, hấp thụ rất ít ánh sáng lục (phản xạ lại).`,
        r`Kết luận: quang hợp mạnh nhất ở ánh sáng đỏ và xanh tím, yếu nhất ở ánh sáng lục.`,
      ],
    },
    { type: "heading", text: "Quang hợp và hô hấp liên quan với nhau" },
    {
      type: "figure",
      svg: qhCycle,
      caption: r`Sản phẩm của quang hợp (glucose, $\mathrm{O_2}$) là nguyên liệu của hô hấp; sản phẩm của hô hấp ($\mathrm{CO_2}$, $\mathrm{H_2O}$) là nguyên liệu của quang hợp. Năng lượng đi một chiều: từ ánh sáng vào chất hữu cơ, rồi vào ATP và nhiệt.`,
    },
    {
      type: "key",
      title: "Đo quang hợp bằng khí",
      text: r`Cây trong sáng vừa quang hợp vừa hô hấp, nên lượng $\mathrm{O_2}$ thải ra đo được là quang hợp ròng: quang hợp ròng $=$ quang hợp thực $-$ hô hấp. Trong tối chỉ có hô hấp, nên lượng $\mathrm{O_2}$ hấp thụ trong tối cho biết cường độ hô hấp.`,
    },
    {
      type: "example",
      q: r`Đặt một cây non trong bình kín. Khi chiếu sáng, cây thải ra $30$ mL $\mathrm{O_2}$ mỗi giờ; trong tối, cây hấp thụ $8$ mL $\mathrm{O_2}$ mỗi giờ (coi hô hấp như nhau trong sáng và tối). Tính lượng $\mathrm{O_2}$ cây thực sự tạo ra mỗi giờ khi chiếu sáng, và lượng $\mathrm{O_2}$ thải ra ròng trong một ngày có 14 giờ sáng, 10 giờ tối.`,
      steps: [
        r`Trong sáng: quang hợp thực $=$ quang hợp ròng $+$ hô hấp $= 30 + 8 = 38$ mL/giờ.`,
        r`14 giờ sáng: thải ra ròng $30 \cdot 14 = 420$ mL.`,
        r`10 giờ tối: hấp thụ $8 \cdot 10 = 80$ mL.`,
        r`Cả ngày: $420 - 80 = 340$ mL $\mathrm{O_2}$ thải ra ròng, nên cây tích luỹ được chất hữu cơ.`,
      ],
    },
    { type: "heading", text: "Hoá tổng hợp" },
    {
      type: "text",
      text: r`Hoá tổng hợp là quá trình tổng hợp chất hữu cơ từ $\mathrm{CO_2}$ nhờ năng lượng giải phóng khi oxi hoá các chất vô cơ. Chỉ một số vi khuẩn làm được việc này (vi khuẩn hoá tự dưỡng); chúng không cần ánh sáng.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm vi khuẩn", "Chất vô cơ bị oxi hoá", "Vai trò"],
        rows: [
          ["Vi khuẩn nitrate hoá", r`$\mathrm{NH_4^+}$ thành $\mathrm{NO_2^-}$, rồi $\mathrm{NO_2^-}$ thành $\mathrm{NO_3^-}$`, "Tạo nitrate cho cây hấp thụ; tham gia chu trình nitrogen"],
          ["Vi khuẩn oxi hoá lưu huỳnh", r`$\mathrm{H_2S}$, lưu huỳnh`, "Tham gia chu trình lưu huỳnh; là sinh vật sản xuất ở miệng phun thuỷ nhiệt đáy biển"],
          ["Vi khuẩn sắt", r`$\mathrm{Fe^{2+}}$ thành $\mathrm{Fe^{3+}}$`, "Tạo các lớp cặn sắt trong đất, nước"],
          ["Vi khuẩn hydrogen", r`$\mathrm{H_2}$`, r`Dùng khí $\mathrm{H_2}$ sinh ra khi chất hữu cơ bị phân giải trong đất, bùn`],
        ],
      },
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Quang tổng hợp", "Hoá tổng hợp"],
        rows: [
          ["Nguồn năng lượng", "Ánh sáng", "Phản ứng oxi hoá chất vô cơ"],
          ["Nguồn carbon", r`$\mathrm{CO_2}$`, r`$\mathrm{CO_2}$`],
          ["Sinh vật", "Thực vật, tảo, vi khuẩn lam, một số vi khuẩn khác", "Một số vi khuẩn"],
          ["Cần ánh sáng", "Có", "Không"],
        ],
      },
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Cây xanh quang hợp ban ngày nhưng hô hấp cả ngày lẫn đêm. Lượng $\mathrm{O_2}$ đo được khi chiếu sáng là quang hợp ròng, không phải quang hợp thực.`,
        r`"Pha tối" không phải xảy ra ban đêm; nó cần ATP và NADPH do pha sáng liên tục cung cấp.`,
        r`Hoá tổng hợp vẫn dùng $\mathrm{CO_2}$ làm nguồn carbon; khác quang hợp ở nguồn năng lượng.`,
        r`Vi khuẩn nitrate hoá không cố định nitrogen từ không khí; cố định $\mathrm{N_2}$ là việc của vi khuẩn cố định đạm.`,
        r`Vi khuẩn lam quang hợp giải phóng $\mathrm{O_2}$ dù là tế bào nhân sơ, không có lục lạp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Sinh vật nào sau đây tổng hợp chất hữu cơ bằng hoá tổng hợp?`,
      options: [r`Vi khuẩn lam.`, r`Vi khuẩn nitrate hoá.`, r`Tảo lục.`, r`Nấm men.`],
      answer: 1,
      explain: r`Vi khuẩn nitrate hoá lấy năng lượng từ việc oxi hoá $\mathrm{NH_4^+}$ hoặc $\mathrm{NO_2^-}$ để tổng hợp chất hữu cơ từ $\mathrm{CO_2}$. Vi khuẩn lam và tảo lục quang hợp; nấm men là sinh vật dị dưỡng.`,
    },
    {
      kind: "choice",
      q: r`Điểm giống nhau giữa quang tổng hợp và hoá tổng hợp là`,
      options: [
        r`đều cần ánh sáng.`,
        r`đều diễn ra trong lục lạp.`,
        r`đều tổng hợp chất hữu cơ từ $\mathrm{CO_2}$.`,
        r`đều chỉ có ở vi khuẩn.`,
      ],
      answer: 2,
      explain: r`Cả hai đều là cách tự dưỡng: tạo chất hữu cơ từ $\mathrm{CO_2}$. Chúng khác nhau ở nguồn năng lượng (ánh sáng hay chất vô cơ). Hoá tổng hợp không cần ánh sáng và không có lục lạp.`,
    },
    {
      kind: "choice",
      q: r`Sản phẩm của pha sáng được chuyển sang pha tối là`,
      options: [r`$\mathrm{O_2}$ và glucose.`, r`$\mathrm{CO_2}$ và $\mathrm{H_2O}$.`, r`ADP và $\mathrm{NADP^+}$.`, r`ATP và NADPH.`],
      answer: 3,
      explain: r`Pha sáng tạo ATP, NADPH (và thải $\mathrm{O_2}$ ra ngoài). ATP và NADPH được dùng ở pha tối để khử $\mathrm{CO_2}$ thành đường; ADP và $\mathrm{NADP^+}$ thì đi theo chiều ngược lại.`,
    },
    {
      kind: "tf",
      q: r`Đặt một cành rong đuôi chó trong ống nghiệm nước, chiếu đèn ở các khoảng cách khác nhau (nhiệt độ giữ không đổi), đếm số bọt khí thoát ra mỗi phút: $10$ cm: $40$ bọt; $20$ cm: $22$ bọt; $40$ cm: $8$ bọt; để trong tối: $0$ bọt.`,
      statements: [
        {
          text: r`Bọt khí thoát ra chủ yếu là $\mathrm{O_2}$ do quang hợp tạo ra.`,
          answer: true,
          explain: r`Khi chiếu sáng, rong quang hợp, quang phân li nước giải phóng $\mathrm{O_2}$, thoát ra thành bọt.`,
        },
        {
          text: r`Trong khoảng đã thử, đèn càng gần (ánh sáng càng mạnh) thì quang hợp càng mạnh.`,
          answer: true,
          explain: r`Số bọt tăng từ $8$ lên $22$ rồi $40$ khi đèn đưa lại gần, cho thấy cường độ quang hợp tăng theo cường độ ánh sáng.`,
        },
        {
          text: r`Trong tối không có bọt khí vì rong ngừng cả quang hợp lẫn hô hấp.`,
          answer: false,
          explain: r`Trong tối rong vẫn hô hấp (hấp thụ $\mathrm{O_2}$, thải $\mathrm{CO_2}$); chỉ không quang hợp nên không thải $\mathrm{O_2}$. $\mathrm{CO_2}$ tan khá tốt trong nước nên không tạo bọt.`,
        },
        {
          text: r`Số bọt ở khoảng cách $10$ cm gấp 4 lần ở $40$ cm.`,
          answer: false,
          explain: r`$40 : 8 = 5$ lần, không phải 4 lần.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cây trong bình kín thải ra ròng $24$ mL $\mathrm{O_2}$ mỗi giờ khi được chiếu sáng và hấp thụ $6$ mL $\mathrm{O_2}$ mỗi giờ trong tối. Trong một ngày có 12 giờ sáng và 12 giờ tối, cây thải ra ròng bao nhiêu mL $\mathrm{O_2}$?`,
      answer: "216",
      steps: [
        r`12 giờ sáng: thải ra ròng $24 \cdot 12 = 288$ mL.`,
        r`12 giờ tối: hấp thụ $6 \cdot 12 = 72$ mL.`,
        r`Cả ngày: $288 - 72 = 216$ mL.`,
      ],
    },
  ],
};
