import { Avatar, Button, Icon, ICONS, Empty } from "../UI";
import styles from "./StudentList.module.css";

export default function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return <Empty icon="👤" title="No students found" subtitle="Try a different search term or add a new student." />;
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Student</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Enrolled</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, i) => (
            <tr key={student.id}>
              <td>
                <div className={styles.studentCell}>
                  <Avatar name={student.name} index={i} size={36} />
                  <div>
                    <div className={styles.studentName}>{student.name}</div>
                    <div className={styles.studentEmail}>{student.email}</div>
                  </div>
                </div>
              </td>
              <td className={styles.muted}>{student.phone || "—"}</td>
              <td className={styles.address}>{student.address || "—"}</td>
              <td className={styles.muted}>{student.enrolled_date || "—"}</td>
              <td>
                <div className={styles.actions}>
                  <Button variant="ghost" size="sm" onClick={() => onEdit(student)}>
                    <Icon path={ICONS.edit} size={13} /> Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => onDelete(student)}>
                    <Icon path={ICONS.trash} size={13} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
