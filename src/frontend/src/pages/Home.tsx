import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle,
  ChevronRight,
  Clock,
  Globe,
  Layers,
  MapPin,
  Mountain,
  Navigation,
  Shield,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const stats = [
  { value: "500+", label: "Projects Completed", sub: "Across India" },
  { value: "2,00,000+", label: "Acres Mapped", sub: "High precision" },
  { value: "50+", label: "Enterprise Clients", sub: "Govt & private" },
  { value: "ISO", label: "Standard Outputs", sub: "KML · CAD · GIS · DEM" },
];

const services = [
  {
    icon: <Navigation className="w-6 h-6 text-accent" />,
    title: "Drone Survey & Mapping",
    desc: "High-resolution aerial surveys using RTK-enabled drones for centimeter-level accuracy across large terrains.",
    href: "/services#drone",
  },
  {
    icon: <Mountain className="w-6 h-6 text-accent" />,
    title: "Topographic Surveys",
    desc: "Detailed elevation data and terrain models for infrastructure planning, earthwork estimation, and drainage design.",
    href: "/services#topo",
  },
  {
    icon: <Globe className="w-6 h-6 text-accent" />,
    title: "GIS Mapping Services",
    desc: "Comprehensive Geographic Information System databases for urban planning, land administration, and resource management.",
    href: "/services#gis",
  },
  {
    icon: <Layers className="w-6 h-6 text-accent" />,
    title: "Contour Mapping",
    desc: "Precise contour line generation for civil engineering, flood modelling, and construction site planning.",
    href: "/services#contour",
  },
  {
    icon: <Building2 className="w-6 h-6 text-accent" />,
    title: "Land & Infrastructure Survey",
    desc: "Complete boundary demarcation, corridor surveys, and infrastructure mapping for government and private projects.",
    href: "/services#land",
  },
];

const whyUs = [
  {
    icon: <Zap className="w-6 h-6 text-accent" />,
    title: "10x Faster Delivery",
    desc: "Drone technology completes in days what traditional surveys take months to finish.",
  },
  {
    icon: <Shield className="w-6 h-6 text-accent" />,
    title: "2cm Accuracy",
    desc: "RTK/PPK GPS systems ensure sub-centimeter accuracy validated against GCP benchmarks.",
  },
  {
    icon: <Award className="w-6 h-6 text-accent" />,
    title: "Govt. Certified",
    desc: "ISO Standard certified and DGCA approved operator trusted by APMB, APDACL, and state departments.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-accent" />,
    title: "End-to-End Delivery",
    desc: "From flight planning to final CAD drawings, KML files, and A0/A1 map prints — all under one roof.",
  },
];

// Same projects as the Projects page (top 3 featured)
const projects = [
  {
    title: "APMB Coastal Drone Survey (120 Sq. Km)",
    client: "Andhra Pradesh Maritime Board",
    location: "Nellore District",
    area: "120 Sq. Km",
    category: "Government",
    flagship: true,
    outputs: ["Orthomosaic", "Coastal GIS Layers", "DEM", "Feature Extraction"],
    img: "/assets/generated/project-coastal-drone.dim_800x500.jpg",
  },
  {
    title: "Dagadarthi Airport Survey (1380 Acres)",
    client: "AP Airports Development Corporation",
    location: "Nellore District",
    area: "1380 Acres",
    category: "Government",
    flagship: false,
    outputs: ["DGPS Survey", "Drone Mapping", "Boundary Maps", "GIS Outputs"],
    img: "/assets/generated/project-airport-survey.dim_800x500.jpg",
  },
  {
    title: "Coal Stockpile LiDAR Survey (35 Acres)",
    client: "APGENCO – Dr. NTTPS",
    location: "Dr. Narla Tata Rao Thermal Power Station",
    area: "35 Acres",
    category: "Infrastructure",
    flagship: false,
    outputs: ["LiDAR Point Cloud", "Volume Analysis", "3D Models"],
    img: "/assets/generated/project-lidar-coal.dim_800x500.jpg",
  },
];

const steps = [
  {
    num: "01",
    title: "Project Scoping",
    desc: "Site assessment, requirement gathering, and timeline planning.",
  },
  {
    num: "02",
    title: "Flight Planning",
    desc: "GCP setup, airspace clearance, and mission programming.",
  },
  {
    num: "03",
    title: "Drone Deployment",
    desc: "Systematic aerial data capture with RTK precision.",
  },
  {
    num: "04",
    title: "Data Processing",
    desc: "Photogrammetry, GIS analysis, and QA validation.",
  },
  {
    num: "05",
    title: "Client Delivery",
    desc: "KML, CAD, PDF reports, and A0/A1 maps delivered.",
  },
];

