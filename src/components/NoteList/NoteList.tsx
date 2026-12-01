import type { Note } from "../../types/notes";
import css from "./MovieGrid.module.css";

export default function NoteList({
  notes,
  onModalOpen,
}: {
  notes: Note[];
  onModalOpen: (note: Note) => void;
}) {
  return (
    <ul className={css.list}>
      {/* Набір елементів списку нотаток */}
      <li className={css.listItem}>
        <h2 className={css.title}>Note title</h2>
        <p className={css.content}>Note content</p>
        <div className={css.footer}>
          <span className={css.tag}>Note tag</span>
          <button className={css.button}>Delete</button>
        </div>
      </li>
    </ul>
  );
}
