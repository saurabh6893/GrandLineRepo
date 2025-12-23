import "./App.css";
import { NavLink, Route, Routes } from "react-router-dom";
import ListScreen from "./ListScreen";
import Feats from "./Feats";
import Devilfruit from "./Devilfruit";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10">
        {/* top-right pill tabs */}
        <div className="mb-4 flex justify-end">
          <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/80 p-1 text-xs">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-1 rounded-full transition-colors ${
                  isActive
                    ? "bg-teal-500 text-slate-950"
                    : "text-slate-300 hover:text-slate-100"
                }`
              }>
              List
            </NavLink>
            <NavLink
              to="/feats"
              className={({ isActive }) =>
                `px-3 py-1 rounded-full transition-colors ${
                  isActive
                    ? "bg-teal-500 text-slate-950"
                    : "text-slate-300 hover:text-slate-100"
                }`
              }>
              Feats
            </NavLink>
            <NavLink
              to="/devilfruitEncyclopedia"
              className={({ isActive }) =>
                `px-3 py-1 rounded-full transition-colors ${
                  isActive
                    ? "bg-teal-500 text-slate-950"
                    : "text-slate-300 hover:text-slate-100"
                }`
              }>
              Devilfruit Encyclopedia
            </NavLink>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<ListScreen />} />
          <Route path="/feats" element={<Feats />} />
          <Route path="/devilfruitEncyclopedia" element={<Devilfruit />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
