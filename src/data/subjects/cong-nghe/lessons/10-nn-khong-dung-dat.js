// Công nghệ 10 (Nông nghiệp), chương 7: Trồng cây không dùng đất: thuỷ canh và khí canh.
const r = String.raw;

export default {
  title: "Trồng cây không dùng đất: thuỷ canh và khí canh",
  goals: [
    r`Nêu được nguyên lí của trồng cây thuỷ canh và khí canh.`,
    r`Phân biệt được thuỷ canh tĩnh, thuỷ canh hồi lưu (trong đó có kĩ thuật màng dinh dưỡng NFT) và khí canh.`,
    r`Biết cách pha và theo dõi dung dịch dinh dưỡng (pH, EC); nêu được ưu, nhược điểm của các hệ thống.`,
  ],
  blocks: [
    { type: "heading", text: "Cây sống được mà không cần đất?" },
    {
      type: "text",
      text: r`Rễ cây cần nước, chất dinh dưỡng hoà tan và oxygen; đất chỉ là nơi chứa những thứ đó và giữ cây đứng vững. Nếu cung cấp đủ ba thứ này bằng cách khác thì cây vẫn sống tốt. Đó là nguyên lí của trồng cây không dùng đất.`,
    },
    {
      type: "key",
      title: "Hai khái niệm",
      text: r`Thuỷ canh: trồng cây với rễ đặt trong dung dịch dinh dưỡng (có thể có giá thể trơ như xơ dừa, viên đất nung để giữ cây). Khí canh: rễ cây treo lơ lửng trong không khí, trong buồng kín và tối; dung dịch dinh dưỡng được phun sương lên rễ theo chu kì.`,
    },

    { type: "heading", text: "Các hệ thống thuỷ canh" },
    {
      type: "table",
      table: {
        head: ["Hệ thống", "Cách hoạt động", "Ưu điểm", "Hạn chế"],
        rows: [
          ["Thuỷ canh tĩnh", "Cây trong cốc nhựa có giá thể, đặt trên nắp thùng chứa dung dịch. Dung dịch không lưu chuyển; rễ phần dưới ngâm dung dịch, phần trên ở khoảng không khí để lấy oxygen", "Đơn giản, rẻ, không cần điện; hợp với trồng rau ăn lá ở gia đình", "Dung dịch dễ thiếu oxygen và nóng lên; khó trồng cây lớn, cây dài ngày"],
          ["Thuỷ canh hồi lưu", "Máy bơm đưa dung dịch từ bể chứa chảy qua các máng trồng rồi quay về bể, tuần hoàn liên tục hoặc theo chu kì", "Dung dịch được trộn đều và có nhiều oxygen hơn; quy mô lớn, cây sinh trưởng nhanh", "Cần điện, máy bơm, đầu tư cao hơn; mầm bệnh dễ lây theo dòng dung dịch"],
          ["Khí canh", "Rễ treo trong buồng kín, tối; vòi phun sương dung dịch lên rễ theo chu kì", "Rễ có rất nhiều oxygen, cây lớn nhanh; tiết kiệm nước", "Kĩ thuật cao, đắt; mất điện, tắc vòi phun là rễ khô ngay"],
        ],
      },
    },
    {
      type: "text",
      text: r`Kĩ thuật màng dinh dưỡng (NFT, nutrient film technique) là một kiểu thuỷ canh hồi lưu: máng trồng đặt hơi dốc, một lớp dung dịch rất mỏng chảy liên tục dưới đáy máng. Rễ phần dưới nằm trong màng dung dịch để hút nước và chất dinh dưỡng, phần trên nằm trong không khí để lấy oxygen.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M30 60 L300 95"/><path d="M30 80 L300 115"/><path d="M30 60 L30 80 M300 95 L300 115"/><rect x="200" y="150" width="130" height="45"/><path d="M300 110 v38"/><path d="M294 140 l6 8 6 -8"/><path d="M215 172 h-185 v-90"/><path d="M24 90 l6 -8 6 8"/></g><g fill="currentColor" fill-opacity="0.25"><rect x="201" y="165" width="128" height="29"/><path d="M30 76 L300 111 L300 115 L30 80 Z"/></g><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M80 66 v-22 M74 50 l6 -8 6 8 M130 73 v-22 M124 57 l6 -8 6 8 M180 79 v-22 M174 63 l6 -8 6 8 M230 86 v-22 M224 70 l6 -8 6 8"/><path d="M80 68 v14 M76 70 l-2 10 M84 70 l2 10 M130 75 v14 M180 81 v14 M230 88 v14"/></g><g fill="currentColor" font-size="12"><text x="40" y="30">Cây trong lỗ trồng trên máng</text><text x="60" y="140">Máng hơi dốc, màng dung dịch mỏng</text><text x="210" y="160">Bể chứa dung dịch</text><text x="36" y="190">Máy bơm đẩy dung dịch lên đầu máng</text></g><g stroke="currentColor" stroke-width="1"><line x1="150" y1="130" x2="160" y2="97"/></g></svg>`,
      caption: "Sơ đồ hệ thống NFT: dung dịch được bơm lên đầu máng cao, chảy thành lớp mỏng qua rễ cây, rồi theo đầu máng thấp chảy về bể chứa",
    },

    { type: "heading", text: "Dung dịch dinh dưỡng" },
    {
      type: "list",
      items: [
        r`Dung dịch chứa đủ các nguyên tố đa lượng, trung lượng, vi lượng ở dạng hoà tan. Thường bán ở dạng hai can đậm đặc A và B, pha riêng từng can vào nước (không đổ trực tiếp A với B vào nhau khi chưa pha loãng vì một số chất sẽ kết tủa).`,
        r`pH: phần lớn rau thuỷ canh phát triển tốt khi pH dung dịch khoảng 5,5 đến 6,5. pH lệch thì cây khó hút một số chất.`,
        r`EC (độ dẫn điện) cho biết nồng độ muối dinh dưỡng trong dung dịch. EC thấp là dung dịch loãng, cây thiếu chất; EC quá cao là đặc, rễ khó hút nước. Đo bằng bút đo EC để bổ sung dung dịch hoặc nước.`,
        r`Bể chứa và máng nên kín sáng để rêu tảo không phát triển; kiểm tra pH, EC định kì và thay dung dịch sau một thời gian.`,
      ],
    },
    {
      type: "key",
      title: "Ưu điểm chung của trồng cây không dùng đất",
      text: r`Không cần đất nên trồng được trên sân thượng, ban công, vùng đất xấu; sạch bệnh từ đất, ít cỏ dại; tiết kiệm nước (nhất là hệ thống hồi lưu và khí canh); kiểm soát chính xác dinh dưỡng, sản phẩm sạch, đồng đều. Hạn chế: chi phí đầu tư, cần kiến thức về dung dịch dinh dưỡng; hệ thống dùng bơm phụ thuộc vào điện.`,
    },

    {
      type: "example",
      q: r`Hướng dẫn của một loại dinh dưỡng thuỷ canh ghi: mỗi lít nước pha 5 mL dung dịch A và 5 mL dung dịch B. Một bể chứa của hệ thống NFT có 120 lít nước. Tính lượng dung dịch A, B cần pha và cho biết thứ tự pha.`,
      steps: [
        r`Dung dịch A: $120 \times 5 = 600$ mL.`,
        r`Dung dịch B: $120 \times 5 = 600$ mL.`,
        r`Thứ tự: đổ 600 mL dung dịch A vào bể nước, khuấy đều; sau đó mới đổ 600 mL dung dịch B, khuấy đều.`,
        r`Đo pH và EC của dung dịch sau khi pha; nếu pH lệch khỏi khoảng 5,5 đến 6,5 thì điều chỉnh.`,
        r`Kết luận: cần 600 mL A và 600 mL B, pha lần lượt từng loại vào nước, không trộn A và B đậm đặc với nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ thống khí canh, rễ cây nhận chất dinh dưỡng bằng cách nào?`,
      options: [
        r`Rễ ngâm hoàn toàn trong thùng dung dịch đứng yên.`,
        r`Rễ cắm trong đất trộn phân.`,
        r`Rễ treo trong buồng kín, dung dịch được phun sương lên rễ theo chu kì.`,
        r`Rễ nằm trong lớp màng dung dịch mỏng chảy dưới đáy máng.`,
      ],
      answer: 2,
      explain: r`Đó là đặc trưng của khí canh. Rễ ngâm trong dung dịch đứng yên là thuỷ canh tĩnh; màng dung dịch mỏng chảy dưới máng là NFT.`,
    },
    {
      kind: "choice",
      q: r`Trong kĩ thuật màng dinh dưỡng (NFT), vì sao máng trồng phải đặt hơi dốc?`,
      options: [
        r`Để cây nhận nhiều ánh sáng hơn.`,
        r`Để dung dịch chảy thành lớp mỏng qua rễ rồi tự chảy về bể chứa.`,
        r`Để máng nhẹ hơn.`,
        r`Để rễ cây ngập sâu hoàn toàn trong dung dịch.`,
      ],
      answer: 1,
      explain: r`Độ dốc giúp dung dịch chảy thành màng mỏng và về bể. Rễ không ngập hoàn toàn mà một phần ở trong không khí để lấy oxygen.`,
    },
    {
      kind: "choice",
      q: r`Bể thuỷ canh có 80 lít nước, hướng dẫn pha 4 mL dung dịch A cho mỗi lít. Lượng dung dịch A cần pha là`,
      options: [r`20 mL.`, r`84 mL.`, r`3,2 mL.`, r`320 mL.`],
      answer: 3,
      steps: [r`Mỗi lít cần 4 mL dung dịch A.`, r`80 lít cần $80 \times 4 = 320$ mL.`, r`Vậy cần 320 mL dung dịch A.`],
    },
    {
      kind: "tf",
      q: r`Bạn Mai trồng xà lách thuỷ canh tĩnh trên sân thượng.`,
      statements: [
        {
          text: r`Mai nên để khoảng trống không khí giữa mặt dung dịch và đáy cốc trồng để phần trên của rễ lấy được oxygen.`,
          answer: true,
          explain: r`Dung dịch tĩnh không được sục khí, rễ cần một phần ở trong không khí để thở.`,
        },
        {
          text: r`pH dung dịch khoảng 5,5 đến 6,5 là phù hợp với phần lớn rau thuỷ canh.`,
          answer: true,
          explain: r`Trong khoảng này rễ hút được tốt hầu hết các chất dinh dưỡng.`,
        },
        {
          text: r`Có thể đổ trực tiếp dung dịch A đậm đặc vào dung dịch B đậm đặc rồi mới pha với nước.`,
          answer: false,
          explain: r`Trộn A và B đậm đặc làm một số chất kết tủa, cây không dùng được. Phải pha lần lượt từng loại vào nước.`,
        },
        {
          text: r`EC của dung dịch càng cao thì cây càng lớn nhanh.`,
          answer: false,
          explain: r`EC quá cao nghĩa là dung dịch quá đặc, rễ khó hút nước, cây có thể bị héo, cháy rễ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nhược điểm lớn nhất của khí canh so với thuỷ canh tĩnh là`,
      options: [
        r`phụ thuộc vào điện và vòi phun; mất điện hay tắc vòi thì rễ khô nhanh.`,
        r`rễ cây thiếu oxygen.`,
        r`tốn nhiều nước hơn trồng trên đất.`,
        r`không trồng được rau ăn lá.`,
      ],
      answer: 0,
      explain: r`Rễ khí canh treo trong không khí, chỉ sống nhờ sương dinh dưỡng phun định kì. Trái lại, khí canh cho rễ rất nhiều oxygen và tiết kiệm nước.`,
    },
  ],
};
