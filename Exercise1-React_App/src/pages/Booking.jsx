import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'
import { addBooking } from '../store/bookingStore'
export default function Booking() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    senderName: '', senderAddress: '', receiverName: '',
    receiverAddress: '', weight: '', type: 'Standard', description: ''
  })
  const [bookedId, setBookedId] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trackingId = 'CP' + Math.floor(100000 + Math.random() * 900000)
    addBooking(trackingId, {
      senderName: form.senderName,
      senderAddress: form.senderAddress,
      receiverName: form.receiverName,
      receiverAddress: form.receiverAddress,
      weight: form.weight + ' kg',
      type: form.type,
      description: form.description,
      status: 'Booked'
    })
    setBookedId(trackingId)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(bookedId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <>
      <Navbar />
      <div className="page">
        <h1>Book a Parcel</h1>
        <div className="card">
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Sender Name</label>
                <input value={form.senderName} onChange={update('senderName')} placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label>Sender Address</label>
                <input value={form.senderAddress} onChange={update('senderAddress')} placeholder="Pickup address" required />
              </div>
              <div className="form-group">
                <label>Receiver Name</label>
                <input value={form.receiverName} onChange={update('receiverName')} placeholder="Receiver's name" required />
              </div>
              <div className="form-group">
                <label>Receiver Address</label>
                <input value={form.receiverAddress} onChange={update('receiverAddress')} placeholder="Delivery address" required />
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input type="number" min="0.1" step="0.1" value={form.weight} onChange={update('weight')} placeholder="e.g. 2.5" required />
              </div>
              <div className="form-group">
                <label>Parcel Type</label>
                <select value={form.type} onChange={update('type')}>
                  <option>Standard</option>
                  <option>Express</option>
                  <option>Fragile</option>
                  <option>Document</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description (optional)</label>
              <textarea rows={3} value={form.description} onChange={update('description')} placeholder="Parcel contents..." />
            </div>
            <button type="submit" className="btn">Confirm Booking</button>
            {bookedId && (
              <div style={{ marginTop: '1.2rem', background: '#e8f5e9', border: '2px solid #2e7d32', borderRadius: '8px', padding: '1rem' }}>
                <p style={{ color: '#2e7d32', fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>✅ Parcel Booked Successfully!</p>
                <p style={{ marginBottom: '0.6rem', color: '#333' }}>Your Tracking ID — save it to track your parcel:</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1a237e', letterSpacing: '2px', background: '#fff', padding: '8px 18px', borderRadius: '6px', border: '2px dashed #1a237e' }}>{bookedId}</span>
                  <button type="button" className="btn" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={handleCopy}>
                    {copied ? '✅ Copied!' : '📋 Copy'}
                  </button>
                </div>
                <button type="button" className="btn btn-success" style={{ marginTop: '1rem' }} onClick={() => navigate('/tracking')}>
                  Go to Track Parcel →
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
      <Footer />
    </>
  )
}
