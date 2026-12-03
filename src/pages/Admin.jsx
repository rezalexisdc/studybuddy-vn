import { Link } from "react-router-dom";
import "./Admin.css";

// The admin hub, copied from EnglishTalk.vn's /admin: one card per internal tool. Only tools that work today are
// listed; add a card here when a new tool (student progress, classes, content…) gets built.
// `external: true` opens in a new tab (the data lives on Vercel's or Firebase's own dashboard, not in this app).
const ADMIN_TOOLS = [
  {
    id: "users",
    path: "/admin/users",
    title: "Người dùng",
    en: "Users",
    desc: "Ai đã đăng ký, đăng ký khi nào, và đánh dấu ai là giáo viên.",
  },
  {
    id: "analytics",
    path: "https://vercel.com/english-talk-vn/studybuddy-vn/analytics",
    title: "Lượt truy cập",
    en: "Traffic",
    desc: "Lượt xem trang, trang được xem nhiều nhất và nguồn truy cập, trên Vercel.",
    external: true,
  },
  {
    id: "firebase",
    path: "https://console.firebase.google.com/project/studybuddy-vn-3d8b0/usage",
    title: "Firebase",
    en: "Usage & data",
    desc: "Dung lượng Firestore, số lượt đọc/ghi và người dùng đăng nhập, trên Firebase Console.",
    external: true,
  },
];

export default function Admin() {
  return (
    <section className="admin">
      <Link to="/" className="back">
        Trang chủ
      </Link>
      <h1 className="admin-title">Quản trị</h1>
      <p className="admin-sub">Công cụ nội bộ, chỉ bạn nhìn thấy.</p>

      <ul className="tiles admin-tools">
        {ADMIN_TOOLS.map((tool) => {
          const Tag = tool.external ? "a" : Link;
          const linkProps = tool.external
            ? { href: tool.path, target: "_blank", rel: "noopener noreferrer" }
            : { to: tool.path };
          return (
            <li key={tool.id}>
              <Tag {...linkProps} className="tile admin-tool">
                <span className="admin-tool-head">
                  <span className="tile-vi">{tool.title}</span>
                  <span className="tile-en">{tool.en}</span>
                </span>
                <span className="admin-tool-desc">{tool.desc}</span>
                {tool.external && <span className="admin-tool-ext">Mở trong tab mới</span>}
              </Tag>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
