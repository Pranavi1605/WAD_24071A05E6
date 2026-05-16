import { NavLink, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <div className="navbar">
      <NavLink to="/home" className="brand">📦 CourierPro</NavLink>
      <nav>
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/booking">Book Parcel</NavLink>
        <NavLink to="/tracking">Track</NavLink>
        <NavLink to="/payment">Payment</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <button className="logout-btn" onClick={() => navigate('/')}>Logout</button>
    </div>
  )
}
