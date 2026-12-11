import { Routes, Route } from "react-router-dom";

import CoursePage from "../features/Course/CoursePage";
import CourseReviewPage from "../features/Review/ReviewPage";
import SchedulePage from "../features/Schedule/SchedulePage";

import useCart from "../hooks/useCart";

export default function AppRouter() {
    const {cartCourses, addCourse, removeCourse, error} = useCart();
    return (
        <Routes>
            <Route path="/" element={<CoursePage />} />
            <Route path="courses" element={<CoursePage />} />
            <Route path="/courses/:courseId/reviews" element={<CourseReviewPage cartCourse = {cartCourses} addCourseToCart={addCourse} removeCourseFromCart={removeCourse}/>} />
            <Route path="/schedule" element={<SchedulePage cartCoursesId={cartCourses} removeCourseFromCart={removeCourse}/>} />
        </Routes>
    )
}