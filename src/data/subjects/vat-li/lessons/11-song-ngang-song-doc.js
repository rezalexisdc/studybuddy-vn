// Vật lí 11, chương 2: Sóng ngang, sóng dọc và sự truyền năng lượng của sóng.
const r = String.raw;

export default {
  title: "Sóng ngang, sóng dọc và sự truyền năng lượng của sóng",
  goals: [
    r`Phân biệt được sóng ngang và sóng dọc dựa vào phương dao động của phần tử môi trường.`,
    r`Nêu được sóng ngang, sóng dọc truyền được trong những môi trường nào.`,
    r`Giải thích được sóng truyền năng lượng mà không truyền vật chất; năng lượng sóng tỉ lệ với bình phương biên độ.`,
    r`Vận dụng được $\lambda = \dfrac{v}{f}$ và $s = vt$ cho sóng âm, sóng địa chấn.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Khi động đất xảy ra, máy đo địa chấn ở xa ghi được hai đợt rung: một đợt rung nhẹ đến trước, một đợt rung mạnh đến sau. Đó là hai loại sóng khác nhau: sóng dọc và sóng ngang. Khoảng thời gian giữa hai đợt cho biết tâm chấn ở xa bao nhiêu.`,
    },
    { type: "heading", text: "Sóng ngang" },
    {
      type: "key",
      title: "Sóng ngang",
      text: r`Sóng ngang là sóng trong đó các phần tử môi trường dao động theo phương vuông góc với phương truyền sóng. Ví dụ: sóng trên sợi dây khi rung một đầu dây, sóng trên mặt nước. Sóng ngang cơ học truyền được trong chất rắn và trên bề mặt chất lỏng.`,
    },
    { type: "heading", text: "Sóng dọc" },
    {
      type: "key",
      title: "Sóng dọc",
      text: r`Sóng dọc là sóng trong đó các phần tử môi trường dao động theo phương trùng với phương truyền sóng. Môi trường bị nén lại và giãn ra xen kẽ nhau. Ví dụ: sóng âm trong không khí, sóng trên lò xo khi đẩy kéo một đầu dọc theo trục. Sóng dọc truyền được trong chất rắn, lỏng và khí.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 260" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="30" y1="60" x2="300" y2="60" stroke-width="1" stroke-dasharray="4 3"/><polyline stroke="#38b6ff" stroke-width="2.4" points="30,60 32.5,56.6 35,53.3 37.5,50.1 40,47 42.5,44.2 45,41.6 47.5,39.4 50,37.5 52.5,36 55,34.9 57.5,34.2 60,34 62.5,34.2 65,34.9 67.5,36 70,37.5 72.5,39.4 75,41.6 77.5,44.2 80,47 82.5,50.1 85,53.3 87.5,56.6 90,60 92.5,63.4 95,66.7 97.5,69.9 100,73 102.5,75.8 105,78.4 107.5,80.6 110,82.5 112.5,84 115,85.1 117.5,85.8 120,86 122.5,85.8 125,85.1 127.5,84 130,82.5 132.5,80.6 135,78.4 137.5,75.8 140,73 142.5,69.9 145,66.7 147.5,63.4 150,60 152.5,56.6 155,53.3 157.5,50.1 160,47 162.5,44.2 165,41.6 167.5,39.4 170,37.5 172.5,36 175,34.9 177.5,34.2 180,34 182.5,34.2 185,34.9 187.5,36 190,37.5 192.5,39.4 195,41.6 197.5,44.2 200,47 202.5,50.1 205,53.3 207.5,56.6 210,60 212.5,63.4 215,66.7 217.5,69.9 220,73 222.5,75.8 225,78.4 227.5,80.6 230,82.5 232.5,84 235,85.1 237.5,85.8 240,86 242.5,85.8 245,85.1 247.5,84 250,82.5 252.5,80.6 255,78.4 257.5,75.8 260,73 262.5,69.9 265,66.7 267.5,63.4 270,60 272.5,56.6 275,53.3 277.5,50.1 280,47 282.5,44.2 285,41.6 287.5,39.4 290,37.5"/><g fill="currentColor" stroke="none"><circle cx="45" cy="41.6" r="3.5"/><circle cx="105" cy="78.4" r="3.5"/><circle cx="165" cy="41.6" r="3.5"/><circle cx="225" cy="78.4" r="3.5"/></g><g stroke-width="1.2"><line x1="54" y1="29.6" x2="54" y2="53.6"/><line x1="114" y1="66.4" x2="114" y2="90.4"/><line x1="174" y1="29.6" x2="174" y2="53.6"/><line x1="234" y1="66.4" x2="234" y2="90.4"/></g><g fill="currentColor" stroke="none"><path d="M54 25.6 l-4.5 10 h9 z"/><path d="M54 57.6 l-4.5 -10 h9 z"/><path d="M114 62.4 l-4.5 10 h9 z"/><path d="M114 94.4 l-4.5 -10 h9 z"/><path d="M174 25.6 l-4.5 10 h9 z"/><path d="M174 57.6 l-4.5 -10 h9 z"/><path d="M234 62.4 l-4.5 10 h9 z"/><path d="M234 94.4 l-4.5 -10 h9 z"/><path d="M318 60 l-10 -4.5 v9 z" fill="#38b6ff"/><text x="165" y="112" font-size="11" text-anchor="middle">Sóng ngang: phần tử dao động vuông góc với phương truyền</text></g><line x1="290" y1="60" x2="310" y2="60" stroke="#38b6ff" stroke-width="2"/><g stroke-width="1.3"><line x1="19.3" y1="150" x2="19.3" y2="200"/><line x1="25.1" y1="150" x2="25.1" y2="200"/><line x1="31.5" y1="150" x2="31.5" y2="200"/><line x1="38.1" y1="150" x2="38.1" y2="200"/><line x1="45" y1="150" x2="45" y2="200"/><line x1="51.9" y1="150" x2="51.9" y2="200"/><line x1="58.5" y1="150" x2="58.5" y2="200"/><line x1="64.9" y1="150" x2="64.9" y2="200"/><line x1="70.7" y1="150" x2="70.7" y2="200"/><line x1="76" y1="150" x2="76" y2="200"/><line x1="80.7" y1="150" x2="80.7" y2="200"/><line x1="84.9" y1="150" x2="84.9" y2="200"/><line x1="88.5" y1="150" x2="88.5" y2="200"/><line x1="91.9" y1="150" x2="91.9" y2="200"/><line x1="95" y1="150" x2="95" y2="200"/><line x1="98.1" y1="150" x2="98.1" y2="200"/><line x1="101.5" y1="150" x2="101.5" y2="200"/><line x1="105.1" y1="150" x2="105.1" y2="200"/><line x1="109.3" y1="150" x2="109.3" y2="200"/><line x1="114" y1="150" x2="114" y2="200"/><line x1="119.3" y1="150" x2="119.3" y2="200"/><line x1="125.1" y1="150" x2="125.1" y2="200"/><line x1="131.5" y1="150" x2="131.5" y2="200"/><line x1="138.1" y1="150" x2="138.1" y2="200"/><line x1="145" y1="150" x2="145" y2="200"/><line x1="151.9" y1="150" x2="151.9" y2="200"/><line x1="158.5" y1="150" x2="158.5" y2="200"/><line x1="164.9" y1="150" x2="164.9" y2="200"/><line x1="170.7" y1="150" x2="170.7" y2="200"/><line x1="176" y1="150" x2="176" y2="200"/><line x1="180.7" y1="150" x2="180.7" y2="200"/><line x1="184.9" y1="150" x2="184.9" y2="200"/><line x1="188.5" y1="150" x2="188.5" y2="200"/><line x1="191.9" y1="150" x2="191.9" y2="200"/><line x1="195" y1="150" x2="195" y2="200"/><line x1="198.1" y1="150" x2="198.1" y2="200"/><line x1="201.5" y1="150" x2="201.5" y2="200"/><line x1="205.1" y1="150" x2="205.1" y2="200"/><line x1="209.3" y1="150" x2="209.3" y2="200"/><line x1="214" y1="150" x2="214" y2="200"/><line x1="219.3" y1="150" x2="219.3" y2="200"/><line x1="225.1" y1="150" x2="225.1" y2="200"/><line x1="231.5" y1="150" x2="231.5" y2="200"/><line x1="238.1" y1="150" x2="238.1" y2="200"/><line x1="245" y1="150" x2="245" y2="200"/><line x1="251.9" y1="150" x2="251.9" y2="200"/><line x1="258.5" y1="150" x2="258.5" y2="200"/><line x1="264.9" y1="150" x2="264.9" y2="200"/><line x1="270.7" y1="150" x2="270.7" y2="200"/><line x1="276" y1="150" x2="276" y2="200"/><line x1="280.7" y1="150" x2="280.7" y2="200"/><line x1="284.9" y1="150" x2="284.9" y2="200"/><line x1="288.5" y1="150" x2="288.5" y2="200"/><line x1="291.9" y1="150" x2="291.9" y2="200"/><line x1="295" y1="150" x2="295" y2="200"/></g><line x1="95" y1="211" x2="195" y2="211" stroke-width="1.2"/><g fill="currentColor" stroke="none"><path d="M95 211 l10 -4.5 v9 z"/><path d="M195 211 l-10 -4.5 v9 z"/><text x="145" y="227" font-size="13" text-anchor="middle">λ</text><text x="95" y="143" font-size="11" text-anchor="middle">nén</text><text x="145" y="143" font-size="11" text-anchor="middle">giãn</text><text x="195" y="143" font-size="11" text-anchor="middle">nén</text><text x="165" y="249" font-size="11" text-anchor="middle">Sóng dọc: phần tử dao động dọc theo phương truyền</text></g></svg>`,
      caption: r`Trên: sóng ngang trên sợi dây, các điểm dao động lên xuống còn sóng truyền sang phải. Dưới: sóng dọc, các lớp môi trường dao động qua lại dọc theo phương truyền, tạo thành chỗ nén và chỗ giãn. Hai chỗ nén liên tiếp cách nhau một bước sóng.`,
    },
    {
      type: "text",
      text: r`Vì sao sóng ngang cơ học không truyền được trong lòng chất khí? Để có sóng ngang, lớp môi trường này phải kéo được lớp bên cạnh theo phương ngang, tức là phải có lực liên kết chống lại sự trượt. Chất khí và chất lỏng không có lực đó, nên chỉ truyền được sóng dọc (trên mặt chất lỏng thì có sóng ngang nhờ trọng lực và sức căng mặt ngoài).`,
    },
    {
      type: "example",
      q: r`Một sóng âm tần số $440\ \mathrm{Hz}$ truyền trong nước với tốc độ $1\,500\ \mathrm{m/s}$. Đây là sóng ngang hay sóng dọc? Tính khoảng cách giữa hai chỗ nén liên tiếp.`,
      steps: [
        r`Sóng truyền trong lòng chất lỏng chỉ có thể là sóng dọc.`,
        r`Hai chỗ nén liên tiếp cách nhau một bước sóng: $\lambda = \dfrac{v}{f}$.`,
        r`$\lambda = \dfrac{1\,500}{440} \approx 3{,}41\ \mathrm{m}$.`,
        r`Sóng dọc, hai chỗ nén liên tiếp cách nhau khoảng $3{,}4\ \mathrm{m}$.`,
      ],
    },
    { type: "heading", text: "Sóng truyền năng lượng" },
    {
      type: "text",
      text: r`Khi sóng tới, các phần tử môi trường đang đứng yên bắt đầu dao động, tức là chúng nhận được năng lượng. Năng lượng này lấy từ nguồn và được truyền từ phần tử này sang phần tử kế tiếp. Các phần tử không đi theo sóng, nhưng năng lượng thì đi theo sóng.`,
    },
    {
      type: "key",
      title: "Năng lượng sóng",
      text: r`Sóng truyền năng lượng mà không truyền vật chất. Năng lượng sóng tại một điểm tỉ lệ với bình phương biên độ sóng tại đó: biên độ tăng 2 lần thì năng lượng tăng 4 lần. Sóng biển làm xói lở bờ, sóng địa chấn làm sập nhà, sóng âm làm rung màng nhĩ đều nhờ năng lượng sóng mang tới.`,
    },
    {
      type: "example",
      q: r`Trong một trận động đất, sóng dọc P truyền trong vỏ Trái Đất với tốc độ $6\ \mathrm{km/s}$, sóng ngang S với tốc độ $4\ \mathrm{km/s}$. Một trạm đo ghi nhận sóng S đến muộn hơn sóng P $15\ \mathrm{s}$. Tính khoảng cách từ tâm chấn đến trạm.`,
      steps: [
        r`Gọi $d$ (km) là khoảng cách. Thời gian sóng P đi: $t_P = \dfrac{d}{6}$; sóng S đi: $t_S = \dfrac{d}{4}$.`,
        r`$t_S - t_P = \dfrac{d}{4} - \dfrac{d}{6} = 15$.`,
        r`$\dfrac{3d - 2d}{12} = 15$, suy ra $\dfrac{d}{12} = 15$.`,
        r`$d = 180\ \mathrm{km}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Sóng ngang: phần tử dao động vuông góc với phương truyền; sóng cơ ngang truyền trong chất rắn và trên mặt chất lỏng. Sóng dọc: phần tử dao động dọc theo phương truyền, tạo các chỗ nén, giãn; truyền trong rắn, lỏng, khí. Sóng truyền năng lượng, không truyền vật chất; năng lượng tỉ lệ với $A^2$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ sóng âm trong không khí là sóng ngang vì vẽ đồ thị của nó có hình sin. Đồ thị chỉ là cách biểu diễn; âm trong không khí là sóng dọc.`,
        r`Lỗi hay gặp: nghĩ biên độ tăng 2 lần thì năng lượng tăng 2 lần. Năng lượng tỉ lệ với bình phương biên độ, nên tăng 4 lần.`,
        r`Lỗi hay gặp: phân loại sóng theo phương truyền. Sóng ngang hay dọc là do phương dao động của phần tử so với phương truyền.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Sóng dọc là sóng trong đó các phần tử môi trường dao động theo phương`,
      options: [r`thẳng đứng.`, r`vuông góc với phương truyền sóng.`, r`trùng với phương truyền sóng.`, r`nằm ngang.`],
      answer: 2,
      explain: r`Theo định nghĩa, sóng dọc có phương dao động của phần tử trùng với phương truyền sóng. "Thẳng đứng" hay "nằm ngang" không nói gì về quan hệ với phương truyền.`,
    },
    {
      kind: "choice",
      q: r`Sóng nào sau đây là sóng ngang?`,
      options: [r`Sóng trên sợi dây đàn khi được gảy.`, r`Sóng âm truyền trong không khí.`, r`Sóng siêu âm truyền trong nước.`, r`Sóng nén, giãn truyền dọc theo một lò xo.`],
      answer: 0,
      explain: r`Khi gảy đàn, các điểm trên dây dao động vuông góc với sợi dây, trong khi sóng truyền dọc theo dây: đó là sóng ngang. Ba sóng còn lại là sóng dọc.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về sóng cơ.`,
      statements: [
        { text: r`Sóng dọc không truyền được trong chân không.`, answer: true, explain: r`Mọi sóng cơ (ngang hay dọc) đều cần môi trường vật chất để truyền.` },
        { text: r`Sóng ngang cơ học truyền được trong lòng chất khí.`, answer: false, explain: r`Chất khí không có lực liên kết chống lại sự trượt giữa các lớp, nên chỉ truyền được sóng dọc.` },
        { text: r`Nếu biên độ sóng tăng gấp đôi thì năng lượng sóng cũng chỉ tăng gấp đôi.`, answer: false, explain: r`Năng lượng sóng tỉ lệ với bình phương biên độ, nên tăng $2^2 = 4$ lần.` },
        { text: r`Khi sóng truyền qua, các phần tử môi trường không bị cuốn đi theo sóng.`, answer: true, explain: r`Phần tử chỉ dao động quanh vị trí cân bằng của nó; sóng truyền dao động và năng lượng.` },
      ],
    },
    {
      kind: "short",
      q: r`Sóng địa chấn P truyền với tốc độ $7{,}5\ \mathrm{km/s}$, sóng S truyền với tốc độ $5\ \mathrm{km/s}$. Một trạm ghi nhận sóng S đến sau sóng P $8\ \mathrm{s}$. Tâm chấn cách trạm bao nhiêu kilômét?`,
      answer: "120",
      steps: [
        r`$\dfrac{d}{5} - \dfrac{d}{7{,}5} = 8$.`,
        r`$\dfrac{d}{5} - \dfrac{d}{7{,}5} = d\left(0{,}2 - \dfrac{2}{15}\right) = \dfrac{d}{15}$.`,
        r`$\dfrac{d}{15} = 8$, suy ra $d = 120\ \mathrm{km}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một sóng âm tần số $680\ \mathrm{Hz}$ truyền trong không khí. Khoảng cách giữa 5 chỗ nén liên tiếp là $2\ \mathrm{m}$. Tốc độ truyền âm bằng bao nhiêu m/s?`,
      answer: "340",
      steps: [
        r`Giữa 5 chỗ nén liên tiếp có 4 bước sóng: $4\lambda = 2\ \mathrm{m}$.`,
        r`$\lambda = 0{,}5\ \mathrm{m}$.`,
        r`$v = \lambda f = 0{,}5 \cdot 680 = 340\ \mathrm{m/s}$.`,
      ],
    },
  ],
};
