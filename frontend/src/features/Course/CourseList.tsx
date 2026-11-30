import style from "./Course.module.css";
import type { Course } from "../../types/Course";
import CourseCard from "./CourseCard";
import Pagination from "react-js-pagination";

interface CourseListProps {
    courses: Course[];
    className?: string;
}

export default function CourseList({courses, className}: CourseListProps) {
  return (
    <div className={`${style['course-list']} ${className ?? ''}`}>
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          id={course.id}
          code={course.code}
          title={course.title}
          category={course.category}
        />
      ))}
    </div>
  );
}
