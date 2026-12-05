// Sinh học 10, chương 5 (Chu kì tế bào và phân bào): Giảm phân.
const r = String.raw;

const gpStages = `<svg viewBox="0 0 400 285" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3"><ellipse cx="66" cy="60" rx="60" ry="46"/><ellipse cx="200" cy="60" rx="60" ry="46"/><circle cx="302" cy="60" r="30"/><circle cx="368" cy="60" r="30"/>
<ellipse cx="34" cy="200" rx="28" ry="44"/><ellipse cx="99" cy="200" rx="28" ry="44"/><ellipse cx="167" cy="200" rx="28" ry="44"/><ellipse cx="232" cy="200" rx="28" ry="44"/>
<circle cx="300" cy="178" r="22"/><circle cx="356" cy="178" r="22"/><circle cx="300" cy="226" r="22"/><circle cx="356" cy="226" r="22"/></g>
<g stroke-width="1" stroke-dasharray="3 3" opacity="0.6"><line x1="66" y1="20" x2="66" y2="100"/><line x1="34" y1="162" x2="34" y2="238"/><line x1="99" y1="162" x2="99" y2="238"/></g>
<g stroke-width="0.8" opacity="0.7"><line x1="16" y1="60" x2="53" y2="42"/><line x1="16" y1="60" x2="53" y2="78"/><line x1="116" y1="60" x2="79" y2="42"/><line x1="116" y1="60" x2="79" y2="78"/>
<line x1="150" y1="60" x2="165" y2="42"/><line x1="150" y1="60" x2="165" y2="78"/><line x1="250" y1="60" x2="235" y2="42"/><line x1="250" y1="60" x2="235" y2="78"/>
<line x1="10" y1="200" x2="29" y2="184"/><line x1="10" y1="200" x2="29" y2="213"/><line x1="58" y1="200" x2="39" y2="184"/><line x1="58" y1="200" x2="39" y2="213"/>
<line x1="75" y1="200" x2="94" y2="184"/><line x1="75" y1="200" x2="94" y2="213"/><line x1="123" y1="200" x2="104" y2="184"/><line x1="123" y1="200" x2="104" y2="213"/></g>
<g stroke="none">
<rect x="53" y="34" width="4" height="16"/><rect x="58" y="34" width="4" height="16"/><rect x="70" y="73" width="4" height="10"/><rect x="75" y="73" width="4" height="10"/>
<rect x="165" y="34" width="4" height="16"/><rect x="170" y="34" width="4" height="16"/><rect x="226" y="73" width="4" height="10"/><rect x="231" y="73" width="4" height="10"/>
<rect x="297" y="40" width="4" height="16"/><rect x="302" y="40" width="4" height="16"/><rect x="363" y="66" width="4" height="10"/><rect x="368" y="66" width="4" height="10"/>
<rect x="29" y="176" width="4" height="16"/><rect x="35" y="176" width="4" height="16"/><rect x="94" y="208" width="4" height="10"/><rect x="100" y="208" width="4" height="10"/>
<rect x="148" y="176" width="4" height="16"/><rect x="182" y="176" width="4" height="16"/><rect x="213" y="208" width="4" height="10"/><rect x="247" y="208" width="4" height="10"/>
<rect x="294" y="170" width="4" height="16"/><rect x="350" y="170" width="4" height="16"/><rect x="302" y="221" width="4" height="10"/><rect x="358" y="221" width="4" height="10"/>
</g>
<g fill="none" stroke-width="1.2">
<rect x="70.5" y="34.5" width="3" height="15"/><rect x="75.5" y="34.5" width="3" height="15"/><rect x="53.5" y="73.5" width="3" height="9"/><rect x="58.5" y="73.5" width="3" height="9"/>
<rect x="226.5" y="34.5" width="3" height="15"/><rect x="231.5" y="34.5" width="3" height="15"/><rect x="165.5" y="73.5" width="3" height="9"/><rect x="170.5" y="73.5" width="3" height="9"/>
<rect x="363.5" y="40.5" width="3" height="15"/><rect x="368.5" y="40.5" width="3" height="15"/><rect x="297.5" y="66.5" width="3" height="9"/><rect x="302.5" y="66.5" width="3" height="9"/>
<rect x="94.5" y="176.5" width="3" height="15"/><rect x="100.5" y="176.5" width="3" height="15"/><rect x="29.5" y="208.5" width="3" height="9"/><rect x="35.5" y="208.5" width="3" height="9"/>
<rect x="213.5" y="176.5" width="3" height="15"/><rect x="247.5" y="176.5" width="3" height="15"/><rect x="148.5" y="208.5" width="3" height="9"/><rect x="182.5" y="208.5" width="3" height="9"/>
<rect x="294.5" y="218.5" width="3" height="15"/><rect x="350.5" y="218.5" width="3" height="15"/><rect x="302.5" y="173.5" width="3" height="9"/><rect x="358.5" y="173.5" width="3" height="9"/>
</g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="66" y="126">Kì giữa I</text><text x="200" y="126">Kì sau I</text><text x="335" y="114">Hết giảm phân I</text>
<text x="66" y="268">Kì giữa II</text><text x="200" y="268">Kì sau II</text><text x="328" y="268">4 tế bào con</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="335" y="129">2 tế bào n kép</text><text x="328" y="282">mỗi tế bào n đơn</text></g>
</svg>`;

