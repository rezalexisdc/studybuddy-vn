// Công nghệ 11 (Nông nghiệp), chương 2: Nhân giống vật nuôi.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Nhân giống vật nuôi",
  goals: [
    r`Phân biệt được nhân giống thuần chủng và lai giống.`,
    r`Phân biệt được lai kinh tế và lai cải tạo, nêu được mục đích của từng phép lai.`,
    r`Tính được tỉ lệ máu (tỉ lệ nguồn gen) của mỗi giống trong con lai qua các thế hệ.`,
  ],
  blocks: [
    { type: "heading", text: "1. Nhân giống thuần chủng" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Nhân giống thuần chủng là cho con đực và con cái cùng một giống giao phối với nhau để được đời con cùng giống với bố mẹ. Ví dụ: lợn đực Móng Cái × lợn cái Móng Cái, gà Ri × gà Ri.`,
    },
    {
      type: "list",
      items: [
        r`Mục đích: tăng số lượng cá thể của giống; giữ gìn và nâng cao chất lượng giống (nhất là các giống bản địa quý); tạo đàn bố mẹ thuần để dùng cho lai giống.`,
        r`Phải chọn bố mẹ tốt và tránh giao phối cận huyết (giữa các con họ hàng gần như bố với con, anh chị em ruột), vì cận huyết làm đời con yếu, dễ dị tật, năng suất giảm.`,
      ],
    },

    { type: "heading", text: "2. Lai giống" },
    {
      type: "text",
      text: r`Lai giống là cho con đực và con cái khác giống giao phối với nhau. Con lai thường khoẻ hơn, lớn nhanh hơn, sinh sản tốt hơn trung bình của bố mẹ. Hiện tượng này gọi là ưu thế lai. Ưu thế lai cao nhất ở đời con lai thứ nhất (F1) rồi giảm dần ở các đời sau nếu cho con lai giao phối với nhau.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Lai kinh tế", "Lai cải tạo"],
        rows: [
          ["Mục đích", "Tạo con lai thương phẩm, tận dụng ưu thế lai để lấy sản phẩm (thịt, trứng, sữa)", "Cải tạo một giống năng suất thấp bằng một giống năng suất cao, nhưng vẫn giữ đặc điểm tốt của giống cũ"],
          ["Cách làm", "Lai hai giống (lai đơn) hoặc ba, bốn giống (lai phức tạp)", "Dùng đực giống tốt lai với cái giống cần cải tạo, rồi lấy con cái lai cho lai tiếp với đực giống tốt qua nhiều đời"],
          ["Đời con", "Nuôi lấy sản phẩm, không giữ làm giống", "Con lai đạt yêu cầu thì cho giao phối với nhau để ổn định thành giống được cải tạo"],
          ["Ví dụ", "Lợn đực Landrace × lợn cái Móng Cái, lấy F1 nuôi thịt", "Bò đực Zebu (nhóm bò u) lai nhiều đời với bò vàng Việt Nam để nâng tầm vóc"],
        ],
      },
    },

    { type: "heading", text: "3. Tính tỉ lệ máu của con lai" },
    {
      type: "key",
      title: "Quy tắc tính",
      text: r`Con nhận một nửa nguồn gen từ bố và một nửa từ mẹ. Vì vậy tỉ lệ máu của mỗi giống ở con = (tỉ lệ ở bố + tỉ lệ ở mẹ) : 2. Trong lai cải tạo liên tục với đực giống ngoại, sau $n$ đời lai, tỉ lệ máu ngoại là $1 - \left(\tfrac{1}{2}\right)^n$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 200" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M40 170h270M40 170V20"/><rect x="62" y="95" width="40" height="75"/><rect x="132" y="58" width="40" height="112"/><rect x="202" y="39" width="40" height="131"/><rect x="272" y="30" width="40" height="140"/><path d="M36 20h278" stroke-dasharray="4 4"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="82" y="88">50%</text><text x="152" y="51">75%</text><text x="222" y="32">87,5%</text><text x="292" y="23">93,75%</text><text x="82" y="188">F1</text><text x="152" y="188">F2</text><text x="222" y="188">F3</text><text x="292" y="188">F4</text><text x="22" y="24">100%</text></g></svg>`,
      caption: "Lai cải tạo: mỗi đời lai thêm với đực ngoại, phần máu ngoại tăng thêm một nửa phần còn thiếu",
    },

    {
      type: "example",
      q: r`Một vùng dùng bò đực Zebu thuần lai cải tạo đàn bò vàng Việt Nam. Con cái lai mỗi đời lại được phối với bò đực Zebu thuần. Tính tỉ lệ máu Zebu ở con lai F1, F2, F3.`,
      steps: [
        r`F1 = đực Zebu (100%) × cái vàng (0%): máu Zebu $= (100\% + 0\%) : 2 = 50\%$.`,
        r`F2 = đực Zebu (100%) × cái F1 (50%): máu Zebu $= (100\% + 50\%) : 2 = 75\%$.`,
        r`F3 = đực Zebu (100%) × cái F2 (75%): máu Zebu $= (100\% + 75\%) : 2 = 87{,}5\%$.`,
        r`Kiểm tra bằng công thức: $1 - \left(\tfrac{1}{2}\right)^3 = 1 - 0{,}125 = 0{,}875 = 87{,}5\%$.`,
        r`Kết luận: F1 có 50%, F2 có 75%, F3 có 87,5% máu Zebu.`,
      ],
    },
    {
      type: "example",
      q: r`Lai kinh tế ba giống ở lợn: lợn đực Yorkshire lai với lợn cái Móng Cái được lợn cái lai F1. Cho lợn cái F1 phối với lợn đực Duroc để lấy con nuôi thịt. Tính tỉ lệ máu mỗi giống ở lợn con nuôi thịt.`,
      steps: [
        r`Lợn cái F1: 50% Yorkshire, 50% Móng Cái.`,
        r`Lợn đực Duroc: 100% Duroc.`,
        r`Lợn con: Duroc $= (100\% + 0\%) : 2 = 50\%$; Yorkshire $= (0\% + 50\%) : 2 = 25\%$; Móng Cái $= (0\% + 50\%) : 2 = 25\%$.`,
        r`Kiểm tra: $50\% + 25\% + 25\% = 100\%$.`,
        r`Kết luận: lợn con có 50% máu Duroc, 25% Yorkshire, 25% Móng Cái. Đây là con lai thương phẩm, nuôi thịt chứ không giữ làm giống.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phép giao phối nào sau đây là nhân giống thuần chủng?`,
      options: [
        r`Lợn đực Landrace × lợn cái Móng Cái.`,
        r`Gà trống Ri × gà mái Ri.`,
        r`Bò đực Zebu × bò cái vàng Việt Nam.`,
        r`Lợn đực Duroc × lợn cái lai F1.`,
      ],
      answer: 1,
      explain: r`Nhân giống thuần chủng là bố mẹ cùng một giống. Chỉ gà Ri × gà Ri thoả mãn; các phép còn lại là lai giữa các giống khác nhau.`,
    },
    {
      kind: "choice",
      q: r`Dùng lợn đực ngoại thuần lai cải tạo liên tục với đàn lợn cái bản địa. Tỉ lệ máu ngoại ở con lai đời thứ tư (F4) là`,
      options: [r`75%.`, r`87,5%.`, r`100%.`, r`93,75%.`],
      answer: 3,
      steps: [
        r`F1: 50%. F2: $(100 + 50) : 2 = 75\%$. F3: $(100 + 75) : 2 = 87{,}5\%$.`,
        r`F4: $(100 + 87{,}5) : 2 = 93{,}75\%$.`,
        r`Kiểm tra: $1 - \left(\tfrac{1}{2}\right)^4 = 1 - 0{,}0625 = 93{,}75\%$. Đáp án 93,75%.`,
      ],
    },
    {
      kind: "tf",
      q: r`Lợn nái lai F1 (Landrace × Móng Cái) được phối với lợn đực Yorkshire. Xét lợn con sinh ra.`,
      statements: [
        {
          text: r`Lợn con mang 50% máu Yorkshire.`,
          answer: true,
          steps: [r`Bố Yorkshire 100%, mẹ không có máu Yorkshire.`, r`$(100\% + 0\%) : 2 = 50\%$. Phát biểu đúng.`],
        },
        {
          text: r`Lợn con mang 50% máu Móng Cái.`,
          answer: false,
          steps: [r`Mẹ F1 có 50% Móng Cái, bố không có.`, r`$(0\% + 50\%) : 2 = 25\%$. Phát biểu sai.`],
        },
        {
          text: r`Đây là phép lai kinh tế ba giống.`,
          answer: true,
          explain: r`Ba giống Landrace, Móng Cái, Yorkshire tham gia; con lai nuôi lấy thịt nên là lai kinh tế phức tạp (ba giống).`,
        },
        {
          text: r`Nên giữ lợn con này lại làm giống để duy trì ưu thế lai.`,
          answer: false,
          explain: r`Con lai kinh tế dùng làm thương phẩm. Cho con lai giao phối với nhau thì ưu thế lai giảm và đời sau phân li, không đồng đều.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ưu thế lai biểu hiện rõ nhất ở`,
      options: [
        r`đời con lai thứ nhất (F1).`,
        r`đời con lai thứ hai khi cho F1 giao phối với nhau.`,
        r`con thuần chủng của giống bố.`,
        r`con sinh ra do giao phối cận huyết.`,
      ],
      answer: 0,
      explain: r`Ưu thế lai cao nhất ở F1, giảm dần ở các đời sau khi cho con lai giao phối với nhau. Giao phối cận huyết làm đời con yếu đi chứ không tạo ưu thế lai.`,
    },
    {
      kind: "choice",
      q: r`Mục đích chính của lai cải tạo là`,
      options: [
        r`tạo con lai chỉ để nuôi lấy thịt rồi bán hết.`,
        r`tăng số lượng cá thể của một giống thuần.`,
        r`nâng cao năng suất của một giống bằng giống tốt hơn mà vẫn giữ đặc điểm tốt của giống cũ.`,
        r`tránh giao phối cận huyết trong giống thuần.`,
      ],
      answer: 2,
      explain: r`Lai cải tạo dùng giống tốt "sửa" dần một giống năng suất thấp qua nhiều đời. Tạo con lai thương phẩm là lai kinh tế; tăng số lượng giống thuần là nhân giống thuần chủng.`,
    },
  ],
};
