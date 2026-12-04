// Toán 10, chương 3: Giải tam giác và ứng dụng thực tế (đo khoảng cách, đo chiều cao).
const r = String.raw;

// Đo khoảng cách AB qua một hồ nước, đứng ở C: CA = 120 m, CB = 150 m, góc C = 70°.
const figLake = `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
<ellipse cx="160" cy="52" rx="82" ry="26" fill="currentColor" fill-opacity="0.14" stroke-dasharray="5 4" stroke-width="1"/>
<path d="M150 185L50 50M150 185L268 56"/>
<path d="M50 50L268 56" stroke-dasharray="4 4" stroke-width="1"/>
<path d="M135.7 165.7A24 24 0 0 0 165.4 166.6" stroke-width="1"/>
<g fill="currentColor"><circle cx="50" cy="50" r="3"/><circle cx="268" cy="56" r="3"/><circle cx="150" cy="185" r="3"/></g>
<g fill="currentColor" stroke="none">
<text x="42" y="44" text-anchor="end" font-style="italic">A</text>
<text x="276" y="52" font-style="italic">B</text>
<text x="150" y="203" text-anchor="middle" font-style="italic">C</text>
<text x="160" y="42" text-anchor="middle">hồ nước</text>
<text x="90" y="128" text-anchor="end">120 m</text>
<text x="214" y="128">150 m</text>
<text x="150" y="157" text-anchor="middle">70°</text>
</g>
</svg>`;

// Đo chiều cao tháp TH: tại A góc nâng 35°, tại B (gần hơn 20 m) góc nâng 50°.
const figTower = `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
<path d="M10 195L312 195" stroke-width="1"/>
<path d="M280 195L280 27" stroke-width="3"/>
<path d="M40 195L280 27M139 195L280 27"/>
<path d="M68 195A28 28 0 0 0 63 179M163 195A24 24 0 0 0 154.4 176.6" stroke-width="1"/>
<path d="M270 195L270 185L280 185" stroke-width="1"/>
<g fill="currentColor"><circle cx="40" cy="195" r="3"/><circle cx="139" cy="195" r="3"/></g>
<g fill="currentColor" stroke="none">
<text x="40" y="213" text-anchor="middle" font-style="italic">A</text>
<text x="139" y="213" text-anchor="middle" font-style="italic">B</text>
<text x="280" y="213" text-anchor="middle" font-style="italic">H</text>
<text x="280" y="20" text-anchor="middle" font-style="italic">T</text>
<text x="74" y="188">35°</text>
<text x="167" y="188">50°</text>
<text x="89" y="213" text-anchor="middle">20 m</text>
<text x="288" y="115" font-style="italic">h</text>
</g>
</svg>`;

