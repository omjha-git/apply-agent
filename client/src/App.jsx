import { useEffect, useState } from "react";
import { checkHealth } from "./services/api";

function App() {
  const [message, setMessage] = useState("Checking backend...");

  useEffect(() => {
    checkHealth()
      .then((data) => {
        setMessage(data.message);
      })
      .catch(() => {
        setMessage("Backend connection failed");
      });
  }, []);

  return (
    <div>
      <h1>AI Auto Apply</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;