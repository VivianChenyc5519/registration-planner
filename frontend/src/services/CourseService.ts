import { mockCourses } from "../mockData/mockCourses";
import type { Course } from "../types/Course";

export function getCourseById(id: string): Course | undefined {
    return mockCourses.find(course => course.id === id);
}