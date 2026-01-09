import React, { useEffect } from "react";

export default function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKey);

    // lock background scroll
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999]">
      {/* overlay */}
      <button
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />

      {/* panel wrapper */}
      <div className="relative flex min-h-full items-center justify-center p-3 sm:p-6">
        {/* panel */}
        <div className="w-full max-w-2xl rounded-2xl glass-strong shadow-[0_25px_80px_rgba(0,0,0,0.6)] overflow-hidden border"
             style={{ borderColor: "var(--border-soft)" }}
        >
          {/* header */}
          <div
            className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b"
            style={{ borderColor: "var(--border-soft)" }}
          >
            <div className="font-semibold">{title}</div>

            <button
              onClick={onClose}
              className="rounded-lg px-3 py-1 text-sm hover:bg-white/5"
              style={{ color: "var(--text-secondary)" }}
            >
              Esc
            </button>
          </div>

          {/* body (scrollable on mobile) */}
          <div className="px-4 sm:px-6 py-4 max-h-[75vh] overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
