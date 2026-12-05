// Sinh học 12, chương 7 (Quần xã sinh vật và hệ sinh thái): Hệ sinh thái, chuỗi và lưới thức ăn.
const r = String.raw;

const web = `<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor"><defs><marker id="hw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs><g stroke-width="1.2" marker-end="url(#hw)"><line x1="189" y1="227" x2="93" y2="184"/><line x1="211" y1="227" x2="307" y2="184"/><line x1="200" y1="220" x2="200" y2="192"/><line x1="73" y1="168" x2="44" y2="127"/><line x1="88" y1="169" x2="130" y2="126"/><line x1="43" y1="106" x2="78" y2="54"/><line x1="133" y1="106" x2="94" y2="53"/><line x1="152" y1="116" x2="248" y2="116"/><line x1="208" y1="170" x2="252" y2="126"/><line x1="203" y1="166" x2="236" y2="55"/><line x1="259" y1="104" x2="244" y2="55"/><line x1="328" y1="169" x2="368" y2="126"/></g><g stroke="none" text-anchor="middle"><text x="200" y="236">Cỏ</text><text x="80" y="182">Châu chấu</text><text x="320" y="182">Thỏ</text><text x="200" y="182">Chuột</text><text x="36" y="120">Chim sâu</text><text x="140" y="120">Ếch</text><text x="262" y="120">Rắn</text><text x="378" y="120">Cáo</text><text x="86" y="46">Cú</text><text x="240" y="46">Đại bàng</text></g></svg>`;

