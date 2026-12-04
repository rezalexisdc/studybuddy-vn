// Vật lí 12, chương 3: Từ trường. Đường sức từ.
const r = String.raw;

export default {
  title: "Từ trường. Đường sức từ",
  goals: [
    r`Nêu được từ trường là gì và nhận biết nó bằng kim nam châm nhỏ.`,
    r`Vẽ và đọc được đường sức từ của nam châm thẳng, nam châm chữ U, dòng điện thẳng, dòng điện tròn và ống dây.`,
    r`Dùng quy tắc nắm tay phải để tìm chiều đường sức từ của dòng điện.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Kim la bàn đặt ở đâu trên mặt đất cũng tự xoay về gần đúng hướng bắc nam. Nhưng nếu em đưa nó lại gần một sợi dây đang có dòng điện chạy qua, kim sẽ lệch đi. Cái gì đã "chạm" vào kim khi không có vật nào đụng tới nó?`,
    },
    { type: "heading", text: "Tương tác từ" },
    {
      type: "text",
      text: r`Hai nam châm hút hoặc đẩy nhau: hai cực cùng tên đẩy nhau, hai cực khác tên hút nhau. Dòng điện làm lệch kim nam châm đặt gần nó (thí nghiệm Oersted, năm 1820). Hai dây dẫn song song có dòng điện cùng chiều thì hút nhau, ngược chiều thì đẩy nhau.`,
    },
    {
      type: "text",
      text: r`Lực giữa nam châm với nam châm, nam châm với dòng điện, dòng điện với dòng điện có cùng bản chất. Ta gọi chung là lực từ, và gọi các tương tác đó là tương tác từ.`,
    },
    { type: "heading", text: "Từ trường" },
    {
      type: "key",
      title: "Từ trường là gì?",
      text: r`Từ trường là dạng vật chất tồn tại xung quanh nam châm và dòng điện (nói rộng hơn là xung quanh điện tích chuyển động). Biểu hiện của nó là tác dụng lực từ lên nam châm hoặc dòng điện khác đặt trong nó.`,
    },
    {
      type: "text",
      text: r`Để nhận biết từ trường, ta dùng một kim nam châm nhỏ quay tự do. Nơi nào kim bị xoay về một hướng xác định thì nơi đó có từ trường. Quy ước: hướng của từ trường tại một điểm là hướng từ cực Nam sang cực Bắc của kim nam châm nhỏ nằm cân bằng tại điểm đó.`,
    },
    { type: "heading", text: "Đường sức từ" },
    {
      type: "key",
      title: "Đường sức từ",
      text: r`Đường sức từ là những đường vẽ trong không gian có từ trường sao cho tiếp tuyến tại mỗi điểm trùng với phương của kim nam châm nhỏ đặt tại điểm đó. Chiều của đường sức là chiều từ cực Nam sang cực Bắc của kim nam châm ấy.`,
    },
    {
      type: "list",
      items: [
        r`Qua mỗi điểm trong từ trường chỉ vẽ được một đường sức từ. Các đường sức từ không cắt nhau.`,
        r`Đường sức từ là đường cong khép kín hoặc kéo dài vô hạn ở hai đầu.`,
        r`Ở bên ngoài nam châm, đường sức đi ra từ cực Bắc (N) và đi vào cực Nam (S).`,
        r`Nơi từ trường mạnh, đường sức vẽ mau (dày). Nơi từ trường yếu, đường sức vẽ thưa.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="110" y="85" width="100" height="30"/><line x1="160" y1="85" x2="160" y2="115"/><text x="135" y="105" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">N</text><text x="185" y="105" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">S</text><path d="M110 92 C60 40 260 40 210 92"/><path d="M110 88 C10 -10 310 -10 210 88"/><path d="M110 108 C60 160 260 160 210 108"/><path d="M110 112 C10 210 310 210 210 112"/><line x1="110" y1="100" x2="30" y2="100"/><line x1="290" y1="100" x2="210" y2="100"/><g fill="currentColor" stroke="none"><path d="M165 53 l-9 -4 v8 z"/><path d="M165 14.5 l-9 -4 v8 z"/><path d="M165 147 l-9 -4 v8 z"/><path d="M165 185.5 l-9 -4 v8 z"/><path d="M55 100 l9 -4 v8 z"/><path d="M245 100 l9 -4 v8 z"/></g></svg>`,
      caption: r`Đường sức từ của nam châm thẳng: bên ngoài nam châm, đi ra từ cực Bắc (N), đi vào cực Nam (S). Gần hai cực đường sức mau nhất vì từ trường ở đó mạnh nhất.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M230 30 H70 V170 H230 V135 H105 V65 H230 Z"/><text x="205" y="53" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">N</text><text x="205" y="158" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">S</text><line x1="125" y1="65" x2="125" y2="135"/><line x1="150" y1="65" x2="150" y2="135"/><line x1="175" y1="65" x2="175" y2="135"/><line x1="200" y1="65" x2="200" y2="135"/><line x1="225" y1="65" x2="225" y2="135"/><g fill="currentColor" stroke="none"><path d="M125 106 l-4 -9 h8 z"/><path d="M150 106 l-4 -9 h8 z"/><path d="M175 106 l-4 -9 h8 z"/><path d="M200 106 l-4 -9 h8 z"/><path d="M225 106 l-4 -9 h8 z"/></g></svg>`,
      caption: r`Trong khoảng giữa hai cực của nam châm chữ U, các đường sức song song, cùng chiều và cách đều nhau. Từ trường như vậy gọi là từ trường đều.`,
    },
    { type: "heading", text: "Từ trường của dòng điện. Quy tắc nắm tay phải" },
    {
      type: "key",
      title: "Dòng điện thẳng",
      text: r`Đường sức từ của dòng điện thẳng là những đường tròn nằm trong mặt phẳng vuông góc với dây, có tâm nằm trên dây. Quy tắc nắm tay phải: nắm bàn tay phải sao cho ngón cái choãi ra chỉ chiều dòng điện, khi đó bốn ngón tay khum lại chỉ chiều đường sức từ.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 190" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="85" cy="85" r="22"/><circle cx="85" cy="85" r="42"/><circle cx="85" cy="85" r="62"/><circle cx="85" cy="85" r="7"/><circle cx="85" cy="85" r="2" fill="currentColor"/><circle cx="255" cy="85" r="22"/><circle cx="255" cy="85" r="42"/><circle cx="255" cy="85" r="62"/><circle cx="255" cy="85" r="7"/><path d="M250 80 l10 10 M260 80 l-10 10"/><g fill="currentColor" stroke="none"><path d="M80 63 l9 -4 v8 z"/><path d="M80 43 l9 -4 v8 z"/><path d="M80 23 l9 -4 v8 z"/><path d="M90 107 l-9 -4 v8 z"/><path d="M90 127 l-9 -4 v8 z"/><path d="M90 147 l-9 -4 v8 z"/><path d="M260 63 l-9 -4 v8 z"/><path d="M260 43 l-9 -4 v8 z"/><path d="M260 23 l-9 -4 v8 z"/><path d="M250 107 l9 -4 v8 z"/><path d="M250 127 l9 -4 v8 z"/><path d="M250 147 l9 -4 v8 z"/><text x="85" y="178" font-size="12" text-anchor="middle">Dòng điện đi ra phía em</text><text x="255" y="178" font-size="12" text-anchor="middle">Dòng điện đi vào trang giấy</text></g></svg>`,
      caption: r`Nhìn dọc theo dây dẫn thẳng. Dấu chấm: dòng điện hướng về phía người nhìn, đường sức đi ngược chiều kim đồng hồ. Dấu chéo: dòng điện hướng ra xa người nhìn, đường sức đi cùng chiều kim đồng hồ. Càng xa dây, từ trường càng yếu.`,
    },
    {
      type: "key",
      title: "Dòng điện tròn và ống dây",
      text: r`Khum bốn ngón tay phải theo chiều dòng điện chạy trong vòng dây (hoặc trong các vòng của ống dây). Ngón cái choãi ra chỉ chiều đường sức từ đi xuyên qua lòng vòng dây (lòng ống dây).`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 200" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="65" cy="90" r="45"/><circle cx="65" cy="90" r="6"/><circle cx="65" cy="90" r="1.8" fill="currentColor"/><circle cx="45" cy="75" r="5"/><circle cx="45" cy="75" r="1.5" fill="currentColor"/><circle cx="85" cy="75" r="5"/><circle cx="85" cy="75" r="1.5" fill="currentColor"/><circle cx="45" cy="108" r="5"/><circle cx="45" cy="108" r="1.5" fill="currentColor"/><circle cx="85" cy="108" r="5"/><circle cx="85" cy="108" r="1.5" fill="currentColor"/><rect x="170" y="65" width="120" height="50"/><line x1="182" y1="65" x2="190" y2="115"/><line x1="198" y1="65" x2="206" y2="115"/><line x1="214" y1="65" x2="222" y2="115"/><line x1="230" y1="65" x2="238" y2="115"/><line x1="246" y1="65" x2="254" y2="115"/><line x1="262" y1="65" x2="270" y2="115"/><line x1="278" y1="65" x2="286" y2="115"/><line x1="140" y1="90" x2="325" y2="90" stroke-dasharray="5 4"/><path d="M290 80 C335 30 125 30 170 80"/><path d="M290 100 C335 150 125 150 170 100"/><g fill="currentColor" stroke="none"><path d="M60 45 l9 -4 v8 z"/><path d="M70 135 l-9 -4 v8 z"/><path d="M186.500 94 l-5 -8 l8 -1.300 z"/><path d="M234.500 94 l-5 -8 l8 -1.300 z"/><path d="M282.500 94 l-5 -8 l8 -1.300 z"/><path d="M325 90 l-9 -4 v8 z"/><path d="M160 90 l-9 -4 v8 z"/><path d="M225 42.500 l9 -4 v8 z"/><path d="M225 137.500 l9 -4 v8 z"/><text x="65" y="158" font-size="13" text-anchor="middle">Dòng điện tròn</text><text x="65" y="175" font-size="12" text-anchor="middle">(nhìn thẳng vào mặt vòng dây)</text><text x="230" y="175" font-size="13" text-anchor="middle">Ống dây</text><text x="180" y="131" font-size="13" text-anchor="middle">S</text><text x="280" y="131" font-size="13" text-anchor="middle">N</text></g></svg>`,
      caption: r`Trái: dòng điện chạy ngược chiều kim đồng hồ trong vòng dây, đường sức trong lòng vòng dây hướng về phía người nhìn (các dấu chấm). Phải: dòng điện ở mặt trước các vòng dây đi xuống, đường sức trong lòng ống dây song song và hướng sang phải. Bên ngoài, từ trường của ống dây giống của nam châm thẳng: đầu đường sức đi ra là cực Bắc (N).`,
    },
    { type: "heading", text: "Từ trường Trái Đất" },
    {
      type: "text",
      text: r`Trái Đất giống một nam châm khổng lồ. Ở bên ngoài Trái Đất, đường sức từ đi ra từ vùng gần cực Nam địa lí và đi vào vùng gần cực Bắc địa lí. Vì thế cực Bắc của kim la bàn luôn chỉ về phía bắc. Trục từ của Trái Đất lệch một góc nhỏ so với trục quay, nên la bàn chỉ gần đúng chứ không đúng hẳn hướng bắc địa lí.`,
    },
    {
      type: "example",
      q: r`Một dây dẫn thẳng đứng có dòng điện chạy từ dưới lên. Điểm M nằm ở phía đông của dây, cùng độ cao với một điểm trên dây. Đặt kim nam châm nhỏ tại M (bỏ qua từ trường Trái Đất). Cực Bắc của kim chỉ về hướng nào?`,
      steps: [
        r`Đường sức từ của dòng điện thẳng là các đường tròn nằm ngang, tâm ở trên dây.`,
        r`Nắm tay phải, ngón cái chỉ lên trên theo chiều dòng điện.`,
        r`Nhìn từ trên xuống, bốn ngón tay khum lại theo chiều ngược chiều kim đồng hồ.`,
        r`Tại điểm ở phía đông của dây, chiều ngược chiều kim đồng hồ (nhìn từ trên xuống) là chiều từ nam lên bắc.`,
        r`Vậy từ trường tại M hướng về phía bắc, cực Bắc của kim nam châm chỉ hướng bắc.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Từ trường tồn tại quanh nam châm và dòng điện, tác dụng lực từ lên nam châm và dòng điện khác đặt trong nó. Đường sức từ cho biết hướng của từ trường; đường sức mau thì từ trường mạnh. Ngoài nam châm, đường sức ra Bắc vào Nam. Dòng điện thẳng: ngón cái tay phải chỉ chiều dòng điện, bốn ngón khum chỉ chiều đường sức. Vòng dây, ống dây: bốn ngón khum theo chiều dòng điện, ngón cái chỉ chiều đường sức trong lòng.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: dùng tay trái thay cho tay phải khi tìm chiều đường sức.`,
        r`Lỗi hay gặp: nhầm vai trò ngón cái. Với dây thẳng, ngón cái là dòng điện. Với vòng dây và ống dây, ngón cái là đường sức trong lòng.`,
        r`Lỗi hay gặp: nghĩ đường sức từ bắt đầu ở cực Bắc và kết thúc ở cực Nam. Thật ra chúng khép kín: bên trong nam châm, đường sức đi tiếp từ cực Nam về cực Bắc.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở bên ngoài một thanh nam châm thẳng, các đường sức từ`,
      options: [
        r`đi ra từ cực Nam và đi vào cực Bắc.`,
        r`là các đường thẳng song song với thanh nam châm.`,
        r`đi ra từ cực Bắc và đi vào cực Nam.`,
        r`là các đường tròn có tâm nằm trên thanh nam châm.`,
      ],
      answer: 2,
      explain: r`Quy ước chiều đường sức từ: bên ngoài nam châm, đường sức là những đường cong đi ra từ cực Bắc và đi vào cực Nam.`,
    },
    {
      kind: "choice",
      q: r`Một dây dẫn thẳng dài đặt vuông góc với mặt phẳng trang giấy, dòng điện trong dây hướng từ trang giấy về phía người đọc. Trong mặt phẳng trang giấy, đường sức từ của dòng điện này là`,
      options: [
        r`các đường tròn có tâm ở dây, chiều ngược chiều kim đồng hồ.`,
        r`các đường tròn có tâm ở dây, chiều cùng chiều kim đồng hồ.`,
        r`các đường thẳng đi qua dây, hướng ra xa dây.`,
        r`các đường thẳng đi qua dây, hướng về phía dây.`,
      ],
      answer: 0,
      steps: [
        r`Đường sức từ của dòng điện thẳng là các đường tròn có tâm trên dây, nằm trong mặt phẳng vuông góc với dây.`,
        r`Nắm tay phải, ngón cái chỉ về phía người đọc (chiều dòng điện).`,
        r`Bốn ngón tay khum lại theo chiều ngược chiều kim đồng hồ.`,
        r`Vậy đường sức là các đường tròn tâm ở dây, chiều ngược chiều kim đồng hồ.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một ống dây dài không có lõi sắt được nối với hai cực của một pin. Dùng một kim nam châm nhỏ để khảo sát từ trường của ống dây.`,
      statements: [
        { text: r`Trong lòng ống dây, ở xa hai đầu, các đường sức từ gần như song song và cách đều nhau.`, answer: true, explain: r`Từ trường trong lòng ống dây dài (xa hai đầu) là từ trường đều.` },
        { text: r`Bên ngoài ống dây, đường sức từ đi ra từ đầu là cực Nam và đi vào đầu là cực Bắc.`, answer: false, explain: r`Giống nam châm thẳng: bên ngoài, đường sức đi ra từ cực Bắc và đi vào cực Nam.` },
        { text: r`Đổi chỗ hai cực của pin thì hai cực từ của ống dây đổi chỗ cho nhau.`, answer: true, explain: r`Đổi cực pin làm dòng điện đổi chiều. Theo quy tắc nắm tay phải, đường sức trong lòng ống dây đổi chiều, nên hai cực từ đổi chỗ.` },
        { text: r`Sau khi ngắt mạch, ống dây vẫn giữ nguyên từ trường như lúc có dòng điện.`, answer: false, explain: r`Từ trường của ống dây do dòng điện tạo ra. Ống dây không có lõi sắt nên hết dòng điện thì hết từ trường.` },
      ],
    },
    {
      kind: "choice",
      q: r`Trên hình vẽ các đường sức từ của một nam châm, ở vùng P đường sức vẽ mau hơn ở vùng Q. Kết luận nào đúng?`,
      options: [
        r`Tại P và Q từ trường có cùng hướng.`,
        r`Từ trường tại P và tại Q mạnh như nhau.`,
        r`Từ trường tại P yếu hơn tại Q.`,
        r`Từ trường tại P mạnh hơn tại Q.`,
      ],
      answer: 3,
      explain: r`Quy ước vẽ: nơi từ trường mạnh thì đường sức mau, nơi từ trường yếu thì đường sức thưa. Độ mau thưa không cho biết hai nơi có cùng hướng từ trường hay không.`,
    },
    {
      kind: "short",
      q: r`Xét các vật sau: (1) một thanh nam châm đứng yên trên bàn; (2) một dây đồng đang có dòng điện chạy qua; (3) một quả cầu nhựa tích điện đứng yên trên bàn; (4) Trái Đất; (5) một chùm electron đang chuyển động trong ống chân không; (6) một thanh thuỷ tinh không nhiễm điện đứng yên trên bàn. Có bao nhiêu vật tạo ra từ trường?`,
      answer: "4",
      steps: [
        r`Từ trường do nam châm và dòng điện (điện tích chuyển động) tạo ra.`,
        r`(1) nam châm và (4) Trái Đất: có từ trường.`,
        r`(2) dây có dòng điện và (5) chùm electron chuyển động: có từ trường.`,
        r`(3) điện tích đứng yên chỉ tạo ra điện trường; (6) không có điện tích chuyển động có hướng, không phải nam châm.`,
        r`Vậy có 4 vật tạo ra từ trường.`,
      ],
    },
  ],
};
