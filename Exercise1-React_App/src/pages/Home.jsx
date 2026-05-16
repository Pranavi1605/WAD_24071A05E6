import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import heroImg from '../assets/Delivery.png'

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="page">
        <h1>Welcome to CourierPro</h1>
        <div className="home-hero">
          <img src={heroImg} alt="Courier Service" />
          <div>
            <h2>Fast & Reliable Parcel Delivery</h2>
            <p>Book, track, and manage your parcels all in one place. We deliver across the country with real-time tracking and secure payments.</p>
            <Link to="/booking"><button className="btn">Book a Parcel</button></Link>
          </div>
        </div>
        <div className="home-cards">
          <Link to="/booking" className="home-card">
            <div className="icon">📬</div>
            Book Parcel
          </Link>
          <Link to="/tracking" className="home-card">
            <div className="icon">🔍</div>
            Track Parcel
          </Link>
          <Link to="/payment" className="home-card">
            <div className="icon">💳</div>
            Payment
          </Link>
          <Link to="/contact" className="home-card">
            <div className="icon">📞</div>
            Contact Us
          </Link>
        </div>
      </div>
      <Footer />
    </>
  )
}
