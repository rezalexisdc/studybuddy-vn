// Công nghệ 12 (Công nghiệp), chương 2: Mạng điện sản xuất quy mô nhỏ.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const TREE = r`<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sxn-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="110" y="4" width="140" height="36" rx="8"/><rect x="110" y="64" width="140" height="36" rx="8"/><rect x="20" y="128" width="130" height="36" rx="8"/><rect x="210" y="128" width="130" height="36" rx="8"/><rect x="20" y="188" width="130" height="36" rx="8"/><rect x="210" y="188" width="130" height="36" rx="8"/><path d="M180 40 V61" marker-end="url(#sxn-arrow)"/><path d="M180 100 V112 H85 V125" marker-end="url(#sxn-arrow)"/><path d="M180 112 H275 V125" marker-end="url(#sxn-arrow)"/><path d="M85 164 V185" marker-end="url(#sxn-arrow)"/><path d="M275 164 V185" marker-end="url(#sxn-arrow)"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="180" y="20">Nguồn: trạm biến áp</text><text x="180" y="34" font-size="10">hoặc lưới hạ áp 380/220 V</text><text x="180" y="87">Tủ phân phối (tổng)</text><text x="85" y="151">Tủ động lực</text><text x="275" y="151">Tủ chiếu sáng</text><text x="85" y="211">Động cơ, máy</text><text x="275" y="211">Đèn, ổ cắm</text></g></svg>`;

