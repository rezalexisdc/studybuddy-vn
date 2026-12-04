// Công nghệ 11 (Công nghiệp), chương 7: Hệ thống truyền lực.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const DRIVE = r`<svg viewBox="0 0 340 172" xmlns="http://www.w3.org/2000/svg" font-size="11">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="8" y="58" width="62" height="54" rx="4"/>
<rect x="74" y="70" width="18" height="30"/>
<rect x="96" y="64" width="52" height="42" rx="3"/>
<path d="M148 85H254"/><circle cx="156" cy="85" r="4"/><circle cx="246" cy="85" r="4"/>
<circle cx="272" cy="85" r="16"/>
<path d="M272 69V27M272 101V143"/>
<rect x="258" y="8" width="28" height="19" rx="3"/><rect x="258" y="143" width="28" height="19" rx="3"/>
<path d="M83 104V118"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="39" y="82">Động</text><text x="39" y="96">cơ</text>
<text x="83" y="130">Li hợp</text>
<text x="122" y="82">Hộp</text><text x="122" y="96">số</text>
<text x="201" y="77">Các đăng</text>
<text x="205" y="118">Truyền lực chính</text><text x="205" y="131">và vi sai</text>
</g>
<g fill="currentColor">
<text x="278" y="52">bán trục</text><text x="290" y="21">bánh xe</text><text x="290" y="157">bánh xe</text>
</g>
</svg>`;

export default {
  title: "Hệ thống truyền lực",
  goals: [
    r`Nêu được nhiệm vụ của hệ thống truyền lực và kể đúng thứ tự các bộ phận từ động cơ tới bánh xe.`,
    r`Trình bày được nhiệm vụ của li hợp, hộp số, truyền lực các đăng, truyền lực chính, bộ vi sai.`,
    r`Tính được tỉ số truyền chung, tốc độ quay của bánh xe và tốc độ xe.`,
  ],
  blocks: [
    { type: "heading", text: "Nhiệm vụ và sơ đồ" },
    {
      type: "key",
      title: "Nhiệm vụ của hệ thống truyền lực",
      text: r`Truyền mô men từ động cơ tới các bánh xe chủ động; biến đổi mô men và tốc độ cho phù hợp với điều kiện chạy xe; đổi chiều quay để xe chạy lùi; ngắt truyền động khi cần (khởi hành, chuyển số, dừng xe mà động cơ vẫn chạy).`,
    },
    { type: "figure", svg: DRIVE, caption: "Sơ đồ truyền lực của ô tô động cơ đặt trước, cầu sau chủ động (nhìn từ trên xuống)." },
    {
      type: "text",
      text: r`Thứ tự: động cơ → li hợp → hộp số → truyền lực các đăng → truyền lực chính → bộ vi sai → bán trục → bánh xe chủ động. Ở xe động cơ đặt trước, cầu trước chủ động, hộp số và truyền lực chính thường gộp chung một khối nên không cần trục các đăng dài.`,
    },

    { type: "heading", text: "Các bộ phận" },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Nhiệm vụ"],
        rows: [
          ["Li hợp (ly hợp, côn)", "Nối hoặc ngắt truyền động từ động cơ tới hộp số; giúp xe khởi hành êm, chuyển số nhẹ nhàng; trượt để bảo vệ hệ thống khi quá tải"],
          ["Hộp số", "Thay đổi tỉ số truyền để thay đổi lực kéo và tốc độ xe; có số lùi để đổi chiều quay; có số không (số 0) để ngắt truyền động lâu dài"],
          ["Truyền lực các đăng", "Truyền mô men giữa hai trục không thẳng hàng, góc lệch giữa chúng thay đổi khi xe chạy (do hệ thống treo nhún lên xuống)"],
          ["Truyền lực chính", "Giảm tốc độ, tăng mô men thêm một lần nữa; với cầu sau còn đổi hướng truyền chuyển động một góc $90°$ sang hai bên bánh xe"],
          ["Bộ vi sai", "Cho hai bánh xe chủ động quay với tốc độ khác nhau khi xe vào đường vòng hoặc đi đường gồ ghề"],
          ["Bán trục", "Truyền mô men từ bộ vi sai tới từng bánh xe"],
        ],
      },
    },
    {
      type: "text",
      text: r`Vì sao cần vi sai? Khi xe rẽ, bánh phía ngoài phải đi quãng đường dài hơn bánh phía trong. Nếu hai bánh bị nối cứng và quay bằng nhau, một bánh sẽ bị trượt lết trên mặt đường, lốp mòn nhanh và xe khó lái.`,
    },

    { type: "heading", text: "Tỉ số truyền và tốc độ" },
    {
      type: "key",
      title: "Công thức",
      text: r`Tỉ số truyền chung $i = i_h \cdot i_0$, với $i_h$ là tỉ số truyền của số đang gài ở hộp số, $i_0$ là tỉ số truyền của truyền lực chính. Tốc độ quay bánh xe (khi xe đi thẳng) $n_b = \dfrac{n_e}{i}$, với $n_e$ là tốc độ quay của động cơ. Bỏ qua mất mát, mô men ở bánh xe tăng lên $i$ lần. Tốc độ xe $v = 2\pi r \cdot n_b$, với $r$ là bán kính bánh xe.`,
    },
    {
      type: "example",
      q: r`Động cơ quay 3 000 vòng/phút, xe đang gài số có $i_h = 2{,}5$, truyền lực chính có $i_0 = 4$. Bánh xe có bán kính 0,3 m. Mô men của động cơ là 150 N·m. Tính tốc độ quay của bánh xe, tốc độ xe (km/h) và tổng mô men ở hai bánh chủ động (bỏ qua mất mát).`,
      steps: [
        r`Tỉ số truyền chung: $i = 2{,}5 \times 4 = 10$.`,
        r`Tốc độ quay bánh xe: $n_b = 3\,000 : 10 = 300$ vòng/phút.`,
        r`Mỗi vòng xe đi được $2\pi r = 2 \times 3{,}1416 \times 0{,}3 \approx 1{,}885$ m. Mỗi phút: $1{,}885 \times 300 \approx 565{,}5$ m.`,
        r`Đổi ra km/h: $565{,}5 \times 60 = 33\,930$ m/h $\approx 33{,}9$ km/h.`,
        r`Mô men ở bánh xe: $150 \times 10 = 1\,500$ N·m, bộ vi sai chia đều cho hai bánh, mỗi bánh $750$ N·m.`,
        r`Kết luận: bánh xe quay 300 vòng/phút, xe chạy khoảng 33,9 km/h, tổng mô men ở bánh xe 1 500 N·m.`,
      ],
    },
    {
      type: "text",
      text: r`Số thấp (tỉ số truyền lớn) cho mô men lớn, xe kéo khoẻ nhưng chạy chậm: dùng khi khởi hành, leo dốc. Số cao (tỉ số truyền nhỏ) cho tốc độ cao nhưng lực kéo nhỏ: dùng khi chạy nhanh trên đường bằng.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thứ tự đúng của các bộ phận trong hệ thống truyền lực ô tô (cầu sau chủ động) là`,
      options: [
        r`động cơ → hộp số → li hợp → vi sai → các đăng → bánh xe.`,
        r`động cơ → li hợp → hộp số → các đăng → truyền lực chính, vi sai → bán trục → bánh xe.`,
        r`động cơ → các đăng → li hợp → hộp số → bánh xe.`,
        r`động cơ → vi sai → hộp số → li hợp → bánh xe.`,
      ],
      answer: 1,
      explain: r`Li hợp nằm ngay sau động cơ để nối, ngắt truyền động; sau đó là hộp số, trục các đăng, truyền lực chính và vi sai ở cầu xe, rồi bán trục tới bánh xe.`,
    },
    {
      kind: "choice",
      q: r`Bộ phận nào cho phép hai bánh chủ động quay với tốc độ khác nhau khi xe vào cua?`,
      options: [r`Li hợp.`, r`Hộp số.`, r`Truyền lực các đăng.`, r`Bộ vi sai.`],
      answer: 3,
      explain: r`Khi rẽ, bánh ngoài đi quãng đường dài hơn bánh trong. Bộ vi sai cho hai bánh quay khác tốc độ để không bị trượt lết.`,
    },
    {
      kind: "choice",
      q: r`Xe đang gài số truyền thẳng ($i_h = 1$), truyền lực chính $i_0 = 4$, động cơ quay 2 400 vòng/phút. Khi xe đi thẳng, bánh xe chủ động quay`,
      options: [r`600 vòng/phút.`, r`9 600 vòng/phút.`, r`2 400 vòng/phút.`, r`240 vòng/phút.`],
      answer: 0,
      steps: [r`$i = i_h \cdot i_0 = 1 \times 4 = 4$.`, r`$n_b = 2\,400 : 4 = 600$ vòng/phút.`],
    },
    {
      kind: "tf",
      q: r`Một ô tô có động cơ quay 3 600 vòng/phút, đang gài số có $i_h = 1{,}5$, truyền lực chính $i_0 = 4$, bánh xe bán kính 0,3 m. Xe đi thẳng, bỏ qua trượt.`,
      statements: [
        {
          text: r`Tỉ số truyền chung của hệ thống truyền lực bằng 6.`,
          answer: true,
          steps: [r`$i = i_h \cdot i_0 = 1{,}5 \times 4 = 6$. Phát biểu đúng.`],
        },
        {
          text: r`Bánh xe quay 600 vòng/phút.`,
          answer: true,
          steps: [r`$n_b = 3\,600 : 6 = 600$ vòng/phút. Phát biểu đúng.`],
        },
        {
          text: r`Xe đang chạy nhanh hơn 80 km/h.`,
          answer: false,
          steps: [
            r`600 vòng/phút $= 10$ vòng/giây. Mỗi vòng xe đi $2\pi \times 0{,}3 \approx 1{,}885$ m.`,
            r`$v \approx 1{,}885 \times 10 = 18{,}85$ m/s.`,
            r`Đổi: $18{,}85 \times 3{,}6 \approx 67{,}9$ km/h, chậm hơn 80 km/h. Phát biểu sai.`,
          ],
        },
        {
          text: r`Muốn leo dốc khoẻ hơn, người lái nên chuyển sang số có tỉ số truyền nhỏ hơn.`,
          answer: false,
          explain: r`Leo dốc cần mô men lớn ở bánh xe, tức tỉ số truyền lớn hơn (về số thấp). Tỉ số truyền nhỏ cho tốc độ cao nhưng lực kéo nhỏ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao giữa hộp số và cầu sau phải dùng truyền lực các đăng?`,
      options: [
        r`Để đổi chiều quay khi xe lùi.`,
        r`Để làm mát hộp số.`,
        r`Vì hai trục không thẳng hàng và góc lệch thay đổi khi hệ thống treo nhún lên xuống.`,
        r`Để ngắt truyền động khi chuyển số.`,
      ],
      answer: 2,
      explain: r`Cầu sau gắn với bánh xe nên dao động lên xuống so với khung xe, còn hộp số gắn cố định. Khớp các đăng truyền được mô men khi góc giữa hai trục thay đổi. Đổi chiều là việc của số lùi, ngắt truyền động là việc của li hợp.`,
    },
  ],
};
