"use client";

import Link from "next/link";
import { useState } from "react";
import { applianceTypes, inputPatterns } from "../../lib/validation";

const emptySearch = {
  serial_number: "",
  appliance_type: "",
  brand: "",
  model_number: "",
};

function DetailCard({ item }) {
  return (
    <div className="result-box">
      <h3>{item.appliance_type} - {item.brand}</h3>

      <div className="details-grid">
        <p className="detail-item"><strong>Serial Number</strong>{item.serial_number}</p>
        <p className="detail-item"><strong>Model Number</strong>{item.model_number}</p>
        <p className="detail-item"><strong>Purchase Date</strong>{item.purchase_date}</p>
        <p className="detail-item"><strong>Warranty Expiry</strong>{item.warranty_expiration_date}</p>
        <p className="detail-item"><strong>Cost</strong>{item.cost}</p>
        <p className="detail-item"><strong>Registered User</strong>{item.first_name} {item.last_name}</p>
        <p className="detail-item"><strong>Email</strong>{item.email}</p>
        <p className="detail-item"><strong>Mobile</strong>{item.mobile}</p>
        <p className="detail-item"><strong>Address</strong>{item.address}</p>
        <p className="detail-item"><strong>Eircode</strong>{item.eircode}</p>
      </div>
    </div>
  );
}

export default function SearchPage() {
  const [search, setSearch] = useState(emptySearch);
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState([]);

  function handleChange(event) {
    setSearch({ ...search, [event.target.name]: event.target.value });
  }

  async function handleSearch(event) {
    event.preventDefault();

    setResults([]);
    setMessage("");
    setErrors([]);

    const params = new URLSearchParams();

    Object.entries(search).forEach(([key, value]) => {
      if (value.trim() !== "") {
        params.append(key, value.trim());
      }
    });

    const res = await fetch("/api/search-appliance?" + params.toString());
    const data = await res.json();

    if (!res.ok) {
      setMessage(data.message || "No matching appliance found!");
      setErrors(data.errors || []);
      return;
    }

    setResults(data.results || []);
    setMessage(data.results.length + " matching appliance record(s) found.");
  }

  return (
    <section>
      <h2>Search Appliance</h2>

      <form onSubmit={handleSearch}>
        <p className="small-note">
          Enter a serial number, or use the optional fields for a flexible search.
        </p>

        <div className="form-grid">
          <div>
            <label htmlFor="serial_number">Serial Number</label>
            <input
              id="serial_number"
              name="serial_number"
              type="text"
              maxLength="40"
              pattern={inputPatterns.serial}
              value={search.serial_number}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="appliance_type">Appliance Type</label>
            <select
              id="appliance_type"
              name="appliance_type"
              value={search.appliance_type}
              onChange={handleChange}
            >
              <option value="">Any type</option>
              {applianceTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="brand">Brand</label>
            <input
              id="brand"
              name="brand"
              type="text"
              maxLength="50"
              pattern="[A-Za-z0-9 .'-]{1,50}"
              value={search.brand}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="model_number">Model Number</label>
            <input
              id="model_number"
              name="model_number"
              type="text"
              maxLength="30"
              pattern="[A-Za-z0-9-]{1,30}"
              value={search.model_number}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit">Search</button>
      </form>

      {message && <p className={results.length ? "message-good" : "message-bad"}>{message}</p>}

      {errors.length > 0 && (
        <ul className="message-bad">
          {errors.map((err) => <li key={err}>{err}</li>)}
        </ul>
      )}

      {results.map((item) => (
        <DetailCard key={item.appliance_id} item={item} />
      ))}

      <div className="back-area">
        <Link className="home-link" href="/">Back to homepage</Link>
      </div>
    </section>
  );
}