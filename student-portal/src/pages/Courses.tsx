import { Link, useSearchParams } from "react-router-dom";
import { courses } from "../data";

type SortOrder = "asc" | "desc";

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = (searchParams.get("sort") ?? "asc") as SortOrder;

  const sorted = [...courses].sort((a, b) =>
    sort === "desc"
      ? b.title.localeCompare(a.title)
      : a.title.localeCompare(b.title)
  );

  const toggleSort = () => {
    const next: SortOrder = sort === "asc" ? "desc" : "asc";
    setSearchParams({ sort: next });
  };

  return (
    <section>
      <div className="toolbar">
        <div className="title-row">
          <h2>Courses</h2>
          <p>
            Click any course to open <span className="grad">/courses/:id</span>
          </p>
        </div>

        <button className="btn" onClick={toggleSort}>
          Sort: {sort.toUpperCase()}
        </button>
      </div>

      <div className="list">
        {sorted.map((c) => (
          <Link key={c.id} to={`/courses/${c.id}`} className="course">
            <div>
              <div style={{ fontWeight: 600 }}>{c.title}</div>
              <div className="meta">Instructor: {c.instructor}</div>
            </div>
            <div className="arrow">→</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
