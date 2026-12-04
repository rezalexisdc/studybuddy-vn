// Hóa học 12, chương 4: Đại cương về polymer (khái niệm, tính chất, trùng hợp và trùng ngưng).
const r = String.raw;

export default {
  title: "Đại cương về polymer",
  goals: [
    r`Nêu được khái niệm polymer, monomer, mắt xích, hệ số polymer hóa; gọi tên và phân loại được polymer.`,
    r`Giải thích được tính chất vật lí và ba kiểu phản ứng của polymer: giữ nguyên mạch, cắt mạch, tăng mạch.`,
    r`Phân biệt được phản ứng trùng hợp và trùng ngưng, viết được phương trình tạo ra các polymer quan trọng.`,
    r`Tính được hệ số polymer hóa và khối lượng polymer thu được khi biết hiệu suất.`,
  ],
  blocks: [
    { type: "heading", text: "Polymer là gì?" },
    {
      type: "text",
      text: r`Túi nylon, ống nước, lốp xe, sợi bông, tinh bột trong hạt gạo đều là polymer. Điểm chung của chúng: phân tử rất lớn, giống một sợi xích dài được ghép từ rất nhiều mắt xích nhỏ giống nhau.`,
    },
    {
      type: "key",
      title: "Bốn khái niệm cần nhớ",
      text: r`Polymer là hợp chất có phân tử khối lớn, do nhiều đơn vị nhỏ (mắt xích) liên kết với nhau tạo thành. Monomer là phân tử nhỏ ban đầu dùng để tạo ra polymer. Hệ số polymer hóa $n$ là số mắt xích trong một phân tử polymer. Ví dụ: polyethylene $\mathrm{(-CH_2-CH_2-)}_n$ có monomer là ethylene $\mathrm{CH_2=CH_2}$, mắt xích là $\mathrm{-CH_2-CH_2-}$.`,
    },
    {
      type: "text",
      text: r`Lưu ý: mắt xích không phải là monomer. Khi ethylene vào mạch, liên kết đôi đã mở ra, nên mắt xích $\mathrm{-CH_2-CH_2-}$ không còn liên kết đôi. Phân tử khối của polymer bằng $n$ nhân với phân tử khối của một mắt xích. Các phân tử trong cùng một mẫu polymer dài ngắn khác nhau, nên ta chỉ nói đến phân tử khối trung bình.`,
    },
    { type: "heading", text: "Tên gọi và phân loại" },
    {
      type: "list",
      items: [
        r`Tên polymer = "poly" + tên monomer: polyethylene, polystyrene. Nếu tên monomer gồm hai từ trở lên thì đặt trong ngoặc đơn: poly(vinyl chloride), poly(methyl methacrylate).`,
        r`Một số polymer có tên riêng: tinh bột, cellulose, nylon-6,6, capron.`,
        r`Polymer thiên nhiên: có sẵn trong tự nhiên, như tinh bột, cellulose, protein (tơ tằm, len), cao su thiên nhiên.`,
        r`Polymer tổng hợp: do con người tạo ra từ monomer, như PE, PVC, nylon-6,6.`,
        r`Polymer bán tổng hợp: lấy polymer thiên nhiên rồi chế biến hóa học, như tơ visco và cellulose acetate (đều đi từ cellulose).`,
      ],
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "text",
      text: r`Hầu hết polymer là chất rắn, không bay hơi, không tan trong nước. Một mẫu polymer gồm các phân tử dài ngắn khác nhau, mỗi loại mềm ra ở một nhiệt độ hơi khác nhau. Vì vậy polymer không nóng chảy ở một nhiệt độ xác định mà mềm dần trong một khoảng nhiệt độ khá rộng.`,
    },
    {
      type: "key",
      title: "Nhiệt dẻo và nhiệt rắn",
      text: r`Polymer nhiệt dẻo: đun nóng thì chảy thành chất lỏng nhớt, để nguội thì rắn lại, và làm lại được nhiều lần. Ví dụ: PE, PP, PVC, PS. Nhờ vậy chúng dễ đúc khuôn và tái chế được. Polymer nhiệt rắn: đun nóng không chảy mà bị phân hủy, vì các mạch đã nối với nhau thành mạng không gian. Ví dụ: poly(phenol formaldehyde) dạng mạng không gian (nhựa bakelite).`,
    },
    { type: "heading", text: "Tính chất hóa học" },
    {
      type: "text",
      text: r`Để phân loại phản ứng của polymer, hãy hỏi: sau phản ứng, mạch polymer dài như cũ, ngắn đi hay lớn lên?`,
    },
    {
      type: "list",
      items: [
        r`Giữ nguyên mạch: chỉ nhóm thế hoặc liên kết đôi trên mạch phản ứng, số mắt xích không đổi. Ví dụ: poly(vinyl acetate) bị thủy phân trong dung dịch NaOH tạo poly(vinyl alcohol); cao su thiên nhiên cộng HCl vào liên kết đôi.`,
        r`Cắt mạch: mạch bị đứt thành các đoạn ngắn hơn. Tinh bột, cellulose, nylon-6,6, capron bị thủy phân khi có acid hoặc kiềm. Một số polymer khi nung nóng bị cắt ngược về monomer, gọi là depolymer hóa: polystyrene $\xrightarrow{t^\circ}$ styrene.`,
        r`Tăng mạch: các mạch nối với nhau thành phân tử lớn hơn. Ví dụ: lưu hóa cao su, khi đun cao su với sulfur, các cầu nối $\mathrm{-S-S-}$ gắn những mạch cao su lại thành mạng không gian.`,
      ],
    },
    {
      type: "key",
      title: "Vì sao nylon, capron kém bền với acid và kiềm?",
      text: r`Mạch của chúng chứa nhóm amide $\mathrm{-CO-NH-}$. Nhóm này bị thủy phân trong môi trường acid hoặc kiềm, làm mạch đứt ra (phản ứng cắt mạch). PE, PP, PS chỉ có liên kết $\mathrm{C-C}$ và $\mathrm{C-H}$ nên bền với acid, kiềm hơn nhiều.`,
    },
    { type: "heading", text: "Trùng hợp" },
    {
      type: "key",
      title: "Phản ứng trùng hợp",
      text: r`Trùng hợp là quá trình cộng liên tiếp nhiều phân tử nhỏ (monomer) thành polymer, không giải phóng phân tử nào khác. Điều kiện: phân tử monomer phải có liên kết bội (như $\mathrm{CH_2=CH_2}$, $\mathrm{CH_2=CHCl}$, $\mathrm{CH_2=CH-CH=CH_2}$) hoặc có vòng kém bền (như caprolactam).`,
    },
    {
      type: "text",
      text: r`Ví dụ: $\mathrm{{\mathit{n}}CH_2=CHCl \xrightarrow{t^\circ,\ p,\ xt} (-CH_2-CHCl-)}_n$. Vì không có gì tách ra, mắt xích có cùng công thức phân tử với monomer, và khối lượng polymer bằng khối lượng monomer đã phản ứng.`,
    },
    { type: "heading", text: "Trùng ngưng" },
    {
      type: "key",
      title: "Phản ứng trùng ngưng",
      text: r`Trùng ngưng là quá trình nhiều phân tử nhỏ kết hợp thành polymer, đồng thời giải phóng những phân tử nhỏ khác (thường là $\mathrm{H_2O}$). Điều kiện: mỗi phân tử monomer phải có ít nhất hai nhóm chức có khả năng phản ứng, như $\mathrm{-NH_2}$, $\mathrm{-COOH}$, $\mathrm{-OH}$.`,
    },
    {
      type: "text",
      text: r`Vì sao cần hai nhóm chức? Mỗi nhóm chức nối monomer với một phân tử bên cạnh. Có hai nhóm thì nối được về cả hai phía, mạch mới dài ra mãi. Ví dụ tạo nylon-6,6: $\mathrm{{\mathit{n}}H_2N[CH_2]_6NH_2 + {\mathit{n}}HOOC[CH_2]_4COOH \xrightarrow{t^\circ} (-NH[CH_2]_6NH-CO[CH_2]_4CO-)}_n + 2n\mathrm{H_2O}$. Do có nước tách ra, khối lượng polymer nhỏ hơn tổng khối lượng monomer.`,
    },
    { type: "heading", text: "Các polymer quan trọng" },
    {
      type: "table",
      table: {
        head: ["Polymer", "Monomer", "Phản ứng", "M mắt xích"],
        rows: [
          ["Polyethylene (PE)", r`$\mathrm{CH_2=CH_2}$`, "Trùng hợp", "28"],
          ["Polypropylene (PP)", r`$\mathrm{CH_2=CH-CH_3}$`, "Trùng hợp", "42"],
          ["Poly(vinyl chloride) (PVC)", r`$\mathrm{CH_2=CHCl}$`, "Trùng hợp", "62,5"],
          ["Polystyrene (PS)", r`$\mathrm{C_6H_5-CH=CH_2}$`, "Trùng hợp", "104"],
          ["Poly(methyl methacrylate) (PMM)", r`$\mathrm{CH_2=C(CH_3)-COOCH_3}$`, "Trùng hợp", "100"],
          ["Polybuta-1,3-diene", r`$\mathrm{CH_2=CH-CH=CH_2}$`, "Trùng hợp", "54"],
          ["Polyisoprene", r`$\mathrm{CH_2=C(CH_3)-CH=CH_2}$`, "Trùng hợp", "68"],
          ["Capron (nylon-6)", r`Caprolactam $\mathrm{C_6H_{11}NO}$ (vòng 7 cạnh)`, "Trùng hợp mở vòng", "113"],
          ["Nylon-6,6", r`$\mathrm{H_2N[CH_2]_6NH_2}$ và $\mathrm{HOOC[CH_2]_4COOH}$`, "Trùng ngưng", "226"],
          ["Poly(ethylene terephthalate) (PET)", r`$\mathrm{HOOC-C_6H_4-COOH}$ và $\mathrm{HO-CH_2-CH_2-OH}$`, "Trùng ngưng", "192"],
          ["Poly(phenol formaldehyde) (PPF)", r`$\mathrm{C_6H_5OH}$ và $\mathrm{HCHO}$`, "Trùng ngưng", "Tùy loại nhựa"],
        ],
      },
    },
    {
      type: "text",
      text: r`Mẹo nhớ: monomer có liên kết đôi $\mathrm{C=C}$ thì trùng hợp. Polymer tạo từ hai loại monomer có nhóm $\mathrm{-NH_2}$, $\mathrm{-COOH}$, $\mathrm{-OH}$ thì trùng ngưng. Capron là trường hợp đặc biệt: tên giống nylon nhưng được tạo ra bằng cách mở vòng caprolactam, không tách ra nước.`,
    },
    {
      type: "example",
      q: r`Một mẫu poly(vinyl chloride) dùng làm ống nước có phân tử khối trung bình là $250\,000$. Tính hệ số polymer hóa trung bình của mẫu này. Cho nguyên tử khối: H = 1; C = 12; Cl = 35,5.`,
      steps: [
        r`Mắt xích của PVC là $\mathrm{-CH_2-CHCl-}$, công thức $\mathrm{C_2H_3Cl}$.`,
        r`Phân tử khối của mắt xích: $2 \cdot 12 + 3 \cdot 1 + 35{,}5 = 62{,}5$.`,
        r`Phân tử khối của polymer bằng $n$ lần phân tử khối mắt xích: $62{,}5n = 250\,000$.`,
        r`Vậy $n = 250\,000 : 62{,}5 = 4\,000$.`,
      ],
    },
    {
      type: "example",
      q: r`Trùng hợp 5,2 tấn styrene với hiệu suất 85%. Tính khối lượng polystyrene thu được.`,
      steps: [
        r`Phương trình: $\mathrm{{\mathit{n}}C_6H_5CH=CH_2 \xrightarrow{t^\circ,\ p,\ xt} (-CH_2-CH(C_6H_5)-)}_n$.`,
        r`Trùng hợp không tách ra chất nào khác, nên khối lượng polymer bằng khối lượng monomer đã phản ứng.`,
        r`Khối lượng styrene đã phản ứng: $5{,}2 \cdot 85\% = 4{,}42$ tấn.`,
        r`Vậy thu được 4,42 tấn polystyrene.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?`,
      options: [r`Polyethylene`, r`Polystyrene`, r`Nylon-6,6`, r`Poly(methyl methacrylate)`],
      answer: 2,
      explain: r`Nylon-6,6 tạo từ hexamethylenediamine và adipic acid, mỗi chất có hai nhóm chức, phản ứng có tách ra nước nên là trùng ngưng. Ba polymer còn lại đều tạo từ monomer có liên kết đôi $\mathrm{C=C}$ bằng phản ứng trùng hợp.`,
    },
    {
      kind: "choice",
      q: r`Một loại nhựa làm hộp đựng thực phẩm có một đoạn mạch như sau: $\mathrm{-CH_2-CH(CH_3)-CH_2-CH(CH_3)-CH_2-CH(CH_3)-}$. Monomer dùng để tổng hợp nhựa này là`,
      options: [r`ethylene, $\mathrm{CH_2=CH_2}$.`, r`propylene, $\mathrm{CH_2=CH-CH_3}$.`, r`but-2-ene, $\mathrm{CH_3-CH=CH-CH_3}$.`, r`buta-1,3-diene, $\mathrm{CH_2=CH-CH=CH_2}$.`],
      answer: 1,
      steps: [
        r`Tìm phần lặp lại trên mạch: cứ hai nguyên tử carbon thì lặp lại một lần, mắt xích là $\mathrm{-CH_2-CH(CH_3)-}$.`,
        r`Đóng lại liên kết đôi giữa hai carbon của mắt xích để tìm monomer: $\mathrm{CH_2=CH-CH_3}$.`,
        r`Đó là propylene, polymer là polypropylene (PP). But-2-ene sẽ cho mắt xích $\mathrm{-CH(CH_3)-CH(CH_3)-}$, không khớp.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nylon-6,6 được sản xuất từ hexamethylenediamine $\mathrm{H_2N[CH_2]_6NH_2}$ và adipic acid $\mathrm{HOOC[CH_2]_4COOH}$, dùng để dệt vải dù, làm dây cáp, lưới đánh cá. Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16.`,
      statements: [
        {
          text: r`Phản ứng tạo nylon-6,6 là phản ứng trùng ngưng, có giải phóng nước.`,
          answer: true,
          explain: r`Nhóm $\mathrm{-NH_2}$ kết hợp với nhóm $\mathrm{-COOH}$ tạo nhóm amide $\mathrm{-CO-NH-}$ và tách ra $\mathrm{H_2O}$.`,
        },
        {
          text: r`Một mắt xích nylon-6,6 có phân tử khối bằng 226.`,
          answer: true,
          steps: [
            r`Mắt xích $\mathrm{-NH[CH_2]_6NH-CO[CH_2]_4CO-}$ có công thức $\mathrm{C_{12}H_{22}N_2O_2}$.`,
            r`$M = 12 \cdot 12 + 22 \cdot 1 + 2 \cdot 14 + 2 \cdot 16 = 226$.`,
            r`Kiểm tra cách khác: $116 + 146 - 2 \cdot 18 = 226$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Vải nylon-6,6 bền trong cả dung dịch acid và dung dịch kiềm.`,
          answer: false,
          explain: r`Nhóm amide $\mathrm{-CO-NH-}$ trong mạch bị thủy phân trong môi trường acid hoặc kiềm, mạch polymer bị cắt nên vải mục dần.`,
        },
        {
          text: r`Khi tạo ra 2,26 tấn nylon-6,6 thì có 0,18 tấn nước sinh ra cùng lúc.`,
          answer: false,
          steps: [
            r`Mỗi mắt xích (M = 226) tạo thành thì tách ra 2 phân tử $\mathrm{H_2O}$ (tổng M = 36).`,
            r`Cứ 226 tấn polymer thì có 36 tấn nước sinh ra.`,
            r`Với 2,26 tấn polymer: $2{,}26 \cdot 36 : 226 = 0{,}36$ tấn nước, không phải 0,18 tấn. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Hộp xốp đựng thức ăn thường làm từ polystyrene (PS). Một cơ sở tái chế thu gom hộp xốp cũ, làm sạch, nấu chảy rồi ép thành hạt nhựa. Một hướng xử lí khác là nung PS ở khoảng 300 °C khi không có không khí để thu lại styrene.`,
      statements: [
        {
          text: r`PS được tạo ra bằng phản ứng trùng hợp styrene $\mathrm{C_6H_5-CH=CH_2}$.`,
          answer: true,
          explain: r`Styrene có liên kết đôi $\mathrm{C=C}$ ở nhánh vinyl nên tham gia phản ứng trùng hợp, tạo mắt xích $\mathrm{-CH_2-CH(C_6H_5)-}$.`,
        },
        {
          text: r`Khi nấu chảy, mẫu PS chuyển hẳn sang thể lỏng ở đúng một nhiệt độ xác định, giống như nước đá.`,
          answer: false,
          explain: r`Polymer gồm các phân tử có độ dài mạch khác nhau nên không có nhiệt độ nóng chảy xác định, mà mềm dần trong một khoảng nhiệt độ.`,
        },
        {
          text: r`PS nấu chảy rồi ép lại thành hạt được vì nó là polymer nhiệt dẻo.`,
          answer: true,
          explain: r`Polymer nhiệt dẻo chảy mềm khi đun nóng và rắn lại khi để nguội, lặp lại được nhiều lần. Đây là cơ sở của việc tái chế PS, PE, PP.`,
        },
        {
          text: r`Phản ứng nung PS để thu lại styrene thuộc loại phản ứng cắt mạch polymer.`,
          answer: true,
          explain: r`Mạch polymer bị đứt ra, trở về monomer ban đầu. Đây là phản ứng depolymer hóa, một dạng cắt mạch.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Polymer X được tạo ra bằng phản ứng trùng hợp một alkene. Một mẫu X có phân tử khối trung bình là $105\,000$ và hệ số polymer hóa trung bình là $2\,500$. Phân tử khối của monomer tạo ra X bằng bao nhiêu?`,
      answer: "42",
      steps: [
        r`Phân tử khối của một mắt xích: $105\,000 : 2\,500 = 42$.`,
        r`Phản ứng trùng hợp không tách ra chất nào, nên mắt xích có cùng công thức phân tử với monomer.`,
        r`Vậy monomer có phân tử khối 42. Đó là propylene $\mathrm{C_3H_6}$, và X là polypropylene.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong công nghiệp, PVC được sản xuất từ ethylene theo sơ đồ: $\mathrm{C_2H_4 \to C_2H_4Cl_2 \to C_2H_3Cl \to PVC}$. Hiệu suất của cả quá trình là 80%. Cần bao nhiêu tấn ethylene để sản xuất 1 tấn PVC? Cho nguyên tử khối: H = 1; C = 12; Cl = 35,5. Làm tròn kết quả đến hàng phần trăm.`,
      answer: "0,56",
      steps: [
        r`Bảo toàn carbon: một phân tử $\mathrm{C_2H_4}$ (M = 28) tạo ra một mắt xích $\mathrm{C_2H_3Cl}$ (M = 62,5).`,
        r`Nếu hiệu suất 100%: cần $1 \cdot 28 : 62{,}5 = 0{,}448$ tấn ethylene cho 1 tấn PVC.`,
        r`Hiệu suất chỉ 80% nên phải dùng nhiều hơn: $0{,}448 : 0{,}8 = 0{,}56$ tấn.`,
        r`Đáp số: 0,56.`,
      ],
    },
  ],
};
