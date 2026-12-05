// Công nghệ 11 (Công nghiệp), chương 6: Thể tích công tác, tỉ số nén và các thông số của động cơ.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const CYL = r`<svg viewBox="0 0 330 262" xmlns="http://www.w3.org/2000/svg" font-size="12">
<rect x="100" y="20" width="100" height="30" fill="currentColor" fill-opacity="0.12"/>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M90 20H210M100 20V172M200 20V172"/>
<rect x="101" y="130" width="98" height="34"/>
<path d="M150 150L150 245"/>
<circle cx="150" cy="205" r="40" stroke-dasharray="4 3"/>
<circle cx="150" cy="205" r="3"/><circle cx="150" cy="245" r="4"/>
<path d="M150 205L178 233" stroke-width="1"/>
<path d="M95 50H260M95 130H260" stroke-dasharray="5 4" stroke-width="1"/>
<path d="M240 54V126M236 60L240 54L244 60M236 120L240 126L244 120"/>
<path d="M104 100H196M110 96L104 100L110 104M190 96L196 100L190 104"/>
</g>
<g fill="currentColor">
<text x="264" y="54">ĐCT</text><text x="264" y="134">ĐCD</text>
<text x="246" y="95">S</text><text x="145" y="94">D</text>
<text x="140" y="40">Vc</text>
<text x="128" y="152">piston</text>
<text x="20" y="80">xi lanh</text>
<text x="168" y="216">R</text>
<text x="196" y="255">trục khuỷu</text>
<text x="40" y="200">thanh truyền</text>
<text x="214" y="14">nắp máy</text>
</g>
</svg>`;

export default {
  title: "Thể tích công tác, tỉ số nén và các thông số của động cơ",
  goals: [
    r`Nêu được các khái niệm điểm chết trên, điểm chết dưới, hành trình piston, thể tích buồng cháy, thể tích công tác, thể tích toàn phần, tỉ số nén.`,
    r`Tính được hành trình piston, thể tích công tác, thể tích toàn phần và tỉ số nén, đổi đúng đơn vị cm³ và lít.`,
    r`Hiểu được ý nghĩa của tỉ số nén và vì sao động cơ diesel có tỉ số nén lớn hơn động cơ xăng.`,
  ],
  blocks: [
    { type: "heading", text: "Các khái niệm cơ bản" },
    { type: "figure", svg: CYL, caption: "Xi lanh với piston đang ở ĐCD. Phần tô đậm phía trên ĐCT là buồng cháy (thể tích Vc)." },
    {
      type: "list",
      items: [
        r`Điểm chết trên (ĐCT): vị trí cao nhất của piston, xa tâm trục khuỷu nhất. Điểm chết dưới (ĐCD): vị trí thấp nhất, gần tâm trục khuỷu nhất. Ở hai điểm này piston đổi chiều chuyển động.`,
        r`Hành trình piston $S$: quãng đường piston đi giữa ĐCT và ĐCD. Khi piston đi hết một hành trình, trục khuỷu quay nửa vòng, nên $S = 2R$ với $R$ là bán kính quay của trục khuỷu (khoảng cách từ tâm trục khuỷu đến tâm chốt khuỷu).`,
        r`Thể tích buồng cháy $V_c$: thể tích phần không gian phía trên piston khi piston ở ĐCT.`,
        r`Thể tích công tác $V_{ct}$: thể tích phần xi lanh giữa ĐCT và ĐCD, tức phần mà piston "quét" qua.`,
        r`Thể tích toàn phần $V_{tp}$: thể tích phía trên piston khi piston ở ĐCD.`,
      ],
    },
    {
      type: "key",
      title: "Công thức",
      text: r`$S = 2R$. $V_{ct} = \dfrac{\pi D^2}{4} \cdot S$, với $D$ là đường kính xi lanh. $V_{tp} = V_c + V_{ct}$. Tỉ số nén $\varepsilon = \dfrac{V_{tp}}{V_c}$ (không có đơn vị). Động cơ có $i$ xi lanh thì dung tích (thể tích công tác) của động cơ là $i \cdot V_{ct}$.`,
    },
    {
      type: "key",
      title: "Đơn vị",
      text: r`Nếu $D$ và $S$ tính bằng cm thì $V_{ct}$ tính bằng cm³. Đổi: $1$ lít $= 1$ dm³ $= 1\,000$ cm³. Nếu đề cho mm thì đổi ra cm trước ($10$ mm $= 1$ cm), hoặc tính ra mm³ rồi chia $1\,000$ để được cm³.`,
    },
    {
      type: "text",
      text: r`Tỉ số nén cho biết khí trong xi lanh bị nén nhỏ đi bao nhiêu lần. Động cơ diesel cần nén không khí thật mạnh để nhiệt độ đủ cao cho nhiên liệu tự bốc cháy, nên tỉ số nén lớn, thường khoảng 15 đến 22. Động cơ xăng nén hoà khí; nén quá mạnh thì hoà khí tự cháy sớm (gây kích nổ), nên tỉ số nén nhỏ hơn, thường khoảng 6 đến 12.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Một động cơ xăng 4 xi lanh có đường kính xi lanh $D = 8$ cm, bán kính quay trục khuỷu $R = 4{,}5$ cm, thể tích buồng cháy $V_c = 56{,}5$ cm³. Tính $S$, $V_{ct}$ của một xi lanh, $V_{tp}$, tỉ số nén và dung tích của động cơ (ra lít). Lấy $\pi \approx 3{,}1416$.`,
      steps: [
        r`Hành trình piston: $S = 2R = 2 \times 4{,}5 = 9$ cm.`,
        r`Thể tích công tác: $V_{ct} = \dfrac{\pi \cdot 8^2}{4} \cdot 9 = \pi \cdot 16 \cdot 9 = 144\pi \approx 452{,}4$ cm³.`,
        r`Thể tích toàn phần: $V_{tp} = 56{,}5 + 452{,}4 = 508{,}9$ cm³.`,
        r`Tỉ số nén: $\varepsilon = 508{,}9 : 56{,}5 \approx 9{,}0$, đúng khoảng của động cơ xăng.`,
        r`Dung tích động cơ: $4 \times 452{,}4 \approx 1\,809{,}6$ cm³ $\approx 1{,}81$ lít.`,
        r`Kết luận: $S = 9$ cm, $V_{ct} \approx 452{,}4$ cm³, $V_{tp} \approx 508{,}9$ cm³, $\varepsilon \approx 9$, dung tích khoảng 1,8 lít.`,
      ],
    },
    {
      type: "example",
      q: r`Một xi lanh động cơ diesel có thể tích công tác $V_{ct} = 0{,}5$ lít và tỉ số nén $\varepsilon = 21$. Tính thể tích buồng cháy và thể tích toàn phần theo cm³.`,
      steps: [
        r`Đổi đơn vị: $V_{ct} = 0{,}5$ lít $= 500$ cm³.`,
        r`Từ $\varepsilon = \dfrac{V_{tp}}{V_c} = \dfrac{V_c + V_{ct}}{V_c} = 1 + \dfrac{V_{ct}}{V_c}$ suy ra $V_c = \dfrac{V_{ct}}{\varepsilon - 1}$.`,
        r`$V_c = \dfrac{500}{21 - 1} = \dfrac{500}{20} = 25$ cm³.`,
        r`$V_{tp} = V_c + V_{ct} = 25 + 500 = 525$ cm³. Kiểm tra: $525 : 25 = 21$, đúng.`,
        r`Kết luận: $V_c = 25$ cm³, $V_{tp} = 525$ cm³.`,
      ],
    },
    {
      type: "example",
      q: r`Xe máy có động cơ 1 xi lanh, đường kính xi lanh 50 mm, hành trình piston 50 mm. Tính dung tích xi lanh theo cm³ (làm tròn đến 0,1).`,
      steps: [
        r`Đổi ra cm: $D = 5$ cm, $S = 5$ cm.`,
        r`$V_{ct} = \dfrac{\pi \cdot 5^2}{4} \cdot 5 = \dfrac{125\pi}{4}$.`,
        r`$V_{ct} \approx \dfrac{125 \times 3{,}1416}{4} \approx 98{,}2$ cm³.`,
        r`Kết luận: dung tích khoảng 98,2 cm³. Đây là loại xe người ta hay gọi là "xe 100 phân khối" (1 phân khối là 1 cm³).`,
      ],
    },

    { type: "heading", text: "Các thông số khác của động cơ" },
    {
      type: "table",
      table: {
        head: ["Thông số", "Ý nghĩa", "Đơn vị"],
        rows: [
          ["Công suất định mức", "Công suất lớn nhất mà nhà sản xuất cho phép động cơ chạy lâu dài", "kW (hoặc mã lực)"],
          ["Tốc độ quay định mức", "Số vòng quay trục khuỷu ứng với công suất định mức", "vòng/phút"],
          ["Mô men xoắn", "Khả năng làm quay của trục khuỷu, càng lớn thì xe kéo càng khoẻ", "N·m"],
          ["Suất tiêu hao nhiên liệu", "Lượng nhiên liệu tốn để sinh ra 1 kW công suất trong 1 giờ; càng nhỏ càng tiết kiệm", "g/(kW·h)"],
        ],
      },
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bán kính quay của trục khuỷu là 3 cm. Hành trình piston là`,
      options: [r`1,5 cm.`, r`3 cm.`, r`6 cm.`, r`9,4 cm.`],
      answer: 2,
      steps: [r`$S = 2R = 2 \times 3$.`, r`$S = 6$ cm. Khi piston đi một hành trình, trục khuỷu quay nửa vòng, chốt khuỷu dịch chuyển theo phương xi lanh đúng bằng $2R$.`],
    },
    {
      kind: "choice",
      q: r`Một xi lanh có $V_{ct} = 400$ cm³ và $V_c = 50$ cm³. Tỉ số nén là`,
      options: [r`8.`, r`9.`, r`0,11.`, r`450.`],
      answer: 1,
      steps: [
        r`$V_{tp} = V_c + V_{ct} = 50 + 400 = 450$ cm³.`,
        r`$\varepsilon = \dfrac{V_{tp}}{V_c} = \dfrac{450}{50} = 9$.`,
        r`Đáp án 9. Con số 8 là lấy $V_{ct} : V_c$, quên cộng $V_c$ vào tử số.`,
      ],
    },
    {
      kind: "choice",
      q: r`Thể tích buồng cháy là thể tích`,
      options: [
        r`phía trên piston khi piston ở ĐCD.`,
        r`của cả xi lanh và các-te.`,
        r`phần xi lanh giữa ĐCT và ĐCD.`,
        r`phía trên piston khi piston ở ĐCT.`,
      ],
      answer: 3,
      explain: r`$V_c$ là phần không gian còn lại phía trên piston khi piston lên tới ĐCT. Phía trên piston khi ở ĐCD là $V_{tp}$; phần giữa hai điểm chết là $V_{ct}$.`,
    },
    {
      kind: "tf",
      q: r`Một động cơ 6 xi lanh có đường kính xi lanh $D = 10$ cm, hành trình piston $S = 12$ cm, thể tích buồng cháy mỗi xi lanh $V_c = 60$ cm³. Lấy $\pi \approx 3{,}1416$.`,
      statements: [
        {
          text: r`Thể tích công tác của một xi lanh khoảng 942 cm³.`,
          answer: true,
          steps: [
            r`$V_{ct} = \dfrac{\pi \cdot 10^2}{4} \cdot 12 = 25\pi \cdot 12 = 300\pi$.`,
            r`$300 \times 3{,}1416 \approx 942{,}5$ cm³, tức khoảng 942 cm³. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Bán kính quay của trục khuỷu là 12 cm.`,
          answer: false,
          steps: [r`$S = 2R$ nên $R = S : 2 = 12 : 2 = 6$ cm.`, r`Bán kính quay là 6 cm, không phải 12 cm. Phát biểu sai.`],
        },
        {
          text: r`Tỉ số nén khoảng 16,7, phù hợp với động cơ diesel.`,
          answer: true,
          steps: [
            r`$V_{tp} = 60 + 942{,}5 = 1\,002{,}5$ cm³.`,
            r`$\varepsilon = 1\,002{,}5 : 60 \approx 16{,}7$.`,
            r`Tỉ số nén cỡ này nằm trong khoảng của động cơ diesel (khoảng 15 đến 22). Phát biểu đúng.`,
          ],
        },
        {
          text: r`Dung tích của cả động cơ lớn hơn 6 lít.`,
          answer: false,
          steps: [
            r`Dung tích: $6 \times 942{,}5 \approx 5\,655$ cm³.`,
            r`Đổi: $5\,655$ cm³ $\approx 5{,}65$ lít, nhỏ hơn 6 lít. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao động cơ diesel có tỉ số nén lớn hơn động cơ xăng?`,
      options: [
        r`Để không khí bị nén đủ nóng làm nhiên liệu tự bốc cháy khi phun vào.`,
        r`Để động cơ nhẹ hơn.`,
        r`Vì động cơ diesel có bugi mạnh hơn.`,
        r`Vì xi lanh động cơ diesel luôn nhỏ hơn.`,
      ],
      answer: 0,
      explain: r`Động cơ diesel không có bugi. Không khí bị nén mạnh thì nhiệt độ tăng cao, nhiên liệu phun vào sẽ tự bốc cháy.`,
    },
  ],
};
