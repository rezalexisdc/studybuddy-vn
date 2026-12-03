// The subjects shown in the home page showcase (components/SubjectShowcase.jsx), in the order they appear.
//
// To add or change a subject's photo, put four files in src/assets/subjects/ (the showcase finds them by name):
//   <slug>-wide.webp     1920px wide, landscape: the desktop background
//   <slug>-tall.webp     900x1500, a portrait crop of the same photo: the phone background
//   <slug>-wide-sm.webp  720px wide copy of -wide: the card on desktop
//   <slug>-tall-sm.webp  360x600 copy of -tall: the card on phones
// The small copies load first, so a phone does not download 11 big photos to draw 3 cards.
//
// `focus` is the part of the wide photo that must stay visible when it is cropped (CSS object-position, "x% y%"):
// x matters for the tall card, y for the wide desktop background.
// `short` is a shorter name for the card and the button, when the official name is too long for them.
//
// Photos are from Unsplash, free to use under the Unsplash License (https://unsplash.com/license).
import { subjectBySlug } from "./subjects.js";

const photos = import.meta.glob("../assets/subjects/*.webp", { eager: true, import: "default" });
const photo = (slug, kind) => photos[`../assets/subjects/${slug}-${kind}.webp`];

const ENTRIES = [
  {
    slug: "tieng-anh",
    blurb: "Từ vựng, ngữ pháp và kĩ năng đọc, viết theo chương trình lớp 10, 11 và 12.",
    focus: "58% 15%",
    // Big Ben, London. Lucas Davies, https://unsplash.com/photos/iP8ElEhqHeY
  },
  {
    slug: "toan",
    blurb: "Đại số, hình học, xác suất và giải tích, đi từng bước từ cơ bản đến đề ôn thi.",
    focus: "45% 50%",
    // Formulas on a chalkboard. Vitaly Gariev, https://unsplash.com/photos/Njj5a0gvTu4
  },
  {
    slug: "vat-li",
    blurb: "Chuyển động, lực, điện và sóng. Hiểu hiện tượng trước, rồi mới đến công thức.",
    focus: "50% 50%",
    // Plasma ball. Hal Gatewood, https://unsplash.com/photos/OgvqXGL7XO4
  },
  {
    slug: "ngu-van",
    blurb: "Đọc hiểu văn bản, viết nghị luận và nói rõ điều mình nghĩ.",
    focus: "40% 40%",
    // Khuê Văn Các, Văn Miếu (Hà Nội). Chinh Le Duc, https://unsplash.com/photos/0jSttlx7kLg
  },
  {
    slug: "hoa-hoc",
    blurb: "Nguyên tử, phản ứng và các chất quanh ta, từ bảng tuần hoàn đến hóa hữu cơ.",
    focus: "52% 50%",
    // Pouring a purple liquid into a flask. Louis Reed, https://unsplash.com/photos/JeInkKlI2Po
  },
  {
    slug: "sinh-hoc",
    blurb: "Tế bào, di truyền, tiến hóa và hệ sinh thái: sự sống vận hành như thế nào.",
    focus: "50% 50%",
    // Plant cells under a microscope. Fayette Reynolds (Bioscience Image Library), https://unsplash.com/photos/HC4kAQIUrfM
  },
  {
    slug: "lich-su",
    blurb: "Lịch sử Việt Nam và thế giới qua các sự kiện, nhân vật và nguyên nhân phía sau.",
    focus: "62% 70%",
    // Ngọ Môn, Kinh thành Huế. Hau Nguyen, https://unsplash.com/photos/c49_D1jw9l4
  },
  {
    slug: "dia-li",
    blurb: "Tự nhiên, dân cư và kinh tế của Việt Nam và thế giới, qua bản đồ và biểu đồ.",
    focus: "35% 55%",
    // Vịnh Hạ Long. Marina Lobato, https://unsplash.com/photos/kG7pOXbBfNs
  },
  {
    slug: "gdktpl",
    short: "Kinh tế & Pháp luật",
    blurb: "Kinh tế, tài chính cá nhân và pháp luật trong đời sống hằng ngày.",
    focus: "60% 25%",
    // Lady Justice statue. Tingey Injury Law Firm, https://unsplash.com/photos/DZpc4UY8ZtY
  },
  {
    slug: "tin-hoc",
    blurb: "Lập trình, dữ liệu và mạng máy tính, cùng cách dùng công nghệ an toàn.",
    focus: "40% 50%",
    // Code on a monitor. Ilya Pavlov, https://unsplash.com/photos/OqtafYT5kTw
  },
  {
    slug: "cong-nghe",
    blurb: "Thiết kế kĩ thuật, cơ khí, điện, điện tử và công nghệ trồng trọt, chăn nuôi.",
    focus: "55% 50%",
    // Circuit board. Alexandre Debiève, https://unsplash.com/photos/FO7JIlwjOtU
  },
];

export const SHOWCASE = ENTRIES.map((e) => ({
  ...subjectBySlug(e.slug),
  ...e,
  wide: photo(e.slug, "wide"),
  tall: photo(e.slug, "tall"),
  wideSmall: photo(e.slug, "wide-sm"),
  tallSmall: photo(e.slug, "tall-sm"),
}));
