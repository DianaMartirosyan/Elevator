import React from "react";

export default function ControlPanel({
  elevators,
  requests,
  numElevators,
  onCountChange,
  onReset,
}) {
  return (
    <div
      className="panel"
      style={{
        background: "linear-gradient(135deg, #ffffff, #f3f3f3)",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
        width: "250px",
        color: "#222",
      }}
    >
      <h3 style={{ textAlign: "center", color: "#2a4d69", marginBottom: "15px" }}>
        🕹 Control Panel
      </h3>

      <label
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
          fontWeight: "bold",
        }}
      >
        Elevators:
        <select
          value={numElevators}
          onChange={(e) => onCountChange(Number(e.target.value))}
          style={{
            padding: "5px 8px",
            borderRadius: "6px",
            border: "1px solid #888",
            backgroundColor: "#fff",
          }}
        >
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <button
        onClick={onReset}
        style={{
          width: "100%",
          padding: "8px 0",
          borderRadius: "8px",
          backgroundColor: "#4b9ce2",
          border: "none",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
          marginBottom: "15px",
          transition: "background 0.3s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#377cb8")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4b9ce2")}
      >
        Reset System
      </button>

      <div style={{ marginBottom: "15px" }}>
        <h4 style={{ margin: "8px 0", color: "#4b6584" }}>Requests</h4>
        {requests.length === 0 ? (
          <p style={{ fontStyle: "italic", color: "#888" }}>No pending calls</p>
        ) : (
          <ul style={{ paddingLeft: "15px", margin: 0 }}>
            {requests.map((r, i) => (
              <li key={i}>Floor {r}</li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h4 style={{ margin: "8px 0", color: "#4b6584" }}>Elevators</h4>
        {elevators.map((e) => (
          <div key={e.id} style={{ marginBottom: "5px" }}>
            🚪 L{e.id + 1} — Floor <b>{e.currentFloor}</b> · {e.direction} · Queue: [
            {e.queue.join(", ")}]
          </div>
        ))}
      </div>
    </div>
  );
}
