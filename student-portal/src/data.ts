export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "React Router Fundamentals",
    instructor: "Dr. A. Johnson",
    description: "Learn routing, layouts, navigation links, and nested routes in React Router v6.",
  },
  {
    id: 2,
    title: "TypeScript for React",
    instructor: "Prof. M. Sakhniuk",
    description: "Build safer React apps using TypeScript types, interfaces, and strict mode.",
  },
  {
    id: 3,
    title: "Frontend Architecture",
    instructor: "Ms. L. Boduch",
    description: "Structure apps by features, keep routes decoupled, and scale UI code cleanly.",
  },
  {
    id: 4,
    title: "Web Performance Basics",
    instructor: "Mr. K. Lee",
    description: "Understand performance bottlenecks, optimize rendering, and improve UX metrics.",
  },
];

export function getCourseById(id: number): Course | undefined {
  return courses.find((c) => c.id === id);
}
