// Sinh học 11, chương 2 (Trao đổi chất và chuyển hoá năng lượng ở động vật): Hoạt động của tim và hệ mạch.
const r = String.raw;

const heart = `<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3">
<rect x="20" y="30" width="105" height="70" rx="18"/><rect x="135" y="30" width="105" height="70" rx="18"/>
<path d="M20 110 H240 V150 Q240 230 130 250 Q20 230 20 150 Z"/>
<line x1="130" y1="110" x2="130" y2="248"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="72" y="74">Tâm nhĩ phải</text><text x="187" y="74">Tâm nhĩ trái</text>
<text x="75" y="170">Tâm thất phải</text><text x="185" y="170">Tâm thất trái</text>
</g>
<g stroke="none"><circle cx="40" cy="44" r="6"/><circle cx="120" cy="104" r="6"/></g>
<g fill="none" stroke-width="3">
<path d="M121 110 L130 138"/><path d="M127 140 V214"/><path d="M133 140 V214"/>
</g>
<g fill="none" stroke-width="1.8" stroke-dasharray="5 3">
<path d="M127 214 Q60 222 32 160"/><path d="M133 214 Q200 222 228 160"/>
</g>
<g stroke-width="0.8" fill="none"><line x1="40" y1="37" x2="40" y2="24"/><line x1="126" y1="104" x2="250" y2="104"/><line x1="134" y1="142" x2="250" y2="142"/><line x1="212" y1="186" x2="250" y2="186"/></g>
<g stroke="none">
<text x="30" y="18">Nút xoang nhĩ (phát nhịp)</text>
<text x="254" y="108">Nút nhĩ thất</text>
<text x="254" y="146">Bó His</text>
<text x="254" y="190">Mạng Purkinje</text>
</g>
</svg>`;

const vessels = `<svg viewBox="0 0 390 262" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g stroke="none" font-weight="bold"><text x="54" y="14">Huyết áp</text><text x="54" y="132">Vận tốc máu</text></g>
<g fill="none" stroke-width="1"><path d="M50 18 V112 H382"/><path d="M50 136 V222 H382"/></g>
<g stroke-width="0.8" stroke-dasharray="2 3" opacity="0.6">
<line x1="116" y1="18" x2="116" y2="222"/><line x1="182" y1="18" x2="182" y2="222"/><line x1="248" y1="18" x2="248" y2="222"/><line x1="314" y1="18" x2="314" y2="222"/>
</g>
<polyline fill="none" stroke-width="1.8" points="50,22 58,50 66,24 74,52 82,27 90,55 98,31 106,58 116,56 182,84 248,99 314,104 382,108"/>
<path fill="none" stroke-width="1.8" d="M50 142 C 80 146, 100 152, 116 160 C 140 175, 160 200, 182 212 L248 212 C 270 210, 290 200, 314 192 C 340 184, 360 176, 382 170"/>
<g stroke="none" font-size="10" text-anchor="end"><text x="46" y="26">cao</text><text x="46" y="110">thấp</text><text x="46" y="146">nhanh</text><text x="46" y="220">chậm</text></g>
<g stroke="none" font-size="10" text-anchor="middle">
<text x="83" y="238">Động</text><text x="83" y="250">mạch</text>
<text x="149" y="238">Tiểu</text><text x="149" y="250">động mạch</text>
<text x="215" y="238">Mao</text><text x="215" y="250">mạch</text>
<text x="281" y="238">Tiểu</text><text x="281" y="250">tĩnh mạch</text>
<text x="348" y="238">Tĩnh</text><text x="348" y="250">mạch</text>
</g>
</svg>`;

