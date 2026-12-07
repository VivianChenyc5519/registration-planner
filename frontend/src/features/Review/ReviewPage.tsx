import ReviewBanner from "../../components/Banner/ReviewBanner";
import { useParams } from "react-router-dom";
import { useState } from "react";
import ReviewPageCartButton from "./ReviewPageCartButton";

interface CourseReviewPageProps {
  addCourseToCart: (courseId: string) => void;
  removeCourseFromCart: (courseId: string) => void;
  cartCourse: string[];
}

export default function CourseReviewPage({
  addCourseToCart,
  removeCourseFromCart,
  cartCourse,
}: CourseReviewPageProps) {
  // const [courseAdded, setCourseAdded] = useState<boolean>(false);
  const { courseId } = useParams<{ courseId: string }>();
  if (!courseId) throw Error("Course does not exist");
  const courseAdded = cartCourse.includes(courseId);
  const handleToggleCartButton = (courseAdded: boolean, courseId: string) => {
    courseAdded === false
      ? addCourseToCart(courseId)
      : removeCourseFromCart(courseId);
    // setCourseAdded((prev) => !prev);
  };
  if (!courseId) {
    return <p>Invalid Course ID</p>;
  }
  return (
    <div>
      <ReviewBanner />
      <ReviewPageCartButton courseAdded={courseAdded} courseId={courseId} handleToggle={handleToggleCartButton}/>
    </div>
  );
}
