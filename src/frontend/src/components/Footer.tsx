import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer style={{ background: "oklch(0.15 0.04 215)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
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
                <div className="text-white font-bold text-sm">
                  Omega Terrain Mapping
                </div>
                <div className="text-white/60 text-xs">Pvt. Ltd.</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              India's trusted drone survey and geospatial solutions company.
              Delivering precision, speed, and accuracy for government and
              enterprise clients since 2018.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="tel:+917702307433"
                className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" />
                +91 77023 07433
              </a>
              <a
                href="mailto:info@omegaterrainmapping.com"
                className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-accent" />
                info@omegaterrainmapping.com
              </a>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                Vijayawada, Andhra Pradesh, India
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Projects", to: "/projects" },
                { label: "Case Studies", to: "/case-studies" },
                { label: "Certifications", to: "/certifications" },
                { label: "Blog", to: "/blog" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to as "/"}
                    className="flex items-center gap-1.5 text-white/60 hover:text-white text-sm transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 text-accent" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Drone Survey & Mapping",
                "Topographic Surveys",
                "GIS Mapping Services",
                "Contour Mapping",
                "Land & Infrastructure Survey",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="flex items-center gap-1.5 text-white/60 hover:text-white text-sm transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 text-accent" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Connect
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/917702307433"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "#25D366" }}
                >
                  W
                </span>
                WhatsApp Chat
              </a>
            </div>
            <div className="mt-6 p-4 rounded-xl border border-white/10">
              <p className="text-white/80 text-sm font-medium mb-1">
                Get a Free Quote
              </p>
              <p className="text-white/50 text-xs mb-3">
                Response within 24 hours
              </p>
              <Link to="/contact">
                <button
                  type="button"
                  className="w-full py-2 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: "oklch(0.73 0.17 55)" }}
                  data-ocid="footer.primary_button"
                >
                  Contact Now
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs">
            © {year} Omega Terrain Mapping Pvt. Ltd. All rights reserved. | ISO
            9001:2015 | DGCA Approved
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
