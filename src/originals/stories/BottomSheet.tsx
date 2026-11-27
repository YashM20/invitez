/**
 * Native-feeling spring-damped bottom sheet scoped to the 9:16 stage (or viewport on mobile).
 * Supports drag-down on the handle to dismiss, backdrop tap, Escape key, and focus return.
 */
import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { langAttrs, useInvite } from "../core";
import { ST } from "./copy";

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

export function BottomSheet({ open, onClose, title, eyebrow, children }: BottomSheetProps) {
  const { t, lang } = useInvite();
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dragStartY = useRef<number | null>(null);
  const dragOffset = useRef(0);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => closeBtnRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey, true);
      prev?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const onHandleDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    dragStartY.current = e.clientY;
    dragOffset.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onHandleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null || !sheetRef.current) return;
    const dy = Math.max(0, e.clientY - dragStartY.current);
    dragOffset.current = dy;
    sheetRef.current.style.transform = `translate3d(0, ${dy}px, 0)`;
    sheetRef.current.style.transition = "none";
  };

  const onHandleUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null || !sheetRef.current) return;
    dragStartY.current = null;
    e.currentTarget.releasePointerCapture(e.pointerId);
    const dy = dragOffset.current;
    sheetRef.current.style.transition = "";
    sheetRef.current.style.transform = "";
    if (dy > 90) onClose();
  };

  return (
    <div
      className="st-sheet-backdrop"
      data-interactive="true"
      onClick={(e) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) onClose();
      }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div
        ref={sheetRef}
        className="st-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        {...langAttrs(lang)}
      >
        <div
          className="st-sheet__handle-bar"
          onPointerDown={onHandleDown}
          onPointerMove={onHandleMove}
          onPointerUp={onHandleUp}
          onPointerCancel={onHandleUp}
        >
          <span className="st-sheet__handle" aria-hidden="true" />
        </div>
        <header className="st-sheet__header">
          <div>
            {eyebrow && <p className="st-sheet__eyebrow">{eyebrow}</p>}
            <h2 className="st-sheet__title">{title}</h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="st-sheet__close"
            onClick={onClose}
            aria-label={t(ST.closeSheet)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M4 4l10 10M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>
        <div className="st-sheet__body">{children}</div>
      </div>
    </div>
  );
}
