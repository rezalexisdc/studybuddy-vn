// Tin học 12, chủ đề 6 (Khoa học máy tính): Sơ bộ về thiết kế mạng.
const r = String.raw;

const soDo = `<svg viewBox="0 0 360 230" role="img" aria-label="Sơ đồ mạng hình sao của một phòng máy" font-family="Be Vietnam Pro, sans-serif" font-size="12" fill="none" stroke="currentColor">
<rect x="140" y="10" width="80" height="30" rx="4"/><text x="180" y="30" text-anchor="middle" fill="currentColor" stroke="none">Router</text>
<line x1="180" y1="40" x2="180" y2="80"/>
<rect x="130" y="80" width="100" height="30" rx="4"/><text x="180" y="100" text-anchor="middle" fill="currentColor" stroke="none">Switch 24 cổng</text>
<line x1="150" y1="110" x2="40" y2="170"/><line x1="165" y1="110" x2="120" y2="170"/><line x1="195" y1="110" x2="240" y2="170"/><line x1="210" y1="110" x2="320" y2="170"/>
<rect x="10" y="170" width="60" height="26" rx="3"/><text x="40" y="188" text-anchor="middle" fill="currentColor" stroke="none">Máy 1</text>
<rect x="90" y="170" width="60" height="26" rx="3"/><text x="120" y="188" text-anchor="middle" fill="currentColor" stroke="none">Máy 2</text>
<text x="180" y="188" text-anchor="middle" fill="currentColor" stroke="none">...</text>
<rect x="210" y="170" width="60" height="26" rx="3"/><text x="240" y="188" text-anchor="middle" fill="currentColor" stroke="none">Máy in</text>
<rect x="290" y="170" width="60" height="26" rx="3"/><text x="320" y="188" text-anchor="middle" fill="currentColor" stroke="none">AP Wi-Fi</text>
<text x="180" y="222" text-anchor="middle" fill="currentColor" stroke="none">Mỗi thiết bị có cáp riêng nối về switch</text>
</svg>`;

