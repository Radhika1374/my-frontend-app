import { useState } from "react";
import { searchNotes } from "../services/NoteService";

export default function SearchBar({ setNotes }) {
  const [query, setQuery] = useState("");

  const handleSearch = async () => {
    const res = await searchNotes(query);
    setNotes(res.data);
  };

  return (
    <div>
      <input
        placeholder="Search notes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}