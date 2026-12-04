// Ngữ văn 10, chương 2: cốt truyện, người kể chuyện, điểm nhìn. Định dạng bài học: src/data/README.md.
export default {
  title: "Cốt truyện, người kể chuyện và điểm nhìn",
  goals: [
    "Phân biệt cốt truyện đơn tuyến và đa tuyến, trình tự tuyến tính và phi tuyến tính.",
    "Xác định người kể chuyện (ngôi thứ nhất, ngôi thứ ba) và điểm nhìn.",
    "Nêu được tác dụng của cách chọn người kể và điểm nhìn.",
  ],
  blocks: [
    { type: "heading", text: "Cốt truyện" },
    {
      type: "text",
      text: "Cốt truyện là chuỗi sự kiện được sắp xếp theo một trật tự để kể. Cốt truyện đơn tuyến có một mạch chuyện chính; cốt truyện đa tuyến có nhiều mạch đan xen. Kể theo trình tự thời gian là tuyến tính; đảo trật tự (bắt đầu từ cuối, chen hồi tưởng) là phi tuyến tính.",
    },
    {
      type: "list",
      items: [
        "Kể tuyến tính: dễ theo dõi, phù hợp truyện dân gian, truyện thiếu nhi.",
        "Kể phi tuyến tính: tạo bất ngờ, làm nổi bật tâm trạng nhân vật (nhớ lại quá khứ), khiến người đọc phải ghép nối.",
      ],
    },
    { type: "heading", text: "Người kể chuyện" },
    {
      type: "list",
      items: [
        "Ngôi thứ nhất: người kể xưng “tôi”, thường là một nhân vật trong truyện. Kể chân thực, bộc lộ cảm xúc trực tiếp, nhưng chỉ biết những gì “tôi” thấy, nghe, nghĩ.",
        "Ngôi thứ ba: người kể giấu mình, gọi nhân vật bằng tên. Có thể biết hết mọi chuyện (người kể toàn tri), kể khách quan, linh hoạt.",
      ],
    },
    {
      type: "key",
      title: "Điểm nhìn",
      text: "Điểm nhìn là vị trí từ đó người kể quan sát và kể. Điểm nhìn bên ngoài chỉ thấy hành động, lời nói. Điểm nhìn bên trong đi vào suy nghĩ, cảm xúc của một nhân vật. Người kể ngôi thứ ba vẫn có thể mượn điểm nhìn của một nhân vật.",
    },
    {
      type: "text",
      text: "Đọc đoạn văn sau (viết cho bài học này):\n“Tôi đứng ở cổng trường rất lâu sau khi xe bố đã khuất. Lúc ấy tôi không khóc. Mãi mười năm sau, khi chính tôi đưa con đến lớp, tôi mới hiểu vì sao hôm ấy bố quay đi nhanh thế.”",
    },
    {
      type: "example",
      q: "Xác định người kể chuyện, trình tự kể và nêu tác dụng.",
      steps: [
        "Người kể xưng “tôi”: ngôi thứ nhất, là nhân vật trong truyện.",
        "Trình tự: kể chuyện ngày xưa (đứng ở cổng trường) rồi nhảy tới “mười năm sau”: phi tuyến tính, có hồi tưởng và đối chiếu quá khứ – hiện tại.",
        "Điểm nhìn: điểm nhìn của “tôi” ở hiện tại nhìn lại, nên thấy được điều ngày xưa chưa hiểu.",
        "Tác dụng: lời kể chân thực, giàu cảm xúc; khoảng cách mười năm làm bật lên sự thấu hiểu muộn màng về tình cha.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Truyện được kể bởi người giấu mình, gọi các nhân vật bằng tên, biết cả suy nghĩ của nhiều nhân vật. Người kể ấy là:",
      options: [
        "Ngôi thứ nhất, điểm nhìn bên ngoài",
        "Ngôi thứ hai",
        "Ngôi thứ nhất, nhân vật chính",
        "Ngôi thứ ba, người kể toàn tri",
      ],
      answer: 3,
      explain: "Giấu mình, gọi tên nhân vật là ngôi thứ ba; biết suy nghĩ của nhiều nhân vật là người kể toàn tri.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về cốt truyện và người kể chuyện.",
      statements: [
        { text: "Truyện bắt đầu từ kết cục rồi quay lại kể nguyên nhân là cách kể phi tuyến tính.", answer: true, explain: "Trật tự sự kiện bị đảo, không theo thời gian." },
        { text: "Người kể ngôi thứ nhất luôn biết hết suy nghĩ của mọi nhân vật.", answer: false, explain: "“Tôi” chỉ biết những gì mình thấy, nghe, nghĩ; suy nghĩ người khác chỉ là phỏng đoán." },
        { text: "Người kể ngôi thứ ba có thể kể qua điểm nhìn bên trong của một nhân vật.", answer: true, explain: "Ví dụ: kể ngôi thứ ba nhưng mọi thứ hiện ra qua cảm nhận của nhân vật chính." },
        { text: "Cốt truyện đa tuyến chỉ có một mạch sự kiện duy nhất.", answer: false, explain: "Đa tuyến có nhiều mạch sự kiện đan xen; một mạch là đơn tuyến." },
      ],
    },
    {
      kind: "choice",
      q: "Tác dụng nổi bật của người kể ngôi thứ nhất là gì?",
      options: [
        "Kể khách quan, biết hết mọi chuyện",
        "Tạo cảm giác chân thực, bộc lộ trực tiếp cảm xúc, suy nghĩ của người kể",
        "Không thể hiện được cảm xúc",
        "Chỉ dùng được cho truyện cổ tích",
      ],
      answer: 1,
      explain: "Người kể xưng “tôi” kể điều mình trải qua, nên lời kể chân thực, giàu cảm xúc.",
    },
  ],
};
