import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  Globe,
  Layers,
  Mountain,
  Navigation,
} from "lucide-react";

const services = [
  {
    id: "drone",
    icon: <Navigation className="w-8 h-8 text-accent" />,
    title: "Drone Survey & Mapping",
    tagline: "Aerial intelligence for large-scale project planning",
    problem:
      "Traditional ground surveys of large areas are slow, expensive, and often inaccurate — especially for inaccessible terrain.",
    solution:
      "Omega Terrain deploys DGCA-approved RTK drones to capture high-resolution aerial imagery and point clouds with sub-2cm horizontal accuracy — up to 10x faster than ground methods.",
    tech: [
      "DJI Phantom 4 RTK",
      "DJI Matrice 300 RTK",
      "Pix4D Photogrammetry",
      "Ground Control Points (GCP)",
      "RTK/PPK GPS",
    ],
    deliverables: [
      "Orthorectified GeoTIFF images",
      "3D Digital Surface Models (DSM)",
      "KML/KMZ files",
      "AutoCAD DWG drawings",
      "PDF survey reports",
      "A0/A1 printed maps",
    ],
    usecases: [
      "Airport & runway expansion surveys",
      "Solar/wind farm site assessment",
      "Mining area volumetric analysis",
      "Large-area land parcel mapping",
    ],
  },
  {
    id: "topo",
    icon: <Mountain className="w-8 h-8 text-accent" />,
    title: "Topographic Surveys",
    tagline: "Precise terrain data for infrastructure design",
    problem:
      "Infrastructure projects like roads, dams, and buildings require detailed elevation and terrain models for engineering design and earthwork estimation.",
    solution:
      "We combine drone photogrammetry with total station ground surveys to deliver highly accurate Digital Terrain Models (DTM) and contour maps — essential for civil engineering and drainage design.",
    tech: [
      "DJI Matrice 300 RTK + LiDAR",
      "Trimble Total Station",
      "Agisoft Metashape",
      "ArcGIS Pro",
      "Ground Control Points",
    ],
    deliverables: [
      "Digital Terrain Models (DTM)",
      "Contour maps at 0.5m / 1m interval",
      "Cross-section profiles",
      "Earthwork volume calculations",
      "AutoCAD drawings",
      "A0/A1 topographic maps",
    ],
    usecases: [
      "Road & highway project design",
      "Dam & reservoir planning",
      "Building site preparation",
      "Canal alignment surveys",
    ],
  },
  {
    id: "gis",
    icon: <Globe className="w-8 h-8 text-accent" />,
    title: "GIS Mapping Services",
    tagline: "Structured geospatial databases for smart decision-making",
    problem:
      "Outdated land records and fragmented spatial data prevent governments and developers from making informed decisions about land use, utilities, and infrastructure.",
    solution:
      "We build comprehensive GIS databases integrating satellite imagery, drone surveys, and field data into ArcGIS/QGIS platforms — enabling data-driven urban planning and asset management.",
    tech: [
      "ArcGIS Pro",
      "QGIS",
      "PostGIS",
      "Drone imagery processing",
      "GPS field survey",
    ],
    deliverables: [
      "GIS-ready SHP/GDB files",
      "Land parcel databases",
      "Utility network maps",
      "Urban zone classification maps",
      "Web GIS dashboard (optional)",
    ],
    usecases: [
      "Municipal land parcel mapping",
      "Smart city planning",
      "Utility network mapping",
      "Forest & land resource management",
    ],
  },
  {
    id: "contour",
    icon: <Layers className="w-8 h-8 text-accent" />,
    title: "Contour Mapping",
    tagline: "Elevation data for engineering accuracy",
    problem:
      "Without accurate contour data, civil engineers cannot correctly design drainage systems, road gradients, or flood management structures.",
    solution:
      "Using RTK drone-captured point clouds and LiDAR data, we generate precise contour maps at 0.25m–1m intervals with centimeter-level vertical accuracy validated against reference benchmarks.",
    tech: [
      "LiDAR Drone Systems",
      "RTK GPS",
      "Pix4D / Metashape",
      "ArcGIS",
      "AutoCAD Civil 3D",
    ],
    deliverables: [
      "Contour line shapefiles",
      "Digital Elevation Model (DEM)",
      "CAD contour drawings",
      "Slope & aspect analysis",
      "PDF reports with spot heights",
    ],
    usecases: [
      "Irrigation canal design",
      "Road gradient planning",
      "Flood zone mapping",
      "Site drainage design",
    ],
  },
  {
    id: "land",
    icon: <Building2 className="w-8 h-8 text-accent" />,
    title: "Land & Infrastructure Survey",
    tagline: "Boundary precision for legal and construction use",
    problem:
      "Boundary disputes, inaccurate land records, and unmapped infrastructure corridors cause delays and legal complications in development projects.",
    solution:
      "Our ground survey team, backed by drone validation, delivers precise boundary demarcation, infrastructure corridor surveys, and legal-standard survey documents accepted by government authorities.",
    tech: [
      "Total Station (Leica/Trimble)",
      "DGPS / RTK GPS",
      "AutoCAD",
      "ArcGIS",
      "UAV validation",
    ],
    deliverables: [
      "Boundary demarcation maps",
      "Revenue survey records",
      "Corridor alignment reports",
      "KML / AutoCAD DWG",
      "PDF legal survey reports",
    ],
    usecases: [
      "Highway & railway corridor survey",
      "Industrial estate boundary mapping",
      "Land acquisition surveys",
      "Government land records digitization",
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="py-20 text-white"
        style={{ background: "oklch(0.22 0.056 215)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-sm font-semibold uppercase tracking-wider mb-3"
            style={{ color: "oklch(0.85 0.14 55)" }}
          >
            Our Services
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">
            Complete Geospatial &amp; Drone Survey Services
          </h1>
          <p className="text-white/75 text-base max-w-2xl leading-relaxed">
            From aerial data capture to final deliverables — we provide
            end-to-end land survey and GIS mapping services for government,
            infrastructure, and real estate projects across India.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((svc, idx) => (
        <section
          key={svc.id}
          id={svc.id}
          className="py-16"
          style={{
            background: idx % 2 === 0 ? "white" : "oklch(0.97 0.005 240)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "oklch(0.97 0.02 55)" }}
                >
                  {svc.icon}
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-2">
                  {svc.title}
                </h2>
                <p className="text-accent font-medium text-sm mb-5">
                  {svc.tagline}
                </p>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                    The Problem
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {svc.problem}
                  </p>
                </div>
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                    How We Solve It
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {svc.solution}
                  </p>
                </div>

                <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                  Technology Used
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {svc.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-full text-xs font-medium border border-border text-muted-foreground"
                      style={{ background: "oklch(0.97 0.005 240)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link to="/contact">
                  <button
                    type="button"
                    className="px-6 py-3 rounded-lg font-semibold text-white inline-flex items-center gap-2 hover:opacity-90 transition-all"
                    style={{ background: "oklch(0.73 0.17 55)" }}
                    data-ocid="services.primary_button"
                  >
                    Get Quote for This Service{" "}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-border shadow-card">
                  <h3 className="text-sm font-semibold text-primary mb-4">
                    Deliverables You'll Receive
                  </h3>
                  <ul className="space-y-2.5">
                    {svc.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">
                          {d}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-2xl p-6 border border-border"
                  style={{ background: "oklch(0.22 0.056 215)" }}
                >
                  <h3 className="text-sm font-semibold text-white mb-4">
                    Common Use Cases
                  </h3>
                  <ul className="space-y-2.5">
                    {svc.usecases.map((u) => (
                      <li key={u} className="flex items-start gap-2.5">
                        <ArrowRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span className="text-sm text-white/75">{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section
        className="py-16"
        style={{ background: "oklch(0.22 0.056 215)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-white/70 mb-6">
            Talk to our geospatial experts for a free technical consultation.
          </p>
          <Link to="/contact" data-ocid="services.cta_button">
            <button
              type="button"
              className="px-6 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all"
              style={{ background: "oklch(0.73 0.17 55)" }}
            >
              Request Free Consultation
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