const gpCross = `<svg viewBox="0 0 400 165" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="gp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="90" y="22">Kì đầu I: bắt chéo</text><text x="300" y="22">Sau trao đổi chéo</text></g>
<g stroke="none"><rect x="30" y="40" width="130" height="8"/><rect x="30" y="52" width="130" height="8"/>
<rect x="236" y="40" width="124" height="8"/><rect x="236" y="52" width="84" height="8"/><rect x="320" y="70" width="40" height="8"/></g>
<g fill="none" stroke-width="1.3"><rect x="30" y="70" width="130" height="8"/><rect x="30" y="82" width="130" height="8"/>
<rect x="320" y="52" width="40" height="8"/><rect x="236" y="70" width="84" height="8"/><rect x="236" y="82" width="124" height="8"/></g>
<g stroke-width="2"><line x1="108" y1="61" x2="122" y2="69"/><line x1="122" y1="61" x2="108" y2="69"/></g>
<line x1="180" y1="65" x2="222" y2="65" stroke-width="1.4" marker-end="url(#gp-arrow)"/>
<g stroke="none" font-size="13" text-anchor="middle"><text x="20" y="58">A</text><text x="20" y="88">a</text><text x="170" y="58">B</text><text x="170" y="88">b</text></g>
<g stroke="none" font-size="12"><text x="366" y="48">AB</text><text x="366" y="60">Ab</text><text x="366" y="78">aB</text><text x="366" y="90">ab</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="115" y="108">điểm bắt chéo</text><line x1="115" y1="98" x2="115" y2="72" stroke="currentColor" stroke-width="0.8"/></g>
<g stroke="none" text-anchor="middle"><text x="200" y="136">Hai chromatid không chị em đổi đoạn cho nhau,</text><text x="200" y="153">tạo thêm hai tổ hợp allele mới là Ab và aB.</text></g>
</svg>`;

