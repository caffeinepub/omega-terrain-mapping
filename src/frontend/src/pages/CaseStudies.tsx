import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Target,
  TrendingUp,
} from "lucide-react";

const studies = [
  {
    id: 1,
    title: "Airport Expansion Survey: How We Mapped 850 Acres in 12 Days",
    client: "Airport Authority of India (AAI)",
    location: "Rajiv Gandhi International Airport, Hyderabad",
    tag: "Government Infrastructure",
    summary:
      "A landmark project that proved drone surveying could deliver what traditional methods couldn't — in record time and with unmatched accuracy.",
    problem:
      "AAI's engineering team required a complete topographic survey of 850 acres for the Hyderabad airport's runway expansion. Traditional ground survey firms had quoted 60 days of fieldwork, with estimated costs of ₹45 lakhs. The project could not afford delays — every week of delay meant ₹12 crore in contractor idle costs.",
    approach: [
      "Deployed 3-drone fleet (DJI Phantom 4 RTK + 2x Matrice 300) simultaneously across survey zones",
      "Set up 42 Ground Control Points (GCPs) distributed across the 850-acre area for accuracy validation",
      "Automated flight planning using Pix4D Capture for systematic overlap and coverage",
      "Parallel data processing using cloud-based photogrammetry pipeline",
      "Independent accuracy validation using DGPS checkpoints",
    ],
    execution:
      "Field operations completed in 8 days. Data processing and QA validation took 4 additional days. Total project duration: 12 working days.",
    results: [
      { metric: "98.5%", label: "Horizontal Accuracy" },
      { metric: "12 Days", label: "vs. 60-Day Quote" },
      { metric: "₹18L", label: "Cost Savings" },
      { metric: "850 Acres", label: "Area Covered" },
    ],
    quote:
      "Omega Terrain delivered what no other firm could. The accuracy was validated by our own engineers, and the 12-day delivery saved us weeks of contractor downtime.",
    quotePerson: "Rajesh Kumar, Chief Engineer, AAI Hyderabad",
  },
  {
    id: 2,
    title:
      "NH-44 Highway Corridor: Precision Mapping for India's Key National Highway",
    client: "National Highways Authority of India (NHAI)",
    location: "Nagpur–Hyderabad Stretch, 120km",
    tag: "Government Infrastructure",
    summary:
      "Drone LiDAR technology solved what was considered an unmappable challenge — inaccessible terrain across a 120km highway corridor.",
    problem:
      "NHAI's highway widening project required a full topographic survey of a 120km corridor through mixed terrain including dense forests, river crossings, and villages. Ground survey crews reported large sections as inaccessible. A traditional survey would have taken 75+ days and still had accuracy gaps in inaccessible areas.",
    approach: [
      "Used fixed-wing VTOL drone with LiDAR payload for extended-range flights over the full 120km corridor",
      "Divided the corridor into 8 flight zones based on terrain and airspace clearance areas",
      "RTK GPS base stations at 15km intervals for continuous positional accuracy",
      "LiDAR point cloud processing using TerraSolid for ground classification and filtering",
      "AutoCAD Civil 3D for final cross-section profiles and alignment drawings",
    ],
    execution:
      "Aerial data capture completed in 14 days for the full 120km corridor. LiDAR processing and CAD delivery in 16 days. Total: 30 days.",
    results: [
      { metric: "2cm", label: "Accuracy Achieved" },
      { metric: "30 Days", label: "vs. 75-Day Estimate" },
      { metric: "120km", label: "Corridor Mapped" },
      { metric: "45 Days", label: "Saved vs. Traditional" },
    ],
    quote:
      "The LiDAR data quality was exceptional. Our engineers could work directly from the cross-section profiles without any additional ground verification — a first for us.",
    quotePerson: "Anil Sharma, Project Director, NHAI",
  },
  {
    id: 3,
    title: "Smart City GIS Integration: Modernizing Urban Planning in Pune",
    client: "Pune Municipal Corporation",
    location: "Pune, Maharashtra",
    tag: "Municipal / Smart City",
    summary:
      "A complete digital transformation of Pune's land records — from fragmented paper maps to a unified, queryable GIS database.",
    problem:
      "Pune Municipal Corporation's urban planning department was working with land records from 1989. With over 50,000 land parcels, the outdated maps caused daily disputes, delayed building permits, and prevented Smart City Mission compliance. A complete re-survey and GIS digitization was mandated.",
    approach: [
      "High-resolution drone orthophoto mosaic of all 1,200 acres at 2cm/pixel resolution",
      "Boundary extraction using semi-automated GIS workflows in ArcGIS Pro",
      "Field verification of 10% of parcels using DGPS for accuracy validation",
      "Integration with revenue records and property tax database",
      "Web GIS dashboard built on ArcGIS Online for PMC planning department access",
    ],
    execution:
      "Field data capture completed in 15 days. GIS digitization and database creation in 25 days. Web GIS integration in 10 days. Total: 50 days.",
    results: [
      { metric: "50,000+", label: "Parcels Mapped" },
      { metric: "99.2%", label: "Boundary Accuracy" },
      { metric: "1,200 Acres", label: "Area Covered" },
      { metric: "3 Months", label: "Time to Smart City Compliance" },
    ],
    quote:
      "Our planning team went from manually searching paper records to querying 50,000 parcels in seconds. Omega Terrain didn't just deliver maps — they transformed our operations.",
    quotePerson: "Priya Deshmukh, Deputy Commissioner, PMC",
  },
];

