import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle,
  Globe,
  Shield,
  Users,
} from "lucide-react";

const certs = [
  {
    title: "ISO 9001:2015",
    org: "Bureau of Indian Standards (BIS)",
    desc: "Quality Management System certification ensuring consistent, high-quality service delivery across all projects. Covers drone operations, data processing, and deliverable quality.",
    icon: <Award className="w-8 h-8 text-accent" />,
  },
  {
    title: "DGCA Approved Drone Operator",
    org: "Directorate General of Civil Aviation, India",
    desc: "Government-authorized drone operator license covering all categories of UAS operations. All our pilots hold valid DGCA Remote Pilot Certificates (RPC) with active insurance.",
    icon: <Shield className="w-8 h-8 text-accent" />,
  },
  {
    title: "Survey of India Member",
    org: "Survey of India, Government of India",
    desc: "Registered member of Survey of India's technical body. Authorized to conduct surveys that meet government compliance requirements for land records and infrastructure projects.",
    icon: <Globe className="w-8 h-8 text-accent" />,
  },
  {
    title: "NSDI Empanelled Agency",
    org: "National Spatial Data Infrastructure, India",
    desc: "Empanelled geospatial data provider under the National Geographic Information System (NGIS) framework, eligible for government spatial data contracts.",
    icon: <CheckCircle className="w-8 h-8 text-accent" />,
  },
];

const clientTypes = [
  {
    type: "Government Agencies",
    clients: [
      "Airport Authority of India (AAI)",
      "National Highways Authority of India (NHAI)",
      "State Irrigation Departments",
      "Pune Municipal Corporation",
      "Smart City Mission Bodies",
    ],
    icon: <Globe className="w-5 h-5 text-accent" />,
  },
  {
    type: "Infrastructure Companies",
    clients: [
      "GIDC (Gujarat Industrial Dev Corp)",
      "L&T Infrastructure",
      "Shapoorji Pallonji Group",
      "IRB Infrastructure Developers",
      "KEC International",
    ],
    icon: <Users className="w-5 h-5 text-accent" />,
  },
  {
    type: "Real Estate Developers",
    clients: [
      "Godrej Properties",
      "Mahindra Lifespaces",
      "Phoenix Mills",
      "Embassy Group",
      "Regional real estate firms",
    ],
    icon: <Award className="w-5 h-5 text-accent" />,
  },
  {
    type: "Renewable Energy",
    clients: [
      "ReNew Power",
      "Adani Green Energy",
      "NTPC Renewable Energy",
      "Hero Future Energies",
      "Greenko Group",
    ],
    icon: <Shield className="w-5 h-5 text-accent" />,
  },
];

const trust = [
  "All drone operations comply with DGCA Civil Aviation Requirements (CAR)",
  "Data privacy and confidentiality agreements signed for all government projects",
  "3-year project data archiving for post-delivery client access",
  "Rs 2 crore professional indemnity insurance coverage",
  "Dedicated project manager assigned to every client engagement",
  "Post-delivery accuracy validation report included with all deliverables",
];

export default function Certifications() {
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
            Trust & Compliance
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">
            Certifications &amp; Trusted Clients
          </h1>
          <p className="text-white/75 text-base max-w-xl">
            Our certifications, government approvals, and client relationships
            demonstrate the trust India's most demanding organizations place in
            Omega Terrain.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section
        className="py-16"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-primary mb-2">
              Our Certifications
            </h2>
            <p className="text-muted-foreground">
              Verified credentials that validate our technical capability and
              compliance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certs.map((cert, i) => (
              <div
                key={cert.title}
                className="bg-white rounded-2xl p-6 border border-border shadow-card flex gap-5"
                data-ocid={`certifications.item.${i + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "oklch(0.97 0.02 55)" }}
                >
                  {cert.icon}
                </div>
                <div>
                  <h3 className="font-bold text-primary text-base mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-accent mb-2">
                    {cert.org}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cert.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-primary mb-2">
              Industries We Serve
            </h2>
            <p className="text-muted-foreground">
              Delivering precision geospatial solutions across government,
              infrastructure, real estate, and energy sectors.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clientTypes.map((ct) => (
              <div
                key={ct.type}
                className="rounded-2xl p-6 border border-border"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.97 0.02 55)" }}
                  >
                    {ct.icon}
                  </div>
                  <h3 className="text-sm font-bold text-primary">{ct.type}</h3>
                </div>
                <ul className="space-y-2">
                  {ct.clients.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span className="text-xs text-muted-foreground">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust indicators */}
      <section
        className="py-16"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-primary mb-8 text-center">
              Our Compliance Commitments
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {trust.map((t) => (
                <div
                  key={t}
                  className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border"
                >
                  <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{t}</span>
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
            Ready to Work with a Certified Geospatial Partner?
          </h2>
          <p className="text-white/70 mb-6">
            Request our certifications package and compliance documentation for
            your procurement team.
          </p>
          <Link to="/contact" data-ocid="certifications.primary_button">
            <button
              type="button"
              className="px-6 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all inline-flex items-center gap-2"
              style={{ background: "oklch(0.73 0.17 55)" }}
            >
              Request Credentials <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
