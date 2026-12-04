// Tin học 10, chủ đề 1 (chung): Dữ liệu âm thanh và hình ảnh.
const r = String.raw;

export default {
  title: "Dữ liệu âm thanh và hình ảnh",
  goals: [
    r`Hiểu cách số hoá âm thanh: lấy mẫu với một tần số, lưu mỗi mẫu bằng một số bit, theo một hay nhiều kênh.`,
    r`Hiểu ảnh bitmap gồm các điểm ảnh; biết độ phân giải và độ sâu màu.`,
    r`Tính được dung lượng của tệp âm thanh và ảnh không nén; phân biệt nén có mất mát và nén không mất mát.`,
  ],
  blocks: [
    { type: "heading", text: "Số hoá âm thanh" },
    {
      type: "text",
      text: r`Âm thanh là sóng, biến đổi liên tục theo thời gian. Máy tính chỉ lưu được các con số, nên phải số hoá: cứ sau một khoảng thời gian rất ngắn, máy đo độ lớn của sóng một lần (lấy mẫu) rồi ghi số đo đó bằng một dãy bit.`,
    },
    {
      type: "list",
      items: [
        r`Tần số lấy mẫu: số lần đo trong một giây, đơn vị Hz. Âm thanh chất lượng CD lấy mẫu 44 100 lần mỗi giây (44,1 kHz).`,
        r`Độ sâu bit (số bit mỗi mẫu): mỗi số đo được lưu bằng bao nhiêu bit. 16 bit cho $2^{16} = 65\,536$ mức khác nhau.`,
        r`Số kênh: 1 kênh (mono) hoặc 2 kênh (stereo, tiếng trái và tiếng phải riêng).`,
      ],
    },
    {
      type: "text",
      text: r`Tần số lấy mẫu càng cao và độ sâu bit càng lớn thì âm thanh số càng giống âm thanh thật, nhưng tệp càng nặng.`,
    },
    {
      type: "key",
      title: "Dung lượng âm thanh không nén",
      text: r`Dung lượng (bit) = tần số lấy mẫu (Hz) × số bit mỗi mẫu × số kênh × thời gian (giây). Chia cho 8 để ra byte, rồi chia tiếp cho 1024 để ra KB, MB.`,
    },
    {
      type: "example",
      q: r`Một bản ghi âm chất lượng CD: tần số lấy mẫu 44 100 Hz, 16 bit mỗi mẫu, stereo (2 kênh), dài 1 phút. Tệp không nén chiếm bao nhiêu MB (làm tròn đến hàng phần trăm)?`,
      steps: [
        r`Đổi thời gian ra giây: 1 phút = 60 giây.`,
        r`Số bit: $44\,100 \times 16 \times 2 \times 60 = 84\,672\,000$ bit.`,
        r`Đổi ra byte: $84\,672\,000 : 8 = 10\,584\,000$ byte.`,
        r`Đổi ra MB: $10\,584\,000 : 1024 : 1024 \approx 10{,}09$ MB.`,
        r`Một phút nhạc chất lượng CD không nén chiếm khoảng 10,09 MB.`,
      ],
    },
    { type: "heading", text: "Ảnh bitmap" },
    {
      type: "text",
      text: r`Phóng to hết cỡ một bức ảnh chụp, bạn thấy nó gồm rất nhiều ô vuông nhỏ, mỗi ô một màu. Mỗi ô là một điểm ảnh (pixel). Ảnh lưu theo cách này gọi là ảnh bitmap (ảnh điểm ảnh).`,
    },
    {
      type: "list",
      items: [
        r`Độ phân giải: số điểm ảnh theo chiều ngang × chiều dọc, ví dụ 1920 × 1080. Nhiều điểm ảnh thì ảnh càng nét.`,
        r`Độ sâu màu: số bit dùng cho màu của một điểm ảnh. Ảnh màu thường dùng 24 bit: 8 bit cho đỏ (R), 8 bit cho xanh lục (G), 8 bit cho xanh lam (B). 24 bit cho $2^{24} = 16\,777\,216$ màu, khoảng 16,7 triệu màu.`,
        r`Ảnh đen trắng chỉ cần 1 bit mỗi điểm (0 là trắng, 1 là đen, hoặc ngược lại).`,
      ],
    },
    {
      type: "key",
      title: "Dung lượng ảnh không nén",
      text: r`Dung lượng (bit) = số điểm ảnh ngang × số điểm ảnh dọc × độ sâu màu. Với ảnh 24 bit, mỗi điểm ảnh chiếm đúng 3 byte.`,
    },
    {
      type: "example",
      q: r`Một ảnh có độ phân giải 1920 × 1080, độ sâu màu 24 bit. Ảnh không nén chiếm bao nhiêu MB (làm tròn đến hàng phần trăm)?`,
      steps: [
        r`Số điểm ảnh: $1920 \times 1080 = 2\,073\,600$.`,
        r`Mỗi điểm 24 bit = 3 byte, nên dung lượng là $2\,073\,600 \times 3 = 6\,220\,800$ byte.`,
        r`Đổi ra MB: $6\,220\,800 : 1024 : 1024 \approx 5{,}93$ MB.`,
        r`Ảnh không nén chiếm khoảng 5,93 MB.`,
      ],
    },
    { type: "heading", text: "Nén dữ liệu" },
    {
      type: "text",
      text: r`Tệp không nén rất nặng, nên người ta nén để tiết kiệm bộ nhớ và truyền qua mạng nhanh hơn. Có hai kiểu nén:`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Nén không mất mát", "Nén có mất mát"],
        rows: [
          ["Cách làm", "Viết gọn dữ liệu, giải nén lấy lại đúng y nguyên bản gốc", "Bỏ bớt những chi tiết mắt, tai người khó nhận ra"],
          ["Ưu điểm", "Không mất chút dữ liệu nào", "Tệp nhỏ hơn nhiều"],
          ["Hạn chế", "Tệp thường giảm ít hơn", "Không khôi phục được bản gốc; nén nhiều lần hoặc nén quá mạnh thì chất lượng giảm rõ"],
          ["Ví dụ", "ZIP (mọi loại tệp), ảnh PNG", "Nhạc MP3, ảnh JPG, phim MP4"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ví dụ: một bài hát 3 phút chất lượng CD không nén chiếm khoảng 30 MB, nén thành MP3 thông thường chỉ còn khoảng 3 MB mà nghe vẫn tốt. Văn bản, chương trình, bảng tính thì phải nén không mất mát (như ZIP): mất một kí tự hay một bit cũng làm hỏng tệp.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi số hoá âm thanh, "tần số lấy mẫu 48 kHz" có nghĩa là gì?`,
      options: [
        r`Mỗi mẫu được lưu bằng 48 bit`,
        r`Âm thanh có 48 kênh`,
        r`Tệp âm thanh dài 48 giây`,
        r`Máy đo độ lớn của sóng âm 48 000 lần mỗi giây`,
      ],
      answer: 3,
      explain: r`Tần số lấy mẫu là số lần lấy mẫu trong một giây. 48 kHz = 48 000 Hz, tức 48 000 lần mỗi giây. Số bit mỗi mẫu là độ sâu bit, còn số kênh là mono hay stereo.`,
    },
    {
      kind: "short",
      q: r`Một ảnh có độ phân giải 640 × 480, độ sâu màu 24 bit, không nén. Ảnh chiếm bao nhiêu KB?`,
      answer: "900",
      steps: [
        r`Số điểm ảnh: $640 \times 480 = 307\,200$.`,
        r`24 bit = 3 byte mỗi điểm: $307\,200 \times 3 = 921\,600$ byte.`,
        r`Đổi ra KB: $921\,600 : 1024 = 900$ KB.`,
        r`Đáp án: 900.`,
      ],
    },
    {
      kind: "short",
      q: r`Ghi âm giọng nói với tần số lấy mẫu 8000 Hz, 8 bit mỗi mẫu, 1 kênh (mono), trong 10 giây, không nén. Tệp chiếm bao nhiêu KB (làm tròn đến hàng đơn vị)?`,
      answer: "78",
      steps: [
        r`Số bit: $8000 \times 8 \times 1 \times 10 = 640\,000$ bit.`,
        r`Đổi ra byte: $640\,000 : 8 = 80\,000$ byte.`,
        r`Đổi ra KB: $80\,000 : 1024 = 78{,}125$ KB.`,
        r`Làm tròn đến hàng đơn vị: 78. Đáp án: 78.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bạn cần gửi cho thầy giáo một tệp bài làm Python và một tệp bảng tính, sao cho tệp nhỏ lại mà nội dung không sai một kí tự nào. Nên dùng cách nào?`,
      options: [
        r`Nén thành tệp ZIP`,
        r`Chuyển sang ảnh JPG rồi gửi`,
        r`Chuyển sang MP3`,
        r`Nén có mất mát với mức nén cao nhất`,
      ],
      answer: 0,
      explain: r`ZIP là nén không mất mát: giải nén ra đúng y bản gốc. JPG, MP3 và các kiểu nén có mất mát bỏ bớt dữ liệu, không dùng được cho chương trình hay bảng tính.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về âm thanh và hình ảnh số (tính 1 KB = 1024 byte, 1 MB = 1024 KB).`,
      statements: [
        {
          text: r`Âm thanh 48 000 Hz, 16 bit, stereo, không nén, mỗi giây chiếm 192 000 byte.`,
          answer: true,
          steps: [
            r`Số bit mỗi giây: $48\,000 \times 16 \times 2 = 1\,536\,000$ bit.`,
            r`Đổi ra byte: $1\,536\,000 : 8 = 192\,000$ byte. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Tăng độ sâu màu của ảnh từ 8 bit lên 24 bit (giữ nguyên độ phân giải) thì dung lượng ảnh không nén tăng gấp 3.`,
          answer: true,
          explain: r`Dung lượng tỉ lệ với số bit mỗi điểm ảnh. Số điểm ảnh không đổi, số bit mỗi điểm tăng từ 8 lên 24, tức gấp 3, nên dung lượng gấp 3.`,
        },
        {
          text: r`Ảnh JPG được nén không mất mát, nên giải nén luôn được đúng y ảnh gốc.`,
          answer: false,
          explain: r`JPG là kiểu nén có mất mát: nó bỏ bớt chi tiết khó nhận ra bằng mắt, không khôi phục được ảnh gốc. PNG mới là định dạng ảnh nén không mất mát.`,
        },
        {
          text: r`Ảnh 800 × 600 điểm, 24 bit, không nén, chiếm hơn 2 MB.`,
          answer: false,
          steps: [
            r`$800 \times 600 \times 3 = 1\,440\,000$ byte.`,
            r`$1\,440\,000 : 1024 : 1024 \approx 1{,}37$ MB.`,
            r`1,37 MB nhỏ hơn 2 MB. Phát biểu sai.`,
          ],
        },
      ],
    },
  ],
};
