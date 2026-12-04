// Hóa học 11, chương 3: Thuyết cấu tạo hóa học, công thức cấu tạo, chất đồng đẳng và đồng phân cấu tạo.
const r = String.raw;

export default {
  title: "Cấu tạo hóa học, đồng đẳng và đồng phân",
  goals: [
    r`Nêu được các luận điểm chính của thuyết cấu tạo hóa học.`,
    r`Nhận ra các chất đồng đẳng và các chất đồng phân.`,
    r`Viết được các đồng phân cấu tạo của một công thức phân tử đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Thuyết cấu tạo hóa học" },
    {
      type: "list",
      items: [
        r`Trong phân tử hữu cơ, các nguyên tử liên kết với nhau theo đúng hóa trị và theo một thứ tự nhất định. Thứ tự liên kết đó gọi là cấu tạo hóa học. Đổi thứ tự liên kết là tạo ra chất khác.`,
        r`Carbon có hóa trị IV. Các nguyên tử carbon liên kết được với nhau tạo thành mạch không nhánh, mạch có nhánh hoặc mạch vòng.`,
        r`Tính chất của chất phụ thuộc vào thành phần phân tử (loại và số nguyên tử) và cấu tạo hóa học.`,
      ],
    },
    {
      type: "text",
      text: r`Công thức cấu tạo cho biết thứ tự liên kết. Ta thường viết dạng thu gọn, gom các nguyên tử gắn vào cùng một carbon: ví dụ butane viết là $\mathrm{CH_3CH_2CH_2CH_3}$, isobutane viết là $\mathrm{CH_3CH(CH_3)CH_3}$.`,
    },
    { type: "heading", text: "Chất đồng đẳng" },
    {
      type: "key",
      title: "Đồng đẳng",
      text: r`Các chất có thành phần phân tử hơn kém nhau một hay nhiều nhóm $\mathrm{CH_2}$ nhưng có cấu tạo và tính chất hóa học tương tự nhau là những chất đồng đẳng. Chúng hợp thành một dãy đồng đẳng.`,
    },
    {
      type: "text",
      text: r`Ví dụ dãy đồng đẳng của methane: $\mathrm{CH_4}$, $\mathrm{C_2H_6}$, $\mathrm{C_3H_8}$, ... có công thức chung $\mathrm{C}_n\mathrm{H}_{2n+2}$. Dãy đồng đẳng của methanol: $\mathrm{CH_3OH}$, $\mathrm{C_2H_5OH}$, $\mathrm{C_3H_7OH}$, ... có công thức chung $\mathrm{C}_n\mathrm{H}_{2n+1}\mathrm{OH}$.`,
    },
    { type: "heading", text: "Chất đồng phân" },
    {
      type: "key",
      title: "Đồng phân",
      text: r`Các chất khác nhau nhưng có cùng công thức phân tử là những chất đồng phân. Chúng khác nhau về cấu tạo hóa học nên khác nhau về tính chất.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại đồng phân cấu tạo", "Ví dụ"],
        rows: [
          ["Mạch carbon", r`$\mathrm{CH_3CH_2CH_2CH_3}$ và $\mathrm{CH_3CH(CH_3)CH_3}$`],
          ["Vị trí nhóm chức", r`$\mathrm{CH_3CH_2CH_2OH}$ và $\mathrm{CH_3CH(OH)CH_3}$`],
          ["Loại nhóm chức", r`$\mathrm{CH_3CH_2OH}$ và $\mathrm{CH_3OCH_3}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Ethanol và dimethyl ether cùng có công thức $\mathrm{C_2H_6O}$ nhưng rất khác nhau: ethanol là chất lỏng, sôi ở 78 °C, tác dụng với sodium giải phóng khí hydrogen; dimethyl ether là chất khí, sôi ở khoảng −24 °C, không tác dụng với sodium.`,
    },
    {
      type: "example",
      q: r`Viết các đồng phân cấu tạo mạch hở có công thức phân tử $\mathrm{C_4H_{10}O}$.`,
      steps: [
        r`$\mathrm{C_4H_{10}O}$ no, mạch hở, có một O. O có thể nằm trong nhóm $\mathrm{-OH}$ (alcohol) hoặc nằm giữa hai carbon (ether).`,
        r`Mạch 4 carbon có hai khung: thẳng $\mathrm{C{-}C{-}C{-}C}$ và nhánh $\mathrm{C{-}C(C){-}C}$.`,
        r`Alcohol: gắn $\mathrm{-OH}$ vào carbon đầu hoặc carbon thứ hai của mạch thẳng; vào carbon đầu hoặc carbon giữa của mạch nhánh: $\mathrm{CH_3CH_2CH_2CH_2OH}$, $\mathrm{CH_3CH_2CH(OH)CH_3}$, $\mathrm{(CH_3)_2CHCH_2OH}$, $\mathrm{(CH_3)_3COH}$.`,
        r`Ether: chia 4 carbon thành hai gốc 1 + 3 hoặc 2 + 2: $\mathrm{CH_3OCH_2CH_2CH_3}$, $\mathrm{CH_3OCH(CH_3)_2}$, $\mathrm{CH_3CH_2OCH_2CH_3}$.`,
        r`Vậy có $4 + 3 = 7$ đồng phân cấu tạo.`,
      ],
    },
    {
      type: "key",
      title: "Mẹo đếm đồng phân",
      text: r`Viết các khung carbon trước (từ mạch thẳng đến nhiều nhánh), sau đó đặt nhóm chức vào từng vị trí. Những vị trí đối xứng nhau trên cùng một khung cho cùng một chất, chỉ đếm một lần.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Có bao nhiêu đồng phân cấu tạo có công thức phân tử $\mathrm{C_3H_8O}$?`,
      options: ["3", "2", "4", "1"],
      answer: 0,
      steps: [
        r`Khung 3 carbon chỉ có một dạng: $\mathrm{C{-}C{-}C}$.`,
        r`Alcohol: $\mathrm{CH_3CH_2CH_2OH}$ và $\mathrm{CH_3CH(OH)CH_3}$.`,
        r`Ether: $\mathrm{CH_3OCH_2CH_3}$.`,
        r`Tổng cộng 3 đồng phân.`,
      ],
    },
    {
      kind: "choice",
      q: r`Propan-1-ol $\mathrm{CH_3CH_2CH_2OH}$ và propan-2-ol $\mathrm{CH_3CH(OH)CH_3}$ là đồng phân về`,
      options: ["mạch carbon", "vị trí nhóm chức", "loại nhóm chức", "dãy đồng đẳng"],
      answer: 1,
      explain: r`Hai chất có cùng công thức $\mathrm{C_3H_8O}$, cùng mạch 3 carbon thẳng, cùng nhóm $\mathrm{-OH}$, chỉ khác chỗ gắn nhóm $\mathrm{-OH}$. Đó là đồng phân vị trí nhóm chức.`,
    },
    {
      kind: "choice",
      q: r`Cặp chất nào sau đây là đồng đẳng của nhau?`,
      options: [
        r`$\mathrm{C_2H_6}$ và $\mathrm{C_2H_4}$`,
        r`$\mathrm{C_2H_5OH}$ và $\mathrm{CH_3OCH_3}$`,
        r`$\mathrm{CH_4}$ và $\mathrm{C_2H_4}$`,
        r`$\mathrm{CH_3OH}$ và $\mathrm{C_3H_7OH}$`,
      ],
      answer: 3,
      explain: r`$\mathrm{CH_3OH}$ và $\mathrm{C_3H_7OH}$ đều là alcohol no, đơn chức, hơn kém nhau hai nhóm $\mathrm{CH_2}$. $\mathrm{C_2H_5OH}$ và $\mathrm{CH_3OCH_3}$ là đồng phân. Hai cặp còn lại không hơn kém nhau đúng một số nhóm $\mathrm{CH_2}$.`,
    },
    {
      kind: "tf",
      q: r`Xét hai chất $\mathrm{CH_3CH_2CH_2CH_3}$ (butane) và $\mathrm{CH_3CH(CH_3)CH_3}$ (isobutane).`,
      statements: [
        {
          text: r`Hai chất có cùng công thức phân tử $\mathrm{C_4H_{10}}$.`,
          answer: true,
          explain: r`Cả hai đều có 4 nguyên tử C và 10 nguyên tử H.`,
        },
        {
          text: r`Hai chất là đồng đẳng của nhau.`,
          answer: false,
          explain: r`Đồng đẳng phải hơn kém nhau nhóm $\mathrm{CH_2}$. Hai chất cùng công thức phân tử nên là đồng phân, không phải đồng đẳng.`,
        },
        {
          text: r`Hai chất là đồng phân mạch carbon.`,
          answer: true,
          explain: r`Butane có mạch thẳng, isobutane có mạch nhánh. Chúng chỉ khác nhau về khung carbon.`,
        },
        {
          text: r`Vì cùng công thức phân tử nên hai chất có nhiệt độ sôi bằng nhau.`,
          answer: false,
          explain: r`Cấu tạo khác nhau thì tính chất khác nhau. Thực tế butane sôi ở khoảng −1 °C, isobutane ở khoảng −12 °C.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Có bao nhiêu đồng phân cấu tạo có công thức phân tử $\mathrm{C_6H_{14}}$?`,
      answer: "5",
      steps: [
        r`$\mathrm{C_6H_{14}}$ là alkane, chỉ có đồng phân mạch carbon.`,
        r`Mạch 6 carbon: hexane.`,
        r`Mạch chính 5 carbon, một nhánh methyl: 2-methylpentane, 3-methylpentane.`,
        r`Mạch chính 4 carbon, hai nhánh methyl: 2,2-dimethylbutane, 2,3-dimethylbutane.`,
        r`Tổng cộng 5 đồng phân.`,
      ],
    },
  ],
};
