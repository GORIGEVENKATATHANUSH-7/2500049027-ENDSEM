import React, { useState } from "react";

const flights = [
  {
    airline: "IndiGo",
    flightNo: "6E 204",
    departure: "08:00",
    arrival: "10:10",
    duration: "2h 10m",
    price: 4599,
  },
  {
    airline: "Air India",
    flightNo: "AI 601",
    departure: "11:30",
    arrival: "13:45",
    duration: "2h 15m",
    price: 5250,
  },
  {
    airline: "Akasa Air",
    flightNo: "QP 1420",
    departure: "16:20",
    arrival: "18:25",
    duration: "2h 05m",
    price: 3899,
  },
];

function FlightCard({ flight, selected, onSelect }) {
  return (
    <article className="flight-card">
      <div>
        <h2>{flight.airline}</h2>
        <p>{flight.flightNo}</p>
      </div>

      <div className="time">
        <strong>{flight.departure}</strong>
        <span>DEL</span>
      </div>

      <div className="duration">
        <span>{flight.duration}</span>
        <hr />
        <span>Non-stop</span>
      </div>

      <div className="time">
        <strong>{flight.arrival}</strong>
        <span>BOM</span>
      </div>

      <div className="fare">
        <strong>₹{flight.price.toLocaleString("en-IN")}</strong>
        <span>per person</span>
      </div>

      <button onClick={onSelect}>
        {selected ? "Selected" : "Select"}
      </button>
    </article>
  );
}

function App() {
  const [selectedFlight, setSelectedFlight] = useState("");

  return (
    <main className="container">
      <h1>Flight Booking</h1>
      <p className="route">Delhi (DEL) → Mumbai (BOM)</p>
      <p className="date">Tuesday, 15 December · 1 passenger</p>

      <h2>Available Flights</h2>
      {flights.map((flight) => (
        <FlightCard
          key={flight.flightNo}
          flight={flight}
          selected={selectedFlight === flight.flightNo}
          onSelect={() => setSelectedFlight(flight.flightNo)}
        />
      ))}
    </main>
  );
}

export default App;
