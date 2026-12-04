// Vật lí 12, chương 4: Ứng dụng của vật lí hạt nhân và an toàn phóng xạ.
const r = String.raw;

export default {
  title: "Ứng dụng của vật lí hạt nhân và an toàn phóng xạ",
  goals: [
    r`Nêu được các ứng dụng của đồng vị phóng xạ trong y học, công nghiệp, nông nghiệp, khảo cổ và sơ lược về nhà máy điện hạt nhân.`,
    r`Tính được tuổi của mẫu vật bằng phương pháp carbon $^{14}_{6}\mathrm{C}$.`,
    r`Nhận biết được biển cảnh báo phóng xạ và vận dụng được ba nguyên tắc an toàn: thời gian, khoảng cách, che chắn.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Tia phóng xạ không màu, không mùi, không gây cảm giác gì khi chiếu vào người, nên nghe đến là nhiều người sợ. Nhưng cũng chính nó giúp bác sĩ tìm ra khối u, giúp nhà khảo cổ biết một mẩu than đã bao nhiêu nghìn năm tuổi, giúp nhà máy tạo ra điện. Hiểu đúng thì dùng được và tự bảo vệ được.`,
    },
    { type: "heading", text: "Phương pháp đánh dấu phóng xạ" },
    {
      type: "text",
      text: r`Các đồng vị của cùng một nguyên tố có tính chất hoá học giống nhau. Nếu trộn một lượng nhỏ đồng vị phóng xạ vào chất cần theo dõi, nó sẽ đi cùng đường với chất đó. Dùng máy đo tia phóng xạ, ta biết chất ấy đang ở đâu, nhiều hay ít. Đồng vị phóng xạ dùng như vậy gọi là nguyên tử đánh dấu.`,
    },
    { type: "heading", text: "Ứng dụng trong y học" },
    {
      type: "list",
      items: [
        r`Chẩn đoán: đưa vào cơ thể một lượng nhỏ dược chất chứa đồng vị phóng xạ có chu kì bán rã ngắn, rồi dùng máy ghi tia $\gamma$ phát ra để chụp ảnh cơ quan cần khám. Ví dụ: technetium $^{99m}\mathrm{Tc}$ (chu kì bán rã khoảng 6 giờ) để chụp xương, tim; fluorine $^{18}_{9}\mathrm{F}$ trong chụp cắt lớp PET.`,
        r`Điều trị (xạ trị): dùng tia phóng xạ để tiêu diệt tế bào ung thư. Ví dụ: chiếu tia $\gamma$ của nguồn cobalt $^{60}_{27}\mathrm{Co}$ từ ngoài vào khối u; cho bệnh nhân uống iodine $^{131}_{53}\mathrm{I}$ để điều trị bệnh tuyến giáp, vì tuyến giáp hấp thụ iodine rất mạnh.`,
        r`Khử trùng dụng cụ y tế (bơm kim tiêm, băng gạc) bằng tia $\gamma$ mà không cần đun nóng.`,
      ],
    },
    { type: "heading", text: r`Xác định tuổi bằng carbon $^{14}_{6}\mathrm{C}$` },
    {
      type: "text",
      text: r`Trong khí quyển luôn có một tỉ lệ rất nhỏ carbon phóng xạ $^{14}_{6}\mathrm{C}$ (chu kì bán rã 5 730 năm), tỉ lệ này gần như không đổi. Cây cối hấp thụ khí carbon dioxide, động vật ăn thực vật, nên khi còn sống, tỉ lệ $^{14}_{6}\mathrm{C}$ trong cơ thể sinh vật bằng tỉ lệ trong khí quyển. Khi sinh vật chết, nó không hấp thụ thêm carbon nữa, lượng $^{14}_{6}\mathrm{C}$ cứ giảm dần theo định luật phóng xạ.`,
    },
    {
      type: "key",
      title: "Tính tuổi mẫu vật",
      text: r`Gọi $H_0$ là độ phóng xạ của mẫu còn tươi (cùng loại, cùng khối lượng), $H$ là độ phóng xạ của mẫu cổ. Từ $H = H_0 \cdot 2^{-t/T}$ suy ra tuổi của mẫu: $t = T \log_2 \dfrac{H_0}{H} = \dfrac{T}{\ln 2} \ln \dfrac{H_0}{H}$, với $T = 5\,730$ năm. Phương pháp này dùng tốt cho các mẫu có nguồn gốc sinh vật (gỗ, than, xương, vải) không quá khoảng 50 000 năm tuổi.`,
    },
    {
      type: "example",
      q: r`Một mẩu xương động vật tìm thấy trong hang đá có độ phóng xạ của $^{14}_{6}\mathrm{C}$ chỉ bằng 20% so với một mẩu xương tươi cùng loại, cùng khối lượng. Chu kì bán rã của $^{14}_{6}\mathrm{C}$ là 5 730 năm. Ước tính tuổi của mẩu xương.`,
      steps: [
        r`Ta có $\dfrac{H}{H_0} = 0{,}2$ nên $\dfrac{H_0}{H} = 5$.`,
        r`Từ $H = H_0 \cdot 2^{-t/T}$ suy ra $2^{t/T} = 5$.`,
        r`$\dfrac{t}{T} = \log_2 5 = \dfrac{\ln 5}{\ln 2} \approx 2{,}322$.`,
        r`$t = 2{,}322 \cdot 5\,730 \approx 13\,300$ năm.`,
        r`Vậy mẩu xương khoảng 13 300 năm tuổi. Hợp lí: 20% nằm giữa 25% (sau $2T$) và 12,5% (sau $3T$).`,
      ],
    },
    { type: "heading", text: "Ứng dụng trong công nghiệp và nông nghiệp" },
    {
      type: "list",
      items: [
        r`Đo và kiểm soát độ dày: cho tia $\beta$ chiếu qua băng giấy, màng nhựa, tấm kim loại mỏng đang chạy trên dây chuyền. Tấm càng dày thì tia qua được càng ít, máy đo tự điều chỉnh trục cán.`,
        r`Kiểm tra khuyết tật: chụp ảnh mối hàn, chi tiết đúc bằng tia $\gamma$ để tìm vết nứt, lỗ rỗng bên trong mà không phải cắt vật ra.`,
        r`Tìm chỗ rò rỉ của đường ống ngầm, theo dõi dòng chảy bằng nguyên tử đánh dấu.`,
        r`Nông nghiệp: chiếu xạ hạt giống để gây đột biến, chọn ra giống mới năng suất cao; dùng phosphorus $^{32}_{15}\mathrm{P}$ đánh dấu để nghiên cứu cây hấp thụ phân bón; chiếu xạ để diệt vi khuẩn, côn trùng, giúp bảo quản nông sản và thực phẩm lâu hơn.`,
      ],
    },
    { type: "heading", text: "Nhà máy điện hạt nhân" },
    {
      type: "text",
      text: r`Nhà máy điện hạt nhân hoạt động giống nhà máy nhiệt điện, chỉ khác nguồn nhiệt: thay vì đốt than hay khí, nó dùng nhiệt toả ra từ phản ứng phân hạch dây chuyền có điều khiển trong lò phản ứng. Nhiệt này làm nước hoá hơi, hơi nước áp suất cao làm quay tuabin, tuabin kéo máy phát điện.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg"><defs><marker id="udpx-m" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="10" y="40" width="92" height="74" rx="6"/><rect x="146" y="40" width="74" height="40" rx="6"/><rect x="250" y="40" width="80" height="40" rx="6"/><rect x="146" y="134" width="74" height="40" rx="6"/></g><g stroke="currentColor" stroke-width="3" fill="none"><path d="M36 60V94M56 60V94M76 60V94"/></g><g fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#udpx-m)"><path d="M102 60H144"/><path d="M220 60H248"/><path d="M183 80V132"/><path d="M146 154H56V116"/></g><g font-size="12" fill="currentColor" text-anchor="middle"><text x="56" y="32">Lò phản ứng</text><text x="56" y="108">thanh nhiên liệu</text><text x="183" y="64">Tuabin</text><text x="290" y="64">Máy phát điện</text><text x="183" y="158">Bình ngưng</text><text x="123" y="52">hơi</text><text x="100" y="170">nước</text><text x="290" y="100">điện ra lưới</text></g></svg>`,
      caption: r`Sơ đồ đơn giản của nhà máy điện hạt nhân: nhiệt từ lò phản ứng làm nước hoá hơi, hơi làm quay tuabin và máy phát điện, sau đó ngưng tụ thành nước rồi quay về lò.`,
    },
    {
      type: "list",
      items: [
        r`Nhiên liệu thường là uranium đã làm giàu $^{235}_{92}\mathrm{U}$, đóng thành các thanh nhiên liệu.`,
        r`Chất làm chậm (thường là nước) làm giảm tốc độ của neutron, vì neutron chậm dễ gây phân hạch $^{235}_{92}\mathrm{U}$ hơn.`,
        r`Các thanh điều khiển (chứa boron hoặc cadmium) hấp thụ neutron. Hạ thanh xuống sâu thì phản ứng chậm lại, rút lên thì phản ứng mạnh lên.`,
        r`Ưu điểm: không thải khí carbon dioxide khi vận hành, một lượng nhỏ nhiên liệu cho rất nhiều năng lượng. Khó khăn: phải bảo đảm an toàn rất cao và xử lí, cất giữ chất thải phóng xạ lâu dài.`,
      ],
    },
    { type: "heading", text: "Tác hại của tia phóng xạ và biển cảnh báo" },
    {
      type: "text",
      text: r`Tia phóng xạ ion hoá các nguyên tử, phân tử trong tế bào, có thể phá huỷ tế bào hoặc làm hỏng DNA. Liều cao trong thời gian ngắn gây bỏng phóng xạ, buồn nôn, rụng tóc, có thể tử vong. Liều thấp kéo dài làm tăng nguy cơ ung thư và đột biến di truyền. Chất phóng xạ lọt vào trong cơ thể (qua hít thở, ăn uống) đặc biệt nguy hiểm, vì khi đó cả tia $\alpha$ cũng chiếu trực tiếp vào các cơ quan.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg"><path d="M160 12L262 178H58Z" fill="#fbd33d" stroke="#151323" stroke-width="7" stroke-linejoin="round"/><g fill="#151323"><circle cx="160" cy="112" r="5.5"/><path d="M164.5 119.8 L177.0 141.4 A34 34 0 0 1 143.0 141.4 L155.5 119.8 A9 9 0 0 0 164.5 119.8 Z"/><path d="M164.5 104.2 L177.0 82.6 A34 34 0 0 1 194.0 112.0 L169.0 112.0 A9 9 0 0 0 164.5 104.2 Z"/><path d="M151.0 112.0 L126.0 112.0 A34 34 0 0 1 143.0 82.6 L155.5 104.2 A9 9 0 0 0 151.0 112.0 Z"/></g></svg>`,
      caption: r`Biển cảnh báo phóng xạ: hình tam giác nền vàng, viền đen, ở giữa là hình "cánh quạt" ba cánh màu đen. Thấy biển này thì không lại gần, không chạm vào vật bên trong.`,
    },
    { type: "heading", text: "Ba nguyên tắc an toàn phóng xạ" },
    {
      type: "key",
      title: "Thời gian, khoảng cách, che chắn",
      text: r`Giảm thời gian: ở gần nguồn phóng xạ càng ngắn càng tốt, vì liều nhận được tỉ lệ với thời gian tiếp xúc. Tăng khoảng cách: đứng càng xa nguồn càng tốt. Với nguồn nhỏ, lượng tia chiếu tới người tỉ lệ nghịch với bình phương khoảng cách: xa gấp 2 lần thì giảm còn $\dfrac{1}{4}$. Che chắn: đặt vật liệu phù hợp giữa người và nguồn, ví dụ kính chì, tường bê tông dày, áo chì.`,
    },
    {
      type: "list",
      items: [
        r`Người làm việc với phóng xạ dùng kẹp dài hoặc tay máy để thao tác từ xa, đeo liều kế cá nhân để theo dõi liều đã nhận.`,
        r`Không ăn uống, hút thuốc trong khu vực có chất phóng xạ để tránh đưa chất phóng xạ vào cơ thể.`,
        r`Nguồn phóng xạ được cất trong hộp chì có khoá, có dán biển cảnh báo.`,
        r`Thấy vật lạ có biển cảnh báo phóng xạ: không cầm, không mở, tránh xa và báo ngay cho cơ quan chức năng.`,
      ],
    },
    {
      type: "example",
      q: r`Một ống đếm đặt cách một nguồn phóng xạ nhỏ $1\ \mathrm{m}$ ghi được 3 600 tia mỗi phút (đã trừ phông nền). Coi nguồn phát tia đều theo mọi hướng và không khí không hấp thụ tia. Nếu đưa ống đếm ra cách nguồn $3\ \mathrm{m}$ thì nó ghi được bao nhiêu tia mỗi phút?`,
      steps: [
        r`Tia phát đều theo mọi hướng nên số tia tới ống đếm tỉ lệ nghịch với bình phương khoảng cách: $n \sim \dfrac{1}{d^2}$.`,
        r`Khoảng cách tăng $\dfrac{3}{1} = 3$ lần nên số đếm giảm $3^2 = 9$ lần.`,
        r`$n_2 = \dfrac{3\,600}{9} = 400$ tia mỗi phút.`,
        r`Vậy chỉ cần lùi ra xa gấp 3 lần, lượng tia nhận được đã giảm 9 lần.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Đồng vị phóng xạ được dùng làm nguyên tử đánh dấu, để chẩn đoán và điều trị bệnh, kiểm tra khuyết tật, đo độ dày, tạo giống mới, bảo quản thực phẩm. Tuổi mẫu vật hữu cơ tính theo $^{14}_{6}\mathrm{C}$: $t = T \log_2 \dfrac{H_0}{H}$ với $T = 5\,730$ năm. Nhà máy điện hạt nhân dùng nhiệt của phản ứng phân hạch dây chuyền có điều khiển để tạo hơi nước quay tuabin. Tia phóng xạ gây hại cho tế bào, nên phải tuân thủ ba nguyên tắc: giảm thời gian, tăng khoảng cách, che chắn.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kĩ thuật viên phòng thí nghiệm luôn dùng một chiếc kẹp dài để gắp nguồn phóng xạ thay vì cầm bằng tay. Việc này áp dụng chủ yếu nguyên tắc an toàn nào?`,
      options: [r`Giảm thời gian tiếp xúc.`, r`Tăng khoảng cách tới nguồn.`, r`Che chắn nguồn.`, r`Giảm chu kì bán rã của nguồn.`],
      answer: 1,
      explain: r`Kẹp dài giữ cho bàn tay và cơ thể ở xa nguồn hơn. Lượng tia chiếu tới giảm rất nhanh khi khoảng cách tăng. Chu kì bán rã của nguồn thì không thể thay đổi được.`,
    },
    {
      kind: "choice",
      q: r`Trong y học hạt nhân, technetium $^{99m}\mathrm{Tc}$ (phát tia $\gamma$, chu kì bán rã khoảng 6 giờ) được dùng rất phổ biến để chụp ảnh chẩn đoán. Lí do nào sau đây giải thích đúng nhất?`,
      options: [
        r`Nó phát tia $\alpha$ ion hoá mạnh nên ảnh chụp rõ nét.`,
        r`Chu kì bán rã rất dài nên chỉ cần tiêm một lần trong đời.`,
        r`Tia $\gamma$ xuyên ra ngoài cơ thể để máy ghi lại, và chất này nhanh hết phóng xạ.`,
        r`Tia $\gamma$ bị da chặn lại hoàn toàn nên không ảnh hưởng tới cơ quan khác.`,
      ],
      answer: 2,
      explain: r`Muốn chụp ảnh thì tia phải đi được từ trong cơ thể ra tới máy ghi, tia $\gamma$ đâm xuyên mạnh nên làm được điều đó. Chu kì bán rã ngắn giúp độ phóng xạ trong người bệnh giảm nhanh sau khi chụp, hạn chế liều nhận được.`,
    },
    {
      kind: "tf",
      q: r`Các nhà khảo cổ đo được độ phóng xạ của $^{14}_{6}\mathrm{C}$ trong một mẩu gỗ lấy từ con thuyền cổ là $0{,}150\ \mathrm{Bq}$. Một mẩu gỗ tươi cùng loại, cùng khối lượng có độ phóng xạ $0{,}240\ \mathrm{Bq}$. Chu kì bán rã của $^{14}_{6}\mathrm{C}$ là 5 730 năm.`,
      statements: [
        {
          text: r`Sau khi cây bị chặt, chu kì bán rã của $^{14}_{6}\mathrm{C}$ trong gỗ giảm dần theo thời gian.`,
          answer: false,
          explain: r`Chu kì bán rã là hằng số đặc trưng của đồng vị, luôn là 5 730 năm. Chỉ có số hạt nhân $^{14}_{6}\mathrm{C}$ và độ phóng xạ của mẩu gỗ giảm dần.`,
        },
        {
          text: r`Khi cây còn sống, tỉ lệ $^{14}_{6}\mathrm{C}$ trong cây gần như không đổi vì cây liên tục hấp thụ carbon từ khí quyển.`,
          answer: true,
          explain: r`Cây sống trao đổi carbon với khí quyển qua quang hợp, nên lượng $^{14}_{6}\mathrm{C}$ phân rã luôn được bù lại.`,
        },
        {
          text: r`Con thuyền cổ có tuổi khoảng 3 900 năm.`,
          answer: true,
          steps: [
            r`$\dfrac{H_0}{H} = \dfrac{0{,}240}{0{,}150} = 1{,}6$.`,
            r`$\dfrac{t}{T} = \log_2 1{,}6 = \dfrac{\ln 1{,}6}{\ln 2} \approx 0{,}678$.`,
            r`$t = 0{,}678 \cdot 5\,730 \approx 3\,885$ năm, tức khoảng 3 900 năm.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu độ phóng xạ của mẩu gỗ cổ chỉ còn $0{,}060\ \mathrm{Bq}$ thì tuổi của nó là 5 730 năm.`,
          answer: false,
          steps: [
            r`$\dfrac{H}{H_0} = \dfrac{0{,}060}{0{,}240} = \dfrac{1}{4} = 2^{-2}$.`,
            r`Suy ra $t = 2T = 2 \cdot 5\,730 = 11\,460$ năm.`,
            r`Tuổi là 11 460 năm, không phải 5 730 năm. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong dây chuyền sản xuất giấy, người ta đặt một nguồn phóng xạ ở một phía của băng giấy và một máy đếm ở phía bên kia để theo dõi độ dày của giấy. Nên chọn nguồn phát loại tia nào?`,
      options: [
        r`Tia $\beta$, vì giấy dày hay mỏng làm số tia đi qua thay đổi rõ rệt.`,
        r`Tia $\alpha$, vì nó ion hoá mạnh nhất.`,
        r`Tia $\gamma$, vì nó đâm xuyên mạnh nhất.`,
        r`Tia nào cũng được, vì kết quả đo như nhau.`,
      ],
      answer: 0,
      explain: r`Tia $\alpha$ bị chính tờ giấy chặn lại hết nên máy không đếm được gì. Tia $\gamma$ xuyên qua giấy gần như không suy giảm, dù giấy dày hay mỏng. Tia $\beta$ bị giấy hấp thụ một phần, phần đi qua thay đổi rõ theo độ dày nên phù hợp nhất.`,
    },
    {
      kind: "short",
      q: r`Một kĩ thuật viên đang đứng cách một nguồn phóng xạ nhỏ $0{,}5\ \mathrm{m}$. Coi nguồn phát tia đều theo mọi hướng và bỏ qua sự hấp thụ của không khí. Nếu người đó lùi ra đứng cách nguồn $2\ \mathrm{m}$ thì lượng tia phóng xạ chiếu tới người trong mỗi giây giảm đi bao nhiêu lần?`,
      answer: "16",
      steps: [
        r`Lượng tia chiếu tới tỉ lệ nghịch với bình phương khoảng cách tới nguồn.`,
        r`Khoảng cách tăng $\dfrac{2}{0{,}5} = 4$ lần.`,
        r`Lượng tia giảm $4^2 = 16$ lần.`,
      ],
    },
    {
      kind: "short",
      q: r`Một bệnh nhân được tiêm dược chất chứa technetium $^{99m}\mathrm{Tc}$ có chu kì bán rã $6{,}01$ giờ. Bỏ qua sự đào thải của cơ thể. Sau 24 giờ, số hạt nhân $^{99m}\mathrm{Tc}$ còn lại bằng bao nhiêu phần trăm lúc tiêm (làm tròn đến hàng phần mười)?`,
      answer: "6,3",
      steps: [
        r`$\dfrac{N}{N_0} = 2^{-t/T}$ với $\dfrac{t}{T} = \dfrac{24}{6{,}01} \approx 3{,}993$.`,
        r`$2^{-3{,}993} \approx 0{,}0628$.`,
        r`Đổi ra phần trăm: $0{,}0628 = 6{,}28\%$.`,
        r`Làm tròn đến hàng phần mười: còn khoảng 6,3%.`,
      ],
    },
  ],
};
