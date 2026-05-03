//核心组件
export default function StatusBadge({ stage }) {
  const config = {
    Intake: { color: "#facc15", label: "Intake" },
    Insurance: { color: "#60a5fa", label: "Insurance" },
    "Second Insurance": { color: "#a78bfa", label: "Second Insurance" },
    Treatment: { color: "#fb923c", label: "Treatment" },
    Subrogation: { color: "#f87171", label: "Subrogation" },
    Settlement: { color: "#4ade80", label: "Settlement" },
  };

  const current = config[stage] || {
    color: "#d1d5db",
    label: stage || "Unknown",
  };

  return (
    <span
      style={{
        backgroundColor: current.color,
        color: "#111",
        padding: "4px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "600",
      }}
    >
      {current.label}
    </span>
  );
}