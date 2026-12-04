// Công nghệ 11 (Công nghiệp), chương 6: Thân máy và các cơ cấu của động cơ.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Thân máy và các cơ cấu của động cơ",
  goals: [
    r`Nêu được nhiệm vụ, cấu tạo chung của thân máy và nắp máy.`,
    r`Mô tả được cấu tạo và nhiệm vụ của piston, thanh truyền, trục khuỷu.`,
    r`Giải thích được nhiệm vụ và hoạt động của cơ cấu phân phối khí dùng xupap; tính được tốc độ trục cam.`,
  ],
  blocks: [
    { type: "heading", text: "1. Thân máy và nắp máy" },
    {
      type: "text",
      text: r`Thân máy là khung của động cơ: các cơ cấu và hệ thống đều lắp lên nó. Thân máy thường gồm thân xi lanh (chứa các xi lanh) và các-te (phía dưới, chứa trục khuỷu và dầu bôi trơn). Thân máy thường đúc bằng gang hoặc hợp kim nhôm.`,
    },
    {
      type: "list",
      items: [
        r`Nắp máy (nắp xi lanh) đậy kín phía trên xi lanh. Cùng với xi lanh và đỉnh piston, nó tạo thành buồng cháy.`,
        r`Trên nắp máy lắp bugi (động cơ xăng) hoặc vòi phun (động cơ diesel), có các đường nạp, đường thải và thường lắp cả xupap.`,
        r`Động cơ làm mát bằng nước: thân và nắp máy có áo nước (khoang rỗng cho nước chảy quanh xi lanh). Động cơ làm mát bằng không khí: bên ngoài có các cánh tản nhiệt.`,
      ],
    },

    { type: "heading", text: "2. Cơ cấu trục khuỷu thanh truyền" },
    {
      type: "key",
      title: "Nhiệm vụ",
      text: r`Ở kì cháy – giãn nở, cơ cấu biến chuyển động tịnh tiến của piston thành chuyển động quay của trục khuỷu để đưa công ra ngoài. Ở các kì nạp, nén, thải thì ngược lại: trục khuỷu quay kéo piston chuyển động tịnh tiến.`,
    },
    {
      type: "table",
      table: {
        head: ["Chi tiết", "Cấu tạo", "Nhiệm vụ"],
        rows: [
          ["Piston", "Đỉnh (bằng, lồi hoặc lõm), đầu (có rãnh lắp xéc măng), thân (có lỗ lắp chốt piston)", "Cùng xi lanh, nắp máy tạo buồng cháy; nhận lực đẩy của khí cháy truyền cho thanh truyền"],
          ["Xéc măng", "Vòng đàn hồi lắp ở đầu piston: xéc măng khí ở trên, xéc măng dầu ở dưới", "Bao kín buồng cháy; gạt dầu bôi trơn trên thành xi lanh"],
          ["Thanh truyền", "Đầu nhỏ (lắp với chốt piston), thân, đầu to (lắp với chốt khuỷu, thường chia hai nửa)", "Truyền lực giữa piston và trục khuỷu"],
          ["Trục khuỷu", "Cổ khuỷu (quay trong ổ trên thân máy), chốt khuỷu (lắp đầu to thanh truyền), má khuỷu, đối trọng; đầu trục lắp bánh răng, puli, đuôi trục lắp bánh đà", "Nhận lực từ thanh truyền, tạo mô men quay đưa ra ngoài; dẫn động các cơ cấu, hệ thống khác"],
        ],
      },
    },
    {
      type: "text",
      text: r`Bánh đà là đĩa nặng lắp ở đuôi trục khuỷu. Nó tích năng lượng ở kì sinh công rồi trả lại ở các kì khác, giúp trục khuỷu quay đều.`,
    },

    { type: "heading", text: "3. Cơ cấu phân phối khí" },
    {
      type: "key",
      title: "Nhiệm vụ",
      text: r`Cơ cấu phân phối khí đóng, mở các cửa nạp và cửa thải đúng lúc, để khí mới nạp vào xi lanh và khí đã cháy thải ra ngoài.`,
    },
    {
      type: "list",
      items: [
        r`Cơ cấu phân phối khí dùng xupap: phổ biến ở động cơ 4 kì. Gồm trục cam (có các vấu cam), con đội, có thể có đũa đẩy và cò mổ, xupap và lò xo xupap.`,
        r`Cơ cấu phân phối khí dùng van trượt: chính piston (hoặc một van riêng) trượt qua để đóng, mở các cửa trên thành xi lanh, như ở động cơ xăng 2 kì cỡ nhỏ.`,
      ],
    },
    {
      type: "text",
      text: r`Hoạt động: trục khuỷu dẫn động trục cam qua bánh răng, xích hoặc dây đai. Khi vấu cam quay tới, nó đẩy con đội (trực tiếp hoặc qua đũa đẩy, cò mổ) ấn xupap xuống, cửa mở ra. Vấu cam quay qua, lò xo kéo xupap đóng lại. Nếu xupap đặt trên nắp máy thì gọi là xupap treo; đặt ở thân máy thì gọi là xupap đặt.`,
    },
    {
      type: "key",
      title: "Trục cam quay chậm bằng một nửa",
      text: r`Ở động cơ 4 kì, mỗi xupap chỉ mở một lần trong một chu trình, tức một lần trong 2 vòng quay trục khuỷu. Vì vậy trục cam quay chậm bằng một nửa trục khuỷu: $n_{c} = \dfrac{n_{k}}{2}$, với $n_{c}$ là tốc độ trục cam, $n_{k}$ là tốc độ trục khuỷu.`,
    },
    {
      type: "example",
      q: r`Động cơ 4 kì quay 3 600 vòng/phút. Tính tốc độ quay của trục cam và số lần xupap nạp của một xi lanh mở trong 1 giây. Nếu bánh răng trên trục khuỷu có 20 răng thì bánh răng trên trục cam phải có bao nhiêu răng?`,
      steps: [
        r`Trục cam quay chậm bằng một nửa: $3\,600 : 2 = 1\,800$ vòng/phút.`,
        r`Mỗi vòng trục cam, xupap nạp mở 1 lần: $1\,800$ lần/phút $= 1\,800 : 60 = 30$ lần/giây.`,
        r`Tỉ số truyền từ trục khuỷu sang trục cam là 2, nên bánh răng trục cam có số răng gấp đôi: $2 \times 20 = 40$ răng.`,
        r`Kết luận: trục cam quay 1 800 vòng/phút, xupap nạp mở 30 lần mỗi giây, bánh răng trục cam có 40 răng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chi tiết nào cùng với xi lanh và đỉnh piston tạo thành buồng cháy?`,
      options: [r`Các-te.`, r`Bánh đà.`, r`Nắp máy.`, r`Trục cam.`],
      answer: 2,
      explain: r`Nắp máy đậy phía trên xi lanh. Không gian giữa nắp máy, thành xi lanh và đỉnh piston là buồng cháy.`,
    },
    {
      kind: "choice",
      q: r`Xéc măng khí lắp trên đầu piston có nhiệm vụ chính là`,
      options: [
        r`nối piston với thanh truyền.`,
        r`bao kín buồng cháy, ngăn khí lọt xuống các-te.`,
        r`dẫn động trục cam.`,
        r`làm quay bánh đà.`,
      ],
      answer: 1,
      explain: r`Xéc măng khí ép sát thành xi lanh để giữ kín buồng cháy. Nối piston với thanh truyền là việc của chốt piston.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về các cơ cấu của động cơ.`,
      statements: [
        {
          text: r`Đầu to thanh truyền lắp với chốt khuỷu, đầu nhỏ lắp với chốt piston.`,
          answer: true,
          explain: r`Thanh truyền nối piston (qua chốt piston ở đầu nhỏ) với trục khuỷu (qua chốt khuỷu ở đầu to).`,
        },
        {
          text: r`Bánh đà giúp trục khuỷu quay đều hơn.`,
          answer: true,
          explain: r`Bánh đà nặng, tích năng lượng ở kì sinh công rồi trả lại ở các kì khác.`,
        },
        {
          text: r`Ở động cơ 4 kì, trục cam quay nhanh gấp đôi trục khuỷu.`,
          answer: false,
          explain: r`Ngược lại: trục cam quay chậm bằng một nửa trục khuỷu, vì mỗi xupap chỉ mở một lần trong 2 vòng quay trục khuỷu.`,
        },
        {
          text: r`Động cơ làm mát bằng không khí có áo nước bao quanh xi lanh.`,
          answer: false,
          explain: r`Áo nước có ở động cơ làm mát bằng nước. Động cơ làm mát bằng không khí có cánh tản nhiệt ở mặt ngoài xi lanh và nắp máy.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Động cơ 4 kì quay 2 800 vòng/phút. Trục cam quay`,
      options: [r`1 400 vòng/phút.`, r`2 800 vòng/phút.`, r`5 600 vòng/phút.`, r`700 vòng/phút.`],
      answer: 0,
      steps: [r`Ở động cơ 4 kì, $n_{c} = n_{k} : 2$.`, r`$2\,800 : 2 = 1\,400$ vòng/phút.`],
    },
    {
      kind: "choice",
      q: r`Bộ phận nào của cơ cấu phân phối khí trực tiếp kéo xupap đóng lại sau khi vấu cam quay qua?`,
      options: [r`Con đội.`, r`Cò mổ.`, r`Trục khuỷu.`, r`Lò xo xupap.`],
      answer: 3,
      explain: r`Vấu cam đẩy con đội, cò mổ để mở xupap. Khi vấu cam đi qua, lực đẩy mất, lò xo xupap kéo xupap về đóng kín cửa.`,
    },
  ],
};
