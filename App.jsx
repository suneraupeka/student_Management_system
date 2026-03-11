import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Layout/Sidebar";
import Navbar from "./components/Layout/Navbar";
import Dashboard from "./pages/Dashboard";
import StudentsPage from "./pages/StudentsPage";
import ModulesPage from "./pages/ModulesPage";
import styles from "./App.module.css";   // ← also required

function App() {
  return (
    <AppProvider>
      <Router>
        <div className={styles.app}>
          <Sidebar />

          <div className={styles.main}>
            <Navbar />

            <div className={styles.content}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/students" element={<StudentsPage />} />
                <Route path="/modules" element={<ModulesPage />} />
              </Routes>
            </div>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;