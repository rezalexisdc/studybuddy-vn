// Vật lí 10, chương 2: Đồ thị độ dịch chuyển – thời gian.
const r = String.raw;

export default {
  title: "Đồ thị độ dịch chuyển – thời gian",
  goals: [
    r`Vẽ được đồ thị độ dịch chuyển – thời gian của chuyển động thẳng từ bảng số liệu.`,
    r`Nhận ra từ hình dạng đồ thị khi nào vật đứng yên, chuyển động thẳng đều theo chiều dương hay chiều âm.`,
    r`Tính được vận tốc từ độ dốc của đồ thị: $v = \dfrac{\Delta d}{\Delta t}$.`,
    r`Dùng đồ thị để tìm thời điểm và vị trí hai vật gặp nhau.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Một bảng số liệu dài toàn con số rất khó đọc. Vẽ thành đồ thị, em nhìn một lần là thấy ngay: lúc nào vật chạy nhanh, lúc nào dừng lại, lúc nào quay đầu. Bài này dạy em đọc loại đồ thị quan trọng nhất của chuyển động thẳng.`,
    },
    { type: "heading", text: "Cách vẽ đồ thị" },
    {
      type: "text",
      text: r`Trục hoành là thời gian $t$, trục tung là độ dịch chuyển $d$ của vật so với vị trí gốc. Mỗi cặp số $(t; d)$ trong bảng là một điểm. Nối các điểm lại, ta được đồ thị độ dịch chuyển – thời gian.`,
    },
    {
      type: "key",
      title: "Đọc đồ thị độ dịch chuyển – thời gian",
      text: r`Chuyển động thẳng đều (vận tốc không đổi) có đồ thị là một đoạn thẳng. Độ dốc của đoạn thẳng bằng vận tốc: $v = \dfrac{\Delta d}{\Delta t} = \dfrac{d_2 - d_1}{t_2 - t_1}$. Đồ thị đi lên: vật chuyển động theo chiều dương ($v > 0$). Đồ thị nằm ngang: vật đứng yên ($v = 0$). Đồ thị đi xuống: vật chuyển động theo chiều âm ($v < 0$). Đồ thị càng dốc thì vật chuyển động càng nhanh.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="305" y2="170"/><line x1="40" y1="170" x2="40" y2="20"/><g stroke-width="1.2"><line x1="100" y1="167" x2="100" y2="173"/><line x1="160" y1="167" x2="160" y2="173"/><line x1="220" y1="167" x2="220" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/><line x1="37" y1="146" x2="43" y2="146"/><line x1="37" y1="50" x2="43" y2="50"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="50" x2="100" y2="50"/><line x1="100" y1="50" x2="100" y2="170"/><line x1="160" y1="50" x2="160" y2="170"/><line x1="40" y1="146" x2="280" y2="146"/><line x1="280" y1="146" x2="280" y2="170"/></g><polyline points="40,170 100,50 160,50 280,146" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M312 170 l-10 -4.500 v9 z"/><path d="M40 12 l-4.500 10 h9 z"/><text x="30" y="186" font-size="12" text-anchor="middle">0</text><text x="100" y="186" font-size="12" text-anchor="middle">10</text><text x="160" y="186" font-size="12" text-anchor="middle">20</text><text x="220" y="186" font-size="12" text-anchor="middle">30</text><text x="280" y="186" font-size="12" text-anchor="middle">40</text><text x="32" y="150" font-size="12" text-anchor="end">10</text><text x="32" y="54" font-size="12" text-anchor="end">50</text><text x="300" y="198" font-size="12" text-anchor="end">t (s)</text><text x="50" y="22" font-size="12">d (m)</text><text x="62" y="108" font-size="13">A</text><text x="130" y="42" font-size="13" text-anchor="middle">B</text><text x="226" y="96" font-size="13">C</text></g></svg>`,
      caption: r`Đồ thị độ dịch chuyển – thời gian của một bạn đi bộ trên đường thẳng: đoạn A đi lên, đoạn B nằm ngang, đoạn C đi xuống.`,
    },
    {
      type: "example",
      q: r`Đồ thị trên mô tả chuyển động của một bạn đi bộ trên đường thẳng trong $40\ \mathrm{s}$. Tính vận tốc trên từng đoạn A, B, C; quãng đường đi được, tốc độ trung bình và vận tốc trung bình trong cả $40\ \mathrm{s}$.`,
      steps: [
        r`Đoạn A (0 đến $10\ \mathrm{s}$): $v_A = \dfrac{50 - 0}{10 - 0} = 5\ \mathrm{m/s}$, đi theo chiều dương.`,
        r`Đoạn B (10 đến $20\ \mathrm{s}$): $d$ không đổi nên $v_B = 0$, bạn đứng yên.`,
        r`Đoạn C (20 đến $40\ \mathrm{s}$): $v_C = \dfrac{10 - 50}{40 - 20} = -2\ \mathrm{m/s}$, đi ngược chiều dương.`,
        r`Quãng đường: $s = 50 + 0 + 40 = 90\ \mathrm{m}$. Độ dịch chuyển cuối cùng: $d = 10\ \mathrm{m}$.`,
        r`Tốc độ trung bình $\dfrac{90}{40} = 2{,}25\ \mathrm{m/s}$; vận tốc trung bình $\dfrac{10}{40} = 0{,}25\ \mathrm{m/s}$, theo chiều dương.`,
      ],
    },
    { type: "heading", text: "Hai vật gặp nhau" },
    {
      type: "text",
      text: r`Vẽ đồ thị của hai vật trên cùng một hệ trục, cùng gốc toạ độ và cùng mốc thời gian. Hai vật gặp nhau khi chúng ở cùng một vị trí vào cùng một lúc, tức là tại giao điểm của hai đồ thị.`,
    },
    {
      type: "example",
      q: r`Lúc $t = 0$, xe A xuất phát từ gốc O, chạy thẳng đều theo chiều dương với vận tốc $10\ \mathrm{m/s}$. Cùng lúc đó, xe B ở vị trí cách O $300\ \mathrm{m}$, chạy thẳng đều về phía O với tốc độ $5\ \mathrm{m/s}$. Tìm thời điểm và vị trí hai xe gặp nhau.`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="305" y2="170"/><line x1="40" y1="170" x2="40" y2="12"/><g stroke-width="1.2"><line x1="100" y1="167" x2="100" y2="173"/><line x1="160" y1="167" x2="160" y2="173"/><line x1="220" y1="167" x2="220" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/><line x1="37" y1="120" x2="43" y2="120"/><line x1="37" y1="70" x2="43" y2="70"/><line x1="37" y1="20" x2="43" y2="20"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="70" x2="160" y2="70"/><line x1="160" y1="70" x2="160" y2="170"/></g><line x1="40" y1="170" x2="220" y2="20" stroke="#38b6ff" stroke-width="2.4"/><line x1="40" y1="20" x2="280" y2="120" stroke-width="2.4"/><circle cx="160" cy="70" r="4" fill="currentColor"/><g fill="currentColor" stroke="none"><path d="M312 170 l-10 -4.500 v9 z"/><path d="M40 4 l-4.500 10 h9 z"/><text x="30" y="186" font-size="12" text-anchor="middle">0</text><text x="100" y="186" font-size="12" text-anchor="middle">10</text><text x="160" y="186" font-size="12" text-anchor="middle">20</text><text x="220" y="186" font-size="12" text-anchor="middle">30</text><text x="280" y="186" font-size="12" text-anchor="middle">40</text><text x="32" y="124" font-size="12" text-anchor="end">100</text><text x="32" y="74" font-size="12" text-anchor="end">200</text><text x="32" y="24" font-size="12" text-anchor="end">300</text><text x="300" y="198" font-size="12" text-anchor="end">t (s)</text><text x="48" y="12" font-size="12">d (m)</text><text x="200" y="60" font-size="13">xe A</text><text x="250" y="96" font-size="13">xe B</text></g></svg>`,
      steps: [
        r`Chọn gốc tại O, chiều dương từ O về phía xe B. Xe A: $d_A = 10t$. Xe B chạy theo chiều âm: $d_B = 300 - 5t$ (d tính bằng m, t tính bằng s).`,
        r`Hai xe gặp nhau khi $d_A = d_B$: $10t = 300 - 5t$.`,
        r`$15t = 300$, suy ra $t = 20\ \mathrm{s}$.`,
        r`Vị trí gặp nhau: $d_A = 10 \cdot 20 = 200\ \mathrm{m}$. Kiểm tra: $d_B = 300 - 5 \cdot 20 = 200\ \mathrm{m}$.`,
        r`Hai xe gặp nhau lúc $t = 20\ \mathrm{s}$, tại vị trí cách O $200\ \mathrm{m}$: đúng giao điểm của hai đồ thị.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Trên đồ thị độ dịch chuyển – thời gian: độ dốc là vận tốc, $v = \dfrac{\Delta d}{\Delta t}$. Đi lên: chiều dương; nằm ngang: đứng yên; đi xuống: chiều âm. Càng dốc càng nhanh. Giao điểm hai đồ thị cho thời điểm và vị trí hai vật gặp nhau.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: thấy đồ thị nằm ngang lại nghĩ vật chuyển động đều. Nằm ngang nghĩa là vị trí không đổi, vật đứng yên.`,
        r`Lỗi hay gặp: đọc độ dốc mà quên dấu. Đồ thị đi xuống cho vận tốc âm.`,
        r`Lỗi hay gặp: nhầm đồ thị với đường đi của vật. Đồ thị đi xuống không có nghĩa là vật đi xuống dốc, mà là vật đi ngược chiều dương.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trên đồ thị độ dịch chuyển – thời gian, một đoạn đồ thị song song với trục thời gian cho biết trong khoảng thời gian đó vật`,
      options: [r`chuyển động thẳng đều theo chiều dương.`, r`chuyển động ngày càng nhanh.`, r`chuyển động theo chiều âm.`, r`đứng yên.`],
      answer: 3,
      explain: r`Đoạn song song với trục thời gian nghĩa là $d$ không đổi theo thời gian: vị trí của vật không thay đổi, vật đứng yên ($v = 0$).`,
    },
    {
      kind: "choice",
      q: r`Đồ thị độ dịch chuyển – thời gian của một vật chuyển động thẳng đều như hình. Vận tốc của vật là`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="305" y2="170"/><line x1="40" y1="170" x2="40" y2="12"/><g stroke-width="1.2"><line x1="90" y1="167" x2="90" y2="173"/><line x1="140" y1="167" x2="140" y2="173"/><line x1="190" y1="167" x2="190" y2="173"/><line x1="240" y1="167" x2="240" y2="173"/><line x1="290" y1="167" x2="290" y2="173"/><line x1="37" y1="120" x2="43" y2="120"/><line x1="37" y1="20" x2="43" y2="20"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="20" x2="290" y2="20"/><line x1="290" y1="20" x2="290" y2="170"/></g><line x1="40" y1="120" x2="290" y2="20" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M312 170 l-10 -4.500 v9 z"/><path d="M40 4 l-4.500 10 h9 z"/><text x="30" y="186" font-size="12" text-anchor="middle">0</text><text x="90" y="186" font-size="12" text-anchor="middle">1</text><text x="140" y="186" font-size="12" text-anchor="middle">2</text><text x="190" y="186" font-size="12" text-anchor="middle">3</text><text x="240" y="186" font-size="12" text-anchor="middle">4</text><text x="290" y="186" font-size="12" text-anchor="middle">5</text><text x="32" y="124" font-size="12" text-anchor="end">20</text><text x="32" y="24" font-size="12" text-anchor="end">60</text><text x="300" y="198" font-size="12" text-anchor="end">t (s)</text><text x="48" y="12" font-size="12">d (m)</text></g></svg>`,
      options: [r`$12\ \mathrm{m/s}$.`, r`$4\ \mathrm{m/s}$.`, r`$8\ \mathrm{m/s}$.`, r`$20\ \mathrm{m/s}$.`],
      answer: 2,
      steps: [
        r`Đọc đồ thị: lúc $t = 0$, $d = 20\ \mathrm{m}$; lúc $t = 5\ \mathrm{s}$, $d = 60\ \mathrm{m}$.`,
        r`$v = \dfrac{\Delta d}{\Delta t} = \dfrac{60 - 20}{5 - 0} = \dfrac{40}{5}$.`,
        r`$v = 8\ \mathrm{m/s}$. (Lấy $\dfrac{60}{5} = 12$ là sai vì quên rằng vật không xuất phát từ gốc.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Đồ thị độ dịch chuyển – thời gian của một người chạy trên đường thẳng trong $12\ \mathrm{s}$ như hình.`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="305" y2="170"/><line x1="40" y1="170" x2="40" y2="20"/><g stroke-width="1.2"><line x1="120" y1="167" x2="120" y2="173"/><line x1="200" y1="167" x2="200" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/><line x1="37" y1="50" x2="43" y2="50"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="50" x2="120" y2="50"/><line x1="120" y1="50" x2="120" y2="170"/><line x1="200" y1="50" x2="200" y2="170"/></g><polyline points="40,170 120,50 200,50 280,170" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M312 170 l-10 -4.500 v9 z"/><path d="M40 12 l-4.500 10 h9 z"/><text x="30" y="186" font-size="12" text-anchor="middle">0</text><text x="120" y="186" font-size="12" text-anchor="middle">4</text><text x="200" y="186" font-size="12" text-anchor="middle">8</text><text x="280" y="186" font-size="12" text-anchor="middle">12</text><text x="32" y="54" font-size="12" text-anchor="end">12</text><text x="300" y="198" font-size="12" text-anchor="end">t (s)</text><text x="50" y="22" font-size="12">d (m)</text></g></svg>`,
      statements: [
        { text: r`Trong $4\ \mathrm{s}$ đầu, vận tốc của người đó là $3\ \mathrm{m/s}$.`, answer: true, steps: [r`$v = \dfrac{12 - 0}{4 - 0} = 3\ \mathrm{m/s}$. Phát biểu đúng.`] },
        { text: r`Từ giây thứ 4 đến giây thứ 8, người đó chạy đều với tốc độ $3\ \mathrm{m/s}$.`, answer: false, explain: r`Trong khoảng này đồ thị nằm ngang, $d$ giữ nguyên $12\ \mathrm{m}$: người đó đứng yên.` },
        { text: r`Từ giây thứ 8 đến giây thứ 12, vận tốc của người đó là $-3\ \mathrm{m/s}$.`, answer: true, steps: [r`$v = \dfrac{0 - 12}{12 - 8} = -3\ \mathrm{m/s}$.`, r`Dấu âm: người đó chạy ngược chiều dương, quay về điểm xuất phát. Phát biểu đúng.`] },
        {
          text: r`Vận tốc trung bình trong cả $12\ \mathrm{s}$ là $2\ \mathrm{m/s}$.`,
          answer: false,
          steps: [
            r`Lúc $t = 12\ \mathrm{s}$, $d = 0$: người đó trở về điểm xuất phát, độ dịch chuyển bằng 0.`,
            r`Vận tốc trung bình $= \dfrac{0}{12} = 0$. ($2\ \mathrm{m/s}$ là tốc độ trung bình: $\dfrac{12 + 12}{12}$.) Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Lúc $t = 0$, xe thứ nhất xuất phát từ điểm O, chạy thẳng đều với vận tốc $15\ \mathrm{m/s}$ về phía điểm P cách O $450\ \mathrm{m}$. Cùng lúc đó, xe thứ hai xuất phát từ P chạy thẳng đều về phía O với tốc độ $10\ \mathrm{m/s}$. Hai xe gặp nhau tại vị trí cách O bao nhiêu mét?`,
      answer: "270",
      steps: [
        r`Chọn gốc tại O, chiều dương từ O đến P: $d_1 = 15t$; $d_2 = 450 - 10t$.`,
        r`Gặp nhau khi $d_1 = d_2$: $15t = 450 - 10t$, suy ra $25t = 450$, $t = 18\ \mathrm{s}$.`,
        r`Vị trí gặp nhau: $d_1 = 15 \cdot 18 = 270\ \mathrm{m}$ (kiểm tra: $450 - 10 \cdot 18 = 270$).`,
      ],
    },
    {
      kind: "choice",
      q: r`Vật chuyển động thẳng đều theo chiều âm của trục toạ độ có đồ thị độ dịch chuyển – thời gian là`,
      options: [r`một đoạn thẳng dốc xuống.`, r`một đoạn thẳng dốc lên.`, r`một đoạn thẳng nằm ngang.`, r`một đường cong.`],
      answer: 0,
      explain: r`Chuyển động thẳng đều có đồ thị là đoạn thẳng. Đi theo chiều âm thì $d$ giảm dần theo thời gian, nên đoạn thẳng dốc xuống (độ dốc âm).`,
    },
  ],
};
