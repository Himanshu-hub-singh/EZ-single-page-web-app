import React, { useState } from "react";
import "./ContactForm.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setStatus("⚠️ All fields are required!");
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      setStatus("⚠️ Please enter a valid email address!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data=await response.json();

      if (response.ok && data.message?.toLowerCase().includes("success")) {
      setStatus("✅ Form Submitted");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      // ❌ Something went wrong
      setStatus("❌ Submission failed. Server says: " + (data.message || "Unknown error"));
      console.log("Server response:", data);
      }
    } catch (error) {
      setStatus("⚠️ Network error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-wrapper">
        <h2>Contact Us</h2>
        <p className="lead">Have a question or want to work together? Send a message.</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="row">
            <input
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="row">
            <input
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          <button type="submit" disabled={loading}>{loading ? "Sending..." : "Submit"}</button>
        </form>

        {status && <p className="status-msg" role="status">{status}</p>}
      </div>
    </section>
  );
};

export default ContactForm;
