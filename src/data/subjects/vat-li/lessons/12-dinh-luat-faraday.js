// Vật lí 12, chương 3: Suất điện động cảm ứng: định luật Faraday và định luật Lenz.
const r = String.raw;

export default {
  title: "Suất điện động cảm ứng: định luật Faraday và định luật Lenz",
  goals: [
    r`Tính được suất điện động cảm ứng bằng định luật Faraday $e_c = -N\dfrac{\Delta\Phi}{\Delta t}$.`,
    r`Xác định được chiều dòng điện cảm ứng bằng định luật Lenz.`,
    r`Tính được suất điện động trong đoạn dây chuyển động cắt đường sức từ, $e = Bvl$.`,
    r`Giải thích được vài ứng dụng: bếp từ, đàn ghi-ta điện, dòng điện Foucault.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Mặt bếp từ gần như không nóng, vậy mà nồi nước đặt lên lại sôi rất nhanh. Bếp không truyền nhiệt cho nồi theo cách thông thường. Nó tạo ra dòng điện ngay trong đáy nồi. Bài này cho em biết dòng điện ấy lớn cỡ nào và chạy theo chiều nào.`,
    },
    { type: "heading", text: "Định luật Faraday" },
    {
      type: "text",
      text: r`Trong mạch kín có dòng điện cảm ứng, nghĩa là trong mạch phải có một suất điện động, gọi là suất điện động cảm ứng $e_c$. Thí nghiệm cho thấy: nam châm chuyển động càng nhanh, tức là từ thông biến thiên càng nhanh, thì $e_c$ càng lớn.`,
    },
    {
      type: "key",
      title: "Định luật Faraday",
      text: r`Độ lớn của suất điện động cảm ứng trong mạch tỉ lệ với tốc độ biến thiên của từ thông qua mạch đó. Với cuộn dây $N$ vòng: $e_c = -N\dfrac{\Delta\Phi}{\Delta t}$, độ lớn $|e_c| = N\left|\dfrac{\Delta\Phi}{\Delta t}\right|$. Trong đó $\Delta\Phi$ (Wb) là độ biến thiên từ thông qua mỗi vòng dây trong thời gian $\Delta t$ (s), $e_c$ tính bằng vôn (V).`,
    },
    {
      type: "text",
      text: r`Dấu trừ trong công thức thể hiện chiều của suất điện động cảm ứng, tuân theo định luật Lenz ở phần dưới. Khi chỉ cần tính độ lớn, ta dùng công thức có dấu giá trị tuyệt đối. Nếu mạch kín có điện trở tổng cộng $R$ thì cường độ dòng điện cảm ứng là $i = \dfrac{|e_c|}{R}$.`,
    },
    {
      type: "example",
      q: r`Một cuộn dây gồm 500 vòng, mỗi vòng có diện tích $20\ \mathrm{cm^2}$, đặt trong từ trường đều có đường sức vuông góc với mặt các vòng dây. Cảm ứng từ tăng đều từ 0 đến $0{,}4\ \mathrm{T}$ trong $0{,}1\ \mathrm{s}$. Tính độ lớn suất điện động cảm ứng trong cuộn dây.`,
      steps: [
        r`Đổi $S = 20\ \mathrm{cm^2} = 2 \cdot 10^{-3}\ \mathrm{m^2}$. Đường sức vuông góc với mặt vòng dây nên $\alpha = 0^\circ$.`,
        r`Độ biến thiên từ thông qua mỗi vòng: $\Delta\Phi = \Delta B \cdot S = 0{,}4 \cdot 2 \cdot 10^{-3} = 8 \cdot 10^{-4}\ \mathrm{Wb}$.`,
        r`$|e_c| = N\dfrac{|\Delta\Phi|}{\Delta t} = 500 \cdot \dfrac{8 \cdot 10^{-4}}{0{,}1}$.`,
        r`$|e_c| = 4\ \mathrm{V}$.`,
      ],
    },
    { type: "heading", text: "Định luật Lenz: chiều của dòng điện cảm ứng" },
    {
      type: "key",
      title: "Định luật Lenz",
      text: r`Dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra chống lại sự biến thiên của từ thông qua mạch đã sinh ra nó. Từ thông tăng: từ trường cảm ứng ngược chiều từ trường ban đầu. Từ thông giảm: từ trường cảm ứng cùng chiều từ trường ban đầu.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: xác định chiều của từ trường ban đầu $\vec{B}$ xuyên qua mạch.`,
        r`Bước 2: xét từ thông qua mạch đang tăng hay giảm.`,
        r`Bước 3: suy ra chiều từ trường cảm ứng $\vec{B}_c$: ngược chiều $\vec{B}$ nếu từ thông tăng, cùng chiều $\vec{B}$ nếu từ thông giảm.`,
        r`Bước 4: dùng quy tắc nắm tay phải (ngón cái theo $\vec{B}_c$ trong lòng mạch, bốn ngón khum chỉ chiều dòng điện cảm ứng).`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 190" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="20" y="80" width="100" height="30"/><line x1="70" y1="80" x2="70" y2="110"/><line x1="40" y1="60" x2="100" y2="60"/><rect x="180" y="70" width="120" height="50"/><line x1="192" y1="70" x2="200" y2="120"/><line x1="210" y1="70" x2="218" y2="120"/><line x1="228" y1="70" x2="236" y2="120"/><line x1="246" y1="70" x2="254" y2="120"/><line x1="264" y1="70" x2="272" y2="120"/><line x1="282" y1="70" x2="290" y2="120"/><line x1="200" y1="45" x2="270" y2="45"/><line x1="200" y1="145" x2="270" y2="145" stroke="#38b6ff" stroke-width="2.2"/><path d="M196 145 l10 -4.500 v9 z" fill="#38b6ff" stroke="none"/><g fill="currentColor" stroke="none"><path d="M108 60 l-10 -4.500 v9 z"/><path d="M278 45 l-10 -4.500 v9 z"/><path d="M195.400 91 l-3.500 8.500 l8 -1.300 z"/><path d="M231.400 91 l-3.500 8.500 l8 -1.300 z"/><path d="M267.400 91 l-3.500 8.500 l8 -1.300 z"/><text x="45" y="100" font-size="14" text-anchor="middle">S</text><text x="95" y="100" font-size="14" text-anchor="middle">N</text><text x="70" y="50" font-size="13" text-anchor="middle">đưa lại gần</text><text x="240" y="35" font-size="13" text-anchor="middle">B của nam châm</text><text x="240" y="165" font-size="13" text-anchor="middle">B cảm ứng</text><text x="168" y="100" font-size="14" text-anchor="middle">N</text></g></svg>`,
      caption: r`Đưa cực Bắc của nam châm lại gần ống dây: từ thông hướng sang phải qua ống dây tăng. Từ trường cảm ứng hướng sang trái để chống lại. Dòng điện cảm ứng ở mặt trước các vòng dây đi lên. Đầu ống dây gần nam châm trở thành cực Bắc và đẩy nam châm.`,
    },
    {
      type: "text",
      text: r`Định luật Lenz phù hợp với định luật bảo toàn năng lượng. Ống dây luôn cản chuyển động của nam châm: đẩy khi nam châm lại gần, hút khi nam châm ra xa. Muốn di chuyển nam châm, ta phải thực hiện công, và công này chuyển thành điện năng của dòng điện cảm ứng.`,
    },
    { type: "heading", text: "Đoạn dây chuyển động trong từ trường" },
    {
      type: "text",
      text: r`Một thanh dẫn dài $l$ trượt với tốc độ $v$ trên hai thanh ray song song nối với điện trở $R$, trong từ trường đều $\vec{B}$ vuông góc với mặt phẳng ray. Trong thời gian $\Delta t$, thanh đi được $v\Delta t$, diện tích mạch tăng thêm $\Delta S = lv\Delta t$, từ thông tăng thêm $\Delta\Phi = Blv\Delta t$. Theo định luật Faraday, $|e_c| = \dfrac{\Delta\Phi}{\Delta t} = Bvl$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><g stroke-width="1.1"><path d="M95 70 l8 8 M103 70 l-8 8 M150 70 l8 8 M158 70 l-8 8 M245 70 l8 8 M253 70 l-8 8 M95 122 l8 8 M103 122 l-8 8 M150 122 l8 8 M158 122 l-8 8 M245 122 l8 8 M253 122 l-8 8"/></g><line x1="50" y1="50" x2="295" y2="50"/><line x1="50" y1="150" x2="295" y2="150"/><line x1="50" y1="50" x2="50" y2="85"/><line x1="50" y1="115" x2="50" y2="150"/><rect x="42" y="85" width="16" height="30"/><line x1="200" y1="38" x2="200" y2="162" stroke-width="4"/><line x1="204" y1="100" x2="240" y2="100" stroke="#38b6ff" stroke-width="2.2"/><path d="M248 100 l-10 -4.500 v9 z" fill="#38b6ff" stroke="none"/><g fill="currentColor" stroke="none"><path d="M188 85 l-4.500 10 h9 z"/><path d="M115 50 l10 -4.500 v9 z"/><path d="M135 150 l-10 -4.500 v9 z"/><text x="28" y="105" font-size="14" text-anchor="middle">R</text><text x="232" y="92" font-size="14" text-anchor="middle">v</text><text x="180" y="112" font-size="13" text-anchor="middle">i</text><text x="212" y="32" font-size="13">thanh dẫn dài l</text><text x="160" y="185" font-size="13" text-anchor="middle">B hướng vào trang giấy</text></g></svg>`,
      caption: r`Thanh dẫn trượt sang phải, từ thông hướng vào trang giấy qua mạch tăng. Từ trường cảm ứng hướng ra khỏi trang giấy, nên dòng điện cảm ứng chạy ngược chiều kim đồng hồ: trong thanh, dòng điện đi từ dưới lên.`,
    },
    {
      type: "key",
      title: "Suất điện động trong đoạn dây chuyển động",
      text: r`Đoạn dây dẫn dài $l$ (m) chuyển động với tốc độ $v$ (m/s) theo phương vuông góc với chính nó và vuông góc với đường sức của từ trường đều $B$ (T) thì trong đoạn dây có suất điện động cảm ứng độ lớn $e = Bvl$ (V).`,
    },
    {
      type: "example",
      q: r`Thanh dẫn dài $20\ \mathrm{cm}$ trượt đều với tốc độ $3\ \mathrm{m/s}$ trên hai thanh ray như hình trên, trong từ trường đều $B = 0{,}5\ \mathrm{T}$ vuông góc với mặt phẳng ray. Điện trở $R = 0{,}6\ \Omega$, bỏ qua điện trở của thanh và ray. Tính suất điện động cảm ứng và cường độ dòng điện trong mạch.`,
      steps: [
        r`Đổi $l = 20\ \mathrm{cm} = 0{,}2\ \mathrm{m}$.`,
        r`Suất điện động cảm ứng: $e = Bvl = 0{,}5 \cdot 3 \cdot 0{,}2 = 0{,}3\ \mathrm{V}$.`,
        r`Cường độ dòng điện: $i = \dfrac{e}{R} = \dfrac{0{,}3}{0{,}6}$.`,
        r`$i = 0{,}5\ \mathrm{A}$.`,
      ],
    },
    { type: "heading", text: "Vài ứng dụng" },
    {
      type: "list",
      items: [
        r`Dòng điện Foucault: khi một khối kim loại nằm trong từ trường biến thiên (hoặc chuyển động trong từ trường), trong khối kim loại xuất hiện các dòng điện cảm ứng chạy khép kín, gọi là dòng điện Foucault (dòng điện xoáy). Chúng làm nóng khối kim loại và cản chuyển động của nó.`,
        r`Bếp từ: cuộn dây dưới mặt bếp có dòng điện biến thiên rất nhanh, tạo ra từ trường biến thiên. Dòng điện Foucault sinh ra trong đáy nồi kim loại làm nóng nồi. Vì vậy bếp từ cần nồi có đáy bằng vật liệu nhiễm từ như thép, gang.`,
        r`Đàn ghi-ta điện: dưới mỗi dây đàn bằng thép có một nam châm quấn cuộn dây. Đoạn dây đàn bị nam châm làm nhiễm từ. Khi dây dao động, từ thông qua cuộn dây biến thiên, tạo ra suất điện động cảm ứng cùng tần số với dao động của dây, rồi được khuếch đại đưa ra loa.`,
        r`Phanh điện từ trên tàu, xe tải dùng lực cản của dòng điện Foucault. Ngược lại, lõi thép của máy biến áp được ghép từ nhiều lá mỏng cách điện để giảm dòng điện Foucault, tránh hao phí do toả nhiệt.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Định luật Faraday: $e_c = -N\dfrac{\Delta\Phi}{\Delta t}$, từ thông biến thiên càng nhanh thì suất điện động cảm ứng càng lớn. Định luật Lenz: dòng điện cảm ứng có chiều sao cho từ trường của nó chống lại sự biến thiên từ thông đã sinh ra nó. Đoạn dây dài $l$ chuyển động vuông góc với đường sức: $e = Bvl$. Dòng điện Foucault là dòng điện cảm ứng trong khối kim loại, vừa có ích (bếp từ, phanh điện từ) vừa có hại (làm nóng lõi máy biến áp).`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên nhân số vòng dây $N$.`,
        r`Lỗi hay gặp: nói "từ trường cảm ứng luôn ngược chiều từ trường ban đầu". Nó chỉ ngược chiều khi từ thông tăng; khi từ thông giảm thì cùng chiều.`,
        r`Lỗi hay gặp: nhầm $\Delta\Phi$ với $\Phi$. Suất điện động phụ thuộc vào tốc độ biến thiên của từ thông, không phụ thuộc vào từ thông lớn hay nhỏ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo định luật Lenz, dòng điện cảm ứng trong một mạch kín có chiều sao cho từ trường do nó sinh ra`,
      options: [
        r`chống lại sự biến thiên của từ thông qua mạch.`,
        r`luôn ngược chiều với từ trường ban đầu.`,
        r`luôn cùng chiều với từ trường ban đầu.`,
        r`làm tăng thêm sự biến thiên của từ thông qua mạch.`,
      ],
      answer: 0,
      explain: r`Từ trường cảm ứng chống lại sự biến thiên từ thông: ngược chiều từ trường ban đầu khi từ thông tăng, cùng chiều khi từ thông giảm. Vì vậy không thể nói "luôn ngược chiều" hay "luôn cùng chiều".`,
    },
    {
      kind: "choice",
      q: r`Một cuộn dây gồm 100 vòng. Trong $0{,}05\ \mathrm{s}$, từ thông qua mỗi vòng dây giảm đều từ $6\ \mathrm{mWb}$ xuống $2\ \mathrm{mWb}$. Độ lớn suất điện động cảm ứng trong cuộn dây là`,
      options: [r`$0{,}08\ \mathrm{V}$.`, r`$8\ \mathrm{V}$.`, r`$12\ \mathrm{V}$.`, r`$16\ \mathrm{V}$.`],
      answer: 1,
      steps: [
        r`$|\Delta\Phi| = 6 - 2 = 4\ \mathrm{mWb} = 4 \cdot 10^{-3}\ \mathrm{Wb}$.`,
        r`$|e_c| = N\dfrac{|\Delta\Phi|}{\Delta t} = 100 \cdot \dfrac{4 \cdot 10^{-3}}{0{,}05}$.`,
        r`$|e_c| = 8\ \mathrm{V}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một vòng dây đồng kín được đặt cố định nằm ngang. Thả một thanh nam châm thẳng rơi dọc theo trục của vòng dây từ phía trên xuống, cực Bắc của nam châm hướng xuống dưới. Xét giai đoạn nam châm đang ở phía trên và tiến lại gần vòng dây.`,
      statements: [
        { text: r`Từ thông qua vòng dây có độ lớn tăng dần.`, answer: true, explain: r`Nam châm càng lại gần, từ trường tại vòng dây càng mạnh nên từ thông qua vòng dây tăng.` },
        {
          text: r`Từ trường của dòng điện cảm ứng ở trong lòng vòng dây hướng thẳng đứng lên trên.`,
          answer: true,
          steps: [
            r`Đường sức đi ra từ cực Bắc nên từ trường của nam châm tại vòng dây hướng xuống.`,
            r`Từ thông (hướng xuống) qua vòng dây đang tăng.`,
            r`Theo định luật Lenz, từ trường cảm ứng ngược chiều từ trường nam châm, tức là hướng lên. Phát biểu đúng.`,
          ],
        },
        { text: r`Vòng dây hút nam châm nên nam châm rơi nhanh hơn so với khi rơi tự do.`, answer: false, explain: r`Dòng điện cảm ứng chống lại nguyên nhân sinh ra nó: vòng dây đẩy nam châm đang lại gần, làm nam châm rơi chậm hơn rơi tự do.` },
        { text: r`Nếu vòng dây bị cắt hở một khe nhỏ thì trong vòng dây không còn suất điện động cảm ứng.`, answer: false, explain: r`Từ thông vẫn biến thiên nên vẫn có suất điện động cảm ứng. Vì mạch hở nên chỉ không có dòng điện cảm ứng.` },
      ],
    },
    {
      kind: "short",
      q: r`Một thanh dẫn dài $25\ \mathrm{cm}$ trượt đều với tốc độ $2\ \mathrm{m/s}$ trên hai thanh ray song song nằm ngang, trong từ trường đều $B = 0{,}4\ \mathrm{T}$ có đường sức thẳng đứng. Thanh luôn vuông góc với ray. Hai đầu ray nối với điện trở $R = 0{,}5\ \Omega$; bỏ qua điện trở của thanh và ray. Cường độ dòng điện cảm ứng trong mạch bằng bao nhiêu ampe?`,
      answer: "0,4",
      steps: [
        r`Đổi $l = 25\ \mathrm{cm} = 0{,}25\ \mathrm{m}$.`,
        r`$e = Bvl = 0{,}4 \cdot 2 \cdot 0{,}25 = 0{,}2\ \mathrm{V}$.`,
        r`$i = \dfrac{e}{R} = \dfrac{0{,}2}{0{,}5} = 0{,}4\ \mathrm{A}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một cuộn dây gồm 50 vòng đặt trong từ trường biến thiên. Đồ thị bên cho biết từ thông qua mỗi vòng dây theo thời gian. Độ lớn suất điện động cảm ứng trong cuộn dây ở giai đoạn từ $0{,}3\ \mathrm{s}$ đến $0{,}4\ \mathrm{s}$ bằng bao nhiêu vôn?`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="160" x2="305" y2="160"/><line x1="40" y1="160" x2="40" y2="20"/><g stroke-width="1.2"><line x1="100" y1="157" x2="100" y2="163"/><line x1="160" y1="157" x2="160" y2="163"/><line x1="220" y1="157" x2="220" y2="163"/><line x1="280" y1="157" x2="280" y2="163"/><line x1="37" y1="104" x2="43" y2="104"/><line x1="37" y1="48" x2="43" y2="48"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="48" x2="160" y2="48"/><line x1="160" y1="48" x2="160" y2="160"/><line x1="220" y1="48" x2="220" y2="160"/></g><polyline points="40,160 160,48 220,48 280,160" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M312 160 l-10 -4.500 v9 z"/><path d="M40 12 l-4.500 10 h9 z"/><text x="30" y="176" font-size="12" text-anchor="middle">0</text><text x="100" y="178" font-size="12" text-anchor="middle">0,1</text><text x="160" y="178" font-size="12" text-anchor="middle">0,2</text><text x="220" y="178" font-size="12" text-anchor="middle">0,3</text><text x="280" y="178" font-size="12" text-anchor="middle">0,4</text><text x="30" y="108" font-size="12" text-anchor="end">4</text><text x="30" y="52" font-size="12" text-anchor="end">8</text><text x="300" y="194" font-size="12" text-anchor="end">t (s)</text><text x="50" y="22" font-size="12">Φ (mWb)</text></g></svg>`,
      answer: "4",
      steps: [
        r`Đọc đồ thị: từ $0{,}3\ \mathrm{s}$ đến $0{,}4\ \mathrm{s}$, từ thông qua mỗi vòng giảm đều từ $8\ \mathrm{mWb}$ về 0.`,
        r`$|\Delta\Phi| = 8 \cdot 10^{-3}\ \mathrm{Wb}$, $\Delta t = 0{,}1\ \mathrm{s}$.`,
        r`$|e_c| = N\dfrac{|\Delta\Phi|}{\Delta t} = 50 \cdot \dfrac{8 \cdot 10^{-3}}{0{,}1}$.`,
        r`$|e_c| = 4\ \mathrm{V}$.`,
      ],
    },
  ],
};
