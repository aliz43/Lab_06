import { Link, useRouteError } from "react-router-dom";

export default function CourseError() {
  const error = useRouteError();

  const message =
    error instanceof Error ? error.message : "Course not found";

  return (
    <section>
      <h1>Course not found</h1>
      <p>{message}</p>
      <Link to="/courses">Back to Courses</Link>
    </section>
  );
}