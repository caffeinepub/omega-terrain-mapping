import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "Why Drone Surveys Are Replacing Traditional Land Surveys in India",
    category: "Drone Survey Services",
    date: "February 15, 2026",
    readTime: "6 min read",
    excerpt:
      "India's land survey industry is undergoing a fundamental transformation. Drone survey services are now completing in days what traditional ground surveys took months to finish — with equal or better accuracy. Here's why government departments and private developers are making the switch.",
    tags: [
      "drone survey services",
      "land survey company in India",
      "technology",
    ],
    img: "/assets/generated/project-highway-corridor.dim_600x400.jpg",
  },
  {
    id: 2,
    title: "How GIS Mapping is Transforming Urban Planning in Indian Cities",
    category: "GIS Mapping",
    date: "January 28, 2026",
    readTime: "8 min read",
    excerpt:
      "Smart City Mission has pushed GIS mapping services to the centre of Indian urban planning. Cities that have adopted comprehensive GIS databases are resolving land disputes 70% faster and processing building permits in days instead of months. We break down how it works.",
    tags: ["GIS mapping services", "urban planning", "smart city"],
    img: "/assets/generated/project-smart-city.dim_600x400.jpg",
  },
  {
    id: 3,
    title:
      "Understanding Topographic Surveys: A Complete Guide for Infrastructure Projects",
    category: "Topographic Survey",
    date: "January 10, 2026",
    readTime: "10 min read",
    excerpt:
      "A topographic survey is the foundation of every successful infrastructure project — roads, dams, buildings, and canals all depend on accurate elevation and terrain data. This complete guide explains what topographic surveys deliver, the technology involved, and how to evaluate vendors.",
    tags: ["topographic survey", "infrastructure", "geospatial solutions"],
    img: "/assets/generated/project-canal-survey.dim_600x400.jpg",
  },
  {
    id: 4,
    title: "Choosing the Right Land Survey Company in India: 7 Key Factors",
    category: "Industry Guide",
    date: "December 20, 2025",
    readTime: "7 min read",
    excerpt:
      "Not all survey companies are equal. When your project's budget, timeline, and legal compliance depend on accurate spatial data, choosing the wrong land survey company in India can cost crores. Here are 7 non-negotiable factors to evaluate before signing a contract.",
    tags: ["land survey company in India", "vendor selection", "quality"],
    img: "/assets/generated/project-airport-survey.dim_600x400.jpg",
  },
  {
    id: 5,
    title: "The Future of Contour Mapping: RTK Drones vs Traditional Methods",
    category: "Technology Comparison",
    date: "December 5, 2025",
    readTime: "5 min read",
    excerpt:
      "For decades, contour mapping relied on ground-based total stations and auto levels. RTK drone technology has fundamentally changed the accuracy, speed, and cost equation. We compare both methods head-to-head across 6 key dimensions with real project data.",
    tags: ["contour mapping", "drone survey", "RTK GPS"],
    img: "/assets/generated/project-wind-farm.dim_600x400.jpg",
  },
];

export default function Blog() {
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
            Knowledge Hub
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">
            Blog &amp; Geospatial Insights
          </h1>
          <p className="text-white/75 text-base max-w-xl">
            Expert guides, technology comparisons, and case insights from
            India's leading drone survey and GIS mapping specialists.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section
        className="py-16"
        style={{ background: "oklch(0.97 0.005 240)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured post */}
          <div className="mb-12">
            <div className="bg-white rounded-2xl overflow-hidden border border-border shadow-card">
              <div className="grid lg:grid-cols-2">
                <div className="h-64 lg:h-auto overflow-hidden">
                  <img
                    src={posts[0].img}
                    alt={posts[0].title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold mb-3"
                    style={{ color: "oklch(0.73 0.17 55)" }}
                  >
                    <Tag className="w-3 h-3" /> {posts[0].category}
                  </span>
                  <h2 className="text-xl font-bold text-primary mb-3 leading-snug">
                    {posts[0].title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {posts[0].excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {posts[0].date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {posts[0].readTime}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {posts[0].tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-xs bg-muted text-muted-foreground border border-border"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:opacity-80 transition-opacity"
                    data-ocid="blog.primary_button"
                  >
                    Read Full Article <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Other posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.slice(1).map((post, i) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden border border-border shadow-card card-hover"
                data-ocid={`blog.item.${i + 1}`}
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold mb-3"
                    style={{ color: "oklch(0.73 0.17 55)" }}
                  >
                    <Tag className="w-3 h-3" /> {post.category}
                  </span>
                  <h3 className="font-bold text-primary text-sm leading-snug mb-3">
                    {post.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:opacity-80 transition-opacity"
                    >
                      Read More <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO note section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl font-bold text-primary mb-3">
              Looking for Geospatial Expertise?
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              Whether you need a land survey company in India, drone survey
              services, GIS mapping services, or topographic survey expertise —
              our team is ready to advise.
            </p>
            <Link to="/contact" data-ocid="blog.cta_button">
              <button
                type="button"
                className="px-6 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all inline-flex items-center gap-2"
                style={{ background: "oklch(0.22 0.056 215)" }}
              >
                Talk to Our Experts <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
