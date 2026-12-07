import { useState } from "react";
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); setForm({ name: "", email: "", message: "" }); };
  return (
    <section className="page-container">
      <h1>Contact Us</h1>
      <p className="subtitle">Send us your feedback or questions.</p>
      {sent && <div className="status-box success">Thank you! Your message has been sent.</div>}
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group"><label htmlFor="contact-name">Full Name</label><input id="contact-name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div className="form-group"><label htmlFor="contact-email">Email Address</label><input id="contact-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div className="form-group"><label htmlFor="contact-message">Message</label><textarea id="contact-message" rows="5" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
        <button type="submit" className="submit-btn">Send Message</button>
      </form>
    </section>
  );
}
