import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import REPPage from "./pages/Reppage";
import REP from "./pages/REP";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/reppage" element={<REP />} />
      </Routes>
    </Router>
  );
}

export default App;
