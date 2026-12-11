import { Button

 } from "../../components/Button/Button";

interface ReviewPageCartButtonProps {
  courseAdded: boolean;
  courseId: string;
  handleToggle: (courseAdded: boolean, courseId: string) => void;
}

export default function ReviewPageCartButton({
    courseAdded, courseId, handleToggle
}: ReviewPageCartButtonProps) {
  return (
    <Button
      width={100}
      height={60}
      shape="rounded"
      onClick={() => handleToggle(courseAdded, courseId)}
    >
      {courseAdded ? "Remove" : "Add"}
    </Button>
  );
}
