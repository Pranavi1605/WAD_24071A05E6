import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { bookedParcels, lastTrackingId } from '../store/bookingStore'

const statusColor = { 'Delivered': '#2e7d32', 'In Transit': '#1565c0', 'Out for Delivery': '#e65100', 'Booked': '#6a1b9a' }

function ParcelCard({ id, data }) {
  return (
    <div className="tracking-result" style={{ marginBottom: '1rem' }}>
      <p><strong>Tracking ID:</strong> <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1a237e', letterSpacing: '1px' }}>{id}</span></p>
      <p><strong>Sender:</strong> {data.senderName} — {data.senderAddress}</p>
      <p><strong>Receiver:</strong> {data.receiverName} — {data.receiverAddress}</p>
      <p><strong>Type:</strong> {data.type} | <strong>Weight:</strong> {data.weight}</p>
      <p><strong>Status:</strong> <span style={{ color: statusColor[data.status] || '#333', fontWeight: 700 }}>{data.status}</span></p>
      {data.description && <p><strong>Description:</strong> {data.description}</p>}
      <p style={{
        marginTop: '1rem',
        background: '#1a237e',
        color: '#fff',
        padding: '10px 14px',
        borderRadius: '6px',
        fontWeight: 600,
        fontSize: '1rem'
      }}>
        🚚 Your parcel will be delivered to {data.receiverName} at {data.receiverAddress}. Thank you for choosing CourierPro!
      </p>
    </div>
  )
}

export default function Tracking() {
  const [trackingId, setTrackingId] = useState('')
  const [searched, setSearched] = useState(null)
  const [error, setError] = useState('')
  const [myParcels, setMyParcels] = useState({})

  useEffect(() => {
    setMyParcels({ ...bookedParcels })
    if (lastTrackingId) setTrackingId(lastTrackingId)
  }, [])

  const handleTrack = (e) => {
    e.preventDefault()
    const id = trackingId.toUpperCase()
    const data = bookedParcels[id]
    if (data) {
      setSearched({ id, data })
      setError('')
    } else {
      setSearched(null)
      setError('No parcel found with this tracking ID.')
    }
  }

  const bookedList = Object.entries(myParcels)

  return (
    <>
      <Navbar />
      <div className="page">
        <h1>Track Your Parcel</h1>

        {/* Search by ID */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <form onSubmit={handleTrack} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label>Enter Tracking ID</label>
              <input
                value={trackingId}
                onChange={e => setTrackingId(e.target.value)}
                placeholder="e.g. CP123456"
                required
              />
            </div>
            <button type="submit" className="btn">Track</button>
          </form>
          {error && <p className="error-msg" style={{ marginTop: '1rem' }}>{error}</p>}
          {searched && <div style={{ marginTop: '1.2rem' }}><ParcelCard id={searched.id} data={searched.data} /></div>}
        </div>

        {/* All booked parcels */}
        {bookedList.length > 0 && (
          <div className="card">
            <h2 style={{ color: '#1a237e', marginBottom: '1rem', fontSize: '1.2rem' }}>📦 Your Booked Parcels</h2>
            {bookedList.map(([id, data]) => (
              <ParcelCard key={id} id={id} data={data} />
            ))}
          </div>
        )}

        {bookedList.length === 0 && !searched && (
          <div className="card" style={{ textAlign: 'center', color: '#888', padding: '2rem' }}>
            <p style={{ fontSize: '2rem' }}>📭</p>
            <p>No parcels booked yet. <a href="/booking" style={{ color: '#1a237e' }}>Book a parcel</a> to see it here.</p>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}
