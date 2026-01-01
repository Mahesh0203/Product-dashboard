import { useState } from "react";
import { Link } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { AiOutlineHeart, AiOutlineUser, AiOutlineHome } from "react-icons/ai";

export default function Navbar() {
  const [activeItem, setActiveItem] = useState("home"); 

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <MdDashboard size={25} />
        <span>Product Dashboard</span>
      </Link>

      {/* Navbar Menu */}
      <div className="navbar-menu">
        <Link
          to="/"
          className={`menu-item ${activeItem === "home" ? "active" : ""}`}
          onClick={() => setActiveItem("home")}
        >
          <AiOutlineHome size={20} />
          <span>Home</span>
        </Link>

        <Link
          to="/favorites"
          className={`menu-item ${activeItem === "favorites" ? "active" : ""}`}
          onClick={() => setActiveItem("favorites")}
        >
          <AiOutlineHeart size={20} />
          <span>Favorites</span>
        </Link>

        <Link
          to="/profile"
          className={`menu-item ${activeItem === "profile" ? "active" : ""}`}
          onClick={() => setActiveItem("profile")}
        >
          <AiOutlineUser size={20} />
          <span>Profile</span>
        </Link>
      </div>
    </nav>
  );
}
