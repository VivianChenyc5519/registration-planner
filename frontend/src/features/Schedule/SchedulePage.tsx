import ReviewBanner from "../../components/Banner/ReviewBanner";
import ScheduleCalendar from "./ScheduleCalendar";
import style from "./Schedule.module.css";
import ScheduleCart from "./ScheduleCart";

interface SchedulePageProps {
  cartCoursesId: string[];
  removeCourseFromCart: (courseId: string) => void;
}

export default function SchedulePage({ cartCoursesId, removeCourseFromCart }: SchedulePageProps) {
  return (
    <main className={style['schedule-page']}>
      <ReviewBanner />
      <div className={style["schedule-page-content"]}>
        <div className={style['schedule-page-calendar']}>
          <ScheduleCalendar cartCoursesId={cartCoursesId} />
        </div>
        <div>
          <ScheduleCart cartCoursesId={cartCoursesId} removeCourseFromCart={removeCourseFromCart}/>
        </div>
      </div>
    </main>
  );
}
