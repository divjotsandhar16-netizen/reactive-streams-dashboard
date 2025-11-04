import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./pages/Home";
import Operators from "./pages/Operators";
import Visualization from "./pages/Visualization";

function App() {
  return (
    <Router>
      <div className="app-root">
        <Sidebar />
        <div className="main-area">
          <Header />
          <div className="page-wrapper">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/operators" element={<Operators />} />
              <Route path="/visualization" element={<Visualization />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
