import { useState } from "react";

export default function useCart() {
  const [cartCourses, setCartCourses] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const addCourse = (id: string): string | null => {
    if (cartCourses.includes(id)) {
      const message = "This course has already been added.";
      setError(message);
      return message;
    }

    setCartCourses((prev) => prev.includes(id) ? prev : [...prev, id]);
    setError(null);
    return null;
  };

  const removeCourse = (id: string): string | null => {
    if (!cartCourses.includes(id)) {
      const message = "The course to be removed does not exist in the schedule."
      setError(message);
      return message;
    }
    setCartCourses((prev) => prev.includes(id) ? prev.filter((c) => c !== id) : prev);
    setError(null);
    return null;
  }

  return { cartCourses, addCourse, removeCourse, error };
}
