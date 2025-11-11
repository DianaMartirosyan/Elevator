import React, { useState, useEffect } from "react";

export default function FloorButtons({ floorNumber, totalFloors, onCall, currentFloor }) {
  const [activeButton, setActiveButton] = useState(null);
  useEffect(() => {
    if (currentFloor === floorNumber && activeButton !== null) {

      setActiveButton(null);
    }
  }, [currentFloor, floorNumber, activeButton]);


  const handleClick = (direction) => {
    setActiveButton(direction);
    setTimeout(() => {
      setActiveButton(null);
    }, 500);

    onCall(floorNumber, direction);
  };

  const getButtonStyle = (direction) => ({
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    border:
      activeButton === direction
        ? "3px solid red"
        : "2px solid black",
    backgroundColor: "#fff",
    color: "#333",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow:
      activeButton === direction
        ? "0 0 8px rgba(255,0,0,0.5)"
        : "0 0 5px rgba(0,0,0,0.2)",
  });


  return (
    <div className="floor" style={{ textAlign: "center" }}>
      <div className="floor-label" style={{ marginBottom: "8px", fontWeight: "bold" }}>
        Floor {floorNumber}
      </div>
      <div
        className="floor-buttons"
        style={{ display: "flex", justifyContent: "center", gap: "10px" }}
      >
        {floorNumber < totalFloors && (
          <button style={getButtonStyle("up")} onClick={() => handleClick("up")}>
            ↑
          </button>
        )}
        {floorNumber > 1 && (
          <button style={getButtonStyle("down")} onClick={() => handleClick("down")}>
            ↓
          </button>
        )}
      </div>
    </div>
  );
}