export default function CaseStudies() {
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
            Case Studies
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">
            Real Projects. Measurable Results.
          </h1>
          <p className="text-white/75 text-base max-w-xl">
            Deep-dive case studies showing how Omega Terrain solved real
            challenges for India's infrastructure and government projects.
          </p>
        </div>
      </section>

      {/* Studies */}
      {studies.map((study, idx) => (
        <section
          key={study.id}
          className="py-16"
          style={{
            background: idx % 2 === 0 ? "white" : "oklch(0.97 0.005 240)",
          }}
          data-ocid={`casestudies.item.${idx + 1}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-5 text-white"
                style={{ background: "oklch(0.73 0.17 55)" }}
              >
                {study.tag}
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-2">
                {study.title}
              </h2>
              <p className="text-muted-foreground text-sm mb-2">
                {study.client} &mdash; {study.location}
              </p>
              <p className="text-base text-muted-foreground leading-relaxed mb-8">
                {study.summary}
              </p>

              {/* Results strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {study.results.map((r) => (
                  <div
                    key={r.label}
                    className="rounded-xl p-5 text-center"
                    style={{ background: "oklch(0.22 0.056 215)" }}
                  >
                    <div
                      className="text-2xl font-bold mb-1"
                      style={{ color: "oklch(0.85 0.14 55)" }}
                    >
                      {r.metric}
                    </div>
                    <div className="text-xs text-white/70">{r.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="w-4 h-4 text-accent" />
                    <h3 className="text-sm font-bold text-primary">
                      The Problem
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {study.problem}
                  </p>
                </div>
                <div className="lg:col-span-1">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-accent" />
                    <h3 className="text-sm font-bold text-primary">
                      Our Approach
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {study.approach.map((a) => (
                      <li key={a} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span className="text-xs text-muted-foreground leading-relaxed">
                          {a}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-accent" />
                    <h3 className="text-sm font-bold text-primary">
                      Execution
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {study.execution}
                  </p>
                  <blockquote className="p-4 rounded-xl border-l-4 border-accent bg-muted">
                    <p className="text-xs text-muted-foreground italic mb-2">
                      &ldquo;{study.quote}&rdquo;
                    </p>
                    <p className="text-xs font-semibold text-primary">
                      — {study.quotePerson}
                    </p>
                  </blockquote>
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
            Want Similar Results for Your Project?
          </h2>
          <p className="text-white/70 mb-6">
            Tell us about your project. We'll respond with a technical approach
            and quote within 24 hours.
          </p>
          <Link to="/contact" data-ocid="casestudies.primary_button">
            <button
              type="button"
              className="px-6 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all inline-flex items-center gap-2"
              style={{ background: "oklch(0.73 0.17 55)" }}
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