export default {
  title: "Sơ bộ về thiết kế mạng",
  goals: [
    r`Nêu được các bước thiết kế một mạng máy tính nhỏ.`,
    r`Đọc và vẽ được sơ đồ mạng hình sao gồm router, switch, máy tính, máy in, điểm truy cập.`,
    r`Tính được số cổng switch cần dùng và lập kế hoạch địa chỉ IP đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Các bước thiết kế mạng" },
    {
      type: "list",
      items: [
        r`Khảo sát nhu cầu: bao nhiêu máy tính, máy in, thiết bị không dây; ai dùng mạng để làm gì; có cần ra Internet, cần máy chủ không.`,
        r`Thiết kế sơ đồ: vẽ cách nối các thiết bị (sơ đồ lôgic) và vị trí đi dây trong toà nhà (sơ đồ vật lí).`,
        r`Chọn thiết bị và đường truyền: router, switch (đủ cổng), điểm truy cập Wi-Fi, loại cáp phù hợp khoảng cách.`,
        r`Lập kế hoạch địa chỉ IP: dải địa chỉ, máy nào đặt địa chỉ tĩnh, máy nào nhận địa chỉ tự động (DHCP).`,
        r`Dự toán chi phí, lắp đặt, rồi kiểm tra: mọi máy liên lạc được với nhau và ra được Internet.`,
      ],
    },
    { type: "heading", text: "Mạng hình sao" },
    {
      type: "text",
      text: r`Hầu hết mạng LAN hiện nay có dạng hình sao: mỗi thiết bị có một sợi cáp riêng nối về switch ở trung tâm, switch nối với router để ra Internet. Một sợi cáp hỏng chỉ làm mất kết nối của một máy. Nếu một switch không đủ cổng, có thể nối thêm switch thứ hai vào switch thứ nhất.`,
    },
    { type: "figure", svg: soDo, caption: "Sơ đồ mạng hình sao của một phòng máy" },
    {
      type: "key",
      title: "Đếm cổng switch",
      text: r`Mỗi thiết bị nối dây chiếm một cổng. Đừng quên cổng nối lên router, và khi nối hai switch với nhau, mỗi switch mất một cổng cho sợi cáp nối giữa chúng. Nên chừa lại vài cổng trống để mở rộng về sau.`,
    },
    {
      type: "example",
      q: r`Phòng máy cần nối có dây 30 máy tính, 1 máy in mạng và 1 điểm truy cập Wi-Fi, tất cả ra Internet qua một router. Nhà trường có sẵn các switch 24 cổng. Cần ít nhất mấy switch?`,
      steps: [
        r`Số thiết bị cần cắm vào switch: $30 + 1 + 1 = 32$ thiết bị.`,
        r`Một switch 24 cổng không đủ cho 32 thiết bị, kể cả chưa tính cổng nối router.`,
        r`Dùng hai switch: switch 1 mất 1 cổng nối router và 1 cổng nối switch 2, còn $24 - 2 = 22$ cổng.`,
        r`Switch 2 mất 1 cổng nối switch 1, còn $24 - 1 = 23$ cổng.`,
        r`Tổng cổng còn dùng được: $22 + 23 = 45 \ge 32$. Vậy cần ít nhất 2 switch, còn dư 13 cổng.`,
      ],
    },
    {
      type: "example",
      q: r`Lập kế hoạch địa chỉ IP cho phòng máy trên, dùng dải 192.168.10.x với mặt nạ 255.255.255.0.`,
      steps: [
        r`Dải 192.168.10.x có các địa chỉ dùng được cho thiết bị từ 192.168.10.1 đến 192.168.10.254.`,
        r`Router đặt địa chỉ tĩnh 192.168.10.1 (cổng ra mặc định của cả phòng).`,
        r`Máy in và điểm truy cập cần địa chỉ cố định để mọi máy tìm thấy: đặt tĩnh 192.168.10.2 và 192.168.10.3.`,
        r`Router bật DHCP, cấp tự động cho máy tính và điện thoại từ 192.168.10.100 đến 192.168.10.200 (101 địa chỉ, đủ cho 30 máy và thiết bị Wi-Fi).`,
        r`Dải cấp tự động không chứa các địa chỉ tĩnh, nên không bao giờ bị trùng địa chỉ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bước nào nên làm đầu tiên khi thiết kế mạng cho thư viện trường?`,
      options: [
        r`Mua switch thật nhiều cổng cho chắc`,
        r`Khảo sát nhu cầu: số máy, số người dùng, các dịch vụ cần có`,
        r`Kéo cáp đến mọi phòng`,
        r`Đặt địa chỉ IP cho từng máy`,
      ],
      answer: 1,
      explain: r`Phải biết nhu cầu trước rồi mới chọn được thiết bị, vẽ được sơ đồ và tính được chi phí. Mua thiết bị khi chưa khảo sát dễ thừa hoặc thiếu.`,
    },
    {
      kind: "short",
      q: r`Một phòng cần nối có dây 40 máy tính và 2 máy in vào các switch 16 cổng; một switch nối lên router. Các switch nối nối tiếp nhau thành chuỗi (switch 1 nối switch 2, switch 2 nối switch 3...). Cần ít nhất bao nhiêu switch?`,
      answer: "3",
      steps: [
        r`Số thiết bị cần cổng: $40 + 2 = 42$.`,
        r`Với 2 switch: switch 1 dùng 1 cổng lên router và 1 cổng nối switch 2, còn 14; switch 2 dùng 1 cổng nối switch 1, còn 15. Tổng $29 < 42$: không đủ.`,
        r`Với 3 switch nối chuỗi: switch 1 còn 14, switch 2 dùng 2 cổng (nối switch 1 và switch 3) còn 14, switch 3 còn 15. Tổng $14 + 14 + 15 = 43 \ge 42$: đủ.`,
        r`Cần ít nhất 3 switch.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một lớp học thiết kế mạng hình sao: 25 máy tính nối cáp vào một switch 48 cổng, switch nối với router. Router bật DHCP với dải cấp phát 192.168.1.50 đến 192.168.1.150, mặt nạ 255.255.255.0. Máy in mạng đặt địa chỉ tĩnh 192.168.1.20.`,
      statements: [
        {
          text: r`Nếu cáp nối máy số 7 với switch bị đứt, chỉ máy số 7 mất kết nối mạng.`,
          answer: true,
          explain: r`Trong mạng hình sao, mỗi máy có cáp riêng về switch. Hỏng một sợi cáp chỉ ảnh hưởng máy đó.`,
        },
        {
          text: r`Địa chỉ tĩnh của máy in có thể bị cấp trùng cho một máy tính khác.`,
          answer: false,
          explain: r`DHCP chỉ cấp địa chỉ từ 192.168.1.50 đến 192.168.1.150. Địa chỉ 192.168.1.20 nằm ngoài dải này nên không bị cấp cho máy nào khác.`,
        },
        {
          text: r`Nếu switch hỏng, tất cả các máy trong lớp mất kết nối với nhau.`,
          answer: true,
          explain: r`Switch là điểm trung tâm của mạng hình sao: mọi dữ liệu giữa các máy đều đi qua nó. Đây là điểm yếu của dạng mạng này, nên switch cần được chọn loại tốt và đặt ở nơi an toàn.`,
        },
        {
          text: r`Dải cấp phát DHCP chỉ đủ cho đúng 100 thiết bị.`,
          answer: false,
          steps: [
            r`Dải từ 192.168.1.50 đến 192.168.1.150 tính cả hai đầu.`,
            r`Số địa chỉ: $150 - 50 + 1 = 101$.`,
            r`Dải đủ cho 101 thiết bị, không phải 100. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao khi lập kế hoạch địa chỉ IP, máy in mạng thường được đặt địa chỉ tĩnh?`,
      options: [
        r`Vì máy in không nhận được địa chỉ từ DHCP`,
        r`Vì địa chỉ tĩnh làm máy in in nhanh hơn`,
        r`Vì địa chỉ tĩnh giúp máy in không cần driver`,
        r`Vì các máy tính cần tìm máy in ở một địa chỉ không đổi`,
      ],
      answer: 3,
      explain: r`Các máy tính được cài để gửi lệnh in đến một địa chỉ cụ thể. Nếu địa chỉ máy in thay đổi sau mỗi lần khởi động, các máy sẽ không tìm thấy nó. Địa chỉ tĩnh không làm in nhanh hơn và không thay cho driver.`,
    },
  ],
};
