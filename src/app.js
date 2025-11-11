<Route path="/company-info" element={<CompanyListPage />} />
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CompanyListPage from "./pages/CompanyListPage";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar /> {}
        <div className="flex-1">
          <Routes>
            <Route path="/company-info" element={<CompanyListPage />} />
            {}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
