import type { Course } from "../types/Course";

const meetingTimeToZoned = ({ date, time }: { date: string; time: string }) => {
    return Temporal.PlainDateTime.from(`${date}T${time}:00`).toZonedDateTime("Europe/Paris");
}

export default function courseToCalendarEvents(course: Course) {
    if (course.schedule.type === "specific") {
        return specificCourseToCalendarEvents(course)
    } else if (course.schedule.type === "recurring") {
        return recurringCourseToCalendarEvents(course)
    } else {
        throw new Error("The course type is not supported");
    }
}

function specificCourseToCalendarEvents(course: Course) {
    const {schedule} = course;
    if (schedule.type !== "specific") {
        return [];
    }
    return schedule.meetings.map((meeting, index) => ({
        id: `${course.id}-${index}`,
        title: course.title,
        start: meetingTimeToZoned({ date: meeting.date, time: meeting.startTime }),
        end: meetingTimeToZoned({date: meeting.date, time: meeting.endTime}),
        location: course.campus,
        people: [course.instructor],
    }))
}

/**
 * Convert Course type into a calendar event to import in the calendar
 * The start date of the course might be an exceptional meeting. 
 * So in order to avoid that, we look for the actual first day based on the regular meeting
 */
function recurringCourseToCalendarEvents(course: Course)
{
  const {schedule} = course;
  if (schedule.type !== "recurring") {
    return [];
  }
  const startDate = Temporal.PlainDate.from(schedule.startDate);
  const endDate = Temporal.PlainDate.from(schedule.endDate);

  const until = schedule.endDate.replaceAll("-", "")+"T235959";

  return schedule.weeklyMeetings.map((meeting, index) => {
    const daysUntilMeeting = (meeting.weekday - startDate.dayOfWeek + 7) % 7;
    const firstDate = startDate.add({days: daysUntilMeeting});
    const makeDateTime = (time: string) => meetingTimeToZoned({
      date: firstDate.toString(),
      time
    });
    const exdate = (schedule.excludeDates ?? []).map(
      (date) => date.replaceAll("-", "")+"T"+meeting.startTime.replaceAll(":","")+"00"
    );
    return {
      id: `${course.id}-${index}`,
      title: course.title,
      start: makeDateTime(meeting.startTime),
      end: makeDateTime(meeting.endTime),
      location: course.campus,
      people: [course.instructor],
      rrule: `FREQ=WEEKLY;UNTIL=${until}`,
      exdate
    };
  }).filter((event) => Temporal.PlainDate.compare(event.start.toPlainDate(), endDate) <= 0); // prevent event start date to be later than end date
}
