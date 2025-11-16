import { useState } from "react";
import "./popup.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="popup-container">
      <div className="popup-header">
        <h1>WatchWise</h1>
      </div>
      <div className="popup-content">
        <div className="card">
          <button onClick={() => setCount((count) => count + 2)}>
            count is {count}
          </button>
          <p>
            Edit <code>src/pages/popup/App.tsx</code> and save to test HMR
          </p>
        </div>
        <p className="popup-footer">Built with React + Vite + TypeScript</p>
      </div>
    </div>
  );
}

export default App;