export default {
  title: "Giảm phân",
  goals: [
    r`Mô tả được diễn biến các kì của giảm phân I và giảm phân II, nêu được kết quả của giảm phân ở con đực và con cái.`,
    r`Giải thích được vì sao giảm phân cùng với thụ tinh vừa giữ ổn định bộ NST của loài vừa tạo ra nhiều biến dị tổ hợp.`,
    r`Đếm được số NST, chromatid ở từng kì và tính được số giao tử, số loại giao tử.`,
  ],
  blocks: [
    { type: "heading", text: "Giảm phân xảy ra ở đâu?" },
    {
      type: "text",
      text: r`Nếu giao tử của bố và mẹ đều mang bộ NST $2n$, thì con sẽ có $4n$, cháu $8n$... Điều đó không xảy ra vì giao tử được tạo ra bằng giảm phân: một kiểu phân bào làm số NST giảm đi một nửa.`,
    },
    {
      type: "key",
      title: "Giảm phân",
      text: r`Giảm phân là hình thức phân bào xảy ra ở tế bào sinh dục chín (tế bào sinh tinh, tế bào sinh trứng), gồm hai lần phân bào liên tiếp (giảm phân I và giảm phân II) nhưng NST chỉ nhân đôi một lần ở kì trung gian trước giảm phân I. Từ 1 tế bào $2n$ tạo ra 4 tế bào con có bộ NST $n$.`,
    },
    { type: "heading", text: "Giảm phân I: các cặp NST tương đồng tách nhau" },
    {
      type: "table",
      table: {
        head: ["Kì", "Diễn biến của NST"],
        rows: [
          ["Kì đầu I", "NST kép co xoắn. Hai NST kép của mỗi cặp tương đồng bắt cặp sát nhau (tiếp hợp) và có thể trao đổi đoạn giữa hai chromatid không chị em (trao đổi chéo). Màng nhân biến mất, thoi phân bào hình thành"],
          ["Kì giữa I", "Các cặp NST kép tương đồng xếp thành hai hàng trên mặt phẳng xích đạo"],
          ["Kì sau I", "Mỗi NST kép trong cặp tương đồng đi về một cực. Các cặp khác nhau phân li độc lập với nhau"],
          ["Kì cuối I", "Tạo 2 tế bào con, mỗi tế bào có $n$ NST kép"],
        ],
      },
    },
    { type: "heading", text: "Giảm phân II: các chromatid tách nhau" },
    {
      type: "text",
      text: r`Sau giảm phân I là một kì trung gian rất ngắn, NST không nhân đôi nữa. Giảm phân II diễn ra giống nguyên phân: ở kì giữa II, $n$ NST kép xếp một hàng trên mặt phẳng xích đạo; ở kì sau II, tâm động tách, mỗi chromatid thành một NST đơn đi về một cực. Kết thúc, mỗi tế bào tạo 2 tế bào con có $n$ NST đơn.`,
    },
    {
      type: "figure",
      svg: gpStages,
      caption: r`Giảm phân ở tế bào có $2n = 4$. NST tô đặc có nguồn gốc từ mẹ, NST để trống có nguồn gốc từ bố. Ở kì giữa I, các cặp xếp hai hàng; ở kì sau I, cặp tương đồng tách nhau; ở kì sau II, chromatid tách nhau. Kết quả: 4 tế bào $n$.`,
    },
    {
      type: "table",
      table: {
        head: ["Thời điểm (trong 1 tế bào)", "Số NST", "Số chromatid"],
        rows: [
          ["Kì đầu I, kì giữa I, kì sau I", r`$2n$ kép`, r`$4n$`],
          ["Kì cuối I (mỗi tế bào con)", r`$n$ kép`, r`$2n$`],
          ["Kì đầu II, kì giữa II", r`$n$ kép`, r`$2n$`],
          ["Kì sau II", r`$2n$ đơn`, r`$0$`],
          ["Mỗi tế bào con (giao tử)", r`$n$ đơn`, r`$0$`],
        ],
      },
    },
    {
      type: "example",
      q: r`Một loài có $2n = 8$. Một tế bào sinh tinh của loài này giảm phân bình thường. Tính số NST và số chromatid trong một tế bào ở kì giữa I, kì giữa II, kì sau II, và số NST trong mỗi tinh trùng.`,
      steps: [
        r`Kì giữa I: tế bào chưa chia, có $2n = 8$ NST kép, số chromatid $= 8 \cdot 2 = 16$.`,
        r`Sau giảm phân I, mỗi tế bào còn $n = 4$ NST kép. Kì giữa II: 4 NST kép, 8 chromatid.`,
        r`Kì sau II: 4 NST kép tách thành $4 \cdot 2 = 8$ NST đơn, 0 chromatid.`,
        r`Mỗi tinh trùng nhận một nửa: 4 NST đơn.`,
        r`Đáp số: kì giữa I có 8 NST kép, 16 chromatid; kì giữa II có 4 NST kép, 8 chromatid; kì sau II có 8 NST đơn; tinh trùng có 4 NST.`,
      ],
    },
    { type: "heading", text: "Kết quả giảm phân ở con đực và con cái" },
    {
      type: "list",
      items: [
        r`Con đực: 1 tế bào sinh tinh giảm phân cho 4 tinh trùng, đều tham gia thụ tinh được.`,
        r`Con cái: 1 tế bào sinh trứng giảm phân cho 1 tế bào trứng (lớn, nhiều tế bào chất) và 3 thể cực (nhỏ, sau đó tiêu biến).`,
        r`Ở thực vật có hoa, giảm phân tạo bào tử; bào tử nguyên phân tiếp để tạo hạt phấn và túi phôi.`,
      ],
    },
    { type: "heading", text: "Ý nghĩa của giảm phân" },
    {
      type: "text",
      text: r`Ở kì đầu I, trao đổi chéo tạo ra chromatid mang tổ hợp allele mới. Ở kì sau I, mỗi cặp NST phân li về hai cực một cách ngẫu nhiên, độc lập với các cặp khác. Hai cơ chế này làm cho các giao tử của cùng một cơ thể rất khác nhau.`,
    },
    {
      type: "figure",
      svg: gpCross,
      caption: r`Trao đổi chéo ở kì đầu I giữa hai chromatid không chị em của một cặp NST tương đồng.`,
    },
    {
      type: "key",
      title: "Giảm phân và thụ tinh",
      text: r`Giảm phân tạo giao tử $n$; thụ tinh kết hợp hai giao tử thành hợp tử $2n$. Nhờ vậy bộ NST đặc trưng của loài được giữ ổn định qua các thế hệ. Trao đổi chéo, phân li độc lập của các cặp NST và thụ tinh ngẫu nhiên tạo ra rất nhiều biến dị tổ hợp, giúp loài thích nghi với môi trường thay đổi. Một loài có $n$ cặp NST khác nhau về nguồn gốc, khi không có trao đổi chéo, cho tối đa $2^n$ loại giao tử.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Nguyên phân", "Giảm phân"],
        rows: [
          ["Loại tế bào", "Tế bào sinh dưỡng, tế bào sinh dục sơ khai", "Tế bào sinh dục chín"],
          ["Số lần phân bào", "1", "2 (NST chỉ nhân đôi 1 lần)"],
          ["Tiếp hợp, trao đổi chéo", "Không có", "Có thể có ở kì đầu I"],
          ["Kì giữa", "NST kép xếp 1 hàng", "Kì giữa I: các cặp tương đồng xếp 2 hàng"],
          ["Kết quả", r`2 tế bào $2n$ giống tế bào mẹ`, r`4 tế bào $n$, khác nhau về tổ hợp NST`],
        ],
      },
    },
    {
      type: "example",
      q: r`Ở một loài, $2n = 6$, ba cặp NST đều khác nhau về nguồn gốc. Có 8 tế bào sinh tinh và 8 tế bào sinh trứng giảm phân bình thường, không có trao đổi chéo. Tính số tinh trùng, số trứng, số thể cực và số loại giao tử tối đa của loài.`,
      steps: [
        r`8 tế bào sinh tinh: $8 \cdot 4 = 32$ tinh trùng.`,
        r`8 tế bào sinh trứng: $8$ trứng và $8 \cdot 3 = 24$ thể cực.`,
        r`Loài có $n = 3$ cặp NST: số loại giao tử tối đa $= 2^3 = 8$.`,
        r`Đáp số: 32 tinh trùng, 8 trứng, 24 thể cực, tối đa 8 loại giao tử.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Giảm phân I mới là lần "giảm": số NST giảm từ $2n$ xuống $n$ (kép). Giảm phân II chỉ tách chromatid, số NST trong giao tử vẫn là $n$.`,
        r`Ở kì sau I, NST kép đi về hai cực (tâm động chưa tách). Tâm động chỉ tách ở kì sau II.`,
        r`Trao đổi chéo xảy ra giữa hai chromatid không chị em của cặp tương đồng, không phải giữa hai chromatid chị em.`,
        r`$2^n$ là số loại giao tử của cả loài (hoặc cả cơ thể). Một tế bào sinh tinh, không trao đổi chéo, chỉ cho 2 loại tinh trùng.`,
        r`Một tế bào sinh trứng chỉ cho 1 trứng, không phải 4.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong giảm phân, trao đổi chéo xảy ra`,
      options: [
        r`ở kì giữa II, giữa hai chromatid chị em.`,
        r`ở kì sau I, giữa hai NST của hai cặp khác nhau.`,
        r`ở kì đầu I, giữa hai chromatid không chị em của cặp NST tương đồng.`,
        r`ở kì trung gian, khi DNA đang nhân đôi.`,
      ],
      answer: 2,
      explain: r`Ở kì đầu I, hai NST kép tương đồng tiếp hợp sát nhau; chromatid của NST này có thể đổi đoạn với chromatid của NST kia (chromatid không chị em). Hai chromatid chị em giống hệt nhau nên dù đổi đoạn cũng không tạo tổ hợp mới.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào sau đây chỉ có ở giảm phân mà không có ở nguyên phân?`,
      options: [
        r`Các cặp NST kép tương đồng xếp thành hai hàng trên mặt phẳng xích đạo.`,
        r`NST nhân đôi ở pha S của kì trung gian.`,
        r`Tâm động tách, các chromatid đi về hai cực.`,
        r`Thoi phân bào hình thành và gắn vào tâm động.`,
      ],
      answer: 0,
      explain: r`Xếp hai hàng theo từng cặp tương đồng chỉ có ở kì giữa I của giảm phân. Ba đặc điểm còn lại đều có cả ở nguyên phân (tâm động tách xảy ra ở kì sau nguyên phân và kì sau II giảm phân).`,
    },
    {
      kind: "tf",
      q: r`Một loài động vật có bộ NST $2n = 8$. Xét các tế bào sinh tinh giảm phân bình thường.`,
      statements: [
        {
          text: r`Ở kì giữa I, mỗi tế bào có 16 chromatid.`,
          answer: true,
          explain: r`Kì giữa I có $2n = 8$ NST kép, mỗi NST kép có 2 chromatid: $8 \cdot 2 = 16$.`,
        },
        {
          text: r`Ở kì sau II, mỗi tế bào có 4 NST đơn.`,
          answer: false,
          explain: r`Đầu giảm phân II mỗi tế bào có $n = 4$ NST kép. Ở kì sau II, tâm động tách nên có $4 \cdot 2 = 8$ NST đơn.`,
        },
        {
          text: r`Mỗi tinh trùng tạo ra có 4 NST.`,
          answer: true,
          explain: r`Tinh trùng mang bộ NST đơn bội $n = 4$.`,
        },
        {
          text: r`Một tế bào sinh tinh, không có trao đổi chéo, tạo ra 4 loại tinh trùng khác nhau.`,
          answer: false,
          explain: r`Ở kì sau I, mỗi cặp NST chỉ phân li theo một cách trong một tế bào, nên 4 tinh trùng chỉ gồm 2 loại (mỗi loại 2 tinh trùng). Con số $2^4 = 16$ loại là của cả cơ thể, gồm rất nhiều tế bào.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Có 15 tế bào sinh trứng của một loài giảm phân bình thường. Tổng số thể cực được tạo ra là bao nhiêu?`,
      answer: "45",
      steps: [
        r`Mỗi tế bào sinh trứng giảm phân cho 1 trứng và 3 thể cực.`,
        r`Số thể cực $= 15 \cdot 3 = 45$.`,
      ],
    },
    {
      kind: "short",
      q: r`Có 5 tế bào sinh dục sơ khai đực cùng nguyên phân liên tiếp 3 lần. Tất cả tế bào con đều trở thành tế bào sinh tinh và giảm phân bình thường. Số tinh trùng được tạo ra là bao nhiêu?`,
      answer: "160",
      steps: [
        r`Mỗi tế bào nguyên phân 3 lần tạo $2^3 = 8$ tế bào con.`,
        r`5 tế bào tạo $5 \cdot 8 = 40$ tế bào sinh tinh.`,
        r`Mỗi tế bào sinh tinh cho 4 tinh trùng: $40 \cdot 4 = 160$ tinh trùng.`,
      ],
    },
    {
      kind: "short",
      q: r`Hàm lượng DNA trong nhân một tế bào sinh tinh ở pha G1 là $8{,}4$ pg. Hàm lượng DNA trong nhân mỗi tế bào con tạo ra khi kết thúc giảm phân I là bao nhiêu pg? (Ghi số thập phân với dấu phẩy.)`,
      answer: "8,4",
      steps: [
        r`Ở pha S, DNA nhân đôi: hàm lượng DNA thành $2 \cdot 8{,}4 = 16{,}8$ pg.`,
        r`Kết thúc giảm phân I, mỗi tế bào con nhận một nửa: $16{,}8 : 2 = 8{,}4$ pg (vì NST vẫn còn kép).`,
        r`Đến cuối giảm phân II, mỗi tinh trùng mới còn $4{,}2$ pg. Đáp số: $8{,}4$.`,
      ],
    },
  ],
};
