"use client";
import { useState, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
export function Dialog({
  trigger,
  title,
  children,
  className = "",
}: {
  trigger: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  return (
    <>
      <button
        className={className}
        onClick={() => {
          setMounted(true);
          ref.current?.showModal();
        }}
      >
        {trigger}
      </button>
      <dialog
        ref={ref}
        onClose={() => setMounted(false)}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <div className="modal">
          <button
            className="close"
            aria-label="Close"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          <h2>{title}</h2>
          {mounted && children}
        </div>
      </dialog>
    </>
  );
}
