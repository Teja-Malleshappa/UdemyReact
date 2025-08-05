import {forwardRef, useImperativeHandle, useRef} from "react"

const ResultModel = forwardRef(({timeRemaining, onReset, targetTime}, ref) => {
    const dialogRef = useRef()

    console.log(timeRemaining)
    const userLost = timeRemaining <=0
    const formattedRemainingTime = (timeRemaining / 1000).toFixed(2);
  const score = Math.round((1 - timeRemaining / (targetTime * 1000)) * 100);

    useImperativeHandle(ref, ()=>{
        return {
            open : () => {
                dialogRef.current.showModal();
            }
        }
    })
  return (
    <dialog className="result-modal" ref={dialogRef}>
      {userLost && <h2>You Lost</h2>}
      {!userLost && <h2>Your Score: {score}</h2>}
      <p>
        The target time was <strong>{targetTime} seconds.</strong>
      </p>
      <p>
        You stooped the timer with <strong>{formattedRemainingTime} sexonds left.</strong>{" "}
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button >Close</button>
      </form>
    </dialog>
  );
});
export default ResultModel;
