"use client";

import Link from "next/link";
import { useState } from "react";
import { inputPatterns } from "../../lib/validation";

export default function DeletePage() {
  const [serial, setSerial] = useState("");
  const [item, setItem] = useState(null);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState(false);
//finds appli. so the user can confirm before delet
  async function findAppliance(event) {
    event.preventDefault();

    setItem(null);
    setMessage("");
    setErrors([]);
    setSuccess(false);

    const params = new URLSearchParams({ serial_number: serial.trim() });
    const res = await fetch("/api/search-appliance?" + params.toString());
    const data = await res.json();

    if (!res.ok || !data.results || data.results.length === 0) {
      setMessage(data.message || "No matching appliance found!");
      setErrors(data.errors || []);
      return;
    }

    setItem(data.results[0]);
  }

  async function deleteAppliance() {
    setMessage("");
    setErrors([]);
    setSuccess(false);

    const res = await fetch("/api/delete-appliance", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ serial_number: item.serial_number }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.message || "Could not delete appliance.");
      setErrors(data.errors || []);
      return;
    }

    setMessage(data.message);
    setSuccess(true);
    setItem(null);
    setSerial("");
  }

  return (
    <section>
      <h2>Delete Appliance</h2>

      <form onSubmit={findAppliance}>
        <label htmlFor="lookup_serial">Enter Serial Number</label>
        <input
          id="lookup_serial"
          type="text"
          required
          maxLength="40"
          pattern={inputPatterns.serial}
          value={serial}
          onChange={(e) => setSerial(e.target.value)}
        />
        <button type="submit">Find Appliance</button>
      </form>

      {item && (
        <div className="result-box">
          <h3>Confirm Appliance Delete</h3>
          <p className="small-note">Check these details before deleting the record.</p>

          <div className="details-grid">
            <p className="detail-item"><strong>Appliance</strong>{item.appliance_type}</p>
            <p className="detail-item"><strong>Brand</strong>{item.brand}</p>
            <p className="detail-item"><strong>Model</strong>{item.model_number}</p>
            <p className="detail-item"><strong>Serial</strong>{item.serial_number}</p>
            <p className="detail-item"><strong>User</strong>{item.first_name} {item.last_name}</p>
            <p className="detail-item"><strong>Email</strong>{item.email}</p>
          </div>

          <button className="danger" type="button" onClick={deleteAppliance}>
            Confirm Delete
          </button>
        </div>
      )}

      {message && <p className={success ? "message-good" : "message-bad"}>{message}</p>}

      {errors.length > 0 && (
        <ul className="message-bad">
          {errors.map((err) => <li key={err}>{err}</li>)}
        </ul>
      )}

      <div className="back-area">
        <Link className="home-link" href="/">Back to homepage</Link>
      </div>
    </section>
  );
}