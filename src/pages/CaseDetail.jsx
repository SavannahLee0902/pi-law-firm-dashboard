import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import StatusBadge from "../components/StatusBadge";

const CASES = [
  { id: 1, name: "John Smith", stage: "Intake" },
  { id: 2, name: "Sarah Johnson", stage: "Insurance" },
  { id: 3, name: "Michael Lee", stage: "Treatment" },
];

const ALL_STAGES = [
  "Intake",
  "Insurance",
  "Second Insurance",
  "Treatment",
  "Subrogation",
  "Settlement",
];

const STORAGE_KEY = "pi_case_notes";

export default function CaseDetail() {
  console.log("🔥 NEW CASE DETAIL FILE LOADED");
  const { id } = useParams();
  const navigate = useNavigate();

   //console.log("route id =", id); 

  const caseData = CASES.find((c) => c.id === Number(id));

  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");

  // load notes
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    setNotes(saved[id] || []);
  }, [id]);

  const saveNotes = (newNotes) => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    saved[id] = newNotes;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  };

  const addNote = () => {
    if (!input.trim()) return;

    const newNotes = [
      {
        id: Date.now(),
        text: input,
        time: new Date().toLocaleString(),
      },
      ...notes,
    ];

    setNotes(newNotes);
    saveNotes(newNotes);
    setInput("");
  };

  if (!caseData) {
    return <h2>Case Not Found</h2>;
  }

  const currentIndex = ALL_STAGES.indexOf(caseData.stage);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <button onClick={() => navigate("/")}>← Back</button>

      {/* Header */}
      <h1>{caseData.name}</h1>
      <StatusBadge stage={caseData.stage} />

      <hr />

      {/* Workflow */}
      <h3>Workflow</h3>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {ALL_STAGES.map((s, i) => (
          <span
            key={s}
            style={{
              padding: "5px 10px",
              borderRadius: 12,
              fontSize: 12,
              backgroundColor:
                i < currentIndex
                  ? "#22c55e"
                  : i === currentIndex
                  ? "#3b82f6"
                  : "#e5e7eb",
              color: i === currentIndex ? "#fff" : "#000",
            }}
          >
            {s}
          </span>
        ))}
      </div>

      <hr />

      {/* Notes */}
      <h3>Notes</h3>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write a note..."
          style={{
            flex: 1,
            padding: 8,
            border: "1px solid #ccc",
          }}
        />

        <button onClick={addNote}>Add</button>
      </div>

      <div style={{ marginTop: 12 }}>
        {notes.length === 0 ? (
          <p style={{ color: "#888" }}>No notes yet</p>
        ) : (
          notes.map((n) => (
            <div key={n.id} style={{ marginTop: 8 }}>
              <small>{n.time}</small>
              <div>{n.text}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}