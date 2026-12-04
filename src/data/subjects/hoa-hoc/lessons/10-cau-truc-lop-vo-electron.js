// Hóa học 10, chương 1: Orbital nguyên tử, lớp và phân lớp electron, cấu hình electron, ô orbital, đặc điểm lớp electron ngoài cùng.
const r = String.raw;

export default {
  title: "Cấu trúc lớp vỏ electron và cấu hình electron nguyên tử",
  goals: [
    r`Nêu được khái niệm orbital nguyên tử, lớp và phân lớp electron, số electron tối đa trong mỗi phân lớp và mỗi lớp.`,
    r`Viết được cấu hình electron và biểu diễn electron trong ô orbital của nguyên tử ($Z$ từ 1 đến 30).`,
    r`Từ cấu hình electron, dự đoán được nguyên tố là kim loại, phi kim hay khí hiếm.`,
  ],
  blocks: [
    { type: "heading", text: "Orbital nguyên tử" },
    {
      type: "text",
      text: r`Electron chuyển động rất nhanh quanh hạt nhân, không theo quỹ đạo xác định. Ta chỉ nói được vùng không gian mà khả năng tìm thấy electron là lớn nhất (khoảng $90\%$): vùng đó gọi là orbital nguyên tử (AO). Orbital $s$ có dạng hình cầu; orbital $p$ có dạng hình số tám nổi, gồm ba orbital $p_x$, $p_y$, $p_z$ theo ba trục.`,
    },
    {
      type: "key",
      title: "Nguyên lí Pauli",
      text: r`Mỗi orbital chứa tối đa 2 electron, và hai electron này có chiều tự quay ngược nhau. Trong ô orbital, kí hiệu bằng hai mũi tên ngược chiều ↑↓.`,
    },
    { type: "heading", text: "Lớp và phân lớp electron" },
    {
      type: "text",
      text: r`Các electron có năng lượng gần bằng nhau xếp vào cùng một lớp. Các lớp được đánh số $n = 1, 2, 3, 4$ (tên K, L, M, N) từ trong ra ngoài. Mỗi lớp lại chia thành các phân lớp $s$, $p$, $d$, $f$. Lớp thứ $n$ có $n$ phân lớp (lớp 1 chỉ có $1s$; lớp 2 có $2s$, $2p$; lớp 3 có $3s$, $3p$, $3d$).`,
    },
    {
      type: "table",
      table: {
        head: ["Phân lớp", "Số orbital", "Số electron tối đa"],
        rows: [
          [r`$s$`, "1", "2"],
          [r`$p$`, "3", "6"],
          [r`$d$`, "5", "10"],
          [r`$f$`, "7", "14"],
        ],
      },
    },
    {
      type: "text",
      text: r`Lớp thứ $n$ có $n^2$ orbital nên chứa tối đa $2n^2$ electron: lớp 1 tối đa 2, lớp 2 tối đa 8, lớp 3 tối đa 18 electron.`,
    },
    { type: "heading", text: "Viết cấu hình electron" },
    {
      type: "key",
      title: "Thứ tự năng lượng của các phân lớp",
      text: r`Electron điền vào các phân lớp có năng lượng từ thấp đến cao: $1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s\ \dots$ Chú ý $4s$ có năng lượng thấp hơn $3d$ nên được điền trước.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: xác định số electron (bằng $Z$).`,
        r`Bước 2: điền electron theo thứ tự năng lượng, mỗi phân lớp điền đủ số tối đa rồi mới sang phân lớp sau.`,
        r`Bước 3: viết lại theo thứ tự lớp ($3d$ đứng trước $4s$). Ví dụ Fe ($Z = 26$): điền $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$, viết lại $1s^2 2s^2 2p^6 3s^2 3p^6 3d^6 4s^2$, gọn hơn là $[\mathrm{Ar}]3d^6 4s^2$.`,
      ],
    },
    {
      type: "key",
      title: "Quy tắc Hund",
      text: r`Trong cùng một phân lớp, electron phân bố vào các orbital sao cho số electron độc thân là tối đa, các electron độc thân có cùng chiều tự quay. Ví dụ phân lớp $2p^3$: ba electron nằm ở ba ô riêng ↑ ↑ ↑, không ghép đôi.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 110" font-family="sans-serif" font-size="13"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="20" y="40" width="34" height="30"/><rect x="74" y="40" width="34" height="30"/><rect x="128" y="40" width="34" height="30"/><rect x="162" y="40" width="34" height="30"/><rect x="196" y="40" width="34" height="30"/></g><g fill="currentColor" font-size="20" text-anchor="middle"><text x="37" y="63">↑↓</text><text x="91" y="63">↑↓</text><text x="145" y="63">↑</text><text x="179" y="63">↑</text><text x="213" y="63">↑</text></g><g fill="currentColor" text-anchor="middle"><text x="37" y="92">1s²</text><text x="91" y="92">2s²</text><text x="179" y="92">2p³</text><text x="275" y="60">N (Z = 7)</text></g></svg>`,
      caption: "Ô orbital của nguyên tử nitrogen: 3 electron độc thân ở phân lớp 2p.",
    },
    { type: "heading", text: "Lớp electron ngoài cùng quyết định tính chất" },
    {
      type: "list",
      items: [
        r`1, 2 hoặc 3 electron lớp ngoài cùng: thường là kim loại (trừ H, He, B).`,
        r`5, 6 hoặc 7 electron lớp ngoài cùng: thường là phi kim.`,
        r`8 electron lớp ngoài cùng (He có 2): khí hiếm, rất bền, hầu như không tham gia phản ứng.`,
        r`4 electron lớp ngoài cùng: có thể là kim loại (Sn, Pb) hoặc phi kim (C, Si).`,
      ],
    },
    {
      type: "example",
      q: r`Viết cấu hình electron của nguyên tử phosphorus ($Z = 15$). Phosphorus có bao nhiêu electron lớp ngoài cùng, bao nhiêu electron độc thân? Phosphorus là kim loại hay phi kim?`,
      steps: [
        r`Phosphorus có $15$ electron. Điền lần lượt: $1s^2$ (2), $2s^2$ (4), $2p^6$ (10), $3s^2$ (12), $3p^3$ (15).`,
        r`Cấu hình: $1s^2 2s^2 2p^6 3s^2 3p^3$.`,
        r`Lớp ngoài cùng là lớp 3: $3s^2 3p^3$, có $5$ electron.`,
        r`Theo quy tắc Hund, $3$ electron $3p$ nằm ở ba orbital riêng: có $3$ electron độc thân.`,
        r`Có $5$ electron lớp ngoài cùng nên phosphorus là phi kim.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cấu hình electron của nguyên tử sodium ($Z = 11$) ở trạng thái cơ bản là`,
      options: [r`$1s^2 2s^2 2p^6 3s^1$.`, r`$1s^2 2s^2 2p^7$.`, r`$1s^2 2s^2 2p^5 3s^2$.`, r`$1s^2 2s^2 2p^6 3p^1$.`],
      answer: 0,
      steps: [
        r`Sodium có $11$ electron.`,
        r`Điền: $1s^2$, $2s^2$, $2p^6$ đã đủ $10$ electron; electron thứ $11$ vào phân lớp tiếp theo là $3s$.`,
        r`Cấu hình: $1s^2 2s^2 2p^6 3s^1$. Phân lớp $p$ tối đa chỉ có $6$ electron nên $2p^7$ sai.`,
      ],
    },
    {
      kind: "short",
      q: r`Nguyên tử sắt có $Z = 26$. Ở trạng thái cơ bản, nguyên tử sắt có bao nhiêu electron độc thân?`,
      answer: "4",
      steps: [
        r`Cấu hình: $[\mathrm{Ar}]3d^6 4s^2$. Phân lớp $4s^2$ đã ghép đôi.`,
        r`Phân lớp $3d$ có $5$ orbital. Theo quy tắc Hund, $5$ electron đầu tiên vào $5$ ô riêng.`,
        r`Electron thứ $6$ ghép đôi vào ô đầu tiên: ↑↓ ↑ ↑ ↑ ↑.`,
        r`Số electron độc thân: $4$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nguyên tử X có cấu hình electron $1s^2 2s^2 2p^6 3s^2 3p^5$.`,
      statements: [
        {
          text: r`X có $3$ lớp electron.`,
          answer: true,
          explain: r`Các electron phân bố ở lớp 1, 2 và 3.`,
        },
        {
          text: r`Lớp ngoài cùng của X có $5$ electron.`,
          answer: false,
          explain: r`Lớp ngoài cùng là lớp 3, gồm $3s^2 3p^5$, có $2 + 5 = 7$ electron. Con số $5$ chỉ là số electron của phân lớp $3p$.`,
        },
        {
          text: r`Ở trạng thái cơ bản, nguyên tử X có $1$ electron độc thân.`,
          answer: true,
          explain: r`Phân lớp $3p^5$ xếp vào ba ô: ↑↓ ↑↓ ↑. Có $1$ electron độc thân.`,
        },
        {
          text: r`X là kim loại.`,
          answer: false,
          explain: r`X có $7$ electron lớp ngoài cùng nên là phi kim. X có $Z = 17$, là chlorine.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Lớp electron thứ ba (lớp M) chứa tối đa bao nhiêu electron?`,
      answer: "18",
      steps: [
        r`Lớp $n = 3$ gồm các phân lớp $3s$, $3p$, $3d$.`,
        r`Số electron tối đa: $2 + 6 + 10 = 18$, đúng bằng $2n^2 = 2 \cdot 3^2$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Nguyên tử Y có tổng số electron ở các phân lớp $p$ là $7$. Y là nguyên tố nào?`,
      options: [r`Nitrogen ($Z = 7$).`, r`Silicon ($Z = 14$).`, r`Sodium ($Z = 11$).`, r`Aluminium ($Z = 13$).`],
      answer: 3,
      steps: [
        r`Phân lớp $2p$ chứa tối đa $6$ electron. Tổng electron $p$ là $7$ nên $2p^6$ đã đầy và $3p$ có $1$ electron.`,
        r`Cấu hình: $1s^2 2s^2 2p^6 3s^2 3p^1$.`,
        r`Tổng số electron: $2 + 2 + 6 + 2 + 1 = 13$, nên $Z = 13$: Y là aluminium.`,
      ],
    },
    {
      kind: "short",
      q: r`Nguyên tử potassium có $Z = 19$. Tổng số electron nằm ở các phân lớp $s$ của nguyên tử potassium là bao nhiêu?`,
      answer: "7",
      steps: [
        r`Cấu hình: $1s^2 2s^2 2p^6 3s^2 3p^6 4s^1$ (phân lớp $4s$ được điền trước $3d$).`,
        r`Các phân lớp $s$: $1s^2$, $2s^2$, $3s^2$, $4s^1$.`,
        r`Tổng: $2 + 2 + 2 + 1 = 7$ electron.`,
      ],
    },
  ],
};
