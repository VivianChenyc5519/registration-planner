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
      size="l"
      shape="rounded"
      onClick={() => handleToggle(courseAdded, courseId)}
    >
      {courseAdded ? "Remove" : "Add"}
    </Button>
  );
}
