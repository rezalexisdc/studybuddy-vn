// Công nghệ 10 (Nông nghiệp), chương 5: Công nghệ vi sinh trong phòng trừ sâu, bệnh.
const r = String.raw;

export default {
  title: "Công nghệ vi sinh trong phòng trừ sâu, bệnh",
  goals: [
    r`Trình bày được cơ chế tác động của chế phẩm vi khuẩn Bt, chế phẩm nấm (Beauveria, Metarhizium), chế phẩm virus NPV và nấm đối kháng Trichoderma.`,
    r`Nêu được quy trình sản xuất chế phẩm vi sinh và ưu, nhược điểm của chế phẩm vi sinh so với thuốc hoá học.`,
    r`Biết cách sử dụng chế phẩm vi sinh đúng để đạt hiệu quả.`,
  ],
  blocks: [
    { type: "heading", text: "Chế phẩm vi sinh là gì?" },
    {
      type: "text",
      text: r`Chế phẩm vi sinh bảo vệ thực vật là sản phẩm chứa vi sinh vật (vi khuẩn, nấm, virus) hoặc chất do chúng tạo ra, có khả năng gây bệnh cho sâu hại hoặc ức chế vi sinh vật gây bệnh cho cây. Đây là một phần của biện pháp sinh học.`,
    },

    { type: "heading", text: "Các nhóm chế phẩm thường dùng" },
    {
      type: "table",
      table: {
        head: ["Chế phẩm", "Đối tượng", "Cách tác động"],
        rows: [
          ["Chế phẩm Bt (vi khuẩn Bacillus thuringiensis)", "Sâu non bộ cánh vảy: sâu tơ, sâu xanh, sâu khoang, sâu keo...", "Vi khuẩn tạo tinh thể protein độc. Sâu ăn phải lá có Bt, protein bị hoạt hoá trong ruột sâu, phá huỷ thành ruột. Sâu ngừng ăn sau vài giờ và chết sau vài ngày"],
          ["Chế phẩm nấm trắng (Beauveria bassiana) và nấm xanh (Metarhizium)", "Rầy, bọ xít, sâu non, bọ cánh cứng...", "Bào tử nấm bám lên da côn trùng, nảy mầm, xuyên qua vỏ vào trong cơ thể, phát triển và gây chết. Xác côn trùng cứng lại, mọc phủ một lớp nấm trắng hoặc xanh"],
          ["Chế phẩm virus NPV", "Sâu non một số loài (sâu xanh, sâu khoang...)", "Sâu ăn phải virus, virus nhân lên trong cơ thể. Sâu chết, thân mềm nhũn, thường treo ngược trên cây; xác sâu lại phát tán virus sang sâu khác"],
          ["Chế phẩm nấm Trichoderma", "Nấm gây bệnh trong đất gây thối rễ, thối gốc, chết cây con", "Nấm đối kháng: cạnh tranh chỗ ở và thức ăn, tiết chất ức chế và kí sinh lên nấm gây bệnh. Trichoderma còn giúp phân giải chất hữu cơ"],
        ],
      },
    },
    {
      type: "key",
      title: "Điểm chung",
      text: r`Chế phẩm vi sinh thường chỉ diệt một nhóm sâu, bệnh nhất định (phổ tác động hẹp), an toàn với người, vật nuôi, thiên địch và môi trường. Tác dụng chậm hơn thuốc hoá học vì vi sinh vật cần thời gian để gây bệnh.`,
    },

    { type: "heading", text: "Quy trình sản xuất chế phẩm vi sinh" },
    {
      type: "list",
      items: [
        r`Tuyển chọn chủng vi sinh vật có khả năng diệt sâu, bệnh cao, rồi nhân giống ban đầu.`,
        r`Nhân sinh khối: nuôi vi sinh vật trong thiết bị lên men hoặc trên môi trường xốp (cám, gạo, ngô) để có số lượng rất lớn.`,
        r`Thu sinh khối, kiểm tra mật độ và chất lượng.`,
        r`Phối trộn với chất mang, chất phụ gia (giúp bám dính, bảo vệ vi sinh vật); đóng gói và bảo quản nơi mát.`,
      ],
    },

    { type: "heading", text: "Dùng chế phẩm vi sinh sao cho hiệu quả" },
    {
      type: "list",
      items: [
        r`Phun khi sâu còn nhỏ tuổi; sâu non tuổi lớn ít bị nhiễm và ăn ít đi trước khi hoá nhộng.`,
        r`Phun vào chiều mát. Ánh nắng (tia tử ngoại) và nhiệt độ cao làm vi sinh vật chết, chế phẩm mất tác dụng. Chế phẩm nấm cần độ ẩm để bào tử nảy mầm.`,
        r`Pha đúng liều trên nhãn, dùng hết trong ngày, không pha chung với thuốc trừ nấm hoá học (nhất là chế phẩm nấm).`,
        r`Bảo quản nơi khô, mát, tránh nắng; dùng trước hạn sử dụng.`,
        r`Trichoderma thường được trộn vào phân hữu cơ, giá thể hoặc bón vào đất quanh gốc trước khi trồng.`,
      ],
    },

    {
      type: "example",
      q: r`Vườn cải bắp của bác Tư bị sâu tơ. Nhãn chế phẩm Bt ghi: pha 25 g cho bình 16 lít nước, phun 25 bình cho 1 ha. Vườn rộng 2 400 m². Tính lượng chế phẩm cần dùng và nêu thời điểm phun phù hợp.`,
      steps: [
        r`Đổi diện tích: $2\,400$ m² $= 0{,}24$ ha.`,
        r`Số bình cần phun: $25 \times 0{,}24 = 6$ bình.`,
        r`Lượng chế phẩm: $6 \times 25 = 150$ g.`,
        r`Thời điểm: phun lúc chiều mát, khi sâu tơ còn nhỏ tuổi, phun đều cả mặt dưới lá nơi sâu hay ở.`,
        r`Kết luận: dùng 150 g chế phẩm Bt pha 6 bình, phun chiều mát khi sâu còn nhỏ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chế phẩm Bt diệt sâu bằng cách nào?`,
      options: [
        r`Bào tử bám lên da sâu rồi mọc xuyên vào cơ thể.`,
        r`Tạo khí độc làm sâu ngạt thở.`,
        r`Sâu ăn phải protein độc của vi khuẩn, protein phá huỷ thành ruột sâu.`,
        r`Ăn thịt trực tiếp sâu non.`,
      ],
      answer: 2,
      explain: r`Bt là vi khuẩn tạo tinh thể protein độc, tác động qua đường tiêu hoá. Bám lên da và mọc xuyên vào cơ thể là cách tác động của nấm Beauveria, Metarhizium.`,
    },
    {
      kind: "choice",
      q: r`Sâu xanh chết, thân mềm nhũn, treo ngược đầu trên cành. Sâu nhiều khả năng đã nhiễm`,
      options: [r`virus NPV.`, r`nấm Trichoderma.`, r`nấm xanh Metarhizium.`, r`vi khuẩn gây bệnh héo xanh.`],
      answer: 0,
      explain: r`Sâu chết do NPV mềm nhũn, thường treo ngược. Sâu chết do nấm thì xác cứng lại, phủ lớp nấm. Trichoderma đối kháng nấm bệnh, không diệt sâu; vi khuẩn héo xanh hại cây chứ không hại sâu.`,
    },
    {
      kind: "choice",
      q: r`Vì sao nên phun chế phẩm vi sinh vào chiều mát?`,
      options: [
        r`Vì buổi chiều sâu đã ngủ nên không chạy trốn.`,
        r`Vì chiều mát có nhiều gió giúp thuốc bay xa.`,
        r`Vì buổi chiều cây không quang hợp.`,
        r`Vì nắng (tia tử ngoại) và nhiệt độ cao làm vi sinh vật trong chế phẩm chết.`,
      ],
      answer: 3,
      explain: r`Chế phẩm chứa vi sinh vật sống hoặc bào tử, rất nhạy với tia tử ngoại và nóng. Phun chiều mát giúp vi sinh vật sống lâu hơn trên lá, gặp được sâu.`,
    },
    {
      kind: "tf",
      q: r`Một vườn ươm cây ăn quả có nhiều cây con bị thối rễ, chết rạp do nấm trong đất. Kĩ thuật viên đề nghị dùng chế phẩm Trichoderma.`,
      statements: [
        {
          text: r`Trichoderma là nấm đối kháng, ức chế nấm gây bệnh trong đất.`,
          answer: true,
          explain: r`Trichoderma cạnh tranh, tiết chất ức chế và kí sinh lên nấm gây bệnh.`,
        },
        {
          text: r`Có thể trộn Trichoderma vào giá thể hoặc phân hữu cơ trước khi trồng.`,
          answer: true,
          explain: r`Trichoderma sống trong đất, giá thể giàu hữu cơ; bón sớm giúp nó phát triển trước khi nấm bệnh tấn công.`,
        },
        {
          text: r`Nên pha Trichoderma chung với thuốc trừ nấm hoá học để tăng hiệu quả gấp đôi.`,
          answer: false,
          explain: r`Thuốc trừ nấm hoá học diệt luôn cả Trichoderma, làm chế phẩm mất tác dụng.`,
        },
        {
          text: r`Trichoderma diệt bệnh nhanh hơn thuốc hoá học, cây khỏi bệnh sau vài giờ.`,
          answer: false,
          explain: r`Chế phẩm vi sinh tác dụng chậm hơn thuốc hoá học; hiệu quả tốt nhất khi dùng để phòng từ sớm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ưu điểm lớn nhất của chế phẩm vi sinh so với thuốc trừ sâu hoá học là`,
      options: [
        r`diệt được mọi loài côn trùng trên đồng ruộng.`,
        r`an toàn với người, thiên địch và môi trường.`,
        r`tác dụng ngay lập tức sau khi phun.`,
        r`bảo quản được ở mọi điều kiện nhiệt độ.`,
      ],
      answer: 1,
      explain: r`Chế phẩm vi sinh có phổ hẹp nên ít hại sinh vật khác, an toàn. Nhược điểm của nó là tác dụng chậm và khó bảo quản.`,
    },
  ],
};
