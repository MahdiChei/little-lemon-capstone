import { useState } from "react";

const validate = ({ date, time, guests, occasion, name, email }) => {
  const errors = {};

  if (!date) {
    errors.date = "Please choose a date";
  } else {
    const chosen = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) {
      errors.date = "The date cannot be in the past";
    }
  }

  if (!time) {
    errors.time = "Please choose a time";
  }

  const guestNum = Number(guests);
  if (!guests || Number.isNaN(guestNum) || guestNum < 1 || guestNum > 10) {
    errors.guests = "Guests must be between 1 and 10";
  }

  if (!name || !name.trim()) {
    errors.name = "Please enter the name";
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email";
  }

  return errors;
};

function BookingForm({ date, onDateChange, availableTimes }) {
  const [values, setValues] = useState({
    time: "",
    guests: 2,
    occasion: "Birthday",
    name: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const setField = (field, value) =>
    setValues((v) => ({ ...v, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const allValues = { date, ...values };
    const validationErrors = validate(allValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      localStorage.setItem(
        "little-lemon-booking",
        JSON.stringify(allValues)
      );
    } catch {
      /* ignore storage errors */
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p role="status">
        Thank you, {values.name}. Your table for {values.guests} on{" "}
        {date} at {values.time} is confirmed.
      </p>
    );
  }

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <label htmlFor="res-date">Choose date</label>
      <input
        id="res-date"
        type="date"
        value={date}
        onChange={(e) => onDateChange(e.target.value)}
        aria-invalid={Boolean(errors.date)}
        aria-describedby={errors.date ? "err-date" : undefined}
        required
      />
      {errors.date && (
        <p id="err-date" className="error" role="alert">
          {errors.date}
        </p>
      )}

      <label htmlFor="res-time">Choose time</label>
      <select
        id="res-time"
        value={values.time}
        onChange={(e) => setField("time", e.target.value)}
        aria-invalid={Boolean(errors.time)}
        aria-describedby={errors.time ? "err-time" : undefined}
        required
      >
        <option value="">Select a time</option>
        {availableTimes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      {errors.time && (
        <p id="err-time" className="error" role="alert">
          {errors.time}
        </p>
      )}

      <label htmlFor="guests">Number of guests</label>
      <input
        id="guests"
        type="number"
        min="1"
        max="10"
        value={values.guests}
        onChange={(e) => setField("guests", e.target.value)}
        aria-invalid={Boolean(errors.guests)}
        aria-describedby={errors.guests ? "err-guests" : undefined}
        required
      />
      {errors.guests && (
        <p id="err-guests" className="error" role="alert">
          {errors.guests}
        </p>
      )}

      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        value={values.occasion}
        onChange={(e) => setField("occasion", e.target.value)}
      >
        <option value="Birthday">Birthday</option>
        <option value="Anniversary">Anniversary</option>
        <option value="Other">Other</option>
      </select>

      <label htmlFor="res-name">Name</label>
      <input
        id="res-name"
        type="text"
        value={values.name}
        onChange={(e) => setField("name", e.target.value)}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? "err-name" : undefined}
        required
      />
      {errors.name && (
        <p id="err-name" className="error" role="alert">
          {errors.name}
        </p>
      )}

      <label htmlFor="res-email">Email</label>
      <input
        id="res-email"
        type="email"
        value={values.email}
        onChange={(e) => setField("email", e.target.value)}
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? "err-email" : undefined}
        required
      />
      {errors.email && (
        <p id="err-email" className="error" role="alert">
          {errors.email}
        </p>
      )}

      <button type="submit" disabled={Object.keys(errors).length > 0}>
        Make your reservation
      </button>
    </form>
  );
}

export default BookingForm;
