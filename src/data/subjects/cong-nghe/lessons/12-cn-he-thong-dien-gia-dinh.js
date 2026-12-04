// Công nghệ 12 (Công nghiệp), chương 3: Cấu trúc hệ thống điện trong gia đình.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const HOME = r`<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg"><defs><marker id="htgd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="90" width="62" height="40" rx="6"/><rect x="84" y="90" width="62" height="40" rx="6"/><rect x="164" y="90" width="52" height="40" rx="6"/><path d="M66 110 H81" marker-end="url(#htgd-arrow)"/><path d="M146 110 H161" marker-end="url(#htgd-arrow)"/><path d="M216 110 H232 M232 30 V200"/><path d="M232 30 H252 M232 85 H252 M232 140 H252 M232 200 H252"/><rect x="252" y="16" width="104" height="28" rx="6"/><rect x="252" y="71" width="104" height="28" rx="6"/><rect x="252" y="126" width="104" height="28" rx="6"/><rect x="252" y="186" width="104" height="28" rx="6"/></g><g fill="currentColor" font-size="11" text-anchor="middle"><text x="35" y="108">Lưới</text><text x="35" y="122">220 V</text><text x="115" y="108">Công tơ</text><text x="115" y="122">điện</text><text x="190" y="108">CB</text><text x="190" y="122">tổng</text><text x="304" y="34">CB nhánh: chiếu sáng</text><text x="304" y="89">CB nhánh: ổ cắm</text><text x="304" y="144">CB nhánh: điều hoà</text><text x="304" y="204">CB nhánh: nóng lạnh</text><text x="190" y="160" font-size="10">(có thể kèm</text><text x="190" y="173" font-size="10">chống giật)</text></g></svg>`;

