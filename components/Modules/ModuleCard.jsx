import { Badge, Button, Icon, ICONS } from "../UI";
import styles from "./ModuleCard.module.css";

export default function ModuleCard({ module, enrolledStudents, onEdit, onDelete, onAssign }) {
  return (
    <div className={styles.card}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.code}>{module.module_code}</span>
        <Badge color="purple">{module.credits} credits</Badge>
      </div>

      {/* Title + Desc */}
      <h3 className={styles.name}>{module.module_name}</h3>
      <p className={styles.desc}>{module.description || "No description provided."}</p>

      {/* Enrolled Students */}
      <div className={styles.studentSection}>
        <div className={styles.studentLabel}>
          Enrolled Students
          <span className={styles.count}>{enrolledStudents.length}</span>
        </div>
        <div className={styles.chips}>
          {enrolledStudents.length === 0
            ? <span className={styles.noStudents}>No students assigned yet</span>
            : enrolledStudents.map(s => (
                <span key={s.id} className={styles.chip}>
                  {s.name.split(" ")[0]}
                </span>
              ))
          }
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <Button variant="success" size="sm" onClick={() => onAssign(module)}>
          <Icon path={ICONS.assign} size={13} /> Assign
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onEdit(module)}>
          <Icon path={ICONS.edit} size={13} /> Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(module)}>
          <Icon path={ICONS.trash} size={13} />
        </Button>
      </div>
    </div>
  );
}
