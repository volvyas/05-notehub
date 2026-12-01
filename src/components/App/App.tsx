import css from "./App.module.css";

import type { Note } from "../../types/notes";
import { fetchNotes } from "../../services/noteService";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginateModule, { type ReactPaginateProps } from "react-paginate";
import { useEffect, useState, type ComponentType } from "react";
import toast, { Toaster } from "react-hot-toast";
import NoteList from "../NoteList/NoteList";
import SearchBox from "../SearchBox/SearchBox";

type ModuleWithDefault<T> = { default: T };

const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<
    ComponentType<ReactPaginateProps>
  >
).default;

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["notes", query, currentPage],
    queryFn: () => fetchNotes(query, currentPage, 10, "", "createdAt"),
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  useEffect(() => {
    if (isSuccess && data.notes.length === 0) {
      toast.error("No notes found for your request.");
    }
  }, [isSuccess, data]);

  const onSubmit = (newQuery: string) => {
    if (!newQuery) {
      toast.error("Please enter your search query.");
      return;
    }
    setQuery(newQuery);
    setCurrentPage(1);
  };

  const onModalOpen = (note: Note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  const onModalClose = () => {
    setSelectedNote(null);
    setIsModalOpen(false);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSubmit={onSubmit} />
        {totalPages > 1 && (
          <ReactPaginate
            pageCount={totalPages}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            onPageChange={({ selected }) => setCurrentPage(selected + 1)}
            forcePage={currentPage - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
          />
        )}
        <button className={css.button} onClick={() => setIsModalOpen(true)}>
          Create note +
        </button>
      </header>
      <NoteList />

      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}
