import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

export const Modal = ({ open, onClose, title, children, width = 520 }: { open: boolean; onClose: () => void; title?: string; children: ReactNode; width?: number }) => {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="ui-modal" onClick={onClose}>
      <div className="ui-modal__dialog" style={{ maxWidth: width }} onClick={(e) => e.stopPropagation()}>
        <div className="ui-modal__head">
          <h3>{title}</h3>
          <button onClick={onClose} className="ui-icon-btn" aria-label="Close"><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
};
