import { useRef, useImperativeHandle } from "react";
import { createPortal } from "react-dom";

export default function ResultModal({
  ref,
  targetTime,
  timeRemaining,
  onReset,
}) {
  const dialog = useRef();
  const youLost = timeRemaining <= 0;
  const formarttedTimeRemaining = (timeRemaining / 1000).toFixed(2);
  const score = Math.round((1 - timeRemaining / (targetTime * 1000)) * 100);

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
    <dialog ref={dialog} className="result-modal" onClose={onReset}>
      {youLost && <h2>You Lost</h2>}
      {!youLost && <h2>Your Score: {score}</h2>}
      <p>
        The target time was{" "}
        <strong>
          {targetTime} second{targetTime > 1 ? "s" : ""}.
        </strong>
      </p>
      {youLost && <p>You failed to stop the timer in time :(</p>}
      {!youLost && (
        <p>
          You stopped the timer with{" "}
          <strong>{formarttedTimeRemaining}s left.</strong>
        </p>
      )}
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById("modal")
  );
}
