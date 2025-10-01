// import React, { useEffect, useState } from 'react';

// export default function Timer({ seconds, onExpire }) {
//   const [time, setTime] = useState(seconds);

//   useEffect(() => {
//     if (time === 0) { onExpire(); return; }
//     const t = setTimeout(() => setTime(time - 1), 1000);
//     return () => clearTimeout(t);
//   }, [time]);

//   return <div className="timer">⏳ {time}s left</div>;
// }



import React, { useEffect, useState } from "react";

export default function Timer({ seconds, onExpire }) {
  const [time, setTime] = useState(seconds);

  // ✅ Reset timer every time "seconds" changes
  useEffect(() => {
    setTime(seconds);
  }, [seconds]);

  // ✅ Countdown effect
  useEffect(() => {
    if (time === 0) {
      onExpire(); // auto-submit when expired
      return;
    }
    const t = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(t);
  }, [time, onExpire]);

  // ✅ Change color based on remaining percentage
  const getColor = () => {
    const ratio = time / seconds;
    if (ratio > 0.5) return "green";   // plenty of time
    if (ratio > 0.2) return "orange";  // getting low
    return "red";                      // danger
  };

  return (
    <div className="timer" style={{ fontWeight: "bold", marginBottom: 10, color: getColor() }}>
      ⏳ {time}s left
    </div>
  );
}