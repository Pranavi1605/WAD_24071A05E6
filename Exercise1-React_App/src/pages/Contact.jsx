import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [success, setSuccess] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess('Thank you! Your message has been sent. We will get back to you within 24 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <Navbar />
      <div className="page">
        <h1>Contact Us</h1>
        <div className="card">
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Your Name</label>
                <input value={form.name} onChange={update('name')} placeholder="Full name" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={form.email} onChange={update('email')} placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input value={form.subject} onChange={update('subject')} placeholder="How can we help?" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows={5} value={form.message} onChange={update('message')} placeholder="Describe your issue or query..." required />
            </div>
            <button type="submit" className="btn">Send Message</button>
            {success && <p className="success-msg">{success}</p>}
          </form>
        </div>

        <div className="contact-info">
          <div className="contact-info-item">
            <h3>📍 Address</h3>
            <p>123 Courier Lane, Logistics Park,<br />Mumbai, Maharashtra 400001</p>
          </div>
          <div className="contact-info-item">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
            <p>Mon–Sat: 9 AM – 6 PM</p>
          </div>
          <div className="contact-info-item">
            <h3>✉️ Email</h3>
            <p>support@courierpro.in</p>
            <p>Response within 24 hours</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
