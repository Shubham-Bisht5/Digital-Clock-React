import { useState, useEffect } from "react";
import "./DigitalClock.css";

function DigitalClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      let hours = now.getHours();
      const meridiem = hours >= 12 ? "PM" : "AM";

      hours = hours % 12 || 12;
      hours = hours.toString().padStart(2, "0");

      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");

      const timeString = `${hours}:${minutes}:${seconds} ${meridiem}`;
      setTime(timeString);
    };

    updateClock(); // run immediately
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div id="clock-container">
      <div id="clock">{time}</div>
    </div>
  );
}

export default DigitalClock;