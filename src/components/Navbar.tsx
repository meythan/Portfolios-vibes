import { useState } from "react";

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    width: "100%",
    position: "relative" as const,
  },
  logo: {
    fontSize: "24px",
    fontWeight: "bold",
  },
  navLinks: {
    display: "flex",
    gap: "25px",
  },
  menuButton: {
    padding: "8px 12px",
    cursor: "pointer",
    display: "none",
  },
  mobileMenu: {
    position: "absolute" as const,
    top: "70px",
    right: "40px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
    background: "#111",
    padding: "15px",
    borderRadius: "8px",
  },
};

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>HEINKEL SATRIA</div>

      {/* Desktop Menu */}
      <div className="desktop-menu" style={styles.navLinks}>
        <a href="#about">ABOUT</a>
        <a href="#skills">SKILLS</a>
        <a href="#projects">PROJECTS</a>
        <a href="#contact">CONTACT</a>
      </div>

      {/* Button (Mobile) */}
      <button
        className="menu-btn"
        style={styles.menuButton}
        onClick={() => setOpen(!open)}
      >
        Menu
      </button>

      {/* Dropdown Mobile */}
      {open && (
        <div style={styles.mobileMenu}>
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#contact">CONTACT</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;