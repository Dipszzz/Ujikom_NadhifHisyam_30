import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "block p-3 bg-yellow-500 text-white rounded"
      : "block p-3 hover:bg-gray-200 rounded";

  return (
    <aside className="w-64 bg-white shadow p-4 space-y-2">
      <h2 className="text-xl font-bold mb-4">Admin Panel</h2>

      <NavLink to="/admin" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/admin/films" className={linkClass}>Film</NavLink>
      <NavLink to="/admin/jadwal" className={linkClass}>Jadwal</NavLink>
    </aside>
  );
}
