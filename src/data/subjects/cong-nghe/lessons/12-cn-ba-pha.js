// Công nghệ 12 (Công nghiệp), chương 2: Mạch điện xoay chiều ba pha.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const STAR = r`<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" font-size="13">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M20 25H300M20 60H300M20 95H300"/><path d="M20 140H300" stroke-dasharray="6 4"/>
<path d="M200 25V45M235 60V80M270 95V115"/>
<rect x="192" y="45" width="16" height="30"/><rect x="227" y="80" width="16" height="30"/><rect x="262" y="115" width="16" height="15"/>
<path d="M200 75V140M235 110V140M270 130V140"/>
</g>
<g fill="currentColor"><text x="4" y="29">A</text><text x="4" y="64">B</text><text x="4" y="99">C</text><text x="4" y="144">O</text>
<text x="60" y="20">dây pha</text><text x="60" y="135">dây trung tính</text>
<circle cx="200" cy="140" r="3"/><circle cx="235" cy="140" r="3"/><circle cx="270" cy="140" r="3"/>
<text x="212" y="64">Z</text><text x="247" y="99">Z</text><text x="282" y="127">Z</text></g>
</svg>`;

export default {
  title: "Mạch điện xoay chiều ba pha",
  goals: [
    r`Nêu được cấu tạo của nguồn điện ba pha, dây pha và dây trung tính.`,
    r`Phân biệt được cách nối hình sao và hình tam giác.`,
    r`Tính được điện áp, dòng điện dây và pha trong mạch ba pha đối xứng.`,
  ],
  blocks: [
    { type: "heading", text: "Dòng điện ba pha là gì?" },
    {
      type: "text",
      text: r`Máy phát điện ba pha có ba cuộn dây giống hệt nhau, đặt lệch nhau một góc $120^\circ$ trên stato. Khi nam châm (rôto) quay, mỗi cuộn sinh ra một suất điện động xoay chiều. Ba suất điện động này có cùng biên độ, cùng tần số nhưng lệch pha nhau một phần ba chu kì. Hệ thống ba dòng điện như vậy gọi là dòng điện ba pha.`,
    },
    {
      type: "text",
      text: r`Điện ba pha dùng để truyền tải điện đi xa và cấp điện cho động cơ trong nhà máy, trạm bơm, thang máy. So với ba mạch một pha riêng rẽ, mạch ba pha tốn ít dây dẫn hơn, và động cơ ba pha có cấu tạo đơn giản, chạy êm.`,
    },
    { type: "heading", text: "Hai cách nối: hình sao và hình tam giác" },
    {
      type: "list",
      items: [
        r`Nối hình sao (kí hiệu Y): ba điểm cuối của ba pha nối chung vào một điểm gọi là điểm trung tính O. Dây nối từ O đi ra là dây trung tính. Ba dây còn lại nối với ba điểm đầu A, B, C là ba dây pha.`,
        r`Nối hình tam giác (kí hiệu Δ): điểm cuối pha này nối với điểm đầu pha kia, tạo thành một vòng kín. Cách nối này không có dây trung tính.`,
        r`Mạch hình sao có dây trung tính gọi là mạch ba pha bốn dây. Mạng điện hạ áp đến các khu dân cư ở nước ta dùng mạch ba pha bốn dây.`,
      ],
    },
    { type: "figure", svg: STAR, caption: "Tải ba pha nối hình sao, có dây trung tính (mạch ba pha bốn dây)." },
    {
      type: "key",
      title: "Điện áp và dòng điện dây, pha",
      text: r`Điện áp pha $U_p$: giữa dây pha và dây trung tính (hai đầu một pha). Điện áp dây $U_d$: giữa hai dây pha. Dòng điện pha $I_p$: chạy trong mỗi pha. Dòng điện dây $I_d$: chạy trên mỗi dây pha. Khi mạch đối xứng (ba pha giống nhau): nối hình sao thì $U_d = \sqrt{3}\,U_p$ và $I_d = I_p$; nối tam giác thì $U_d = U_p$ và $I_d = \sqrt{3}\,I_p$.`,
    },
    {
      type: "text",
      text: r`Ví dụ quen thuộc: lưới điện hạ áp có điện áp pha 220 V, nên điện áp dây là $\sqrt{3} \times 220 \approx 380$ V. Vì vậy người ta hay nói lưới "380/220 V". Ổ cắm trong nhà nối một dây pha với dây trung tính nên có 220 V.`,
    },
    {
      type: "key",
      title: "Chọn cách nối tải",
      text: r`Mỗi pha của tải phải nhận đúng điện áp định mức của nó. Nếu điện áp định mức mỗi pha của tải bằng điện áp pha của nguồn thì nối tải hình sao; nếu bằng điện áp dây của nguồn thì nối tải hình tam giác.`,
    },
    {
      type: "text",
      text: r`Dây trung tính giữ cho điện áp trên mỗi pha của tải hình sao ổn định khi ba pha dùng điện không đều nhau (ví dụ các hộ gia đình dùng điện khác nhau). Vì vậy không được lắp cầu chì hay công tắc trên dây trung tính.`,
    },
    {
      type: "example",
      q: r`Một nguồn ba pha nối hình sao có điện áp pha 220 V cấp điện cho tải ba pha đối xứng nối hình sao, mỗi pha có điện trở $R = 44\ \Omega$. Tính điện áp dây, dòng điện pha và dòng điện dây.`,
      steps: [
        r`Điện áp dây của nguồn: $U_d = \sqrt{3}\,U_p = \sqrt{3} \times 220 \approx 381$ V (thường làm tròn là 380 V).`,
        r`Tải nối hình sao nên mỗi pha tải chịu điện áp pha: $U_p = 220$ V.`,
        r`Dòng điện pha: $I_p = U_p : R = 220 : 44 = 5$ A.`,
        r`Nối hình sao nên dòng điện dây bằng dòng điện pha: $I_d = I_p = 5$ A.`,
      ],
    },
    {
      type: "example",
      q: r`Một động cơ ba pha có điện áp định mức mỗi pha (mỗi cuộn dây) là 380 V, được cấp điện từ lưới 380/220 V. Phải nối ba cuộn dây của động cơ theo kiểu nào? Nếu dòng điện qua mỗi cuộn dây là 10 A thì dòng điện trên mỗi dây pha là bao nhiêu?`,
      steps: [
        r`Lưới có điện áp dây 380 V và điện áp pha 220 V.`,
        r`Mỗi cuộn dây cần 380 V, bằng điện áp dây, nên phải nối động cơ hình tam giác.`,
        r`Nối tam giác: $I_d = \sqrt{3}\,I_p = \sqrt{3} \times 10 \approx 17{,}3$ A.`,
        r`Kết luận: nối tam giác, dòng điện dây khoảng 17,3 A.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ba suất điện động trong ba cuộn dây của máy phát điện ba pha có đặc điểm nào sau đây?`,
      options: [
        r`Cùng biên độ, cùng tần số, lệch pha nhau một phần ba chu kì.`,
        r`Khác tần số và lệch pha nhau nửa chu kì.`,
        r`Cùng pha với nhau và khác biên độ.`,
        r`Một cuộn sinh điện một chiều, hai cuộn sinh điện xoay chiều.`,
      ],
      answer: 0,
      explain: r`Ba cuộn dây giống nhau, đặt lệch nhau $120^\circ$ trong cùng một từ trường quay nên ba suất điện động cùng biên độ, cùng tần số và lệch pha nhau $120^\circ$, tức một phần ba chu kì.`,
    },
    {
      kind: "choice",
      q: r`Trong mạch ba pha nối hình sao đối xứng, điện áp pha là 127 V. Điện áp dây xấp xỉ bằng`,
      options: [r`127 V.`, r`73 V.`, r`220 V.`, r`381 V.`],
      answer: 2,
      steps: [r`Nối hình sao: $U_d = \sqrt{3}\,U_p$.`, r`$U_d = \sqrt{3} \times 127 \approx 220$ V.`],
    },
    {
      kind: "choice",
      q: r`Vì sao không được lắp cầu chì trên dây trung tính của mạch ba pha bốn dây?`,
      options: [
        r`Vì dây trung tính không có dòng điện chạy qua.`,
        r`Vì cầu chì trên dây trung tính làm tăng điện áp dây.`,
        r`Vì dây trung tính luôn có điện áp 380 V.`,
        r`Vì nếu cầu chì đứt thì mất dây trung tính, điện áp trên các pha của tải không đều sẽ bị lệch, có pha quá áp làm hỏng thiết bị.`,
      ],
      answer: 3,
      explain: r`Dây trung tính giữ điện áp mỗi pha của tải hình sao gần bằng điện áp pha nguồn khi tải các pha không bằng nhau. Mất dây trung tính thì pha ít tải bị quá áp, pha nhiều tải bị sụt áp. Khi tải không đối xứng, dây trung tính vẫn có dòng điện chạy qua.`,
    },
    {
      kind: "short",
      q: r`Ba bóng đèn sợi đốt giống nhau, mỗi bóng có điện trở $484\ \Omega$, được nối hình tam giác vào nguồn ba pha có điện áp dây 220 V. Tính dòng điện dây, đơn vị ampe, làm tròn đến hàng phần trăm.`,
      answer: "0,79",
      steps: [
        r`Nối tam giác: mỗi bóng chịu điện áp dây, $U_p = U_d = 220$ V.`,
        r`Dòng điện qua mỗi bóng: $I_p = 220 : 484 \approx 0{,}4545$ A.`,
        r`Dòng điện dây: $I_d = \sqrt{3}\,I_p \approx 1{,}732 \times 0{,}4545 \approx 0{,}787$ A.`,
        r`Làm tròn: $I_d \approx 0{,}79$ A.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một xưởng nhận điện từ lưới ba pha bốn dây 380/220 V. Xưởng có một động cơ ba pha mà mỗi cuộn dây có điện áp định mức 220 V, và nhiều bóng đèn 220 V.`,
      statements: [
        {
          text: r`Điện áp giữa hai dây pha bất kì của lưới là 380 V.`,
          answer: true,
          explain: r`Điện áp giữa hai dây pha là điện áp dây, bằng 380 V.`,
        },
        {
          text: r`Ba cuộn dây của động cơ phải được nối hình tam giác.`,
          answer: false,
          explain: r`Mỗi cuộn cần 220 V, bằng điện áp pha của lưới, nên phải nối hình sao. Nếu nối tam giác, mỗi cuộn chịu 380 V và sẽ bị cháy.`,
        },
        {
          text: r`Mỗi bóng đèn được mắc giữa một dây pha và dây trung tính.`,
          answer: true,
          explain: r`Đèn cần 220 V, bằng điện áp pha, nên mắc giữa dây pha và dây trung tính. Nên chia đều các đèn cho ba pha để tải cân bằng.`,
        },
        {
          text: r`Nếu động cơ nối hình sao và dòng điện mỗi cuộn dây là 6 A thì dòng điện trên mỗi dây pha nối vào động cơ là khoảng 10,4 A.`,
          answer: false,
          steps: [r`Nối hình sao thì dòng điện dây bằng dòng điện pha.`, r`$I_d = I_p = 6$ A. Con số 10,4 A ($\sqrt{3} \times 6$) chỉ đúng khi nối tam giác. Phát biểu sai.`],
        },
      ],
    },
  ],
};
