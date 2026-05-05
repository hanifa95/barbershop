import "./App.css";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import ProtectedRoute from "./components/protectedRoute";
import Main from "./pages/main";
import Note from "./pages/note";


function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Main />} />

          <Route
            path="/note"
            element={
              <ProtectedRoute>
                <Note />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
