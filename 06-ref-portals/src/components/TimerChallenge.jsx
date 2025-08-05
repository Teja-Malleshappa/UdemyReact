import { useRef, useState } from "react";
import ResultModel from "./ResultModel";

const TimerChallenge = ({ title, targetTime }) => {
  const timerRef = useRef();
  const sectionRef = useRef();

  const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);

  const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

  const handleStartTimer = () => {
    timerRef.current = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 10);
    }, 10);
  };

  const handleStopTimer = () => {
    sectionRef.current.open();
    clearInterval(timerRef.current);
  };

  if (timeRemaining <= 0) {
    sectionRef.current.open();
    clearInterval(timerRef.current);
  }

  const handleReset = () => {
    setTimeRemaining(targetTime * 1000);
  };
  console.log(timeRemaining);

  return (
    <>
      <ResultModel
        ref={sectionRef}
        timeRemaining={timeRemaining}
        targetTime={targetTime}
        onReset={handleReset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="chanllenge-time">
          {targetTime} in second{targetTime > 1 ? "s" : undefined}
        </p>
        <p>
          <button onClick={timerIsActive ? handleStopTimer : handleStartTimer}>
            {timerIsActive ? "Stop" : "Start"} Challenge
          </button>
        </p>

        <p className={timerIsActive ? "active" : undefined}>
          {timerIsActive ? "Time is running" : "Time is inactive"}
        </p>
      </section>
    </>
  );
};

export default TimerChallenge;
