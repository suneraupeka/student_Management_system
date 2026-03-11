import { useApp } from "../context/AppContext";
import { Icon, ICONS, Avatar } from "../components/UI";
import styles from "./Dashboard.module.css";

const ACTIVITIES = [
  { color: "purple", text: "New student Aisha Fernando enrolled",        time: "2 hrs ago"   },
  { color: "pink",   text: "Module React & Node.js created",             time: "5 hrs ago"   },
  { color: "teal",   text: "3 students assigned to Database Systems",    time: "Yesterday"   },
  { color: "purple", text: "Kasun Perera details updated",               time: "Yesterday"   },
  { color: "pink",   text: "Module Web Development created",             time: "2 days ago"  },
  { color: "teal",   text: "5 new student accounts created",             time: "3 days ago"  },
];

export default function Dashboard({ setPage }) {
  const { students, modules } = useApp();
  const totalAssignments = modules.reduce((a, m) => a + m.students.length, 0);

  return (
    <div className={styles.page}>
      {/* Stats */}
      <div className={styles.statGrid}>
        <div className={styles.statCard} data-accent="purple">
          <div className={styles.statMeta}>
            <span className={styles.statLabel}>Total Students</span>
            <div className={styles.statIcon} style={{ background: "rgba(124,106,255,0.12)", color: "var(--accent)" }}>
              <Icon path={ICONS.students} size={18} />
            </div>
          </div>
          <div className={styles.statValue} style={{ color: "var(--accent)" }}>{students.length}</div>
          <div className={styles.statDesc}>Enrolled in the system</div>
        </div>

        <div className={styles.statCard} data-accent="pink">
          <div className={styles.statMeta}>
            <span className={styles.statLabel}>Total Modules</span>
            <div className={styles.statIcon} style={{ background: "rgba(255,106,155,0.12)", color: "var(--accent2)" }}>
              <Icon path={ICONS.modules} size={18} />
            </div>
          </div>
          <div className={styles.statValue} style={{ color: "var(--accent2)" }}>{modules.length}</div>
          <div className={styles.statDesc}>Active learning modules</div>
        </div>

        <div className={styles.statCard} data-accent="teal">
          <div className={styles.statMeta}>
            <span className={styles.statLabel}>Assignments</span>
            <div className={styles.statIcon} style={{ background: "rgba(106,255,218,0.12)", color: "var(--accent3)" }}>
              <Icon path={ICONS.assign} size={18} />
            </div>
          </div>
          <div className={styles.statValue} style={{ color: "var(--accent3)" }}>{totalAssignments}</div>
          <div className={styles.statDesc}>Student-module links</div>
        </div>
      </div>

      <div className={styles.twoCol}>
        {/* Quick Access */}
        <div>
          <div className={styles.sectionTitle}>Quick Access</div>
          <div className={styles.quickGrid}>
            <div className={styles.quickCard} onClick={() => setPage("students")}>
              <div className={styles.quickIcon} style={{ background: "rgba(124,106,255,0.12)", color: "var(--accent)" }}>
                <Icon path={ICONS.students} size={24} />
              </div>
              <div>
                <div className={styles.quickLabel}>Manage Students</div>
                <div className={styles.quickValue}>{students.length} <span>enrolled</span></div>
              </div>
              <Icon path={ICONS.chevron} size={16} style={{ color: "var(--muted)", marginLeft: "auto" }} />
            </div>
            <div className={styles.quickCard} onClick={() => setPage("modules")}>
              <div className={styles.quickIcon} style={{ background: "rgba(255,106,155,0.12)", color: "var(--accent2)" }}>
                <Icon path={ICONS.modules} size={24} />
              </div>
              <div>
                <div className={styles.quickLabel}>Manage Modules</div>
                <div className={styles.quickValue}>{modules.length} <span>active</span></div>
              </div>
              <Icon path={ICONS.chevron} size={16} style={{ color: "var(--muted)", marginLeft: "auto" }} />
            </div>
          </div>

          {/* Recent Students */}
          <div className={styles.sectionTitle} style={{ marginTop: 24 }}>Recent Students</div>
          <div className={styles.recentStudents}>
            {students.slice(0, 4).map((s, i) => (
              <div key={s.id} className={styles.recentStudent}>
                <Avatar name={s.name} index={i} size={34} />
                <div>
                  <div className={styles.rsName}>{s.name}</div>
                  <div className={styles.rsEmail}>{s.email}</div>
                </div>
                <div className={styles.rsDate}>{s.enrolled_date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div>
          <div className={styles.sectionTitle}>Recent Activity</div>
          <div className={styles.activityList}>
            {ACTIVITIES.map((a, i) => (
              <div key={i} className={styles.activityItem}>
                <div className={`${styles.dot} ${styles[`dot_${a.color}`]}`} />
                <div className={styles.activityText}>{a.text}</div>
                <div className={styles.activityTime}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
