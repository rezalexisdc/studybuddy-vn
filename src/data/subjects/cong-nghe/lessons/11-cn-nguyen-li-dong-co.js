// Công nghệ 11 (Công nghiệp), chương 6: Nguyên lí làm việc của động cơ 4 kì và 2 kì.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const CYCLE = r`<svg viewBox="0 0 340 184" xmlns="http://www.w3.org/2000/svg" font-size="11">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M24 34V118M68 34V118M24 34H30M38 34H54M62 34H68"/>
<path d="M34 12V42M29 42H39M58 12V34M53 34H63"/>
<rect x="25" y="84" width="42" height="16"/>
<path d="M46 100L46 140"/><circle cx="46" cy="146" r="6"/>
<path d="M76 54V94M72 88L76 94L80 88"/>
<path d="M106 34V118M150 34V118M106 34H112M120 34H136M144 34H150"/>
<path d="M116 12V34M111 34H121M140 12V34M135 34H145"/>
<rect x="107" y="50" width="42" height="16"/>
<path d="M128 66L128 140"/><circle cx="128" cy="146" r="6"/>
<path d="M158 94V54M154 60L158 54L162 60"/>
<path d="M188 34V118M232 34V118M188 34H194M202 34H218M226 34H232"/>
<path d="M198 12V34M193 34H203M222 12V34M217 34H227"/>
<rect x="189" y="50" width="42" height="16"/>
<path d="M210 66L210 140"/><circle cx="210" cy="146" r="6"/>
<path d="M240 54V94M236 88L240 94L244 88"/>
<path d="M210 35L206 40L214 40L210 45" stroke-width="1.2"/>
<path d="M270 34V118M314 34V118M270 34H276M284 34H300M308 34H314"/>
<path d="M280 12V34M275 34H285M304 12V42M299 42H309"/>
<rect x="271" y="84" width="42" height="16"/>
<path d="M292 100L292 140"/><circle cx="292" cy="146" r="6"/>
<path d="M322 94V54M318 60L322 54L326 60"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="46" y="166">Kì 1</text><text x="46" y="179">Nạp</text><text x="128" y="166">Kì 2</text><text x="128" y="179">Nén</text><text x="210" y="166">Kì 3</text><text x="210" y="179">Cháy, giãn nở</text><text x="292" y="166">Kì 4</text><text x="292" y="179">Thải</text>
<text x="34" y="9" font-size="9">nạp</text><text x="58" y="9" font-size="9">thải</text>
</g>
</svg>`;

export default {
  title: "Nguyên lí làm việc của động cơ 4 kì và 2 kì",
  goals: [
    r`Mô tả được bốn kì nạp, nén, cháy – giãn nở, thải của động cơ 4 kì: chiều chuyển động của piston, trạng thái các xupap.`,
    r`Chỉ ra được điểm khác nhau giữa động cơ xăng và động cơ diesel 4 kì.`,
    r`Mô tả được nguyên lí động cơ 2 kì và tính được số chu trình, số vòng quay trục khuỷu của mỗi loại.`,
  ],
  blocks: [
    { type: "heading", text: "Vài khái niệm" },
    {
      type: "list",
      items: [
        r`Kì: một hành trình của piston, tức piston đi từ điểm chết này đến điểm chết kia. Trục khuỷu quay nửa vòng (180°).`,
        r`Điểm chết trên (ĐCT): vị trí piston xa tâm trục khuỷu nhất. Điểm chết dưới (ĐCD): vị trí piston gần tâm trục khuỷu nhất.`,
        r`Chu trình làm việc: toàn bộ các quá trình nạp, nén, cháy – giãn nở, thải để động cơ sinh công một lần.`,
        r`Động cơ 4 kì: một chu trình gồm 4 kì, trục khuỷu quay 2 vòng. Động cơ 2 kì: một chu trình gồm 2 kì, trục khuỷu quay 1 vòng.`,
      ],
    },

    { type: "heading", text: "Động cơ 4 kì" },
    { type: "figure", svg: CYCLE, caption: "Bốn kì của động cơ xăng 4 kì. Mũi tên chỉ chiều chuyển động của piston; xupap hạ xuống là đang mở." },
    {
      type: "table",
      table: {
        head: ["Kì", "Piston", "Xupap nạp", "Xupap thải", "Điều xảy ra"],
        rows: [
          ["1. Nạp", "ĐCT → ĐCD", "Mở", "Đóng", "Thể tích xi lanh tăng, áp suất giảm, khí được hút vào xi lanh"],
          ["2. Nén", "ĐCD → ĐCT", "Đóng", "Đóng", "Khí trong xi lanh bị nén, áp suất và nhiệt độ tăng"],
          ["3. Cháy – giãn nở", "ĐCT → ĐCD", "Đóng", "Đóng", "Nhiên liệu cháy, khí cháy giãn nở đẩy piston: kì duy nhất sinh công"],
          ["4. Thải", "ĐCD → ĐCT", "Đóng", "Mở", "Piston đẩy khí đã cháy ra ngoài qua cửa thải"],
        ],
      },
    },
    {
      type: "key",
      title: "Xăng khác diesel ở đâu?",
      text: r`Kì nạp: động cơ xăng (loại dùng bộ chế hoà khí hoặc phun xăng vào đường ống nạp) nạp hoà khí gồm xăng và không khí; động cơ diesel chỉ nạp không khí. Cuối kì nén: động cơ xăng có bugi bật tia lửa điện đốt cháy hoà khí; động cơ diesel có vòi phun phun nhiên liệu cao áp, tơi sương vào không khí đã bị nén nóng, nhiên liệu tự bốc cháy.`,
    },
    {
      type: "text",
      text: r`Chỉ kì 3 sinh công. Ba kì còn lại piston được trục khuỷu kéo đi nhờ quán tính của bánh đà (và nhờ các xi lanh khác ở động cơ nhiều xi lanh). Trong động cơ thật, xupap được mở sớm và đóng muộn hơn một chút so với các điểm chết để nạp được nhiều khí và thải sạch hơn.`,
    },

    { type: "heading", text: "Động cơ 2 kì" },
    {
      type: "text",
      text: r`Động cơ xăng 2 kì cỡ nhỏ thường không có xupap. Trên thành xi lanh có ba cửa: cửa nạp, cửa quét và cửa thải; chính piston khi chạy lên xuống sẽ đóng, mở các cửa này. Hoà khí được nạp vào các-te (khoang chứa trục khuỷu) và được nén sơ bộ ở đó trước khi lên xi lanh.`,
    },
    {
      type: "list",
      items: [
        r`Kì 1 (piston từ ĐCT xuống ĐCD): khí cháy giãn nở đẩy piston, sinh công. Piston mở cửa thải trước, khí cháy thoát ra; rồi mở cửa quét, hoà khí từ các-te tràn lên xi lanh, đẩy nốt khí cháy ra ngoài (quét khí).`,
        r`Kì 2 (piston từ ĐCD lên ĐCT): piston đóng cửa quét, cửa thải, hoà khí trong xi lanh bị nén; cuối kì bugi đánh lửa. Cùng lúc, phía dưới piston, cửa nạp mở, hoà khí mới được hút vào các-te.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["So sánh", "Động cơ 4 kì", "Động cơ 2 kì"],
        rows: [
          ["Số vòng quay trục khuỷu trong 1 chu trình", "2 vòng", "1 vòng"],
          ["Số lần sinh công khi trục khuỷu quay 1 vòng (1 xi lanh)", "Nửa lần (2 vòng sinh công 1 lần)", "1 lần"],
          ["Cấu tạo", "Phức tạp hơn, có cơ cấu xupap", "Đơn giản, nhỏ gọn"],
          ["Nhiên liệu, khí thải", "Tiết kiệm hơn, ít ô nhiễm hơn", "Một phần hoà khí lọt ra cửa thải khi quét khí nên tốn nhiên liệu, ô nhiễm hơn"],
        ],
      },
    },
    {
      type: "key",
      title: "Đếm chu trình",
      text: r`Trục khuỷu quay $n$ vòng/phút. Mỗi xi lanh của động cơ 4 kì thực hiện $\dfrac{n}{2}$ chu trình mỗi phút; động cơ 2 kì thực hiện $n$ chu trình mỗi phút.`,
    },
    {
      type: "example",
      q: r`Một động cơ xăng 4 kì, 1 xi lanh, quay 3 000 vòng/phút. Mỗi giây xi lanh thực hiện bao nhiêu chu trình, piston thực hiện bao nhiêu kì? Nếu là động cơ 2 kì cùng tốc độ thì mỗi giây có bao nhiêu chu trình?`,
      steps: [
        r`Số vòng mỗi giây: $3\,000 : 60 = 50$ vòng/giây.`,
        r`Động cơ 4 kì: mỗi chu trình trục khuỷu quay 2 vòng, nên có $50 : 2 = 25$ chu trình mỗi giây.`,
        r`Mỗi chu trình có 4 kì: $25 \times 4 = 100$ kì mỗi giây (mỗi vòng quay ứng với 2 kì: $50 \times 2 = 100$).`,
        r`Động cơ 2 kì: mỗi vòng là một chu trình, nên có 50 chu trình mỗi giây.`,
        r`Kết luận: động cơ 4 kì có 25 chu trình, 100 kì mỗi giây; động cơ 2 kì cùng tốc độ có 50 chu trình mỗi giây.`,
      ],
    },
    {
      type: "example",
      q: r`Động cơ 4 kì có 4 xi lanh. Trong một chu trình, mỗi xi lanh có một kì sinh công, và các kì sinh công được xếp lệch đều nhau. Cứ trục khuỷu quay bao nhiêu độ thì có một kì sinh công?`,
      steps: [
        r`Một chu trình của động cơ 4 kì: trục khuỷu quay 2 vòng $= 720°$.`,
        r`Trong $720°$ đó có 4 kì sinh công (mỗi xi lanh một lần).`,
        r`Chia đều: $720° : 4 = 180°$.`,
        r`Kết luận: cứ trục khuỷu quay $180°$ (nửa vòng) có một kì sinh công, nên động cơ 4 xi lanh chạy đều, êm hơn động cơ 1 xi lanh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở động cơ 4 kì, trong kì nén thì`,
      options: [
        r`piston đi từ ĐCT xuống ĐCD, xupap nạp mở.`,
        r`piston đi từ ĐCD lên ĐCT, xupap thải mở.`,
        r`piston đi từ ĐCD lên ĐCT, cả hai xupap đều đóng.`,
        r`piston đi từ ĐCT xuống ĐCD, cả hai xupap đều đóng.`,
      ],
      answer: 2,
      explain: r`Kì nén: piston chạy lên, hai xupap đóng kín để khí bị nén. Piston chạy xuống với hai xupap đóng là kì cháy – giãn nở; chạy lên với xupap thải mở là kì thải.`,
    },
    {
      kind: "choice",
      q: r`Trong động cơ diesel 4 kì, nhiên liệu được phun vào xi lanh vào lúc nào?`,
      options: [
        r`Cuối kì nén.`,
        r`Đầu kì nạp, cùng với không khí.`,
        r`Giữa kì thải.`,
        r`Cuối kì cháy – giãn nở.`,
      ],
      answer: 0,
      explain: r`Động cơ diesel chỉ nạp không khí. Cuối kì nén, không khí rất nóng, vòi phun phun nhiên liệu tơi sương vào và nhiên liệu tự bốc cháy.`,
    },
    {
      kind: "choice",
      q: r`Một động cơ 4 kì quay 2 400 vòng/phút. Mỗi phút, một xi lanh thực hiện bao nhiêu chu trình?`,
      options: [r`4 800.`, r`2 400.`, r`600.`, r`1 200.`],
      answer: 3,
      steps: [
        r`Động cơ 4 kì: 1 chu trình ứng với 2 vòng quay trục khuỷu.`,
        r`Số chu trình mỗi phút: $2\,400 : 2 = 1\,200$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nhận định về nguyên lí làm việc của động cơ đốt trong.`,
      statements: [
        {
          text: r`Ở động cơ 4 kì, trục khuỷu quay 2 vòng thì hoàn thành một chu trình.`,
          answer: true,
          explain: r`4 kì, mỗi kì ứng với nửa vòng quay, nên một chu trình là 2 vòng.`,
        },
        {
          text: r`Ở động cơ 4 kì, cả bốn kì đều sinh công.`,
          answer: false,
          explain: r`Chỉ kì cháy – giãn nở sinh công. Ba kì còn lại tiêu tốn công, nhờ quán tính bánh đà mà piston vẫn chạy.`,
        },
        {
          text: r`Động cơ xăng 2 kì cỡ nhỏ dùng piston để đóng, mở cửa nạp, cửa quét và cửa thải.`,
          answer: true,
          explain: r`Loại này thường không có xupap; piston chạy lên xuống che hoặc mở các cửa trên thành xi lanh.`,
        },
        {
          text: r`Động cơ 2 kì quay 4 200 vòng/phút thực hiện 35 chu trình mỗi giây.`,
          answer: false,
          steps: [
            r`Động cơ 2 kì: mỗi vòng quay là một chu trình, nên có 4 200 chu trình mỗi phút.`,
            r`Mỗi giây: $4\,200 : 60 = 70$ chu trình, không phải 35. Phát biểu sai (35 là số của động cơ 4 kì cùng tốc độ).`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao động cơ 2 kì thường tốn nhiên liệu và gây ô nhiễm hơn động cơ 4 kì?`,
      options: [
        r`Vì động cơ 2 kì không có piston.`,
        r`Vì khi quét khí, một phần hoà khí mới lọt ra ngoài qua cửa thải.`,
        r`Vì động cơ 2 kì không có kì sinh công.`,
        r`Vì động cơ 2 kì quay chậm hơn.`,
      ],
      answer: 1,
      explain: r`Cửa quét và cửa thải cùng mở trong một khoảng thời gian, nên một phần hoà khí chưa cháy theo khí thải ra ngoài: vừa phí nhiên liệu vừa ô nhiễm.`,
    },
  ],
};
