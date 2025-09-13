import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./component/Instagram";
import Signup from "./component/Signup";
import Dashboard from "./component/Dashboard"; // yeh page sirf login hone ke baad open hoga
import ProtectedRoute from "./component/protected/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
             