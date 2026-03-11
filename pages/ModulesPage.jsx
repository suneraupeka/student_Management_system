import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Modal, Button, Icon, ICONS, ConfirmModal, Empty } from "../components/UI";
import ModuleCard from "../components/Modules/ModuleCard";
import ModuleForm from "../components/Modules/ModuleForm";
import AssignStudents from "../components/Modules/AssignStudents";
import styles from "./ModulesPage.module.css";

export default function ModulesPage() {
  const { students, modules, addModule, updateModule, deleteModule, assignStudents } = useApp();
  const [modal, setModal]   = useState(null); // 'add' | 'edit' | 'delete' | 'assign'
  const [target, setTarget] = useState(null);

  const openEdit   = (m) => { setTarget(m); setModal("edit"); };
  const openDelete = (m) => { setTarget(m); setModal("delete"); };
  const openAssign = (m) => { setTarget(m); setModal("assign"); };
  const closeModal = ()  => { setModal(null); setTarget(null); };

  const handleAdd    = (data) => { addModule(data);               closeModal(); };
  const handleEdit   = (data) => { updateModule(target.id, data); closeModal(); };
  const handleDelete = ()     => { deleteModule(target.id);       closeModal(); };
  const handleAssign = (id, studentIds) => { assignStudents(id, studentIds); closeModal(); };

  return (
    <div className={styles.page}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.stats}>
          <span>{modules.length} modules</span>
          <span className={styles.dot}>·</span>
          <span>{modules.reduce((a, m) => a + m.students.length, 0)} assignments</span>
        </div>
        <Button variant="primary" onClick={() => setModal("add")}>
          <Icon path={ICONS.plus} size={15} /> Create Module
        </Button>
      </div>

      {/* Module Grid */}
      {modules.length === 0
        ? <Empty icon="📚" title="No modules yet" subtitle="Create your first module to get started." />
        : (
          <div className={styles.grid}>
            {modules.map(mod => (
              <ModuleCard
                key={mod.id}
                module={mod}
                enrolledStudents={students.filter(s => mod.students.includes(s.id))}
                onEdit={openEdit}
                onDelete={openDelete}
                onAssign={openAssign}
              />
            ))}
          </div>
        )
      }

      {/* Add Modal */}
      {modal === "add" && (
        <Modal title="Create New Module" onClose={closeModal}>
          <ModuleForm onSave={handleAdd} onClose={closeModal} />
        </Modal>
      )}

      {/* Edit Modal */}
      {modal === "edit" && target && (
        <Modal title="Edit Module" onClose={closeModal}>
          <ModuleForm initial={target} onSave={handleEdit} onClose={closeModal} />
        </Modal>
      )}

      {/* Delete Confirm */}
      {modal === "delete" && target && (
        <ConfirmModal
          title="Delete Module"
          message={`Are you sure you want to delete "${target.module_name}"? All student assignments for this module will also be removed.`}
          onConfirm={handleDelete}
          onClose={closeModal}
        />
      )}

      {/* Assign Students */}
      {modal === "assign" && target && (
        <AssignStudents
          module={target}
          students={students}
          onSave={handleAssign}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
