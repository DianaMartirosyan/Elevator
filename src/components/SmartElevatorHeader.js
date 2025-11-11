import React from "react";
import SmartElevatorIcon from '../assests/icon/elevator.png';

const SmartElevatorHeader = () => {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: 'center',
                alignItems: "center",
                gap: "12px",
                background: "rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "10px 16px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                backdropFilter: "blur(6px)",
            }}
        >
            <img
                src={SmartElevatorIcon}
                alt="Smart Elevator Icon"
                width={60}
                height={60}
                style={{
                    borderRadius: "10px",
                    transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />

            <h2
                style={{
                    color: "black",
                    fontSize: "24px",
                    fontWeight: "600",
                    margin: 0,
                    letterSpacing: "1px",
                }}
            >
                Smart Elevator
            </h2>
        </div>
    );
};

export default SmartElevatorHeader;
