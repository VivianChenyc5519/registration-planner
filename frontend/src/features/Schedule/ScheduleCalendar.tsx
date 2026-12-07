import { useEffect, useMemo } from "react";
import { useCalendarApp, ScheduleXCalendar } from "@schedule-x/react";
import {
  createViewDay,
  createViewWeekAgenda,
  createViewMonthAgenda,
  createViewMonthGrid,
  createViewWeek,
} from "@schedule-x/calendar";
import type { CalendarEventExternal } from "@schedule-x/calendar";
import {
  eventsServicePlugin,
  recurrencePlugin,
} from "../../services/CalendarService";
import "temporal-polyfill/global";
import "@schedule-x/theme-default/dist/index.css";
import { getCourseById } from "../../services/CourseService";
import courseToCalendarEvents from "../../utility/CourseToEvent";

interface ScheduleCalendarProps {
  cartCoursesId: string[];
}

function ScheduleCalendar({ cartCoursesId }: ScheduleCalendarProps) {
  const events = useMemo<CalendarEventExternal[]>(() => {
    const cartCourses = cartCoursesId.map((id) => {
      const course = getCourseById(id);
      if (!course) {
        throw new Error(`Course ${id} in the cart was not found`);
      }
      return course;
    });
    return cartCourses.flatMap(courseToCalendarEvents);
  }, [cartCoursesId]);
  const calendar = useCalendarApp({
    views: [
      createViewDay(),
      createViewWeekAgenda(),
      createViewWeek(),
      createViewMonthGrid(),
      createViewMonthAgenda(),
    ],
    events,
    plugins: [eventsServicePlugin, recurrencePlugin],
    dayBoundaries: {
      start: "07:00",
      end: "22:00",
    },
  });

  useEffect(() => {
    // get all events
    eventsServicePlugin.set(events);
  }, [events]);

  return (
    <div>
      <ScheduleXCalendar calendarApp={calendar} />
    </div>
  );
}

export default ScheduleCalendar;
