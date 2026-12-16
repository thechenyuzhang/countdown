import { useState } from "react";
import "./App.css";
import Countdown from "./Countdown";

function App() {
  const [target, setTarget] = useState(() => `${new Date().getFullYear() + 1}-01-01T00:00`);
  return (
    <main>
      <label>
        Target date and time (local){" "}
        <input type="datetime-local" value={target} onChange={e => setTarget(e.target.value)} />
      </label>
      {target && <Countdown key={target} timeTillDate={target} timeFormat="YYYY-MM-DDTHH:mm" />}
    </main>
  );
}

export default App;
