import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <nav style={{ display: "flex", gap: 12, padding: 12 }}>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>

      <main style={{ padding: 12 }}>
        <Outlet />
      </main>

      <footer style={{ padding: 12 }}>Student Portal 2026</footer>
    </>
  );
}