export default {
  title: "Mạng điện sản xuất quy mô nhỏ",
  goals: [
    r`Nêu được cấu trúc của mạng điện sản xuất quy mô nhỏ: nguồn, tủ phân phối, tủ động lực, tủ chiếu sáng, tải.`,
    r`Trình bày được vai trò của từng phần.`,
    r`Tính được tổng công suất và cách chia tải chiếu sáng cho ba pha trong một xưởng nhỏ.`,
  ],
  blocks: [
    { type: "heading", text: "Mạng điện sản xuất quy mô nhỏ là gì?" },
    {
      type: "text",
      text: r`Đó là mạng điện cấp cho một xưởng, một cơ sở sản xuất nhỏ: xưởng cơ khí, xưởng may, xưởng chế biến gỗ, cơ sở xay xát. Công suất tiêu thụ không lớn, các máy đặt tập trung trong một khu, nên mạng điện khá đơn giản.`,
    },
    {
      type: "text",
      text: r`Mạng điện này nhận điện từ một trạm biến áp riêng (hạ điện áp trung áp, ví dụ 22 kV, xuống 380/220 V) hoặc lấy trực tiếp từ lưới điện hạ áp 380/220 V của khu vực. Trong xưởng có hai loại tải chính: tải động lực (động cơ ba pha của máy móc) và tải chiếu sáng, sinh hoạt (đèn, quạt, ổ cắm một pha 220 V).`,
    },
    { type: "figure", svg: TREE, caption: "Cấu trúc mạng điện sản xuất quy mô nhỏ." },
    { type: "heading", text: "Vai trò của từng phần" },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Vai trò"],
        rows: [
          ["Trạm biến áp", "Hạ điện áp từ lưới trung áp xuống 380/220 V cho xưởng."],
          ["Tủ điện phân phối (tủ tổng)", "Nhận điện từ nguồn, chia ra các tủ động lực và tủ chiếu sáng; có thiết bị đóng cắt và bảo vệ chung, đồng hồ đo điện áp, dòng điện."],
          ["Tủ điện động lực", "Cấp điện ba pha cho động cơ, máy móc; có thiết bị đóng cắt, bảo vệ riêng cho từng máy hoặc nhóm máy."],
          ["Tủ điện chiếu sáng", "Cấp điện một pha 220 V cho đèn, quạt, ổ cắm; chia thành nhiều mạch nhánh."],
          ["Tải", "Động cơ, máy công cụ, đèn, quạt... biến điện năng thành dạng năng lượng cần dùng."],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ cấu trúc",
      text: r`Nguồn (trạm biến áp hoặc lưới hạ áp) → tủ phân phối → tủ động lực (cho động cơ, ba pha) và tủ chiếu sáng (cho đèn, ổ cắm, một pha) → tải. Mỗi tủ đều có thiết bị đóng cắt và bảo vệ.`,
    },
    {
      type: "text",
      text: r`Tách riêng mạch động lực và mạch chiếu sáng có lợi: khi một máy hỏng và mạch động lực bị cắt, đèn trong xưởng vẫn sáng để người làm việc an toàn và dễ sửa chữa. Các đèn một pha nên chia đều cho ba pha để dòng điện trên ba dây pha gần bằng nhau.`,
    },
    {
      type: "example",
      q: r`Một xưởng cơ khí nhỏ có 4 máy tiện, mỗi máy dùng động cơ ba pha 5,5 kW, và 1 máy nén khí 7,5 kW. Chiếu sáng gồm 30 bóng đèn LED loại 40 W. Tính công suất tải động lực, công suất chiếu sáng và tổng công suất đặt của xưởng.`,
      steps: [
        r`Tải động lực: $4 \times 5{,}5 + 7{,}5 = 22 + 7{,}5 = 29{,}5$ kW.`,
        r`Tải chiếu sáng: $30 \times 40 = 1\,200$ W $= 1{,}2$ kW.`,
        r`Tổng công suất đặt: $29{,}5 + 1{,}2 = 30{,}7$ kW.`,
        r`Kết luận: động lực 29,5 kW, chiếu sáng 1,2 kW, tổng 30,7 kW. Tải động lực chiếm phần lớn.`,
      ],
    },
    {
      type: "example",
      q: r`Vẫn xưởng trên, 30 bóng đèn 40 W, 220 V được chia đều cho ba pha của lưới 380/220 V. Mỗi pha có bao nhiêu bóng, công suất mỗi pha và dòng điện do đèn gây ra trên mỗi dây pha là bao nhiêu (coi hệ số công suất bằng 1)?`,
      steps: [
        r`Số bóng mỗi pha: $30 : 3 = 10$ bóng, mắc giữa dây pha và dây trung tính.`,
        r`Công suất mỗi pha: $10 \times 40 = 400$ W.`,
        r`Dòng điện mỗi pha: $I = P : U = 400 : 220 \approx 1{,}82$ A.`,
        r`Kết luận: 10 bóng mỗi pha, 400 W mỗi pha, dòng khoảng 1,82 A trên mỗi dây pha; ba pha cân bằng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong mạng điện sản xuất quy mô nhỏ, tủ điện động lực có nhiệm vụ`,
      options: [
        r`cấp điện cho đèn chiếu sáng trong xưởng.`,
        r`hạ điện áp từ 22 kV xuống 380 V.`,
        r`đo điện năng tiêu thụ để tính tiền.`,
        r`cấp điện cho động cơ, máy móc sản xuất.`,
      ],
      answer: 3,
      explain: r`Tủ động lực cấp điện (thường là ba pha) cho động cơ của máy móc, có thiết bị đóng cắt và bảo vệ cho từng máy. Hạ áp là việc của trạm biến áp; đèn do tủ chiếu sáng cấp điện.`,
    },
    {
      kind: "choice",
      q: r`Thứ tự đúng của đường đi điện năng trong một xưởng có trạm biến áp riêng là`,
      options: [
        r`tủ chiếu sáng → trạm biến áp → tủ phân phối → đèn.`,
        r`trạm biến áp → tủ phân phối → tủ động lực → động cơ.`,
        r`tủ động lực → tủ phân phối → trạm biến áp → động cơ.`,
        r`trạm biến áp → động cơ → tủ động lực → tủ phân phối.`,
      ],
      answer: 1,
      explain: r`Điện đi từ nguồn (trạm biến áp) vào tủ phân phối tổng, rồi chia sang tủ động lực, cuối cùng đến động cơ.`,
    },
    {
      kind: "choice",
      q: r`Một xưởng may có 12 máy may công nghiệp, mỗi máy dùng động cơ 400 W, và 18 bóng đèn 20 W. Tổng công suất đặt của xưởng là`,
      options: [r`5,16 kW.`, r`4,8 kW.`, r`0,42 kW.`, r`5,52 kW.`],
      answer: 0,
      steps: [
        r`Máy may: $12 \times 400 = 4\,800$ W.`,
        r`Đèn: $18 \times 20 = 360$ W.`,
        r`Tổng: $4\,800 + 360 = 5\,160$ W $= 5{,}16$ kW.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một xưởng chế biến gỗ lấy điện từ lưới hạ áp 380/220 V, có tủ phân phối, một tủ động lực và một tủ chiếu sáng. Xưởng có 24 bóng đèn 50 W chia đều cho ba pha.`,
      statements: [
        {
          text: r`Tách riêng tủ động lực và tủ chiếu sáng giúp đèn vẫn sáng khi mạch động lực bị cắt do sự cố.`,
          answer: true,
          explain: r`Hai mạch có thiết bị bảo vệ riêng, nên sự cố ở máy móc chỉ cắt mạch động lực, đèn vẫn sáng để làm việc và sửa chữa an toàn.`,
        },
        {
          text: r`Mỗi pha có 8 bóng đèn, công suất chiếu sáng mỗi pha là 400 W.`,
          answer: true,
          steps: [r`Số bóng mỗi pha: $24 : 3 = 8$ bóng.`, r`Công suất mỗi pha: $8 \times 50 = 400$ W. Phát biểu đúng.`],
        },
        {
          text: r`Các bóng đèn được mắc giữa hai dây pha để có điện áp 380 V.`,
          answer: false,
          explain: r`Đèn 220 V phải mắc giữa một dây pha và dây trung tính (điện áp pha 220 V). Mắc vào 380 V đèn sẽ hỏng.`,
        },
        {
          text: r`Dòng điện do đèn gây ra trên mỗi dây pha khoảng 5,45 A (coi hệ số công suất bằng 1).`,
          answer: false,
          steps: [
            r`Công suất đèn mỗi pha là 400 W.`,
            r`$I = 400 : 220 \approx 1{,}82$ A.`,
            r`Con số 5,45 A là của cả 1 200 W dồn vào một pha. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thiết bị nào thường có trong tủ điện phân phối tổng của xưởng?`,
      options: [
        r`Máy tiện và máy khoan.`,
        r`Bóng đèn và quạt trần.`,
        r`Thiết bị đóng cắt, bảo vệ chung (aptomat tổng) và đồng hồ đo điện áp, dòng điện.`,
        r`Tua bin và máy phát điện.`,
      ],
      answer: 2,
      explain: r`Tủ phân phối nhận điện từ nguồn, nên có aptomat tổng để đóng cắt và bảo vệ chung, cùng các đồng hồ đo để theo dõi.`,
    },
  ],
};
