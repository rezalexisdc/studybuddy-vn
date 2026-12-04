// Sinh học 11, chương 4 (Sinh trưởng và phát triển ở sinh vật): Sinh trưởng và phát triển ở động vật.
const r = String.raw;

const sdDvMeta = `<svg viewBox="0 0 400 222" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="sdva" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="200" y="16">Biến thái hoàn toàn (bướm, ruồi, muỗi)</text><text x="200" y="130">Biến thái không hoàn toàn (châu chấu, gián)</text></g>
<g fill="none" stroke-width="1.2">
<rect x="10" y="26" width="80" height="38" rx="6"/><rect x="110" y="26" width="80" height="38" rx="6"/><rect x="210" y="26" width="80" height="38" rx="6"/><rect x="310" y="26" width="80" height="38" rx="6"/>
<rect x="10" y="140" width="80" height="38" rx="6"/><rect x="110" y="140" width="80" height="38" rx="6"/><rect x="210" y="140" width="80" height="38" rx="6"/>
</g>
<g stroke-width="1.3" marker-end="url(#sdva)">
<line x1="90" y1="45" x2="109" y2="45"/><line x1="190" y1="45" x2="209" y2="45"/><line x1="290" y1="45" x2="309" y2="45"/>
<line x1="90" y1="159" x2="109" y2="159"/><line x1="190" y1="159" x2="209" y2="159"/>
</g>
<g stroke="none" text-anchor="middle" font-size="11">
<text x="50" y="49">Trứng</text>
<text x="150" y="42">Ấu trùng</text><text x="150" y="56">(sâu)</text>
<text x="250" y="49">Nhộng</text>
<text x="350" y="42">Trưởng thành</text><text x="350" y="56">(bướm)</text>
<text x="50" y="163">Trứng</text>
<text x="150" y="156">Ấu trùng</text><text x="150" y="170">(con non)</text>
<text x="250" y="156">Trưởng thành</text><text x="250" y="170">(châu chấu)</text>
</g>
<g stroke="none" text-anchor="middle" font-size="11">
<text x="200" y="84">Ấu trùng có hình dạng, cấu tạo, sinh lí khác hẳn con trưởng thành;</text>
<text x="200" y="98">phải qua giai đoạn nhộng để biến đổi thành con trưởng thành.</text>
<text x="200" y="198">Ấu trùng gần giống con trưởng thành nhưng chưa có cánh,</text>
<text x="200" y="212">lớn lên qua nhiều lần lột xác; không có giai đoạn nhộng.</text>
</g>
</svg>`;

const sdDvGrowth = `<svg viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke-width="1.2"><line x1="50" y1="24" x2="50" y2="200"/><line x1="50" y1="200" x2="385" y2="200"/></g>
<g stroke-width="0.6" opacity="0.35"><line x1="50" y1="166" x2="385" y2="166"/><line x1="50" y1="132" x2="385" y2="132"/><line x1="50" y1="98" x2="385" y2="98"/><line x1="50" y1="64" x2="385" y2="64"/><line x1="50" y1="30" x2="385" y2="30"/></g>
<g fill="none" stroke-width="2.2">
<path d="M55.0 43.6 C56.9 52.7 61.8 83.3 66.5 98.0 C71.2 112.7 77.5 124.1 83.0 132.0 C88.5 139.9 91.2 141.6 99.5 145.6 C107.8 149.6 118.8 153.0 132.5 155.8 C146.2 158.6 173.8 161.5 182.0 162.6"/>
<path d="M182.0 162.6 C190.2 163.4 215.0 171.9 231.5 167.4 C248.0 162.8 267.2 134.5 281.0 135.4 C294.8 136.3 303.0 163.2 314.0 172.8 C325.0 182.4 337.4 188.7 347.0 193.2 C356.6 197.7 367.6 198.9 371.8 200.0"/>
<path d="M182.0 162.6 C187.5 163.2 204.0 168.8 215.0 166.0 C226.0 163.2 237.0 143.3 248.0 145.6 C259.0 147.9 270.0 171.4 281.0 179.6 C292.0 187.8 304.4 191.2 314.0 194.6 C323.6 198.0 334.6 199.1 338.8 200.0" stroke-dasharray="6 4"/>
</g>
<g stroke="none">
<g text-anchor="end" font-size="11"><text x="44" y="204">0</text><text x="44" y="170">5</text><text x="44" y="136">10</text><text x="44" y="102">15</text><text x="44" y="68">20</text><text x="44" y="34">25</text></g>
<g text-anchor="middle" font-size="11"><text x="50" y="216">0</text><text x="132.5" y="216">5</text><text x="215" y="216">10</text><text x="297.5" y="216">15</text><text x="380" y="216">20</text></g>
<text x="218" y="232" text-anchor="middle">Tuổi (năm)</text>
<text x="14" y="115" text-anchor="middle" transform="rotate(-90 14 115)">Tăng chiều cao (cm/năm)</text>
<text x="74" y="50">Năm đầu đời</text>
<text x="236" y="138" text-anchor="end">Nữ</text>
<text x="281" y="126" text-anchor="middle">Nam</text>
</g>
</svg>`;