export default {
  title: "Giải tam giác và ứng dụng thực tế",
  goals: [
    r`Giải được tam giác: biết ba yếu tố (trong đó có ít nhất một cạnh), tìm các cạnh và góc còn lại.`,
    r`Chọn đúng định lí côsin hay định lí sin cho từng trường hợp.`,
    r`Áp dụng vào đo đạc thực tế: khoảng cách giữa hai điểm không đến được, chiều cao của tháp, của cây.`,
  ],
  blocks: [
    { type: "heading", text: "Giải tam giác là gì?" },
    {
      type: "text",
      text: r`Giải tam giác là tìm các cạnh và các góc chưa biết của một tam giác khi đã biết một số yếu tố. Một tam giác được xác định khi biết ba yếu tố, trong đó có ít nhất một cạnh. Biết ba góc thì không đủ: có vô số tam giác đồng dạng có cùng ba góc.`,
    },
    {
      type: "table",
      table: {
        head: ["Đã biết", "Dùng", "Tìm được"],
        rows: [
          ["Hai cạnh và góc xen giữa", "Định lí côsin", "Cạnh thứ ba, rồi các góc"],
          ["Ba cạnh", "Hệ quả định lí côsin", "Các góc"],
          ["Một cạnh và hai góc", "Tổng ba góc, định lí sin", "Góc thứ ba, hai cạnh còn lại"],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo khi giải tam giác",
      text: r`Tổng ba góc luôn bằng $180^\circ$. Trong một tam giác, cạnh lớn hơn đối diện góc lớn hơn. Khi tính góc, nên dùng hệ quả định lí côsin vì $\cos$ cho biết ngay góc nhọn hay tù; nếu tính bằng $\sin$, một giá trị $\sin$ ứng với hai góc bù nhau.`,
    },
    { type: "heading", text: "Đo khoảng cách không đến được" },
    {
      type: "example",
      q: r`Hai điểm $A$, $B$ nằm ở hai bờ một hồ nước nên không đo trực tiếp được. Từ điểm $C$ trên bờ, người ta đo được $CA = 120$ m, $CB = 150$ m và $\widehat{ACB} = 70^\circ$. Tính khoảng cách $AB$ (làm tròn đến hàng phần mười của mét).`,
      figure: figLake,
      steps: [
        r`Biết hai cạnh $CA$, $CB$ và góc xen giữa $C$: dùng định lí côsin.`,
        r`$AB^2 = CA^2 + CB^2 - 2 \cdot CA \cdot CB \cdot \cos C = 120^2 + 150^2 - 2 \cdot 120 \cdot 150 \cdot \cos 70^\circ$.`,
        r`$AB^2 = 14400 + 22500 - 36000 \cos 70^\circ \approx 36900 - 12312{,}7 = 24587{,}3$.`,
        r`$AB \approx \sqrt{24587{,}3} \approx 156{,}8$ (m).`,
      ],
    },
    { type: "heading", text: "Đo chiều cao" },
    {
      type: "text",
      text: r`Góc nâng là góc giữa phương nằm ngang và tia nhìn lên một vật. Muốn đo chiều cao tháp mà không đến được chân tháp, ta đo góc nâng ở hai điểm $A$, $B$ thẳng hàng với chân tháp và đo đoạn $AB$.`,
    },
    {
      type: "example",
      q: r`Để đo chiều cao $TH$ của một tháp, người ta đứng ở $A$ đo được góc nâng tới đỉnh $T$ là $35^\circ$, rồi tiến thêm $20$ m về phía tháp tới $B$ đo được góc nâng $50^\circ$. Tính chiều cao tháp (làm tròn đến hàng phần mười của mét, bỏ qua chiều cao của dụng cụ đo).`,
      figure: figTower,
      steps: [
        r`Xét tam giác $ABT$: $\widehat{TAB} = 35^\circ$, $\widehat{ABT} = 180^\circ - 50^\circ = 130^\circ$.`,
        r`Suy ra $\widehat{ATB} = 180^\circ - 35^\circ - 130^\circ = 15^\circ$.`,
        r`Định lí sin: $\dfrac{BT}{\sin 35^\circ} = \dfrac{AB}{\sin 15^\circ}$, nên $BT = \dfrac{20\sin 35^\circ}{\sin 15^\circ} \approx 44{,}32$ (m).`,
        r`Tam giác $BHT$ vuông tại $H$: $TH = BT \cdot \sin 50^\circ \approx 44{,}32 \cdot 0{,}766 \approx 33{,}95$ (m).`,
        r`Tháp cao khoảng $34{,}0$ m.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Làm tròn quá sớm ở bước giữa làm kết quả cuối lệch. Hãy giữ nhiều chữ số (hoặc dùng bộ nhớ máy tính) và chỉ làm tròn ở bước cuối. Nhớ để máy tính ở chế độ độ (D), không phải rađian.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tam giác $ABC$ có $a = 8$, $\widehat{B} = 50^\circ$, $\widehat{C} = 70^\circ$. Kết quả nào sau đây đúng (làm tròn đến hàng phần trăm)?`,
      options: [r`$b \approx 7{,}08$`, r`$b \approx 8{,}68$`, r`$b \approx 6{,}13$`, r`$b \approx 9{,}04$`],
      answer: 0,
      steps: [
        r`$\widehat{A} = 180^\circ - 50^\circ - 70^\circ = 60^\circ$.`,
        r`Định lí sin: $b = \dfrac{a\sin B}{\sin A} = \dfrac{8\sin 50^\circ}{\sin 60^\circ}$.`,
        r`$b \approx \dfrac{8 \cdot 0{,}7660}{0{,}8660} \approx 7{,}08$.`,
        r`($8{,}68$ là cạnh $c$; $9{,}04$ là kết quả khi đặt ngược tỉ số.)`,
      ],
    },
    {
      kind: "short",
      q: r`Hai tàu rời cảng cùng lúc theo hai hướng tạo với nhau góc $60^\circ$. Tàu thứ nhất chạy với tốc độ $30$ km/h, tàu thứ hai $40$ km/h. Sau $2$ giờ, hai tàu cách nhau bao nhiêu kilômét? (Làm tròn đến hàng đơn vị.)`,
      answer: "72",
      steps: [
        r`Sau $2$ giờ, tàu thứ nhất đi được $60$ km, tàu thứ hai đi được $80$ km.`,
        r`Khoảng cách $d$ là cạnh đối diện góc $60^\circ$ trong tam giác có hai cạnh $60$ và $80$.`,
        r`$d^2 = 60^2 + 80^2 - 2 \cdot 60 \cdot 80 \cdot \cos 60^\circ = 3600 + 6400 - 4800 = 5200$.`,
        r`$d = \sqrt{5200} \approx 72{,}1$. Làm tròn: $72$ km.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một mảnh đất hình tam giác $ABC$ có $AB = 40$ m, $AC = 60$ m, $\widehat{A} = 120^\circ$.`,
      statements: [
        {
          text: r`Diện tích mảnh đất là $1200\ \mathrm{m^2}$.`,
          answer: false,
          steps: [
            r`$S = \dfrac{1}{2} \cdot AB \cdot AC \cdot \sin A = \dfrac{1}{2} \cdot 40 \cdot 60 \cdot \sin 120^\circ$.`,
            r`$S = 1200 \cdot \dfrac{\sqrt{3}}{2} = 600\sqrt{3} \approx 1039{,}2\ \mathrm{m^2}$.`,
            r`Không phải $1200\ \mathrm{m^2}$ (đã quên nhân $\sin A$). Mệnh đề sai.`,
          ],
        },
        {
          text: r`$BC = 20\sqrt{19}$ m.`,
          answer: true,
          steps: [
            r`$BC^2 = 40^2 + 60^2 - 2 \cdot 40 \cdot 60 \cdot \cos 120^\circ = 1600 + 3600 + 2400 = 7600$.`,
            r`$BC = \sqrt{7600} = \sqrt{400 \cdot 19} = 20\sqrt{19}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Chu vi mảnh đất lớn hơn $200$ m.`,
          answer: false,
          steps: [r`$BC = 20\sqrt{19} \approx 87{,}2$ m.`, r`Chu vi $\approx 40 + 60 + 87{,}2 = 187{,}2$ m.`, r`$187{,}2 < 200$. Mệnh đề sai.`],
        },
        {
          text: r`$\widehat{B} > \widehat{C}$.`,
          answer: true,
          explain: r`Góc $B$ đối diện cạnh $AC = 60$ m, góc $C$ đối diện cạnh $AB = 40$ m. Cạnh lớn hơn đối diện góc lớn hơn, nên $\widehat{B} > \widehat{C}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Để đo chiều cao một cái cây, bạn Minh đứng ở $A$ đo góc nâng tới ngọn cây được $40^\circ$, rồi đi thẳng về phía gốc cây $15$ m tới $B$ đo được góc nâng $58^\circ$. Tính chiều cao của cây theo mét (bỏ qua chiều cao dụng cụ đo, làm tròn đến hàng phần mười).`,
      answer: "26,5",
      steps: [
        r`Gọi $T$ là ngọn cây. Trong tam giác $ABT$: $\widehat{A} = 40^\circ$, $\widehat{ABT} = 180^\circ - 58^\circ = 122^\circ$.`,
        r`$\widehat{ATB} = 180^\circ - 40^\circ - 122^\circ = 18^\circ$.`,
        r`Định lí sin: $BT = \dfrac{15\sin 40^\circ}{\sin 18^\circ} \approx 31{,}20$ (m).`,
        r`Chiều cao: $h = BT \cdot \sin 58^\circ \approx 31{,}20 \cdot 0{,}848 \approx 26{,}46$ (m).`,
        r`Làm tròn: $26{,}5$ m.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một tam giác có ba cạnh $4$, $5$, $6$. Góc lớn nhất của tam giác xấp xỉ bằng`,
      options: [r`$41{,}4^\circ$`, r`$82{,}8^\circ$`, r`$55{,}8^\circ$`, r`$97{,}2^\circ$`],
      answer: 1,
      steps: [
        r`Góc lớn nhất đối diện cạnh lớn nhất là $6$.`,
        r`$\cos\alpha = \dfrac{4^2 + 5^2 - 6^2}{2 \cdot 4 \cdot 5} = \dfrac{5}{40} = 0{,}125$.`,
        r`$\cos\alpha > 0$ nên góc nhọn: $\alpha \approx 82{,}8^\circ$.`,
      ],
    },
  ],
};
