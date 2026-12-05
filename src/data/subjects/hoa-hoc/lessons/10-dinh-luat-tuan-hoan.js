// Hóa học 10, chương 2: Định luật tuần hoàn và ý nghĩa của bảng tuần hoàn (vị trí, cấu tạo, tính chất).
const r = String.raw;

export default {
  title: "Định luật tuần hoàn và ý nghĩa của bảng tuần hoàn",
  goals: [
    r`Phát biểu được định luật tuần hoàn và nêu được nguyên nhân của sự biến đổi tuần hoàn.`,
    r`Từ vị trí của nguyên tố suy ra được cấu tạo nguyên tử và ngược lại.`,
    r`Từ vị trí dự đoán được tính chất: kim loại hay phi kim, hóa trị cao nhất, công thức oxide, hydroxide, hợp chất khí với hydrogen.`,
    r`So sánh được tính chất của một nguyên tố với các nguyên tố lân cận.`,
  ],
  blocks: [
    { type: "heading", text: "Định luật tuần hoàn" },
    {
      type: "text",
      text: r`Ở bài trước ta thấy bán kính nguyên tử, độ âm điện, tính kim loại, tính phi kim, tính acid – base của oxide và hydroxide đều lặp lại xu hướng của mình sau mỗi chu kì. Sự lặp lại có quy luật đó gọi là biến đổi tuần hoàn.`,
    },
    {
      type: "key",
      title: "Định luật tuần hoàn",
      text: r`Tính chất của các nguyên tố và đơn chất, cũng như thành phần và tính chất của các hợp chất tạo nên từ các nguyên tố đó, biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử.`,
    },
    {
      type: "text",
      text: r`Vì sao lại tuần hoàn? Khi điện tích hạt nhân tăng dần, cấu hình electron lớp ngoài cùng lặp lại sau mỗi chu kì: mỗi chu kì lại bắt đầu từ $ns^1$ và kết thúc ở $ns^2 np^6$. Tính chất hóa học do electron lớp ngoài cùng quyết định, nên tính chất cũng lặp lại theo.`,
    },
    { type: "heading", text: "Vị trí và cấu tạo nguyên tử" },
    {
      type: "text",
      text: r`Vị trí của một nguyên tố và cấu tạo nguyên tử của nó là hai mặt của cùng một thông tin. Biết cái này thì suy ra được cái kia.`,
    },
    {
      type: "table",
      table: {
        head: ["Vị trí trong bảng tuần hoàn", "Cấu tạo nguyên tử"],
        rows: [
          ["Số thứ tự của ô", "Số proton, số electron, số đơn vị điện tích hạt nhân"],
          ["Số thứ tự của chu kì", "Số lớp electron"],
          ["Số thứ tự của nhóm A", "Số electron lớp ngoài cùng"],
        ],
      },
    },
    { type: "heading", text: "Vị trí và tính chất của nguyên tố" },
    {
      type: "list",
      items: [
        r`Nguyên tố nhóm IA (trừ hydrogen), IIA, IIIA (trừ boron): nguyên tử có 1, 2, 3 electron lớp ngoài cùng, dễ nhường electron, là kim loại.`,
        r`Nguyên tố nhóm VA, VIA, VIIA: nguyên tử có 5, 6, 7 electron lớp ngoài cùng, dễ nhận electron, thường là phi kim.`,
        r`Nguyên tố nhóm IVA có thể là phi kim (C, Si) hoặc kim loại (Sn, Pb).`,
        r`Nguyên tố nhóm VIIIA là khí hiếm: lớp ngoài cùng đã bền vững nên hầu như không tham gia phản ứng hóa học.`,
      ],
    },
    {
      type: "key",
      title: "Hóa trị cao nhất và hóa trị với hydrogen",
      text: r`Hóa trị cao nhất của nguyên tố nhóm A trong hợp chất với oxygen bằng số thứ tự của nhóm (trừ fluorine và oxygen). Với phi kim thuộc nhóm IVA đến VIIA, hóa trị trong hợp chất khí với hydrogen bằng $8$ trừ đi số thứ tự của nhóm. Như vậy tổng của hai hóa trị này luôn bằng 8.`,
    },
    {
      type: "text",
      text: r`Từ hai hóa trị trên, ta viết được công thức chung của oxide cao nhất và hợp chất khí với hydrogen cho từng nhóm (R là kí hiệu chung của nguyên tố).`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm", "IA", "IIA", "IIIA", "IVA", "VA", "VIA", "VIIA"],
        rows: [
          ["Oxide cao nhất", r`$\mathrm{R_2O}$`, r`$\mathrm{RO}$`, r`$\mathrm{R_2O_3}$`, r`$\mathrm{RO_2}$`, r`$\mathrm{R_2O_5}$`, r`$\mathrm{RO_3}$`, r`$\mathrm{R_2O_7}$`],
          ["Hợp chất khí với hydrogen", "–", "–", "–", r`$\mathrm{RH_4}$`, r`$\mathrm{RH_3}$`, r`$\mathrm{H_2R}$`, r`$\mathrm{HR}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Ví dụ với chlorine (chu kì 3, nhóm VIIA): là phi kim, hóa trị cao nhất với oxygen là VII nên oxide cao nhất là $\mathrm{Cl_2O_7}$, hydroxide tương ứng là acid $\mathrm{HClO_4}$. Hóa trị với hydrogen là $8 - 7 = 1$ nên hợp chất khí với hydrogen là $\mathrm{HCl}$.`,
    },
    {
      type: "key",
      title: "Oxide và hydroxide có tính gì",
      text: r`Oxide và hydroxide của kim loại mạnh (nhóm IA, IIA) có tính base. Oxide và hydroxide của phi kim có tính acid. Một số nguyên tố ở khoảng giữa như Al có oxide và hydroxide lưỡng tính.`,
    },
    { type: "heading", text: "So sánh với các nguyên tố lân cận" },
    {
      type: "text",
      text: r`Biết vị trí, ta so sánh được một nguyên tố với các nguyên tố đứng trước, đứng sau nó trong chu kì và đứng trên, đứng dưới nó trong nhóm, nhờ các xu hướng đã học: trong một chu kì tính kim loại giảm dần, tính phi kim tăng dần; trong một nhóm A tính kim loại tăng dần, tính phi kim giảm dần. Ví dụ P ($Z = 15$) có tính phi kim mạnh hơn Si ($Z = 14$), yếu hơn S ($Z = 16$) và yếu hơn N ($Z = 7$).`,
    },
    {
      type: "example",
      q: r`Oxide cao nhất của nguyên tố R có công thức $\mathrm{RO_3}$. Trong hợp chất khí của R với hydrogen, R chiếm $94{,}12\%$ về khối lượng. Xác định nguyên tố R. Cho nguyên tử khối: H = 1.`,
      steps: [
        r`Oxide cao nhất là $\mathrm{RO_3}$ nên R có hóa trị cao nhất với oxygen là VI: R thuộc nhóm VIA.`,
        r`Hóa trị của R với hydrogen: $8 - 6 = 2$. Hợp chất khí với hydrogen là $\mathrm{H_2R}$.`,
        r`Gọi nguyên tử khối của R là $M$. Ta có $\dfrac{M}{M + 2} = 0{,}9412$.`,
        r`Suy ra $M = 0{,}9412M + 1{,}8824$, tức $0{,}0588M = 1{,}8824$, nên $M \approx 32$.`,
        r`Nguyên tố nhóm VIA có nguyên tử khối 32 là sulfur (S). Hợp chất với hydrogen là $\mathrm{H_2S}$, oxide cao nhất là $\mathrm{SO_3}$.`,
      ],
    },
    {
      type: "example",
      q: r`Nguyên tố X có $Z = 19$. Dự đoán tính chất hóa học cơ bản của X và so sánh với các nguyên tố lân cận.`,
      steps: [
        r`Cấu hình electron: $1s^2 2s^2 2p^6 3s^2 3p^6 4s^1$. X ở ô số 19, chu kì 4, nhóm IA. X là potassium (K).`,
        r`Nguyên tử có 1 electron lớp ngoài cùng, dễ nhường electron này: X là kim loại mạnh, có hóa trị I trong hợp chất.`,
        r`Oxide cao nhất: $\mathrm{K_2O}$, là oxide base. Hydroxide: $\mathrm{KOH}$, là base mạnh.`,
        r`Trong nhóm IA: K đứng dưới Na ($Z = 11$) nên tính kim loại của K mạnh hơn Na, và $\mathrm{KOH}$ có tính base mạnh hơn $\mathrm{NaOH}$.`,
        r`Trong chu kì 4: K đứng trước Ca ($Z = 20$) nên tính kim loại của K mạnh hơn Ca.`,
        r`Kết luận: X là kim loại rất hoạt động, oxide và hydroxide có tính base mạnh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nguyên tố R thuộc nhóm VA của bảng tuần hoàn. Công thức oxide cao nhất và hợp chất khí với hydrogen của R lần lượt là`,
      options: [
        r`$\mathrm{R_2O_3}$ và $\mathrm{RH_5}$.`,
        r`$\mathrm{R_2O_5}$ và $\mathrm{RH_3}$.`,
        r`$\mathrm{RO_3}$ và $\mathrm{H_2R}$.`,
        r`$\mathrm{R_2O_5}$ và $\mathrm{RH_5}$.`,
      ],
      answer: 1,
      explain: r`R ở nhóm VA nên hóa trị cao nhất với oxygen là V: oxide cao nhất là $\mathrm{R_2O_5}$. Hóa trị với hydrogen là $8 - 5 = 3$: hợp chất khí là $\mathrm{RH_3}$. Hóa trị với hydrogen của phi kim không bằng số thứ tự nhóm, nên $\mathrm{RH_5}$ sai.`,
    },
    {
      kind: "tf",
      q: r`Nguyên tố X ở ô số 17 của bảng tuần hoàn. Đơn chất của X được dùng để khử trùng nước sinh hoạt. Nguyên tố sulfur ở ô số 16.`,
      statements: [
        {
          text: r`X ở chu kì 3, nhóm VIIA và là một phi kim.`,
          answer: true,
          explain: r`Cấu hình electron: $1s^2 2s^2 2p^6 3s^2 3p^5$. Có 3 lớp electron và 7 electron lớp ngoài cùng nên X (chlorine) ở chu kì 3, nhóm VIIA, là phi kim.`,
        },
        {
          text: r`Hợp chất khí của X với hydrogen có công thức $\mathrm{H_2X}$.`,
          answer: false,
          explain: r`Hóa trị của X với hydrogen là $8 - 7 = 1$, nên công thức là $\mathrm{HX}$ (tức $\mathrm{HCl}$). Công thức $\mathrm{H_2X}$ là của nguyên tố nhóm VIA.`,
        },
        {
          text: r`Tính phi kim của X yếu hơn của sulfur.`,
          answer: false,
          explain: r`X và sulfur cùng ở chu kì 3, X đứng sau sulfur. Trong một chu kì, tính phi kim tăng dần theo chiều tăng của điện tích hạt nhân, nên X có tính phi kim mạnh hơn.`,
        },
        {
          text: r`Oxide cao nhất của X có công thức $\mathrm{X_2O_7}$ và là oxide acid.`,
          answer: true,
          explain: r`Hóa trị cao nhất của X với oxygen bằng số thứ tự nhóm, là VII, nên oxide cao nhất là $\mathrm{X_2O_7}$. X là phi kim nên oxide này là oxide acid, ứng với acid $\mathrm{HXO_4}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Nguyên tố R thuộc nhóm VIIA. Trong oxide cao nhất của R, nguyên tố R chiếm $38{,}80\%$ về khối lượng. Nguyên tử khối của R là bao nhiêu? (Làm tròn kết quả đến hàng phần mười.) Cho nguyên tử khối: O = 16.`,
      answer: "35,5",
      steps: [
        r`R thuộc nhóm VIIA nên hóa trị cao nhất với oxygen là VII: oxide cao nhất là $\mathrm{R_2O_7}$.`,
        r`Gọi nguyên tử khối của R là $M$. Khối lượng oxygen trong một phân tử: $7 \cdot 16 = 112$.`,
        r`Ta có $\dfrac{2M}{2M + 112} = 0{,}3880$.`,
        r`Suy ra $2M \cdot 0{,}6120 = 0{,}3880 \cdot 112 = 43{,}456$, nên $2M \approx 71{,}0$.`,
        r`Vậy $M \approx 35{,}5$. R là chlorine.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho Mg ($Z = 12$), K ($Z = 19$), Ca ($Z = 20$). Phát biểu nào sau đây đúng về tính kim loại của calcium?`,
      options: [
        r`Mạnh hơn Mg nhưng yếu hơn K.`,
        r`Mạnh hơn cả Mg và K.`,
        r`Yếu hơn Mg nhưng mạnh hơn K.`,
        r`Yếu hơn cả Mg và K.`,
      ],
      answer: 0,
      steps: [
        r`Ca: $[\mathrm{Ar}]4s^2$, ở chu kì 4, nhóm IIA. Mg: chu kì 3, nhóm IIA. K: chu kì 4, nhóm IA.`,
        r`Ca và Mg cùng nhóm IIA, Ca ở dưới Mg. Trong một nhóm A tính kim loại tăng dần nên Ca mạnh hơn Mg.`,
        r`K và Ca cùng chu kì 4, Ca đứng sau K. Trong một chu kì tính kim loại giảm dần nên Ca yếu hơn K.`,
        r`Vậy tính kim loại của Ca mạnh hơn Mg nhưng yếu hơn K.`,
      ],
    },
    {
      kind: "short",
      q: r`Nguyên tố R thuộc nhóm IVA. Trong hợp chất khí của R với hydrogen, hydrogen chiếm $12{,}5\%$ về khối lượng. Phân tử khối của oxide cao nhất của R là bao nhiêu? Cho nguyên tử khối: H = 1; O = 16.`,
      answer: "60",
      steps: [
        r`R thuộc nhóm IVA: hóa trị với hydrogen là $8 - 4 = 4$, hợp chất khí là $\mathrm{RH_4}$.`,
        r`Gọi nguyên tử khối của R là $M$. Ta có $\dfrac{4}{M + 4} = 0{,}125$.`,
        r`Suy ra $M + 4 = 32$, nên $M = 28$ (R là silicon).`,
        r`Hóa trị cao nhất với oxygen là IV nên oxide cao nhất là $\mathrm{RO_2}$.`,
        r`Phân tử khối của $\mathrm{RO_2}$: $28 + 2 \cdot 16 = 60$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Nguyên nhân làm cho tính chất của các nguyên tố biến đổi tuần hoàn khi điện tích hạt nhân tăng dần là`,
      options: [
        r`khối lượng nguyên tử tăng dần.`,
        r`số lớp electron tăng dần.`,
        r`số neutron trong hạt nhân tăng dần.`,
        r`cấu hình electron lớp ngoài cùng của nguyên tử biến đổi tuần hoàn.`,
      ],
      answer: 3,
      explain: r`Tính chất hóa học của nguyên tố do electron lớp ngoài cùng quyết định. Khi điện tích hạt nhân tăng dần, cấu hình electron lớp ngoài cùng lặp lại sau mỗi chu kì (từ $ns^1$ đến $ns^2 np^6$), nên tính chất cũng lặp lại. Khối lượng nguyên tử và số lớp electron chỉ tăng đều, không lặp lại.`,
    },
  ],
};
