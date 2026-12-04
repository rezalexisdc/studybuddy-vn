// Công nghệ 11 (Công nghiệp), chương 3: Gia công cắt gọt: tiện, phay, khoan.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const LATHE = r`<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="40" width="40" height="70"/>
<rect x="60" y="58" width="190" height="34"/>
<path d="M250 75H290"/><path d="M290 65L270 75L290 85Z"/><rect x="290" y="62" width="30" height="26"/>
<path d="M170 140V112L180 92L190 112V140Z"/>
<path d="M120 30C140 18 160 18 175 30" /><path d="M168 24L175 30L166 32"/>
<path d="M150 155H110M118 150L110 155L118 160"/>
<path d="M210 126V108M205 114L210 108L215 114"/>
</g>
<g fill="currentColor">
<text x="12" y="128">mâm cặp</text><text x="118" y="80">phôi</text><text x="268" y="108">mũi tâm</text>
<text x="194" y="138">dao tiện</text>
<text x="100" y="12">phôi quay: chuyển động chính</text>
<text x="10" y="160">chạy dao dọc</text><text x="218" y="124">chạy dao ngang</text>
</g>
</svg>`;

export default {
  title: "Gia công cắt gọt: tiện, phay, khoan",
  goals: [
    r`Nêu được bản chất của gia công cắt gọt và phân biệt chuyển động cắt chính với chuyển động chạy dao.`,
    r`Mô tả được các chuyển động khi tiện, phay, khoan và loại bề mặt mỗi cách gia công được.`,
    r`Tính được tốc độ cắt từ đường kính và số vòng quay, và ngược lại.`,
  ],
  blocks: [
    { type: "heading", text: "Cắt gọt là gì?" },
    {
      type: "text",
      text: r`Cắt gọt là dùng dao cắt có lưỡi sắc, cứng hơn vật liệu gia công, lấy đi lớp vật liệu dư trên phôi dưới dạng phoi, để được chi tiết đúng hình dạng, kích thước và độ nhẵn. Muốn cắt được, dao và phôi phải chuyển động tương đối với nhau.`,
    },
    {
      type: "key",
      title: "Hai chuyển động khi cắt",
      text: r`Chuyển động cắt chính (chuyển động chính): chuyển động tạo ra tốc độ cắt, nhanh nhất, tốn nhiều công suất nhất, trực tiếp tách phoi. Chuyển động chạy dao (chuyển động tiến dao): đưa dao tới lớp vật liệu mới để quá trình cắt tiếp diễn trên toàn bộ bề mặt.`,
    },

    { type: "heading", text: "Tiện" },
    { type: "figure", svg: LATHE, caption: "Khi tiện, phôi quay là chuyển động chính; dao tiện di chuyển dọc hoặc ngang là chuyển động chạy dao." },
    {
      type: "text",
      text: r`Phôi được kẹp trên mâm cặp và quay tròn: đó là chuyển động chính. Dao tiện gá trên bàn dao, tịnh tiến dọc theo trục phôi (chạy dao dọc) hoặc vuông góc với trục phôi (chạy dao ngang). Tiện gia công các mặt tròn xoay: mặt trụ ngoài, mặt trụ trong (lỗ), mặt côn, mặt đầu, ren, rãnh.`,
    },

    { type: "heading", text: "Phay và khoan" },
    {
      type: "table",
      table: {
        head: ["Cách gia công", "Chuyển động chính", "Chuyển động chạy dao", "Bề mặt gia công được"],
        rows: [
          ["Tiện", "Phôi quay tròn", "Dao tịnh tiến dọc hoặc ngang", "Mặt tròn xoay, ren, mặt đầu"],
          ["Phay", "Dao phay (nhiều lưỡi) quay tròn", "Phôi kẹp trên bàn máy tịnh tiến", "Mặt phẳng, rãnh, bậc, bánh răng"],
          ["Khoan", "Mũi khoan quay tròn", "Mũi khoan tịnh tiến dọc theo trục của nó", "Lỗ trụ"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra còn bào (dao tịnh tiến đi lại để làm mặt phẳng) và mài (đá mài quay rất nhanh, cho bề mặt rất nhẵn và chính xác). Ngày nay nhiều chi tiết được tiện, phay trên máy CNC chạy theo chương trình.`,
    },

    { type: "heading", text: "Tốc độ cắt" },
    {
      type: "key",
      title: "Công thức",
      text: r`Khi tiện, phay, khoan, tốc độ cắt là quãng đường một điểm trên lưỡi cắt đi được so với phôi trong một phút: $v = \dfrac{\pi D n}{1\,000}$ (m/phút), với $D$ là đường kính phôi (khi tiện) hoặc đường kính dao (khi phay, khoan), tính bằng mm; $n$ là số vòng quay mỗi phút (vòng/phút). Suy ra $n = \dfrac{1\,000\, v}{\pi D}$.`,
    },
    {
      type: "example",
      q: r`Tiện một phôi thép đường kính $D = 50$ mm, máy quay $n = 600$ vòng/phút. Tính tốc độ cắt (lấy $\pi \approx 3{,}1416$, làm tròn đến 0,1 m/phút).`,
      steps: [
        r`Viết công thức: $v = \dfrac{\pi D n}{1\,000}$.`,
        r`Thay số: $v = \dfrac{3{,}1416 \times 50 \times 600}{1\,000}$.`,
        r`Tử số: $3{,}1416 \times 30\,000 = 94\,248$.`,
        r`$v = 94\,248 : 1\,000 \approx 94{,}2$ m/phút.`,
        r`Kết luận: tốc độ cắt khoảng 94,2 m/phút.`,
      ],
    },
    {
      type: "example",
      q: r`Khoan lỗ đường kính 10 mm trên thép, sổ tay khuyên dùng tốc độ cắt khoảng 30 m/phút. Máy khoan nên đặt số vòng quay bao nhiêu (làm tròn đến hàng đơn vị)?`,
      steps: [
        r`Dùng $n = \dfrac{1\,000\, v}{\pi D}$ với $v = 30$ m/phút, $D = 10$ mm.`,
        r`Tử số: $1\,000 \times 30 = 30\,000$. Mẫu số: $3{,}1416 \times 10 = 31{,}416$.`,
        r`$n = 30\,000 : 31{,}416 \approx 954{,}9$.`,
        r`Kết luận: đặt khoảng 955 vòng/phút. Mũi khoan càng nhỏ thì phải quay càng nhanh mới đạt cùng tốc độ cắt.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi tiện, chuyển động cắt chính là`,
      options: [
        r`chuyển động tịnh tiến dọc của dao.`,
        r`chuyển động quay tròn của phôi.`,
        r`chuyển động tịnh tiến ngang của dao.`,
        r`chuyển động quay của dao tiện.`,
      ],
      answer: 1,
      explain: r`Khi tiện, phôi kẹp trên mâm cặp quay tròn tạo ra tốc độ cắt. Dao tiện không quay, chỉ tịnh tiến dọc hoặc ngang để chạy dao.`,
    },
    {
      kind: "choice",
      q: r`Muốn gia công một rãnh then trên mặt phẳng của một khối thép, nên dùng`,
      options: [r`khoan.`, r`tiện.`, r`đúc.`, r`phay.`],
      answer: 3,
      explain: r`Phay gia công tốt mặt phẳng, rãnh, bậc. Tiện chủ yếu làm mặt tròn xoay, khoan chỉ tạo lỗ, còn đúc không phải phương pháp cắt gọt.`,
    },
    {
      kind: "choice",
      q: r`Tiện phôi đường kính 40 mm với số vòng quay 500 vòng/phút. Tốc độ cắt gần đúng là`,
      options: [r`20 m/phút.`, r`62,8 m/phút.`, r`125,7 m/phút.`, r`62 832 m/phút.`],
      answer: 1,
      steps: [
        r`$v = \dfrac{\pi D n}{1\,000} = \dfrac{3{,}1416 \times 40 \times 500}{1\,000}$.`,
        r`$3{,}1416 \times 20\,000 = 62\,832$, chia cho 1 000 được $v \approx 62{,}8$ m/phút.`,
        r`Con số 62 832 là quên chia cho 1 000 khi đổi mm ra m.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nhận định về các chuyển động khi gia công cắt gọt.`,
      statements: [
        {
          text: r`Khi khoan, mũi khoan vừa quay tròn vừa tịnh tiến dọc theo trục của nó.`,
          answer: true,
          explain: r`Quay tròn là chuyển động chính, tịnh tiến dọc trục là chuyển động chạy dao.`,
        },
        {
          text: r`Khi phay, phôi quay tròn còn dao phay đứng yên.`,
          answer: false,
          explain: r`Khi phay, dao phay quay tròn (chuyển động chính), phôi kẹp trên bàn máy tịnh tiến (chạy dao).`,
        },
        {
          text: r`Chuyển động cắt chính là chuyển động tốn nhiều công suất nhất.`,
          answer: true,
          explain: r`Chuyển động chính trực tiếp tách phoi nên tiêu tốn phần lớn công suất của máy.`,
        },
        {
          text: r`Với cùng tốc độ cắt, phôi đường kính càng lớn thì phải quay càng nhanh.`,
          answer: false,
          steps: [
            r`Từ $n = \dfrac{1\,000\, v}{\pi D}$: giữ $v$ không đổi, $D$ tăng thì $n$ giảm.`,
            r`Vậy phôi càng to thì quay càng chậm. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Dao cắt phải có tính chất nào sau đây?`,
      options: [
        r`Cứng hơn vật liệu gia công, chịu mài mòn và chịu nhiệt.`,
        r`Mềm hơn vật liệu gia công để không làm xước phôi.`,
        r`Dẫn điện thật tốt.`,
        r`Nhẹ hơn nhôm.`,
      ],
      answer: 0,
      explain: r`Lưỡi dao phải cứng hơn phôi mới cắt được. Khi cắt, ma sát làm lưỡi dao nóng lên, nên dao còn phải chịu nhiệt và chịu mài mòn.`,
    },
  ],
};
