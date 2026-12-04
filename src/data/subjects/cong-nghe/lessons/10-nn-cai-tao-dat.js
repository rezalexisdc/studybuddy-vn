// Công nghệ 10 (Nông nghiệp), chương 2: Sử dụng, cải tạo và bảo vệ đất trồng.
const r = String.raw;

export default {
  title: "Sử dụng, cải tạo và bảo vệ đất trồng",
  goals: [
    r`Nêu được nguyên nhân hình thành và đặc điểm của đất chua, đất mặn, đất xám bạc màu, đất xói mòn.`,
    r`Giải thích được cơ sở của các biện pháp cải tạo từng loại đất.`,
    r`Tính được lượng vôi cần bón cho một thửa ruộng theo liều lượng khuyến cáo.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải cải tạo và bảo vệ đất?" },
    {
      type: "text",
      text: r`Đất trồng là tài nguyên có hạn. Nếu chỉ khai thác mà không bồi dưỡng, đất sẽ chua đi, nghèo dinh dưỡng, bị xói mòn và cho năng suất ngày càng thấp. Sử dụng đất hợp lí là vừa khai thác vừa cải tạo, bồi dưỡng: tăng vụ trên đất trồng được, chọn cây phù hợp với đất, luân canh, bón phân hữu cơ, không bỏ đất trống.`,
    },

    { type: "heading", text: "Đất chua" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: mưa nhiều rửa trôi các ion kiềm ($\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$, $\mathrm{K^+}$...) khỏi keo đất, thay bằng $\mathrm{H^+}$ và $\mathrm{Al^{3+}}$; bón nhiều phân hoá học có tính chua; chất hữu cơ phân giải tạo ra acid.`,
        r`Đặc điểm: pH thấp, nghèo dinh dưỡng, vi sinh vật có ích hoạt động kém; nhôm, sắt di động nhiều có thể gây độc cho cây.`,
        r`Cải tạo: bón vôi để khử chua (ion $\mathrm{Ca^{2+}}$ đẩy $\mathrm{H^+}$, $\mathrm{Al^{3+}}$ ra khỏi keo đất); bón phân hữu cơ; bón phân cân đối; trồng cây chịu chua hoặc cây họ đậu; tưới tiêu hợp lí.`,
      ],
    },

    { type: "heading", text: "Đất mặn" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: nước biển tràn vào hoặc ngấm vào đất ở vùng ven biển; nước ngầm mặn dâng lên. Đất chứa nhiều muối tan, chủ yếu là $\mathrm{NaCl}$, $\mathrm{Na_2SO_4}$.`,
        r`Đặc điểm: nhiều ion $\mathrm{Na^+}$ trên keo đất; đất dính, khi khô thì nứt nẻ, cứng; dung dịch đất đặc làm rễ cây khó hút nước, cây héo dù đất ẩm.`,
        r`Cải tạo: đắp đê ngăn nước biển; xây hệ thống thuỷ lợi để rửa mặn bằng nước ngọt; bón vôi (ion $\mathrm{Ca^{2+}}$ đẩy $\mathrm{Na^+}$ ra khỏi keo, rồi rửa trôi đi); bón phân hữu cơ; trồng cây chịu mặn (cói, sú, vẹt, đước) trước khi trồng lúa, hoa màu.`,
      ],
    },

    { type: "heading", text: "Đất xám bạc màu" },
    {
      type: "list",
      items: [
        r`Thường gặp ở vùng trung du, đồi thoải. Nguyên nhân: đất có nhiều cát, nằm ở địa hình dốc thoải nên các hạt sét, keo và chất dinh dưỡng bị nước rửa trôi xuống sâu hoặc xuống chỗ thấp; canh tác lâu năm mà không bồi dưỡng đất.`,
        r`Đặc điểm: tầng đất mặt mỏng, nhiều cát, ít sét và keo; nghèo chất dinh dưỡng và mùn; thường chua; vi sinh vật ít, hoạt động kém.`,
        r`Cải tạo: cày sâu dần kết hợp bón phân hữu cơ để làm dày tầng đất mặt; bón vôi; bón phân hoá học hợp lí, chia nhiều lần; luân canh với cây họ đậu; tưới tiêu hợp lí.`,
      ],
    },

    { type: "heading", text: "Đất xói mòn mạnh trơ sỏi đá" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: đất dốc bị mất lớp thực vật che phủ (phá rừng, đốt nương), mưa lớn cuốn trôi lớp đất mặt.`,
        r`Đặc điểm: tầng đất mặt mỏng hoặc mất hẳn, nhiều sỏi đá, nghèo dinh dưỡng và mùn, thường chua.`,
        r`Biện pháp công trình: làm ruộng bậc thang, đắp bờ, đào rãnh, mương theo đường đồng mức để giảm tốc độ dòng chảy.`,
        r`Biện pháp nông học, sinh học: trồng cây theo đường đồng mức, trồng băng cây xanh, trồng xen, che phủ đất quanh năm, nông lâm kết hợp, trồng rừng đầu nguồn, bón phân hữu cơ.`,
      ],
    },
    {
      type: "key",
      title: "Nhớ cơ sở khoa học",
      text: r`Vôi khử chua và đẩy $\mathrm{Na^+}$ khỏi keo đất. Phân hữu cơ cung cấp mùn, tăng keo đất, làm đất tơi xốp, nuôi vi sinh vật. Thuỷ lợi rửa mặn, rửa chua. Che phủ và làm đất theo đường đồng mức chống xói mòn.`,
    },

    {
      type: "example",
      q: r`Một thửa ruộng chua rộng 2 400 m². Liều lượng vôi khuyến cáo cho loại đất này là 800 kg/ha. Vôi được bán theo bao 25 kg. Cần mua bao nhiêu bao vôi?`,
      steps: [
        r`Đổi diện tích: 1 ha = 10 000 m², nên $2\,400$ m² $= 0{,}24$ ha.`,
        r`Lượng vôi cần: $800 \times 0{,}24 = 192$ kg.`,
        r`Số bao: $192 : 25 = 7{,}68$ bao.`,
        r`Không mua được nửa bao nên làm tròn lên.`,
        r`Kết luận: cần 192 kg vôi, tức phải mua 8 bao.`,
      ],
    },
    {
      type: "example",
      q: r`Một sườn đồi dốc ở vùng núi sau nhiều năm trồng sắn liên tục, cuốc đất trơ ra, mùa mưa nước chảy đục ngầu cuốn đất xuống chân đồi. Hãy đề xuất cách sử dụng và bảo vệ đất ở đây.`,
      steps: [
        r`Chẩn đoán: đất dốc, không được che phủ nên bị xói mòn; trồng sắn liên tục làm đất nghèo dinh dưỡng.`,
        r`Giảm dòng chảy: làm ruộng bậc thang hoặc trồng các băng cây xanh (cỏ, cây họ đậu) theo đường đồng mức.`,
        r`Che phủ đất: trồng xen cây họ đậu với sắn, phủ rơm, cỏ khô lên mặt đất trong mùa mưa.`,
        r`Bồi dưỡng đất: bón phân hữu cơ, luân canh sắn với cây họ đậu; đỉnh đồi nên trồng rừng (nông lâm kết hợp).`,
        r`Kết luận: phối hợp biện pháp công trình (bậc thang, băng cây) và biện pháp nông học (xen canh, che phủ, bón hữu cơ, luân canh).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao bón vôi giúp cải tạo đất mặn?`,
      options: [
        r`Vôi hút hết nước mặn trong đất.`,
        r`Ion $\mathrm{Ca^{2+}}$ đẩy $\mathrm{Na^+}$ ra khỏi keo đất, sau đó $\mathrm{Na^+}$ được nước rửa trôi.`,
        r`Vôi cung cấp nhiều đạm cho cây.`,
        r`Vôi biến muối $\mathrm{NaCl}$ thành chất hữu cơ.`,
      ],
      answer: 1,
      explain: r`Canxi trao đổi chỗ với natri trên keo đất. Natri bị đẩy ra dung dịch đất và bị nước ngọt rửa đi. Vôi không cung cấp đạm và không hút nước.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào đúng với đất xám bạc màu?`,
      options: [
        r`Tầng đất mặt dày, giàu mùn, nhiều sét.`,
        r`Nhiều muối $\mathrm{NaCl}$, đất dính.`,
        r`Đất kiềm, pH lớn hơn 8.`,
        r`Tầng đất mặt mỏng, nhiều cát, nghèo dinh dưỡng, thường chua.`,
      ],
      answer: 3,
      explain: r`Đất xám bạc màu bị rửa trôi sét, keo và chất dinh dưỡng nên nghèo, nhiều cát, chua. Nhiều muối và đất dính là đặc điểm đất mặn.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp nào là biện pháp công trình chống xói mòn đất dốc?`,
      options: [
        r`Làm ruộng bậc thang.`,
        r`Bón phân hữu cơ.`,
        r`Trồng xen cây họ đậu.`,
        r`Phủ rơm lên mặt đất.`,
      ],
      answer: 0,
      explain: r`Ruộng bậc thang thay đổi hình dạng mặt đất để giảm độ dốc và tốc độ dòng chảy, nên là biện pháp công trình. Ba biện pháp còn lại là biện pháp nông học, sinh học.`,
    },
    {
      kind: "choice",
      q: r`Một ruộng chua rộng 1 800 m² cần bón vôi với liều 600 kg/ha. Lượng vôi cần bón là`,
      options: [r`10,8 kg.`, r`33,3 kg.`, r`108 kg.`, r`1 080 kg.`],
      answer: 2,
      steps: [
        r`Đổi diện tích: $1\,800$ m² $= 0{,}18$ ha.`,
        r`Lượng vôi: $600 \times 0{,}18 = 108$ kg.`,
        r`Vậy cần 108 kg vôi. Đáp án 1 080 kg là do đổi nhầm 1 800 m² thành 1,8 ha.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một vùng đất ven biển bị nước mặn xâm nhập vào mùa khô. Người dân bàn cách cải tạo.`,
      statements: [
        {
          text: r`Đắp đê ngăn nước biển và làm kênh dẫn nước ngọt để rửa mặn là biện pháp cần thiết.`,
          answer: true,
          explain: r`Phải ngăn nước mặn vào và có nước ngọt để rửa muối ra khỏi đất.`,
        },
        {
          text: r`Nên trồng lúa ngay trên đất còn mặn rồi mới tính chuyện cải tạo.`,
          answer: false,
          explain: r`Lúa thường chịu mặn kém. Nên rửa mặn, trồng cây chịu mặn trước (như cói) rồi mới chuyển dần sang lúa.`,
        },
        {
          text: r`Bón phân hữu cơ giúp đất mặn tơi xốp hơn và tăng hoạt động của vi sinh vật.`,
          answer: true,
          explain: r`Mùn từ phân hữu cơ cải thiện kết cấu đất và nuôi vi sinh vật có ích.`,
        },
        {
          text: r`Cây trên đất mặn héo vì đất mặn luôn thiếu nước.`,
          answer: false,
          explain: r`Đất mặn có thể vẫn ẩm. Cây héo vì dung dịch đất quá đặc muối nên rễ khó hút được nước.`,
        },
      ],
    },
  ],
};
