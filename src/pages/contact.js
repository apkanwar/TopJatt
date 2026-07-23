import { useState } from "react";
import PortfolioNav from "@/components/portfolio/PortfolioNav";
import PortfolioFooter from "@/components/portfolio/PortfolioFooter";

export default function Contact() {
  const [status, setStatus] = useState({ type: null, message: "" });
  // Kept from the old website — Web3Forms submission endpoint + access key.
  const accessKey = "2dafccc5-f903-422b-b03c-36183ca73b39";

  async function handleSubmit(event) {
    event.preventDefault();
    const formEl = event.target;
    const formData = new FormData(formEl);

    // Required fields
    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const phone = (formData.get("phone-number") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    // Basic validations
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    // Allow +, digits, spaces, parentheses and dashes; require 10-15 digits overall
    const digitsCount = (phone.match(/\d/g) || []).length;
    const phoneCharsOK = /^[+()\d\s-]+$/.test(phone);
    const phoneOK = phoneCharsOK && digitsCount >= 10 && digitsCount <= 15;

    if (!name || !email || !phone || !message) {
      setStatus({
        type: "error",
        message: "Please fill out all fields (Name, Email, Phone, Message).",
      });
      return;
    }
    if (!emailOK) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    if (!phoneOK) {
      setStatus({
        type: "error",
        message:
          "Please enter a valid phone number (10–15 digits; you can use +, spaces, parentheses, or dashes).",
      });
      return;
    }

    setStatus({ type: "info", message: "Sending…" });

    formData.append("access_key", accessKey);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });

      const data = await response.json();
      if (data.success) {
        setStatus({
          type: "success",
          message: "Thanks! Your message was sent successfully.",
        });
        formEl.reset();
      } else {
        setStatus({
          type: "error",
          message: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  const statusColors = {
    success: { bg: "rgba(34,197,94,.12)", fg: "#16a34a", bd: "rgba(34,197,94,.4)" },
    error: { bg: "rgba(239,68,68,.12)", fg: "#dc2626", bd: "rgba(239,68,68,.4)" },
    info: { bg: "var(--surface-2)", fg: "var(--fg-2)", bd: "var(--border)" },
  };
  const sc = status.type ? statusColors[status.type] : null;

  return (
    <div className="pf-root">
      <PortfolioNav active="contact" />

      <section
        style={{
          maxWidth: 640,
          margin: "0 auto",
          padding: "128px 32px 72px",
        }}
      >
        <div
          style={{
            animation: "pf-fadeUp .75s cubic-bezier(.22,.61,.36,1) .05s both",
          }}
        >
          <h1
            style={{
              margin: 0,
              font: "600 clamp(36px,6vw,60px)/1.02 'Schibsted Grotesk',sans-serif",
              letterSpacing: "-.03em",
              color: "var(--fg)",
              textWrap: "balance",
            }}
          >
            Get in touch
          </h1>
          <p
            style={{
              margin: "18px 0 0",
              font: "400 clamp(16px,2.2vw,19px)/1.6 'Hanken Grotesk',sans-serif",
              color: "var(--fg-2)",
              maxWidth: 460,
              textWrap: "pretty",
            }}
          >
            Have a question, an opportunity, or just want to say hi? Send a
            message and I&apos;ll get back to you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: 40,
            display: "flex",
            flexDirection: "column",
            gap: 20,
            animation: "pf-fadeUp .75s cubic-bezier(.22,.61,.36,1) .18s both",
          }}
        >
          <div>
            <label
              htmlFor="name"
              style={{
                display: "block",
                marginBottom: 8,
                font: "600 13px 'Hanken Grotesk',sans-serif",
                color: "var(--fg)",
              }}
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              className="pf-input"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              style={{
                display: "block",
                marginBottom: 8,
                font: "600 13px 'Hanken Grotesk',sans-serif",
                color: "var(--fg)",
              }}
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              className="pf-input"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="phone-number"
              style={{
                display: "block",
                marginBottom: 8,
                font: "600 13px 'Hanken Grotesk',sans-serif",
                color: "var(--fg)",
              }}
            >
              Phone number
            </label>
            <input
              type="tel"
              name="phone-number"
              id="phone-number"
              required
              pattern="[+()\d\s-]+"
              title="Use 10–15 digits; allowed chars: + ( ) - spaces"
              className="pf-input"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              style={{
                display: "block",
                marginBottom: 8,
                font: "600 13px 'Hanken Grotesk',sans-serif",
                color: "var(--fg)",
              }}
            >
              Message
            </label>
            <textarea
              name="message"
              id="message"
              rows={5}
              required
              className="pf-input"
              placeholder="Write your message…"
              defaultValue={""}
            />
          </div>

          {sc && (
            <div
              aria-live="polite"
              style={{
                borderRadius: 12,
                padding: "12px 14px",
                fontSize: 14,
                fontWeight: 500,
                background: sc.bg,
                color: sc.fg,
                border: `1px solid ${sc.bd}`,
              }}
            >
              {status.message}
            </div>
          )}

          <div>
            <button
              type="submit"
              className="pf-submit"
              disabled={status.type === "info"}
            >
              {status.type === "info" ? "Sending…" : "Send message"}
            </button>
          </div>
        </form>
      </section>

      <PortfolioFooter />
    </div>
  );
}
