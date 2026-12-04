// Vật lí 11, chương 1: Vận tốc và gia tốc trong dao động điều hoà.
const r = String.raw;

export default {
  title: "Vận tốc và gia tốc trong dao động điều hoà",
  goals: [
    r`Viết được phương trình vận tốc $v = -\omega A\sin(\omega t + \varphi)$ và gia tốc $a = -\omega^2 x$.`,
    r`Tính được tốc độ cực đại $v_{\max} = \omega A$ và gia tốc cực đại $a_{\max} = \omega^2 A$.`,
    r`Dùng được hệ thức $A^2 = x^2 + \dfrac{v^2}{\omega^2}$ để tính vận tốc ở một li độ.`,
    r`Nêu được quan hệ pha giữa li độ, vận tốc và gia tốc.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ngồi trên xích đu, em thấy mình bay nhanh nhất khi đi qua điểm thấp nhất, còn ở hai đầu thì như dừng lại một chút. Ở hai đầu ấy, em lại bị "giật" mạnh nhất. Bài này giải thích hai cảm giác đó bằng vận tốc và gia tốc.`,
    },
    { type: "heading", text: "Vận tốc" },
    {
      type: "text",
      text: r`Vận tốc là tốc độ thay đổi của li độ theo thời gian. Với $x = A\cos(\omega t + \varphi)$, lấy đạo hàm theo $t$ ta được phương trình vận tốc.`,
    },
    {
      type: "key",
      title: "Phương trình vận tốc",
      text: r`$v = x' = -\omega A\sin(\omega t + \varphi) = \omega A\cos\left(\omega t + \varphi + \dfrac{\pi}{2}\right)$. Vận tốc biến thiên điều hoà cùng tần số với li độ và sớm pha $\dfrac{\pi}{2}$ so với li độ. Ở vị trí cân bằng, tốc độ cực đại $v_{\max} = \omega A$. Ở hai biên, $v = 0$.`,
    },
    { type: "heading", text: "Gia tốc" },
    {
      type: "key",
      title: "Phương trình gia tốc",
      text: r`$a = v' = -\omega^2 A\cos(\omega t + \varphi) = -\omega^2 x$. Gia tốc luôn ngược dấu với li độ, tức là luôn hướng về vị trí cân bằng. Gia tốc ngược pha với li độ. Ở hai biên, độ lớn gia tốc cực đại $a_{\max} = \omega^2 A$. Ở vị trí cân bằng, $a = 0$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 262" fill="none" stroke="currentColor" stroke-width="1.6"><g stroke-width="1" stroke-dasharray="4 3"><line x1="120" y1="15" x2="120" y2="235"/><line x1="180" y1="15" x2="180" y2="235"/><line x1="240" y1="15" x2="240" y2="235"/><line x1="300" y1="15" x2="300" y2="235"/></g><line x1="60" y1="45" x2="312" y2="45"/><line x1="60" y1="77" x2="60" y2="13"/><polyline stroke="#38b6ff" stroke-width="2.2" points="60,21 63.8,21.1 67.5,21.5 71.2,22 75,22.8 78.8,23.8 82.5,25 86.2,26.4 90,28 93.8,29.8 97.5,31.7 101.2,33.7 105,35.8 108.8,38 112.5,40.3 116.2,42.6 120,45 123.8,47.4 127.5,49.7 131.2,52 135,54.2 138.8,56.3 142.5,58.3 146.2,60.2 150,62 153.8,63.6 157.5,65 161.2,66.2 165,67.2 168.8,68 172.5,68.5 176.2,68.9 180,69 183.8,68.9 187.5,68.5 191.2,68 195,67.2 198.8,66.2 202.5,65 206.2,63.6 210,62 213.8,60.2 217.5,58.3 221.2,56.3 225,54.2 228.8,52 232.5,49.7 236.2,47.4 240,45 243.8,42.6 247.5,40.3 251.2,38 255,35.8 258.8,33.7 262.5,31.7 266.2,29.8 270,28 273.8,26.4 277.5,25 281.2,23.8 285,22.8 288.8,22 292.5,21.5 296.2,21.1 300,21"/><line x1="60" y1="125" x2="312" y2="125"/><line x1="60" y1="157" x2="60" y2="93"/><polyline stroke-width="2" points="60,125 63.8,127.4 67.5,129.7 71.2,132 75,134.2 78.8,136.3 82.5,138.3 86.2,140.2 90,142 93.8,143.6 97.5,145 101.2,146.2 105,147.2 108.8,148 112.5,148.5 116.2,148.9 120,149 123.8,148.9 127.5,148.5 131.2,148 135,147.2 138.8,146.2 142.5,145 146.2,143.6 150,142 153.8,140.2 157.5,138.3 161.2,136.3 165,134.2 168.8,132 172.5,129.7 176.2,127.4 180,125 183.8,122.6 187.5,120.3 191.2,118 195,115.8 198.8,113.7 202.5,111.7 206.2,109.8 210,108 213.8,106.4 217.5,105 221.2,103.8 225,102.8 228.8,102 232.5,101.5 236.2,101.1 240,101 243.8,101.1 247.5,101.5 251.2,102 255,102.8 258.8,103.8 262.5,105 266.2,106.4 270,108 273.8,109.8 277.5,111.7 281.2,113.7 285,115.8 288.8,118 292.5,120.3 296.2,122.6 300,125"/><line x1="60" y1="205" x2="312" y2="205"/><line x1="60" y1="237" x2="60" y2="173"/><polyline stroke-width="2" points="60,229 63.8,228.9 67.5,228.5 71.2,228 75,227.2 78.8,226.2 82.5,225 86.2,223.6 90,222 93.8,220.2 97.5,218.3 101.2,216.3 105,214.2 108.8,212 112.5,209.7 116.2,207.4 120,205 123.8,202.6 127.5,200.3 131.2,198 135,195.8 138.8,193.7 142.5,191.7 146.2,189.8 150,188 153.8,186.4 157.5,185 161.2,183.8 165,182.8 168.8,182 172.5,181.5 176.2,181.1 180,181 183.8,181.1 187.5,181.5 191.2,182 195,182.8 198.8,183.8 202.5,185 206.2,186.4 210,188 213.8,189.8 217.5,191.7 221.2,193.7 225,195.8 228.8,198 232.5,200.3 236.2,202.6 240,205 243.8,207.4 247.5,209.7 251.2,212 255,214.2 258.8,216.3 262.5,218.3 266.2,220.2 270,222 273.8,223.6 277.5,225 281.2,226.2 285,227.2 288.8,228 292.5,228.5 296.2,228.9 300,229"/><g fill="currentColor" stroke="none"><text x="46" y="49" font-size="13" text-anchor="end">x</text><path d="M318 45 l-10 -4.5 v9 z"/><text x="46" y="129" font-size="13" text-anchor="end">v</text><path d="M318 125 l-10 -4.5 v9 z"/><text x="46" y="209" font-size="13" text-anchor="end">a</text><path d="M318 205 l-10 -4.5 v9 z"/><text x="120" y="252" font-size="11" text-anchor="middle">T/4</text><text x="180" y="252" font-size="11" text-anchor="middle">T/2</text><text x="240" y="252" font-size="11" text-anchor="middle">3T/4</text><text x="300" y="252" font-size="11" text-anchor="middle">T</text><text x="56" y="252" font-size="11" text-anchor="middle">0</text></g></svg>`,
      caption: r`Đồ thị li độ x, vận tốc v và gia tốc a trong một chu kì (pha ban đầu bằng 0). Lúc x = 0 thì v có độ lớn cực đại và a = 0. Lúc x = ±A thì v = 0 và a có độ lớn cực đại.`,
    },
    {
      type: "text",
      text: r`Khi vật đi từ vị trí cân bằng ra biên, vận tốc và gia tốc ngược chiều nhau: vật chuyển động chậm dần. Khi vật đi từ biên về vị trí cân bằng, vận tốc và gia tốc cùng chiều: vật chuyển động nhanh dần. Chuyển động này không đều, vì gia tốc thay đổi liên tục.`,
    },
    {
      type: "example",
      q: r`Một vật dao động điều hoà theo phương trình $x = 5\cos(4\pi t)\ \mathrm{cm}$. Tính tốc độ cực đại và độ lớn gia tốc cực đại của vật. Lấy $\pi \approx 3{,}14$ và $\pi^2 \approx 10$.`,
      steps: [
        r`Đọc phương trình: $A = 5\ \mathrm{cm}$, $\omega = 4\pi\ \mathrm{rad/s}$.`,
        r`$v_{\max} = \omega A = 4\pi \cdot 5 = 20\pi \approx 62{,}8\ \mathrm{cm/s}$.`,
        r`$a_{\max} = \omega^2 A = 16\pi^2 \cdot 5 \approx 16 \cdot 10 \cdot 5 = 800\ \mathrm{cm/s^2}$.`,
        r`Đổi đơn vị: $a_{\max} \approx 8\ \mathrm{m/s^2}$.`,
      ],
    },
    { type: "heading", text: "Liên hệ giữa li độ và vận tốc" },
    {
      type: "text",
      text: r`Từ $x = A\cos(\omega t + \varphi)$ và $\dfrac{v}{\omega} = -A\sin(\omega t + \varphi)$, dùng $\cos^2 + \sin^2 = 1$ ta được một hệ thức không chứa thời gian. Hệ thức này giúp tính vận tốc khi chỉ biết li độ.`,
    },
    {
      type: "key",
      title: "Hệ thức độc lập với thời gian",
      text: r`$A^2 = x^2 + \dfrac{v^2}{\omega^2}$, suy ra $|v| = \omega\sqrt{A^2 - x^2}$. Ngoài ra $a = -\omega^2 x$.`,
    },
    {
      type: "example",
      q: r`Một vật dao động điều hoà với biên độ $10\ \mathrm{cm}$, tần số góc $5\ \mathrm{rad/s}$. Tính tốc độ và gia tốc của vật khi nó ở li độ $x = 6\ \mathrm{cm}$.`,
      steps: [
        r`$|v| = \omega\sqrt{A^2 - x^2} = 5\sqrt{10^2 - 6^2} = 5\sqrt{64}$.`,
        r`$|v| = 5 \cdot 8 = 40\ \mathrm{cm/s}$.`,
        r`$a = -\omega^2 x = -25 \cdot 6 = -150\ \mathrm{cm/s^2}$.`,
        r`Vậy tốc độ là $40\ \mathrm{cm/s}$, gia tốc là $-1{,}5\ \mathrm{m/s^2}$ (hướng về vị trí cân bằng, ngược chiều dương).`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$v = -\omega A\sin(\omega t + \varphi)$, $v_{\max} = \omega A$ ở vị trí cân bằng, $v = 0$ ở biên. $a = -\omega^2 x$, $a_{\max} = \omega^2 A$ ở biên, $a = 0$ ở vị trí cân bằng. Vận tốc sớm pha $\dfrac{\pi}{2}$ so với li độ; gia tốc ngược pha với li độ và luôn hướng về vị trí cân bằng. $A^2 = x^2 + \dfrac{v^2}{\omega^2}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ gia tốc lớn nhất ở vị trí cân bằng vì vật chạy nhanh nhất ở đó. Thực ra ở vị trí cân bằng $a = 0$; gia tốc lớn nhất ở biên.`,
        r`Lỗi hay gặp: quên đổi đơn vị. Nếu $A$ tính bằng cm thì $v$ ra cm/s và $a$ ra $\mathrm{cm/s^2}$.`,
        r`Lỗi hay gặp: gọi dao động điều hoà là chuyển động "nhanh dần đều" hay "chậm dần đều". Gia tốc thay đổi liên tục nên chuyển động không đều.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong dao động điều hoà, gia tốc của vật có độ lớn cực đại khi vật`,
      options: [r`ở vị trí biên.`, r`đi qua vị trí cân bằng.`, r`có vận tốc cực đại.`, r`ở li độ bằng nửa biên độ.`],
      answer: 0,
      explain: r`Độ lớn gia tốc $|a| = \omega^2|x|$ lớn nhất khi $|x| = A$, tức là ở vị trí biên. Ở vị trí cân bằng thì $a = 0$ còn vận tốc mới cực đại.`,
    },
    {
      kind: "choice",
      q: r`Một vật dao động điều hoà theo phương trình $x = 8\cos(5t)\ \mathrm{cm}$ ($t$ tính bằng giây). Tốc độ cực đại của vật là`,
      options: [r`$8\ \mathrm{cm/s}$.`, r`$1{,}6\ \mathrm{cm/s}$.`, r`$40\ \mathrm{cm/s}$.`, r`$200\ \mathrm{cm/s}$.`],
      answer: 2,
      steps: [r`Đọc phương trình: $A = 8\ \mathrm{cm}$, $\omega = 5\ \mathrm{rad/s}$.`, r`$v_{\max} = \omega A = 5 \cdot 8 = 40\ \mathrm{cm/s}$.`],
    },
    {
      kind: "tf",
      q: r`Một vật dao động điều hoà với biên độ $6\ \mathrm{cm}$ và tần số góc $2\pi\ \mathrm{rad/s}$. Lấy $\pi \approx 3{,}14$ và $\pi^2 \approx 10$.`,
      statements: [
        { text: r`Tốc độ cực đại của vật xấp xỉ $37{,}7\ \mathrm{cm/s}$.`, answer: true, explain: r`$v_{\max} = \omega A = 2\pi \cdot 6 = 12\pi \approx 37{,}7\ \mathrm{cm/s}$.` },
        { text: r`Vận tốc và li độ của vật luôn cùng dấu.`, answer: false, explain: r`Vận tốc sớm pha $\dfrac{\pi}{2}$ so với li độ. Khi vật đi từ biên dương về vị trí cân bằng, $x > 0$ nhưng $v < 0$.` },
        {
          text: r`Khi vật ở li độ $x = 3\ \mathrm{cm}$, gia tốc của vật là $-120\ \mathrm{cm/s^2}$.`,
          answer: true,
          steps: [r`$\omega^2 = (2\pi)^2 = 4\pi^2 \approx 40\ \mathrm{rad^2/s^2}$.`, r`$a = -\omega^2 x = -40 \cdot 3 = -120\ \mathrm{cm/s^2}$. Phát biểu đúng.`],
        },
        { text: r`Khi đi từ vị trí cân bằng ra biên, vật chuyển động nhanh dần.`, answer: false, explain: r`Ra biên, gia tốc hướng về vị trí cân bằng, ngược chiều vận tốc, nên vật chuyển động chậm dần và dừng lại ở biên.` },
      ],
    },
    {
      kind: "short",
      q: r`Một vật dao động điều hoà với biên độ $5\ \mathrm{cm}$, tốc độ cực đại $50\ \mathrm{cm/s}$. Độ lớn gia tốc cực đại của vật bằng bao nhiêu $\mathrm{m/s^2}$?`,
      answer: "5",
      steps: [
        r`$\omega = \dfrac{v_{\max}}{A} = \dfrac{50}{5} = 10\ \mathrm{rad/s}$.`,
        r`$a_{\max} = \omega^2 A = 100 \cdot 5 = 500\ \mathrm{cm/s^2}$.`,
        r`Đổi đơn vị: $a_{\max} = 5\ \mathrm{m/s^2}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vật dao động điều hoà với biên độ $10\ \mathrm{cm}$, chu kì $1\ \mathrm{s}$. Tốc độ của vật khi nó ở li độ $6\ \mathrm{cm}$ bằng bao nhiêu cm/s? (Lấy $\pi \approx 3{,}14$, làm tròn đến hàng đơn vị.)`,
      answer: "50",
      steps: [
        r`$\omega = \dfrac{2\pi}{T} = 2\pi\ \mathrm{rad/s}$.`,
        r`$|v| = \omega\sqrt{A^2 - x^2} = 2\pi\sqrt{10^2 - 6^2} = 2\pi \cdot 8 = 16\pi$.`,
        r`$|v| \approx 16 \cdot 3{,}14 = 50{,}24\ \mathrm{cm/s}$.`,
        r`Làm tròn: $50\ \mathrm{cm/s}$.`,
      ],
    },
  ],
};
