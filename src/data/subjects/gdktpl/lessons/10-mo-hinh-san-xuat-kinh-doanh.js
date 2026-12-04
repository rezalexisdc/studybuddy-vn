// GDKTPL 10, Sản xuất kinh doanh và các mô hình sản xuất kinh doanh.
const r = String.raw;

export default {
  title: "Sản xuất kinh doanh và các mô hình sản xuất kinh doanh",
  goals: [
    r`Nêu được vai trò của sản xuất kinh doanh đối với đời sống xã hội.`,
    r`Nêu được đặc điểm của hộ kinh doanh, hợp tác xã và các loại hình doanh nghiệp.`,
    r`So sánh được các mô hình để chọn mô hình phù hợp với một ý tưởng kinh doanh cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Sản xuất kinh doanh và vai trò của nó" },
    {
      type: "key",
      title: "Sản xuất kinh doanh",
      text: r`Sản xuất kinh doanh là hoạt động làm ra sản phẩm (hàng hoá, dịch vụ) để bán trên thị trường nhằm thu lợi nhuận.`,
    },
    {
      type: "list",
      items: [
        r`Tạo ra sản phẩm đáp ứng nhu cầu tiêu dùng và nhu cầu sản xuất của xã hội.`,
        r`Tạo việc làm, mang lại thu nhập cho người lao động và lợi nhuận cho chủ thể kinh doanh.`,
        r`Đóng góp vào ngân sách nhà nước qua thuế, thúc đẩy tăng trưởng kinh tế.`,
        r`Thúc đẩy đổi mới công nghệ, nâng cao chất lượng cuộc sống.`,
      ],
    },
    {
      type: "text",
      text: r`Ở Việt Nam, người kinh doanh có thể chọn một trong ba nhóm mô hình chính: hộ kinh doanh, hợp tác xã, doanh nghiệp. Mỗi mô hình có quy mô, cách góp vốn, cách quản lí và mức chịu trách nhiệm khác nhau.`,
    },
    { type: "heading", text: "Hộ kinh doanh" },
    {
      type: "list",
      items: [
        r`Do một cá nhân hoặc các thành viên trong hộ gia đình đăng kí thành lập.`,
        r`Chịu trách nhiệm bằng toàn bộ tài sản của mình đối với hoạt động kinh doanh của hộ (trách nhiệm vô hạn).`,
        r`Không phải là doanh nghiệp, không có tư cách pháp nhân.`,
        r`Ưu điểm: quy mô nhỏ, thủ tục đơn giản, quản lí gọn nhẹ, linh hoạt. Hạn chế: vốn ít, khó mở rộng, rủi ro lớn cho tài sản riêng của chủ hộ.`,
        r`Ví dụ: quán phở, tiệm sửa xe, cửa hàng tạp hoá, sạp vải ở chợ.`,
      ],
    },
    { type: "heading", text: "Hợp tác xã" },
    {
      type: "list",
      items: [
        r`Theo Luật Hợp tác xã 2023: hợp tác xã là tổ chức có tư cách pháp nhân, do ít nhất 5 thành viên chính thức tự nguyện thành lập, hợp tác tương trợ trong sản xuất, kinh doanh, tạo việc làm để đáp ứng nhu cầu chung của thành viên.`,
        r`Hoạt động trên cơ sở tự nguyện, tự chủ, tự chịu trách nhiệm, bình đẳng và dân chủ: mỗi thành viên chính thức có quyền biểu quyết ngang nhau, không phụ thuộc số vốn góp.`,
        r`Thu nhập được phân phối chủ yếu theo mức độ thành viên sử dụng sản phẩm, dịch vụ của hợp tác xã hoặc theo công sức lao động đóng góp.`,
        r`Ưu điểm: gom sức nhỏ thành sức lớn, giúp các hộ mua chung đầu vào, bán chung sản phẩm, có tiếng nói khi mặc cả. Hạn chế: quyết định phải bàn bạc nên có thể chậm; khó huy động vốn lớn.`,
      ],
    },
    { type: "heading", text: "Doanh nghiệp" },
    {
      type: "text",
      text: r`Doanh nghiệp là tổ chức có tên riêng, có tài sản, có trụ sở giao dịch, được thành lập hoặc đăng kí thành lập theo quy định của pháp luật nhằm mục đích kinh doanh. Luật Doanh nghiệp 2020 (sửa đổi năm 2025) có các loại hình sau.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại hình", "Ai làm chủ", "Trách nhiệm về tài sản", "Tư cách pháp nhân, cổ phần"],
        rows: [
          [r`Doanh nghiệp tư nhân`, r`Một cá nhân (mỗi cá nhân chỉ được thành lập một doanh nghiệp tư nhân)`, r`Chủ doanh nghiệp chịu trách nhiệm bằng toàn bộ tài sản của mình (vô hạn)`, r`Không có tư cách pháp nhân; không được phát hành chứng khoán`],
          [r`Công ty hợp danh`, r`Ít nhất 2 thành viên hợp danh là cá nhân; có thể có thêm thành viên góp vốn`, r`Thành viên hợp danh: vô hạn. Thành viên góp vốn: trong phạm vi số vốn đã cam kết góp`, r`Có tư cách pháp nhân; không được phát hành chứng khoán`],
          [r`Công ty TNHH một thành viên`, r`Một tổ chức hoặc một cá nhân`, r`Chủ sở hữu chịu trách nhiệm trong phạm vi vốn điều lệ (hữu hạn)`, r`Có tư cách pháp nhân; không được phát hành cổ phần, trừ trường hợp để chuyển đổi thành công ty cổ phần`],
          [r`Công ty TNHH hai thành viên trở lên`, r`Từ 2 đến 50 thành viên (tổ chức, cá nhân)`, r`Thành viên chịu trách nhiệm trong phạm vi số vốn đã góp vào công ty (hữu hạn)`, r`Có tư cách pháp nhân; không được phát hành cổ phần, trừ trường hợp để chuyển đổi thành công ty cổ phần`],
          [r`Công ty cổ phần`, r`Ít nhất 3 cổ đông, không giới hạn số tối đa; vốn điều lệ chia thành các phần bằng nhau gọi là cổ phần`, r`Cổ đông chịu trách nhiệm trong phạm vi số vốn đã góp (hữu hạn)`, r`Có tư cách pháp nhân; được phát hành cổ phần các loại để huy động vốn`],
        ],
      },
    },
    {
      type: "key",
      title: "Mấu chốt: trách nhiệm vô hạn hay hữu hạn",
      text: r`Chủ hộ kinh doanh, chủ doanh nghiệp tư nhân và thành viên hợp danh chịu trách nhiệm vô hạn: nếu kinh doanh thua lỗ, phải dùng cả tài sản riêng để trả nợ. Thành viên công ty TNHH, cổ đông công ty cổ phần chịu trách nhiệm hữu hạn: chỉ mất tối đa phần vốn đã góp vào công ty.`,
    },
    {
      type: "example",
      q: r`Ông A và bà B cùng mở xưởng gỗ. Ông A chọn doanh nghiệp tư nhân; bà B chọn công ty TNHH một thành viên với vốn điều lệ 1,5 tỉ đồng. Không may, cả hai cùng thua lỗ: mỗi nơi nợ 2 tỉ đồng, trong khi tài sản của doanh nghiệp chỉ còn 1,5 tỉ đồng. Ai phải dùng tài sản riêng để trả nợ? (Giả sử bà B đã góp đủ vốn và quản lí đúng luật.)`,
      steps: [
        r`Mỗi nơi còn thiếu: 2 − 1,5 = 0,5 tỉ đồng, tức là 500 triệu đồng.`,
        r`Ông A là chủ doanh nghiệp tư nhân, chịu trách nhiệm vô hạn, nên phải dùng tài sản riêng (nhà, xe, tiền tiết kiệm) để trả nốt 500 triệu đồng.`,
        r`Bà B là chủ công ty TNHH một thành viên, chịu trách nhiệm trong phạm vi vốn điều lệ 1,5 tỉ đồng đã góp; công ty dùng tài sản của công ty để trả nợ.`,
        r`Kết luận: ông A phải bỏ thêm tài sản riêng, còn bà B không phải trả thêm bằng tài sản riêng. Đây là lí do người kinh doanh có rủi ro cao thường chọn mô hình trách nhiệm hữu hạn.`,
      ],
    },
    {
      type: "example",
      q: r`Tám nông dân trồng rau trong một xã (đều là người đã thành niên) muốn cùng mua giống, phân bón với giá tốt và cùng đưa rau vào siêu thị. Họ muốn ai cũng có tiếng nói như nhau dù góp vốn nhiều hay ít. Mô hình nào phù hợp?`,
      steps: [
        r`Mục đích: hợp tác, tương trợ để đáp ứng nhu cầu chung của các thành viên (mua chung đầu vào, bán chung sản phẩm).`,
        r`Đủ số thành viên: 8 người, nhiều hơn mức tối thiểu 5 thành viên chính thức.`,
        r`Ai cũng có tiếng nói như nhau, không phụ thuộc vốn góp: đúng nguyên tắc biểu quyết ngang nhau của hợp tác xã.`,
        r`Kết luận: thành lập hợp tác xã là phù hợp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Loại hình doanh nghiệp nào dưới đây được phát hành cổ phần để huy động vốn?`,
      options: [r`Doanh nghiệp tư nhân.`, r`Công ty cổ phần.`, r`Công ty hợp danh.`, r`Công ty trách nhiệm hữu hạn hai thành viên trở lên.`],
      answer: 1,
      explain: r`Chỉ công ty cổ phần có vốn điều lệ chia thành cổ phần và được phát hành cổ phần để huy động vốn. Công ty TNHH chỉ được phát hành cổ phần khi chuyển đổi thành công ty cổ phần; doanh nghiệp tư nhân và công ty hợp danh không được phát hành chứng khoán.`,
    },
    {
      kind: "choice",
      q: r`Chị N muốn tự mình mở một xưởng in, tự quyết định mọi việc. Chị chỉ có một mình, không muốn có thành viên nào khác, và muốn nếu xưởng thua lỗ thì không phải dùng ngôi nhà riêng để trả nợ. Chị N nên chọn loại hình nào?`,
      options: [
        r`Doanh nghiệp tư nhân.`,
        r`Công ty hợp danh.`,
        r`Hợp tác xã.`,
        r`Công ty trách nhiệm hữu hạn một thành viên.`,
      ],
      answer: 3,
      steps: [
        r`Chỉ có một người làm chủ, nên không thể là công ty hợp danh (cần ít nhất 2 thành viên hợp danh) hay hợp tác xã (cần ít nhất 5 thành viên chính thức).`,
        r`Còn hai lựa chọn: doanh nghiệp tư nhân và công ty TNHH một thành viên.`,
        r`Chủ doanh nghiệp tư nhân chịu trách nhiệm vô hạn, có thể mất cả nhà riêng. Chủ công ty TNHH một thành viên chịu trách nhiệm trong phạm vi vốn điều lệ.`,
        r`Đáp án: công ty trách nhiệm hữu hạn một thành viên.`,
      ],
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào dưới đây là của hộ kinh doanh?`,
      options: [
        r`Chịu trách nhiệm bằng toàn bộ tài sản của mình đối với hoạt động kinh doanh.`,
        r`Có tư cách pháp nhân.`,
        r`Được phát hành cổ phần.`,
        r`Phải có ít nhất 5 thành viên chính thức.`,
      ],
      answer: 0,
      explain: r`Hộ kinh doanh do một cá nhân hoặc các thành viên hộ gia đình đăng kí thành lập, chịu trách nhiệm bằng toàn bộ tài sản của mình, không có tư cách pháp nhân, không phát hành cổ phần. "Ít nhất 5 thành viên chính thức" là đặc điểm của hợp tác xã.`,
    },
    {
      kind: "choice",
      q: r`Công ty cổ phần X có vốn điều lệ 10 tỉ đồng, chia thành 1 000 000 cổ phần bằng nhau. Bạn Q mua 25 000 cổ phần và đã thanh toán đủ. Phần vốn góp của Q là bao nhiêu và nếu công ty phá sản, Q chịu trách nhiệm tối đa đến đâu?`,
      options: [
        r`25 triệu đồng; chịu trách nhiệm bằng toàn bộ tài sản riêng.`,
        r`250 triệu đồng; chịu trách nhiệm bằng toàn bộ tài sản riêng.`,
        r`250 triệu đồng; chịu trách nhiệm trong phạm vi 250 triệu đồng đã góp.`,
        r`2,5 tỉ đồng; chịu trách nhiệm trong phạm vi 2,5 tỉ đồng.`,
      ],
      answer: 2,
      steps: [
        r`Mệnh giá mỗi cổ phần: 10 000 000 000 : 1 000 000 = 10 000 đồng.`,
        r`Vốn góp của Q: 25 000 × 10 000 = 250 000 000 đồng, tức 250 triệu đồng.`,
        r`Cổ đông công ty cổ phần chịu trách nhiệm hữu hạn, trong phạm vi số vốn đã góp.`,
        r`Đáp án: 250 triệu đồng; chịu trách nhiệm trong phạm vi 250 triệu đồng đã góp.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Anh K đang là chủ một doanh nghiệp tư nhân bán vật liệu xây dựng. Năm nay, anh muốn mở thêm doanh nghiệp tư nhân thứ hai để làm nội thất. Trong khi đó, anh L và anh M (đều là cá nhân) cùng thành lập công ty hợp danh làm dịch vụ kế toán, nhận thêm chị P làm thành viên góp vốn. Ở thôn bên, 6 người nuôi ong (đều đã thành niên) cùng lập hợp tác xã với tư cách thành viên chính thức; người góp nhiều vốn nhất đề nghị được biểu quyết nhiều phiếu hơn những người khác.`,
      statements: [
        {
          text: r`Anh K được thành lập thêm doanh nghiệp tư nhân thứ hai.`,
          answer: false,
          explain: r`Luật Doanh nghiệp quy định mỗi cá nhân chỉ được quyền thành lập một doanh nghiệp tư nhân. Anh K có thể chọn loại hình khác, ví dụ công ty TNHH.`,
        },
        {
          text: r`Chị P, thành viên góp vốn của công ty hợp danh, chịu trách nhiệm về các khoản nợ của công ty trong phạm vi số vốn đã cam kết góp.`,
          answer: true,
          explain: r`Thành viên góp vốn chỉ chịu trách nhiệm trong phạm vi vốn đã cam kết góp. Chịu trách nhiệm vô hạn là các thành viên hợp danh, ở đây là anh L và anh M.`,
        },
        {
          text: r`Hợp tác xã của 6 người nuôi ong đủ số thành viên chính thức tối thiểu theo Luật Hợp tác xã 2023.`,
          answer: true,
          explain: r`Luật Hợp tác xã 2023 yêu cầu ít nhất 5 thành viên chính thức; 6 thành viên chính thức là đủ.`,
        },
        {
          text: r`Người góp nhiều vốn nhất được quyền biểu quyết nhiều phiếu hơn trong hợp tác xã.`,
          answer: false,
          explain: r`Trong hợp tác xã, các thành viên chính thức có quyền biểu quyết ngang nhau, không phụ thuộc số vốn góp. Đây là điểm khác với công ty cổ phần.`,
        },
      ],
    },
  ],
};
