<Route path="/company-info" element={<CompanyListPage />} />
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CompanyListPage from "./pages/CompanyListPage";
import Sidebar from "./components/Sidebar"; // তোমার sidebar component

function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar /> {/* sidebar যেখানে আছে */}
        <div className="flex-1">
          <Routes>
            <Route path="/company-info" element={<CompanyListPage />} />
            {/* অন্য রুটগুলো */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
