// Địa lí 10, chương 2: Hệ quả địa lí các chuyển động của Trái Đất.
export default {
  title: "Hệ quả địa lí các chuyển động của Trái Đất",
  goals: [
    "Trình bày được hệ quả của chuyển động tự quay: ngày đêm luân phiên, giờ trên Trái Đất, sự lệch hướng chuyển động.",
    "Trình bày được hệ quả của chuyển động quanh Mặt Trời: chuyển động biểu kiến của Mặt Trời, các mùa, ngày đêm dài ngắn khác nhau.",
    "Tính được giờ ở các múi giờ khác nhau và góc nhập xạ lúc giữa trưa.",
  ],
  blocks: [
    { type: "heading", text: "Chuyển động tự quay quanh trục" },
    {
      type: "text",
      text: "Trái Đất tự quay quanh trục theo hướng từ tây sang đông, một vòng hết khoảng 24 giờ. Trục Trái Đất nghiêng một góc 66°33' so với mặt phẳng quỹ đạo.",
    },
    {
      type: "list",
      items: [
        "Ngày đêm luân phiên: Trái Đất hình cầu nên luôn có một nửa được chiếu sáng (ngày) và một nửa trong tối (đêm). Nhờ tự quay, mọi nơi lần lượt có ngày và đêm.",
        "Giờ trên Trái Đất: bề mặt Trái Đất chia thành 24 múi giờ, mỗi múi rộng 15° kinh tuyến. Hai múi cạnh nhau chênh nhau 1 giờ. Múi giờ số 0 đi qua đài thiên văn Grin-uých (Luân Đôn).",
        "Đường chuyển ngày quốc tế: lấy theo kinh tuyến 180°. Đi từ tây sang đông qua đường này thì lùi lại một ngày; đi từ đông sang tây thì tăng thêm một ngày.",
        "Lệch hướng chuyển động: các vật chuyển động trên bề mặt Trái Đất (gió, dòng biển, dòng sông) bị lệch về bên phải ở bán cầu Bắc và về bên trái ở bán cầu Nam, nếu nhìn theo hướng chuyển động.",
      ],
    },
    {
      type: "key",
      title: "Tính giờ nhanh",
      text: "Giờ nơi cần tìm = giờ nơi đã biết + (số múi giờ nơi cần tìm − số múi giờ nơi đã biết). Múi giờ phía đông kinh tuyến gốc mang dấu cộng, phía tây mang dấu trừ. Kết quả quá 24 giờ thì sang ngày hôm sau, âm thì lùi về ngày hôm trước.",
    },
    {
      type: "example",
      q: "Lúc 20 giờ ngày 1 tháng 1 ở Hà Nội (múi giờ +7), ở Tô-ki-ô (múi giờ +9) và Niu Oóc (múi giờ −5) là mấy giờ, ngày nào?",
      steps: [
        "Tô-ki-ô: chênh lệch +9 − 7 = +2 giờ, nên 20 + 2 = 22 giờ ngày 1 tháng 1.",
        "Niu Oóc: chênh lệch −5 − 7 = −12 giờ, nên 20 − 12 = 8 giờ.",
        "8 giờ vẫn là số dương, nên vẫn là ngày 1 tháng 1.",
        "Đáp số: Tô-ki-ô 22 giờ ngày 1/1; Niu Oóc 8 giờ ngày 1/1.",
      ],
    },
    { type: "heading", text: "Chuyển động quanh Mặt Trời" },
    {
      type: "text",
      text: "Trái Đất chuyển động quanh Mặt Trời theo hướng từ tây sang đông, một vòng hết khoảng 365 ngày 6 giờ. Trong khi chuyển động, trục Trái Đất luôn nghiêng và không đổi phương.",
    },
    {
      type: "list",
      items: [
        "Chuyển động biểu kiến của Mặt Trời: ta thấy Mặt Trời lên thiên đỉnh (chiếu thẳng góc lúc giữa trưa) lần lượt ở các vĩ độ từ chí tuyến Nam (23°27'N) đến chí tuyến Bắc (23°27'B) rồi quay lại. Đây là chuyển động \"nhìn thấy\", không phải thật.",
        "Ngày 21/3 và 23/9: Mặt Trời lên thiên đỉnh ở xích đạo; ngày 22/6 ở chí tuyến Bắc; ngày 22/12 ở chí tuyến Nam.",
        "Các nơi nằm giữa hai chí tuyến có Mặt Trời lên thiên đỉnh hai lần trong năm; đúng ở chí tuyến chỉ một lần; ngoài hai chí tuyến không có lần nào.",
        "Các mùa: do trục nghiêng không đổi phương nên hai bán cầu lần lượt ngả về phía Mặt Trời. Bán cầu Bắc có mùa hạ vào khoảng tháng 6 - 8 thì bán cầu Nam đang là mùa đông, và ngược lại.",
        "Ngày đêm dài ngắn theo mùa và theo vĩ độ: mùa hạ ngày dài hơn đêm, mùa đông đêm dài hơn ngày. Xích đạo quanh năm ngày dài bằng đêm. Càng xa xích đạo, chênh lệch càng lớn. Từ vòng cực về cực có hiện tượng ngày dài 24 giờ hoặc đêm dài 24 giờ.",
      ],
    },
    {
      type: "key",
      title: "Góc nhập xạ lúc giữa trưa",
      text: "Góc nhập xạ = 90° − (khoảng cách vĩ độ giữa địa điểm và nơi Mặt Trời đang lên thiên đỉnh). Nếu hai nơi cùng bán cầu thì lấy hiệu hai vĩ độ; khác bán cầu thì lấy tổng. Lấy vĩ độ chí tuyến là 23,5° khi tính gần đúng.",
    },
    {
      type: "example",
      q: "Tính góc nhập xạ lúc giữa trưa tại một địa điểm ở vĩ độ 21°B vào ngày 22/6 và ngày 22/12 (lấy vĩ độ chí tuyến là 23,5°).",
      steps: [
        "Ngày 22/6, Mặt Trời lên thiên đỉnh ở chí tuyến Bắc (23,5°B), cùng bán cầu với địa điểm.",
        "Khoảng cách vĩ độ: 23,5 − 21 = 2,5°. Góc nhập xạ: 90 − 2,5 = 87,5°.",
        "Ngày 22/12, Mặt Trời lên thiên đỉnh ở chí tuyến Nam (23,5°N), khác bán cầu.",
        "Khoảng cách vĩ độ: 21 + 23,5 = 44,5°. Góc nhập xạ: 90 − 44,5 = 45,5°.",
        "Đáp số: 87,5° vào ngày 22/6 và 45,5° vào ngày 22/12. Góc nhập xạ mùa hạ lớn hơn nên mùa hạ nóng hơn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Ở bán cầu Bắc, các vật chuyển động theo hướng kinh tuyến bị lệch về phía nào (nhìn theo hướng chuyển động)?",
      options: ["Bên trái.", "Bên phải.", "Không bị lệch.", "Lệch lên phía trên."],
      answer: 1,
      explain: "Do Trái Đất tự quay từ tây sang đông, vật chuyển động ở bán cầu Bắc lệch về bên phải, ở bán cầu Nam lệch về bên trái.",
    },
    {
      kind: "choice",
      q: "Nguyên nhân chủ yếu sinh ra các mùa trong năm là",
      options: [
        "Trái Đất tự quay quanh trục.",
        "khoảng cách từ Trái Đất đến Mặt Trời thay đổi nhiều.",
        "trục Trái Đất nghiêng và không đổi phương khi chuyển động quanh Mặt Trời.",
        "Mặt Trời tự quay quanh trục.",
      ],
      answer: 2,
      explain: "Vì trục nghiêng và không đổi phương, mỗi bán cầu lần lượt ngả về phía Mặt Trời rồi chếch xa Mặt Trời, nên lượng nhiệt nhận được thay đổi theo thời gian trong năm.",
    },
    {
      kind: "short",
      q: "Một trận bóng đá diễn ra ở Luân Đôn (múi giờ số 0) lúc 6 giờ sáng. Khi đó ở Việt Nam (múi giờ +7) là mấy giờ? (Ghi số giờ, dùng cách tính 0 - 24 giờ.)",
      answer: "13",
      steps: ["Chênh lệch múi giờ: +7 − 0 = +7 giờ.", "Giờ Việt Nam: 6 + 7 = 13 giờ.", "Đáp số: 13 (cùng ngày)."],
    },
    {
      kind: "short",
      q: "Tính góc nhập xạ lúc giữa trưa ngày 22/12 tại địa điểm ở vĩ độ 10°B (lấy vĩ độ chí tuyến là 23,5°). Kết quả tính bằng độ.",
      answer: "56,5",
      steps: [
        "Ngày 22/12, Mặt Trời lên thiên đỉnh ở chí tuyến Nam (23,5°N), khác bán cầu với địa điểm.",
        "Khoảng cách vĩ độ: 10 + 23,5 = 33,5°.",
        "Góc nhập xạ: 90 − 33,5 = 56,5°.",
      ],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về hệ quả chuyển động quanh Mặt Trời của Trái Đất.",
      statements: [
        {
          text: "Vào ngày 22/6, bán cầu Bắc có thời gian ban ngày dài nhất trong năm.",
          answer: true,
          explain: "Ngày 22/6 Mặt Trời lên thiên đỉnh ở chí tuyến Bắc, bán cầu Bắc ngả về phía Mặt Trời nhiều nhất nên ngày dài nhất, đêm ngắn nhất.",
        },
        {
          text: "Ở xích đạo, quanh năm ngày và đêm dài bằng nhau.",
          answer: true,
          explain: "Đường phân chia sáng tối luôn chia đôi xích đạo, nên ở xích đạo ngày luôn bằng đêm (khoảng 12 giờ).",
        },
        {
          text: "Một địa điểm ở vĩ độ 21°B có Mặt Trời lên thiên đỉnh một lần trong năm.",
          answer: false,
          explain: "21°B nằm giữa xích đạo và chí tuyến Bắc, nên Mặt Trời lên thiên đỉnh hai lần trong năm (một lần trên đường lên chí tuyến, một lần trên đường về).",
        },
        {
          text: "Ngày 22/12, ở vòng cực Bắc có ngày dài 24 giờ.",
          answer: false,
          explain: "Ngày 22/12 bán cầu Bắc là mùa đông, vòng cực Bắc có đêm dài 24 giờ. Ngày dài 24 giờ xảy ra ở vòng cực Bắc vào ngày 22/6.",
        },
      ],
    },
  ],
};
