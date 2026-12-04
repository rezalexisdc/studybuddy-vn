// Công nghệ 12 (Công nghiệp), chương 2: Các phương pháp sản xuất điện năng.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const STEAM = r`<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sxd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="30" width="76" height="50" rx="8"/><rect x="96" y="30" width="76" height="50" rx="8"/><rect x="188" y="30" width="76" height="50" rx="8"/><rect x="280" y="30" width="76" height="50" rx="8"/><path d="M80 55 H93" marker-end="url(#sxd-arrow)"/><path d="M172 55 H185" marker-end="url(#sxd-arrow)"/><path d="M264 55 H277" marker-end="url(#sxd-arrow)"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="42" y="52">Nguồn nhiệt</text><text x="42" y="67" font-size="10">than, khí, hạt nhân</text><text x="134" y="52">Lò hơi</text><text x="134" y="67" font-size="10">nước thành hơi</text><text x="226" y="52">Tua bin</text><text x="226" y="67" font-size="10">hơi làm quay</text><text x="318" y="52">Máy phát</text><text x="318" y="67" font-size="10">sinh ra điện</text><text x="180" y="106" font-size="11">Nhiệt năng → cơ năng → điện năng</text></g></svg>`;

export default {
  title: "Các phương pháp sản xuất điện năng",
  goals: [
    r`Trình bày được nguyên lí của nhiệt điện, thuỷ điện, điện hạt nhân, điện gió và điện mặt trời.`,
    r`So sánh được ưu điểm, nhược điểm của các phương pháp sản xuất điện.`,
    r`Tính được công suất, điện năng trong một số trường hợp đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Điểm chung: biến năng lượng khác thành điện" },
    {
      type: "text",
      text: r`Phần lớn nhà máy điện dùng máy phát điện: một bộ phận quay (rôto) trong từ trường làm sinh ra dòng điện. Khác nhau ở chỗ cái gì làm quay máy phát: hơi nước, dòng nước hay sức gió. Riêng pin mặt trời thì không cần máy phát, nó biến ánh sáng thành điện trực tiếp.`,
    },
    { type: "heading", text: "1. Nhiệt điện" },
    {
      type: "text",
      text: r`Nhà máy nhiệt điện đốt than, dầu hoặc khí để đun nước trong lò hơi thành hơi nước nóng, áp suất cao. Hơi phun vào tua bin làm tua bin quay, kéo máy phát điện quay. Hơi sau tua bin được làm mát, ngưng lại thành nước và bơm trở lại lò hơi. Nhà máy điện khí còn có loại dùng khí cháy đẩy trực tiếp tua bin khí.`,
    },
    { type: "figure", svg: STEAM, caption: "Nguyên lí chung của nhiệt điện và điện hạt nhân." },
    { type: "heading", text: "2. Điện hạt nhân" },
    {
      type: "text",
      text: r`Nguyên lí giống nhiệt điện, chỉ khác nguồn nhiệt: nhiệt sinh ra từ phản ứng phân hạch hạt nhân (thường của uranium) trong lò phản ứng. Nhiệt này đun nước thành hơi để quay tua bin và máy phát. Một lượng nhỏ nhiên liệu cho rất nhiều năng lượng. Việt Nam hiện chưa có nhà máy điện hạt nhân nào đi vào vận hành.`,
    },
    { type: "heading", text: "3. Thuỷ điện" },
    {
      type: "text",
      text: r`Đập ngăn sông tạo hồ chứa, nâng mực nước lên cao. Nước từ hồ chảy qua đường ống xuống thấp, thế năng của nước biến thành động năng làm quay tua bin nước, kéo máy phát điện. Nước càng nhiều và chênh lệch độ cao càng lớn thì công suất càng lớn.`,
    },
    {
      type: "key",
      title: "Công suất nhà máy thuỷ điện",
      text: r`$P = \eta \cdot \rho \cdot g \cdot Q \cdot h$, với $\rho = 1\,000$ kg/m³ (khối lượng riêng của nước), $g \approx 9{,}8$ m/s², $Q$ là lưu lượng nước (m³/s), $h$ là chiều cao cột nước (m), $\eta$ là hiệu suất. $P$ tính bằng W.`,
    },
    { type: "heading", text: "4. Điện gió và 5. Điện mặt trời" },
    {
      type: "list",
      items: [
        r`Điện gió: gió làm quay cánh quạt của tua bin gió; trục cánh quạt qua hộp số (ở nhiều loại) làm quay máy phát. Động năng của gió biến thành điện năng.`,
        r`Điện mặt trời: tấm pin quang điện làm từ chất bán dẫn (thường là silicon) biến quang năng thành điện một chiều. Bộ nghịch lưu (inverter) đổi điện một chiều thành xoay chiều để hoà lưới hoặc dùng trong nhà.`,
      ],
    },
    { type: "heading", text: "So sánh ưu, nhược điểm" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Ưu điểm", "Nhược điểm"],
        rows: [
          ["Nhiệt điện", "Chủ động, ổn định, không phụ thuộc thời tiết.", "Tốn nhiên liệu không tái tạo; thải carbon dioxide, bụi, khí độc."],
          ["Thuỷ điện", "Không đốt nhiên liệu, giá điện rẻ; hồ chứa giúp điều tiết lũ, cấp nước.", "Vốn xây dựng lớn; làm ngập đất, rừng, ảnh hưởng hệ sinh thái sông; phụ thuộc lượng mưa."],
          ["Điện hạt nhân", "Công suất lớn, ổn định; hầu như không thải carbon dioxide khi vận hành.", "Vốn rất lớn; có chất thải phóng xạ; sự cố có thể rất nghiêm trọng."],
          ["Điện gió", "Năng lượng tái tạo, không phát thải khi vận hành.", "Phụ thuộc sức gió, công suất lên xuống thất thường; có tiếng ồn."],
          ["Điện mặt trời", "Năng lượng tái tạo, lắp được trên mái nhà, ít bảo dưỡng.", "Chỉ phát điện ban ngày, giảm khi trời mây; cần nhiều diện tích."],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Nhiệt điện và điện hạt nhân: nhiệt → hơi → tua bin → máy phát. Thuỷ điện: thế năng nước → tua bin → máy phát. Điện gió: động năng gió → cánh quạt → máy phát. Điện mặt trời: quang năng → điện một chiều trực tiếp. Gió và mặt trời là nguồn tái tạo nhưng không ổn định.`,
    },
    {
      type: "example",
      q: r`Một nhà máy thuỷ điện nhỏ có lưu lượng nước qua tua bin $Q = 10$ m³/s, chiều cao cột nước $h = 50$ m, hiệu suất $\eta = 80\%$. Lấy $g = 9{,}8$ m/s². Tính công suất điện của nhà máy.`,
      steps: [
        r`Công thức: $P = \eta \cdot \rho \cdot g \cdot Q \cdot h$.`,
        r`Thay số: $P = 0{,}8 \times 1\,000 \times 9{,}8 \times 10 \times 50$.`,
        r`$P = 3\,920\,000$ W.`,
        r`Kết luận: công suất khoảng $3{,}92$ MW.`,
      ],
    },
    {
      type: "example",
      q: r`Một gia đình lắp 10 tấm pin mặt trời, mỗi tấm có công suất 400 W. Giả sử trung bình mỗi ngày hệ thống phát được tương đương 4 giờ ở công suất tối đa. Tính điện năng hệ thống tạo ra trong một ngày và trong 30 ngày.`,
      steps: [
        r`Công suất cả hệ thống: $10 \times 400 = 4\,000$ W $= 4$ kW.`,
        r`Điện năng một ngày: $A = P\,t = 4 \times 4 = 16$ kWh.`,
        r`Điện năng 30 ngày: $16 \times 30 = 480$ kWh.`,
        r`Kết luận: 16 kWh mỗi ngày, 480 kWh trong 30 ngày.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong nhà máy thuỷ điện, dạng năng lượng nào được biến đổi thành điện năng?`,
      options: [r`Nhiệt năng của than.`, r`Quang năng.`, r`Thế năng của nước trên cao.`, r`Năng lượng phân hạch hạt nhân.`],
      answer: 2,
      explain: r`Nước tích ở hồ chứa trên cao có thế năng. Khi chảy xuống, thế năng thành động năng làm quay tua bin và máy phát.`,
    },
    {
      kind: "choice",
      q: r`Điểm giống nhau giữa nhà máy nhiệt điện than và nhà máy điện hạt nhân là`,
      options: [
        r`đều dùng hơi nước làm quay tua bin.`,
        r`đều không tạo ra chất thải.`,
        r`đều dùng tấm pin quang điện.`,
        r`đều cần đập ngăn sông.`,
      ],
      answer: 0,
      explain: r`Cả hai đều dùng nhiệt (từ đốt than hoặc từ phân hạch hạt nhân) để đun nước thành hơi, hơi làm quay tua bin, tua bin kéo máy phát.`,
    },
    {
      kind: "choice",
      q: r`Nhược điểm chính của điện gió và điện mặt trời là`,
      options: [
        r`thải nhiều carbon dioxide khi vận hành.`,
        r`tạo ra chất thải phóng xạ.`,
        r`phải nhập khẩu nhiều than.`,
        r`công suất phụ thuộc thời tiết nên không ổn định.`,
      ],
      answer: 3,
      explain: r`Gió lúc mạnh lúc yếu, mặt trời chỉ có ban ngày và bị mây che, nên công suất phát lên xuống thất thường. Khi vận hành, hai nguồn này không thải carbon dioxide.`,
    },
    {
      kind: "choice",
      q: r`Một tua bin gió có công suất trung bình 2 MW, chạy liên tục 24 giờ. Điện năng tua bin phát ra trong ngày là`,
      options: [r`12 MWh.`, r`48 MWh.`, r`26 MWh.`, r`4,8 MWh.`],
      answer: 1,
      steps: [r`$A = P\,t$.`, r`$A = 2 \times 24 = 48$ MWh.`, r`Vậy tua bin phát 48 MWh trong một ngày.`],
    },
    {
      kind: "tf",
      q: r`Xét các phương pháp sản xuất điện năng.`,
      statements: [
        {
          text: r`Tấm pin mặt trời tạo ra dòng điện xoay chiều, nên có thể nối thẳng vào ổ cắm trong nhà.`,
          answer: false,
          explain: r`Pin mặt trời tạo ra điện một chiều. Phải có bộ nghịch lưu (inverter) đổi sang điện xoay chiều mới dùng được cho đồ điện trong nhà hoặc hoà lưới.`,
        },
        {
          text: r`Hồ chứa của nhà máy thuỷ điện có thể giúp điều tiết lũ cho vùng hạ du.`,
          answer: true,
          explain: r`Hồ chứa giữ bớt nước trong mùa lũ và xả dần, đồng thời có thể cấp nước tưới trong mùa khô.`,
        },
        {
          text: r`Một nhà máy thuỷ điện có $Q = 20$ m³/s, $h = 30$ m, hiệu suất 90%, lấy $g = 9{,}8$ m/s², thì có công suất khoảng 5,29 MW.`,
          answer: true,
          steps: [
            r`$P = \eta \cdot \rho \cdot g \cdot Q \cdot h = 0{,}9 \times 1\,000 \times 9{,}8 \times 20 \times 30$.`,
            r`$P = 5\,292\,000$ W $\approx 5{,}29$ MW.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nhiệt điện than là nguồn điện sạch vì không thải khí gây hiệu ứng nhà kính.`,
          answer: false,
          explain: r`Đốt than thải ra nhiều carbon dioxide (khí gây hiệu ứng nhà kính), cùng bụi và các khí độc. Đây là nhược điểm lớn của nhiệt điện than.`,
        },
      ],
    },
  ],
};
