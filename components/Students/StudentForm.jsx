import { useState } from "react";
import { Button, FormGroup, Input, Textarea, Icon, ICONS } from "../UI";
import styles from "./StudentForm.module.css";

const EMPTY = { name: "", email: "", phone: "", address: "", enrolled_date: "" };

export default function StudentForm({ initial = {}, onSave, onClose }) {
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => {
    setForm(f => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())  errs.name  = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email address";
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave(form);
  };

  return (
    <div>
      <div className={styles.grid}>
        <FormGroup label="Full Name">
          <Input value={form.name} onChange={set("name")} placeholder="e.g. Kasun Perera" />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </FormGroup>

        <FormGroup label="Email Address">
          <Input type="email" value={form.email} onChange={set("email")} placeholder="student@edu.lk" />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </FormGroup>

        <FormGroup label="Phone Number">
          <Input value={form.phone} onChange={set("phone")} placeholder="071-234-5678" />
        </FormGroup>

        <FormGroup label="Enrolled Date">
          <Input type="date" value={form.enrolled_date} onChange={set("enrolled_date")} />
        </FormGroup>

        <FormGroup label="Address" full>
          <Textarea value={form.address} onChange={set("address")} placeholder="Home address..." />
        </FormGroup>
      </div>

      <div className={styles.footer}>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSave}>
          <Icon path={initial.id ? ICONS.edit : ICONS.plus} size={15} />
          {initial.id ? "Save Changes" : "Add Student"}
        </Button>
      </div>
    </div>
  );
}
