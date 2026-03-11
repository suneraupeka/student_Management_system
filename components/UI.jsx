import styles from "./UI.module.css";

// ─── SVG Icon ─────────────────────────────────────────────────────────────────
export const Icon = ({ path, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>
);

export const ICONS = {
  dashboard: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  students:  "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75 M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  modules:   "M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
  plus:      "M12 5v14 M5 12h14",
  edit:      "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  trash:     "M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
  close:     "M18 6L6 18 M6 6l12 12",
  search:    "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  check:     "M20 6L9 17l-5-5",
  cap:       "M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5",
  assign:    "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19 8l2 2 4-4",
  activity:  "M22 12h-4l-3 9L9 3l-3 9H2",
  chevron:   "M9 18l6-6-6-6",
  info:      "M12 16v-4 M12 8h.01 M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z",
};

const GRADIENTS = [
  "linear-gradient(135deg,#7c6aff,#ff6a9b)",
  "linear-gradient(135deg,#ff6a9b,#ffb36a)",
  "linear-gradient(135deg,#6affda,#7c6aff)",
  "linear-gradient(135deg,#ffb36a,#ff6a9b)",
  "linear-gradient(135deg,#7c6aff,#6affda)",
];

export const Avatar = ({ name, index = 0, size = 36 }) => {
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: Math.round(size * 0.27),
      background: GRADIENTS[index % GRADIENTS.length],
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Syne',sans-serif", fontWeight: 700,
      fontSize: Math.round(size * 0.36), color: "#fff", flexShrink: 0,
    }}>
      {initials}
    </div>
  );
};

// ─── Button ───────────────────────────────────────────────────────────────────
export const Button = ({ children, variant = "primary", size = "md", onClick, disabled, style }) => {
  const cls = [styles.btn, styles[`btn_${variant}`], styles[`btn_${size}`]].join(" ");
  return (
    <button className={cls} onClick={onClick} disabled={disabled} style={style}>
      {children}
    </button>
  );
};

// ─── Modal ────────────────────────────────────────────────────────────────────
export const Modal = ({ title, onClose, children, footer, size = "md" }) => {
  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`${styles.modal} ${styles[`modal_${size}`]}`}>
        <div className={styles.modalHead}>
          <span className={styles.modalTitle}>{title}</span>
          <button className={styles.closeBtn} onClick={onClose}>
            <Icon path={ICONS.close} size={16} />
          </button>
        </div>
        <div className={styles.modalBody}>{children}</div>
        {footer && <div className={styles.modalFooter}>{footer}</div>}
      </div>
    </div>
  );
};

// ─── Badge ────────────────────────────────────────────────────────────────────
export const Badge = ({ children, color = "purple" }) => (
  <span className={`${styles.badge} ${styles[`badge_${color}`]}`}>{children}</span>
);

// ─── Form Fields ──────────────────────────────────────────────────────────────
export const FormGroup = ({ label, children, full }) => (
  <div className={`${styles.formGroup} ${full ? styles.formFull : ""}`}>
    <label className={styles.formLabel}>{label}</label>
    {children}
  </div>
);

export const Input = ({ type = "text", value, onChange, placeholder, ...rest }) => (
  <input
    className={styles.formInput}
    type={type} value={value} onChange={onChange}
    placeholder={placeholder} {...rest}
  />
);

export const Textarea = ({ value, onChange, placeholder, rows = 3 }) => (
  <textarea
    className={styles.formTextarea}
    value={value} onChange={onChange}
    placeholder={placeholder} rows={rows}
  />
);

// ─── Empty State ──────────────────────────────────────────────────────────────
export const Empty = ({ icon, title, subtitle }) => (
  <div className={styles.empty}>
    <div className={styles.emptyIcon}>{icon}</div>
    <h3 className={styles.emptyTitle}>{title}</h3>
    {subtitle && <p className={styles.emptySub}>{subtitle}</p>}
  </div>
);

// ─── Confirm Dialog ───────────────────────────────────────────────────────────
export const ConfirmModal = ({ title, message, onConfirm, onClose, confirmLabel = "Delete", confirmVariant = "danger" }) => (
  <Modal
    title={title}
    onClose={onClose}
    footer={
      <>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant={confirmVariant} onClick={onConfirm}>
          <Icon path={ICONS.trash} size={14} /> {confirmLabel}
        </Button>
      </>
    }
  >
    <div className={styles.confirmBody}>
      <div className={styles.confirmIcon}><Icon path={ICONS.trash} size={22} /></div>
      <h3 className={styles.confirmTitle}>{title}</h3>
      <p className={styles.confirmMsg}>{message}</p>
    </div>
  </Modal>
);
