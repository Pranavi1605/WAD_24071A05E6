import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Payment() {
  const [form, setForm] = useState({ trackingId: '', cardName: '', cardNumber: '', expiry: '', cvv: '' })
  const [success, setSuccess] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess(`Payment successful for ${form.trackingId.toUpperCase()}! Transaction ID: TXN${Date.now()}`)
  }

  return (
    <>
      <Navbar />
      <div className="page">
        <h1>Payment</h1>
        <div className="card">
          {!success ? (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Tracking / Booking ID</label>
                <input value={form.trackingId} onChange={update('trackingId')} placeholder="e.g. CP123456" required />
              </div>
              <div className="payment-summary">
                <p><strong>Service:</strong> Parcel Delivery</p>
                <p><strong>Amount:</strong> ₹ 250.00</p>
                <p><strong>Tax (18% GST):</strong> ₹ 45.00</p>
                <p><strong>Total:</strong> ₹ 295.00</p>
              </div>
              <div className="form-group">
                <label>Cardholder Name</label>
                <input value={form.cardName} onChange={update('cardName')} placeholder="Name on card" required />
              </div>
              <div className="form-group">
                <label>Card Number</label>
                <input
                  value={form.cardNumber}
                  onChange={update('cardNumber')}
                  placeholder="XXXX XXXX XXXX XXXX"
                  maxLength={19}
                  required
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input value={form.expiry} onChange={update('expiry')} placeholder="MM/YY" maxLength={5} required />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="password" value={form.cvv} onChange={update('cvv')} placeholder="***" maxLength={3} required />
                </div>
              </div>
              <button type="submit" className="btn btn-success">Pay ₹ 295.00</button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem' }}>✅</div>
              <p className="success-msg" style={{ fontSize: '1.1rem' }}>{success}</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
