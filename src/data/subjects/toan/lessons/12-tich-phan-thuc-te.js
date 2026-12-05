// Toán 12, chương 4: Tích phân trong bài toán chuyển động và thực tế.
const r = String.raw;

export default {
  title: "Tích phân trong bài toán chuyển động và thực tế",
  goals: [
    r`Tính được quãng đường từ vận tốc, vận tốc từ gia tốc bằng nguyên hàm và tích phân.`,
    r`Giải được bài toán xe phanh, bài toán lưu lượng, chi phí bằng tích phân của một tốc độ thay đổi.`,
    r`Tính được diện tích cổng, biển hiệu dạng parabol bằng cách chọn hệ trục toạ độ.`,
  ],
  blocks: [
    { type: "heading", text: "Quãng đường, vận tốc, gia tốc" },
    {
      type: "text",
      text: r`Với một vật chuyển động thẳng, vận tốc là đạo hàm của quãng đường: $v(t) = s'(t)$, và gia tốc là đạo hàm của vận tốc: $a(t) = v'(t)$. Đi ngược lại, $s(t)$ là một nguyên hàm của $v(t)$, và $v(t)$ là một nguyên hàm của $a(t)$.`,
    },
    {
      type: "key",
      title: "Công thức cần nhớ",
      text: r`Quãng đường vật đi được từ thời điểm $t = a$ đến $t = b$ (khi $v(t) \ge 0$): $s = \displaystyle\int_a^b v(t)\,dt$. Độ thay đổi vận tốc trong khoảng thời gian đó: $v(b) - v(a) = \displaystyle\int_a^b a(t)\,dt$. Muốn có công thức $v(t)$ từ $a(t)$: lấy nguyên hàm rồi dùng vận tốc ban đầu để tìm $C$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg"><path d="M57.2 44.4 L60.2 46.6 L63.3 48.8 L66.4 51.0 L69.5 53.2 L72.6 55.4 L75.7 57.6 L78.8 59.8 L81.9 62.0 L84.9 64.1 L88.0 66.3 L91.1 68.5 L94.2 70.7 L97.3 72.9 L100.4 75.1 L103.5 77.3 L106.6 79.5 L109.6 81.7 L112.7 83.9 L115.8 86.1 L118.9 88.3 L122.0 90.5 L125.1 92.7 L128.2 94.9 L131.3 97.1 L134.4 99.3 L137.4 101.5 L140.5 103.7 L143.6 105.9 L146.7 108.1 L149.8 110.3 L152.9 112.5 L156.0 114.7 L159.1 116.9 L162.1 119.1 L165.2 121.3 L168.3 123.5 L171.4 125.7 L174.5 127.9 L177.6 130.1 L180.7 132.3 L183.8 134.5 L186.8 136.7 L189.9 138.9 L193.0 141.1 L196.1 143.3 L199.2 145.5 L202.3 147.7 L205.4 149.9 L208.5 152.0 L211.5 154.2 L214.6 156.4 L217.7 158.6 L220.8 160.8 L223.9 163.0 L227.0 165.2 L230.1 167.4 L233.2 169.6 L236.2 171.8 L239.3 174.0 L242.4 176.2 L242.4 176.2 L239.3 176.2 L236.2 176.2 L233.2 176.2 L230.1 176.2 L227.0 176.2 L223.9 176.2 L220.8 176.2 L217.7 176.2 L214.6 176.2 L211.5 176.2 L208.5 176.2 L205.4 176.2 L202.3 176.2 L199.2 176.2 L196.1 176.2 L193.0 176.2 L189.9 176.2 L186.8 176.2 L183.8 176.2 L180.7 176.2 L177.6 176.2 L174.5 176.2 L171.4 176.2 L168.3 176.2 L165.2 176.2 L162.1 176.2 L159.1 176.2 L156.0 176.2 L152.9 176.2 L149.8 176.2 L146.7 176.2 L143.6 176.2 L140.5 176.2 L137.4 176.2 L134.4 176.2 L131.3 176.2 L128.2 176.2 L125.1 176.2 L122.0 176.2 L118.9 176.2 L115.8 176.2 L112.7 176.2 L109.6 176.2 L106.6 176.2 L103.5 176.2 L100.4 176.2 L97.3 176.2 L94.2 176.2 L91.1 176.2 L88.0 176.2 L84.9 176.2 L81.9 176.2 L78.8 176.2 L75.7 176.2 L72.6 176.2 L69.5 176.2 L66.4 176.2 L63.3 176.2 L60.2 176.2 L57.2 176.2 Z" fill="currentColor" opacity="0.15" stroke="none"/><path d="M28 176.2 H306 M57.2 202 V10" stroke="currentColor" fill="none"/><path d="M300 172.2 L306 176.2 L300 180.2 M53.2 16 L57.2 10 L61.2 16" stroke="currentColor" fill="none"/><text x="304" y="192.2" fill="currentColor" font-size="13" text-anchor="end">t (s)</text><text x="65.2" y="17" fill="currentColor" font-size="13" text-anchor="start">v (m/s)</text><text x="51.2" y="191.2" fill="currentColor" font-size="13" text-anchor="end">O</text><path d="M57.2 44.4 L60.2 46.6 L63.3 48.8 L66.4 51.0 L69.5 53.2 L72.6 55.4 L75.7 57.6 L78.8 59.8 L81.9 62.0 L84.9 64.1 L88.0 66.3 L91.1 68.5 L94.2 70.7 L97.3 72.9 L100.4 75.1 L103.5 77.3 L106.6 79.5 L109.6 81.7 L112.7 83.9 L115.8 86.1 L118.9 88.3 L122.0 90.5 L125.1 92.7 L128.2 94.9 L131.3 97.1 L134.4 99.3 L137.4 101.5 L140.5 103.7 L143.6 105.9 L146.7 108.1 L149.8 110.3 L152.9 112.5 L156.0 114.7 L159.1 116.9 L162.1 119.1 L165.2 121.3 L168.3 123.5 L171.4 125.7 L174.5 127.9 L177.6 130.1 L180.7 132.3 L183.8 134.5 L186.8 136.7 L189.9 138.9 L193.0 141.1 L196.1 143.3 L199.2 145.5 L202.3 147.7 L205.4 149.9 L208.5 152.0 L211.5 154.2 L214.6 156.4 L217.7 158.6 L220.8 160.8 L223.9 163.0 L227.0 165.2 L230.1 167.4 L233.2 169.6 L236.2 171.8 L239.3 174.0 L242.4 176.2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M103.5 173.2 v6" stroke="currentColor" fill="none"/><text x="103.5" y="191.2" fill="currentColor" font-size="13" text-anchor="middle">1</text><path d="M149.8 173.2 v6" stroke="currentColor" fill="none"/><text x="149.8" y="191.2" fill="currentColor" font-size="13" text-anchor="middle">2</text><path d="M196.1 173.2 v6" stroke="currentColor" fill="none"/><text x="196.1" y="191.2" fill="currentColor" font-size="13" text-anchor="middle">3</text><path d="M242.4 173.2 v6" stroke="currentColor" fill="none"/><text x="242.4" y="191.2" fill="currentColor" font-size="13" text-anchor="middle">4</text><path d="M54.2 44.4 h6" stroke="currentColor" fill="none"/><text x="50.2" y="48.4" fill="currentColor" font-size="13" text-anchor="end">20</text><path d="M54.2 110.3 h6" stroke="currentColor" fill="none"/><text x="50.2" y="114.3" fill="currentColor" font-size="13" text-anchor="end">10</text><text x="149.8" y="93.8" fill="currentColor" font-size="13" text-anchor="start">v(t) = 20 − 5t</text><text x="78.0" y="149.9" fill="currentColor" font-size="13" text-anchor="start">s = 40 m</text></svg>`,
      caption: r`Trên đồ thị vận tốc theo thời gian, quãng đường là diện tích phần nằm dưới đồ thị.`,
    },
    { type: "heading", text: "Bài toán xe phanh" },
    {
      type: "list",
      items: [
        r`Đổi đơn vị về mét và giây nếu cần: $36$ km/h $= 10$ m/s, $54$ km/h $= 15$ m/s, $72$ km/h $= 20$ m/s.`,
        r`Chọn $t = 0$ là lúc bắt đầu phanh. Xe dừng hẳn khi $v(t) = 0$: giải ra thời điểm $t_1$.`,
        r`Quãng đường từ lúc phanh đến lúc dừng: $s = \displaystyle\int_0^{t_1} v(t)\,dt$.`,
        r`Đọc kĩ đề hỏi gì: quãng đường phanh, khoảng cách còn lại tới vật cản, hay cả đoạn đi trước khi phanh.`,
      ],
    },
    {
      type: "example",
      q: r`Một ô tô đang chạy với vận tốc $20$ m/s thì người lái đạp phanh. Từ lúc đó, ô tô chuyển động chậm dần đều với vận tốc $v(t) = 20 - 5t$ (m/s), $t$ là thời gian tính bằng giây kể từ lúc đạp phanh. Từ lúc đạp phanh đến khi dừng hẳn, ô tô đi được bao nhiêu mét?`,
      steps: [
        r`Xe dừng hẳn khi $v(t) = 0 \Leftrightarrow 20 - 5t = 0 \Leftrightarrow t = 4$ (giây).`,
        r`Quãng đường: $s = \displaystyle\int_0^4 (20 - 5t)\,dt$.`,
        r`$= \left(20t - \dfrac{5t^2}{2}\right)\Big|_0^4 = 80 - 40 = 40$.`,
        r`Ô tô đi thêm được $40$ m rồi mới dừng. Đây chính là diện tích tam giác được tô ở hình trên.`,
      ],
    },
    {
      type: "example",
      q: r`Một xe máy đang đứng yên thì bắt đầu chạy với gia tốc $a(t) = 6 - 2t$ (m/s$^2$), $0 \le t \le 3$, $t$ tính bằng giây. Tính quãng đường xe đi được trong $3$ giây đó.`,
      steps: [
        r`$v(t)$ là một nguyên hàm của $a(t)$: $v(t) = 6t - t^2 + C$.`,
        r`Lúc đầu xe đứng yên: $v(0) = 0 \Leftrightarrow C = 0$. Vậy $v(t) = 6t - t^2$.`,
        r`Trên $[0; 3]$: $v(t) = t(6 - t) \ge 0$ nên $s = \displaystyle\int_0^3 (6t - t^2)\,dt$.`,
        r`$= \left(3t^2 - \dfrac{t^3}{3}\right)\Big|_0^3 = 27 - 9 = 18$.`,
        r`Xe đi được $18$ m.`,
      ],
    },
    { type: "heading", text: "Tích phân của một tốc độ thay đổi" },
    {
      type: "key",
      title: "Từ tốc độ thay đổi đến lượng thay đổi",
      text: r`Nếu một đại lượng $Q(t)$ thay đổi với tốc độ $Q'(t)$ thì lượng thay đổi từ $t = a$ đến $t = b$ là $Q(b) - Q(a) = \displaystyle\int_a^b Q'(t)\,dt$. Ví dụ: tích phân của lưu lượng nước (lít/phút) cho thể tích nước đã chảy; tích phân của chi phí biên (đồng/sản phẩm) cho phần chi phí tăng thêm.`,
    },
    {
      type: "example",
      q: r`Nước chảy vào một bể với tốc độ $r(t) = 12 + 6\sqrt{t}$ (lít/phút), $t$ là số phút kể từ lúc mở vòi. Trong $9$ phút đầu, có bao nhiêu lít nước chảy vào bể?`,
      steps: [
        r`Lượng nước chảy vào: $V = \displaystyle\int_0^9 (12 + 6\sqrt{t})\,dt$.`,
        r`Một nguyên hàm của $12 + 6t^{\frac{1}{2}}$ là $F(t) = 12t + 4t\sqrt{t}$.`,
        r`$F(9) = 108 + 4 \cdot 9 \cdot 3 = 216$, $F(0) = 0$.`,
        r`Vậy có $216$ lít nước chảy vào bể.`,
      ],
    },
    { type: "heading", text: "Diện tích trong thực tế" },
    {
      type: "list",
      items: [
        r`Chọn hệ trục $Oxy$ cho gọn: thường đặt gốc $O$ ở chính giữa chân cổng, trục $Oy$ là trục đối xứng.`,
        r`Viết phương trình parabol $y = c - kx^2$ từ chiều cao (đỉnh) và chiều rộng (hai chân cổng).`,
        r`Tính diện tích bằng tích phân, rồi nhân với đơn giá nếu đề hỏi chi phí.`,
      ],
    },
    {
      type: "example",
      q: r`Một cổng chào có dạng parabol, chân cổng rộng $6$ m, đỉnh cổng cao $4{,}5$ m. Tính diện tích mặt cổng.`,
      figure: r`<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg"><path d="M58.8 175.6 L62.2 167.0 L65.7 158.6 L69.1 150.6 L72.5 142.9 L75.9 135.5 L79.4 128.3 L82.8 121.4 L86.2 114.9 L89.6 108.6 L93.1 102.6 L96.5 96.9 L99.9 91.5 L103.4 86.4 L106.8 81.6 L110.2 77.1 L113.6 72.9 L117.0 68.9 L120.5 65.3 L123.9 61.9 L127.3 58.9 L130.8 56.1 L134.2 53.6 L137.6 51.4 L141.0 49.5 L144.4 47.9 L147.9 46.6 L151.3 45.6 L154.7 44.8 L158.2 44.4 L161.6 44.3 L165.0 44.4 L168.4 44.8 L171.8 45.6 L175.3 46.6 L178.7 47.9 L182.1 49.5 L185.5 51.4 L189.0 53.6 L192.4 56.1 L195.8 58.9 L199.2 61.9 L202.7 65.3 L206.1 68.9 L209.5 72.9 L213.0 77.1 L216.4 81.6 L219.8 86.4 L223.2 91.5 L226.7 96.9 L230.1 102.6 L233.5 108.6 L236.9 114.9 L240.3 121.4 L243.8 128.3 L247.2 135.5 L250.6 142.9 L254.0 150.6 L257.5 158.6 L260.9 167.0 L264.3 175.6 L264.3 175.6 L260.9 175.6 L257.5 175.6 L254.0 175.6 L250.6 175.6 L247.2 175.6 L243.8 175.6 L240.3 175.6 L236.9 175.6 L233.5 175.6 L230.1 175.6 L226.7 175.6 L223.2 175.6 L219.8 175.6 L216.4 175.6 L213.0 175.6 L209.5 175.6 L206.1 175.6 L202.7 175.6 L199.2 175.6 L195.8 175.6 L192.4 175.6 L189.0 175.6 L185.5 175.6 L182.1 175.6 L178.7 175.6 L175.3 175.6 L171.8 175.6 L168.4 175.6 L165.0 175.6 L161.6 175.6 L158.2 175.6 L154.7 175.6 L151.3 175.6 L147.9 175.6 L144.4 175.6 L141.0 175.6 L137.6 175.6 L134.2 175.6 L130.8 175.6 L127.3 175.6 L123.9 175.6 L120.5 175.6 L117.0 175.6 L113.6 175.6 L110.2 175.6 L106.8 175.6 L103.4 175.6 L99.9 175.6 L96.5 175.6 L93.1 175.6 L89.6 175.6 L86.2 175.6 L82.8 175.6 L79.4 175.6 L75.9 175.6 L72.5 175.6 L69.1 175.6 L65.7 175.6 L62.2 175.6 L58.8 175.6 Z" fill="currentColor" opacity="0.15" stroke="none"/><path d="M22 175.6 H310 M161.6 202 V10" stroke="currentColor" fill="none"/><path d="M304 171.6 L310 175.6 L304 179.6 M157.6 16 L161.6 10 L165.6 16" stroke="currentColor" fill="none"/><text x="308" y="191.6" fill="currentColor" font-size="13" text-anchor="end">x</text><text x="169.6" y="17" fill="currentColor" font-size="13" text-anchor="start">y</text><text x="155.6" y="190.6" fill="currentColor" font-size="13" text-anchor="end">O</text><path d="M58.8 175.6 L62.2 167.0 L65.7 158.6 L69.1 150.6 L72.5 142.9 L75.9 135.5 L79.4 128.3 L82.8 121.4 L86.2 114.9 L89.6 108.6 L93.1 102.6 L96.5 96.9 L99.9 91.5 L103.4 86.4 L106.8 81.6 L110.2 77.1 L113.6 72.9 L117.0 68.9 L120.5 65.3 L123.9 61.9 L127.3 58.9 L130.8 56.1 L134.2 53.6 L137.6 51.4 L141.0 49.5 L144.4 47.9 L147.9 46.6 L151.3 45.6 L154.7 44.8 L158.2 44.4 L161.6 44.3 L165.0 44.4 L168.4 44.8 L171.8 45.6 L175.3 46.6 L178.7 47.9 L182.1 49.5 L185.5 51.4 L189.0 53.6 L192.4 56.1 L195.8 58.9 L199.2 61.9 L202.7 65.3 L206.1 68.9 L209.5 72.9 L213.0 77.1 L216.4 81.6 L219.8 86.4 L223.2 91.5 L226.7 96.9 L230.1 102.6 L233.5 108.6 L236.9 114.9 L240.3 121.4 L243.8 128.3 L247.2 135.5 L250.6 142.9 L254.0 150.6 L257.5 158.6 L260.9 167.0 L264.3 175.6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M58.8 172.6 v6" stroke="currentColor" fill="none"/><text x="58.8" y="190.6" fill="currentColor" font-size="13" text-anchor="middle">−3</text><path d="M264.3 172.6 v6" stroke="currentColor" fill="none"/><text x="264.3" y="190.6" fill="currentColor" font-size="13" text-anchor="middle">3</text><path d="M158.6 44.3 h6" stroke="currentColor" fill="none"/><text x="154.6" y="48.3" fill="currentColor" font-size="13" text-anchor="end"></text><text x="156.4" y="37.0" fill="currentColor" font-size="13" text-anchor="end">4,5</text><text x="219.8" y="70.5" fill="currentColor" font-size="13" text-anchor="start">y = 4,5 − 0,5x²</text></svg>`,
      steps: [
        r`Chọn hệ trục như hình: gốc $O$ ở giữa chân cổng. Parabol có đỉnh $(0; 4{,}5)$ nên có dạng $y = 4{,}5 - kx^2$.`,
        r`Chân cổng tại $x = 3$: $4{,}5 - 9k = 0 \Leftrightarrow k = 0{,}5$. Vậy $y = 4{,}5 - 0{,}5x^2$.`,
        r`$S = \displaystyle\int_{-3}^3 (4{,}5 - 0{,}5x^2)\,dx = \left(4{,}5x - \dfrac{x^3}{6}\right)\Big|_{-3}^3$.`,
        r`$= (13{,}5 - 4{,}5) - (-13{,}5 + 4{,}5) = 9 + 9 = 18$.`,
        r`Diện tích mặt cổng là $18\ \text{m}^2$.`,
      ],
    },
    {
      type: "text",
      text: r`Kiểm tra nhanh: hình giới hạn bởi một parabol và dây cung vuông góc với trục đối xứng có diện tích bằng $\dfrac{2}{3}$ chiều rộng nhân chiều cao. Ở ví dụ trên: $\dfrac{2}{3} \cdot 6 \cdot 4{,}5 = 18$. Chỉ dùng để soát kết quả, bài tự luận vẫn nên trình bày bằng tích phân.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Để nguyên km/h trong khi thời gian tính bằng giây. Lấy tích phân quá thời điểm xe dừng: sau khi dừng, công thức $v(t)$ không còn đúng. Quên vận tốc ban đầu khi tìm $v(t)$ từ gia tốc. Quên cộng lượng có sẵn (nước trong bể, quãng đường đã đi trước khi phanh) khi đề hỏi tổng.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một vật chuyển động thẳng với vận tốc $v(t) = 3t^2 + 2t$ (m/s), $t$ tính bằng giây. Quãng đường vật đi được từ $t = 1$ đến $t = 3$ là`,
      options: [r`$32$ m`, r`$34$ m`, r`$36$ m`, r`$38$ m`],
      answer: 1,
      steps: [
        r`$v(t) > 0$ trên $[1; 3]$ nên $s = \displaystyle\int_1^3 (3t^2 + 2t)\,dt$.`,
        r`$= (t^3 + t^2)\Big|_1^3 = (27 + 9) - (1 + 1)$.`,
        r`$= 34$. Vật đi được $34$ m.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ở một xưởng may, khi đã làm được $x$ sản phẩm thì chi phí để làm thêm một sản phẩm nữa xấp xỉ $C'(x) = 50 - 0{,}2x$ (nghìn đồng/sản phẩm), $0 \le x \le 200$. Khi tăng sản lượng từ $100$ lên $200$ sản phẩm, chi phí tăng thêm bao nhiêu?`,
      options: [r`$1$ triệu đồng`, r`$3$ triệu đồng`, r`$5$ triệu đồng`, r`$2$ triệu đồng`],
      answer: 3,
      steps: [
        r`Chi phí tăng thêm: $C(200) - C(100) = \displaystyle\int_{100}^{200} (50 - 0{,}2x)\,dx$.`,
        r`$= (50x - 0{,}1x^2)\Big|_{100}^{200}$.`,
        r`$= (10000 - 4000) - (5000 - 1000) = 6000 - 4000 = 2000$ (nghìn đồng).`,
        r`Vậy chi phí tăng thêm $2$ triệu đồng.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một ô tô đang chạy với vận tốc $54$ km/h thì người lái đạp phanh. Từ lúc đó, ô tô chuyển động chậm dần đều với vận tốc $v(t) = 15 - 3t$ (m/s), $t$ là thời gian tính bằng giây kể từ lúc đạp phanh.`,
      statements: [
        {
          text: r`Lúc bắt đầu đạp phanh, vận tốc của ô tô là $15$ m/s.`,
          answer: true,
          explain: r`$54$ km/h $= \dfrac{54000}{3600}$ m/s $= 15$ m/s, khớp với $v(0) = 15$.`,
        },
        {
          text: r`Ô tô dừng hẳn sau $5$ giây kể từ lúc đạp phanh.`,
          answer: true,
          explain: r`$v(t) = 0 \Leftrightarrow 15 - 3t = 0 \Leftrightarrow t = 5$.`,
        },
        {
          text: r`Từ lúc đạp phanh đến khi dừng hẳn, ô tô đi được $75$ m.`,
          answer: false,
          steps: [
            r`$s = \displaystyle\int_0^5 (15 - 3t)\,dt = \left(15t - \dfrac{3t^2}{2}\right)\Big|_0^5$.`,
            r`$= 75 - 37{,}5 = 37{,}5$.`,
            r`Ô tô đi được $37{,}5$ m. Số $75$ là $15 \cdot 5$, chỉ đúng nếu xe giữ nguyên vận tốc.`,
          ],
        },
        {
          text: r`Trong giây cuối cùng trước khi dừng hẳn, ô tô đi được $3$ m.`,
          answer: false,
          steps: [
            r`Giây cuối cùng là từ $t = 4$ đến $t = 5$.`,
            r`$\displaystyle\int_4^5 (15 - 3t)\,dt = \left(15t - \dfrac{3t^2}{2}\right)\Big|_4^5 = 37{,}5 - (60 - 24)$.`,
            r`$= 37{,}5 - 36 = 1{,}5$.`,
            r`Ô tô chỉ đi được $1{,}5$ m, không phải $3$ m.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một bồn đang chứa $200$ lít nước. Người ta mở van xả, nước chảy ra với tốc độ $r(t) = 20 - 2t$ (lít/phút), trong đó $t$ là số phút kể từ lúc mở van, $0 \le t \le 10$.`,
      statements: [
        {
          text: r`Càng về sau, nước chảy ra càng nhanh.`,
          answer: false,
          explain: r`$r(t) = 20 - 2t$ giảm khi $t$ tăng: lúc mở van là $20$ lít/phút, đến phút thứ $10$ thì bằng $0$.`,
        },
        {
          text: r`Trong $5$ phút đầu, có $75$ lít nước chảy ra.`,
          answer: true,
          steps: [
            r`Lượng nước chảy ra: $\displaystyle\int_0^5 (20 - 2t)\,dt = (20t - t^2)\Big|_0^5$.`,
            r`$= 100 - 25 = 75$.`,
            r`Vậy có $75$ lít nước chảy ra.`,
          ],
        },
        {
          text: r`Lượng nước chảy ra trong $5$ phút sau (từ phút thứ $5$ đến phút thứ $10$) bằng lượng nước chảy ra trong $5$ phút đầu.`,
          answer: false,
          steps: [
            r`$\displaystyle\int_5^{10} (20 - 2t)\,dt = (20t - t^2)\Big|_5^{10}$.`,
            r`$= (200 - 100) - (100 - 25) = 25$.`,
            r`$5$ phút sau chỉ chảy ra $25$ lít, ít hơn $75$ lít của $5$ phút đầu.`,
          ],
        },
        {
          text: r`Sau $10$ phút, trong bồn còn $100$ lít nước.`,
          answer: true,
          steps: [
            r`Lượng nước chảy ra trong $10$ phút: $\displaystyle\int_0^{10} (20 - 2t)\,dt = (20t - t^2)\Big|_0^{10} = 200 - 100 = 100$ (lít).`,
            r`Lượng nước còn lại: $200 - 100 = 100$.`,
            r`Vậy bồn còn $100$ lít nước.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một đoàn tàu đang đứng yên thì rời ga với gia tốc $a(t) = 1{,}2 - 0{,}1t$ (m/s$^2$), $0 \le t \le 12$, $t$ tính bằng giây. Trong $12$ giây đó, đoàn tàu đi được bao nhiêu mét?`,
      answer: "57,6",
      steps: [
        r`$v(t) = 1{,}2t - 0{,}05t^2 + C$. Tàu xuất phát từ đứng yên: $v(0) = 0 \Leftrightarrow C = 0$.`,
        r`Trên $[0; 12]$: $v(t) = t(1{,}2 - 0{,}05t) \ge 0$ nên $s = \displaystyle\int_0^{12} (1{,}2t - 0{,}05t^2)\,dt$.`,
        r`$= \left(0{,}6t^2 - \dfrac{t^3}{60}\right)\Big|_0^{12}$.`,
        r`$= 0{,}6 \cdot 144 - \dfrac{1728}{60} = 86{,}4 - 28{,}8 = 57{,}6$.`,
        r`Đoàn tàu đi được $57{,}6$ m.`,
      ],
    },
    {
      kind: "short",
      q: r`Một biển hiệu có dạng hình phẳng giới hạn bởi một parabol và một đoạn thẳng nằm ngang: đáy biển rộng $4$ m, đỉnh parabol cao hơn đáy $3$ m. Người ta sơn toàn bộ mặt biển với giá $150$ nghìn đồng mỗi mét vuông. Chi phí sơn là bao nhiêu nghìn đồng?`,
      answer: "1200",
      steps: [
        r`Chọn hệ trục: gốc $O$ ở giữa đáy biển, $Oy$ đi qua đỉnh. Parabol có dạng $y = 3 - kx^2$.`,
        r`Parabol đi qua điểm $(2; 0)$: $3 - 4k = 0 \Leftrightarrow k = \dfrac{3}{4}$. Vậy $y = 3 - \dfrac{3}{4}x^2$.`,
        r`$S = \displaystyle\int_{-2}^2 \left(3 - \dfrac{3}{4}x^2\right) dx = \left(3x - \dfrac{x^3}{4}\right)\Big|_{-2}^2$.`,
        r`$= (6 - 2) - (-6 + 2) = 8$ (m$^2$).`,
        r`Chi phí: $8 \cdot 150 = 1200$ (nghìn đồng).`,
      ],
    },
  ],
};
