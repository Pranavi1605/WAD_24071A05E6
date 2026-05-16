import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import courierImg from '../assets/courier.jpg'
import Footer from '../components/Footer'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.email.endsWith('@gmail.com')) {
      navigate('/home')
    } else {
      setError('Please enter a valid Gmail address (e.g. yourname@gmail.com)')
    }
  }

  return (
    <>
      <div className="login-page" style={{ backgroundImage: `url(${courierImg})` }}>
        <div className="login-box">
          <div className="logo-img" style={{ textAlign: 'center', fontSize: '3rem' }}>📦</div>
          <h2>CourierPro Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            {error && <p className="error-msg">{error}</p>}
            <button type="submit" className="btn" style={{ width: '100%', marginTop: '0.5rem' }}>
              Login
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  )
}
