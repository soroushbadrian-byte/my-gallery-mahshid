import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaInstagram, FaTelegram, FaWhatsapp } from "react-icons/fa";

const links = [
  { to: "/", label: "Home", num: "01" },
  { to: "/about", label: "About", num: "02" },
  { to: "/gallery", label: "Gallery", num: "03" },
  { to: "/services", label: "Services", num: "04" },
];

export default function AppNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const goToContact = () => {
    setOpen(false);
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      <header className={`nav-wrap ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="nav-pill">
          <Link to="/" className="nav-logo" onClick={() => setOpen(false)}>
           Mahshid Studio<span className="dot">.</span>
          </Link>

          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === "/"} className="nav-item">
                  <span className="nav-num">{l.num}</span>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button className="nav-cta" onClick={goToContact}>
            Book a Session
          </button>

          <button
            className={`burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span></span>
            <span></span>
          </button>
        </nav>
      </header>

      <div className={`mobile-menu ${open ? "is-open" : ""}`}>
        <ul>
          {links.map((l, i) => (
            <li key={l.to} style={{ transitionDelay: `${0.1 + i * 0.07}s` }}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
              >
                <small>{l.num}</small>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mobile-social">
          <a href="https://www.instagram.com/mahbdr.photo?jplx=aDZqY3A4MWt4M2U1" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://wa.me/989361270638" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          <a href="https://t.me/@mahbdr" target="_blank" rel="noreferrer" aria-label="Telegram"><FaTelegram /></a>
        </div>
      </div>
    </>
  );
}