import React from "react";
import { Link } from "react-router-dom";

function SuperNavbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="fixed inset-x-1 top-0 z-50" >
      <nav className="mx-auto mt-4 max-w-6xl px-4">
        <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 shadow-lg backdrop-blur-xl border border-white/20">

          {/* Logo */}
          <Link to="/" className="text-xl font-semibold text-white">
            🔱 माँ भवानी एंटरप्राइजेज 🔱
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/index" className="text-white/80 hover:text-white">
              Home
            </Link>
            <Link to="/about" className="text-white/80 hover:text-white">
              About
            </Link>
          </div>

          {/* Mobile button */}
          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden mt-2 bg-white/10 rounded-xl p-3">
            <Link
              to="/"
              className="block text-white py-2"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block text-white py-2"
              onClick={() => setOpen(false)}
            >
              About
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default SuperNavbar;
