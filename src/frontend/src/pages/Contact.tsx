import { Toaster } from "@/components/ui/sonner";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const faqs = [
  {
    q: "How quickly can you start a drone survey project?",
    a: "We can mobilize within 3-5 working days for most projects, subject to DGCA airspace clearances and site access. Emergency projects can be fast-tracked within 24-48 hours for local Andhra Pradesh/Vijayawada sites.",
  },
  {
    q: "What accuracy do your drone surveys deliver?",
    a: "Our standard drone surveys with RTK GPS and GCPs deliver 2-3cm horizontal and 3-5cm vertical accuracy. For premium accuracy requirements, we offer sub-centimeter RTK with full PPK post-processing and independent verification.",
  },
  {
    q: "Do you handle DGCA airspace permissions?",
    a: "Yes. We manage all DGCA Digital Sky Platform permissions, NOTAM filings, and local authority NOCs as part of every project. Clients do not need to handle any airspace paperwork.",
  },
  {
    q: "What formats do you deliver survey data in?",
    a: "We deliver in all standard formats: KML/KMZ, AutoCAD DWG, GIS SHP/GDB, GeoTIFF, PDF reports, and printed A0/A1 maps. Custom formats can be accommodated on request.",
  },
  {
    q: "Can you work on government/tender projects?",
    a: "Absolutely. We are registered as a vendor with multiple state and central government departments. We provide all documentation required for government procurement: ISO certificates, DGCA approvals, PAN, GST, and experience certificates.",
  },
];

const projectTypes = [
  "Drone Survey & Mapping",
  "Topographic Survey",
  "GIS Mapping",
  "Contour Mapping",
  "Land & Infrastructure Survey",
  "Airport / Large Infrastructure",
  "Highway Corridor Survey",
  "Other",
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    area: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(
        "Your inquiry has been submitted! We'll respond within 24 hours.",
      );
      setForm({
        name: "",
        company: "",
        email: "",
        phone: "",
        projectType: "",
        location: "",
        area: "",
        message: "",
      });
    }, 1200);
  };

  return (
    <div className="pt-16">
      <Toaster />

      {/* Hero */}
      <section
        className="py-16 text-white"
        style={{ background: "oklch(0.22 0.056 215)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-sm font-semibold uppercase tracking-wider mb-3"
            style={{ color: "oklch(0.85 0.14 55)" }}
          >
            Contact Us
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-3">
            Get a Free Project Consultation
          </h1>
          <div className="flex items-center gap-2 text-accent font-medium text-sm">
            <Clock className="w-4 h-4" />
            Most projects quoted within 24 hours &mdash; guaranteed.
          </div>
        </div>
      </section>

      {/* Main content */}
      <section
        className="py-16"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 border border-border shadow-card">
                <h2 className="text-xl font-bold text-primary mb-2">
                  Submit Your Project Inquiry
                </h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Fill in your project details. A geospatial expert will review
                  and respond with a technical approach and quote.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact.modal"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs font-semibold text-primary mb-1.5"
                        htmlFor="name"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Rajesh Kumar"
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 bg-background"
                        style={
                          {
                            "--tw-ring-color": "oklch(0.73 0.17 55)",
                          } as React.CSSProperties
                        }
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold text-primary mb-1.5"
                        htmlFor="company"
                      >
                        Company Name *
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        placeholder="XYZ Infrastructure Ltd."
                        value={form.company}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            company: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 bg-background"
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs font-semibold text-primary mb-1.5"
                        htmlFor="email"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 bg-background"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold text-primary mb-1.5"
                        htmlFor="phone"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="+91-XXXXX-XXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 bg-background"
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-semibold text-primary mb-1.5"
                      htmlFor="projectType"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      required
                      value={form.projectType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          projectType: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 bg-background"
                      data-ocid="contact.select"
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs font-semibold text-primary mb-1.5"
                        htmlFor="location"
                      >
                        Project Location
                      </label>
                      <input
                        id="location"
                        type="text"
                        placeholder="City, State"
                        value={form.location}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            location: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 bg-background"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold text-primary mb-1.5"
                        htmlFor="area"
                      >
                        Approximate Area
                      </label>
                      <input
                        id="area"
                        type="text"
                        placeholder="e.g. 500 acres or 20 km"
                        value={form.area}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, area: e.target.value }))
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 bg-background"
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-semibold text-primary mb-1.5"
                      htmlFor="message"
                    >
                      Project Description
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Describe your project requirements, timeline, and any specific deliverables needed..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 bg-background resize-none"
                      data-ocid="contact.textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all inline-flex items-center justify-center gap-2 disabled:opacity-60"
                    style={{ background: "oklch(0.73 0.17 55)" }}
                    data-ocid="contact.submit_button"
                  >
                    {submitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <span>Get Free Quote</span>{" "}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting, you agree to our privacy policy. We never
                    share your data.
                  </p>
                </form>
              </div>
            </div>

            {/* Contact info */}
            <div className="space-y-5">
              {[
                {
                  icon: <Phone className="w-5 h-5 text-accent" />,
                  title: "Call Us",
                  line1: "+91 77023 07433",
                  line2: "Mon-Sat, 9am-7pm IST",
                  href: "tel:+917702307433",
                  cta: "Call Now",
                },
                {
                  icon: <Mail className="w-5 h-5 text-accent" />,
                  title: "Email Us",
                  line1: "info@omegaterrainmapping.com",
                  line2: "Response within 4 hours",
                  href: "mailto:info@omegaterrainmapping.com",
                  cta: "Send Email",
                },
                {
                  icon: <MessageCircle className="w-5 h-5 text-accent" />,
                  title: "WhatsApp",
                  line1: "+91 77023 07433",
                  line2: "Instant project discussions",
                  href: "https://wa.me/917702307433",
                  cta: "Chat Now",
                },
                {
                  icon: <MapPin className="w-5 h-5 text-accent" />,
                  title: "Office",
                  line1: "Vijayawada, Andhra Pradesh",
                  line2: "India",
                  href: undefined,
                  cta: undefined,
                },
              ].map((info) => (
                <div
                  key={info.title}
                  className="bg-white rounded-2xl p-5 border border-border shadow-card flex gap-4"
                  data-ocid="contact.card"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.97 0.02 55)" }}
                  >
                    {info.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-primary mb-0.5">
                      {info.title}
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {info.line1}
                    </p>
                    <p className="text-xs text-muted-foreground mb-2">
                      {info.line2}
                    </p>
                    {info.href && info.cta && (
                      <a
                        href={info.href}
                        target={
                          info.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-accent hover:opacity-80 transition-opacity"
                      >
                        {info.cta} &rarr;
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div
                className="rounded-2xl h-40 flex items-center justify-center border border-border"
                style={{ background: "oklch(0.22 0.056 215)" }}
                data-ocid="contact.map_marker"
              >
                <div className="text-center">
                  <MapPin
                    className="w-8 h-8 mx-auto mb-2"
                    style={{ color: "oklch(0.85 0.14 55)" }}
                  />
                  <p className="text-white text-sm font-medium">
                    Vijayawada, Andhra Pradesh
                  </p>
                  <p className="text-white/60 text-xs">India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-primary mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-sm">
              Common questions from clients before starting a project.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={faq.q.slice(0, 20)}
                className="border border-border rounded-xl overflow-hidden"
                data-ocid={`contact.item.${i + 1}`}
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  data-ocid="contact.toggle"
                >
                  <span className="text-sm font-semibold text-primary pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
