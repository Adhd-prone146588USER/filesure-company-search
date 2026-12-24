"use client";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * A side panel on laptops and a bottom sheet on phones. The browser's own
 * <dialog> keeps focus inside, closes on Escape and returns focus afterwards.
 */
export function Panel(props: { open: boolean; title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    if (props.open && !dialog.open) dialog.showModal();
    if (!props.open && dialog.open) dialog.close();
  }, [props.open]);
  return (
    <dialog
      ref={ref}
      className="panel"
      aria-label={props.title}
      onCancel={(e) => { e.preventDefault(); props.onClose(); }}
      onClick={(e) => { if (e.target === ref.current) props.onClose(); }}
    >
      {props.open && (
        <div className="flex min-h-full flex-col">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-raised py-2 pl-5 pr-2">
            <p className="font-medium">{props.title}</p>
            <button onClick={props.onClose} aria-label="Close" className="grid size-11 place-items-center rounded-lg text-soft hover:bg-tint hover:text-ink">
              <X size={20} aria-hidden />
            </button>
          </div>
          <div className="grow px-5 py-5">{props.children}</div>
          {props.footer && <div className="sticky bottom-0 border-t border-line bg-raised px-5 py-3">{props.footer}</div>}
        </div>
      )}
    </dialog>
  );
}
