import { act, renderHook } from "@testing-library/react";
import "temporal-polyfill/global";
import { eventsServicePlugin } from "../services/CalendarService";
import useCart from "./useCart";

describe("useCart", () => {
  it("adds a course to the cart", () => {
    const { result } = renderHook(() => useCart());
    let message: string | null = "not called";

    act(() => {
      message = result.current.addCourse("1");
    });

    expect(message).toBeNull();
    expect(result.current.cartCourses).toEqual(["1"]);
    expect(result.current.error).toBeNull();
  });

  it("reports an error when adding a course that is already in the cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addCourse("course-1");
    });

    let message: string | null = null;
    act(() => {
      message = result.current.addCourse("course-1");
    });

    expect(message).toBe("This course has already been added.");
    expect(result.current.error).toBe(message);
    expect(result.current.cartCourses).toEqual(["course-1"]);
  });

  it("removes a course from the cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addCourse("course-1");
    });

    let message: string | null = "not called";
    act(() => {
      message = result.current.removeCourse("course-1");
    });

    expect(message).toBeNull();
    expect(result.current.cartCourses).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it("reports an error when removing a course that is not in the cart", () => {
    const { result } = renderHook(() => useCart());
    let message: string | null = null;

    act(() => {
      message = result.current.removeCourse("course-1");
    });

    expect(message).toBe(
      "The course to be removed does not exist in the schedule.",
    );
    expect(result.current.error).toBe(message);
    expect(result.current.cartCourses).toEqual([]);
  });
});
