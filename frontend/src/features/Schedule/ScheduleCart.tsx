import style from "./Schedule.module.css";
import { getCourseById } from "../../services/CourseService";
import { IconButton } from "../../components/SpecialButtons/SpecialButton";
import { CircleMinus } from "lucide-react";
interface ScheduleCartProps {
  cartCoursesId: string[];
  removeCourseFromCart: (courseId: string) => void;
}

export default function ScheduleCart({
  cartCoursesId,
  removeCourseFromCart,
}: ScheduleCartProps) {
  return (
    <div>
      <h1> Your shopping cart !</h1>
      <div className={style["schedule-cart-list"]}>
        {cartCoursesId.map((id) => {
          const course = getCourseById(id);
          if (!course) {
            throw new Error(`Course ${id} in the cart was not found`);
          }

          return (
            <div className={style["schedule-cart-item"]} key={id}>
              <div className={style["course-name"]}>{course.title}</div>
              <span className={style["course-credit"]}>{course.ects}</span>
                <IconButton
                  icon={CircleMinus}
                  label={`Remove course ${course.title}`}
                  onClick={() => removeCourseFromCart(id)}
                />
            </div>
          );
        })}
      </div>
    </div>
  );
}
