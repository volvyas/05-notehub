import { createPortal } from "react-dom";
import css from "./MovieModal.module.css";
import type { Note } from "../../types/notes";
import NoteForm from "../NoteForm/NoteForm";

export default function NoteModal({
  note,
  onClose,
}: {
  note: Note | null;
  onClose: () => void;
}) {
  if (!note) {
    return;
  }
  return createPortal(
    <div className={css.backdrop} role="dialog" aria-modal="true">
      <div className={css.modal}>
        <NoteForm />
        <button className={css.closeButton} onClick={onClose}>
          Close
        </button>
      </div>
    </div>,
    document.body,
  );
}
