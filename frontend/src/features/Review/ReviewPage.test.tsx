import { expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import CourseReviewPage from "./ReviewPage";

function renderReviewPage() {
  const addCourseToCart = vi.fn();
  const removeCourseFromCart = vi.fn();

  render(
    <MemoryRouter initialEntries={["/courses/CSC101/reviews"]}>
      <Routes>
        <Route
          path="/courses/:courseId/reviews"
          element={
            <CourseReviewPage
              addCourseToCart={addCourseToCart}
              removeCourseFromCart={removeCourseFromCart}
            />
          }
        />
      </Routes>
    </MemoryRouter>,
  );

  return { addCourseToCart, removeCourseFromCart };
}

it("adds the course when Add is clicked and removes when it's clicked again", async () => {
  const user = userEvent.setup();
  const { addCourseToCart, removeCourseFromCart } = renderReviewPage();

  await user.click(screen.getByRole("button", { name: "Add" }));

  expect(addCourseToCart).toHaveBeenCalledExactlyOnceWith("CSC101");
  expect(removeCourseFromCart).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Remove" })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Remove" }));

  expect(addCourseToCart).toHaveBeenCalledExactlyOnceWith("CSC101");
  expect(removeCourseFromCart).toHaveBeenCalledExactlyOnceWith("CSC101");
  expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
});