// Công nghệ 10 (Công nghiệp), chương 2: Hình chiếu phối cảnh (một điểm tụ, hai điểm tụ).
const r = String.raw;

const PERSP = r`<svg viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" font-size="12">
<line x1="10" y1="40" x2="370" y2="40" stroke="currentColor" stroke-width="1"/>
<text x="14" y="34" fill="currentColor">đường chân trời</text>
<circle cx="300" cy="40" r="3" fill="currentColor"/>
<text x="306" y="34" fill="currentColor">F (điểm tụ)</text>
<polygon points="60,90 180,90 180,170 60,170" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<polygon points="60,90 144,72.5 222,72.5 180,90" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<polygon points="180,90 222,72.5 222,124.5 180,170" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<line x1="144" y1="72.5" x2="300" y2="40" stroke="currentColor" stroke-width="0.7" stroke-dasharray="4 3"/>
<line x1="222" y1="72.5" x2="300" y2="40" stroke="currentColor" stroke-width="0.7" stroke-dasharray="4 3"/>
<line x1="222" y1="124.5" x2="300" y2="40" stroke="currentColor" stroke-width="0.7" stroke-dasharray="4 3"/>
</svg>`;

export default {
  title: "Hình chiếu phối cảnh",
  goals: [
    r`Nêu được khái niệm hình chiếu phối cảnh và các yếu tố: điểm nhìn, mặt tranh, đường chân trời, điểm tụ.`,
    r`Phân biệt được hình chiếu phối cảnh một điểm tụ và hai điểm tụ.`,
    r`Nêu được các bước vẽ phác hình chiếu phối cảnh một điểm tụ của vật thể đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Vẽ giống như mắt nhìn" },
    {
      type: "text",
      text: r`Đứng giữa một con đường thẳng, ta thấy hai mép đường như chụm lại ở rất xa; hàng cột điện càng xa càng thấp. Hình chiếu phối cảnh vẽ vật thể đúng theo cảm nhận đó: vật ở gần trông to, ở xa trông nhỏ. Hình vẽ được tạo bằng phép chiếu xuyên tâm, trong đó tâm chiếu chính là mắt người quan sát.`,
    },
    {
      type: "table",
      table: {
        head: ["Yếu tố", "Ý nghĩa"],
        rows: [
          ["Điểm nhìn (tâm chiếu)", "Vị trí mắt người quan sát; mọi tia chiếu đều đi qua điểm này"],
          ["Mặt tranh", "Mặt phẳng thẳng đứng đặt giữa mắt và vật, hình phối cảnh hiện trên mặt này"],
          ["Mặt phẳng vật thể", "Mặt phẳng nằm ngang, nơi đặt vật thể (mặt đất)"],
          ["Mặt phẳng tầm mắt", "Mặt phẳng nằm ngang đi qua điểm nhìn"],
          ["Đường chân trời", "Giao tuyến của mặt phẳng tầm mắt với mặt tranh, luôn ngang tầm mắt"],
          ["Điểm tụ", "Điểm trên đường chân trời, nơi các đường song song nằm ngang (không song song với mặt tranh) chụm lại"],
        ],
      },
    },
    { type: "figure", svg: PERSP, caption: "Phối cảnh một điểm tụ của một khối hộp: mặt trước song song với mặt tranh, các cạnh đi ra xa chụm về điểm tụ F." },

    { type: "heading", text: "Một điểm tụ và hai điểm tụ" },
    {
      type: "list",
      items: [
        r`Phối cảnh một điểm tụ: mặt tranh song song với một mặt của vật (thường là mặt trước). Mặt đó giữ nguyên hình dạng; các cạnh vuông góc với mặt tranh chụm về một điểm tụ. Hay dùng vẽ đường phố, hành lang, nội thất một căn phòng.`,
        r`Phối cảnh hai điểm tụ: mặt tranh không song song với mặt nào của vật (vật đặt xiên góc). Các cạnh nằm ngang chụm về hai điểm tụ ở hai bên trên đường chân trời; các cạnh thẳng đứng vẫn vẽ thẳng đứng. Hay dùng vẽ phối cảnh bên ngoài một ngôi nhà ở góc phố.`,
      ],
    },
    {
      type: "key",
      title: "Vị trí đường chân trời quyết định góc nhìn",
      text: r`Đường chân trời cao hơn vật: ta nhìn từ trên xuống, thấy mặt trên của vật. Đường chân trời thấp (sát mặt đất): ta nhìn như đứng dưới thấp, công trình trông cao lớn, không thấy mặt trên.`,
    },
    {
      type: "text",
      text: r`Hình chiếu phối cảnh cho cảm giác rất thật nên được dùng nhiều trong kiến trúc, thiết kế nội thất, quảng cáo, hội hoạ. Nhưng kích thước trên hình thay đổi theo khoảng cách, không đo trực tiếp được, nên không dùng phối cảnh để chế tạo; muốn chế tạo vẫn cần hình chiếu vuông góc có ghi kích thước.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Nêu các bước vẽ phác hình chiếu phối cảnh một điểm tụ của một khối hộp đặt trên mặt đất, nhìn từ trên xuống, như hình trong bài.`,
      steps: [
        r`Vẽ đường chân trời nằm ngang. Vì muốn nhìn từ trên xuống, đặt đường chân trời cao hơn khối hộp.`,
        r`Chọn điểm tụ F trên đường chân trời, lệch sang phải nếu muốn thấy mặt bên phải của hộp.`,
        r`Vẽ mặt trước của hộp đúng hình dạng (một hình chữ nhật), vì mặt này song song với mặt tranh.`,
        r`Nối các đỉnh của mặt trước với F bằng nét mảnh. Chọn chiều sâu của hộp trên các đường đó, rồi vẽ các cạnh phía sau song song với cạnh mặt trước.`,
        r`Tẩy nét dựng hình, tô đậm các cạnh thấy: mặt trước, mặt trên và mặt bên phải.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hình chiếu phối cảnh được xây dựng bằng phép chiếu nào?`,
      options: [r`Phép chiếu vuông góc.`, r`Phép chiếu song song xiên.`, r`Phép chiếu xuyên tâm.`, r`Phép chiếu trục đo.`],
      answer: 2,
      explain: r`Trong phối cảnh, mọi tia chiếu xuất phát từ một điểm là mắt người quan sát, tức là phép chiếu xuyên tâm. Hình chiếu vuông góc và trục đo dùng phép chiếu song song.`,
    },
    {
      kind: "choice",
      q: r`Đường chân trời trong hình chiếu phối cảnh là`,
      options: [
        r`giao tuyến của mặt phẳng tầm mắt với mặt tranh.`,
        r`đường mép dưới của vật thể.`,
        r`giao tuyến của mặt tranh với mặt phẳng vật thể.`,
        r`đường nối hai điểm tụ với chân vật thể.`,
      ],
      answer: 0,
      explain: r`Đường chân trời luôn ngang tầm mắt, là nơi mặt phẳng tầm mắt cắt mặt tranh. Các điểm tụ nằm trên đường này.`,
    },
    {
      kind: "choice",
      q: r`Muốn vẽ phối cảnh bên ngoài một ngôi nhà ở góc phố, thấy rõ cả hai mặt tường, nên dùng`,
      options: [
        r`phối cảnh một điểm tụ với mặt tranh song song mặt tiền.`,
        r`hình chiếu bằng.`,
        r`hình chiếu trục đo xiên góc cân.`,
        r`phối cảnh hai điểm tụ.`,
      ],
      answer: 3,
      explain: r`Khi nhìn ngôi nhà từ góc, hai mặt tường đều xiên so với mặt tranh, các cạnh nằm ngang của mỗi mặt chụm về một điểm tụ riêng. Đó là phối cảnh hai điểm tụ.`,
    },
    {
      kind: "tf",
      q: r`Bạn Hà vẽ phối cảnh một hành lang dài của trường: hai bức tường hai bên, sàn và trần đều chạy thẳng ra xa.`,
      statements: [
        {
          text: r`Bức vẽ này phù hợp với phối cảnh một điểm tụ.`,
          answer: true,
          explain: r`Mặt tranh song song với bức tường cuối hành lang; các cạnh dọc hành lang chụm về một điểm tụ.`,
        },
        {
          text: r`Các cửa lớp ở xa được vẽ nhỏ hơn các cửa ở gần.`,
          answer: true,
          explain: r`Đặc điểm của phối cảnh là vật càng xa càng nhỏ.`,
        },
        {
          text: r`Điểm tụ phải đặt dưới mặt sàn hành lang.`,
          answer: false,
          explain: r`Điểm tụ nằm trên đường chân trời, ngang tầm mắt người quan sát, tức ở khoảng giữa sàn và trần với người đứng trong hành lang.`,
        },
        {
          text: r`Từ bức vẽ phối cảnh, thợ có thể đo trực tiếp chiều dài thật của hành lang để thi công.`,
          answer: false,
          explain: r`Kích thước trên hình phối cảnh thay đổi theo khoảng cách nên không đo trực tiếp được. Thi công cần bản vẽ có ghi kích thước.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong phối cảnh hai điểm tụ của một khối hộp đặt trên mặt đất, các cạnh thẳng đứng của hộp được vẽ`,
      options: [
        r`chụm về điểm tụ bên trái.`,
        r`thẳng đứng, song song với nhau.`,
        r`chụm về điểm tụ bên phải.`,
        r`nằm ngang.`,
      ],
      answer: 1,
      explain: r`Mặt tranh thẳng đứng nên các cạnh thẳng đứng song song với mặt tranh, không chụm về điểm tụ nào và vẫn vẽ thẳng đứng.`,
    },
  ],
};