export default {
  title: "Sinh trưởng và phát triển ở động vật",
  goals: [
    r`Phân biệt được phát triển không qua biến thái, qua biến thái hoàn toàn và qua biến thái không hoàn toàn, kèm ví dụ.`,
    r`Mô tả được các giai đoạn phát triển của động vật và của con người.`,
    r`Tính được tốc độ sinh trưởng từ số liệu và đọc được đường cong sinh trưởng của người.`,
  ],
  blocks: [
    { type: "heading", text: "Đặc điểm sinh trưởng ở động vật" },
    {
      type: "text",
      text: r`Khác với thực vật, phần lớn động vật sinh trưởng có giới hạn: khi trưởng thành cơ thể gần như ngừng lớn. Động vật lớn lên ở mọi phần của cơ thể chứ không chỉ ở một số vị trí như mô phân sinh. Kích thước tối đa của mỗi loài do di truyền quy định.`,
    },
    {
      type: "text",
      text: r`Quá trình phát triển gồm hai giai đoạn. Giai đoạn phôi: hợp tử phân chia nhiều lần, các tế bào phân hoá thành các lớp mô rồi tạo thành các cơ quan. Giai đoạn hậu phôi: từ khi con non nở ra hoặc được sinh ra đến khi trưởng thành và già đi.`,
    },
    { type: "heading", text: "Ba kiểu phát triển" },
    {
      type: "table",
      table: {
        head: ["Kiểu phát triển", "Đặc điểm", "Ví dụ"],
        rows: [
          ["Không qua biến thái", "Con non có hình dạng, cấu tạo, sinh lí tương tự con trưởng thành, chỉ lớn dần lên", "Người, thú, chim, bò sát, nhiều loài cá"],
          ["Biến thái hoàn toàn", "Ấu trùng khác hẳn con trưởng thành; trải qua biến đổi lớn (ở côn trùng có giai đoạn nhộng)", "Bướm, ruồi, muỗi, ong; ếch, nhái (nòng nọc thành ếch)"],
          ["Biến thái không hoàn toàn", "Ấu trùng gần giống con trưởng thành, lột xác nhiều lần, không có nhộng", "Châu chấu, cào cào, gián, ve sầu"],
        ],
      },
    },
    {
      type: "figure",
      svg: sdDvMeta,
      caption: r`Hai kiểu biến thái ở côn trùng.`,
    },
    {
      type: "key",
      title: "Vì sao côn trùng phải lột xác",
      text: r`Côn trùng có bộ xương ngoài bằng kitin cứng, không lớn lên được. Để tăng kích thước, ấu trùng phải lột bỏ lớp vỏ cũ; trong lúc lớp vỏ mới còn mềm, cơ thể lớn nhanh. Vì thế kích thước côn trùng tăng theo từng bậc, mỗi bậc ứng với một lần lột xác.`,
    },
    {
      type: "text",
      text: r`Biến thái có lợi cho loài: ở biến thái hoàn toàn, ấu trùng và con trưởng thành thường sống ở môi trường khác nhau, ăn thức ăn khác nhau (sâu ăn lá, bướm hút mật; nòng nọc ở nước, ếch lên cạn), nên không tranh giành thức ăn và nơi ở với nhau.`,
    },
    {
      type: "example",
      q: r`Xếp các loài sau vào ba kiểu phát triển: muỗi, gà, châu chấu, ếch, ong mật, ve sầu, mèo.`,
      steps: [
        r`Muỗi: ấu trùng (bọ gậy) sống trong nước, qua nhộng (cung quăng) rồi thành muỗi: biến thái hoàn toàn.`,
        r`Ong mật: ấu trùng dạng sâu, qua nhộng: biến thái hoàn toàn. Ếch: nòng nọc có đuôi, thở bằng mang, khác hẳn ếch: biến thái hoàn toàn.`,
        r`Châu chấu, ve sầu: con non gần giống con trưởng thành, lột xác nhiều lần, không có nhộng: biến thái không hoàn toàn.`,
        r`Gà, mèo: con non giống con trưởng thành: không qua biến thái.`,
        r`Vậy: hoàn toàn gồm muỗi, ong mật, ếch; không hoàn toàn gồm châu chấu, ve sầu; không biến thái gồm gà, mèo.`,
      ],
    },
    { type: "heading", text: "Các giai đoạn phát triển ở người" },
    {
      type: "list",
      items: [
        r`Giai đoạn trước sinh (khoảng 38 - 40 tuần trong tử cung): phôi rồi thai. Các cơ quan hình thành chủ yếu trong 8 tuần đầu, nên đây là lúc phôi dễ bị tổn thương nhất bởi rượu, thuốc lá, thuốc, virus.`,
        r`Giai đoạn sau sinh: sơ sinh, trẻ nhỏ, thiếu niên, dậy thì, trưởng thành, già.`,
        r`Người lớn nhanh nhất trong năm đầu đời và ở tuổi dậy thì. Nữ thường dậy thì sớm hơn nam khoảng 2 năm, nên có giai đoạn bạn nữ cao hơn bạn nam cùng tuổi.`,
        r`Khi các đĩa sụn ở đầu xương dài đã hoá xương hết (vào cuối tuổi dậy thì, ở nữ sớm hơn nam vài năm), xương không dài thêm, chiều cao gần như cố định.`,
      ],
    },
    {
      type: "figure",
      svg: sdDvGrowth,
      caption: r`Tốc độ tăng chiều cao theo tuổi ở nam (nét liền) và nữ (nét đứt), đường cong minh hoạ. Hai thời kì lớn nhanh: năm đầu đời và tuổi dậy thì (nữ sớm hơn nam).`,
    },
    {
      type: "example",
      q: r`Chiều cao của một bạn nam đo vào ngày sinh nhật hằng năm: 12 tuổi: 148 cm; 13 tuổi: 155 cm; 14 tuổi: 164 cm; 15 tuổi: 171 cm; 16 tuổi: 175 cm. Tính tốc độ tăng chiều cao mỗi năm và cho biết bạn lớn nhanh nhất khi nào.`,
      steps: [
        r`Từ 12 đến 13 tuổi: $155 - 148 = 7$ cm/năm.`,
        r`Từ 13 đến 14 tuổi: $164 - 155 = 9$ cm/năm.`,
        r`Từ 14 đến 15 tuổi: $171 - 164 = 7$ cm/năm. Từ 15 đến 16 tuổi: $175 - 171 = 4$ cm/năm.`,
        r`Tốc độ tăng rồi giảm, cao nhất 9 cm/năm: đó là đỉnh tăng trưởng tuổi dậy thì.`,
        r`Vậy bạn lớn nhanh nhất trong khoảng 13 - 14 tuổi; sau 15 tuổi tốc độ giảm rõ.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Ếch phát triển qua biến thái hoàn toàn (theo cách phân loại trong sách giáo khoa), dù không có giai đoạn nhộng như côn trùng.`,
        r`"Biến thái không hoàn toàn" vẫn có lột xác nhiều lần; điểm khác là không có nhộng và con non gần giống con trưởng thành.`,
        r`Chiều cao lớn nhất không có nghĩa là tốc độ lớn nhất: đường chiều cao luôn đi lên, còn đường tốc độ có đỉnh rồi giảm.`,
        r`Tốc độ trung bình trong nhiều năm bằng (chiều cao cuối $-$ chiều cao đầu) chia cho số năm, không phải trung bình cộng của các chiều cao.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Loài nào sau đây phát triển qua biến thái không hoàn toàn?`,
      options: [r`Bướm cải.`, r`Ruồi giấm.`, r`Châu chấu.`, r`Ếch đồng.`],
      answer: 2,
      explain: r`Châu chấu non gần giống con trưởng thành, lột xác nhiều lần, không có nhộng. Bướm, ruồi, ếch đều biến thái hoàn toàn.`,
    },
    {
      kind: "choice",
      q: r`Ấu trùng côn trùng phải lột xác nhiều lần trong quá trình lớn lên vì`,
      options: [
        r`lớp vỏ cũ bị vi khuẩn phân huỷ.`,
        r`bộ xương ngoài bằng kitin cứng không lớn theo cơ thể.`,
        r`cần thay vỏ để đổi màu ngụy trang.`,
        r`lột xác giúp côn trùng sinh sản.`,
      ],
      answer: 1,
      explain: r`Bộ xương ngoài kitin cứng, không giãn được. Ấu trùng phải lột bỏ lớp cũ để cơ thể lớn thêm trước khi lớp vỏ mới cứng lại.`,
    },
    {
      kind: "tf",
      q: r`Theo dõi khối lượng (g) của ấu trùng một loài côn trùng: ngày 0: 0,5; ngày 4: 1,5; ngày 8: 4,5; ngày 12: 10,5; ngày 16: 12,0 (ngày 16 ấu trùng ngừng ăn, hoá nhộng).`,
      statements: [
        {
          text: r`Khối lượng ấu trùng tăng nhanh nhất trong khoảng ngày 8 - 12.`,
          answer: true,
          steps: [
            r`Ngày 0 - 4: tăng $1{,}0$ g; ngày 4 - 8: tăng $3{,}0$ g.`,
            r`Ngày 8 - 12: tăng $6{,}0$ g; ngày 12 - 16: tăng $1{,}5$ g.`,
            r`Lớn nhất là ngày 8 - 12.`,
          ],
        },
        {
          text: r`Tốc độ tăng khối lượng trung bình cả 16 ngày là $0{,}75$ g/ngày.`,
          answer: false,
          explain: r`$(12{,}0 - 0{,}5) : 16 = 11{,}5 : 16 \approx 0{,}72$ g/ngày, không phải $0{,}75$.`,
        },
        {
          text: r`Loài này phát triển qua biến thái hoàn toàn.`,
          answer: true,
          explain: r`Ấu trùng hoá nhộng: có giai đoạn nhộng là dấu hiệu của biến thái hoàn toàn.`,
        },
        {
          text: r`Trong giai đoạn nhộng, khối lượng côn trùng tăng nhanh vì nhộng ăn rất nhiều.`,
          answer: false,
          explain: r`Nhộng không ăn. Ở giai đoạn này cơ thể được tái tổ chức để thành con trưởng thành, khối lượng không tăng mà thường giảm nhẹ.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một bạn nữ cao 138,5 cm lúc 11 tuổi và 153,7 cm lúc 13 tuổi. Tốc độ tăng chiều cao trung bình của bạn trong giai đoạn này là bao nhiêu cm/năm? (Làm tròn đến một chữ số thập phân.)`,
      answer: "7,6",
      steps: [
        r`Chiều cao tăng thêm: $153{,}7 - 138{,}5 = 15{,}2$ cm.`,
        r`Thời gian: $13 - 11 = 2$ năm.`,
        r`Tốc độ trung bình $= 15{,}2 : 2 = 7{,}6$ cm/năm.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một phụ nữ mang thai hút thuốc và uống rượu trong 2 tháng đầu thai kì. Nguy cơ dị tật bẩm sinh ở con cao nhất vì giai đoạn này`,
      options: [
        r`thai đã có đủ cơ quan, chỉ còn lớn lên về kích thước.`,
        r`nhau thai chặn hoàn toàn các chất độc.`,
        r`thai nhi không cần chất dinh dưỡng từ mẹ.`,
        r`là lúc các cơ quan của phôi đang hình thành.`,
      ],
      answer: 3,
      explain: r`Trong khoảng 8 tuần đầu, tế bào phôi phân hoá mạnh để tạo các cơ quan. Chất độc tác động lúc này dễ làm cơ quan hình thành sai, gây dị tật.`,
    },
  ],
};
