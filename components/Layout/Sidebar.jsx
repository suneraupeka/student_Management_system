import styles from "./Sidebar.module.css";
import { Icon, ICONS, Avatar } from "../UI";
import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { path: "/", label: "Dashboard", icon: ICONS.dashboard },
  { path: "/students", label: "Students", icon: ICONS.students },
  { path: "/modules", label: "Modules", icon: ICONS.modules },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      
      {/* Logo */}
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Icon path={ICONS.cap} size={20} />
        </div>
        <div>
          <div className={styles.logoName}>EduAdmin</div>
          <div className={styles.logoSub}>Student System</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navLabel}>Navigation</div>

        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ""}`
            }
          >
            <span className={styles.navIcon}>
              <Icon path={item.icon} size={17} />
            </span>

            {item.label}

            {/* Active indicator */}
            <span className={styles.activeDot}></span>
          </NavLink>
        ))}

      </nav>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.adminCard}>
          <Avatar name="Admin User" index={0} size={34} />
          <div className={styles.adminInfo}>
            <div className={styles.adminName}>Admin</div>
            <div className={styles.adminRole}>Administrator</div>
          </div>
          <div className={styles.onlineDot}></div>
        </div>
      </div>

    </aside>
  );
}