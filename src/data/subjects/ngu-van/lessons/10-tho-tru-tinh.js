// Ngữ văn 10, chương 3: đọc thơ trữ tình. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc thơ trữ tình: chủ thể trữ tình, hình ảnh, vần, nhịp",
  goals: [
    "Xác định được chủ thể trữ tình, đối tượng trữ tình và cảm hứng chủ đạo của bài thơ.",
    "Nhận biết vần (vần chân, vần lưng) và nhịp thơ, nêu được tác dụng của chúng.",
  ],
  blocks: [
    { type: "heading", text: "Ai đang nói trong bài thơ?" },
    {
      type: "text",
      text: "Thơ trữ tình bày tỏ trực tiếp cảm xúc, suy nghĩ. Người bày tỏ cảm xúc ấy là chủ thể trữ tình (còn gọi là nhân vật trữ tình). Chủ thể trữ tình có thể gần với tác giả, nhưng không phải lúc nào cũng là tác giả: nhà thơ có thể nhập vai một cô gái, một người lính, một đứa trẻ.",
    },
    {
      type: "list",
      items: [
        "Đối tượng trữ tình: cảm xúc hướng về ai, về điều gì.",
        "Cảm hứng chủ đạo: cảm xúc chính bao trùm bài thơ (yêu thương, nhớ nhung, tự hào, xót xa…).",
        "Hình ảnh thơ: những gì bài thơ vẽ ra, gợi cảm xúc.",
      ],
    },
    { type: "heading", text: "Vần và nhịp" },
    {
      type: "list",
      items: [
        "Vần chân: vần ở cuối dòng thơ. Vần lưng: chữ cuối dòng trước vần với một chữ giữa dòng sau (như lục bát: chữ 6 dòng sáu vần với chữ 6 dòng tám).",
        "Nhịp: cách ngắt dòng thơ thành từng nhóm chữ khi đọc. Lục bát thường nhịp chẵn 2/2/2; thơ bảy chữ thường nhịp 4/3 hoặc 3/4.",
        "Tác dụng: vần tạo sự liên kết, âm vang; nhịp chậm, đều gợi êm đềm, sâu lắng; nhịp ngắn, dồn dập gợi xúc động mạnh.",
      ],
    },
    {
      type: "key",
      title: "Tác dụng của nhịp phải gắn với cảm xúc",
      text: "Đừng viết “nhịp thơ hay”. Hãy nói nhịp ấy làm nổi bật cảm xúc gì: “nhịp 2/2/2 đều đặn, chậm rãi như tiếng ru, hợp với nỗi nhớ êm đềm”.",
    },
    {
      type: "text",
      text: "Đọc bốn dòng sau (viết cho bài học này):\n“Chiều về / qua ngõ / nhà ai\nKhói lam / níu lấy / bờ vai / mẹ hiền\nCon đi / khắp chốn / ưu phiền\nNhớ mùi / khói bếp / ngoài hiên / lại về.”",
    },
    {
      type: "example",
      q: "Chỉ ra vần, nhịp và chủ thể trữ tình của đoạn thơ; nêu tác dụng.",
      steps: [
        "Chủ thể trữ tình: người con đi xa (xưng “con”), nhớ quê, nhớ mẹ.",
        "Vần: “ai” (chữ 6 dòng một) vần với “vai” (chữ 6 dòng hai); “hiền” (chữ 8) vần với “phiền” (chữ 6 dòng ba); “phiền” vần với “hiên” (chữ 6 dòng bốn). Đó là vần lưng và vần chân của lục bát.",
        "Nhịp: 2/2/2 và 2/2/2/2, chậm rãi, đều đặn.",
        "Tác dụng: vần nối các dòng thành một mạch liền; nhịp chậm như lời ru, hợp với nỗi nhớ mẹ, nhớ quê êm đềm mà da diết.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Chủ thể trữ tình là gì?",
      options: [
        "Người bày tỏ cảm xúc, suy nghĩ trong bài thơ",
        "Người đọc bài thơ",
        "Người in bài thơ thành sách",
        "Nhân vật phản diện trong thơ",
      ],
      answer: 0,
      explain: "Chủ thể trữ tình là “người nói” trong bài thơ, người mang cảm xúc.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về chủ thể trữ tình, vần và nhịp.",
      statements: [
        { text: "Chủ thể trữ tình luôn luôn là chính tác giả.", answer: false, explain: "Nhà thơ có thể nhập vai một nhân vật khác." },
        { text: "Trong lục bát, chữ thứ 6 của dòng sáu vần với chữ thứ 6 của dòng tám.", answer: true, explain: "Đó là vần lưng đặc trưng của lục bát." },
        { text: "Nhịp ngắn, dồn dập thường gợi cảm xúc mạnh, gấp gáp.", answer: true, explain: "Nhịp thơ góp phần thể hiện trạng thái cảm xúc." },
        { text: "Vần chân là vần nằm ở giữa dòng thơ.", answer: false, explain: "Vần chân ở cuối dòng thơ." },
      ],
    },
    {
      kind: "choice",
      q: "Câu nào nêu tác dụng của nhịp thơ đúng cách nhất?",
      options: [
        "Nhịp thơ rất hay.",
        "Bài thơ có nhịp.",
        "Nhịp 2/2/2 chậm rãi, đều đặn như lời ru, phù hợp với nỗi nhớ mẹ êm đềm mà da diết.",
        "Nhịp thơ làm bài thơ dài hơn.",
      ],
      answer: 2,
      explain: "Câu trả lời tốt gọi tên nhịp và gắn nó với cảm xúc của bài thơ.",
    },
  ],
};
