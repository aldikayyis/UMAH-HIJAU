"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/app/lib/data";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [compact,  setCompact]  = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: compact ? "1rem 3.5rem" : "2rem 3.5rem",
      background: compact ? "rgba(26,26,20,0.94)" : "transparent",
      backdropFilter: compact ? "blur(18px)" : "none",
      borderBottom: compact ? "0.5px solid rgba(201,166,90,0.14)" : "none",
      transition: "all 0.4s ease",
    }}>
      {/* Logo */}
      <Link href="/" style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: "1.35rem", fontWeight: 400,
        letterSpacing: "0.18em", textTransform: "uppercase",
        color: "#ffffff", textDecoration: "none",
      }}>
        Umah <span style={{ color: "#c9a65a" }}>Hijau</span>
      </Link>

      {/* Desktop links */}
      <ul style={{ display: "flex", gap: "2.8rem", listStyle: "none", margin: 0, padding: 0 }}
        className="hidden md:flex">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} style={{
              color: "rgba(255,255,255,0.65)", textDecoration: "none",
              fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase",
              fontWeight: 400, transition: "color 0.25s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: "1.4rem" }}>
        <button
          onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
          style={{
            background: "transparent", border: "0.5px solid rgba(255,255,255,0.45)",
            color: "#ffffff", padding: "0.6rem 1.6rem",
            fontFamily: "'Jost', sans-serif", fontSize: "0.68rem",
            letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer",
            transition: "background 0.25s, border-color 0.25s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#c9a65a"; (e.currentTarget as HTMLElement).style.borderColor = "#c9a65a"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.45)"; }}
          className="hidden md:block"
        >
          Reserve Now
        </button>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", display: "flex" }}
          className="md:hidden"
        >
          {menuOpen ? <X size={22} color="rgba(255,255,255,0.8)" /> : <Menu size={22} color="rgba(255,255,255,0.8)" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0,
          background: "rgba(26,26,20,0.97)", backdropFilter: "blur(16px)",
          borderTop: "0.5px solid rgba(201,166,90,0.1)",
        }}>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block", padding: "1rem 1.5rem",
                color: "rgba(255,255,255,0.65)", textDecoration: "none",
                fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase",
                borderBottom: "0.5px solid rgba(255,255,255,0.05)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ padding: "1.5rem" }}>
            <button
              onClick={() => { setMenuOpen(false); document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{
                width: "100%", background: "#b86a3c", border: "none", color: "#fff",
                padding: "0.9rem", fontFamily: "'Jost', sans-serif",
                fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer",
              }}
            >
              Reserve Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
