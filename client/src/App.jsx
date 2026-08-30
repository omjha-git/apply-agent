import { useEffect, useState } from "react";
import { checkHealth } from "./services/api";

function App() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const data = await checkHealth();
        setHealth(data);
      } catch (err) {
        setError("Unable to connect to backend");
      } finally {
        setLoading(false);
      }
    };

    fetchHealth();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="w-full max-w-2xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium text-blue-400 mb-3">
            AI AUTO APPLY
          </p>

          <h1 className="text-5xl font-bold tracking-tight mb-4">
            AI Job Application Agent
          </h1>

          <p className="text-slate-400 text-lg mb-8">
            Automatically discover and manage your job applications.
          </p>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4">
              Backend Status
            </h2>

            {loading && (
              <p className="text-yellow-400">
                Connecting to backend...
              </p>
            )}

            {health && (
              <div>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="h-3 w-3 rounded-full bg-green-500"></span>

                  <span className="text-green-400 font-medium">
                    Backend Connected
                  </span>
                </div>

                <p className="text-slate-400">
                  {health.message}
                </p>
              </div>
            )}

            {error && (
              <div>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="h-3 w-3 rounded-full bg-red-500"></span>

                  <span className="text-red-400 font-medium">
                    Backend Disconnected
                  </span>
                </div>

                <p className="text-slate-400">
                  {error}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;