// Sinh học 10, chương 7 (Virus và ứng dụng): Ứng dụng của virus.
const r = String.raw;

const uvVector = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="uv-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="8" y="10" width="170" height="64" rx="6"/><rect x="222" y="10" width="170" height="64" rx="6"/><rect x="222" y="126" width="170" height="64" rx="6"/><rect x="8" y="126" width="170" height="64" rx="6"/></g>
<g stroke-width="1.4" marker-end="url(#uv-arrow)"><line x1="180" y1="42" x2="219" y2="42"/><line x1="307" y1="76" x2="307" y2="123"/><line x1="220" y1="158" x2="181" y2="158"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="93" y="30">1. Tách gene</text><text x="307" y="30">2. Gắn vào DNA phage</text><text x="307" y="146">3. Phage nhiễm E. coli</text><text x="93" y="146">4. Thu sản phẩm</text></g>
<g stroke="none" text-anchor="middle" font-size="11"><text x="93" y="48">cắt gene interferon</text><text x="93" y="63">từ DNA tế bào người</text>
<text x="307" y="48">DNA phage đã bỏ bớt gene</text><text x="307" y="63">không cần, làm vector</text>
<text x="307" y="164">đưa gene interferon vào</text><text x="307" y="179">tế bào vi khuẩn</text>
<text x="93" y="164">vi khuẩn sinh trưởng, tạo</text><text x="93" y="179">interferon; tách, tinh chế</text></g>
</svg>`;

export default {
  title: "Ứng dụng của virus",
  goals: [
    r`Trình bày được các ứng dụng của virus trong y học (vaccine, vector chuyển gene, liệu pháp phage, liệu pháp gene) và nông nghiệp (thuốc trừ sâu sinh học).`,
    r`Giải thích được cơ sở khoa học của các ứng dụng: tính kí sinh đặc hiệu và khả năng đưa nucleic acid vào tế bào chủ của virus.`,
    r`Phân tích được kết quả thí nghiệm dùng chế phẩm virus trừ sâu và nêu được một số ngành nghề liên quan.`,
  ],
  blocks: [
    { type: "heading", text: "Biến kẻ gây bệnh thành công cụ" },
    {
      type: "text",
      text: r`Virus có hai "tài năng" mà con người tận dụng được. Thứ nhất, chúng rất đặc hiệu: mỗi loại chỉ nhiễm một số loại tế bào. Thứ hai, chúng có cách đưa nucleic acid vào tế bào chủ và bắt tế bào làm theo thông tin di truyền đó.`,
    },
    {
      type: "key",
      title: "Cơ sở của các ứng dụng",
      text: r`Ứng dụng của virus dựa trên tính kí sinh đặc hiệu với tế bào chủ, khả năng xâm nhập và đưa hệ gene vào tế bào, khả năng nhân lên nhanh trong tế bào chủ và khả năng kích thích cơ thể tạo miễn dịch.`,
    },
    { type: "heading", text: "Ứng dụng trong y học" },
    {
      type: "list",
      items: [
        r`Sản xuất vaccine: dùng virus đã làm giảm độc lực, virus đã bị bất hoạt (giết chết), một phần protein của virus, hoặc mRNA mang thông tin để tế bào tạo protein của virus. Cơ thể nhận biết các thành phần này và tạo trí nhớ miễn dịch mà không bị bệnh.`,
        r`Làm vector chuyển gene: phage (hoặc virus khác) đã bỏ bớt gene không cần được gắn gene cần chuyển, rồi đưa vào vi khuẩn. Vi khuẩn nhân lên rất nhanh và sản xuất protein của người như interferon (protein chống virus), insulin.`,
        r`Liệu pháp phage: dùng phage đặc hiệu để tiêu diệt vi khuẩn gây bệnh, nhất là vi khuẩn đã kháng nhiều loại kháng sinh.`,
        r`Liệu pháp gene: dùng virus đã loại bỏ gene gây bệnh làm "xe chở" gene lành vào tế bào người để chữa một số bệnh di truyền; một số virus được biến đổi để tiêu diệt chọn lọc tế bào ung thư.`,
      ],
    },
    {
      type: "figure",
      svg: uvVector,
      caption: r`Dùng phage làm vector để vi khuẩn E. coli sản xuất interferon của người.`,
    },
    {
      type: "example",
      q: r`Vì sao liệu pháp phage được kì vọng chữa được nhiễm khuẩn do vi khuẩn kháng nhiều loại kháng sinh?`,
      steps: [
        r`Phage diệt vi khuẩn bằng cách nhân lên trong tế bào và làm tan tế bào (chu trình tan), không dựa vào cơ chế của kháng sinh.`,
        r`Vì vậy gene kháng kháng sinh của vi khuẩn không giúp vi khuẩn chống lại phage.`,
        r`Phage đặc hiệu: chỉ nhiễm loài vi khuẩn gây bệnh đích, không hại tế bào người và ít ảnh hưởng vi khuẩn có lợi.`,
        r`Phage tự nhân lên tại nơi có vi khuẩn và giảm dần khi vi khuẩn hết. Đó là lí do liệu pháp phage là hướng đi triển vọng khi kháng sinh mất tác dụng.`,
      ],
    },
    { type: "heading", text: "Ứng dụng trong nông nghiệp" },
    {
      type: "text",
      text: r`Nhiều loài sâu hại (sâu xanh, sâu khoang, sâu róm thông...) bị một số virus gây bệnh chết hàng loạt. Người ta nhân nuôi các virus này trên sâu non trong phòng thí nghiệm, nghiền, lọc và làm thành chế phẩm phun lên đồng ruộng. Ví dụ chế phẩm virus nhân đa diện (NPV) trừ sâu.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Thuốc trừ sâu từ virus", "Thuốc trừ sâu hoá học"],
        rows: [
          ["Phạm vi tác động", "Đặc hiệu với một hoặc vài loài sâu", "Diệt nhiều loài, cả thiên địch và côn trùng có ích"],
          ["An toàn cho người, vật nuôi", "Không gây bệnh cho người, động vật có xương sống", "Nhiều loại độc, có thể tồn dư trên nông sản"],
          ["Môi trường", "Ít gây ô nhiễm", "Dễ gây ô nhiễm đất, nước"],
          ["Tốc độ tác dụng", "Chậm hơn (vài ngày)", "Nhanh"],
        ],
      },
    },
    {
      type: "example",
      q: r`Thử chế phẩm NPV trên sâu xanh: lô đối chứng (phun nước) có 50 sâu, sau 7 ngày chết 3 con; lô phun NPV có 50 sâu, sau 7 ngày chết 43 con. Tính tỉ lệ sâu chết ở mỗi lô và nhận xét.`,
      steps: [
        r`Lô đối chứng: $\dfrac{3}{50} \cdot 100\% = 6\%$.`,
        r`Lô phun NPV: $\dfrac{43}{50} \cdot 100\% = 86\%$.`,
        r`Lô đối chứng cho biết khoảng $6\%$ sâu chết vì nguyên nhân khác; phun NPV làm tỉ lệ chết cao hơn 80 điểm phần trăm.`,
        r`Kết luận: chế phẩm NPV có hiệu quả rõ rệt với sâu xanh.`,
      ],
    },
    { type: "heading", text: "Ngành nghề và an toàn sinh học" },
    {
      type: "text",
      text: r`Hiểu biết về virus là nền tảng của các ngành virus học, công nghệ sinh học, sản xuất vaccine, dược phẩm sinh học, y học dự phòng, bảo vệ thực vật, thú y. Làm việc với virus đòi hỏi tuân thủ nghiêm ngặt quy định an toàn sinh học để virus không thoát ra môi trường.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Virus làm vector hay vaccine đều đã được xử lí (bỏ gene gây bệnh, giảm độc lực hoặc bất hoạt), không phải virus gây bệnh nguyên vẹn.`,
        r`Vaccine phòng bệnh, không chữa được bệnh khi đã mắc.`,
        r`Thuốc trừ sâu từ virus tác dụng chậm hơn thuốc hoá học; cần phun sớm khi sâu còn non.`,
        r`Interferon là protein của người (và động vật) chống virus; vi khuẩn chỉ sản xuất hộ khi được chuyển gene.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ưu điểm nổi bật của thuốc trừ sâu sinh học chứa virus nhân đa diện (NPV) so với thuốc trừ sâu hoá học là`,
      options: [
        r`diệt sâu ngay sau vài phút.`,
        r`diệt được mọi loài côn trùng trên đồng ruộng.`,
        r`đặc hiệu với sâu hại, an toàn cho người, vật nuôi và môi trường.`,
        r`không cần bảo quản, dùng được mãi.`,
      ],
      answer: 2,
      explain: r`NPV chỉ kí sinh một hoặc vài loài sâu, không gây bệnh cho người và động vật có xương sống, ít gây ô nhiễm. Nhược điểm của nó là tác dụng chậm.`,
    },
    {
      kind: "choice",
      q: r`Phage được dùng làm vector chuyển gene vào vi khuẩn vì phage`,
      options: [
        r`có khả năng đưa DNA của mình vào tế bào vi khuẩn và được nhân lên trong đó.`,
        r`có cấu tạo tế bào giống vi khuẩn.`,
        r`tự tổng hợp được protein không cần tế bào chủ.`,
        r`có thể kí sinh ở mọi loại tế bào.`,
      ],
      answer: 0,
      explain: r`Phage tự nhiên đã có cơ chế bơm DNA vào vi khuẩn và khiến vi khuẩn sao chép DNA đó. Gắn gene cần chuyển vào DNA phage thì gene sẽ được đưa vào và nhân lên theo.`,
    },
    {
      kind: "choice",
      q: r`Vaccine bất hoạt phòng bệnh do virus được sản xuất bằng cách`,
      options: [
        r`đưa virus gây bệnh nguyên vẹn, còn sống vào cơ thể.`,
        r`tiêm kháng sinh để tiêu diệt virus.`,
        r`tách interferon từ vi khuẩn.`,
        r`làm virus mất khả năng nhân lên nhưng vẫn giữ các protein kháng nguyên.`,
      ],
      answer: 3,
      explain: r`Virus bị bất hoạt (bằng nhiệt, hoá chất) không còn nhân lên được nên không gây bệnh, nhưng protein bề mặt vẫn giữ nguyên để hệ miễn dịch nhận biết và tạo trí nhớ miễn dịch.`,
    },
    {
      kind: "tf",
      q: r`Thử chế phẩm virus trừ sâu trên 4 lô sâu khoang, mỗi lô 50 con, đếm số sâu chết sau 7 ngày: lô đối chứng (phun nước): 2 con; liều thấp: 18 con; liều trung bình: 31 con; liều cao: 46 con. Thêm một lô 50 con ong mật cho ăn thức ăn có chế phẩm ở liều cao: không con nào chết.`,
      statements: [
        {
          text: r`Kết quả cho thấy chế phẩm độc với mọi loài côn trùng.`,
          answer: false,
          explain: r`Ong mật ăn chế phẩm liều cao không con nào chết: chế phẩm đặc hiệu với sâu khoang, không độc với ong.`,
        },
        {
          text: r`Lô đối chứng giúp biết số sâu chết vì những nguyên nhân khác ngoài chế phẩm.`,
          answer: true,
          explain: r`Lô đối chứng chỉ phun nước; 2 con chết ở lô này là do nguyên nhân khác (yếu, thao tác...). So sánh với đối chứng mới đánh giá đúng tác dụng của chế phẩm.`,
        },
        {
          text: r`Ở liều thấp, chế phẩm tiêu diệt được hơn một nửa số sâu.`,
          answer: false,
          explain: r`Liều thấp: $\dfrac{18}{50} = 36\%$, chưa đến một nửa.`,
        },
        {
          text: r`Ở liều trung bình, tỉ lệ sâu chết là $62\%$.`,
          answer: true,
          explain: r`$\dfrac{31}{50} \cdot 100\% = 62\%$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Sau khi phun chế phẩm virus trừ sâu lên một ruộng bắp cải, người ta kiểm tra 250 con sâu xanh và thấy 215 con đã chết. Tỉ lệ sâu chết là bao nhiêu phần trăm?`,
      answer: "86",
      steps: [
        r`Tỉ lệ sâu chết $= \dfrac{215}{250} \cdot 100\%$.`,
        r`$= 0{,}86 \cdot 100\% = 86\%$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nhà máy dùng vi khuẩn mang gene interferon (được chuyển nhờ vector phage). Mỗi lít dịch nuôi thu được $2$ mg interferon tinh khiết. Cần nuôi bao nhiêu lít dịch để thu được $0{,}5$ g interferon?`,
      answer: "250",
      steps: [
        r`Đổi: $0{,}5$ g $= 500$ mg.`,
        r`Số lít cần $= 500 : 2 = 250$ L.`,
      ],
    },
  ],
};
