import { useState } from "react";
import { Button, FormGroup, Input, Textarea, Icon, ICONS } from "../UI";
import styles from "./ModuleForm.module.css";

const EMPTY = { module_name: "", module_code: "", description: "", credits: "" };

export default function ModuleForm({ initial = {}, onSave, onClose }) {
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => {
    setForm(f => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.module_name.trim()) errs.module_name = "Module name is required";
    if (!form.module_code.trim()) errs.module_code = "Module code is required";
    if (!form.credits || isNaN(form.credits) || Number(form.credits) < 1)
      errs.credits = "Valid credits required";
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
        <FormGroup label="Module Name">
          <Input value={form.module_name} onChange={set("module_name")} placeholder="e.g. Web Development" />
          {errors.module_name && <span className={styles.error}>{errors.module_name}</span>}
        </FormGroup>

        <FormGroup label="Module Code">
          <Input value={form.module_code} onChange={set("module_code")} placeholder="e.g. WD101" />
          {errors.module_code && <span className={styles.error}>{errors.module_code}</span>}
        </FormGroup>

        <FormGroup label="Credits">
          <Input type="number" min="1" max="10" value={form.credits} onChange={set("credits")} placeholder="e.g. 4" />
          {errors.credits && <span className={styles.error}>{errors.credits}</span>}
        </FormGroup>

        <FormGroup label="Description" full>
          <Textarea value={form.description} onChange={set("description")} placeholder="Describe what this module covers..." />
        </FormGroup>
      </div>

      <div className={styles.footer}>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSave}>
          <Icon path={initial.id ? ICONS.edit : ICONS.plus} size={15} />
          {initial.id ? "Save Changes" : "Create Module"}
        </Button>
      </div>
    </div>
  );
}
