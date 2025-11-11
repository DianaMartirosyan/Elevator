// Elevator.js
import React from "react";

const FLOOR_HEIGHT = 120;

export default function Elevator({ elevator, totalElevators }) {
  const offset = (elevator.currentFloor - 1) * FLOOR_HEIGHT + 2;
  const transform = `translateY(-${offset}px)`;
  const widthPercent = 100 / totalElevators;

  return (
    <div
      className="elevator"
      style={{
        transform,
        width: `${widthPercent - 5}%`,
        left: `${elevator.id * widthPercent + 2}%`,
      }}
    >
      <div className="elevator-body">
        {/* Elevator ID */}
        <div className="elevator-id">L{elevator.id + 1}</div>

        {/* Current floor */}
        <div className="floor-display">{elevator.currentFloor}</div>

        {/* Direction */}
       <div className='direction'>  {elevator.direction}</div>
        <div className='direction-indicator'> </div>

        {/* Elevator door */}
        <div className="elevator-door" />
      </div>
    </div>
  );
}
