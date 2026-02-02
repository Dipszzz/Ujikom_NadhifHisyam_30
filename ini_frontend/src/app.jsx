import { BrowserRouter, Routes, Route } from "react-router-dom";

// USER PAGES
import Home from "./pages/Home";
import DetailFilm from "./pages/DetailFilm";
import Booking from "./pages/Booking";
import Payment from "./pages/Payment";

// ADMIN LAYOUT & PAGES
import AdminLayout from "./admin/pages/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import FilmList from "./admin/pages/FilmList";
import FilmForm from "./admin/pages/FilmForm";
import JadwalList from "./admin/pages/JadwalList";
import JadwalForm from "./admin/pages/JadwalForm";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= USER ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/film/:id" element={<DetailFilm />} />
        <Route path="/booking/:jadwal_id" element={<Booking />} />
        <Route path="/payment" element={<Payment />} />

        {/* ================= ADMIN ROUTES ================= */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />

          {/* FILM */}
          <Route path="films" element={<FilmList />} />
          <Route path="films/new" element={<FilmForm />} />
          <Route path="films/edit/:id" element={<FilmForm />} />

          {/* JADWAL */}
          <Route path="jadwal" element={<JadwalList />} />
          <Route path="jadwal/new" element={<JadwalForm />} />
          <Route path="jadwal/edit/:id" element={<JadwalForm />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
