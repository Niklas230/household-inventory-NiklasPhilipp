"use client";

import Link from "next/link";
import { useState } from "react";
import { applianceTypes, inputPatterns } from "../../lib/validation";

const emptyForm = {
  first_name: "",
  last_name: "",
  address: "",
  mobile: "",
  email: "",
  eircode: "",
  appliance_type: "",
  brand: "",
  model_number: "",
  serial_number: "",
  purchase_date: "",
  warranty_expiration_date: "",
  cost: "",
};

export default function AddPage() {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState(false);
// update matching form field when user types
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }
// sends form data to the add appliance route
  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setErrors([]);
    setSuccess(false);
//post is used -> a new record is being created 
    const res = await fetch("/api/add-appliance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.message || "Could not add appliance.");
      setErrors(data.errors || []);
      return;
    }

    setMessage(data.message);
    setSuccess(true);
    setForm(emptyForm);
  }

  return (
    <section>
      <h2>Add Appliance</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <h3 className="section-title">User Details</h3>

          <div>
            <label htmlFor="first_name">First Name</label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              required
              maxLength="50"
              pattern={inputPatterns.name}
              value={form.first_name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="last_name">Last Name</label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              required
              maxLength="50"
              pattern={inputPatterns.name}
              value={form.last_name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="address">Address</label>
            <input
              id="address"
              name="address"
              type="text"
              required
              maxLength="120"
              pattern={inputPatterns.address}
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="mobile">Mobile</label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              required
              maxLength="20"
              pattern={inputPatterns.mobile}
              value={form.mobile}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength="100"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="eircode">Eircode</label>
            <input
              id="eircode"
              name="eircode"
              type="text"
              required
              maxLength="10"
              pattern={inputPatterns.eircode}
              value={form.eircode}
              onChange={handleChange}
            />
          </div>

          <h3 className="section-title">Appliance Details</h3>

          <div>
            <label htmlFor="appliance_type">Appliance Type</label>
            <select
              id="appliance_type"
              name="appliance_type"
              required
              value={form.appliance_type}
              onChange={handleChange}
            >
              <option value="">Select type</option>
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
              required
              maxLength="50"
              pattern={inputPatterns.brand}
              value={form.brand}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="model_number">Model Number</label>
            <input
              id="model_number"
              name="model_number"
              type="text"
              required
              maxLength="30"
              pattern={inputPatterns.model}
              value={form.model_number}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="serial_number">Serial Number</label>
            <input
              id="serial_number"
              name="serial_number"
              type="text"
              required
              maxLength="40"
              pattern={inputPatterns.serial}
              value={form.serial_number}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="purchase_date">Purchase Date</label>
            <input
              id="purchase_date"
              name="purchase_date"
              type="date"
              required
              value={form.purchase_date}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="warranty_expiration_date">Warranty Expiration Date</label>
            <input
              id="warranty_expiration_date"
              name="warranty_expiration_date"
              type="date"
              required
              value={form.warranty_expiration_date}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="cost">Cost of Appliance</label>
            <input
              id="cost"
              name="cost"
              type="number"
              step="0.01"
              min="0.01"
              required
              value={form.cost}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit">Add Appliance</button>
      </form>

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