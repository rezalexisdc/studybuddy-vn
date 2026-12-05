// Hóa học 12, chương 2 (Carbohydrate): khái niệm, phân loại carbohydrate; glucose và fructose.
const r = String.raw;

export default {
  title: "Glucose và fructose",
  goals: [
    r`Nêu được khái niệm carbohydrate và phân biệt monosaccharide, disaccharide, polysaccharide.`,
    r`Viết được cấu tạo mạch hở của glucose, fructose và chỉ ra nhóm –OH hemiacetal ở dạng mạch vòng.`,
    r`Giải thích được các phản ứng của glucose từ cấu tạo: nhiều nhóm –OH liền kề và một nhóm –CHO.`,
    r`Tính được lượng chất trong phản ứng tráng bạc và lên men glucose có hiệu suất.`,
  ],
  blocks: [
    { type: "heading", text: "Carbohydrate là gì?" },
    {
      type: "text",
      text: r`Đường, tinh bột, bông, giấy đều thuộc cùng một loại hợp chất: carbohydrate. Tên gọi này có từ công thức chung $\mathrm{C}_n\mathrm{(H_2O)}_m$, trông như "carbon ngậm nước". Ví dụ glucose $\mathrm{C_6H_{12}O_6}$ viết được thành $\mathrm{C_6(H_2O)_6}$.`,
    },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Carbohydrate là những hợp chất hữu cơ tạp chức, thường có công thức chung $\mathrm{C}_n\mathrm{(H_2O)}_m$. Phân tử có nhiều nhóm –OH và có nhóm carbonyl (–CHO hoặc >C=O).`,
    },
    {
      type: "table",
      table: {
        head: ["Loại", "Thủy phân", "Ví dụ"],
        rows: [
          ["Monosaccharide", "Không bị thủy phân", r`Glucose, fructose ($\mathrm{C_6H_{12}O_6}$)`],
          ["Disaccharide", "Mỗi phân tử cho 2 phân tử monosaccharide", r`Saccharose, maltose ($\mathrm{C_{12}H_{22}O_{11}}$)`],
          ["Polysaccharide", "Mỗi phân tử cho rất nhiều phân tử monosaccharide", r`Tinh bột, cellulose ($\mathrm{(C_6H_{10}O_5)}_n$)`],
        ],
      },
    },
    { type: "heading", text: "Trạng thái tự nhiên" },
    {
      type: "list",
      items: [
        r`Glucose là chất rắn, vị ngọt, dễ tan trong nước. Glucose có nhiều trong quả chín, nhất là quả nho (nên còn gọi là đường nho). Mật ong chứa khoảng 30% glucose. Máu người có khoảng 0,1% glucose.`,
        r`Fructose cũng là chất rắn, dễ tan trong nước, ngọt hơn glucose và saccharose. Fructose có nhiều trong quả ngọt và mật ong (khoảng 40%), vì vậy mật ong rất ngọt.`,
      ],
    },
    { type: "heading", text: "Cấu tạo: mạch hở và mạch vòng" },
    {
      type: "text",
      text: r`Glucose và fructose là đồng phân của nhau, cùng công thức phân tử $\mathrm{C_6H_{12}O_6}$ nhưng khác nhóm carbonyl. Glucose mạch hở có 5 nhóm –OH và 1 nhóm aldehyde: $\mathrm{CH_2OH[CHOH]_4CHO}$. Fructose mạch hở có 5 nhóm –OH và 1 nhóm ketone: $\mathrm{CH_2OH[CHOH]_3COCH_2OH}$.`,
    },
    {
      type: "text",
      text: r`Trong dung dịch, glucose tồn tại chủ yếu ở dạng mạch vòng 6 cạnh. Vòng được tạo ra khi nhóm –OH ở carbon số 5 cộng vào nhóm –CHO. Nhóm –OH mới sinh ra ở carbon số 1 gọi là –OH hemiacetal. Tùy vị trí của nhóm này mà có hai dạng vòng: α-glucose và β-glucose. Hai dạng vòng chuyển hóa qua lại với nhau qua dạng mạch hở.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 330 140" font-family="sans-serif" font-size="13" fill="currentColor" stroke="none"><g fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="50,50 20,75 50,100 100,100 130,75"/><line x1="50" y1="50" x2="88" y2="50"/><line x1="108" y1="55" x2="130" y2="75"/><line x1="50" y1="50" x2="50" y2="32"/><line x1="130" y1="75" x2="130" y2="95"/><polyline points="220,50 190,75 220,100 270,100 300,75"/><line x1="220" y1="50" x2="258" y2="50"/><line x1="278" y1="55" x2="300" y2="75"/><line x1="220" y1="50" x2="220" y2="32"/><line x1="300" y1="75" x2="300" y2="55"/></g><text x="98" y="55" text-anchor="middle">O</text><text x="50" y="26" text-anchor="middle">CH<tspan baseline-shift="sub" font-size="9">2</tspan>OH</text><text x="130" y="110" text-anchor="middle">OH</text><text x="140" y="72" font-size="12">1</text><text x="75" y="134" text-anchor="middle">α-glucose</text><text x="268" y="55" text-anchor="middle">O</text><text x="220" y="26" text-anchor="middle">CH<tspan baseline-shift="sub" font-size="9">2</tspan>OH</text><text x="302" y="48" text-anchor="middle">OH</text><text x="310" y="82" font-size="12">1</text><text x="245" y="134" text-anchor="middle">β-glucose</text></svg>`,
      caption: r`Hai dạng vòng của glucose (đã lược bớt các nhóm –OH ở carbon 2, 3, 4). Nhóm –OH hemiacetal ở carbon số 1 nằm phía dưới vòng ở dạng α, phía trên vòng ở dạng β.`,
    },
    {
      type: "key",
      title: "Nhóm –OH hemiacetal",
      text: r`Nhóm –OH ở carbon số 1 của glucose mạch vòng là –OH hemiacetal. Còn nhóm này thì vòng còn mở ra được để tạo lại nhóm –CHO. Mất nhóm này (bị thay thế) thì vòng bị "khóa", không mở được nữa.`,
    },
    {
      type: "text",
      text: r`Fructose trong dung dịch cũng tồn tại chủ yếu ở dạng mạch vòng (5 cạnh hoặc 6 cạnh). Dạng vòng 5 cạnh β-fructose là dạng có trong phân tử saccharose.`,
    },
    { type: "heading", text: "Tính chất hóa học của glucose" },
    {
      type: "text",
      text: r`Cấu tạo quyết định tính chất. Glucose có nhiều nhóm –OH liền kề nên giống polyalcohol (như glycerol). Glucose có nhóm –CHO nên giống aldehyde. Để gọn, viết glucose mạch hở là $\mathrm{C_5H_{11}O_5CHO}$.`,
    },
    {
      type: "list",
      items: [
        r`Tính chất của polyalcohol: ở nhiệt độ thường, dung dịch glucose hòa tan $\mathrm{Cu(OH)_2}$ tạo dung dịch màu xanh lam: $\mathrm{2C_6H_{12}O_6 + Cu(OH)_2 \to (C_6H_{11}O_6)_2Cu + 2H_2O}$.`,
        r`Với thuốc thử Tollens (phản ứng tráng bạc), đun nóng nhẹ: $\mathrm{C_5H_{11}O_5CHO + 2[Ag(NH_3)_2]OH \xrightarrow{t^\circ} C_5H_{11}O_5COONH_4 + 2Ag + 3NH_3 + H_2O}$. Bạc bám vào thành ống nghiệm sáng như gương.`,
        r`Với $\mathrm{Cu(OH)_2}$ trong môi trường kiềm, đun nóng: $\mathrm{C_5H_{11}O_5CHO + 2Cu(OH)_2 + NaOH \xrightarrow{t^\circ} C_5H_{11}O_5COONa + Cu_2O + 3H_2O}$. Xuất hiện kết tủa đỏ gạch $\mathrm{Cu_2O}$.`,
        r`Với nước bromine: $\mathrm{C_5H_{11}O_5CHO + Br_2 + H_2O \to C_5H_{11}O_5COOH + 2HBr}$. Nước bromine mất màu, glucose thành gluconic acid.`,
      ],
    },
    {
      type: "key",
      title: "Glucose là chất khử",
      text: r`Trong ba phản ứng với thuốc thử Tollens, $\mathrm{Cu(OH)_2/OH^-}$ đun nóng và nước bromine, nhóm –CHO của glucose bị oxi hóa thành nhóm –COOH (hoặc muối của nó). Tỉ lệ cần nhớ: 1 mol glucose tạo 2 mol Ag.`,
    },
    {
      type: "list",
      items: [
        r`Lên men rượu (enzyme của nấm men): $\mathrm{C_6H_{12}O_6 \xrightarrow{enzyme} 2C_2H_5OH + 2CO_2}$. Đây là cơ sở của việc nấu rượu, làm rượu vang.`,
        r`Lên men lactic (enzyme của vi khuẩn lactic): $\mathrm{C_6H_{12}O_6 \xrightarrow{enzyme} 2CH_3CH(OH)COOH}$. Lactic acid tạo vị chua của dưa muối. Chất này cũng sinh ra trong cơ khi vận động mạnh, gây mỏi cơ.`,
        r`Phản ứng của nhóm –OH hemiacetal: glucose mạch vòng tác dụng với methanol (xúc tác HCl khan), chỉ riêng nhóm –OH hemiacetal bị thay bằng nhóm $\mathrm{-OCH_3}$, tạo methyl glucoside: $\mathrm{C_6H_{12}O_6 + CH_3OH \xrightarrow{HCl} C_7H_{14}O_6 + H_2O}$.`,
      ],
    },
    {
      type: "text",
      text: r`Methyl glucoside không còn nhóm –OH hemiacetal nên không mở vòng được, không tạo lại nhóm –CHO. Vì vậy nó không còn phản ứng tráng bạc.`,
    },
    { type: "heading", text: "Fructose có gì khác?" },
    {
      type: "text",
      text: r`Fructose cũng có nhiều nhóm –OH liền kề nên hòa tan $\mathrm{Cu(OH)_2}$ tạo dung dịch xanh lam như glucose. Fructose không có nhóm –CHO. Nhưng trong môi trường kiềm, fructose chuyển hóa thành glucose. Thuốc thử Tollens và $\mathrm{Cu(OH)_2/OH^-}$ đều có môi trường kiềm, nên fructose vẫn tạo bạc và tạo kết tủa đỏ gạch khi đun nóng.`,
    },
    {
      type: "key",
      title: "Phân biệt glucose và fructose",
      text: r`Dùng nước bromine. Nước bromine không có môi trường kiềm nên fructose không chuyển thành glucose. Glucose làm mất màu nước bromine, fructose thì không.`,
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`Glucose là chất dinh dưỡng, cung cấp năng lượng nhanh: dung dịch glucose 5% dùng để truyền cho người bệnh.`,
        r`Glucose dùng để tráng gương, tráng ruột phích (thay cho aldehyde độc hại) và sản xuất ethanol.`,
        r`Fructose dùng làm chất tạo ngọt trong thực phẩm, đồ uống.`,
      ],
    },
    {
      type: "example",
      q: r`Lên men 45 kg glucose để sản xuất ethanol. Hiệu suất của quá trình là 80%. Tính khối lượng ethanol thu được. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      steps: [
        r`Phương trình: $\mathrm{C_6H_{12}O_6 \to 2C_2H_5OH + 2CO_2}$. Cứ 1 mol glucose tạo 2 mol ethanol.`,
        r`$M$ của glucose là 180 g/mol, của ethanol là 46 g/mol. Số mol glucose: $45 : 180 = 0{,}25$ kmol.`,
        r`Nếu hiệu suất 100%: số mol ethanol là $2 \cdot 0{,}25 = 0{,}5$ kmol, nặng $0{,}5 \cdot 46 = 23$ kg.`,
        r`Hiệu suất 80% nên thực tế chỉ thu được $23 \cdot 80\% = 18{,}4$ kg.`,
        r`Vậy thu được 18,4 kg ethanol.`,
      ],
    },
    {
      type: "example",
      q: r`Cho 100 mL dung dịch glucose tác dụng với lượng dư thuốc thử Tollens, đun nóng nhẹ. Sau khi phản ứng xảy ra hoàn toàn thu được 2,16 g Ag. Tính nồng độ mol của dung dịch glucose. Cho nguyên tử khối: Ag = 108.`,
      steps: [
        r`Số mol Ag: $2{,}16 : 108 = 0{,}02$ mol.`,
        r`Tỉ lệ: 1 mol glucose tạo 2 mol Ag. Số mol glucose: $0{,}02 : 2 = 0{,}01$ mol.`,
        r`Thể tích dung dịch: 100 mL = 0,1 L.`,
        r`Nồng độ: $0{,}01 : 0{,}1 = 0{,}1$ mol/L. Vậy dung dịch glucose có nồng độ 0,1 M.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thí nghiệm nào sau đây chứng tỏ phân tử glucose có nhiều nhóm –OH liền kề?`,
      options: [
        r`Glucose tác dụng với thuốc thử Tollens tạo lớp bạc.`,
        r`Glucose làm mất màu nước bromine.`,
        r`Dung dịch glucose hòa tan $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường tạo dung dịch xanh lam.`,
        r`Glucose lên men tạo ethanol và khí $\mathrm{CO_2}$.`,
      ],
      answer: 2,
      explain: r`Hòa tan $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường tạo dung dịch xanh lam là phản ứng đặc trưng của polyalcohol có các nhóm –OH liền kề (giống glycerol). Phản ứng với thuốc thử Tollens và nước bromine chứng tỏ có nhóm –CHO.`,
    },
    {
      kind: "choice",
      q: r`Một lọ mất nhãn chứa dung dịch glucose hoặc dung dịch fructose. Thuốc thử nào sau đây giúp xác định đúng chất trong lọ?`,
      options: [r`Nước bromine.`, r`Thuốc thử Tollens.`, r`$\mathrm{Cu(OH)_2}$ ở nhiệt độ thường.`, r`$\mathrm{Cu(OH)_2}$ trong dung dịch NaOH, đun nóng.`],
      answer: 0,
      explain: r`Glucose có nhóm –CHO nên làm mất màu nước bromine, fructose thì không. Ba thuốc thử còn lại cho hiện tượng giống nhau với cả hai chất: cả hai đều hòa tan $\mathrm{Cu(OH)_2}$, và trong môi trường kiềm fructose chuyển thành glucose nên cũng tạo bạc, tạo kết tủa đỏ gạch.`,
    },
    {
      kind: "choice",
      q: r`Cho glucose mạch vòng tác dụng với methanol có khí HCl khan làm xúc tác, thu được methyl glucoside. Phát biểu nào sau đây đúng?`,
      options: [
        r`Cả 5 nhóm –OH của glucose đều bị thay bằng nhóm $\mathrm{-OCH_3}$.`,
        r`Methyl glucoside vẫn tham gia phản ứng tráng bạc.`,
        r`Phản ứng xảy ra ở nhóm –OH gắn với carbon số 6.`,
        r`Chỉ nhóm –OH hemiacetal phản ứng, sản phẩm không mở vòng được.`,
      ],
      answer: 3,
      explain: r`Chỉ nhóm –OH hemiacetal ở carbon số 1 phản ứng với methanol. Sản phẩm không còn nhóm –OH hemiacetal nên vòng không mở ra được, không tạo lại nhóm –CHO, vì vậy không tráng bạc.`,
    },
    {
      kind: "tf",
      q: r`Một học sinh làm bốn thí nghiệm với dung dịch glucose 5%. (1) Nhỏ dung dịch glucose vào ống nghiệm chứa $\mathrm{Cu(OH)_2}$ trong dung dịch NaOH ở nhiệt độ thường, lắc nhẹ. (2) Đun nóng ống nghiệm sau thí nghiệm (1). (3) Nhỏ dung dịch glucose vào thuốc thử Tollens rồi ngâm ống nghiệm trong cốc nước nóng. (4) Nhỏ dung dịch glucose vào nước bromine.`,
      statements: [
        {
          text: r`Ở thí nghiệm (1), kết tủa $\mathrm{Cu(OH)_2}$ tan, tạo dung dịch màu xanh lam.`,
          answer: true,
          explain: r`Glucose có nhiều nhóm –OH liền kề nên hòa tan $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường, tạo phức màu xanh lam.`,
        },
        {
          text: r`Ở thí nghiệm (2), xuất hiện kết tủa đỏ gạch là CuO.`,
          answer: false,
          explain: r`Kết tủa đỏ gạch là $\mathrm{Cu_2O}$ (copper(I) oxide). CuO có màu đen.`,
        },
        {
          text: r`Ở thí nghiệm (3), glucose bị khử thành ammonium gluconate.`,
          answer: false,
          explain: r`Glucose là chất khử, nó bị oxi hóa thành ammonium gluconate. Chất bị khử là ion $\mathrm{Ag^+}$ (thành Ag).`,
        },
        {
          text: r`Nếu thay glucose bằng fructose thì ở thí nghiệm (3) vẫn có lớp bạc bám trên thành ống nghiệm.`,
          answer: true,
          explain: r`Thuốc thử Tollens có môi trường kiềm. Trong môi trường kiềm, fructose chuyển hóa thành glucose nên vẫn có phản ứng tráng bạc.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một xưởng sản xuất tráng bạc 1 000 ruột phích. Mỗi ruột phích cần 0,432 g bạc bám lên thành thủy tinh. Bạc được tạo ra từ phản ứng của glucose với lượng dư thuốc thử Tollens, hiệu suất phản ứng tính theo glucose là 75%. Tính khối lượng glucose cần dùng, theo gam. Cho nguyên tử khối: H = 1; C = 12; O = 16; Ag = 108.`,
      answer: "480",
      steps: [
        r`Khối lượng bạc cần: $1\,000 \cdot 0{,}432 = 432$ g, tức $432 : 108 = 4$ mol Ag.`,
        r`Tỉ lệ: 1 mol glucose tạo 2 mol Ag. Số mol glucose phản ứng: $4 : 2 = 2$ mol.`,
        r`Khối lượng glucose phản ứng: $2 \cdot 180 = 360$ g.`,
        r`Hiệu suất 75% nên phải dùng nhiều hơn: $360 : 0{,}75 = 480$ g.`,
        r`Đáp số: 480.`,
      ],
    },
    {
      kind: "short",
      q: r`Lên men 3,6 kg glucose có trong nước quả nho để làm rượu vang, hiệu suất quá trình lên men là 80%. Tính thể tích ethanol nguyên chất thu được, theo lít (làm tròn đến hàng phần trăm). Biết khối lượng riêng của ethanol là 0,8 g/mL. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "1,84",
      steps: [
        r`Phương trình: $\mathrm{C_6H_{12}O_6 \to 2C_2H_5OH + 2CO_2}$.`,
        r`Số mol glucose: $3\,600 : 180 = 20$ mol.`,
        r`Số mol ethanol thực tế: $20 \cdot 2 \cdot 80\% = 32$ mol.`,
        r`Khối lượng ethanol: $32 \cdot 46 = 1\,472$ g.`,
        r`Thể tích: $1\,472 : 0{,}8 = 1\,840$ mL $= 1{,}84$ L.`,
        r`Đáp số: 1,84.`,
      ],
    },
  ],
};
