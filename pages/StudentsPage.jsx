import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Modal, Button, Icon, ICONS, ConfirmModal } from "../components/UI";
import StudentList from "../components/Students/StudentList";
import StudentForm from "../components/Students/StudentForm";
import styles from "./StudentsPage.module.css";

export default function StudentsPage() {
  const { students, addStudent, updateStudent, deleteStudent } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal]   = useState(null); // 'add' | 'edit' | 'delete'
  const [target, setTarget] = useState(null);

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    (s.phone || "").includes(search)
  );

  const openEdit   = (s) => { setTarget(s); setModal("edit"); };
  const openDelete = (s) => { setTarget(s); setModal("delete"); };
  const closeModal = ()  => { setModal(null); setTarget(null); };

  const handleAdd    = (data) => { addStudent(data);               closeModal(); };
  const handleEdit   = (data) => { updateStudent(target.id, data); closeModal(); };
  const handleDelete = ()     => { deleteStudent(target.id);       closeModal(); };

  return (
    <div className={styles.page}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Icon path={ICONS.search} size={15} />
          <input
            className={styles.searchInput}
            placeholder="Search by name, email or phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.right}>
          <div className={styles.countBadge}>{filtered.length} students</div>
          <Button variant="primary" onClick={() => setModal("add")}>
            <Icon path={ICONS.plus} size={15} /> Add Student
          </Button>
        </div>
      </div>

      {/* Table */}
      <StudentList students={filtered} onEdit={openEdit} onDelete={openDelete} />

      {/* Add Modal */}
      {modal === "add" && (
        <Modal title="Add New Student" onClose={closeModal}>
          <StudentForm onSave={handleAdd} onClose={closeModal} />
        </Modal>
      )}

      {/* Edit Modal */}
      {modal === "edit" && target && (
        <Modal title="Edit Student" onClose={closeModal}>
          <StudentForm initial={target} onSave={handleEdit} onClose={closeModal} />
        </Modal>
      )}

      {/* Delete Confirm */}
      {modal === "delete" && target && (
        <ConfirmModal
          title="Delete Student"
          message={`Are you sure you want to delete "${target.name}"? This will also remove all their module assignments.`}
          onConfirm={handleDelete}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
