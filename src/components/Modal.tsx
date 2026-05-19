import type { ReactNode } from "react";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ title, onClose, children }: ModalProps) {
  return (
    <div style={overlay} onClick={onClose}>
      <div style={container} onClick={(e) => e.stopPropagation()}>
        <div style={header}>
          <h2 style={{ margin: 0, fontSize: "16px" }}>{title}</h2>
          <button onClick={onClose} style={closeBtn}>✕</button>
        </div>
        <div style={{ padding: "24px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

const overlay: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0, 0, 0, 0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const container: React.CSSProperties = {
  background: "white",
  borderRadius: "12px",
  boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
  width: "100%",
  maxWidth: "520px",
};

const header: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 24px",
  borderBottom: "1px solid #e5e7eb",
};

const closeBtn: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "16px",
  color: "#9ca3af",
  padding: "4px",
};
