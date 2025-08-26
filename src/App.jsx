import React, { useState } from "react";

export default function App() {
  const [tables, setTables] = useState([
    { id: 1, seats: 2, reserved: false },
    { id: 2, seats: 4, reserved: false },
    { id: 3, seats: 6, reserved: false },
    { id: 4, seats: 2, reserved: false },
    { id: 5, seats: 3, reserved: false },

  ]);

  const [queue, setQueue] = useState(0);

  const reserveTable = (id) => {
    setTables((prev) =>
      prev.map((table) =>
        table.id === id && !table.reserved
          ? { ...table, reserved: true }
          : table
      )
    );
    setQueue((q) => q + 1);
  };

  return (
    <div className="container">
      <h1>Restaurant Table Reservation</h1>

      <div className="tables">
        <h2>Available Tables</h2>
        {tables.map((table) => (
          <div key={table.id} className="table-card">
            <span>Table {table.id} — {table.seats} seats</span>
            <button
              disabled={table.reserved}
              onClick={() => reserveTable(table.id)}
            >
              {table.reserved ? "Reserved" : "Reserve"}
            </button>
          </div>
        ))}
      </div>

      <div className="queue">
        <h2>Live Queue</h2>
        <p>Currently Reserved: {queue}</p>
      </div>
    </div>
  );
}