const testimonials = [
  {
    quote:
      "Omega Terrain completed our 120 Sq. Km coastal drone survey for the Andhra Pradesh Maritime Board with outstanding precision. The Orthomosaic and GIS deliverables exceeded all expectations.",
    name: "V. Suresh Kumar",
    designation: "Project Manager, AP Maritime Board",
    rating: 5,
  },
  {
    quote:
      "The DGPS and drone mapping for Dagadarthi Airport was completed on schedule with excellent boundary finalization outputs. Omega Terrain is our go-to geospatial partner.",
    name: "K. Ramana Reddy",
    designation: "Senior Engineer, AP Airports Dev. Corp.",
    rating: 5,
  },
  {
    quote:
      "The LiDAR-based coal stockpile survey at Dr. NTTPS gave us highly accurate volume analysis and 3D models. Omega Terrain delivered a technically superior output with minimal disruption to operations.",
    name: "P. Srinivas Rao",
    designation: "General Manager, APGENCO",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="relative min-h-[520px] flex items-center overflow-hidden"
        style={{ background: "oklch(0.22 0.056 215)" }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-drone-aerial.dim_1400x600.jpg')",
          }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, oklch(0.22 0.056 215) 40%, oklch(0.22 0.056 215 / 0.6) 100%)",
          }}
        />
        {/* Grid decoration */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
              Empowering India's Infrastructure with{" "}
              <span style={{ color: "oklch(0.85 0.14 55)" }}>
                Precision Drone Mapping
              </span>{" "}
              &amp; Geospatial Intelligence
            </h1>
            <p className="text-white/75 text-base lg:text-lg leading-relaxed mb-8">
              Trusted by APMB, APDACL, APGENCO and 50+ enterprise clients across
              India. Sub-centimeter accuracy, 10x faster delivery, and complete
              end-to-end geospatial solutions — from aerial data capture to
              final CAD and KML outputs.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link to="/contact" data-ocid="hero.primary_button">
                <button
                  type="button"
                  className="px-6 py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 inline-flex items-center gap-2"
                  style={{ background: "oklch(0.73 0.17 55)" }}
                >
                  Get Free Quote <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link to="/projects" data-ocid="hero.secondary_button">
                <button
                  type="button"
                  className="px-6 py-3 rounded-lg font-semibold border-2 border-white/40 text-white hover:bg-white/10 transition-all inline-flex items-center gap-2"
                >
                  View Projects <ChevronRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {["500+ Projects", "Govt. Approved", "DGCA Licensed"].map(
                (badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-1.5 text-white/70 text-sm"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-accent" />
                    {badge}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white shadow-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
            {stats.map((stat) => (
              <div key={stat.value} className="py-6 px-6 text-center">
                <div className="text-2xl lg:text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-foreground mt-0.5">
                  {stat.label}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        className="py-20"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
              What We Do
            </p>
            <h2 className="section-title">Our Geospatial Services</h2>
            <p className="section-subtitle max-w-xl">
              End-to-end drone survey and GIS mapping solutions tailored for
              government agencies, real estate, and infrastructure projects
              across India.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <a
                key={svc.title}
                href={svc.href}
                className="bg-white rounded-xl p-6 border border-border shadow-card card-hover block"
                data-ocid="services.card"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "oklch(0.97 0.02 55)" }}
                >
                  {svc.icon}
                </div>
                <h3 className="text-base font-semibold text-primary mb-2">
                  {svc.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {svc.desc}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
            {/* CTA card */}
            <div
              className="rounded-xl p-6 flex flex-col justify-between text-white"
              style={{ background: "oklch(0.22 0.056 215)" }}
            >
              <div>
                <h3 className="text-lg font-bold mb-3">
                  Need a custom survey solution?
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  We handle complex, large-scale projects that other companies
                  can't. Contact us for a technical consultation.
                </p>
              </div>
              <Link to="/contact" className="mt-6">
                <button
                  type="button"
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white hover:opacity-90 transition-all"
                  style={{ background: "oklch(0.73 0.17 55)" }}
                  data-ocid="services.primary_button"
                >
                  Get Consultation
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
                Why Omega Terrain
              </p>
              <h2 className="section-title">
                India's Most Trusted
                <br />
                Geospatial Solutions Partner
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                We are not just a survey company — we are geospatial
                intelligence partners. Our technology, expertise, and proven
                track record with India's largest infrastructure projects sets
                us apart from traditional survey firms.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {whyUs.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "oklch(0.97 0.02 55)" }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-primary mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="mt-8 inline-block"
                data-ocid="why.secondary_button"
              >
                <button
                  type="button"
                  className="px-6 py-3 rounded-lg font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all inline-flex items-center gap-2"
                >
                  About Our Company <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: <Users className="w-8 h-8 text-white" />,
                  label: "50+ Enterprise Clients",
                  bg: "oklch(0.22 0.056 215)",
                },
                {
                  icon: <MapPin className="w-8 h-8 text-white" />,
                  label: "Pan-India Operations",
                  bg: "oklch(0.73 0.17 55)",
                },
                {
                  icon: <Clock className="w-8 h-8 text-white" />,
                  label: "12-Day Project Turnaround",
                  bg: "oklch(0.73 0.17 55)",
                },
                {
                  icon: <Award className="w-8 h-8 text-white" />,
                  label: "ISO Standard & DGCA",
                  bg: "oklch(0.22 0.056 215)",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-6 flex flex-col items-center text-center"
                  style={{ background: item.bg }}
                >
                  {item.icon}
                  <p className="text-white font-semibold text-sm mt-3">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        className="py-20"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
              Our Work
            </p>
            <h2 className="section-title text-center">Featured Projects</h2>
            <p className="section-subtitle">
              Precision geospatial solutions delivered for India's landmark
              infrastructure projects.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {projects.map((p, i) => (
              <div
                key={p.title}
                className="rounded-2xl overflow-hidden shadow-card card-hover bg-white border border-border"
                data-ocid={`projects.item.${i + 1}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, oklch(0.15 0.04 215 / 0.85), transparent)",
                    }}
                  />
                  <div className="absolute bottom-3 left-4 flex gap-2">
                    <span
                      className="text-xs px-2 py-1 rounded-full text-white font-medium"
                      style={{ background: "oklch(0.73 0.17 55 / 0.9)" }}
                    >
                      {p.category}
                    </span>
                    {p.flagship && (
                      <span
                        className="text-xs px-2 py-1 rounded-full font-bold"
                        style={{
                          background: "oklch(0.85 0.18 80)",
                          color: "oklch(0.2 0.05 80)",
                        }}
                      >
                        ★ Flagship
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-primary text-sm mb-2 leading-snug">
                    {p.title}
                  </h3>
                  <div className="flex flex-col gap-1 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-accent" /> {p.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Layers className="w-3 h-3 text-accent" /> {p.area} ·{" "}
                      {p.client}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {p.outputs.slice(0, 3).map((o) => (
                      <span
                        key={o}
                        className="text-xs px-2 py-0.5 rounded-full border border-border text-muted-foreground"
                      >
                        {o}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/projects" data-ocid="projects.primary_button">
              <button
                type="button"
                className="px-6 py-3 rounded-lg font-semibold text-white inline-flex items-center gap-2 hover:opacity-90 transition-all"
                style={{ background: "oklch(0.22 0.056 215)" }}
              >
                View All Projects <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
              How We Work
            </p>
            <h2 className="section-title text-center">Our Proven Process</h2>
            <p className="section-subtitle">
              A systematic 5-step workflow ensuring accuracy, transparency, and
              on-time delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <div key={step.num} className="text-center relative">
                {i < steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 left-[60%] w-full h-px"
                    style={{ background: "oklch(0.92 0.01 240)" }}
                  />
                )}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg relative z-10"
                  style={{ background: "oklch(0.22 0.056 215)" }}
                >
                  <span style={{ color: "oklch(0.85 0.14 55)" }}>
                    {step.num}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-primary mb-2">
                  {step.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="py-20"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
              Client Feedback
            </p>
            <h2 className="section-title text-center">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-6 border border-border shadow-card"
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={`star-${t.name}-${j}`}
                      className="w-4 h-4 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: "oklch(0.22 0.056 215)" }}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.designation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-20"
        style={{ background: "oklch(0.22 0.056 215)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Start Your Survey Project?
          </h2>
          <p className="text-white/70 text-base mb-8 max-w-xl mx-auto">
            Join 50+ government agencies and enterprise clients who trust Omega
            Terrain for precision geospatial solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" data-ocid="cta.primary_button">
              <button
                type="button"
                className="px-8 py-3.5 rounded-lg font-semibold text-white hover:opacity-90 transition-all inline-flex items-center gap-2"
                style={{ background: "oklch(0.73 0.17 55)" }}
              >
                Get Free Quote <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <a
              href="https://wa.me/917702307433"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-lg font-semibold border-2 border-white/40 text-white hover:bg-white/10 transition-all inline-flex items-center gap-2"
              data-ocid="cta.secondary_button"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
