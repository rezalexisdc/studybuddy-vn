// Hóa học 12, chương 8: Đại cương về kim loại chuyển tiếp dãy thứ nhất (Sc đến Cu), chuẩn độ Fe2+ bằng KMnO4.
const r = String.raw;

export default {
  title: "Đại cương về kim loại chuyển tiếp dãy thứ nhất",
  goals: [
    r`Viết được cấu hình electron của nguyên tử và ion kim loại chuyển tiếp dãy thứ nhất (từ Sc đến Cu).`,
    r`Giải thích được vì sao các kim loại này cứng, khó nóng chảy, có nhiều số oxi hóa và ion thường có màu.`,
    r`Tính được nồng độ $\mathrm{Fe^{2+}}$ từ số liệu chuẩn độ bằng dung dịch $\mathrm{KMnO_4}$.`,
    r`Nhận biết được ion $\mathrm{Cu^{2+}}$ và $\mathrm{Fe^{3+}}$ bằng dung dịch kiềm.`,
  ],
  blocks: [
    { type: "heading", text: "Kim loại chuyển tiếp dãy thứ nhất là gì?" },
    {
      type: "text",
      text: r`Ở chu kì 4, sau calcium ($Z = 20$), electron bắt đầu điền vào phân lớp $3d$. Chín nguyên tố từ scandium ($Z = 21$) đến đồng ($Z = 29$) có phân lớp $3d$ chưa đầy ở nguyên tử hoặc ở ion. Chúng được gọi là kim loại chuyển tiếp dãy thứ nhất: Sc, Ti, V, Cr, Mn, Fe, Co, Ni, Cu.`,
    },
    {
      type: "key",
      title: "Cấu hình electron chung",
      text: r`Nguyên tử: $\mathrm{[Ar]}\,3d^{1-10}\,4s^{1-2}$. Hầu hết có $4s^2$. Hai trường hợp cần nhớ: Cr là $\mathrm{[Ar]}\,3d^5 4s^1$ và Cu là $\mathrm{[Ar]}\,3d^{10} 4s^1$, vì phân lớp $d$ nửa đầy ($d^5$) và đầy ($d^{10}$) bền hơn.`,
    },
    {
      type: "table",
      table: {
        head: ["Nguyên tố", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu"],
        rows: [
          ["$Z$", "21", "22", "23", "24", "25", "26", "27", "28", "29"],
          ["Phân lớp $3d$", "$3d^1$", "$3d^2$", "$3d^3$", "$3d^5$", "$3d^5$", "$3d^6$", "$3d^7$", "$3d^8$", "$3d^{10}$"],
          ["Phân lớp $4s$", "$4s^2$", "$4s^2$", "$4s^2$", "$4s^1$", "$4s^2$", "$4s^2$", "$4s^2$", "$4s^2$", "$4s^1$"],
        ],
      },
    },
    { type: "heading", text: "Cấu hình electron của ion" },
    {
      type: "text",
      text: r`Khi tạo ion dương, nguyên tử nhường electron ở lớp ngoài cùng trước. Lớp ngoài cùng là lớp thứ 4, nên electron $4s$ mất trước, sau đó mới đến electron $3d$.`,
    },
    {
      type: "list",
      items: [
        r`Fe: $\mathrm{[Ar]}\,3d^6 4s^2$. Mất 2 electron $4s$ thành $\mathrm{Fe^{2+}}$: $\mathrm{[Ar]}\,3d^6$. Mất thêm 1 electron $3d$ thành $\mathrm{Fe^{3+}}$: $\mathrm{[Ar]}\,3d^5$.`,
        r`Cu: $\mathrm{[Ar]}\,3d^{10} 4s^1$. Mất 1 electron $4s$ và 1 electron $3d$ thành $\mathrm{Cu^{2+}}$: $\mathrm{[Ar]}\,3d^9$.`,
        r`Mn: $\mathrm{[Ar]}\,3d^5 4s^2$. Mất 2 electron $4s$ thành $\mathrm{Mn^{2+}}$: $\mathrm{[Ar]}\,3d^5$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Điền electron thì $4s$ trước $3d$, nhưng nhường electron thì $4s$ đi trước. Vì vậy $\mathrm{Fe^{2+}}$ là $\mathrm{[Ar]}\,3d^6$, không phải $\mathrm{[Ar]}\,3d^4 4s^2$.`,
    },
    { type: "heading", text: "Tính chất vật lí: so với kim loại nhóm IA, IIA" },
    {
      type: "text",
      text: r`Kim loại nhóm IA, IIA chỉ có 1 hoặc 2 electron $s$ tham gia liên kết kim loại. Ở kim loại chuyển tiếp, cả electron $4s$ và electron $3d$ cùng tham gia, nguyên tử lại nhỏ và nặng hơn. Liên kết kim loại vì thế bền hơn nhiều. Kết quả: kim loại chuyển tiếp cứng hơn, khó nóng chảy hơn và có khối lượng riêng lớn hơn kim loại nhóm IA, IIA cùng chu kì.`,
    },
    {
      type: "table",
      table: {
        head: ["Kim loại", "K (nhóm IA)", "Ca (nhóm IIA)", "Cr", "Fe", "Cu"],
        rows: [
          ["Nhiệt độ nóng chảy (°C)", "63", "842", "1907", "1538", "1085"],
          ["Khối lượng riêng (g/cm³)", "0,86", "1,55", "7,19", "7,87", "8,96"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chromium là kim loại cứng nhất. Đồng dẫn điện, dẫn nhiệt rất tốt, chỉ kém bạc.`,
    },
    { type: "heading", text: "Nhiều số oxi hóa, ion thường có màu" },
    {
      type: "text",
      text: r`Năng lượng của electron $3d$ và $4s$ gần bằng nhau. Nguyên tử có thể nhường số electron khác nhau tùy phản ứng, nên một nguyên tố có nhiều số oxi hóa. Ví dụ: sắt có $+2$, $+3$; đồng có $+1$, $+2$; chromium có $+2$, $+3$, $+6$; manganese có $+2$, $+4$, $+7$. Kim loại nhóm IA, IIA chỉ có một số oxi hóa ($+1$ hoặc $+2$).`,
    },
    {
      type: "table",
      table: {
        head: ["Ion trong dung dịch", "Màu"],
        rows: [
          [r`$\mathrm{Cu^{2+}}$`, "xanh"],
          [r`$\mathrm{Fe^{2+}}$`, "lục nhạt"],
          [r`$\mathrm{Fe^{3+}}$`, "vàng nâu"],
          [r`$\mathrm{Mn^{2+}}$`, "gần như không màu (hồng rất nhạt)"],
          [r`$\mathrm{MnO_4^-}$`, "tím"],
          [r`$\mathrm{CrO_4^{2-}}$`, "vàng"],
          [r`$\mathrm{Cr_2O_7^{2-}}$`, "da cam"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ứng dụng: sắt là thành phần chính của gang, thép. Đồng làm dây dẫn điện. Chromium và nickel dùng để mạ và chế tạo thép không gỉ. Titanium nhẹ, bền, dùng trong hàng không và làm khớp xương nhân tạo. Nhiều kim loại chuyển tiếp và hợp chất của chúng là chất xúc tác, ví dụ sắt trong tổng hợp ammonia.`,
    },
    { type: "heading", text: "Chuẩn độ Fe²⁺ bằng dung dịch KMnO₄" },
    {
      type: "text",
      text: r`Trong môi trường acid, ion $\mathrm{MnO_4^-}$ (tím) oxi hóa $\mathrm{Fe^{2+}}$ thành $\mathrm{Fe^{3+}}$ và bị khử thành $\mathrm{Mn^{2+}}$ (gần như không màu). Dựa vào thể tích dung dịch $\mathrm{KMnO_4}$ đã dùng, ta tính được lượng $\mathrm{Fe^{2+}}$.`,
    },
    {
      type: "key",
      title: "Phương trình chuẩn độ",
      text: r`$\mathrm{MnO_4^- + 5Fe^{2+} + 8H^+ \to Mn^{2+} + 5Fe^{3+} + 4H_2O}$. Tỉ lệ cần nhớ: $n_{\mathrm{Fe^{2+}}} = 5\,n_{\mathrm{MnO_4^-}}$.`,
    },
    {
      type: "list",
      items: [
        r`Dùng pipette lấy chính xác một thể tích dung dịch $\mathrm{Fe^{2+}}$ cho vào bình tam giác, thêm dung dịch $\mathrm{H_2SO_4}$ loãng.`,
        r`Cho dung dịch $\mathrm{KMnO_4}$ đã biết nồng độ vào burette, nhỏ từ từ xuống bình tam giác và lắc đều. Lúc đầu màu tím mất ngay vì $\mathrm{MnO_4^-}$ phản ứng hết.`,
        r`Điểm kết thúc: dung dịch trong bình xuất hiện màu hồng nhạt, bền trong khoảng 20 giây. Đó là màu của một giọt $\mathrm{KMnO_4}$ dư.`,
        r`Lặp lại ít nhất 3 lần, lấy thể tích trung bình.`,
      ],
    },
    {
      type: "text",
      text: r`Phép chuẩn độ này không cần chất chỉ thị, vì $\mathrm{KMnO_4}$ tự báo điểm kết thúc bằng màu của nó. Không dùng hydrochloric acid để tạo môi trường, vì $\mathrm{MnO_4^-}$ oxi hóa được cả ion $\mathrm{Cl^-}$, làm kết quả sai.`,
    },
    {
      type: "example",
      q: r`Lấy $10{,}00$ mL dung dịch $\mathrm{FeSO_4}$ cho vào bình tam giác, thêm $\mathrm{H_2SO_4}$ loãng rồi chuẩn độ bằng dung dịch $\mathrm{KMnO_4}$ $0{,}0200$ M. Ba lần chuẩn độ dùng hết $12{,}40$ mL; $12{,}50$ mL; $12{,}45$ mL. Tính nồng độ mol của $\mathrm{Fe^{2+}}$ trong dung dịch ban đầu.`,
      steps: [
        r`Thể tích trung bình: $\overline{V} = \dfrac{12{,}40 + 12{,}50 + 12{,}45}{3} = 12{,}45$ mL.`,
        r`Số mol $\mathrm{MnO_4^-}$: $n = 0{,}0200 \cdot 12{,}45 \cdot 10^{-3} = 2{,}49 \cdot 10^{-4}$ mol.`,
        r`Theo phương trình: $n_{\mathrm{Fe^{2+}}} = 5 \cdot 2{,}49 \cdot 10^{-4} = 1{,}245 \cdot 10^{-3}$ mol.`,
        r`Nồng độ: $C_{\mathrm{Fe^{2+}}} = \dfrac{1{,}245 \cdot 10^{-3}}{10{,}00 \cdot 10^{-3}} = 0{,}1245$ M.`,
        r`Vậy nồng độ $\mathrm{Fe^{2+}}$ khoảng $0{,}125$ M.`,
      ],
    },
    { type: "heading", text: "Nhận biết ion Cu²⁺ và Fe³⁺" },
    {
      type: "text",
      text: r`Hydroxide của kim loại chuyển tiếp không tan và có màu riêng. Thêm dung dịch kiềm (ví dụ $\mathrm{NaOH}$) vào mẫu thử rồi nhìn màu kết tủa.`,
    },
    {
      type: "key",
      title: "Màu kết tủa",
      text: r`$\mathrm{Cu^{2+} + 2OH^- \to Cu(OH)_2 \downarrow}$: kết tủa màu xanh. $\mathrm{Fe^{3+} + 3OH^- \to Fe(OH)_3 \downarrow}$: kết tủa màu nâu đỏ.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nguyên tử sắt có $Z = 26$. Cấu hình electron của ion $\mathrm{Fe^{2+}}$ là`,
      options: [r`$\mathrm{[Ar]}\,3d^4 4s^2$`, r`$\mathrm{[Ar]}\,3d^5 4s^1$`, r`$\mathrm{[Ar]}\,3d^6$`, r`$\mathrm{[Ar]}\,3d^6 4s^2$`],
      answer: 2,
      explain: r`Fe là $\mathrm{[Ar]}\,3d^6 4s^2$. Khi tạo ion, electron lớp ngoài cùng ($4s$) mất trước, nên $\mathrm{Fe^{2+}}$ là $\mathrm{[Ar]}\,3d^6$. Phương án $\mathrm{[Ar]}\,3d^4 4s^2$ sai vì đã bớt electron ở $3d$ trước.`,
    },
    {
      kind: "choice",
      q: r`Một mẫu nước thải của xưởng cơ khí có màu vàng nhạt. Nhỏ dung dịch $\mathrm{NaOH}$ vào mẫu thì thấy xuất hiện kết tủa màu nâu đỏ. Mẫu nước thải chứa ion nào sau đây?`,
      options: [r`$\mathrm{Fe^{3+}}$`, r`$\mathrm{Cu^{2+}}$`, r`$\mathrm{Mg^{2+}}$`, r`$\mathrm{Al^{3+}}$`],
      answer: 0,
      explain: r`Kết tủa nâu đỏ là $\mathrm{Fe(OH)_3}$, tạo từ $\mathrm{Fe^{3+}}$ và $\mathrm{OH^-}$. $\mathrm{Cu(OH)_2}$ có màu xanh, còn $\mathrm{Mg(OH)_2}$ và $\mathrm{Al(OH)_3}$ có màu trắng.`,
    },
    {
      kind: "tf",
      q: r`Để kiểm tra nồng độ một dung dịch $\mathrm{FeSO_4}$, một học sinh lấy $20{,}00$ mL dung dịch này cho vào bình tam giác, thêm $\mathrm{H_2SO_4}$ loãng, rồi chuẩn độ bằng dung dịch $\mathrm{KMnO_4}$ $0{,}020$ M. Thể tích $\mathrm{KMnO_4}$ trung bình của ba lần chuẩn độ là $15{,}00$ mL. Phản ứng: $\mathrm{MnO_4^- + 5Fe^{2+} + 8H^+ \to Mn^{2+} + 5Fe^{3+} + 4H_2O}$.`,
      statements: [
        {
          text: r`Dung dịch $\mathrm{KMnO_4}$ được cho vào burette.`,
          answer: true,
          explain: r`Dung dịch chuẩn $\mathrm{KMnO_4}$ ở burette, nhỏ dần xuống dung dịch $\mathrm{Fe^{2+}}$ trong bình tam giác.`,
        },
        {
          text: r`Cần thêm vài giọt phenolphthalein để nhận ra điểm kết thúc chuẩn độ.`,
          answer: false,
          explain: r`Không cần chất chỉ thị. Khi $\mathrm{Fe^{2+}}$ hết, một giọt $\mathrm{KMnO_4}$ dư làm dung dịch có màu hồng nhạt bền khoảng 20 giây.`,
        },
        {
          text: r`Trong phản ứng chuẩn độ, $\mathrm{Fe^{2+}}$ là chất khử, $\mathrm{MnO_4^-}$ là chất oxi hóa.`,
          answer: true,
          explain: r`Sắt tăng số oxi hóa từ $+2$ lên $+3$ (chất khử). Manganese giảm từ $+7$ xuống $+2$ (chất oxi hóa).`,
        },
        {
          text: r`Nồng độ $\mathrm{Fe^{2+}}$ trong dung dịch ban đầu là $0{,}015$ M.`,
          answer: false,
          steps: [
            r`$n_{\mathrm{MnO_4^-}} = 0{,}020 \cdot 15{,}00 \cdot 10^{-3} = 3{,}0 \cdot 10^{-4}$ mol.`,
            r`$n_{\mathrm{Fe^{2+}}} = 5 \cdot 3{,}0 \cdot 10^{-4} = 1{,}5 \cdot 10^{-3}$ mol.`,
            r`$C = \dfrac{1{,}5 \cdot 10^{-3}}{20{,}00 \cdot 10^{-3}} = 0{,}075$ M.`,
            r`Giá trị $0{,}015$ M là do quên nhân hệ số 5. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Chromium ($Z = 24$) và đồng ($Z = 29$) là hai kim loại chuyển tiếp dãy thứ nhất, được dùng nhiều trong mạ kim loại và kĩ thuật điện.`,
      statements: [
        {
          text: r`Cấu hình electron của nguyên tử chromium là $\mathrm{[Ar]}\,3d^4 4s^2$.`,
          answer: false,
          explain: r`Chromium là $\mathrm{[Ar]}\,3d^5 4s^1$: một electron chuyển từ $4s$ sang $3d$ để phân lớp $3d$ nửa đầy, bền hơn.`,
        },
        {
          text: r`Cấu hình electron của ion $\mathrm{Cu^{2+}}$ là $\mathrm{[Ar]}\,3d^9$.`,
          answer: true,
          explain: r`Cu là $\mathrm{[Ar]}\,3d^{10} 4s^1$. Mất 1 electron $4s$ và 1 electron $3d$ còn $\mathrm{[Ar]}\,3d^9$.`,
        },
        {
          text: r`Dung dịch $\mathrm{K_2Cr_2O_7}$ có màu da cam; trong đó chromium có số oxi hóa $+6$.`,
          answer: true,
          explain: r`Ion $\mathrm{Cr_2O_7^{2-}}$ có màu da cam. Gọi số oxi hóa của Cr là $x$: $2x + 7 \cdot (-2) = -2$, suy ra $x = +6$.`,
        },
        {
          text: r`Đồng có nhiệt độ nóng chảy thấp hơn potassium vì đồng đứng sau trong chu kì 4.`,
          answer: false,
          explain: r`Đồng nóng chảy ở khoảng 1085 °C, potassium ở khoảng 63 °C. Liên kết kim loại trong đồng bền hơn nhiều vì có cả electron $3d$ tham gia.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Hòa tan hoàn toàn một viên thuốc bổ sung sắt (chứa $\mathrm{FeSO_4}$) trong dung dịch $\mathrm{H_2SO_4}$ loãng, pha thành $50{,}0$ mL dung dịch X. Chuẩn độ $10{,}00$ mL dung dịch X bằng dung dịch $\mathrm{KMnO_4}$ $0{,}0050$ M, ba lần dùng hết $9{,}30$ mL; $9{,}35$ mL; $9{,}25$ mL. Coi chỉ có $\mathrm{Fe^{2+}}$ phản ứng với $\mathrm{KMnO_4}$. Khối lượng sắt trong một viên thuốc là bao nhiêu miligam? Cho Fe = 56. Làm tròn kết quả đến hàng đơn vị.`,
      answer: "65",
      steps: [
        r`Thể tích trung bình: $\overline{V} = \dfrac{9{,}30 + 9{,}35 + 9{,}25}{3} = 9{,}30$ mL.`,
        r`$n_{\mathrm{MnO_4^-}} = 0{,}0050 \cdot 9{,}30 \cdot 10^{-3} = 4{,}65 \cdot 10^{-5}$ mol.`,
        r`Trong $10{,}00$ mL X: $n_{\mathrm{Fe^{2+}}} = 5 \cdot 4{,}65 \cdot 10^{-5} = 2{,}325 \cdot 10^{-4}$ mol.`,
        r`Trong $50{,}0$ mL X (cả viên): $n_{\mathrm{Fe}} = 5 \cdot 2{,}325 \cdot 10^{-4} = 1{,}1625 \cdot 10^{-3}$ mol.`,
        r`$m_{\mathrm{Fe}} = 1{,}1625 \cdot 10^{-3} \cdot 56 = 0{,}0651$ g $= 65{,}1$ mg.`,
        r`Làm tròn: khoảng 65 mg.`,
      ],
    },
    {
      kind: "short",
      q: r`Nguyên tử manganese ($Z = 25$) nhường 2 electron tạo thành ion $\mathrm{Mn^{2+}}$. Ion $\mathrm{Mn^{2+}}$ có bao nhiêu electron ở phân lớp $3d$?`,
      answer: "5",
      steps: [
        r`Mn: $\mathrm{[Ar]}\,3d^5 4s^2$.`,
        r`Khi tạo ion, 2 electron $4s$ mất trước.`,
        r`$\mathrm{Mn^{2+}}$: $\mathrm{[Ar]}\,3d^5$, có 5 electron ở phân lớp $3d$.`,
      ],
    },
  ],
};
