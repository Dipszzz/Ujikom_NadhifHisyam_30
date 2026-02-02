import { NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex bg-[#F7F4EF] text-[#4A3B2A]">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-xl border-r border-[#E6D3A3] px-6 py-8">
        <h1 className="text-2xl font-extrabold text-[#B6914B] tracking-wider mb-10">
          Dipsinema30
        </h1>

        <nav className="space-y-4 font-semibold">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              isActive
                ? "block px-4 py-2 rounded-lg bg-[#F3EBD8] text-[#B6914B]"
                : "block px-4 py-2 rounded-lg hover:bg-[#F3EBD8]"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/films"
            className={({ isActive }) =>
              isActive
                ? "block px-4 py-2 rounded-lg bg-[#F3EBD8] text-[#B6914B]"
                : "block px-4 py-2 rounded-lg hover:bg-[#F3EBD8]"
            }
          >
            Data Film
          </NavLink>

          <NavLink
            to="/admin/jadwal"
            className={({ isActive }) =>
              isActive
                ? "block px-4 py-2 rounded-lg bg-[#F3EBD8] text-[#B6914B]"
                : "block px-4 py-2 rounded-lg hover:bg-[#F3EBD8]"
            }
          >
            Jadwal Tayang
          </NavLink>
        </nav>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-10">
        <Outlet />
      </main>
    </div>
  );
}
