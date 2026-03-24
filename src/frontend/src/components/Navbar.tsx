import { Link, useRouter } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const services = [
  { label: "Drone Survey & Mapping", href: "/services#drone" },
  { label: "Topographic Surveys", href: "/services#topo" },
  { label: "GIS Mapping", href: "/services#gis" },
  { label: "Contour Mapping", href: "/services#contour" },
  { label: "Land & Infrastructure Survey", href: "/services#land" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Technology", href: "/technology" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lg" : ""
      }`}
      style={{ background: "oklch(0.22 0.056 215)" }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0"
            data-ocid="nav.link"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: "oklch(0.73 0.17 55)" }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                fill="none"
                className="w-6 h-6"
              >
                <path
                  d="M18 4C10.268 4 4 10.268 4 18C4 25.732 10.268 32 18 32C25.732 32 32 25.732 32 18C32 10.268 25.732 4 18 4ZM18 8C23.523 8 28 12.477 28 18C28 23.523 23.523 28 18 28C12.477 28 8 23.523 8 18C8 12.477 12.477 8 18 8Z"
                  fill="white"
                />
                <path d="M18 12L22 20H14L18 12Z" fill="white" />
                <circle cx="18" cy="22" r="2" fill="white" />
              </svg>
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-tight">
                Omega Terrain
              </div>
              <div className="text-white/70 text-xs leading-tight">
                Mapping Pvt. Ltd.
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.label === "Home" ? (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === link.href
                      ? "text-accent"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ) : link.label === "Contact Us" ? (
                <Link
                  key={link.href}
                  to={link.href as "/contact"}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === link.href
                      ? "text-accent"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ) : link.label === "About" ? (
                <Link
                  key={link.href}
                  to="/about"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === link.href
                      ? "text-accent"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ) : link.label === "Projects" ? (
                <Link
                  key={link.href}
                  to="/projects"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === link.href
                      ? "text-accent"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ) : link.label === "Technology" ? (
                <Link
                  key={link.href}
                  to="/technology"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === link.href
                      ? "text-accent"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ) : link.label === "Blog" ? (
                <Link
                  key={link.href}
                  to="/blog"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === link.href
                      ? "text-accent"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ) : null,
            )}
            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                to="/services"
                className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPath === "/services"
                    ? "text-accent"
                    : "text-white/90 hover:text-white"
                }`}
                data-ocid="nav.link"
              >
                Services <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              {servicesOpen && (
                <div
                  className="absolute top-full left-0 w-56 rounded-xl shadow-xl border border-border/20 py-2 z-50"
                  style={{ background: "oklch(0.22 0.056 215)" }}
                >
                  {services.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      className="block px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link to="/contact" data-ocid="nav.primary_button">
              <button
                type="button"
                className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: "oklch(0.73 0.17 55)" }}
              >
                Request Quote
              </button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden pb-4 border-t border-white/10 mt-1">
            <div className="flex flex-col gap-1 pt-3">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 text-white/90 hover:text-white text-sm"
                data-ocid="nav.link"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 text-white/90 hover:text-white text-sm"
                data-ocid="nav.link"
              >
                About
              </Link>
              <Link
                to="/services"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 text-white/90 hover:text-white text-sm"
                data-ocid="nav.link"
              >
                Services
              </Link>
              <Link
                to="/projects"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 text-white/90 hover:text-white text-sm"
                data-ocid="nav.link"
              >
                Projects
              </Link>
              <Link
                to="/technology"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 text-white/90 hover:text-white text-sm"
                data-ocid="nav.link"
              >
                Technology
              </Link>
              <Link
                to="/blog"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 text-white/90 hover:text-white text-sm"
                data-ocid="nav.link"
              >
                Blog
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 text-white/90 hover:text-white text-sm"
                data-ocid="nav.link"
              >
                Contact
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 mx-3 py-2 text-center text-white rounded-lg text-sm font-semibold"
                style={{ background: "oklch(0.73 0.17 55)" }}
                data-ocid="nav.primary_button"
              >
                Request Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
