import React, { useState } from "react";

export default function BookingForm({ price = 0, label = "Confirm Booking", compact = false }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "" });
  const [paid, setPaid] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    alert(
      `Booking submitted!\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nPaid: ${paid}\nPrice: ${price.toLocaleString()} FCFA`
    );
  };

  return (
    <form onSubmit={submit} className="booking-form">
      {!compact && <p style={{ margin: "0 0 8px 0" }}>Price: {price.toLocaleString()} FCFA</p>}
      <input name="name" placeholder="Full name" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="phone" placeholder="Phone (+237...)" onChange={handleChange} required />
      {!compact && <textarea name="note" placeholder="Notes" onChange={handleChange} />}

      <div className="payments" style={{ margin: "8px 0" }}>
        <p style={{ margin: 0 }}>Payment (mock):</p>
        <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
          <button type="button" onClick={() => setPaid(true)}>Pay with MTN Mobile Money</button>
          <button type="button" onClick={() => setPaid(true)}>Pay with Orange Money</button>
        </div>
        <p style={{ marginTop: 6 }}>{paid ? "Payment simulated — marked as paid." : "Not paid yet."}</p>
      </div>

      <button type="submit" className="confirm-btn">{label}</button>
    </form>
  );
}
