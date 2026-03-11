import styles from "./Navbar.module.css";

const PAGE_TITLES = {
  dashboard: { title: "Dashboard",  sub: "Welcome back, here's your overview" },
  students:  { title: "Students",   sub: "Manage all student records"           },
  modules:   { title: "Modules",    sub: "Create modules and assign students"   },
};

export default function Navbar({ page }) {
  const { title, sub } = PAGE_TITLES[page] || PAGE_TITLES.dashboard;
  const now = new Date().toLocaleDateString("en-LK", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  return (
    <header className={styles.navbar}>
      <div>
        <h1 className={styles.title}>
          {title.split(" ")[0]}{" "}
          <span className="gradient-text">{title.split(" ").slice(1).join(" ")}</span>
        </h1>
        <p className={styles.sub}>{sub}</p>
      </div>
      <div className={styles.right}>
        <div className={styles.date}>{now}</div>
        <div className={styles.versionBadge}>v1.0</div>
      </div>
    </header>
  );
}
