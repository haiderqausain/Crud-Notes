import React, { useState, useEffect } from "react";
import "./App.css";
import "./Saas/App.scss";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [activeNote, setActiveNote] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const syncNotes = (e) => {
      if (e.key === "notes") {
        setNotes(JSON.parse(e.newValue));
      }
    };
    window.addEventListener("storage", syncNotes);

    return () => window.removeEventListener("storage", syncNotes);
  }, []);

  const saveNote = () => {
    if (!text.trim()) return;

    if (activeNote !== null) {
      const updated = [...notes];
      updated[activeNote] = text;
      setNotes(updated);
    } else {
      setNotes([...notes, text]);
    }

    setText("");
    setActiveNote(null);
  };

  const editNote = (index) => {
    setText(notes[index]);
    setActiveNote(index);
    document.getElementById("Message")?.focus();
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
    if (activeNote === index) {
      setText("");
      setActiveNote(null);
    }
  };

  const clearText = () => {
    setText("");
    setActiveNote(null);
  };

  return (
    <div className="container">
      <div className="box">
        <div className="heading">
          <h1>Real Time Notes</h1>
        </div>

        <div className="note-app">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            id="Message"
            placeholder="Start typing your note..."
          />
        </div>

        <div className="footer">
          <button onClick={saveNote}>
            {activeNote !== null ? "Update" : "Save"}
          </button>
          <button onClick={clearText}>Clear</button>
        </div>

        <div className="notes-container">
          {notes.length > 0 ? (
            notes.map((note, index) => (
              <div className="save-note-item" key={index}>
                <p className="note-text">{note}</p>
                <div className="saving-btn">
                  <button onClick={() => editNote(index)}>Edit</button>
                  <button onClick={() => deleteNote(index)}>Delete</button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-notes">No notes yet. Create your first one!</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
