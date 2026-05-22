import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "default";
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmText = "确认",
  cancelText = "取消",
  variant = "default",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onCancel]);

  if (!open) return null;

  const isDanger = variant === "danger";

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={(e) => e.target === overlayRef.current && onCancel()}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" />
      <div className="relative bg-surface border border-border rounded-2xl shadow-2xl w-full max-w-sm mx-4 animate-slide-up">
        <div className="flex items-center justify-between p-5 pb-0">
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          <button
            onClick={onCancel}
            className="w-8 h-8 rounded-lg hover:bg-bg-hover flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-text-muted" />
          </button>
        </div>

        {description && (
          <p className="px-5 pt-3 text-sm text-text-secondary">{description}</p>
        )}

        <div className="flex gap-3 p-5 pt-5">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 px-4 bg-bg-tertiary hover:bg-bg-hover text-text-primary rounded-xl text-sm font-medium transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors ${
              isDanger
                ? "bg-wrong/15 hover:bg-wrong/25 border border-wrong/30 text-wrong"
                : "bg-accent hover:bg-accent-hover text-white"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
