import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Goals from "./pages/Goals";
import Settings from "./pages/Settings";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-teal-100 via-cyan-100 to-blue-100 text-gray-800">
      <Navbar />

      <div className="p-4 md:p-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}