import { useEffect, useState } from "react";
import CaseCard from "../components/CaseCard";

const STORAGE_KEY = "pi_cases";

const DEFAULT_CASES = [
  {
    id: 1,
    name: "John Smith",
    stage: "Intake",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    stage: "Insurance",
  },
  {
    id: 3,
    name: "Michael Lee",
    stage: "Treatment",
  },
];

export default function Dashboard() {
  const [cases, setCases] = useState([]);

  const [search, setSearch] = useState("");

  const [selectedStage, setSelectedStage] = useState("All");

  const [showModal, setShowModal] = useState(false);

  const [newName, setNewName] = useState("");

  const [newStage, setNewStage] = useState("Intake");

  // Load cases
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      setCases(JSON.parse(saved));
    } else {
      setCases(DEFAULT_CASES);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEFAULT_CASES)
      );
    }
  }, []);

  // Save cases
  useEffect(() => {
    if (cases.length > 0) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cases)
      );
    }
  }, [cases]);

  const addCase = () => {
    if (!newName.trim()) return;

    const newCase = {
      id: Date.now(),
      name: newName,
      stage: newStage,
    };

    setCases([newCase, ...cases]);

    setNewName("");
    setNewStage("Intake");
    setShowModal(false);
  };

  const filteredCases = cases.filter((c) => {
    const matchesSearch = c.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStage =
      selectedStage === "All"
        ? true
        : c.stage === selectedStage;

    return matchesSearch && matchesStage;
  });

  return (
    <div
      style={{
        backgroundColor: "#f3f4f6",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h1>PI Case Dashboard</h1>

        <button
          onClick={() => setShowModal(true)}
          style={{
            padding: "10px 16px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#2563eb",
            color: "white",
            cursor: "pointer",
          }}
        >
          + Add Case
        </button>
      </div>

      {/* Search + Filter */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        <input
          type="text"
          placeholder="Search client..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <select
          value={selectedStage}
          onChange={(e) => setSelectedStage(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        >
          <option>All</option>
          <option>Intake</option>
          <option>Insurance</option>
          <option>Second Insurance</option>
          <option>Treatment</option>
          <option>Subrogation</option>
          <option>Settlement</option>
        </select>
      </div>

      {/* Cards */}
      {filteredCases.length === 0 ? (
        <div>No matching cases found.</div>
      ) : (
        filteredCases.map((c) => (
          <CaseCard
            key={c.id}
            id={c.id}
            name={c.name}
            stage={c.stage}
          />
        ))
      )}

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              width: "350px",
            }}
          >
            <h2>Add New Case</h2>

            <input
              type="text"
              placeholder="Client name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <select
              value={newStage}
              onChange={(e) => setNewStage(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "16px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            >
              <option>Intake</option>
              <option>Insurance</option>
              <option>Second Insurance</option>
              <option>Treatment</option>
              <option>Subrogation</option>
              <option>Settlement</option>
            </select>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>

              <button
                onClick={addCase}
                style={{
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "8px",
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}