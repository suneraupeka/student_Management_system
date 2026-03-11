import { useState } from "react";
import { Modal, Button, Avatar, Icon, ICONS } from "../UI";
import styles from "./AssignStudents.module.css";

export default function AssignStudents({ module, students, onSave, onClose }) {
  const [selected, setSelected] = useState([...module.students]);

  const toggle = (id) =>
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const selectAll  = () => setSelected(students.map(s => s.id));
  const clearAll   = () => setSelected([]);

  return (
    <Modal
      title={`Assign Students`}
      onClose={onClose}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={() => onSave(module.id, selected)}>
            Save Assignments ({selected.length})
          </Button>
        </>
      }
    >
      <div className={styles.moduleBanner}>
        <div className={styles.bannerCode}>{module.module_code}</div>
        <div className={styles.bannerName}>{module.module_name}</div>
      </div>

      <div className={styles.controls}>
        <span className={styles.hint}>{selected.length} of {students.length} selected</span>
        <div className={styles.controlBtns}>
          <button className={styles.textBtn} onClick={selectAll}>Select All</button>
          <button className={styles.textBtn} onClick={clearAll}>Clear</button>
        </div>
      </div>

      <div className={styles.list}>
        {students.length === 0 && (
          <p className={styles.empty}>No students in the system yet.</p>
        )}
        {students.map((student, i) => {
          const isSelected = selected.includes(student.id);
          return (
            <div
              key={student.id}
              className={`${styles.item} ${isSelected ? styles.itemSelected : ""}`}
              onClick={() => toggle(student.id)}
            >
              <div className={`${styles.checkbox} ${isSelected ? styles.checkboxChecked : ""}`}>
                {isSelected && <Icon path={ICONS.check} size={11} />}
              </div>
              <Avatar name={student.name} index={i} size={32} />
              <div className={styles.studentInfo}>
                <div className={styles.studentName}>{student.name}</div>
                <div className={styles.studentEmail}>{student.email}</div>
              </div>
              {isSelected && <span className={styles.enrolledTag}>Enrolled</span>}
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