export default {
  title: "Cấu trúc hệ thống điện trong gia đình",
  goals: [
    r`Kể được các phần chính của hệ thống điện gia đình: nguồn, công tơ, aptomat tổng, mạch nhánh, thiết bị điều khiển và tải.`,
    r`Giải thích được vì sao phải chia hệ thống thành nhiều mạch nhánh.`,
    r`Tính được dòng điện của từng mạch nhánh và của mạch chính.`,
  ],
  blocks: [
    { type: "heading", text: "Từ cột điện vào đến bóng đèn" },
    {
      type: "text",
      text: r`Điện từ lưới hạ áp đi vào nhà qua hai dây: dây pha và dây trung tính, điện áp 220 V. Sau công tơ, điện đi qua tủ (hoặc bảng) điện gia đình, rồi chia ra nhiều mạch nhỏ đến từng phòng, từng thiết bị lớn.`,
    },
    { type: "figure", svg: HOME, caption: "Sơ đồ khối hệ thống điện gia đình. CB là aptomat (cầu dao tự động)." },
    {
      type: "key",
      title: "Các phần của hệ thống điện gia đình",
      text: r`Nguồn điện (dây từ lưới hạ áp) → công tơ điện (đo điện năng) → aptomat tổng (đóng cắt, bảo vệ cả nhà) → các mạch nhánh, mỗi mạch có aptomat nhánh → thiết bị điều khiển (công tắc) và ổ cắm → đồ dùng điện (tải). Dây dẫn nối tất cả các phần với nhau.`,
    },
    {
      type: "list",
      items: [
        r`Mạch chính: từ công tơ qua aptomat tổng đến tủ điện, mang dòng điện của cả nhà, nên dùng dây lớn nhất.`,
        r`Mạch nhánh: tách theo khu vực (tầng, phòng) hoặc theo chức năng (chiếu sáng, ổ cắm). Thiết bị công suất lớn như điều hoà, bình nóng lạnh, bếp từ nên có mạch riêng.`,
        r`Thiết bị chống giật (RCD, ELCB hoặc RCBO) phát hiện dòng điện rò và cắt điện nhanh, có thể đặt ở mạch tổng hoặc ở các mạch nhánh dễ rò điện như phòng tắm, bếp.`,
        r`Dây tiếp đất (dây PE): nối vỏ kim loại của thiết bị (máy giặt, bình nóng lạnh, tủ lạnh) với cọc tiếp đất để bảo vệ người khi có rò điện.`,
      ],
    },
    { type: "heading", text: "Những nguyên tắc quan trọng" },
    {
      type: "list",
      items: [
        r`Các đồ dùng điện được mắc song song với nhau, nên đều nhận 220 V và có thể bật, tắt riêng.`,
        r`Công tắc, cầu chì phải lắp trên dây pha. Khi tắt công tắc, đèn mất điện hoàn toàn, thay bóng an toàn hơn.`,
        r`Dòng điện mạch chính bằng tổng dòng điện các mạch nhánh đang dùng.`,
        r`Chia nhiều mạch nhánh thì khi một nhánh có sự cố, chỉ nhánh đó bị cắt, phần còn lại của nhà vẫn có điện, dễ tìm chỗ hỏng.`,
      ],
    },
    {
      type: "example",
      q: r`Một gia đình có bốn mạch nhánh, khi dùng đồng thời: chiếu sáng 300 W, ổ cắm 1 500 W, điều hoà 1 200 W, bình nóng lạnh 2 500 W. Điện áp 220 V, coi hệ số công suất bằng 1. Tính dòng điện mỗi nhánh và dòng điện mạch chính.`,
      steps: [
        r`Dùng $I = P : U$ cho từng nhánh.`,
        r`Chiếu sáng: $300 : 220 \approx 1{,}36$ A. Ổ cắm: $1\,500 : 220 \approx 6{,}82$ A.`,
        r`Điều hoà: $1\,200 : 220 \approx 5{,}45$ A. Nóng lạnh: $2\,500 : 220 \approx 11{,}36$ A.`,
        r`Tổng công suất: $300 + 1\,500 + 1\,200 + 2\,500 = 5\,500$ W. Dòng mạch chính: $5\,500 : 220 = 25$ A.`,
        r`Kết luận: mạch chính mang 25 A, bằng tổng dòng các nhánh. Bình nóng lạnh là nhánh có dòng lớn nhất.`,
      ],
    },
    {
      type: "example",
      q: r`Tối qua, nhà Hà đang dùng bình nóng lạnh thì aptomat nhánh nóng lạnh nhảy, trong khi đèn và ổ cắm vẫn có điện. Hãy giải thích.`,
      steps: [
        r`Bình nóng lạnh có mạch nhánh riêng, với aptomat nhánh riêng.`,
        r`Aptomat nhánh này nhảy nghĩa là mạch nóng lạnh có sự cố: quá tải, ngắn mạch, hoặc rò điện (nếu là loại có chống giật).`,
        r`Các nhánh khác có aptomat riêng và không có sự cố, nên vẫn có điện.`,
        r`Kết luận: nhờ chia mạch nhánh, sự cố chỉ cắt điện phần hỏng. Cần kiểm tra bình nóng lạnh trước khi bật lại.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ thống điện gia đình, thiết bị dùng để đo điện năng tiêu thụ là`,
      options: [r`aptomat tổng.`, r`công tắc.`, r`ổ cắm.`, r`công tơ điện.`],
      answer: 3,
      explain: r`Công tơ điện đo điện năng tiêu thụ (đơn vị kWh) để tính tiền điện. Aptomat đóng cắt và bảo vệ; công tắc điều khiển; ổ cắm lấy điện cho đồ dùng.`,
    },
    {
      kind: "choice",
      q: r`Vì sao điều hoà và bình nóng lạnh nên có mạch nhánh riêng?`,
      options: [
        r`Vì chúng dùng điện một chiều.`,
        r`Vì chúng có công suất lớn, cần dây và aptomat phù hợp, và khi hỏng không làm mất điện cả nhà.`,
        r`Vì chúng cần điện áp 380 V.`,
        r`Vì chúng không cần dây trung tính.`,
      ],
      answer: 1,
      explain: r`Thiết bị công suất lớn có dòng điện lớn, nên cần dây dẫn và aptomat chọn riêng. Mạch riêng cũng giúp sự cố của thiết bị chỉ cắt nhánh đó.`,
    },
    {
      kind: "choice",
      q: r`Một nhà dùng đồng thời các nhánh có tổng công suất 3 300 W ở điện áp 220 V (hệ số công suất bằng 1). Dòng điện mạch chính là`,
      options: [r`15 A.`, r`1,5 A.`, r`8,7 A.`, r`150 A.`],
      answer: 0,
      steps: [r`$I = P : U$.`, r`$I = 3\,300 : 220 = 15$ A.`, r`Vậy dòng mạch chính là 15 A.`],
    },
    {
      kind: "tf",
      q: r`Xét cấu trúc và nguyên tắc lắp đặt hệ thống điện gia đình.`,
      statements: [
        {
          text: r`Các đồ dùng điện trong nhà được mắc nối tiếp với nhau.`,
          answer: false,
          explain: r`Đồ dùng điện được mắc song song để đều nhận 220 V và bật, tắt riêng được. Mắc nối tiếp thì tắt một cái là tắt hết.`,
        },
        {
          text: r`Công tắc phải được lắp trên dây pha.`,
          answer: true,
          explain: r`Lắp trên dây pha thì khi tắt công tắc, thiết bị không còn điện, sửa chữa và thay bóng an toàn.`,
        },
        {
          text: r`Dòng điện qua aptomat tổng bằng tổng dòng điện của các mạch nhánh đang dùng.`,
          answer: true,
          explain: r`Các mạch nhánh mắc song song sau aptomat tổng, nên dòng mạch chính bằng tổng dòng các nhánh.`,
        },
        {
          text: r`Vỏ kim loại của máy giặt không cần nối với dây tiếp đất nếu nhà đã có aptomat tổng.`,
          answer: false,
          explain: r`Aptomat tổng chủ yếu bảo vệ quá tải và ngắn mạch. Nối đất vỏ máy giúp dòng rò đi xuống đất và giảm nguy cơ điện giật, nên vẫn cần dây tiếp đất.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thứ tự đúng của các phần trong hệ thống điện gia đình, tính từ lưới vào là`,
      options: [
        r`aptomat nhánh → công tơ → aptomat tổng → tải.`,
        r`aptomat tổng → tải → công tơ → aptomat nhánh.`,
        r`công tơ → aptomat tổng → aptomat nhánh → tải.`,
        r`tải → công tơ → aptomat nhánh → aptomat tổng.`,
      ],
      answer: 2,
      explain: r`Điện từ lưới qua công tơ, rồi aptomat tổng, chia ra các aptomat nhánh, cuối cùng đến công tắc, ổ cắm và đồ dùng điện.`,
    },
  ],
};
