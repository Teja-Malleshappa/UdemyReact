import { useEffect, useState } from "react";

const ProgressTimer = ({ timer }) => {
  const [remainingTime, setremainigTime] = useState(timer);

  useEffect(() => {
    if (remainingTime <= 0) return;

    const interval = setInterval(() => {
      console.log("INTERVAL");
      setremainigTime((prev) => prev - 10);
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress value={remainingTime} max={3000} />;
};

export default ProgressTimer;
