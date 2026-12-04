// Vật lí 10, chương 3: Trọng lực và lực căng.
const r = String.raw;

export default {
  title: "Trọng lực và lực căng",
  goals: [
    r`Nêu được trọng lực, trọng tâm, trọng lượng và tính được trọng lượng $P = mg$.`,
    r`Phân biệt được khối lượng và trọng lượng.`,
    r`Nêu được đặc điểm của lực căng dây và biểu diễn được nó trên hình.`,
    r`Tính được lực căng dây khi vật treo cân bằng hoặc chuyển động có gia tốc theo phương thẳng đứng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Một nhà du hành mang theo chiếc ba lô nặng trịch lên Mặt Trăng. Ở đó, anh nhấc ba lô lên nhẹ tênh. Chiếc ba lô không hề bị bớt đi thứ gì. Vậy cái gì đã thay đổi? Bài này phân biệt hai thứ hay bị nhầm: khối lượng và trọng lượng.`,
    },
    { type: "heading", text: "Trọng lực và trọng lượng" },
    {
      type: "key",
      title: "Trọng lực",
      text: r`Trọng lực là lực hấp dẫn do Trái Đất tác dụng lên vật. Trọng lực có phương thẳng đứng, chiều từ trên xuống, đặt tại một điểm đặc biệt của vật gọi là trọng tâm. Độ lớn của trọng lực gọi là trọng lượng: $P = mg$, với $m$ (kg) là khối lượng, $g$ (m/s²) là gia tốc rơi tự do, $P$ (N) là trọng lượng.`,
    },
    {
      type: "list",
      items: [
        r`Gần mặt đất, $g \approx 9{,}8\ \mathrm{m/s^2}$ (bài tập thường lấy tròn $10\ \mathrm{m/s^2}$). Trên Mặt Trăng, $g \approx 1{,}6\ \mathrm{m/s^2}$.`,
        r`Khối lượng (kg) là lượng chất và mức quán tính của vật, không đổi dù vật ở đâu. Trọng lượng (N) là một lực, thay đổi theo $g$ ở từng nơi.`,
        r`Với vật đồng chất, có dạng hình học đối xứng (thanh thẳng, quả cầu, tấm hình chữ nhật), trọng tâm nằm ở tâm đối xứng.`,
      ],
    },
    {
      type: "text",
      text: r`Ví dụ: chiếc ba lô $20\ \mathrm{kg}$ có trọng lượng khoảng $20 \cdot 9{,}8 = 196\ \mathrm{N}$ trên Trái Đất, nhưng chỉ khoảng $20 \cdot 1{,}6 = 32\ \mathrm{N}$ trên Mặt Trăng. Khối lượng của nó vẫn là $20\ \mathrm{kg}$.`,
    },
    { type: "heading", text: "Lực căng dây" },
    {
      type: "key",
      title: "Lực căng dây",
      text: r`Khi một sợi dây bị kéo căng, dây tác dụng lên vật buộc ở hai đầu một lực gọi là lực căng $\vec{T}$. Lực căng có điểm đặt tại chỗ đầu dây gắn với vật, phương trùng với sợi dây, chiều hướng từ hai đầu dây vào phần giữa của dây. Với dây nhẹ, không dãn, lực căng ở mọi điểm trên dây có cùng độ lớn.`,
    },
    {
      type: "example",
      q: r`Một vật khối lượng $3\ \mathrm{kg}$ được treo đứng yên bằng một sợi dây nhẹ buộc vào trần nhà. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Tính lực căng của dây.`,
      steps: [
        r`Vật chịu hai lực: trọng lực $\vec{P}$ hướng xuống và lực căng $\vec{T}$ hướng lên dọc theo dây.`,
        r`Vật đứng yên nên hai lực cân bằng: $T = P = mg$.`,
        r`$T = 3 \cdot 9{,}8 = 29{,}4\ \mathrm{N}$.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 170" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="30" x2="280" y2="30"/><g stroke-width="1"><path d="M60 30 l-10 -10 M90 30 l-10 -10 M120 30 l-10 -10 M150 30 l-10 -10 M180 30 l-10 -10 M210 30 l-10 -10 M240 30 l-10 -10 M270 30 l-10 -10"/></g><line x1="90" y1="30" x2="160" y2="70"/><line x1="230" y1="30" x2="160" y2="70"/><line x1="160" y1="70" x2="160" y2="30" stroke-width="1" stroke-dasharray="4 3"/><circle cx="160" cy="84" r="14"/><g stroke="#38b6ff" stroke-width="2.4"><line x1="160" y1="70" x2="125.3" y2="50.2"/><line x1="160" y1="70" x2="194.7" y2="50.2"/><line x1="160" y1="84" x2="160" y2="140"/></g><path d="M160 48 A22 22 0 0 0 179 59" stroke-width="1.2"/><g fill="#38b6ff" stroke="none"><path d="M116.6 45.2 L127.5 46.2 L123 54.1 z"/><path d="M203.4 45.2 L197 54.1 L192.5 46.2 z"/><path d="M160 150 l-4.5 -10 h9 z"/></g><g fill="currentColor" stroke="none"><text x="112" y="70" font-size="15" text-anchor="middle">T₁</text><text x="208" y="70" font-size="15" text-anchor="middle">T₂</text><text x="172" y="140" font-size="15">P</text><text x="168" y="46" font-size="13">α</text></g></svg>`,
      caption: r`Đèn treo bằng hai sợi dây đối xứng, mỗi dây hợp với phương thẳng đứng góc α. Ba lực T₁, T₂, P cân bằng nhau.`,
    },
    {
      type: "example",
      q: r`Một chiếc đèn khối lượng $2\ \mathrm{kg}$ được treo bằng hai sợi dây nhẹ giống nhau, đối xứng như hình trên. Mỗi dây hợp với phương thẳng đứng góc $\alpha = 60^\circ$. Lấy $g = 10\ \mathrm{m/s^2}$. Tính lực căng mỗi dây.`,
      steps: [
        r`Đèn đứng yên nên $\vec{T}_1 + \vec{T}_2 + \vec{P} = \vec{0}$. Do đối xứng, $T_1 = T_2 = T$.`,
        r`Theo phương ngang, thành phần nằm ngang của hai lực căng triệt tiêu nhau.`,
        r`Theo phương thẳng đứng: $2T\cos\alpha = P = mg = 2 \cdot 10 = 20\ \mathrm{N}$.`,
        r`$T = \dfrac{20}{2\cos 60^\circ} = \dfrac{20}{2 \cdot 0{,}5}$.`,
        r`$T = 20\ \mathrm{N}$: mỗi dây căng bằng cả trọng lượng đèn, vì dây chếch nhiều.`,
      ],
    },
    {
      type: "text",
      text: r`Góc $\alpha$ càng lớn (dây càng gần nằm ngang) thì $\cos\alpha$ càng nhỏ, lực căng càng lớn. Vì vậy dây phơi quần áo kéo càng thẳng thì càng dễ đứt.`,
    },
    {
      type: "text",
      text: r`Khi vật treo chuyển động có gia tốc theo phương thẳng đứng (ví dụ trong thang máy), dùng định luật 2 Newton. Chọn chiều dương hướng lên: $T - mg = ma$, suy ra $T = m(g + a)$. Gia tốc hướng lên thì $T > mg$; gia tốc hướng xuống thì $T < mg$.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Trọng lực: thẳng đứng, hướng xuống, đặt tại trọng tâm, độ lớn $P = mg$. Khối lượng không đổi, trọng lượng đổi theo $g$. Lực căng dây: dọc theo dây, kéo vật về phía dây. Vật treo đứng yên hoặc chuyển động thẳng đều: $T = mg$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nói "vật nặng 5 kg" khi muốn nói trọng lượng. Trọng lượng đo bằng niutơn, vật $5\ \mathrm{kg}$ có trọng lượng khoảng $49\ \mathrm{N}$.`,
        r`Lỗi hay gặp: vẽ lực căng hướng ra xa sợi dây (đẩy vật). Dây chỉ có thể kéo, không thể đẩy.`,
        r`Lỗi hay gặp: với hai dây chếch, chia đôi trọng lượng $T = \dfrac{P}{2}$. Phải tính $T = \dfrac{P}{2\cos\alpha}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một nhà du hành có khối lượng $50\ \mathrm{kg}$. Trên Mặt Trăng, nơi $g = 1{,}6\ \mathrm{m/s^2}$, trọng lượng của người đó là`,
      options: [r`$50\ \mathrm{N}$.`, r`$490\ \mathrm{N}$.`, r`$31{,}25\ \mathrm{N}$.`, r`$80\ \mathrm{N}$.`],
      answer: 3,
      steps: [r`$P = mg$ với $g$ tại Mặt Trăng.`, r`$P = 50 \cdot 1{,}6 = 80\ \mathrm{N}$.`],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào sau đây về lực căng của một sợi dây treo vật là đúng?`,
      options: [
        r`Lực căng có phương trùng với sợi dây và kéo vật về phía dây.`,
        r`Lực căng luôn có phương thẳng đứng, hướng lên.`,
        r`Lực căng luôn bằng trọng lượng của vật treo.`,
        r`Lực căng có chiều hướng ra xa sợi dây, đẩy vật đi.`,
      ],
      answer: 0,
      explain: r`Lực căng nằm dọc theo sợi dây và luôn kéo vật về phía dây. Nó chỉ thẳng đứng khi dây thẳng đứng, và chỉ bằng trọng lượng khi vật treo trên một dây và cân bằng.`,
    },
    {
      kind: "tf",
      q: r`Một vật $4\ \mathrm{kg}$ được treo bằng một sợi dây nhẹ vào trần một thang máy. Lấy $g = 9{,}8\ \mathrm{m/s^2}$.`,
      statements: [
        { text: r`Khi thang máy đứng yên, lực căng dây là $39{,}2\ \mathrm{N}$.`, answer: true, steps: [r`Vật cân bằng: $T = mg = 4 \cdot 9{,}8 = 39{,}2\ \mathrm{N}$. Phát biểu đúng.`] },
        { text: r`Khi thang máy đi xuống thẳng đều, lực căng dây nhỏ hơn $39{,}2\ \mathrm{N}$.`, answer: false, explain: r`Đi thẳng đều thì gia tốc bằng 0, hợp lực bằng 0, nên lực căng vẫn bằng $mg = 39{,}2\ \mathrm{N}$.` },
        {
          text: r`Khi thang máy đi lên nhanh dần đều với gia tốc $1{,}2\ \mathrm{m/s^2}$, lực căng dây là $44\ \mathrm{N}$.`,
          answer: true,
          steps: [r`Chọn chiều dương hướng lên: $T - mg = ma$.`, r`$T = m(g + a) = 4 \cdot (9{,}8 + 1{,}2) = 44\ \mathrm{N}$. Phát biểu đúng.`],
        },
        { text: r`Khi thang máy tăng tốc, khối lượng của vật thay đổi.`, answer: false, explain: r`Khối lượng không đổi. Chỉ lực căng dây (và cảm giác "nặng nhẹ") thay đổi do vật có gia tốc.` },
      ],
    },
    {
      kind: "short",
      q: r`Một chiếc đèn khối lượng $1{,}5\ \mathrm{kg}$ được treo bằng hai sợi dây nhẹ đối xứng, mỗi dây hợp với phương thẳng đứng góc $45^\circ$. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Lực căng mỗi dây bằng bao nhiêu niutơn (làm tròn đến hàng phần mười)?`,
      answer: "10,4",
      steps: [
        r`Trọng lượng đèn: $P = 1{,}5 \cdot 9{,}8 = 14{,}7\ \mathrm{N}$.`,
        r`Cân bằng theo phương thẳng đứng: $2T\cos 45^\circ = P$.`,
        r`$T = \dfrac{14{,}7}{2 \cdot 0{,}7071} \approx 10{,}39\ \mathrm{N}$.`,
        r`Làm tròn: $T \approx 10{,}4\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Dùng một sợi dây kéo một thùng hàng $5\ \mathrm{kg}$ đi lên thẳng đứng, nhanh dần đều với gia tốc $2\ \mathrm{m/s^2}$. Lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua lực cản. Lực căng dây bằng bao nhiêu niutơn (ghi số nguyên)?`,
      answer: "60",
      steps: [
        r`Chọn chiều dương hướng lên. Thùng chịu lực căng $T$ (lên) và trọng lực $mg$ (xuống).`,
        r`Định luật 2 Newton: $T - mg = ma$.`,
        r`$T = m(g + a) = 5 \cdot (10 + 2) = 60\ \mathrm{N}$.`,
      ],
    },
  ],
};
