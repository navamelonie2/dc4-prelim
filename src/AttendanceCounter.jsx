import { useState } from "react";

function AttendanceCounter() {
  const [presentCount, setPresentCount] = useState(0);

  const markPresent = () => {
    setPresentCount(prev => prev + 1);
  };

  const undo = () => {
    setPresentCount(prev => (prev > 0 ? prev - 1 : 0));
  };

  const reset = () => {
    setPresentCount(0);
  };

  return (
    <div>
      <h2>Students Present: {presentCount}</h2>

      <button onClick={markPresent}>
        Mark Present
      </button>

      <button onClick={undo}>
        Undo
      </button>

      <button onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default AttendanceCounter;