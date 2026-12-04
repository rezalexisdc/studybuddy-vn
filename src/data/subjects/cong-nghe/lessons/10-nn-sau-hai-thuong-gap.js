// Công nghệ 10 (Nông nghiệp), chương 5: Một số sâu hại cây trồng thường gặp.
const r = String.raw;

export default {
  title: "Một số sâu hại cây trồng thường gặp",
  goals: [
    r`Nhận biết được một số sâu hại phổ biến: sâu đục thân lúa, sâu cuốn lá nhỏ, rầy nâu, sâu keo mùa thu, sâu tơ.`,
    r`Mô tả được cách gây hại và đề xuất được biện pháp phòng trừ phù hợp cho từng loại.`,
    r`Tính được mật độ sâu hại từ số liệu điều tra trên đồng ruộng.`,
  ],
  blocks: [
    { type: "heading", text: "Vòng đời của sâu hại" },
    {
      type: "text",
      text: r`Nhiều sâu hại là côn trùng thuộc bộ cánh vảy (bướm, ngài). Chúng biến thái hoàn toàn qua bốn pha: trứng, sâu non, nhộng, trưởng thành (bướm). Pha sâu non ăn lá, đục thân, đục quả nên phá hại mạnh nhất. Rầy nâu thì biến thái không hoàn toàn: trứng, rầy non, rầy trưởng thành; cả rầy non và rầy trưởng thành đều chích hút cây. Hiểu vòng đời giúp trừ sâu đúng lúc, nhất là khi sâu non còn nhỏ.`,
    },

    { type: "heading", text: "Một số sâu hại phổ biến" },
    {
      type: "table",
      table: {
        head: ["Sâu hại", "Cây bị hại", "Nhận biết và cách gây hại"],
        rows: [
          ["Sâu đục thân lúa (bướm hai chấm)", "Lúa", "Bướm cái có một chấm đen trên mỗi cánh trước. Sâu non đục vào thân lúa: lúc đẻ nhánh gây dảnh héo, lúc trỗ gây bông bạc (bông trắng, hạt lép)"],
          ["Sâu cuốn lá nhỏ", "Lúa", "Sâu non nhả tơ cuốn dọc lá thành bao, nằm trong ăn phần xanh của lá, để lại những vệt trắng. Phát sinh mạnh ở ruộng rậm rạp, bón thừa đạm"],
          ["Rầy nâu", "Lúa", "Côn trùng nhỏ màu nâu, sống tập trung ở gốc lúa, chích hút nhựa. Mật độ cao làm lúa khô héo từng chòm (cháy rầy). Rầy nâu còn truyền virus gây bệnh vàng lùn, lùn xoắn lá"],
          ["Sâu keo mùa thu", "Ngô (và một số cây khác)", "Sâu non có vạch hình chữ Y ngược màu sáng trên đầu và bốn chấm đen xếp thành hình vuông ở gần cuối thân. Ăn lá non, đục nõn, có thể hại bắp; trong nõn ngô có nhiều phân sâu"],
          ["Sâu tơ", "Rau họ cải (cải bắp, su hào, cải xanh)", "Sâu non nhỏ, màu xanh nhạt, động vào thì uốn mình và nhả tơ buông xuống. Ăn lá thành các lỗ thủng. Rất nhanh kháng thuốc hoá học"],
        ],
      },
    },

    { type: "heading", text: "Biện pháp phòng trừ" },
    {
      type: "list",
      items: [
        r`Sâu đục thân: cày lật đất, vùi gốc rạ sau thu hoạch để diệt sâu, nhộng còn trong gốc; gieo cấy tập trung, đúng thời vụ; ngắt ổ trứng; dùng bẫy đèn để theo dõi bướm; khi cần dùng thuốc theo hướng dẫn của cơ quan bảo vệ thực vật.`,
        r`Sâu cuốn lá nhỏ: cấy mật độ hợp lí, bón phân cân đối, không thừa đạm; bảo vệ thiên địch (nhện, ong ký sinh). Lúa ở giai đoạn đầu có khả năng tự đền bù khi bị hại lá nhẹ, nên không vội phun thuốc.`,
        r`Rầy nâu: dùng giống kháng rầy; gieo sạ đồng loạt, né rầy theo lịch của địa phương; không gieo sạ quá dày, không bón thừa đạm; thăm đồng, vạch gốc lúa kiểm tra; khi mật độ cao, dùng thuốc đặc hiệu, phun vào gốc lúa.`,
        r`Sâu keo mùa thu: làm đất kĩ, gieo trồng tập trung; ngắt ổ trứng, bắt sâu non; dùng chế phẩm sinh học (Bt, nấm xanh); khi cần phun thuốc vào nõn ngô lúc sâu còn nhỏ, vào sáng sớm hoặc chiều mát.`,
        r`Sâu tơ: luân canh rau họ cải với cây khác họ; dùng lưới chắn côn trùng, bẫy pheromone; ưu tiên chế phẩm Bt; luân phiên các loại thuốc để chậm kháng thuốc.`,
      ],
    },
    {
      type: "key",
      title: "Điều cần nhớ",
      text: r`Bón thừa đạm và trồng quá dày làm nhiều loại sâu (rầy nâu, sâu cuốn lá) phát triển mạnh. Thuốc trừ sâu non hiệu quả nhất khi sâu còn nhỏ tuổi. Phun thuốc phải đúng chỗ sâu ở: rầy nâu ở gốc lúa, sâu keo mùa thu ở nõn ngô.`,
    },

    {
      type: "example",
      q: r`Bạn Lan điều tra rầy nâu trên một ruộng lúa: chọn 10 khóm lúa theo đường chéo, đếm được số rầy ở mỗi khóm lần lượt là 18, 25, 31, 22, 40, 27, 35, 19, 28, 35. Giả sử địa phương khuyến cáo xử lí khi mật độ vượt 25 con/khóm. Tính mật độ rầy và cho biết ruộng có cần xử lí không.`,
      steps: [
        r`Tổng số rầy: $18 + 25 + 31 + 22 + 40 + 27 + 35 + 19 + 28 + 35 = 280$ con.`,
        r`Mật độ trung bình: $280 : 10 = 28$ con/khóm.`,
        r`So sánh: 28 lớn hơn 25, mật độ đã vượt ngưỡng khuyến cáo.`,
        r`Cách xử lí: dùng thuốc đặc hiệu trừ rầy, phun kĩ vào gốc lúa; có thể rút bớt nước ruộng để dễ phun.`,
        r`Kết luận: mật độ 28 con/khóm, ruộng cần được xử lí rầy.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Lúa đang trỗ thì có nhiều bông trắng, hạt lép, rút nhẹ bông lên thấy bị đứt ở đốt. Nguyên nhân có thể nhất là`,
      options: [
        r`rầy nâu chích hút ở gốc.`,
        r`sâu tơ ăn lá.`,
        r`sâu đục thân hại lúc lúa trỗ.`,
        r`sâu cuốn lá nhỏ cuốn lá.`,
      ],
      answer: 2,
      explain: r`Sâu đục thân đục vào thân lúa, cắt đứt đường dẫn nhựa lên bông, gây bông bạc. Rầy nâu làm cả khóm khô héo từ gốc, sâu cuốn lá chỉ làm vệt trắng trên lá, sâu tơ hại rau họ cải.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nhận biết sâu keo mùa thu hại ngô là`,
      options: [
        r`vạch hình chữ Y ngược màu sáng trên đầu và bốn chấm đen xếp hình vuông gần cuối thân.`,
        r`thân màu nâu, sống ở gốc cây lúa.`,
        r`bướm có một chấm đen trên mỗi cánh trước.`,
        r`nhả tơ cuốn dọc lá lúa thành bao.`,
      ],
      answer: 0,
      explain: r`Chữ Y ngược trên đầu và bốn chấm đen xếp hình vuông là dấu hiệu đặc trưng của sâu non sâu keo mùa thu. Các phương án khác lần lượt là rầy nâu, bướm sâu đục thân và sâu cuốn lá nhỏ.`,
    },
    {
      kind: "choice",
      q: r`Ngoài chích hút làm lúa cháy từng chòm, rầy nâu còn gây hại bằng cách`,
      options: [
        r`đục vào bông lúa.`,
        r`truyền virus gây bệnh vàng lùn, lùn xoắn lá.`,
        r`cuốn lá lúa thành bao.`,
        r`ăn rễ lúa dưới đất.`,
      ],
      answer: 1,
      explain: r`Rầy nâu là môi giới truyền virus gây bệnh vàng lùn và lùn xoắn lá cho lúa, nên dịch rầy thường kéo theo dịch bệnh virus.`,
    },
    {
      kind: "tf",
      q: r`Một vùng trồng lúa thường xuyên bị rầy nâu và sâu cuốn lá gây hại.`,
      statements: [
        {
          text: r`Bón thừa đạm làm lúa xanh tốt nên giúp lúa chống lại rầy nâu.`,
          answer: false,
          explain: r`Bón thừa đạm làm lúa mềm, rậm rạp, ẩm ở gốc, rất thuận lợi cho rầy nâu và sâu cuốn lá.`,
        },
        {
          text: r`Gieo sạ đồng loạt, né rầy theo lịch địa phương giúp giảm thiệt hại do rầy nâu.`,
          answer: true,
          explain: r`Gieo cùng lúc giúp tránh lúc rầy di trú nhiều và không để rầy có nguồn thức ăn nối tiếp từ ruộng này sang ruộng khác.`,
        },
        {
          text: r`Khi phun thuốc trừ rầy nâu, cần phun kĩ vào phần gốc lúa.`,
          answer: true,
          explain: r`Rầy nâu sống tập trung ở gốc khóm lúa, phun lên ngọn thì thuốc không tới chỗ rầy.`,
        },
        {
          text: r`Điều tra 8 khóm lúa đếm được tổng 96 con rầy thì mật độ là 14 con/khóm.`,
          answer: false,
          steps: [r`Mật độ $= 96 : 8 = 12$ con/khóm.`, r`Không phải 14 con/khóm. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Biện pháp nào phù hợp nhất để hạn chế sâu tơ kháng thuốc trên rau cải?`,
      options: [
        r`Dùng mãi một loại thuốc mạnh nhất, tăng liều mỗi lần phun.`,
        r`Pha thuốc đặc gấp đôi nhãn.`,
        r`Phun thuốc mỗi ngày một lần.`,
        r`Luân canh, dùng lưới chắn, bẫy pheromone, ưu tiên chế phẩm Bt và luân phiên các loại thuốc.`,
      ],
      answer: 3,
      explain: r`Dùng một loại thuốc liên tục, tăng liều, phun dày chỉ làm sâu kháng thuốc nhanh hơn. Phối hợp nhiều biện pháp và luân phiên thuốc giúp làm chậm quá trình kháng thuốc.`,
    },
  ],
};
