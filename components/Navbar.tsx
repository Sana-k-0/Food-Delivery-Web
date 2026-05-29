"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-brand">
          Food Bank
        </Link>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar-collapse ${menuOpen ? "open" : ""}`}>
          <ul className="nav-links">
            <li>
              <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
            </li>
            <li>
              <Link href="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
            </li>
            <li>
              <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
            </li>
          </ul>

          <div className="nav-buttons">
            <Link href="/login" className="btn-login" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link href="/signup" className="btn-signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
