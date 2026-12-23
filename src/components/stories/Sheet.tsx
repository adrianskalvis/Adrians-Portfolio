import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { lockScroll } from "@/lib/scroll-lock";
import "./stories.css";

type Props = {
  label: string;
  className?: string;
  onClose: () => void;
  children: ReactNode;
};

/* The page a story opens into: the full screen on phones, a large panel on desktop.
   Render it inside AnimatePresence. Escape, the backdrop, the cross and the phone's own
   Back button all close it. */
const Sheet = ({ label, className = "", onClose, children }: Props) => {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  /* Where the last press started. A drag that ends over the backdrop must not close the sheet. */
  const pressedBackdrop = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const trigger = document.activeElement;
    const releaseScroll = lockScroll();
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      dialog.close();
      releaseScroll();
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, []);

  // One history entry per open sheet, so Back closes the story instead of leaving the site.
  useEffect(() => {
    window.history.pushState({ ...window.history.state, sheet: true }, "");
    const onBack = () => onCloseRef.current();
    window.addEventListener("popstate", onBack);
    return () => {
      window.removeEventListener("popstate", onBack);
      if (window.history.state?.sheet) window.history.back();
    };
  }, []);

  return (
    <motion.dialog
      ref={dialogRef}
      className="sheet"
      data-lenis-prevent
      aria-label={label}
      onCancel={(event) => {
        // React passes on the Escape of a photo opened over this sheet. That one is not ours.
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && pressedBackdrop.current) onClose();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
    >
      <motion.div
        className={`sheet__panel ${className}`}
        initial={reduceMotion ? false : { y: 48, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={reduceMotion ? undefined : { y: 24, transition: { duration: 0.2 } }}
        transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
        <button
          ref={closeRef}
          type="button"
          className="sheet__close glass-icon-button glass-edge"
          onClick={onClose}
          aria-label={String(t("stories.close"))}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </motion.div>
    </motion.dialog>
  );
};

export default Sheet;
