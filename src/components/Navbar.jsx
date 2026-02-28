import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const link =
    "px-4 py-2 rounded-xl transition-all duration-300 hover:bg-teal-500 hover:text-white";

  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-white/60 shadow-md">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-lg text-teal-600">⚡ Productivity</h1>

        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl">
          ☰
        </button>

        <div
          className={`md:flex gap-2 absolute md:static left-0 w-full md:w-auto bg-white md:bg-transparent p-4 md:p-0 transition-all duration-300 ${
            open ? "top-16" : "-top-96"
          }`}
        >
          <NavLink to="/" className={link}>
            Home
          </NavLink>
          <NavLink to="/tasks" className={link}>
            Tasks
          </NavLink>
          <NavLink to="/goals" className={link}>
            Goals
          </NavLink>
          <NavLink to="/settings" className={link}>
            Settings
          </NavLink>
        </div>
      </div>
    </nav>
  );
}