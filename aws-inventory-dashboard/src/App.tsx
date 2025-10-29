import React from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import MainDashboard from "./components/MainDashboard/MainDashboard";
import "./App.scss";

const App: React.FC = () => {
  return (
    <div className="app">
      <Sidebar />
      <MainDashboard />
    </div>
  );
};

export default App;
