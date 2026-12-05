// Toán 12, chương 6: Công thức xác suất toàn phần và công thức Bayes.
const r = String.raw;

const TREE_FACTORY = `<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" font-size="13">
<circle cx="34" cy="110" r="3" fill="currentColor"/>
<line x1="34" y1="110" x2="96" y2="55" stroke="currentColor" fill="none"/>
<text x="59" y="76" text-anchor="end" fill="currentColor">0,6</text>
<text x="102" y="59" fill="currentColor" font-weight="bold">Dây chuyền I</text>
<line x1="200" y1="55" x2="274" y2="25" stroke="currentColor" fill="none"/>
<text x="237" y="33" text-anchor="middle" fill="currentColor">0,02</text>
<text x="280" y="29" fill="currentColor">Lỗi</text>
<line x1="200" y1="55" x2="274" y2="85" stroke="currentColor" fill="none"/>
<text x="237" y="87" text-anchor="middle" fill="currentColor">0,98</text>
<text x="280" y="89" fill="currentColor">Đạt</text>
<line x1="34" y1="110" x2="96" y2="165" stroke="currentColor" fill="none"/>
<text x="59" y="154" text-anchor="end" fill="currentColor">0,4</text>
<text x="102" y="169" fill="currentColor" font-weight="bold">Dây chuyền II</text>
<line x1="200" y1="165" x2="274" y2="135" stroke="currentColor" fill="none"/>
<text x="237" y="143" text-anchor="middle" fill="currentColor">0,05</text>
<text x="280" y="139" fill="currentColor">Lỗi</text>
<line x1="200" y1="165" x2="274" y2="195" stroke="currentColor" fill="none"/>
<text x="237" y="197" text-anchor="middle" fill="currentColor">0,95</text>
<text x="280" y="199" fill="currentColor">Đạt</text>
</svg>`;

const TREE_TEST = `<svg viewBox="0 0 350 220" xmlns="http://www.w3.org/2000/svg" font-size="13">
<circle cx="34" cy="110" r="3" fill="currentColor"/>
<line x1="34" y1="110" x2="96" y2="55" stroke="currentColor" fill="none"/>
<text x="59" y="76" text-anchor="end" fill="currentColor">0,01</text>
<text x="102" y="59" fill="currentColor" font-weight="bold">Mắc bệnh</text>
<line x1="180" y1="55" x2="254" y2="25" stroke="currentColor" fill="none"/>
<text x="217" y="33" text-anchor="middle" fill="currentColor">0,95</text>
<text x="260" y="29" fill="currentColor">Dương tính</text>
<line x1="180" y1="55" x2="254" y2="85" stroke="currentColor" fill="none"/>
<text x="217" y="87" text-anchor="middle" fill="currentColor">0,05</text>
<text x="260" y="89" fill="currentColor">Âm tính</text>
<line x1="34" y1="110" x2="96" y2="165" stroke="currentColor" fill="none"/>
<text x="59" y="154" text-anchor="end" fill="currentColor">0,99</text>
<text x="102" y="169" fill="currentColor" font-weight="bold">Không mắc</text>
<line x1="180" y1="165" x2="254" y2="135" stroke="currentColor" fill="none"/>
<text x="217" y="143" text-anchor="middle" fill="currentColor">0,04</text>
<text x="260" y="139" fill="currentColor">Dương tính</text>
<line x1="180" y1="165" x2="254" y2="195" stroke="currentColor" fill="none"/>
<text x="217" y="197" text-anchor="middle" fill="currentColor">0,96</text>
<text x="260" y="199" fill="currentColor">Âm tính</text>
</svg>`;

