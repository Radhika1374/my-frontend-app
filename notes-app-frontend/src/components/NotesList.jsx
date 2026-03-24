import { useEffect, useState } from "react";
import { getNotes, deleteNote } from "../services/NoteService";

export default function NotesList({ reload }) {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await getNotes();
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, [reload]);

  const handleDelete = async (id) => {
    await deleteNote(id);
    fetchNotes();
  };

  return (
    <div>
      {notes.map((note) => (
        <div key={note.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>
            {note.title} {note.favorite && "⭐"}
          </h3>
          <p>{note.content}</p>
          <button onClick={() => handleDelete(note.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}