export default {
  title: "Hệ sinh thái, chuỗi thức ăn và lưới thức ăn",
  goals: [
    r`Nêu được khái niệm hệ sinh thái, các thành phần cấu trúc và các kiểu hệ sinh thái chủ yếu.`,
    r`Phân biệt được chuỗi thức ăn, lưới thức ăn và bậc dinh dưỡng.`,
    r`Đọc được một lưới thức ăn: đếm chuỗi, xác định bậc dinh dưỡng, dự đoán hậu quả khi một loài bị loại bỏ.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ sinh thái là gì" },
    {
      type: "key",
      title: "Hệ sinh thái",
      text: r`Hệ sinh thái gồm quần xã sinh vật và môi trường vô sinh của nó (sinh cảnh), tác động qua lại với nhau thành một thể thống nhất, tương đối ổn định. Trong hệ sinh thái luôn có trao đổi chất và chuyển hoá năng lượng giữa sinh vật với môi trường.`,
    },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Gồm", "Vai trò"],
        rows: [
          ["Vô sinh", "Khí hậu, ánh sáng, nước, đất, chất vô cơ, xác chết hữu cơ", "Cung cấp điều kiện sống và nguyên liệu"],
          ["Sinh vật sản xuất", "Thực vật, tảo, vi khuẩn quang hợp và hoá tổng hợp", "Tổng hợp chất hữu cơ từ chất vô cơ, đưa năng lượng vào hệ"],
          ["Sinh vật tiêu thụ", "Động vật ăn thực vật, động vật ăn thịt", "Sử dụng chất hữu cơ có sẵn, chuyển năng lượng qua các bậc"],
          ["Sinh vật phân giải", "Vi khuẩn, nấm, một số động vật đất", "Phân giải xác và chất thải thành chất vô cơ trả lại môi trường"],
        ],
      },
    },
    {
      type: "text",
      text: r`Các kiểu hệ sinh thái chủ yếu: hệ sinh thái tự nhiên trên cạn (rừng mưa nhiệt đới, sa mạc, đồng cỏ...), dưới nước (nước mặn như biển, rạn san hô; nước ngọt như sông, hồ) và hệ sinh thái nhân tạo (đồng ruộng, ao nuôi, thành phố). Hệ nhân tạo thường ít loài, cần con người bổ sung năng lượng (phân bón, thức ăn, chăm sóc) và kém ổn định hơn hệ tự nhiên.`,
    },
    { type: "heading", text: "Chuỗi thức ăn và bậc dinh dưỡng" },
    {
      type: "text",
      text: r`Chuỗi thức ăn là một dãy loài có quan hệ dinh dưỡng: loài đứng trước là thức ăn của loài đứng sau. Có hai loại: chuỗi bắt đầu bằng sinh vật sản xuất (cỏ → châu chấu → ếch) và chuỗi bắt đầu bằng mùn bã hữu cơ (lá mục → giun đất → gà).`,
    },
    {
      type: "key",
      title: "Bậc dinh dưỡng",
      text: r`Bậc dinh dưỡng là tập hợp các loài cùng vị trí trong chuỗi thức ăn. Bậc 1: sinh vật sản xuất; bậc 2: sinh vật tiêu thụ bậc 1; bậc 3: sinh vật tiêu thụ bậc 2... Bậc dinh dưỡng luôn lớn hơn bậc tiêu thụ đúng 1. Một loài có thể thuộc nhiều bậc dinh dưỡng khác nhau trong các chuỗi khác nhau.`,
    },
    {
      type: "text",
      text: r`Trong tự nhiên, mỗi loài ăn nhiều loại thức ăn và là thức ăn của nhiều loài khác, nên các chuỗi thức ăn có chung mắt xích, tạo thành lưới thức ăn. Quần xã càng nhiều loài thì lưới thức ăn càng phức tạp và càng ổn định: mất một loài, các loài ăn nó vẫn còn nguồn thức ăn khác.`,
    },
    {
      type: "figure",
      svg: web,
      caption: r`Một lưới thức ăn trên đồng cỏ. Mũi tên chỉ từ thức ăn đến loài ăn nó.`,
    },
    {
      type: "example",
      q: r`Dựa vào lưới thức ăn trên, hãy cho biết: lưới có bao nhiêu chuỗi thức ăn? Chuỗi dài nhất có mấy bậc dinh dưỡng? Loài nào thuộc nhiều hơn một bậc dinh dưỡng?`,
      steps: [
        r`Đi từ cỏ theo từng nhánh đến loài cuối (không bị loài nào ăn). Qua châu chấu: cỏ → châu chấu → chim sâu → cú; cỏ → châu chấu → ếch → cú; cỏ → châu chấu → ếch → rắn → đại bàng.`,
        r`Qua thỏ: cỏ → thỏ → cáo. Qua chuột: cỏ → chuột → rắn → đại bàng; cỏ → chuột → đại bàng.`,
        r`Tổng cộng $3 + 1 + 2 = 6$ chuỗi thức ăn.`,
        r`Chuỗi dài nhất là cỏ → châu chấu → ếch → rắn → đại bàng, gồm 5 bậc dinh dưỡng.`,
        r`Rắn ở bậc 3 (sau chuột) và bậc 4 (sau ếch); đại bàng ở bậc 3, 4 và 5. Cú chỉ ở bậc 4. Vậy có 2 loài thuộc nhiều bậc: rắn và đại bàng.`,
      ],
    },
    {
      type: "list",
      items: [
        r`Đếm chuỗi phải đi từ sinh vật sản xuất đến loài cuối cùng; không tính chuỗi bị cắt giữa chừng.`,
        r`Loại bỏ một loài: các loài chỉ ăn loài đó bị ảnh hưởng nặng nhất; con mồi của nó có thể tăng số lượng. Ví dụ bỏ thỏ thì cáo mất nguồn thức ăn duy nhất.`,
        r`Sinh vật phân giải không có mặt trong lưới thức ăn vẽ ở trên nhưng có ở mọi hệ sinh thái.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ sinh thái, nhóm sinh vật nào chuyển chất hữu cơ thành chất vô cơ trả lại môi trường?`,
      options: [r`Sinh vật sản xuất.`, r`Sinh vật tiêu thụ bậc 1.`, r`Sinh vật tiêu thụ bậc cao nhất.`, r`Sinh vật phân giải.`],
      answer: 3,
      explain: r`Vi khuẩn, nấm (sinh vật phân giải) phân giải xác và chất thải thành chất vô cơ, khép kín vòng tuần hoàn vật chất.`,
    },
    {
      kind: "choice",
      q: r`Trong chuỗi thức ăn: tảo → giáp xác → cá mương → cá quả → rái cá, cá quả là`,
      options: [r`sinh vật tiêu thụ bậc 3, thuộc bậc dinh dưỡng cấp 4.`, r`sinh vật tiêu thụ bậc 4, thuộc bậc dinh dưỡng cấp 4.`, r`sinh vật tiêu thụ bậc 2, thuộc bậc dinh dưỡng cấp 3.`, r`sinh vật tiêu thụ bậc 3, thuộc bậc dinh dưỡng cấp 3.`],
      answer: 0,
      explain: r`Tảo là bậc dinh dưỡng 1. Cá quả đứng thứ tư nên thuộc bậc dinh dưỡng cấp 4 và là sinh vật tiêu thụ bậc 3 (bậc tiêu thụ luôn nhỏ hơn bậc dinh dưỡng 1).`,
    },
    {
      kind: "tf",
      q: r`Dựa vào lưới thức ăn trên đồng cỏ trong bài (cỏ, châu chấu, thỏ, chuột, chim sâu, ếch, cáo, rắn, cú, đại bàng).`,
      figure: web,
      statements: [
        {
          text: r`Ếch vừa là thức ăn của cú vừa là thức ăn của rắn.`,
          answer: true,
          explain: r`Có mũi tên từ ếch đến cú và từ ếch đến rắn.`,
        },
        {
          text: r`Có 3 chuỗi thức ăn đi qua chuột.`,
          answer: false,
          explain: r`Chuỗi qua chuột: cỏ → chuột → rắn → đại bàng và cỏ → chuột → đại bàng. Chỉ có 2 chuỗi.`,
        },
        {
          text: r`Nếu thỏ bị loại bỏ khỏi đồng cỏ, cáo bị ảnh hưởng nhiều hơn đại bàng.`,
          answer: true,
          explain: r`Thỏ là nguồn thức ăn duy nhất của cáo trong lưới này; đại bàng không ăn thỏ, nên không mất nguồn thức ăn nào.`,
        },
        {
          text: r`Cú thuộc hai bậc dinh dưỡng khác nhau.`,
          answer: false,
          explain: r`Cú chỉ có trong hai chuỗi cỏ → châu chấu → chim sâu → cú và cỏ → châu chấu → ếch → cú, đều ở bậc dinh dưỡng 4.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong lưới thức ăn trên đồng cỏ của bài, nếu loài ếch bị loại bỏ hoàn toàn thì lưới còn lại bao nhiêu chuỗi thức ăn?`,
      answer: "4",
      steps: [
        r`Lưới ban đầu có 6 chuỗi.`,
        r`Chuỗi đi qua ếch: cỏ → châu chấu → ếch → cú và cỏ → châu chấu → ếch → rắn → đại bàng: 2 chuỗi bị mất.`,
        r`Châu chấu vẫn còn bị chim sâu ăn, nên chuỗi cỏ → châu chấu → chim sâu → cú vẫn còn.`,
        r`Còn lại $6 - 2 = 4$ chuỗi.`,
      ],
    },
  ],
};
