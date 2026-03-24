import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle,
  Eye,
  MapPin,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const team = [
  {
    name: "Amit Verma",
    role: "Founder & CEO",
    bio: "15+ years in geospatial technology. Former senior surveyor at Survey of India. IIT Roorkee alumnus.",
    initials: "AV",
  },
  {
    name: "Neha Kulkarni",
    role: "Head of GIS & Remote Sensing",
    bio: "PhD in Geoinformatics. Specialist in ArcGIS, QGIS, and large-scale urban GIS integration projects.",
    initials: "NK",
  },
  {
    name: "Sanjay Patil",
    role: "Chief Drone Pilot & Operations",
    bio: "DGCA certified drone pilot with 1000+ flight hours. Expert in RTK drone operations and photogrammetry.",
    initials: "SP",
  },
  {
    name: "Priya Mehta",
    role: "Business Development Manager",
    bio: "8 years in B2B infrastructure sales. Manages government tenders and enterprise client relationships.",
    initials: "PM",
  },
];

const milestones = [
  {
    year: "2018",
    event:
      "Founded in Vijayawada with a mission to modernize India's survey industry",
  },
  {
    year: "2019",
    event: "Obtained DGCA approval and ISO 9001:2015 certification",
  },
  {
    year: "2020",
    event: "First government contract — NHAI corridor survey, 80km stretch",
  },
  {
    year: "2021",
    event: "Expanded operations to 8 states; 100+ projects completed",
  },
  {
    year: "2022",
    event: "Airport Authority of India contract — Hyderabad expansion survey",
  },
  {
    year: "2024",
    event:
      "500+ projects milestone; 50+ enterprise clients; Pan-India presence",
  },
];

export default function About() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="py-20 text-white"
        style={{ background: "oklch(0.22 0.056 215)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p
              className="text-sm font-semibold uppercase tracking-wider mb-3"
              style={{ color: "oklch(0.85 0.14 55)" }}
            >
              About Omega Terrain
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold mb-5">
              India's Premier Drone Survey &amp; Geospatial Intelligence Company
            </h1>
            <p className="text-white/75 text-base leading-relaxed">
              Since 2018, we have been delivering precision geospatial solutions
              to India's most demanding infrastructure, government, and real
              estate projects. Our combination of cutting-edge drone technology,
              certified expertise, and domain knowledge makes us the trusted
              partner for projects where accuracy matters.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
            {[
              {
                icon: <TrendingUp className="w-5 h-5 text-accent" />,
                value: "500+",
                label: "Projects Delivered",
              },
              {
                icon: <Users className="w-5 h-5 text-accent" />,
                value: "50+",
                label: "Enterprise Clients",
              },
              {
                icon: <MapPin className="w-5 h-5 text-accent" />,
                value: "18+",
                label: "States Covered",
              },
              {
                icon: <Award className="w-5 h-5 text-accent" />,
                value: "6",
                label: "Years of Excellence",
              },
            ].map((s) => (
              <div key={s.value} className="py-8 px-6 text-center">
                <div className="flex justify-center mb-2">{s.icon}</div>
                <div className="text-2xl font-bold text-primary">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        className="py-20"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-border shadow-card">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "oklch(0.97 0.02 55)" }}
              >
                <Target className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-xl font-bold text-primary mb-4">
                Our Mission
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To modernize India's surveying and mapping industry by
                delivering world-class drone-based geospatial solutions that are
                faster, more accurate, and more affordable than traditional
                methods. We empower infrastructure planners, government
                agencies, and developers with actionable spatial intelligence.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-border shadow-card">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "oklch(0.97 0.02 55)" }}
              >
                <Eye className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-xl font-bold text-primary mb-4">
                Our Vision
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To be India's most trusted land survey company and geospatial
                intelligence partner — recognized for technical excellence,
                reliability, and contribution to the nation's infrastructure
                growth. We aim to map every acre of India's development projects
                with uncompromising precision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
                Our Journey
              </p>
              <h2 className="text-3xl font-bold text-primary mb-5">
                From a Small Survey Firm to India's Trusted Geospatial Leader
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Omega Terrain Mapping was founded in 2018 by Amit Verma, a
                veteran surveyor who saw a massive gap between traditional
                surveying methods and modern geospatial technology. Armed with a
                DJI Phantom 4 RTK and a team of certified professionals, we
                started by taking on small land survey projects in Vijayawada.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Within two years, we had secured our first major government
                contract — an 80km NHAI highway corridor survey that traditional
                firms quoted 60 days for. We delivered it in 18 days with 2cm
                accuracy, and our reputation was established.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, Omega Terrain is the preferred geospatial solutions
                partner for Airport Authority of India (AAI), NHAI, multiple
                state irrigation departments, and 35+ real estate and
                infrastructure companies across India.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-primary mb-6">
                Key Milestones
              </h3>
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-4">
                  <div className="shrink-0">
                    <div
                      className="w-14 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: "oklch(0.73 0.17 55)" }}
                    >
                      {m.year}
                    </div>
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm text-muted-foreground">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section
        className="py-20"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
              Our Team
            </p>
            <h2 className="text-3xl font-bold text-primary mb-3">
              Meet the Experts Behind Omega Terrain
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Certified professionals with decades of combined experience in
              geospatial technology, drone operations, and infrastructure
              surveying.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl p-6 border border-border shadow-card text-center"
                data-ocid={`team.item.${i + 1}`}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4"
                  style={{ background: "oklch(0.22 0.056 215)" }}
                >
                  {member.initials}
                </div>
                <h3 className="font-semibold text-primary text-sm mb-1">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-accent mb-3">
                  {member.role}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Omega */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-primary mb-3">
                Why Choose Omega Terrain?
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "DGCA certified drone operators with 1000+ flight hours",
                "Sub-2cm accuracy using RTK/PPK GPS technology",
                "ISO 9001:2015 quality management certification",
                "Deliverables in KML, CAD, PDF, and A0/A1 print formats",
                "Experienced in government tenders and compliance",
                "Pan-India operations with 18+ states covered",
                "24-hour response for project inquiries and quotations",
                "Post-delivery support and data revision included",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-xl border border-border"
                >
                  <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16"
        style={{ background: "oklch(0.22 0.056 215)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">
            Ready to Work With Us?
          </h2>
          <p className="text-white/70 mb-6">
            Get a free consultation and project quote within 24 hours.
          </p>
          <Link to="/contact" data-ocid="about.primary_button">
            <button
              type="button"
              className="px-6 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all inline-flex items-center gap-2"
              style={{ background: "oklch(0.73 0.17 55)" }}
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
