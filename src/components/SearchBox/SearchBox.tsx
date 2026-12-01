import css from "./SearchBar.module.css";

import { useDebouncedCallback } from "use-debounce";

interface SearchBoxProps {
  onSubmit: (query: string) => void;
}

export default function SearchBox({ onSubmit }: SearchBoxProps) {
  const debouncedOnSubmit = useDebouncedCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const query = event.target.value.trim();
      onSubmit(query);
    },
    300,
  );

  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search notes"
      onChange={debouncedOnSubmit}
    />
  );
}
