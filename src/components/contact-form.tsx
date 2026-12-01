"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent(`School enquiry: ${data.get("subject")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:info@phnomkravanhschool.edu.kh?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span className="success-icon">✓</span>
        <h3>Thank you for reaching out.</h3>
        <p>Your email app should open with your message addressed to the school. If it doesn’t, write to <a href="mailto:info@phnomkravanhschool.edu.kh">info@phnomkravanhschool.edu.kh</a>.</p>
        <button className="text-button" type="button" onClick={() => setSent(false)}>Send another message <span>→</span></button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Your name<input name="name" autoComplete="name" required minLength={2} placeholder="How should we address you?" /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
      </div>
      <label>What can we help with?
        <select name="subject" required defaultValue="">
          <option value="" disabled>Select a topic</option>
          <option>Admissions and enrolment</option>
          <option>School information</option>
          <option>Partnerships and community</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Your message<textarea name="message" rows={5} required minLength={10} placeholder="Write a little about how we can help..." /></label>
      <button className="button button-green form-submit" type="submit">Send your message <span aria-hidden="true">↗</span></button>
      <p className="form-note">Your details will only be used to respond to your enquiry.</p>
    </form>
  );
}
