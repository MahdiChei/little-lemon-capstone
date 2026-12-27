import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import BookingForm from "./BookingForm";

const defaultProps = {
  date: "",
  onDateChange: vi.fn(),
  availableTimes: ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
};

beforeEach(() => {
  localStorage.clear();
  defaultProps.onDateChange.mockClear();
});

describe("BookingForm", () => {
  it("renders all form fields", () => {
    render(<BookingForm {...defaultProps} />);
    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^name$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  it("shows validation errors when required details are missing or invalid", async () => {
    const user = userEvent.setup();
    render(<BookingForm {...defaultProps} />);

    // Fill only time, leave name and email blank
    await user.selectOptions(screen.getByLabelText(/choose time/i), "18:00");
    await user.click(screen.getByRole("button", { name: /make your reservation/i }));

    expect(screen.getByText(/please choose a date/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter the name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
  });

  it("submits successfully and stores the booking in localStorage", async () => {
    const user = userEvent.setup();
    // Provide a future date so validation passes
    const future = new Date();
    future.setDate(future.getDate() + 7);
    const iso = future.toISOString().slice(0, 10);

    const props = { ...defaultProps, date: iso };
    render(<BookingForm {...props} />);

    await user.selectOptions(screen.getByLabelText(/choose time/i), "19:00");
    await user.type(screen.getByLabelText(/^name$/i), "Sam Rivera");
    await user.type(screen.getByLabelText(/email/i), "sam@example.com");
    await user.click(screen.getByRole("button", { name: /make your reservation/i }));

    expect(
      screen.getByText(/thank you, sam rivera/i)
    ).toBeInTheDocument();

    const stored = JSON.parse(localStorage.getItem("little-lemon-booking"));
    expect(stored).toMatchObject({
      date: iso,
      time: "19:00",
      name: "Sam Rivera",
      email: "sam@example.com",
    });
  });

  it("updates the displayed time options when the parent passes a new date", () => {
    const future = new Date();
    future.setDate(future.getDate() + 3);
    const iso = future.toISOString().slice(0, 10);

    const { rerender } = render(
      <BookingForm {...defaultProps} date={iso} availableTimes={["17:00", "18:00"]} />
    );
    expect(screen.getByRole("option", { name: "17:00" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "18:00" })).toBeInTheDocument();

    rerender(
      <BookingForm
        {...defaultProps}
        date={iso}
        availableTimes={["19:00", "20:00", "21:00"]}
      />
    );
    expect(screen.queryByRole("option", { name: "17:00" })).not.toBeInTheDocument();
    expect(screen.getByRole("option", { name: "19:00" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "21:00" })).toBeInTheDocument();
  });

  it("calls onDateChange when the user changes the date", async () => {
    const user = userEvent.setup();
    const handle = vi.fn();
    render(
      <BookingForm
        {...defaultProps}
        date=""
        onDateChange={handle}
      />
    );

    const dateInput = screen.getByLabelText(/choose date/i);
    await user.type(dateInput, "2027-01-15");
    expect(handle).toHaveBeenCalled();
  });
});
