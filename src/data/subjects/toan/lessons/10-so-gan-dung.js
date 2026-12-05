// Toán 10, chương 5: Số gần đúng và sai số (sai số tuyệt đối, độ chính xác, sai số tương đối, quy tròn).
const r = String.raw;

// Trục số: số đúng a nằm đâu đó trong đoạn [ā − d; ā + d].
const figInterval = `<svg viewBox="0 0 320 96" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 50L306 50" stroke-width="1"/><path d="M300 46L306 50L300 54"/><path d="M70 50L250 50" stroke-width="5" stroke-opacity="0.35"/><path d="M70 42L70 58M250 42L250 58M160 44L160 56" stroke-width="1.5"/><circle cx="196" cy="50" r="4" fill="currentColor"/><g fill="currentColor" stroke="none" text-anchor="middle"><text x="70" y="78">ā − d</text><text x="160" y="78">ā</text><text x="250" y="78">ā + d</text><text x="196" y="32">a</text></g><g stroke-width="1"><path d="M160 22L160 14L196 14L196 22"/></g><g fill="currentColor" stroke="none" text-anchor="middle" font-size="12"><text x="178" y="10">Δ ≤ d</text></g></svg>`;

export default {
  title: "Số gần đúng và sai số",
  goals: [
    r`Hiểu số gần đúng, sai số tuyệt đối, độ chính xác và sai số tương đối.`,
    r`Biết quy tròn một số đến một hàng cho trước, hoặc theo độ chính xác cho trước.`,
    r`So sánh được độ chính xác của các phép đo trong thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Số gần đúng" },
    {
      type: "text",
      text: r`Khi đo chiều dài bàn học, cân một túi gạo hay tính $\pi$, ta hầu như không có số đúng. Ta chỉ có một số gần với số đúng, gọi là số gần đúng. Ví dụ, ta thường dùng $3{,}14$ thay cho $\pi = 3{,}14159\ldots$`,
    },
    {
      type: "key",
      title: "Sai số tuyệt đối",
      text: r`Nếu $a$ là số đúng và $\overline{a}$ là số gần đúng của $a$ thì $\Delta_a = |a - \overline{a}|$ gọi là sai số tuyệt đối của $\overline{a}$.`,
    },
    {
      type: "text",
      text: r`Thường ta không biết số đúng $a$, nên không tính được $\Delta_a$. Nhưng ta có thể nói $\Delta_a$ không vượt quá một số $d$ nào đó.`,
    },
    {
      type: "key",
      title: "Độ chính xác",
      text: r`Nếu $\Delta_a \le d$ thì $d$ gọi là độ chính xác của số gần đúng $\overline{a}$. Khi đó số đúng $a$ nằm trong đoạn $[\overline{a} - d; \overline{a} + d]$, và ta viết gọn $a = \overline{a} \pm d$.`,
    },
    { type: "figure", svg: figInterval, caption: r`Số đúng $a$ nằm đâu đó trong đoạn $[\overline{a} - d; \overline{a} + d]$. Độ chính xác $d$ càng nhỏ thì đoạn càng hẹp.` },
    {
      type: "example",
      q: r`Bạn Minh tính diện tích hình tròn bán kính $2$ cm và dùng $\pi \approx 3{,}14$, được $S \approx 12{,}56$ cm². Biết $3{,}14 < \pi < 3{,}15$. Hãy tìm một độ chính xác của kết quả này.`,
      steps: [
        r`Diện tích đúng là $S = \pi \cdot 2^2 = 4\pi$.`,
        r`Từ $3{,}14 < \pi < 3{,}15$ ta có $12{,}56 < 4\pi < 12{,}6$.`,
        r`Vậy $\Delta_S = |4\pi - 12{,}56| < 12{,}6 - 12{,}56 = 0{,}04$.`,
        r`Kết quả $S \approx 12{,}56$ cm² có độ chính xác $d = 0{,}04$, tức là $S = 12{,}56 \pm 0{,}04$ (cm²).`,
      ],
    },
    { type: "heading", text: "Sai số tương đối" },
    {
      type: "text",
      text: r`Đo sai $1$ cm khi đo một cái bàn là đáng kể. Đo sai $1$ cm khi đo một quãng đường dài $1$ km thì gần như không đáng kể. Muốn so sánh độ chính xác của hai phép đo, ta xem sai số chiếm bao nhiêu phần của số đo.`,
    },
    {
      type: "key",
      title: "Sai số tương đối",
      text: r`Sai số tương đối của $\overline{a}$ là $\delta_a = \dfrac{\Delta_a}{|\overline{a}|}$. Nếu $a = \overline{a} \pm d$ thì $\delta_a \le \dfrac{d}{|\overline{a}|}$. Ta thường viết sai số tương đối dưới dạng phần trăm. Sai số tương đối càng nhỏ thì phép đo càng chính xác.`,
    },
    {
      type: "example",
      q: r`Bạn Lan đo chiều dài bàn học được $120 \pm 0{,}5$ (cm). Một người đo quãng đường từ nhà đến chợ được $2500 \pm 5$ (m). Phép đo nào chính xác hơn?`,
      steps: [
        r`Phép đo của Lan: $\delta \le \dfrac{0{,}5}{120} \approx 0{,}0042 = 0{,}42\%$.`,
        r`Phép đo quãng đường: $\delta \le \dfrac{5}{2500} = 0{,}002 = 0{,}2\%$.`,
        r`$0{,}2\% < 0{,}42\%$ nên phép đo quãng đường có sai số tương đối nhỏ hơn.`,
        r`Vậy phép đo quãng đường chính xác hơn, dù sai số tuyệt đối ($5$ m) lớn hơn nhiều so với $0{,}5$ cm.`,
      ],
    },
    { type: "heading", text: "Quy tròn số gần đúng" },
    {
      type: "key",
      title: "Quy tắc quy tròn",
      text: r`Quy tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó. Nếu chữ số này nhỏ hơn $5$ thì giữ nguyên, nếu lớn hơn hoặc bằng $5$ thì cộng thêm $1$ vào hàng quy tròn. Sau đó bỏ (phần thập phân) hoặc thay bằng chữ số $0$ (phần nguyên) các chữ số bên phải. Sai số tuyệt đối khi quy tròn không vượt quá nửa đơn vị của hàng quy tròn.`,
    },
    {
      type: "text",
      text: r`Ví dụ: quy tròn $7{,}3862$ đến hàng phần trăm được $7{,}39$ (vì chữ số sau là $6 \ge 5$). Quy tròn $1\,524\,378$ đến hàng nghìn được $1\,524\,000$ (vì chữ số sau là $3 < 5$).`,
    },
    {
      type: "key",
      title: "Quy tròn theo độ chính xác",
      text: r`Cho $a = \overline{a} \pm d$. Nếu đề không nói quy tròn đến hàng nào, ta quy tròn $\overline{a}$ đến hàng thấp nhất mà $d$ nhỏ hơn một đơn vị của hàng đó. Ví dụ $d = 0{,}03$: ta có $0{,}03 < 0{,}1$ nhưng $0{,}03 > 0{,}01$, nên quy tròn đến hàng phần mười.`,
    },
    {
      type: "example",
      q: r`Quy tròn số gần đúng $\overline{a} = 2{,}71828$ biết $a = 2{,}71828 \pm 0{,}004$.`,
      steps: [
        r`Độ chính xác $d = 0{,}004$.`,
        r`So sánh: $0{,}004 < 0{,}01$ (một đơn vị hàng phần trăm), nhưng $0{,}004 > 0{,}001$ (một đơn vị hàng phần nghìn).`,
        r`Hàng thấp nhất mà $d$ nhỏ hơn một đơn vị là hàng phần trăm.`,
        r`Quy tròn $2{,}71828$ đến hàng phần trăm: chữ số sau là $8 \ge 5$, được $2{,}72$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quy tròn "dây chuyền": quy tròn $4{,}146$ đến hàng phần mười phải được $4{,}1$ (nhìn chữ số $4$ ngay sau), không được làm $4{,}146 \to 4{,}15 \to 4{,}2$. Và đừng nhầm sai số tuyệt đối với sai số tương đối khi so sánh hai phép đo có độ lớn khác nhau.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Quy tròn số $5{,}2847$ đến hàng phần trăm ta được`,
      options: [r`$5{,}28$`, r`$5{,}29$`, r`$5{,}285$`, r`$5{,}3$`],
      answer: 0,
      steps: [
        r`Hàng phần trăm là chữ số $8$ trong $5{,}2847$.`,
        r`Chữ số ngay bên phải là $4 < 5$, nên giữ nguyên chữ số $8$.`,
        r`Bỏ các chữ số phía sau, được $5{,}28$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Dân số của một thành phố được ước lượng là $\overline{a} = 3\,486\,215 \pm 300$ người. Quy tròn $\overline{a}$ theo độ chính xác này ta được`,
      options: [r`$3\,486\,200$`, r`$3\,490\,000$`, r`$3\,486\,000$`, r`$3\,487\,000$`],
      answer: 2,
      steps: [
        r`Độ chính xác $d = 300$.`,
        r`$300 < 1000$ (một đơn vị hàng nghìn), nhưng $300 > 100$ (một đơn vị hàng trăm).`,
        r`Vậy quy tròn đến hàng nghìn.`,
        r`Chữ số hàng trăm là $2 < 5$, nên được $3\,486\,000$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Biết $\sqrt{3} = 1{,}7320508\ldots$ Bạn Hà dùng số gần đúng $\overline{a} = 1{,}73$ thay cho $\sqrt{3}$.`,
      statements: [
        {
          text: r`$1{,}73$ là số quy tròn của $\sqrt{3}$ đến hàng phần trăm.`,
          answer: true,
          explain: r`Chữ số hàng phần trăm của $1{,}7320\ldots$ là $3$, chữ số ngay sau là $2 < 5$, nên quy tròn được $1{,}73$.`,
        },
        {
          text: r`Sai số tuyệt đối của $\overline{a}$ không vượt quá $0{,}003$.`,
          answer: true,
          steps: [r`$\Delta = |1{,}7320508\ldots - 1{,}73| = 0{,}0020508\ldots$`, r`$0{,}00205\ldots < 0{,}003$. Mệnh đề đúng.`],
        },
        {
          text: r`Sai số tương đối của $\overline{a}$ nhỏ hơn $0{,}1\%$.`,
          answer: false,
          steps: [
            r`$\delta = \dfrac{\Delta}{|\overline{a}|} = \dfrac{0{,}0020508\ldots}{1{,}73}$.`,
            r`$\delta \approx 0{,}00119 = 0{,}119\%$.`,
            r`$0{,}119\% > 0{,}1\%$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Quy tròn $\sqrt{3}$ đến hàng phần nghìn được $1{,}733$.`,
          answer: false,
          explain: r`Chữ số hàng phần nghìn là $2$, chữ số ngay sau là $0 < 5$, nên quy tròn được $1{,}732$, không phải $1{,}733$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một mảnh vườn hình chữ nhật đo được chiều dài $25 \pm 0{,}1$ (m) và chiều rộng $12 \pm 0{,}2$ (m). Chu vi mảnh vườn được ghi là $74$ m. Chu vi này có độ chính xác bằng bao nhiêu mét?`,
      answer: "0,6",
      steps: [
        r`Chiều dài thật nằm trong $[24{,}9; 25{,}1]$, chiều rộng thật nằm trong $[11{,}8; 12{,}2]$.`,
        r`Chu vi thật nhỏ nhất: $2(24{,}9 + 11{,}8) = 73{,}4$ m.`,
        r`Chu vi thật lớn nhất: $2(25{,}1 + 12{,}2) = 74{,}6$ m.`,
        r`Vậy chu vi thật lệch khỏi $74$ m không quá $0{,}6$ m.`,
        r`Độ chính xác của chu vi là $0{,}6$ m.`,
      ],
    },
    {
      kind: "short",
      q: r`Trên bao bì một túi gạo ghi khối lượng $5 \pm 0{,}02$ (kg). Sai số tương đối của khối lượng này không vượt quá bao nhiêu phần trăm?`,
      answer: "0,4",
      steps: [
        r`$\overline{a} = 5$ và độ chính xác $d = 0{,}02$.`,
        r`$\delta \le \dfrac{d}{|\overline{a}|} = \dfrac{0{,}02}{5} = 0{,}004$.`,
        r`$0{,}004 = 0{,}4\%$.`,
        r`Sai số tương đối không vượt quá $0{,}4\%$.`,
      ],
    },
  ],
};
