import { useState, useMemo } from "react";
import Header from "./components/Header";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import { getAvailableTimes } from "./components/availableTimes";
import "./styles.css";

function App() {
  // Parent owns the selected date AND the derived available times
  const [date, setDate] = useState("");
  const availableTimes = useMemo(() => getAvailableTimes(date), [date]);

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <h1>Little Lemon</h1>
          <p>Chicago</p>
          <p>
            A family-owned Mediterranean restaurant focused on traditional recipes
            served with a modern twist.
          </p>
        </section>

        <section className="highlights">
          <h2>This week&apos;s specials</h2>
          <p>Hand-crafted dishes made fresh every day.</p>
        </section>

        <section id="booking" className="booking">
          <h2>Reserve a table</h2>
          <BookingForm
            date={date}
            onDateChange={setDate}
            availableTimes={availableTimes}
          />
        </section>

        <section className="about">
          <h2>Little Lemon</h2>
          <p>
            Little Lemon is a Mediterranean restaurant in Chicago owned by two
            brothers, Adrian and Mario.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
