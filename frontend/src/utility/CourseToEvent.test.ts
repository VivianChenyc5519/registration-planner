import "temporal-polyfill/global";
import { expect, it } from "vitest";
import type { CalendarEvent } from "@schedule-x/calendar";
import { mockCourses } from "../mockData/mockCourses";
import type { Course } from "../types/Course";
import courseToCalendarEvents from "./CourseToEvent";

function getMockCourse(id: string): Course {
  const course = mockCourses.find((mockCourse) => mockCourse.id === id);
  if (!course) {
    throw new Error(`Mock course ${id} was not found`);
  }
  return course;
}

it("converts a recurring course into Schedule-X calendar events", () => {
  const course = getMockCourse("1");
  const events: CalendarEvent[] = courseToCalendarEvents(course);

  expect(events).toHaveLength(1);
  expect(events[0]).toMatchObject({
    id: "1-0",
    title: course.title,
    location: course.campus,
    people: [course.instructor],
    rrule: "FREQ=WEEKLY;UNTIL=20261104T235959",
    exdate: [],
  });
  expect(events[0].start.toString()).toBe(
    "2026-09-16T13:30:00+02:00[Europe/Paris]",
  );
  expect(events[0].end.toString()).toBe(
    "2026-09-16T15:00:00+02:00[Europe/Paris]",
  );
});

it("converts a specific course into Schedule-X calendar events", () => {
  const course = getMockCourse("21");
  const events: CalendarEvent[] = courseToCalendarEvents(course);

  expect(events).toHaveLength(8);
  expect(events[0]).toMatchObject({
    id: "21-0",
    title: course.title,
    location: course.campus,
    people: [course.instructor],
  });
  expect(events[0].start.toString()).toBe(
    "2026-01-21T09:00:00+01:00[Europe/Paris]",
  );
  expect(events[0].end.toString()).toBe(
    "2026-01-21T17:00:00+01:00[Europe/Paris]",
  );
});

it("throws when the course schedule type is unsupported", () => {
  const course = getMockCourse("21");
  const unsupportedCourse = {
    ...course,
    schedule: { type: "unsupported" },
  } as unknown as Course;

  expect(() => courseToCalendarEvents(unsupportedCourse)).toThrow(
    "The course type is not supported",
  );
});
