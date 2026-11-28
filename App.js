import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import UploadPage from "./pages/UploadPage";
import Dashboard from "./pages/Dashboard";

function App() {

  const [page, setPage] = useState("landing");
  const [billData, setBillData] = useState(null);
  const [prediction, setPrediction] = useState(null);

  return (
    <div>

      {page === "landing" && (
        <LandingPage setPage={setPage} />
      )}

      {page === "upload" && (
        <UploadPage
          setBillData={setBillData}
          setPrediction={setPrediction}
          setPage={setPage}
        />
      )}

      {page === "dashboard" && (
        <Dashboard
          billData={billData}
          prediction={prediction}
        />
      )}

    </div>
  );
}

export default App;