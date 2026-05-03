import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const ALL_STAGES = [
  "Intake",
  "Insurance",
  "Second Insurance",
  "Treatment",
  "Subrogation",
  "Settlement",
];

export default function CaseCard({ id, name, stage }) {
  const currentIndex = ALL_STAGES.indexOf(stage);

  return (
    <Link
      to={`/case/${id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "14px",
          marginBottom: "20px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <h2>{name}</h2>

          <StatusBadge stage={stage} />
        </div>

        <div
          style={{
            display: "flex",
            gap: "6px",
            flexWrap: "wrap",
          }}
        >
          {ALL_STAGES.map((s, i) => (
            <div
              key={s}
              style={{
                padding: "6px 12px",
                borderRadius: "999px",
                fontSize: "12px",
                backgroundColor:
                  i < currentIndex
                    ? "#22c55e"
                    : i === currentIndex
                    ? "#3b82f6"
                    : "#e5e7eb",
                color: i === currentIndex ? "white" : "black",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}