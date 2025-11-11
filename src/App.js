import React, { useEffect, useState } from "react";
import Elevator from "./components/Elevator";
import FloorButtons from "./components/FloorButtons";
import ControlPanel from "./components/ControlPanel";
import "./style.css";
import SmartElevatorHeader from "./components/SmartElevatorHeader";
const FLOORS = 5;

function chooseNearestElevator(elevators, targetFloor) {
  let bestIdx = 0;
  let minDistance = Infinity;
  elevators.forEach((e, i) => {
    const distance = Math.abs(e.currentFloor - targetFloor);
    if (distance < minDistance) {
      minDistance = distance;
      bestIdx = i;
    }
  });
  return bestIdx;
}

export default function App() {
  const [numElevators, setNumElevators] = useState(2);
  const [elevators, setElevators] = useState(() => makeElevators(2));
  const [requests, setRequests] = useState([]);


  function makeElevators(n) {
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      currentFloor: 1,
      direction: "idle",
      queue: [],
    }));
  }

  function handleCall(floor) {
    setRequests((r) => [...r, floor]);
    setElevators((prev) => {
      const idx = chooseNearestElevator(prev, floor);
      const next = prev.map((e) => ({ ...e }));
      const chosen = next[idx];
      if (!chosen.queue.includes(floor)) chosen.queue.push(floor);
      if (chosen.direction === "idle") {
        chosen.direction = chosen.currentFloor < floor ? "up" : "down";
      }
      return next;
    });
  }


  useEffect(() => {
    const timer = setInterval(() => {
      setElevators((prev) => {
        const next = prev.map((e) => ({ ...e }));
        for (let e of next) {
          if (e.queue.length === 0) {
            e.direction = "idle";
            continue;
          }
          const target = e.queue[0];
          if (e.currentFloor === target) {

            e.queue.shift();
            e.direction =
              e.queue.length === 0
                ? "idle"
                : e.currentFloor < e.queue[0]
                  ? "up"
                  : "down";
          } else if (e.currentFloor < target) {
            e.currentFloor++;
            e.direction = "up";
          } else {
            e.currentFloor--;
            e.direction = "down";
          }
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  function resetSystem() {
    setElevators(makeElevators(numElevators));
    setRequests([]);
  }

  return (
    <div className="app">
      < SmartElevatorHeader />
      <div className="layout">
        <div className="building">
          <div className="floors">
            {Array.from({ length: FLOORS }, (_, i) => FLOORS - i).map((f) => (
              <FloorButtons
                key={f}
                floorNumber={f}
                totalFloors={FLOORS}
                onCall={handleCall}
                currentFloor={elevators[0].currentFloor}
                requests={requests} 
              />
            ))}
          </div>
          <div className="shafts">
            {elevators.map((e) => (
              <Elevator key={e.id} elevator={e} totalElevators={numElevators} />
            ))}
          </div>

        </div>

        <ControlPanel
          elevators={elevators}
          requests={requests}
          numElevators={numElevators}
          onCountChange={(n) => {
            setNumElevators(n);
            setElevators(makeElevators(n));
            setRequests([]);
          }}
          onReset={resetSystem}
        />
      </div>
    </div>
  );
}
