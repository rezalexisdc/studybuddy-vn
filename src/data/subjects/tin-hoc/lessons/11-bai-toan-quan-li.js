// Tin học 11, chủ đề 4 (chung): Bài toán quản lí và cơ sở dữ liệu.
const r = String.raw;

export default {
  title: "Bài toán quản lí và cơ sở dữ liệu",
  goals: [
    r`Nhận ra các công việc chung của bài toán quản lí: tạo lập, cập nhật, khai thác dữ liệu.`,
    r`Hiểu cơ sở dữ liệu là gì và vì sao cần nó thay cho các tệp rời rạc.`,
    r`Nêu được các yêu cầu cơ bản với dữ liệu: nhất quán, ít dư thừa, bảo mật, an toàn.`,
  ],
  blocks: [
    { type: "heading", text: "Bài toán quản lí" },
    {
      type: "text",
      text: r`Quản lí điểm của một trường, quản lí sách của thư viện, quản lí hàng của cửa hàng là những bài toán quản lí. Chúng có chung ba nhóm việc.`,
    },
    {
      type: "list",
      items: [
        r`Tạo lập: xác định cần lưu những thông tin gì, tổ chức chúng, nhập dữ liệu ban đầu.`,
        r`Cập nhật: thêm bản ghi mới, sửa dữ liệu sai hoặc đã thay đổi, xoá dữ liệu không cần nữa.`,
        r`Khai thác: tìm kiếm, sắp xếp, thống kê, lập báo cáo để phục vụ công việc và ra quyết định.`,
      ],
    },
    { type: "heading", text: "Cơ sở dữ liệu là gì?" },
    {
      type: "key",
      title: "Cơ sở dữ liệu",
      text: r`Cơ sở dữ liệu (CSDL) là một tập hợp dữ liệu có liên quan với nhau, được tổ chức theo một cấu trúc nhất định, lưu trên thiết bị nhớ của máy tính, để nhiều người dùng khai thác với nhiều mục đích khác nhau.`,
    },
    {
      type: "text",
      text: r`Nếu mỗi phòng ban tự giữ một tệp bảng tính riêng, cùng một thông tin (như địa chỉ học sinh) bị chép ở nhiều nơi: tốn chỗ (dư thừa), và khi sửa ở một nơi mà quên nơi khác thì dữ liệu mâu thuẫn nhau (không nhất quán). CSDL dùng chung, lưu tập trung giải quyết được vấn đề này.`,
    },
    {
      type: "key",
      title: "Yêu cầu với dữ liệu",
      text: r`Nhất quán: không mâu thuẫn. Ít dư thừa: mỗi thông tin chỉ lưu ở một chỗ. Toàn vẹn: dữ liệu thoả các ràng buộc (điểm từ 0 đến 10, ngày hợp lệ). Bảo mật: chỉ người có quyền mới xem, sửa được. An toàn: không mất dữ liệu khi có sự cố, nhờ sao lưu.`,
    },
    {
      type: "example",
      q: r`Phòng giáo vụ và phòng y tế của trường mỗi nơi có một tệp danh sách học sinh kèm số điện thoại phụ huynh. Một phụ huynh đổi số điện thoại và báo cho giáo vụ. Chuyện gì có thể xảy ra, và CSDL dùng chung giúp gì?`,
      steps: [
        r`Giáo vụ sửa số mới trong tệp của mình, còn tệp của phòng y tế vẫn giữ số cũ.`,
        r`Hai tệp giờ mâu thuẫn nhau: dữ liệu không nhất quán.`,
        r`Khi học sinh bị ốm, phòng y tế gọi số cũ và không liên lạc được.`,
        r`Với một CSDL dùng chung, số điện thoại chỉ lưu một chỗ. Sửa một lần thì mọi phòng ban đều thấy số mới.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thủ thư in danh sách những cuốn sách được mượn nhiều nhất trong năm. Đây là công việc nào của bài toán quản lí?`,
      options: [r`Tạo lập`, r`Cập nhật`, r`Khai thác`, r`Sao lưu`],
      answer: 2,
      explain: r`Thống kê, lập báo cáo từ dữ liệu đã có là khai thác dữ liệu. Dữ liệu không bị thay đổi.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây là cập nhật dữ liệu?`,
      options: [
        r`Tìm học sinh có điểm Tin cao nhất`,
        r`Sửa ngày sinh bị nhập nhầm của một học sinh`,
        r`Đếm số học sinh mỗi lớp`,
        r`In danh sách lớp`,
      ],
      answer: 1,
      explain: r`Cập nhật gồm thêm, sửa, xoá dữ liệu. Ba việc còn lại chỉ đọc dữ liệu: đó là khai thác.`,
    },
    {
      kind: "tf",
      q: r`Một cửa hàng chuyển từ sổ ghi chép tay sang CSDL trên máy tính để quản lí hàng hoá.`,
      statements: [
        {
          text: r`Nhờ CSDL, có thể tìm nhanh các mặt hàng sắp hết trong kho.`,
          answer: true,
          explain: r`Máy tính lọc và sắp xếp hàng nghìn bản ghi trong tích tắc, nhanh hơn nhiều so với dò sổ tay.`,
        },
        {
          text: r`Lưu giá của mỗi mặt hàng ở ba bảng khác nhau giúp dữ liệu an toàn hơn.`,
          answer: false,
          explain: r`Lưu lặp ở nhiều nơi là dư thừa và dễ mâu thuẫn khi đổi giá. An toàn dữ liệu đạt được nhờ sao lưu, không phải nhờ chép lặp trong CSDL.`,
        },
        {
          text: r`Ràng buộc "số lượng tồn kho không được âm" giúp giữ dữ liệu toàn vẹn.`,
          answer: true,
          explain: r`Ràng buộc toàn vẹn ngăn nhập những giá trị vô lí, như số lượng âm.`,
        },
        {
          text: r`Khi đã có CSDL, cửa hàng không cần phân quyền vì mọi nhân viên đều đáng tin.`,
          answer: false,
          explain: r`Phân quyền giúp bảo mật và hạn chế sai sót: nhân viên bán hàng chỉ cần xem giá, không nên được sửa giá.`,
        },
      ],
    },
  ],
};
