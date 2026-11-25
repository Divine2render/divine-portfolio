"use client";

import { useRef, useState, type FormEvent } from "react";
import { FaArrowRight } from "react-icons/fa";

export default function BookingForm() {
  const [type, setType] = useState("E-commerce store");
  const [budget, setBudget] = useState("Within 2 weeks");
  const [otherDetails, setOtherDetails] = useState("");
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const otherRef = useRef<HTMLTextAreaElement>(null);

  const isOther = type === "Something else";

  const handleType = (value: string) => {
    setType(value);
    if (value === "Something else") setTimeout(() => otherRef.current?.focus(), 0);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, type, timing: budget, otherDetails, note }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be sent.");

      const successMessage = "Thanks! Your project brief has been sent. I’ll be in touch soon.";
      setStatus(successMessage);
      window.alert(successMessage);
      setName("");
      setEmail("");
      setNote("");
      setOtherDetails("");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setStatus(errorMessage);
      window.alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldStyle = {
    width: "100%",
    minHeight: "48px",
    padding: "12px 14px",
    border: "1px solid #d1ccc1",
    borderRadius: "10px",
    font: "400 16px Plus Jakarta Sans, sans-serif",
    color: "#1d2520",
  };

  return (
    <div className="booking-form-card" style={{ flex: "1 1 420px", minWidth: "0", background: "#FFFFFF", color: "#1d2520", borderRadius: "20px", padding: "32px" }}>
      <h3 style={{ margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "24px" }} id="booking-form" tabIndex={-1}>
        Book me
      </h3>
      <p style={{ margin: "6px 0 0", color: "#5A6880", fontSize: "15px" }}>
        Tell me a little about your project and I’ll get back to you by email.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="booking-contact-fields">
          <div>
            <label htmlFor="booking-name" style={{ display: "block", margin: "24px 0 10px", fontSize: "14px", fontWeight: "600" }}>Your name</label>
            <input id="booking-name" name="name" autoComplete="name" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} style={fieldStyle} />
          </div>
          <div>
            <label htmlFor="booking-email" style={{ display: "block", margin: "24px 0 10px", fontSize: "14px", fontWeight: "600" }}>Email address</label>
            <input id="booking-email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} style={fieldStyle} />
          </div>
        </div>

        <p id="type-label" style={{ margin: "24px 0 10px", fontSize: "14px", fontWeight: "600" }}>What are you building?</p>
        <div role="group" aria-labelledby="type-label" className="booking-options">
          {["E-commerce store", "AI web app / chatbot", "Landing page", "Booking system", "Membership portal", "Speed audit", "Something else"].map((option) => (
            <button key={option} type="button" id={option === "Something else" ? "other-type-button" : undefined} aria-pressed={type === option} aria-expanded={option === "Something else" ? isOther : undefined} aria-controls={option === "Something else" ? "other-project" : undefined} className="chip chip-type" onClick={() => handleType(option)}>{option}</button>
          ))}
        </div>
        <div id="other-project" hidden={!isOther}>
          <label htmlFor="other-details" style={{ display: "block", margin: "20px 0 10px", fontWeight: "600" }}>What else do you need help with?</label>
          <textarea id="other-details" ref={otherRef} value={otherDetails} onChange={(e) => setOtherDetails(e.target.value)} rows={3} maxLength={1000} placeholder="Describe one or more services, ideas or requests." style={{ ...fieldStyle, resize: "vertical" }} />
        </div>

        <p id="when-label" style={{ margin: "24px 0 10px", fontSize: "14px", fontWeight: "600" }}>When do you need it?</p>
        <div role="group" aria-labelledby="when-label" className="booking-options booking-options-timing">
          {["Within 24–48 hours", "Within 2 weeks", "Within a month", "Flexible"].map((option) => (
            <button key={option} type="button" className="chip chip-budget" aria-pressed={budget === option} onClick={() => setBudget(option)}>{option}</button>
          ))}
        </div>

        <label htmlFor="brief" style={{ display: "block", margin: "24px 0 10px", fontSize: "14px", fontWeight: "600" }}>A line about your project <span style={{ fontWeight: "400", color: "#5A6880" }}>(optional)</span></label>
        <textarea maxLength={1000} id="brief" value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="e.g. Shopify store is slow and stock doesn't match our warehouse" style={{ ...fieldStyle, resize: "vertical" }} />

        <button id="send-brief" type="submit" disabled={isSubmitting} style={{ marginTop: "22px", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", border: 0, borderRadius: "12px", background: "#315947", color: "#FFFFFF", fontWeight: "600", fontSize: "16px", cursor: isSubmitting ? "wait" : "pointer", opacity: isSubmitting ? 0.7 : 1 }}>
          {isSubmitting ? "Sending…" : "Send my brief"}<FaArrowRight size={18} aria-hidden="true" />
        </button>
        <p role="status" aria-live="polite" style={{ margin: "12px 0 0", fontSize: "13px", color: status.startsWith("Thanks") ? "#315947" : "#9b3428", textAlign: "center" }}>{status}</p>
      </form>
      <p style={{ margin: "12px 0 0", fontSize: "13px", color: "#5A6880", textAlign: "center" }}>
        Prefer to talk? Call <a href="tel:+447471400056" style={{ color: "#315947" }}>07471 400056</a>.
      </p>
    </div>
  );
}
