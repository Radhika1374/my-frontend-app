import { useState } from "react";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";

function App() {
  const [reload, setReload] = useState(false);

  const refresh = () => {
    setReload(!reload);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App 📝</h1>

      <NoteForm refresh={refresh} />

      <NotesList reload={reload} />
    </div>
  );
}

export default App;