export default {
  title: "Công thức xác suất toàn phần và công thức Bayes",
  goals: [
    r`Tính được $P(A)$ bằng công thức xác suất toàn phần khi $A$ có thể xảy ra theo hai trường hợp $B$ và $\overline{B}$.`,
    r`Dùng được công thức Bayes để tính $P(B \mid A)$ từ $P(A \mid B)$.`,
    r`Vẽ và đọc được sơ đồ hình cây cho các bài toán thực tế: xét nghiệm, nhà máy, lọc thư rác.`,
  ],
  blocks: [
    { type: "heading", text: "Chia trường hợp để tính xác suất" },
    {
      type: "text",
      text: r`Một nhà máy có hai dây chuyền, mỗi dây chuyền có tỉ lệ sản phẩm lỗi riêng. Lấy ngẫu nhiên một sản phẩm của nhà máy, xác suất nó bị lỗi là bao nhiêu? Ta không biết sản phẩm đến từ dây chuyền nào, nên phải xét cả hai trường hợp rồi cộng lại. Đó là ý tưởng của công thức xác suất toàn phần.`,
    },
    {
      type: "key",
      title: "Công thức xác suất toàn phần",
      text: r`Cho hai biến cố $A$ và $B$ với $0 < P(B) < 1$. Khi đó $P(A) = P(B) \cdot P(A \mid B) + P(\overline{B}) \cdot P(A \mid \overline{B})$.`,
    },
    {
      type: "text",
      text: r`Vì sao đúng? $A$ xảy ra thì hoặc $A$ cùng xảy ra với $B$, hoặc $A$ cùng xảy ra với $\overline{B}$. Hai trường hợp này không thể đồng thời xảy ra, nên $P(A) = P(AB) + P(A\overline{B})$. Áp dụng công thức nhân cho từng số hạng là được công thức trên. Trên sơ đồ hình cây: nhân dọc theo từng đường dẫn đến $A$, rồi cộng các đường.`,
    },
    {
      type: "example",
      q: r`Một nhà máy có hai dây chuyền. Dây chuyền I làm ra $60\%$ số sản phẩm, dây chuyền II làm ra $40\%$. Tỉ lệ sản phẩm lỗi của dây chuyền I là $2\%$, của dây chuyền II là $5\%$. Lấy ngẫu nhiên một sản phẩm của nhà máy. Tính xác suất sản phẩm đó bị lỗi.`,
      figure: TREE_FACTORY,
      steps: [
        r`Gọi $B$: "sản phẩm do dây chuyền I làm", $A$: "sản phẩm bị lỗi". Khi đó $\overline{B}$: "sản phẩm do dây chuyền II làm".`,
        r`Đề cho: $P(B) = 0{,}6$; $P(\overline{B}) = 0{,}4$; $P(A \mid B) = 0{,}02$; $P(A \mid \overline{B}) = 0{,}05$.`,
        r`Đường "dây chuyền I rồi lỗi": $0{,}6 \cdot 0{,}02 = 0{,}012$.`,
        r`Đường "dây chuyền II rồi lỗi": $0{,}4 \cdot 0{,}05 = 0{,}02$.`,
        r`$P(A) = 0{,}012 + 0{,}02 = 0{,}032$. Vậy xác suất sản phẩm bị lỗi là $0{,}032$.`,
      ],
    },
    { type: "heading", text: "Công thức Bayes: đi ngược từ kết quả về nguyên nhân" },
    {
      type: "text",
      text: r`Đề thường cho $P(A \mid B)$: biết nguyên nhân, hỏi kết quả. Nhưng nhiều khi ta cần điều ngược lại: đã thấy kết quả $A$, hỏi xác suất của nguyên nhân $B$. Chẳng hạn: sản phẩm đã bị lỗi, xác suất nó đến từ dây chuyền II là bao nhiêu?`,
    },
    {
      type: "key",
      title: "Công thức Bayes",
      text: r`Cho hai biến cố $A$ và $B$ với $P(A) > 0$ và $0 < P(B) < 1$. Khi đó $P(B \mid A) = \dfrac{P(B) \cdot P(A \mid B)}{P(A)} = \dfrac{P(B) \cdot P(A \mid B)}{P(B) \cdot P(A \mid B) + P(\overline{B}) \cdot P(A \mid \overline{B})}$.`,
    },
    {
      type: "text",
      text: r`Cách nhớ bằng sơ đồ hình cây: tử số là tích trên một đường (đường đi qua $B$ rồi đến $A$), mẫu số là tổng các đường dẫn đến $A$. Nếu có ba trường hợp trở lên (ba dây chuyền, ba hộp...) thì làm y như vậy: mẫu số là tổng của tất cả các đường dẫn đến $A$.`,
    },
    {
      type: "example",
      q: r`Vẫn nhà máy ở ví dụ trên. Lấy ngẫu nhiên một sản phẩm thì thấy nó bị lỗi. Tính xác suất sản phẩm đó do dây chuyền II làm ra.`,
      steps: [
        r`Cần tính $P(\overline{B} \mid A)$, với $\overline{B}$: "sản phẩm do dây chuyền II làm", $A$: "sản phẩm bị lỗi".`,
        r`Tử số là đường "dây chuyền II rồi lỗi": $P(\overline{B}) \cdot P(A \mid \overline{B}) = 0{,}4 \cdot 0{,}05 = 0{,}02$.`,
        r`Mẫu số là $P(A) = 0{,}032$ (đã tính ở ví dụ trên).`,
        r`$P(\overline{B} \mid A) = \dfrac{0{,}02}{0{,}032} = 0{,}625$.`,
        r`Vậy xác suất cần tìm là $0{,}625$. Dây chuyền II chỉ làm $40\%$ sản phẩm nhưng chiếm tới $62{,}5\%$ số sản phẩm lỗi.`,
      ],
    },
    {
      type: "example",
      q: r`Ở một vùng, $1\%$ dân số mắc bệnh X. Một loại xét nghiệm cho kết quả dương tính với $95\%$ người mắc bệnh, nhưng cũng cho kết quả dương tính với $4\%$ người không mắc bệnh. Một người được chọn ngẫu nhiên đi xét nghiệm và có kết quả dương tính. Tính xác suất người đó thật sự mắc bệnh (làm tròn đến hàng phần trăm).`,
      figure: TREE_TEST,
      steps: [
        r`Gọi $B$: "người đó mắc bệnh", $A$: "kết quả dương tính". Đề cho $P(B) = 0{,}01$; $P(A \mid B) = 0{,}95$; $P(A \mid \overline{B}) = 0{,}04$.`,
        r`$P(\overline{B}) = 1 - 0{,}01 = 0{,}99$.`,
        r`Đường "mắc bệnh rồi dương tính": $0{,}01 \cdot 0{,}95 = 0{,}0095$.`,
        r`Đường "không mắc rồi dương tính": $0{,}99 \cdot 0{,}04 = 0{,}0396$.`,
        r`$P(A) = 0{,}0095 + 0{,}0396 = 0{,}0491$.`,
        r`$P(B \mid A) = \dfrac{0{,}0095}{0{,}0491} \approx 0{,}19$.`,
        r`Vậy dù kết quả dương tính, xác suất mắc bệnh chỉ khoảng $0{,}19$. Lí do: người không mắc bệnh rất đông, nên số ca dương tính nhầm nhiều hơn số ca dương tính thật.`,
      ],
    },
    { type: "heading", text: "Cách làm" },
    {
      type: "list",
      items: [
        r`Đặt tên biến cố: $B$ và $\overline{B}$ là hai trường hợp ở bước một (nguyên nhân), $A$ là kết quả ở bước hai.`,
        r`Ghi các xác suất đề cho lên sơ đồ hình cây. Nhớ rằng hai nhánh xuất phát từ cùng một điểm có tổng bằng $1$.`,
        r`Hỏi $P(A)$: nhân dọc từng đường dẫn đến $A$ rồi cộng lại (xác suất toàn phần).`,
        r`Hỏi "biết $A$ đã xảy ra, tính xác suất của $B$": lấy đường đi qua $B$ chia cho tổng các đường dẫn đến $A$ (Bayes).`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Một là coi $P(B \mid A)$ bằng $P(A \mid B)$: xét nghiệm đúng với $95\%$ người bệnh không có nghĩa là người dương tính có $95\%$ khả năng mắc bệnh. Hai là quên nhánh $\overline{B}$ khi tính $P(A)$. Ba là đọc nhầm số liệu: "$4\%$ người không mắc bệnh có kết quả dương tính" là $P(A \mid \overline{B})$, không phải $P(A\overline{B})$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hai biến cố $A$, $B$ có $P(B) = 0{,}3$; $P(A \mid B) = 0{,}6$ và $P(A \mid \overline{B}) = 0{,}2$. Giá trị của $P(A)$ là`,
      options: [r`$0{,}8$`, r`$0{,}24$`, r`$0{,}18$`, r`$0{,}32$`],
      answer: 3,
      steps: [
        r`$P(\overline{B}) = 1 - 0{,}3 = 0{,}7$.`,
        r`Công thức xác suất toàn phần: $P(A) = P(B) \cdot P(A \mid B) + P(\overline{B}) \cdot P(A \mid \overline{B})$.`,
        r`$P(A) = 0{,}3 \cdot 0{,}6 + 0{,}7 \cdot 0{,}2 = 0{,}18 + 0{,}14$.`,
        r`Vậy $P(A) = 0{,}32$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hộp I có $4$ viên bi đỏ và $6$ viên bi xanh. Hộp II có $5$ viên bi đỏ và $4$ viên bi xanh. Lấy ngẫu nhiên một viên bi từ hộp I bỏ sang hộp II, rồi lấy ngẫu nhiên một viên bi từ hộp II. Xác suất để viên bi lấy ra từ hộp II có màu đỏ là`,
      options: [r`$0{,}5$`, r`$0{,}56$`, r`$0{,}54$`, r`$0{,}6$`],
      answer: 2,
      steps: [
        r`Gọi $B$: "viên bi chuyển sang là bi đỏ", $A$: "viên bi lấy từ hộp II là bi đỏ". $P(B) = \dfrac{4}{10} = 0{,}4$ và $P(\overline{B}) = 0{,}6$.`,
        r`Nếu chuyển sang bi đỏ, hộp II có $6$ đỏ, $4$ xanh: $P(A \mid B) = \dfrac{6}{10} = 0{,}6$.`,
        r`Nếu chuyển sang bi xanh, hộp II có $5$ đỏ, $5$ xanh: $P(A \mid \overline{B}) = \dfrac{5}{10} = 0{,}5$.`,
        r`$P(A) = 0{,}4 \cdot 0{,}6 + 0{,}6 \cdot 0{,}5 = 0{,}24 + 0{,}3 = 0{,}54$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hai biến cố $A$, $B$ có $P(B) = 0{,}4$; $P(A \mid B) = 0{,}5$ và $P(A \mid \overline{B}) = 0{,}25$. Giá trị của $P(B \mid A)$ là`,
      options: [r`$\dfrac{2}{7}$`, r`$\dfrac{4}{7}$`, r`$\dfrac{1}{5}$`, r`$\dfrac{7}{20}$`],
      answer: 1,
      steps: [
        r`$P(B) \cdot P(A \mid B) = 0{,}4 \cdot 0{,}5 = 0{,}2$.`,
        r`$P(\overline{B}) \cdot P(A \mid \overline{B}) = 0{,}6 \cdot 0{,}25 = 0{,}15$.`,
        r`$P(A) = 0{,}2 + 0{,}15 = 0{,}35$.`,
        r`Công thức Bayes: $P(B \mid A) = \dfrac{0{,}2}{0{,}35} = \dfrac{4}{7}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong các thư gửi đến một hộp thư điện tử, $20\%$ là thư rác. Bộ lọc đánh dấu "rác" cho $90\%$ số thư rác, nhưng cũng đánh dấu nhầm "rác" cho $5\%$ số thư bình thường. Chọn ngẫu nhiên một thư gửi đến. Gọi $A$: "thư đó là thư rác", $B$: "thư đó bị đánh dấu rác".`,
      statements: [
        {
          text: r`Xác suất để một thư bình thường không bị đánh dấu rác là $0{,}95$.`,
          answer: true,
          explain: r`$P(B \mid \overline{A}) = 0{,}05$ nên $P(\overline{B} \mid \overline{A}) = 1 - 0{,}05 = 0{,}95$.`,
        },
        {
          text: r`$P(B) = 0{,}22$.`,
          answer: true,
          steps: [
            r`$P(A) = 0{,}2$; $P(\overline{A}) = 0{,}8$; $P(B \mid A) = 0{,}9$; $P(B \mid \overline{A}) = 0{,}05$.`,
            r`$P(B) = P(A) \cdot P(B \mid A) + P(\overline{A}) \cdot P(B \mid \overline{A}) = 0{,}2 \cdot 0{,}9 + 0{,}8 \cdot 0{,}05$.`,
            r`$P(B) = 0{,}18 + 0{,}04 = 0{,}22$.`,
          ],
        },
        {
          text: r`Biết một thư bị đánh dấu rác, xác suất thư đó đúng là thư rác bằng $0{,}9$.`,
          answer: false,
          steps: [
            r`Cần tính $P(A \mid B)$, không phải $P(B \mid A) = 0{,}9$.`,
            r`$P(AB) = P(A) \cdot P(B \mid A) = 0{,}2 \cdot 0{,}9 = 0{,}18$ và $P(B) = 0{,}22$.`,
            r`$P(A \mid B) = \dfrac{0{,}18}{0{,}22} = \dfrac{9}{11} \approx 0{,}82$, khác $0{,}9$.`,
          ],
        },
        {
          text: r`Biết một thư không bị đánh dấu rác, xác suất thư đó là thư rác lớn hơn $3\%$.`,
          answer: false,
          steps: [
            r`$P(\overline{B}) = 1 - 0{,}22 = 0{,}78$.`,
            r`Thư rác mà không bị đánh dấu: $P(A\overline{B}) = P(A) \cdot P(\overline{B} \mid A) = 0{,}2 \cdot 0{,}1 = 0{,}02$.`,
            r`$P(A \mid \overline{B}) = \dfrac{0{,}02}{0{,}78} = \dfrac{1}{39} \approx 0{,}0256$.`,
            r`Tức là khoảng $2{,}56\%$, nhỏ hơn $3\%$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Mỗi sáng bạn An đi học bằng xe buýt với xác suất $0{,}7$ và bằng xe đạp với xác suất $0{,}3$. Nếu đi xe buýt, xác suất An đến lớp muộn là $0{,}1$; nếu đi xe đạp, xác suất đó là $0{,}2$. Sáng nay An đến lớp muộn. Tính xác suất sáng nay An đi xe buýt (làm tròn kết quả đến hàng phần trăm).`,
      answer: "0,54",
      steps: [
        r`Gọi $B$: "An đi xe buýt", $A$: "An đến lớp muộn". $P(B) = 0{,}7$; $P(\overline{B}) = 0{,}3$; $P(A \mid B) = 0{,}1$; $P(A \mid \overline{B}) = 0{,}2$.`,
        r`Đường "xe buýt rồi muộn": $0{,}7 \cdot 0{,}1 = 0{,}07$. Đường "xe đạp rồi muộn": $0{,}3 \cdot 0{,}2 = 0{,}06$.`,
        r`$P(A) = 0{,}07 + 0{,}06 = 0{,}13$.`,
        r`$P(B \mid A) = \dfrac{0{,}07}{0{,}13} = \dfrac{7}{13} \approx 0{,}54$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong một đợt sàng lọc, $2\%$ số người tham gia mắc bệnh Y. Bộ xét nghiệm nhanh cho kết quả dương tính với $95\%$ người mắc bệnh và cho kết quả dương tính với $6\%$ người không mắc bệnh. Một người tham gia được chọn ngẫu nhiên có kết quả dương tính. Tính xác suất người đó mắc bệnh Y (làm tròn kết quả đến hàng phần trăm).`,
      answer: "0,24",
      steps: [
        r`Gọi $B$: "người đó mắc bệnh", $A$: "kết quả dương tính". $P(B) = 0{,}02$; $P(\overline{B}) = 0{,}98$; $P(A \mid B) = 0{,}95$; $P(A \mid \overline{B}) = 0{,}06$.`,
        r`Đường "mắc bệnh rồi dương tính": $0{,}02 \cdot 0{,}95 = 0{,}019$.`,
        r`Đường "không mắc rồi dương tính": $0{,}98 \cdot 0{,}06 = 0{,}0588$.`,
        r`$P(A) = 0{,}019 + 0{,}0588 = 0{,}0778$.`,
        r`$P(B \mid A) = \dfrac{0{,}019}{0{,}0778} \approx 0{,}24$.`,
      ],
    },
  ],
};
