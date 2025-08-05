import { useEffect } from "react";
import { useState } from "react";

const QuizTimer = ({ maxTimer, onTimeout }) => {
  const [remainingTime, setRemainigTime] = useState(maxTimer);

  useEffect(() => {
    const timer = setTimeout(onTimeout, maxTimer);

    return () => {
      clearTimeout(timer);
    };
  }, [onTimeout, maxTimer]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainigTime((prevTime) => prevTime - 100);
    }, 100);

    return () => {
      clearInterval(interval);
    };
  });

  return <progress id="question-time" value={remainingTime} max={maxTimer} />;
};

export default QuizTimer;
