import { Link } from 'react-router-dom';
import './Navbar.css';
import {MapPin}  from 'lucide-react'
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img className='logoimage' src="./brewelogo.jpeg"/> 
        <Link to="/" className="logo">BREWE</Link>
        <Link to="/menu" className="nav-link">MENU</Link>
        <Link to="/rewards" className="nav-link">REWARDS</Link>
        <Link to="/gifts" className="nav-link">GIFT CARDS</Link>
      </div>
      
      <div className="nav-right">
        <Link to="/stores" className="store"><MapPin /> Find a store</Link>
        <Link to="/order" className="black">Order now</Link>
      </div>
    </nav>
  );
}

export default Navbar;
