import ReviewBanner from "../../components/Banner/ReviewBanner";
import ScheduleCalendar from "./ScheduleCalendar";
import style from "./Schedule.module.css";
import ScheduleCart from "./ScheduleCart";

export default function SchedulePage() {
  return (
    <main className={style['schedule-page']}>
      <ReviewBanner />
      <div className={style["schedule-page-content"]}>
        <div className={style['schedule-page-calendar']}>
          <ScheduleCalendar />
        </div>
        <div className={style['schedule-page-cart']}>
          <ScheduleCart />
        </div>
      </div>
    </main>
  );
}
