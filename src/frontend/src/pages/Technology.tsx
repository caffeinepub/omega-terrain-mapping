import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cpu,
  MonitorSmartphone,
  Satellite,
  Wrench,
} from "lucide-react";

const categories = [
  {
    icon: <Cpu className="w-6 h-6 text-accent" />,
    title: "Drone Fleet",
    desc: "DGCA-approved drones equipped with RTK GPS, multispectral sensors, and LiDAR payloads for diverse survey requirements.",
    items: [
      {
        name: "DJI Phantom 4 RTK",
        specs:
          "Built-in RTK module, 20MP camera, 7km range, centimeter-level positional accuracy",
        use: "Small to medium surveys (up to 200 acres/day)",
      },
      {
        name: "DJI Matrice 300 RTK",
        specs:
          "55-min flight time, triple payload support, IP45 rated, obstacle avoidance",
        use: "Large-scale surveys, LiDAR operations, industrial inspections",
      },
      {
        name: "Fixed-Wing VTOL Drone",
        specs:
          "90-min endurance, 50km range, 1000+ acre/day coverage, RTK enabled",
        use: "Highway corridors, linear infrastructure, very large area mapping",
      },
    ],
  },
  {
    icon: <Satellite className="w-6 h-6 text-accent" />,
    title: "RTK / PPK GPS Systems",
    desc: "Survey-grade GNSS instruments providing absolute positioning accuracy required for government-compliant deliverables.",
    items: [
      {
        name: "Trimble R10 GNSS",
        specs:
          "440-channel GNSS, 3mm+0.5ppm horizontal accuracy, Bluetooth connectivity",
        use: "Ground Control Point (GCP) placement and boundary survey",
      },
      {
        name: "Leica GS18 I",
        specs:
          "Visual positioning, tilt compensation, IMU-based measurement, multi-constellation GNSS",
        use: "Rapid GCP setting in difficult terrain, check point surveys",
      },
      {
        name: "Emlid Reach RS2+ (Base Station)",
        specs:
          "Raw data logging, NTRIP corrections, long-range LoRa link, IP67",
        use: "PPK base station for remote corridor surveys",
      },
    ],
  },
  {
    icon: <MonitorSmartphone className="w-6 h-6 text-accent" />,
    title: "GIS & Processing Software",
    desc: "Industry-standard software stack for photogrammetry, GIS analysis, and professional deliverable production.",
    items: [
      {
        name: "Pix4D Mapper",
        specs:
          "Automated point cloud processing, orthorectification, DSM/DTM generation",
        use: "Photogrammetry processing for drone imagery",
      },
      {
        name: "Agisoft Metashape Pro",
        specs:
          "High-accuracy point cloud, mesh, and texture generation from imagery",
        use: "Complex terrain and heritage structure 3D modelling",
      },
      {
        name: "ArcGIS Pro / QGIS",
        specs:
          "Full GIS analysis, spatial query, map layout, and data publication tools",
        use: "GIS database creation, urban mapping, web GIS integration",
      },
      {
        name: "AutoCAD Civil 3D",
        specs:
          "Civil engineering design, corridor modelling, earthwork calculation",
        use: "Deliverable CAD drawings for infrastructure clients",
      },
    ],
  },
  {
    icon: <Wrench className="w-6 h-6 text-accent" />,
    title: "Survey Instruments",
    desc: "Traditional survey instruments used alongside drone data for highest-accuracy boundary and infrastructure work.",
    items: [
      {
        name: "Leica TS16 Total Station",
        specs:
          '1" angular accuracy, 3500m range reflectorless, automated target recognition',
        use: "Boundary demarcation, infrastructure as-built surveys",
      },
      {
        name: "Auto Level (Sokkia)",
        specs: "0.5mm per km levelling accuracy, automatic compensator",
        use: "Benchmark establishment, vertical control networks",
      },
      {
        name: "Ground Control Points (GCP) System",
        specs:
          "High-visibility pre-marked GCP targets with sub-cm DGPS coordinates",
        use: "Drone survey accuracy validation and georeferencing",
      },
    ],
  },
];

const advantages = [
  {
    title: "Sub-2cm Accuracy",
    desc: "RTK/PPK GPS combined with GCP validation ensures accuracy comparable to traditional surveying at fraction of cost and time.",
  },
  {
    title: "10x Faster Data Capture",
    desc: "Fixed-wing drones cover 1000+ acres per day vs. a ground crew's 20-30 acres per day.",
  },
  {
    title: "Inaccessible Terrain Coverage",
    desc: "Drones access cliffs, forests, water bodies, and restricted areas that ground survey teams cannot.",
  },
  {
    title: "Richer Deliverables",
    desc: "Point clouds, DSMs, ortho-mosaics, and 3D models give clients data traditional surveys cannot provide.",
  },
];

export default function Technology() {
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
            Our Technology
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">
            State-of-the-Art Geospatial Technology
          </h1>
          <p className="text-white/75 text-base max-w-2xl">
            We invest in the best available drone, GPS, and GIS technology to
            ensure every project is completed with maximum accuracy and
            efficiency. Here's what we use and why it matters.
          </p>
        </div>
      </section>

      {/* Tech Advantage */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv) => (
              <div
                key={adv.title}
                className="p-5 rounded-xl border border-border"
              >
                <h3 className="text-sm font-bold text-primary mb-2">
                  {adv.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Categories */}
      {categories.map((cat, idx) => (
        <section
          key={cat.title}
          className="py-16"
          style={{
            background: idx % 2 === 0 ? "oklch(0.97 0.005 240)" : "white",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-4 mb-8">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "oklch(0.97 0.02 55)" }}
              >
                {cat.icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-primary">{cat.title}</h2>
                <p className="text-muted-foreground text-sm mt-1 max-w-xl">
                  {cat.desc}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {cat.items.map((item, i) => (
                <div
                  key={item.name}
                  className="bg-white rounded-2xl p-6 border border-border shadow-card"
                  data-ocid={`technology.item.${i + 1}`}
                >
                  <h3 className="font-bold text-primary text-sm mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                    {item.specs}
                  </p>
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs font-semibold text-accent">
                      Use Case:
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.use}
                    </p>
                  </div>
                </div>
              ))}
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
            Interested in a Technology Demonstration?
          </h2>
          <p className="text-white/70 mb-6">
            We offer live drone demonstrations and sample data walkthroughs for
            enterprise clients.
          </p>
          <Link to="/contact" data-ocid="technology.primary_button">
            <button
              type="button"
              className="px-6 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all inline-flex items-center gap-2"
              style={{ background: "oklch(0.73 0.17 55)" }}
            >
              Request a Demo <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
