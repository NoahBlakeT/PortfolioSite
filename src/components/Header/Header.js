import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from '../Logo/Logo';
import './Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const { pathname, hash } = useLocation();
  const isHomeSection = (section) => pathname === '/' && hash === section;

  useEffect(() => {
    if (!menuOpen) return;

    const closeOutsideMenu = (event) => {
      if (!menuRef.current?.contains(event.target)) setMenuOpen(false);
    };

    document.addEventListener('pointerdown', closeOutsideMenu);
    return () => document.removeEventListener('pointerdown', closeOutsideMenu);
  }, [menuOpen]);

  const closeMenu = () => {
    if (!menuOpen) return;

    setMenuOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  const handleMenuKey = (event) => {
    if (event.key === 'Escape' && menuOpen) {
      event.preventDefault();
      closeMenu();
    }
  };

  const handleMenuBlur = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <div className="header-menu" ref={menuRef} onKeyDown={handleMenuKey} onBlur={handleMenuBlur}>
          <button
            className="nav-toggle"
            type="button"
            ref={toggleRef}
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-toggle-icon" aria-hidden="true" />
          </button>
          <nav id="primary-navigation" className="nav" data-open={menuOpen} aria-label="Primary">
            <NavLink to="/work" onClick={closeMenu}>Work</NavLink>
            <Link to="/#about" onClick={closeMenu} aria-current={isHomeSection('#about') ? 'location' : undefined}>
              About
            </Link>
            <Link to="/#contact" onClick={closeMenu} aria-current={isHomeSection('#contact') ? 'location' : undefined}>
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
