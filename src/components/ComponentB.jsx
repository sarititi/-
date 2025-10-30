import React, { useState, useEffect } from "react";

function ComponentB() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // מנקה את הטיימר כשהקומפוננטה מוסרת מהמסך
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h2>שעון</h2>
      <p>{time}</p>
    </div>
  );
}

export default ComponentB;
