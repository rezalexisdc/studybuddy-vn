// Công nghệ 12 (Công nghiệp), chương 2: Cấu trúc của hệ thống điện quốc gia.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const GRID = r`<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg"><defs><marker id="htd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="20" width="80" height="44" rx="8"/><rect x="104" y="20" width="70" height="44" rx="8"/><rect x="194" y="20" width="70" height="44" rx="8"/><rect x="284" y="20" width="72" height="44" rx="8"/><rect x="194" y="120" width="70" height="44" rx="8"/><rect x="284" y="120" width="72" height="44" rx="8"/><path d="M84 42 H101" marker-end="url(#htd-arrow)"/><path d="M174 42 H191" marker-end="url(#htd-arrow)"/><path d="M264 42 H281" marker-end="url(#htd-arrow)"/><path d="M320 64 V90 H229 V117" marker-end="url(#htd-arrow)"/><path d="M264 142 H281" marker-end="url(#htd-arrow)"/></g><g fill="currentColor" font-size="11" text-anchor="middle"><text x="44" y="39">Nhà máy</text><text x="44" y="54">điện</text><text x="139" y="39">Trạm</text><text x="139" y="54">tăng áp</text><text x="229" y="39">Lưới</text><text x="229" y="54">truyền tải</text><text x="320" y="39">Trạm</text><text x="320" y="54">giảm áp</text><text x="229" y="139">Lưới</text><text x="229" y="154">phân phối</text><text x="320" y="139">Hộ tiêu</text><text x="320" y="154">thụ điện</text><text x="229" y="14" font-size="10">500 kV, 220 kV</text><text x="229" y="182" font-size="10">22 kV, 35 kV... rồi 380/220 V</text></g></svg>`;