export default {
  title: "Hoạt động của tim và hệ mạch",
  goals: [
    r`Giải thích được tính tự động của tim dựa vào hệ dẫn truyền tim, và mô tả được chu kì hoạt động của tim.`,
    r`Tính được thời gian các pha của chu kì tim, nhịp tim và lưu lượng tim.`,
    r`Mô tả được sự biến đổi huyết áp và vận tốc máu trong hệ mạch, và cơ chế điều hoà hoạt động tim mạch.`,
  ],
  blocks: [
    { type: "heading", text: "Tính tự động của tim" },
    {
      type: "text",
      text: r`Tim tách khỏi cơ thể, nếu được nuôi trong dung dịch sinh lí phù hợp, vẫn tiếp tục co bóp nhịp nhàng một thời gian. Khả năng tự co dãn theo nhịp mà không cần kích thích từ bên ngoài gọi là tính tự động của tim. Nó có được nhờ hệ dẫn truyền tim: những tế bào cơ tim đặc biệt có khả năng tự phát xung điện và dẫn xung.`,
    },
    {
      type: "figure",
      svg: heart,
      caption: r`Hệ dẫn truyền tim (tim nhìn từ phía trước nên nửa phải của tim nằm bên trái hình). Xung điện phát ra từ nút xoang nhĩ, lan qua cơ tâm nhĩ đến nút nhĩ thất, rồi theo bó His và mạng Purkinje lan ra khắp cơ tâm thất.`,
    },
    {
      type: "key",
      title: "Đường đi của xung trong tim",
      text: r`Nút xoang nhĩ tự phát xung → cơ tâm nhĩ co → nút nhĩ thất → bó His → mạng Purkinje → cơ tâm thất co. Xung đi qua nút nhĩ thất bị chậm lại một chút, nhờ vậy tâm nhĩ co xong, đẩy hết máu xuống rồi tâm thất mới co.`,
    },
    { type: "heading", text: "Chu kì tim" },
    {
      type: "text",
      text: r`Tim co và dãn nhịp nhàng theo chu kì. Ở người trưởng thành lúc nghỉ, nhịp tim khoảng 75 lần/phút, nên mỗi chu kì kéo dài $60 : 75 = 0{,}8$ giây.`,
    },
    {
      type: "table",
      table: {
        head: ["Pha", "Thời gian", "Diễn biến"],
        rows: [
          ["Tâm nhĩ co", r`$0{,}1$ s`, "Đẩy máu từ tâm nhĩ xuống tâm thất"],
          ["Tâm thất co", r`$0{,}3$ s`, "Van nhĩ thất đóng, van động mạch mở; máu được đẩy vào động mạch chủ và động mạch phổi"],
          ["Dãn chung", r`$0{,}4$ s`, "Cả tâm nhĩ và tâm thất dãn; máu từ tĩnh mạch chảy về tâm nhĩ và xuống tâm thất"],
        ],
      },
    },
    {
      type: "key",
      title: "Vì sao tim làm việc suốt đời mà không mỏi",
      text: r`Trong một chu kì $0{,}8$ s, tâm nhĩ co $0{,}1$ s và nghỉ $0{,}7$ s; tâm thất co $0{,}3$ s và nghỉ $0{,}5$ s. Thời gian nghỉ của mỗi ngăn tim luôn dài hơn thời gian co, đủ để cơ tim phục hồi.`,
    },
    {
      type: "text",
      text: r`Lưu lượng tim (lượng máu một tâm thất bơm đi trong một phút) $=$ thể tích tâm thu (lượng máu mỗi lần tâm thất co) $\times$ nhịp tim. Ở động vật hằng nhiệt, loài càng nhỏ thì nhịp tim càng nhanh (chuột nhanh hơn mèo, mèo nhanh hơn voi), vì cơ thể nhỏ có tỉ lệ diện tích bề mặt so với thể tích lớn, mất nhiệt nhanh, chuyển hoá mạnh.`,
    },
    {
      type: "example",
      q: r`Một người có nhịp tim 80 lần/phút; thời gian các pha tâm nhĩ co : tâm thất co : dãn chung theo tỉ lệ $1 : 3 : 4$. Mỗi lần tâm thất co bơm đi 70 mL máu. Tính thời gian mỗi pha và lưu lượng tim của người này.`,
      steps: [
        r`Thời gian một chu kì: $60 : 80 = 0{,}75$ s.`,
        r`Tổng số phần: $1 + 3 + 4 = 8$, mỗi phần $0{,}75 : 8 = 0{,}09375$ s.`,
        r`Tâm nhĩ co $\approx 0{,}094$ s; tâm thất co $= 3 \cdot 0{,}09375 \approx 0{,}281$ s; dãn chung $= 4 \cdot 0{,}09375 = 0{,}375$ s.`,
        r`Lưu lượng tim $= 70 \cdot 80 = 5600$ mL/phút $= 5{,}6$ L/phút.`,
        r`Nhận xét: tim đập nhanh thì chu kì ngắn lại, và pha dãn chung bị rút ngắn nhiều nhất về thời gian.`,
      ],
    },
    { type: "heading", text: "Hệ mạch: huyết áp và vận tốc máu" },
    {
      type: "text",
      text: r`Huyết áp là áp lực của máu lên thành mạch, do tim co đẩy máu vào mạch. Khi tâm thất co, huyết áp cao nhất (huyết áp tâm thu, ở người trưởng thành khoảng $110 - 120$ mmHg). Khi tâm thất dãn, huyết áp thấp nhất (huyết áp tâm trương, khoảng $70 - 80$ mmHg).`,
    },
    {
      type: "figure",
      svg: vessels,
      caption: r`Huyết áp giảm dần từ động mạch đến tĩnh mạch do ma sát của máu với thành mạch và giữa các phần tử máu. Vận tốc máu chậm nhất ở mao mạch vì tổng tiết diện của mao mạch lớn nhất, rồi tăng dần trong tĩnh mạch.`,
    },
    {
      type: "key",
      title: "Hai quy luật cần nhớ",
      text: r`(1) Huyết áp giảm dần: động mạch $>$ mao mạch $>$ tĩnh mạch. (2) Vận tốc máu tỉ lệ nghịch với tổng tiết diện mạch: nhanh nhất ở động mạch chủ (khoảng 500 mm/s), chậm nhất ở mao mạch (khoảng $0{,}5$ mm/s), giúp máu có đủ thời gian trao đổi chất với tế bào.`,
    },
    {
      type: "text",
      text: r`Máu về tim theo tĩnh mạch nhờ lực hút của tim khi dãn, sự co của các cơ quanh tĩnh mạch, van tĩnh mạch (ngăn máu chảy ngược, nhất là ở chân) và sức hút của lồng ngực khi hít vào.`,
    },
    { type: "heading", text: "Điều hoà hoạt động tim mạch" },
    {
      type: "list",
      items: [
        r`Thụ thể áp lực ở cung động mạch chủ và xoang động mạch cảnh báo về trung khu điều hoà tim mạch ở hành não khi huyết áp thay đổi.`,
        r`Thần kinh giao cảm làm tim đập nhanh, mạnh và co mạch, làm tăng huyết áp.`,
        r`Thần kinh đối giao cảm làm tim đập chậm, yếu, làm giảm huyết áp.`,
        r`Hormone adrenaline (tuyến trên thận) làm tim đập nhanh và mạnh, ví dụ khi sợ hãi hay vận động mạnh.`,
        r`Ví dụ: huyết áp tăng → thụ thể áp lực báo về hành não → tăng tín hiệu đối giao cảm, giảm giao cảm → tim đập chậm, mạch dãn → huyết áp trở về bình thường.`,
      ],
    },
    {
      type: "example",
      q: r`Bảng sau ghi số liệu lúc nghỉ của hai bạn cùng lớp. Tính thể tích tâm thu của mỗi bạn và giải thích vì sao vận động viên có nhịp tim lúc nghỉ thấp. Bạn M (ít vận động): nhịp tim 75 lần/phút, lưu lượng tim $5{,}25$ L/phút. Bạn N (vận động viên bơi): nhịp tim 50 lần/phút, lưu lượng tim $5{,}0$ L/phút.`,
      steps: [
        r`Thể tích tâm thu $=$ lưu lượng tim $:$ nhịp tim.`,
        r`Bạn M: $5250 : 75 = 70$ mL/lần.`,
        r`Bạn N: $5000 : 50 = 100$ mL/lần.`,
        r`Lúc nghỉ hai bạn cần lượng máu gần như nhau. Tim của N được luyện tập nên to khoẻ, mỗi lần co bơm được nhiều máu hơn.`,
        r`Vì thế N chỉ cần đập 50 lần/phút; tim có thời gian nghỉ dài hơn, làm việc tiết kiệm hơn.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Nút xoang nhĩ nằm ở thành tâm nhĩ phải, không phải tâm nhĩ trái.`,
        r`Trong chu kì $0{,}8$ s, "tâm thất nghỉ $0{,}5$ s" gồm $0{,}4$ s dãn chung và $0{,}1$ s lúc tâm nhĩ co.`,
        r`Vận tốc máu chậm nhất ở mao mạch nhưng huyết áp thấp nhất ở tĩnh mạch (gần tim). Đừng lẫn hai đại lượng này.`,
        r`Đối giao cảm làm tim đập chậm, giao cảm làm tim đập nhanh; adrenaline có tác dụng giống giao cảm.`,
        r`Nhịp tim nhanh hơn không làm chu kì dài hơn: chu kì $=$ 60 giây $:$ nhịp tim.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thứ tự đúng của đường đi xung điện trong hệ dẫn truyền tim là`,
      options: [
        r`nút nhĩ thất → nút xoang nhĩ → bó His → mạng Purkinje.`,
        r`nút xoang nhĩ → nút nhĩ thất → bó His → mạng Purkinje.`,
        r`nút xoang nhĩ → bó His → nút nhĩ thất → mạng Purkinje.`,
        r`bó His → nút xoang nhĩ → nút nhĩ thất → mạng Purkinje.`,
      ],
      answer: 1,
      explain: r`Nút xoang nhĩ tự phát xung, xung lan qua tâm nhĩ đến nút nhĩ thất, rồi theo bó His xuống vách liên thất và toả ra mạng Purkinje trong thành tâm thất.`,
    },
    {
      kind: "choice",
      q: r`Trong hệ mạch của người, vận tốc máu chậm nhất ở mao mạch chủ yếu vì`,
      options: [
        r`mao mạch nằm xa tim nhất.`,
        r`thành mao mạch rất mỏng, chỉ có một lớp tế bào.`,
        r`huyết áp trong mao mạch thấp nhất.`,
        r`tổng tiết diện của các mao mạch lớn nhất.`,
      ],
      answer: 3,
      explain: r`Vận tốc máu tỉ lệ nghịch với tổng tiết diện của đoạn mạch. Mỗi mao mạch rất nhỏ nhưng số lượng khổng lồ, tổng tiết diện lớn nhất, nên máu chảy chậm nhất. Huyết áp thấp nhất là ở tĩnh mạch, không phải mao mạch.`,
    },
    {
      kind: "choice",
      q: r`Người ta tách tim ếch ra khỏi cơ thể, cắt hết các dây thần kinh đến tim rồi ngâm trong dung dịch sinh lí. Tim vẫn đập nhịp nhàng một thời gian. Kết quả này chứng tỏ`,
      options: [
        r`tim chỉ hoạt động được khi có hormone adrenaline.`,
        r`trung khu điều hoà tim mạch nằm trong thành tim.`,
        r`tim có tính tự động nhờ hệ dẫn truyền tim.`,
        r`dây thần kinh giao cảm là nơi phát nhịp cho tim.`,
      ],
      answer: 2,
      explain: r`Không còn dây thần kinh hay hormone từ cơ thể mà tim vẫn đập: xung điện được phát ra ngay trong tim, từ nút xoang nhĩ của hệ dẫn truyền tim. Thần kinh và hormone chỉ làm tim đập nhanh hay chậm hơn.`,
    },
    {
      kind: "tf",
      q: r`Ở một người, chu kì tim kéo dài $0{,}8$ s, gồm tâm nhĩ co $0{,}1$ s, tâm thất co $0{,}3$ s và dãn chung $0{,}4$ s. Mỗi lần tâm thất co bơm đi 70 mL máu.`,
      statements: [
        {
          text: r`Nhịp tim của người này là 75 lần/phút.`,
          answer: true,
          explain: r`$60 : 0{,}8 = 75$ lần/phút.`,
        },
        {
          text: r`Trong mỗi chu kì, tâm nhĩ được nghỉ $0{,}4$ s.`,
          answer: false,
          explain: r`Tâm nhĩ chỉ co $0{,}1$ s nên nghỉ $0{,}8 - 0{,}1 = 0{,}7$ s; $0{,}4$ s là thời gian dãn chung.`,
        },
        {
          text: r`Lưu lượng tim của người này là $5{,}25$ L/phút.`,
          answer: true,
          explain: r`$70 \cdot 75 = 5250$ mL/phút $= 5{,}25$ L/phút.`,
        },
        {
          text: r`Khi người này bị kích thích giao cảm làm nhịp tim tăng, thời gian mỗi chu kì tim dài ra.`,
          answer: false,
          explain: r`Nhịp tim tăng thì mỗi chu kì ngắn lại (chu kì $= 60 :$ nhịp tim), chủ yếu do pha dãn chung bị rút ngắn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một người có nhịp tim 72 lần/phút, mỗi lần tâm thất co bơm đi 70 mL máu. Lưu lượng tim của người này là bao nhiêu lít/phút? (Viết số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "5,04",
      steps: [
        r`Lưu lượng tim $=$ thể tích tâm thu $\times$ nhịp tim.`,
        r`$= 70 \cdot 72 = 5040$ mL/phút.`,
        r`$5040$ mL $= 5{,}04$ L. Đáp số: $5{,}04$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một người có nhịp tim 75 lần/phút, chu kì tim gồm tâm nhĩ co $0{,}1$ s, tâm thất co $0{,}3$ s, dãn chung $0{,}4$ s. Trong 1 phút, tâm thất của người này được nghỉ tổng cộng bao nhiêu giây? (Viết số thập phân, nếu cần làm tròn đến hàng phần mười.)`,
      answer: "37,5",
      steps: [
        r`Mỗi chu kì $0{,}8$ s, tâm thất co $0{,}3$ s nên nghỉ $0{,}8 - 0{,}3 = 0{,}5$ s.`,
        r`Trong 1 phút có 75 chu kì.`,
        r`Thời gian tâm thất nghỉ: $75 \cdot 0{,}5 = 37{,}5$ s.`,
        r`Đáp số: $37{,}5$.`,
      ],
    },
  ],
};
