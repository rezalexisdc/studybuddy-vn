// Hóa học 10, chương 2: Cấu tạo của bảng tuần hoàn (ô nguyên tố, chu kì, nhóm, khối nguyên tố).
const r = String.raw;

export default {
  title: "Cấu tạo của bảng tuần hoàn",
  goals: [
    r`Nêu được ba nguyên tắc sắp xếp các nguyên tố trong bảng tuần hoàn.`,
    r`Mô tả được ô nguyên tố, chu kì, nhóm A, nhóm B và các khối nguyên tố s, p, d, f.`,
    r`Từ cấu hình electron suy ra được vị trí của nguyên tố trong bảng tuần hoàn và ngược lại.`,
  ],
  blocks: [
    { type: "heading", text: "Từ bảng của Mendeleev đến bảng ngày nay" },
    {
      type: "text",
      text: r`Năm 1869, nhà hóa học người Nga Mendeleev xếp 63 nguyên tố đã biết theo chiều khối lượng nguyên tử tăng dần và nhận ra tính chất của chúng lặp lại sau từng đoạn. Ông còn để trống một số ô và dự đoán đúng tính chất của những nguyên tố chưa được tìm ra. Về sau, khi hiểu cấu tạo nguyên tử, người ta thấy đại lượng quyết định thứ tự của nguyên tố là điện tích hạt nhân chứ không phải khối lượng nguyên tử. Bảng tuần hoàn ngày nay có 118 nguyên tố.`,
    },
    { type: "heading", text: "Ba nguyên tắc sắp xếp" },
    {
      type: "key",
      title: "Nguyên tắc sắp xếp",
      text: r`(1) Các nguyên tố được xếp theo chiều tăng dần của điện tích hạt nhân nguyên tử. (2) Các nguyên tố mà nguyên tử có cùng số lớp electron được xếp vào một hàng, gọi là chu kì. (3) Các nguyên tố mà nguyên tử có cùng số electron hóa trị được xếp vào một cột, gọi là nhóm.`,
    },
    {
      type: "text",
      text: r`Electron hóa trị là những electron có thể tham gia tạo liên kết hóa học. Chúng nằm ở lớp ngoài cùng, hoặc ở cả phân lớp sát lớp ngoài cùng nếu phân lớp đó chưa bão hòa. Tính chất hóa học của nguyên tố do các electron này quyết định, vì thế các nguyên tố trong cùng một cột có tính chất giống nhau.`,
    },
    { type: "heading", text: "Ô nguyên tố" },
    {
      type: "text",
      text: r`Mỗi nguyên tố chiếm một ô. Ô nguyên tố thường cho biết: số hiệu nguyên tử $Z$, kí hiệu hóa học, tên nguyên tố và nguyên tử khối trung bình. Số thứ tự của ô bằng số hiệu nguyên tử: số thứ tự ô $=$ số đơn vị điện tích hạt nhân $=$ số proton $=$ số electron của nguyên tử.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 170" font-family="sans-serif"><rect x="20" y="15" width="120" height="140" fill="none" stroke="currentColor" stroke-width="2"/><text x="32" y="42" font-size="16" fill="currentColor">16</text><text x="80" y="95" font-size="44" font-weight="bold" text-anchor="middle" fill="currentColor">S</text><text x="80" y="122" font-size="14" text-anchor="middle" fill="currentColor">Sulfur</text><text x="80" y="144" font-size="13" text-anchor="middle" fill="currentColor">32,06</text><g stroke="currentColor" stroke-width="1"><line x1="56" y1="37" x2="165" y2="37"/><line x1="100" y1="80" x2="165" y2="80"/><line x1="106" y1="117" x2="165" y2="117"/><line x1="104" y1="140" x2="165" y2="140"/></g><g font-size="12" fill="currentColor"><text x="170" y="41">Số hiệu nguyên tử</text><text x="170" y="84">Kí hiệu hóa học</text><text x="170" y="121">Tên nguyên tố</text><text x="170" y="144">Nguyên tử khối trung bình</text></g></svg>`,
      caption: "Ô nguyên tố của sulfur (ô số 16).",
    },
    { type: "heading", text: "Chu kì" },
    {
      type: "text",
      text: r`Chu kì là dãy các nguyên tố mà nguyên tử có cùng số lớp electron, xếp thành một hàng ngang theo chiều điện tích hạt nhân tăng dần. Bảng tuần hoàn có 7 chu kì. Chu kì 1, 2, 3 là chu kì nhỏ; chu kì 4, 5, 6, 7 là chu kì lớn. Trừ chu kì 1, mỗi chu kì bắt đầu bằng một kim loại kiềm và kết thúc bằng một khí hiếm.`,
    },
    {
      type: "table",
      table: {
        head: ["Chu kì", "1", "2", "3", "4", "5", "6", "7"],
        rows: [
          ["Số lớp electron", "1", "2", "3", "4", "5", "6", "7"],
          ["Số nguyên tố", "2", "8", "8", "18", "18", "32", "32"],
        ],
      },
    },
    {
      type: "key",
      title: "Số thứ tự chu kì",
      text: r`Số thứ tự của chu kì $=$ số lớp electron của nguyên tử. Ví dụ: Na có cấu hình $1s^2 2s^2 2p^6 3s^1$, có 3 lớp electron nên ở chu kì 3.`,
    },
    { type: "heading", text: "Nhóm" },
    {
      type: "text",
      text: r`Nhóm là tập hợp các nguyên tố mà nguyên tử có cấu hình electron tương tự nhau, nên tính chất hóa học gần giống nhau, xếp thành cột. Bảng tuần hoàn có 18 cột, chia thành 8 nhóm A (IA đến VIIIA, mỗi nhóm một cột) và 8 nhóm B (IB đến VIIIB, tổng cộng 10 cột vì riêng nhóm VIIIB gồm 3 cột).`,
    },
    {
      type: "list",
      items: [
        r`Nhóm A gồm các nguyên tố s và p. Electron hóa trị là electron lớp ngoài cùng. Số thứ tự nhóm A $=$ số electron lớp ngoài cùng (trừ He: có 2 electron nhưng ở nhóm VIIIA).`,
        r`Nhóm B gồm các nguyên tố d và f. Với nguyên tố d, electron hóa trị gồm electron ở phân lớp $ns$ ngoài cùng và phân lớp $(n-1)d$ sát ngoài cùng.`,
        r`Nguyên tố d có tổng số electron hóa trị từ 3 đến 7: số thứ tự nhóm B bằng tổng đó (IIIB đến VIIB). Tổng bằng 8, 9 hoặc 10: nhóm VIIIB. Tổng bằng 11: nhóm IB. Tổng bằng 12: nhóm IIB.`,
      ],
    },
    { type: "heading", text: "Khối nguyên tố s, p, d, f" },
    {
      type: "text",
      text: r`Electron cuối cùng (theo thứ tự mức năng lượng) điền vào phân lớp nào thì nguyên tố thuộc khối đó.`,
    },
    {
      type: "table",
      table: {
        head: ["Khối", "Vị trí trong bảng", "Cấu hình electron hóa trị"],
        rows: [
          ["s", "Nhóm IA, IIA (và He)", r`$ns^{1-2}$`],
          ["p", "Nhóm IIIA đến VIIIA (trừ He)", r`$ns^2 np^{1-6}$`],
          ["d", "Các nhóm B", r`$(n-1)d^{1-10}\,ns^{1-2}$`],
          ["f", "Hai hàng xếp riêng ở cuối bảng", r`Electron cuối điền vào phân lớp $f$`],
        ],
      },
    },
    {
      type: "key",
      title: "Từ cấu hình electron suy ra vị trí",
      text: r`Tổng số electron cho biết ô. Số lớp electron cho biết chu kì. Phân lớp nhận electron cuối cùng cho biết khối, từ đó biết nhóm A hay nhóm B. Số electron hóa trị cho biết số thứ tự nhóm. Làm ngược lại, từ vị trí ta viết được cấu hình electron.`,
    },
    {
      type: "example",
      q: r`Xác định vị trí của sulfur ($Z = 16$) trong bảng tuần hoàn.`,
      steps: [
        r`Cấu hình electron: $1s^2 2s^2 2p^6 3s^2 3p^4$.`,
        r`$Z = 16$ nên sulfur ở ô số 16.`,
        r`Nguyên tử có 3 lớp electron nên ở chu kì 3.`,
        r`Electron cuối cùng điền vào phân lớp $3p$: nguyên tố p, thuộc nhóm A.`,
        r`Lớp ngoài cùng $3s^2 3p^4$ có $2 + 4 = 6$ electron nên thuộc nhóm VIA.`,
        r`Kết luận: sulfur ở ô số 16, chu kì 3, nhóm VIA.`,
      ],
    },
    {
      type: "example",
      q: r`Xác định vị trí của sắt ($Z = 26$) trong bảng tuần hoàn.`,
      steps: [
        r`Điền electron theo mức năng lượng: $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$ (phân lớp $4s$ được điền trước $3d$).`,
        r`Viết lại theo lớp, ta được cấu hình electron: $1s^2 2s^2 2p^6 3s^2 3p^6 3d^6 4s^2$.`,
        r`$Z = 26$ nên sắt ở ô số 26. Nguyên tử có 4 lớp electron nên ở chu kì 4.`,
        r`Electron cuối cùng điền vào phân lớp $3d$: nguyên tố d, thuộc nhóm B.`,
        r`Electron hóa trị: $3d^6 4s^2$, tổng là $6 + 2 = 8$ nên thuộc nhóm VIIIB.`,
        r`Kết luận: sắt ở ô số 26, chu kì 4, nhóm VIIIB. Chú ý: lớp ngoài cùng chỉ có 2 electron nhưng sắt không ở nhóm IIA.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nguyên tử calcium có $Z = 20$. Vị trí của calcium trong bảng tuần hoàn là`,
      options: [
        r`chu kì 3, nhóm IIA.`,
        r`chu kì 4, nhóm IIA.`,
        r`chu kì 4, nhóm IIB.`,
        r`chu kì 3, nhóm VIIIA.`,
      ],
      answer: 1,
      steps: [
        r`Sau $3p^6$ (18 electron), hai electron tiếp theo điền vào $4s$ chứ không vào $3d$.`,
        r`Cấu hình electron: $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2$.`,
        r`Có 4 lớp electron: chu kì 4.`,
        r`Electron cuối điền vào phân lớp s, lớp ngoài cùng có 2 electron: nhóm IIA.`,
        r`Vậy calcium ở chu kì 4, nhóm IIA.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ion $\mathrm{M^{2+}}$ có cấu hình electron $1s^2 2s^2 2p^6$. Trong bảng tuần hoàn, nguyên tố M ở`,
      options: [
        r`chu kì 2, nhóm VIIIA.`,
        r`chu kì 2, nhóm VIA.`,
        r`chu kì 3, nhóm IIB.`,
        r`chu kì 3, nhóm IIA.`,
      ],
      answer: 3,
      steps: [
        r`Ion $\mathrm{M^{2+}}$ có 10 electron. Nguyên tử M đã nhường 2 electron để tạo ion này.`,
        r`Nguyên tử M có $10 + 2 = 12$ electron: $1s^2 2s^2 2p^6 3s^2$.`,
        r`Có 3 lớp electron, lớp ngoài cùng có 2 electron ở phân lớp s.`,
        r`Vậy M (magnesium) ở chu kì 3, nhóm IIA. Vị trí chu kì 2, nhóm VIIIA là của neon, nguyên tử có cùng cấu hình với ion đã cho.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nguyên tử của nguyên tố X có cấu hình electron $1s^2 2s^2 2p^6 3s^2 3p^6 3d^5 4s^2$. X là kim loại được dùng nhiều trong sản xuất thép.`,
      statements: [
        {
          text: r`X ở ô số 25, chu kì 4 của bảng tuần hoàn.`,
          answer: true,
          explain: r`Tổng số electron là $2 + 2 + 6 + 2 + 6 + 5 + 2 = 25$ nên X ở ô số 25. Nguyên tử có 4 lớp electron nên ở chu kì 4.`,
        },
        {
          text: r`X là nguyên tố s vì phân lớp ngoài cùng là $4s$.`,
          answer: false,
          explain: r`Khối nguyên tố xét theo phân lớp nhận electron cuối cùng. Theo mức năng lượng, $4s$ được điền trước, electron cuối cùng điền vào $3d$. X là nguyên tố d.`,
        },
        {
          text: r`X thuộc nhóm VIIB.`,
          answer: true,
          explain: r`X là nguyên tố d nên thuộc nhóm B. Electron hóa trị là $3d^5 4s^2$, tổng $5 + 2 = 7$ nên X thuộc nhóm VIIB.`,
        },
        {
          text: r`Nguyên tử X có 2 electron hóa trị.`,
          answer: false,
          explain: r`Với nguyên tố d, electron hóa trị gồm cả electron ở phân lớp $3d$ chưa bão hòa. X có 7 electron hóa trị, dù lớp ngoài cùng chỉ có 2 electron.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nguyên tố ở chu kì 4, nhóm VIA của bảng tuần hoàn có số hiệu nguyên tử là`,
      options: [r`16.`, r`32.`, r`34.`, r`36.`],
      answer: 2,
      steps: [
        r`Chu kì 4: nguyên tử có 4 lớp electron. Nhóm VIA: lớp ngoài cùng có 6 electron, dạng $4s^2 4p^4$.`,
        r`Muốn có electron ở $4p$ thì các phân lớp bên trong, kể cả $3d$, phải đầy.`,
        r`Cấu hình electron: $1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2 4p^4$.`,
        r`Tổng số electron: $2 + 8 + 18 + 6 = 34$.`,
        r`Vậy $Z = 34$. Số 16 là nguyên tố cùng nhóm nhưng ở chu kì 3.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho các nguyên tố có số hiệu nguyên tử lần lượt là 11, 13, 15, 18, 20, 26, 35. Có bao nhiêu nguyên tố trong số này thuộc khối p?`,
      answer: "4",
      steps: [
        r`$Z = 11$: $[\mathrm{Ne}]3s^1$ và $Z = 20$: $[\mathrm{Ar}]4s^2$ là nguyên tố s.`,
        r`$Z = 13$: $[\mathrm{Ne}]3s^2 3p^1$; $Z = 15$: $[\mathrm{Ne}]3s^2 3p^3$; $Z = 18$: $[\mathrm{Ne}]3s^2 3p^6$ là nguyên tố p.`,
        r`$Z = 26$: $[\mathrm{Ar}]3d^6 4s^2$ là nguyên tố d.`,
        r`$Z = 35$: $[\mathrm{Ar}]3d^{10} 4s^2 4p^5$ là nguyên tố p.`,
        r`Các nguyên tố p ứng với $Z = 13, 15, 18, 35$: có 4 nguyên tố.`,
      ],
    },
    {
      kind: "short",
      q: r`Hai nguyên tố X và Y thuộc cùng một nhóm A và ở hai chu kì nhỏ liên tiếp ($Z_X < Z_Y$). Tổng số proton trong hạt nhân của hai nguyên tử X và Y là 24. Số hiệu nguyên tử của Y là bao nhiêu?`,
      answer: "16",
      steps: [
        r`Chu kì 2 và chu kì 3 đều có 8 nguyên tố, nên hai nguyên tố cùng nhóm A ở hai chu kì này hơn kém nhau 8 proton.`,
        r`Ta có $Z_X + Z_Y = 24$ và $Z_Y - Z_X = 8$.`,
        r`Giải ra: $Z_X = 8$, $Z_Y = 16$.`,
        r`Kiểm tra: $Z = 8$ là $1s^2 2s^2 2p^4$, $Z = 16$ là $1s^2 2s^2 2p^6 3s^2 3p^4$, cùng nhóm VIA, ở chu kì 2 và 3.`,
        r`Trường hợp chu kì 1 và 2 (H với Li, He với Ne) không cho tổng bằng 24. Vậy $Z_Y = 16$.`,
      ],
    },
  ],
};