export default {
  title: "Cấu trúc của hệ thống điện quốc gia",
  goals: [
    r`Nêu được ba thành phần của hệ thống điện quốc gia: nguồn điện, lưới điện, hộ tiêu thụ.`,
    r`Phân biệt được lưới truyền tải và lưới phân phối, kể được một số cấp điện áp.`,
    r`Giải thích và tính được vì sao truyền tải điện đi xa phải dùng điện áp cao.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ thống điện quốc gia gồm những gì?" },
    {
      type: "key",
      title: "Ba thành phần",
      text: r`Hệ thống điện quốc gia gồm nguồn điện (các nhà máy điện), lưới điện (đường dây và trạm biến áp) và các hộ tiêu thụ điện, liên kết với nhau thành một hệ thống thống nhất để sản xuất, truyền tải, phân phối và cung cấp điện năng.`,
    },
    { type: "figure", svg: GRID, caption: "Sơ đồ khối hệ thống điện: điện áp được tăng lên để truyền đi xa, rồi hạ dần xuống trước khi dùng." },
    {
      type: "list",
      items: [
        r`Nguồn điện: nhà máy thuỷ điện, nhiệt điện, điện gió, điện mặt trời... Nhiều nhà máy cùng hoà vào một lưới chung.`,
        r`Lưới điện truyền tải: đưa điện đi xa, từ nhà máy về các vùng, dùng điện áp cao như 500 kV, 220 kV. Đường dây 500 kV Bắc – Nam là trục chính nối điện giữa các miền.`,
        r`Lưới điện phân phối: chia điện đến từng khu vực. Gồm lưới trung áp (thường 22 kV, 35 kV) và lưới hạ áp 380/220 V đưa đến nơi dùng.`,
        r`Trạm biến áp: trạm tăng áp ở đầu đường dây truyền tải, các trạm giảm áp hạ điện áp dần xuống.`,
        r`Hộ tiêu thụ: nhà máy, xí nghiệp, trạm bơm nông nghiệp, cơ quan, trường học và các hộ gia đình.`,
      ],
    },
    {
      type: "text",
      text: r`Nối các nhà máy và các vùng thành một hệ thống có nhiều lợi ích: nơi thừa điện chuyển sang nơi thiếu điện; một nhà máy gặp sự cố thì nhà máy khác bù vào; mùa mưa tận dụng thuỷ điện, mùa khô tăng nhiệt điện. Nhờ vậy điện được cấp ổn định, chất lượng và rẻ hơn.`,
    },
    { type: "heading", text: "Vì sao truyền tải điện phải dùng điện áp cao?" },
    {
      type: "text",
      text: r`Dây dẫn nào cũng có điện trở, nên khi có dòng điện chạy qua, một phần điện năng biến thành nhiệt làm nóng dây. Phần này mất đi, gọi là hao phí trên đường dây.`,
    },
    {
      type: "key",
      title: "Công suất hao phí trên đường dây",
      text: r`$P_{hp} = I^2 R = \dfrac{P^2 R}{U^2}$, trong đó $P$ là công suất cần truyền (W), $U$ là điện áp truyền tải (V), $R$ là điện trở đường dây ($\Omega$). Với cùng $P$ và $R$, tăng $U$ lên $n$ lần thì hao phí giảm $n^2$ lần.`,
    },
    {
      type: "text",
      text: r`Muốn giảm $R$ thì phải dùng dây to, rất nặng và tốn kim loại. Tăng $U$ bằng máy biến áp hiệu quả hơn nhiều. Vì vậy ở nhà máy, điện được đưa qua trạm tăng áp trước khi lên đường dây, và đến gần nơi dùng mới được hạ áp xuống.`,
    },
    {
      type: "example",
      q: r`Cần truyền công suất $P = 1\,000$ kW trên đường dây có điện trở tổng $R = 10\ \Omega$. Tính công suất hao phí khi truyền ở điện áp 10 kV và khi truyền ở 100 kV. So sánh hai trường hợp.`,
      steps: [
        r`Đổi đơn vị: $P = 10^6$ W; $U_1 = 10^4$ V; $U_2 = 10^5$ V.`,
        r`Ở 10 kV: $P_{hp1} = \dfrac{(10^6)^2 \times 10}{(10^4)^2} = \dfrac{10^{13}}{10^8} = 10^5$ W $= 100$ kW, tức 10% công suất truyền đi.`,
        r`Ở 100 kV: $P_{hp2} = \dfrac{10^{13}}{(10^5)^2} = \dfrac{10^{13}}{10^{10}} = 1\,000$ W $= 1$ kW, tức 0,1%.`,
        r`So sánh: $P_{hp1} : P_{hp2} = 100 : 1 = 100$.`,
        r`Kết luận: tăng điện áp lên 10 lần thì hao phí giảm $10^2 = 100$ lần, từ 100 kW còn 1 kW.`,
      ],
    },
    {
      type: "example",
      q: r`Một đường dây đang truyền tải ở 110 kV. Người ta nâng cấp lên 220 kV, giữ nguyên công suất truyền và dây dẫn. Hao phí trên đường dây thay đổi thế nào?`,
      steps: [
        r`$P$ và $R$ không đổi nên $P_{hp}$ tỉ lệ nghịch với $U^2$.`,
        r`Tỉ số điện áp: $220 : 110 = 2$.`,
        r`Hao phí giảm $2^2 = 4$ lần.`,
        r`Kết luận: hao phí chỉ còn một phần tư so với trước.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hệ thống điện quốc gia gồm các thành phần nào?`,
      options: [
        r`Nhà máy điện và hộ gia đình.`,
        r`Nguồn điện, lưới điện và hộ tiêu thụ điện.`,
        r`Chỉ gồm các đường dây 500 kV.`,
        r`Máy phát điện, động cơ điện và bóng đèn.`,
      ],
      answer: 1,
      explain: r`Hệ thống điện quốc gia gồm nguồn điện (nhà máy), lưới điện (đường dây, trạm biến áp, cả truyền tải và phân phối) và các hộ tiêu thụ.`,
    },
    {
      kind: "choice",
      q: r`Cấp điện áp nào sau đây thuộc lưới điện truyền tải?`,
      options: [r`220 V.`, r`380 V.`, r`22 kV.`, r`500 kV.`],
      answer: 3,
      explain: r`500 kV là cấp điện áp truyền tải. 22 kV là trung áp phân phối; 380 V và 220 V là hạ áp.`,
    },
    {
      kind: "choice",
      q: r`Giữ nguyên công suất truyền và dây dẫn, nếu tăng điện áp truyền tải lên 5 lần thì công suất hao phí trên đường dây`,
      options: [r`giảm 25 lần.`, r`giảm 5 lần.`, r`tăng 25 lần.`, r`không đổi.`],
      answer: 0,
      steps: [
        r`$P_{hp} = \dfrac{P^2 R}{U^2}$, với $P$ và $R$ không đổi thì $P_{hp}$ tỉ lệ nghịch với $U^2$.`,
        r`$U$ tăng 5 lần thì $U^2$ tăng $5^2 = 25$ lần.`,
        r`Vậy hao phí giảm 25 lần.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một nhà máy cần truyền công suất 2 000 kW đến một khu công nghiệp qua đường dây có điện trở tổng $20\ \Omega$.`,
      statements: [
        {
          text: r`Nếu truyền ở điện áp 20 kV thì công suất hao phí là 200 kW.`,
          answer: true,
          steps: [
            r`$P = 2 \times 10^6$ W, $U = 2 \times 10^4$ V.`,
            r`$P_{hp} = \dfrac{(2 \times 10^6)^2 \times 20}{(2 \times 10^4)^2} = \dfrac{8 \times 10^{13}}{4 \times 10^8} = 2 \times 10^5$ W.`,
            r`$P_{hp} = 200$ kW. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu truyền ở 20 kV thì hao phí chiếm 1% công suất truyền đi.`,
          answer: false,
          steps: [r`Tỉ lệ hao phí: $200 : 2\,000 \times 100 = 10\%$.`, r`Hao phí chiếm 10%, không phải 1%. Phát biểu sai.`],
        },
        {
          text: r`Nếu nâng điện áp lên 40 kV thì hao phí còn 50 kW.`,
          answer: true,
          steps: [r`Điện áp tăng $40 : 20 = 2$ lần nên hao phí giảm $2^2 = 4$ lần.`, r`$200 : 4 = 50$ kW. Phát biểu đúng.`],
        },
        {
          text: r`Muốn giảm hao phí, cách hiệu quả nhất là giảm điện áp truyền tải để dòng điện an toàn hơn.`,
          answer: false,
          explain: r`Giảm điện áp thì với cùng công suất, dòng điện tăng, hao phí $I^2 R$ tăng mạnh. Phải tăng điện áp mới giảm được hao phí.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Lợi ích nào sau đây có được nhờ liên kết các nhà máy điện thành hệ thống điện quốc gia?`,
      options: [
        r`Mỗi nhà máy chỉ cấp điện cho tỉnh của mình.`,
        r`Không cần trạm biến áp nữa.`,
        r`Điều hoà được điện giữa các vùng, cấp điện ổn định hơn khi có nhà máy gặp sự cố.`,
        r`Điện áp ở mọi nơi trên lưới đều bằng 500 kV.`,
      ],
      answer: 2,
      explain: r`Khi các nhà máy cùng hoà vào lưới chung, vùng thừa điện có thể chuyển điện sang vùng thiếu, và nhà máy này có thể bù cho nhà máy kia khi gặp sự cố.`,
    },
  ],
};
