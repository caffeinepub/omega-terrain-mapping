import { Link } from "@tanstack/react-router";
import { ArrowRight, Filter, Layers, MapPin } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Rajiv Gandhi International Airport Expansion Survey",
    client: "Airport Authority of India (AAI)",
    clientType: "Government",
    location: "Hyderabad, Telangana",
    scope:
      "Topographic survey + drone mapping for runway expansion and terminal development",
    area: "850 Acres",
    outputs: [
      "KML/KMZ files",
      "AutoCAD DWG drawings",
      "3D DSM",
      "A0 topographic maps",
    ],
    results:
      "Delivered in 12 days vs. estimated 60 days by traditional methods. 98.5% accuracy validated by AAI.",
    category: "Government",
    img: "/assets/generated/project-airport-survey.dim_600x400.jpg",
  },
  {
    id: 2,
    title: "NH-44 Highway Corridor Mapping",
    client: "National Highways Authority of India (NHAI)",
    clientType: "Government",
    location: "Nagpur–Hyderabad Stretch, Maharashtra/Telangana",
    scope: "LiDAR + drone corridor survey for highway widening project design",
    area: "120 km Corridor",
    outputs: [
      "LiDAR point cloud",
      "DTM/DSM",
      "Cross-section profiles",
      "AutoCAD alignment drawings",
    ],
    results:
      "2cm accuracy along entire 120km stretch. Inaccessible terrain covered without ground access issues. 45-day saving vs. traditional survey.",
    category: "Government",
    img: "/assets/generated/project-highway-corridor.dim_600x400.jpg",
  },
  {
    id: 3,
    title: "Smart City Land Parcel Survey",
    client: "Pune Municipal Corporation",
    clientType: "Government",
    location: "Pune, Maharashtra",
    scope:
      "GIS mapping of all land parcels for Smart City Mission digital land records",
    area: "1,200 Acres",
    outputs: [
      "GIS SHP database",
      "Land parcel KML",
      "Municipal zone maps",
      "Web GIS integration",
    ],
    results:
      "50,000+ land parcels mapped and digitized. Complete GIS database delivered for Smart City Mission compliance.",
    category: "Government",
    img: "/assets/generated/project-smart-city.dim_600x400.jpg",
  },
  {
    id: 4,
    title: "Industrial Estate Development Survey",
    client: "Gujarat Industrial Development Corporation (GIDC) Partner",
    clientType: "Infrastructure",
    location: "Vadodara, Gujarat",
    scope: "Topographic and boundary survey for industrial plot development",
    area: "450 Acres",
    outputs: [
      "Boundary demarcation maps",
      "Plot layout CAD",
      "Contour maps",
      "PDF reports",
    ],
    results:
      "Survey completed in 8 days. Plot boundaries defined with legal accuracy. Ready for RERA registration.",
    category: "Infrastructure",
    img: "/assets/generated/project-industrial-estate.dim_600x400.jpg",
  },
  {
    id: 5,
    title: "Irrigation Canal Contour Survey",
    client: "Maharashtra Water Resources Department",
    clientType: "Government",
    location: "Aurangabad District, Maharashtra",
    scope:
      "Contour and cross-section survey for canal alignment and capacity optimization",
    area: "80 km Canal Stretch",
    outputs: [
      "Contour maps at 0.5m interval",
      "Cross-section drawings",
      "DEM",
      "AutoCAD canal profile",
    ],
    results:
      "Accurate contour data enabled engineers to redesign 3 canal sections, saving ₹2.3 crore in earthwork costs.",
    category: "Government",
    img: "/assets/generated/project-canal-survey.dim_600x400.jpg",
  },
  {
    id: 6,
    title: "Wind Farm Site Assessment Survey",
    client: "ReNew Power (Renewable Energy Developer)",
    clientType: "Real Estate",
    location: "Jodhpur District, Rajasthan",
    scope:
      "Large-area drone survey for wind turbine placement optimization and terrain analysis",
    area: "2,000 Acres",
    outputs: [
      "DSM / DEM",
      "Slope & wind exposure analysis",
      "KML turbine placement map",
      "PDF feasibility report",
    ],
    results:
      "Identified 12 optimal turbine placements. 18% better wind yield projected vs. manual assessment. Survey done in 6 days.",
    category: "Infrastructure",
    img: "/assets/generated/project-wind-farm.dim_600x400.jpg",
  },
];

const categories = ["All", "Government", "Infrastructure", "Real Estate"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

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
            Our Portfolio
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">
            Projects &amp; Portfolio
          </h1>
          <p className="text-white/75 text-base max-w-xl">
            500+ precision geospatial projects delivered across India for
            government agencies, infrastructure companies, and real estate
            developers.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    active === cat
                      ? "text-white"
                      : "bg-muted text-muted-foreground hover:bg-muted/70"
                  }`}
                  style={
                    active === cat
                      ? { background: "oklch(0.22 0.056 215)" }
                      : {}
                  }
                  data-ocid="projects.tab"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section
        className="py-16"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl overflow-hidden border border-border shadow-card card-hover"
                data-ocid={`projects.item.${i + 1}`}
              >
                <div className="relative h-52 overflow-hidden">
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
                        "linear-gradient(to top, oklch(0.15 0.04 215 / 0.8), transparent)",
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-xs px-2.5 py-1 rounded-full text-white font-medium"
                      style={{
                        background:
                          p.category === "Government"
                            ? "oklch(0.22 0.056 215 / 0.9)"
                            : "oklch(0.73 0.17 55 / 0.9)",
                      }}
                    >
                      {p.clientType}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-primary text-sm leading-snug mb-3">
                    {p.title}
                  </h3>
                  <div className="flex flex-col gap-1.5 mb-4">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />{" "}
                      {p.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Layers className="w-3.5 h-3.5 text-accent shrink-0" />{" "}
                      {p.area} &middot; {p.client}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {p.scope}
                  </p>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-primary mb-2">
                      Outputs Delivered:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.outputs.map((o) => (
                        <span
                          key={o}
                          className="px-2 py-0.5 rounded-full text-xs border border-border text-muted-foreground bg-muted"
                        >
                          {o}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-xs font-semibold text-primary mb-1">
                      Results:
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {p.results}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20" data-ocid="projects.empty_state">
              <p className="text-muted-foreground">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16"
        style={{ background: "oklch(0.22 0.056 215)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">
            Have a Similar Project?
          </h2>
          <p className="text-white/70 mb-6">
            Get a free technical assessment and quote within 24 hours.
          </p>
          <Link to="/contact" data-ocid="projects.primary_button">
            <button
              type="button"
              className="px-6 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all inline-flex items-center gap-2"
              style={{ background: "oklch(0.73 0.17 55)" }}
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
