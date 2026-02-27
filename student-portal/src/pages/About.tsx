export default function About() {
  return (
    <section className="card">
      <h3>About</h3>
      <p style={{ marginTop: 10 }}>
        This project follows the Week 6 Lab requirements: route config with
        createBrowserRouter, shared Layout with Outlet, navigation via Link/
        NavLink, dynamic route parameters, and query-based sorting.
      </p>
      <p style={{ marginTop: 10, color: "rgba(255,255,255,0.62)", fontSize: 13 }}>
        Focus: clean architecture, strict TypeScript, and real UI patterns.
      </p>
    </section>
  );
}
