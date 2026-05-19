"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  Briefcase,
  Layers,
  HelpCircle,
  ArrowRight,
  Check,
  X,
  Menu,
  ChevronRight,
  Building,
  Factory,
  Rocket,
  HeartPulse,
  Home as HomeIcon,
  Cpu,
  Award,
  Globe,
  Users,
  Clock,
  ChevronLeft,
  Calendar,
  DollarSign
} from "lucide-react";

// Types for Services
interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  methodology: string;
  deliverables: string[];
  timeline: string;
  icon: React.ComponentType<any>;
}

// Types for Industries
interface Industry {
  name: string;
  metric: string;
  description: string;
  icon: React.ComponentType<any>;
}

// Types for Team Members
interface TeamMember {
  name: string;
  role: string;
  thought: string;
  focus: string;
  initials: string;
}

export default function HomePage() {
  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    company: "",
    email: "",
    revenue: "Under $10M",
    service: "Audit & Assurance",
    notes: ""
  });

  // Mobile Menu State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Active Service Tab State
  const [activeServiceId, setActiveServiceId] = useState("audit");

  // Active Testimonial State
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Hero Carousel State & Data
  const heroSlides = [
    {
      image: "/hero_corporate.png",
      badge: "Trusted Audit & Advisory Firm",
      heading: "Helping Businesses Navigate Finance With Confidence",
      desc: "We provide elite audit, taxation, risk compliance, and high-impact strategic financial advisory services for growing enterprises, multi-nationals, and sovereign bodies."
    },
    {
      image: "/about_corporate.png",
      badge: "Bespoke Family Office & Trust Services",
      heading: "Preserving Institutional Wealth Across Generations",
      desc: "Meticulous asset structuring, global tax optimization, and absolute discretion designed to secure generational legacy for high-net-worth families."
    },
    {
      image: "/slide3_corporate.png",
      badge: "Global Strategic Capital Advisory",
      heading: "Architecting High-Impact Corporate Transitions",
      desc: "Steering corporate acquisitions, private equity structures, structural risk mitigation, and independent enterprise valuation metrics in volatile markets."
    }
  ];
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Scroll Progress Shadow for Sticky Navbar
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Services Data
  const services: Service[] = [
    {
      id: "audit",
      title: "Audit & Assurance",
      shortDesc: "Rigorous independent examination delivering absolute financial transparency.",
      longDesc: "Our elite assurance practice provides unparalleled clarity and confidence to your board, investors, and stakeholders. We go beyond mere compliance, identifying operational efficiencies and system optimizations to reinforce structural integrity.",
      methodology: "Risk-based predictive auditing utilizing proprietary data validation frameworks.",
      deliverables: [
        "Statutory & Regulatory Audits",
        "Internal Control & Governance Assessments",
        "IFRS & GAAP Restatements",
        "Public Listing (IPO) Readiness reports"
      ],
      timeline: "Typically 6 to 12 weeks of comprehensive deep-dive analysis.",
      icon: ShieldCheck
    },
    {
      id: "tax",
      title: "Tax Advisory",
      shortDesc: "Sophisticated cross-border tax architecture and strategic structuring.",
      longDesc: "We design resilient global tax architectures that mitigate liabilities while maintaining strict international compliance. Our strategic advisors address complex multi-jurisdictional challenges for multi-nationals and private clients alike.",
      methodology: "Proactive strategic modeling aligned with international OECD frameworks.",
      deliverables: [
        "International Corporate Tax Structuring",
        "Transfer Pricing Architecture & Documentation",
        "M&A Tax Due Diligence",
        "High-Net-Worth Wealth Preservation Planning"
      ],
      timeline: "Continuous ongoing advisory with bi-annual strategic reviews.",
      icon: TrendingUp
    },
    {
      id: "risk",
      title: "Risk Consulting",
      shortDesc: "Predictive threat intelligence and institutional resilience architectures.",
      longDesc: "Navigate global volatile environments with confidence. Our experts identify, analyze, and build robust mitigation plans against financial, operational, compliance, and technological systemic threats.",
      methodology: "Quantitative risk-modeling combined with scenario analysis simulation.",
      deliverables: [
        "Enterprise Risk Management (ERM) Frameworks",
        "Regulatory & Compliance Compliance Audits",
        "Cybersecurity Risk & Resilience Assessment",
        "Crisis Management & Business Continuity Planning"
      ],
      timeline: "4 to 8 weeks to build institutional defense blueprints.",
      icon: Award
    },
    {
      id: "financial",
      title: "Financial Advisory",
      shortDesc: "Corporate finance, M&A guidance, and valuation models for strategic growth.",
      longDesc: "From expansion financing to strategic divestments, we provide the capital advisory, corporate restructuring, and valuations required to unlock high-impact corporate transitions and exponential shareholder value.",
      methodology: "Data-driven institutional corporate finance modeling & negotiations.",
      deliverables: [
        "Buy-side & Sell-side M&A Representation",
        "Capital Structure Optimization",
        "Independent Valuation & Fairness Opinions",
        "Debt Advisory & Capital Raising"
      ],
      timeline: "Deal-specific execution models, typically spanning 3 to 9 months.",
      icon: Briefcase
    },
    {
      id: "compliance",
      title: "Compliance Services",
      shortDesc: "Impeccable regulatory alignment in complex global environments.",
      longDesc: "Keep your global operations securely aligned with international authorities, central banks, and trade agencies. We implement compliance frameworks that guarantee institutional safety while streamlining growth velocity.",
      methodology: "Direct regulatory agency synchronization & predictive gap analysis.",
      deliverables: [
        "AML / KYC Architecture Implementation",
        "SEC & Global Securities Compliance",
        "ESG Governance Framework & Reporting",
        "Regulatory Reporting automation consulting"
      ],
      timeline: "Ongoing annual retainer structures and rapid deployment audits.",
      icon: Layers
    }
  ];

  // Active Service Object
  const activeService = services.find(s => s.id === activeServiceId) || services[0];

  // Industries Data
  const industries: Industry[] = [
    {
      name: "Banking & Finance",
      metric: "$450B+ Advisory Assets",
      description: "Providing capital adequacy consulting, international liquidity compliance, and asset management advisory for elite private and central banking operations.",
      icon: Building
    },
    {
      name: "Manufacturing",
      metric: "32% Operational Savings",
      description: "Optimizing cross-border supply chain taxation, capital depreciation schedules, and global footprint planning for heavy industrial groups.",
      icon: Factory
    },
    {
      name: "Startups & Growth",
      metric: "94% Scale-Up Velocity",
      description: "Specialized venture-debt structuring, cap table valuation, tax incentive capture, and institutional series A-D financing readiness.",
      icon: Rocket
    },
    {
      name: "Healthcare & Biotech",
      metric: "100% FDA/HIPAA Compliance",
      description: "Structuring licensing taxation, regulatory audit governance, and corporate acquisitions for global clinical and pharmaceutical leaders.",
      icon: HeartPulse
    },
    {
      name: "Real Estate & Infra",
      metric: "12% IRR Tax Optimization",
      description: "Advising REITs, sovereign wealth funds, and premium infrastructure developers on cross-border tax structures, valuations, and capitalization.",
      icon: HomeIcon
    },
    {
      name: "Technology & SaaS",
      metric: "15+ Successful IPOs",
      description: "Unlocking global IP capitalization, multinational transfer pricing configurations, and strategic exit preparation for tech pioneers.",
      icon: Cpu
    }
  ];

  // Testimonials Data
  const testimonials: Testimonial[] = [
    {
      quote: "Aurelia Advisory fundamentally transformed our global tax architecture. Their discretion, professional brilliance, and sheer strategic foresight saved our conglomerate tens of millions in multi-jurisdictional exposure, ensuring absolute audit compliance.",
      author: "Marcus Vance",
      role: "Chief Financial Officer",
      company: "Aetherius Global Logistics",
      initials: "MV"
    },
    {
      quote: "The assurance and internal control restructuring Aurelia executed was masterfully precise. They gave our board the structural assurance and confidence required to execute our public listing on the NYSE ahead of schedule.",
      author: "Eleanor Sterling",
      role: "Board Audit Committee Chair",
      company: "Vanguard Life Sciences",
      initials: "ES"
    },
    {
      quote: "Navigating international capital raises requires absolute certainty and prestige. Aurelia has been our institutional advisor through multiple corporate rounds, delivering meticulous valuation reports that institutional investors respected instantly.",
      author: "Dr. Kenji Tanaka",
      role: "Co-Founder & CEO",
      company: "Mirai Nanotech Research",
      initials: "KT"
    }
  ];

  // Handle Form Submission
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStep(2); // Success step
  };

  const resetForm = () => {
    setBookingForm({
      name: "",
      company: "",
      email: "",
      revenue: "Under $10M",
      service: "Audit & Assurance",
      notes: ""
    });
    setBookingStep(1);
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F7]">

      {/* 1. Header / Navbar */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? "glass-nav py-4 shadow-2xl" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 tracking-[0.25em] text-lg font-bold text-white transition-colors duration-300">
            <span className="text-[#C5A059] font-light">A U R E L I A</span>
            <span className="hidden sm:inline font-semibold text-xs tracking-widest text-[#A1A1AA]">/ ADVISORY</span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-10">
            <a href="#services" className="text-sm font-medium text-[#A1A1AA] hover:text-white luxury-link transition-colors duration-300">Services</a>
            <a href="#industries" className="text-sm font-medium text-[#A1A1AA] hover:text-white luxury-link transition-colors duration-300">Industries</a>
            <a href="#about" className="text-sm font-medium text-[#A1A1AA] hover:text-white luxury-link transition-colors duration-300">About</a>
            <a href="#testimonials" className="text-sm font-medium text-[#A1A1AA] hover:text-white luxury-link transition-colors duration-300">Clients</a>
            <a href="#contact" className="text-sm font-medium text-[#A1A1AA] hover:text-white luxury-link transition-colors duration-300">Contact</a>
          </nav>

          {/* CTA Button Desktop */}
          <div className="hidden md:block">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="px-6 py-2.5 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/5 hover:bg-[#C5A059] text-white hover:text-[#0A0A0B] text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer shimmer-hover"
            >
              Schedule Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-[#C5A059] transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden w-full bg-[#0E0E10]/95 border-b border-white/5 absolute top-full left-0 z-40 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                <a
                  href="#services"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Services
                </a>
                <a
                  href="#industries"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Industries
                </a>
                <a
                  href="#about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  About
                </a>
                <a
                  href="#testimonials"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Clients
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Contact
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsBookingOpen(true);
                  }}
                  className="w-full mt-4 py-3 rounded-full bg-[#C5A059] text-[#0A0A0B] text-sm font-semibold uppercase tracking-wider text-center"
                >
                  Schedule Consultation
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section: Full Screen Cover Background Carousel */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Slide Carousel */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeHeroIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={heroSlides[activeHeroIdx].image}
                alt="Aurelia Corporate Finance Boardroom"
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
              {/* Luxury dark overlays for premium depth and readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/60 to-[#0A0A0B]/40" />
              <div className="absolute inset-0 bg-[#0A0A0B]/40" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Ambient structural glowing rings */}
        <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-[#C5A059]/10 rounded-full blur-[100px] pointer-events-none z-10" />
        <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-white/2 rounded-full blur-[120px] pointer-events-none z-10" />

        {/* Content Wrapper */}
        <div className="max-w-5xl mx-auto px-6 md:px-12 w-full text-center z-10 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeHeroIdx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center text-center"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/20 text-[#DFCA9B] text-xs font-semibold uppercase tracking-wider mb-6">
                <ShieldCheck size={14} className="text-[#C5A059]" />
                <span>{heroSlides[activeHeroIdx].badge}</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tight leading-[1.1] text-white mb-6 max-w-4xl">
                {heroSlides[activeHeroIdx].heading.split(" ").slice(0, -2).join(" ")}{" "}
                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#DFCA9B] to-[#C5A059]">
                  {heroSlides[activeHeroIdx].heading.split(" ").slice(-2).join(" ")}
                </span>
              </h1>

              {/* Paragraph */}
              <p className="text-base md:text-lg text-[#D1D1D6] leading-relaxed max-w-2xl mb-10 font-light">
                {heroSlides[activeHeroIdx].desc}
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="px-8 py-4 rounded-full bg-[#C5A059] text-[#0A0A0B] text-sm font-semibold uppercase tracking-wider hover:bg-[#DFCA9B] transition-all duration-300 text-center cursor-pointer shadow-lg shadow-[#C5A059]/10"
                >
                  Schedule Consultation
                </button>
                <a
                  href="#services"
                  className="px-8 py-4 rounded-full border border-white/10 hover:border-[#C5A059]/40 bg-white/2 hover:bg-[#C5A059]/5 text-white hover:text-[#DFCA9B] text-sm font-semibold uppercase tracking-wider transition-all duration-300 text-center flex items-center justify-center gap-2"
                >
                  <span>Explore Services</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Indicator Dots */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveHeroIdx(idx)}
              className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${activeHeroIdx === idx ? "bg-[#C5A059] w-8" : "bg-white/20 hover:bg-white/40 w-2.5"}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 3. Trust Stats Section */}
      <section className="py-12 bg-[#0C0C0E] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              { label: "Elite Experience", stat: "75+ Years" },
              { label: "Global Clients", stat: "500+" },
              { label: "International Offices", stat: "15+" },
              { label: "Regulated Experts", stat: "200+ Professionals" }
            ].map((statItem, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                <span className="text-3xl md:text-4xl font-light text-white tracking-tight">
                  <span className="font-semibold text-[#C5A059]">{statItem.stat.split(" ")[0]}</span> {statItem.stat.split(" ").slice(1).join(" ")}
                </span>
                <span className="text-xs uppercase tracking-widest text-[#A1A1AA] mt-2 font-medium">
                  {statItem.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="py-24 relative overflow-hidden">
        <div className="absolute top-[30%] left-[10%] w-[300px] h-[300px] bg-white/2 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-[#C5A059] text-xs font-semibold uppercase tracking-widest mb-3 block">Expertise Areas</span>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white">
                Bespoke Corporate <br className="hidden sm:inline" />
                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#DFCA9B]">Financial Solutions</span>
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#A1A1AA] font-light max-w-sm">
              We operate under absolute integrity, executing meticulously designed services tailored for organizations navigating dynamic fiscal pathways.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = activeServiceId === service.id;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`glass-card p-6 rounded-[20px] cursor-pointer flex flex-col justify-between h-full min-h-[260px] select-none ${isActive ? "border-[#C5A059]/40 bg-rgba(197,160,89,0.06)" : ""}`}
                >
                  <div>
                    {/* Icon Container */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border mb-6 transition-colors duration-300 ${isActive ? "bg-[#C5A059] border-[#C5A059] text-[#0A0A0B]" : "bg-white/3 border-white/10 text-[#C5A059]"}`}>
                      <Icon size={18} />
                    </div>

                    <h3 className="text-base font-semibold text-white mb-3 tracking-wide">{service.title}</h3>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed font-light">{service.shortDesc}</p>
                  </div>

                  <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C5A059] group">
                    <span>Methodology</span>
                    <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Dynamic Service Detail View */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeServiceId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full bg-[#121214]/60 border border-white/5 rounded-[24px] p-8 md:p-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">

                {/* Info Part */}
                <div className="lg:col-span-7">
                  <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">Active Service Highlight</span>
                  <h3 className="text-2xl md:text-3xl font-light text-white mt-2 mb-6 tracking-tight">
                    {activeService.title} <span className="font-semibold">Framework</span>
                  </h3>
                  <p className="text-sm md:text-base text-[#A1A1AA] font-light leading-relaxed mb-8">
                    {activeService.longDesc}
                  </p>

                  {/* Methodology Detail */}
                  <div className="p-5 rounded-[16px] bg-[#0A0A0B]/40 border border-white/5 flex items-start gap-4">
                    <HelpCircle className="text-[#C5A059] shrink-0 mt-0.5" size={20} />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Elite Operational Methodology</h4>
                      <p className="text-xs text-[#A1A1AA] leading-relaxed mt-1 font-light">{activeService.methodology}</p>
                    </div>
                  </div>
                </div>

                {/* Deliverables Part */}
                <div className="lg:col-span-5 flex flex-col gap-6 h-full justify-between">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DFCA9B] mb-4">Core Deliverables</h4>
                    <ul className="space-y-3">
                      {activeService.deliverables.map((deliv, index) => (
                        <li key={index} className="flex items-start gap-3 text-xs text-[#A1A1AA] font-light">
                          <Check size={14} className="text-[#C5A059] mt-0.5 shrink-0" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#A1A1AA]">Typical Timeline</span>
                      <p className="text-xs font-semibold text-white mt-0.5">{activeService.timeline}</p>
                    </div>

                    <button
                      onClick={() => setIsBookingOpen(true)}
                      className="px-5 py-2.5 rounded-full bg-[#C5A059] hover:bg-[#DFCA9B] text-[#0A0A0B] text-[10px] font-bold uppercase tracking-wider transition-all duration-300"
                    >
                      Book Engagement
                    </button>
                  </div>

                </div>

              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* 5. About Section */}
      <section id="about" className="py-24 bg-[#0C0C0E] border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-[#C5A059]/5 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Side: About Image */}
            <div className="lg:col-span-5 relative w-full h-[320px] sm:h-[450px] lg:h-[500px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="w-full h-full rounded-[24px] overflow-hidden relative border border-white/5 shadow-2xl"
              >
                <Image
                  src="/about_corporate.png"
                  alt="Aurelia Advisory Corporate Lobby"
                  fill
                  className="object-cover"
                  sizes="(max-w-7xl) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-[#0A0A0B]/40" />
                {/* Muted gold architectural frame */}
                <div className="absolute inset-4 border border-[#C5A059]/10 rounded-[20px] pointer-events-none" />
              </motion.div>

              {/* Minimalist overlay */}
              <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-[20px] border border-white/10 hidden sm:flex flex-col max-w-[200px]">
                <Clock size={20} className="text-[#C5A059] mb-3" />
                <span className="text-[10px] uppercase tracking-widest text-[#A1A1AA]">Turnaround Precision</span>
                <span className="text-white text-xs font-semibold mt-1">99.8% Project Deadline Match</span>
              </div>
            </div>

            {/* Right Side: Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="text-[#C5A059] text-xs font-semibold uppercase tracking-widest mb-3 block">Corporate Heritage</span>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white mb-6">
                Pioneering Strategic Financial <br />
                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#DFCA9B]">Discretion & Stewardship</span>
              </h2>

              <p className="text-sm md:text-base text-[#A1A1AA] font-light leading-relaxed mb-6">
                Established as a multi-family corporate advisory boutique, Aurelia has expanded globally to safeguard and optimize the financial health of world-class brands. We approach corporate structure through a lens of extreme precision, risk mitigation, and long-term sovereignty.
              </p>

              <p className="text-sm text-[#A1A1AA] font-light leading-relaxed mb-8">
                Whether steering complex cross-border acquisitions or managing institutional compliance benchmarks, our boutique operational framework guarantees dedicated senior partner access at every critical stage.
              </p>

              {/* Bullet Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mb-8">
                {[
                  { title: "Absolute Discretion", desc: "Non-disclosure protocol matching private sovereign trusts." },
                  { title: "Rigorous Precision", desc: "Meticulous verification leaving zero room for interpretation." },
                  { title: "Strategic Foresight", desc: "Structuring operations to preempt next-decade global shifts." }
                ].map((pillar, idx) => (
                  <div key={idx} className="flex flex-col gap-2">
                    <h4 className="text-xs font-semibold text-white tracking-wide">{pillar.title}</h4>
                    <p className="text-[11px] text-[#A1A1AA] leading-normal font-light">{pillar.desc}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="px-8 py-3.5 rounded-full border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#0A0A0B] text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer"
              >
                Consult Our Partners
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Industries Section */}
      <section id="industries" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[#C5A059] text-xs font-semibold uppercase tracking-widest mb-3 block">Sectors We Empower</span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white mb-4">
              Decisive Impact Across <br className="hidden sm:inline" />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#DFCA9B]">Global Enterprise Sectors</span>
            </h2>
            <p className="text-xs md:text-sm text-[#A1A1AA] font-light">
              We deploy highly specialized partner committees with direct industrial tenure to steer sector-specific governance.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="glass-card p-8 rounded-[24px] flex flex-col justify-between min-h-[250px]"
                >
                  <div>
                    {/* Sector Top Info */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-full bg-white/3 border border-white/10 flex items-center justify-center text-[#C5A059]">
                        <Icon size={18} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] bg-[#C5A059]/10 px-3 py-1 rounded-full border border-[#C5A059]/20">
                        {ind.metric}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-white mb-3 tracking-wide">{ind.name}</h3>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed font-light">{ind.description}</p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    <span>Specialized Committee Staffed</span>
                    <Check size={12} className="text-[#C5A059]" />
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section id="testimonials" className="py-24 bg-[#0C0C0E] border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-[40%] left-[-10%] w-[300px] h-[300px] bg-[#C5A059]/3 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">

          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[#C5A059] text-xs font-semibold uppercase tracking-widest mb-3 block">Corporate Trust</span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white">
              Endorsements of <span className="font-semibold text-[#DFCA9B]">Sovereign Performance</span>
            </h2>
          </div>

          {/* Testimonial Active Display */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonialIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full bg-[#121214]/40 border border-white/5 rounded-[24px] p-8 md:p-12 text-center flex flex-col items-center"
              >
                {/* Large Quote Mark */}
                <span className="text-5xl md:text-6xl text-[#C5A059]/20 font-serif leading-none mb-6">“</span>

                <p className="text-base md:text-lg md:text-xl font-light text-[#E5E5E7] leading-relaxed max-w-3xl mb-8">
                  {testimonials[activeTestimonialIdx].quote}
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  {/* Initials Placeholder styled extremely premium */}
                  <div className="w-12 h-12 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center font-semibold text-sm tracking-widest">
                    {testimonials[activeTestimonialIdx].initials}
                  </div>
                  <div className="text-left">
                    <h4 className="text-white text-sm font-semibold tracking-wide">{testimonials[activeTestimonialIdx].author}</h4>
                    <p className="text-xs text-[#A1A1AA] mt-0.5 font-light">
                      {testimonials[activeTestimonialIdx].role} <span className="text-[#C5A059]">/</span> {testimonials[activeTestimonialIdx].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setActiveTestimonialIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/2 hover:bg-[#C5A059]/10 hover:border-[#C5A059]/30 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Pagination Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonialIdx(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${activeTestimonialIdx === idx ? "bg-[#C5A059] w-6" : "bg-white/20"}`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveTestimonialIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/2 hover:bg-[#C5A059]/10 hover:border-[#C5A059]/30 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 8. Final CTA Section */}
      <section id="contact" className="py-28 relative overflow-hidden">
        {/* Background Radial Light */}
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/5 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="text-[#C5A059] text-xs font-semibold uppercase tracking-widest mb-4 block">Schedule Private Session</span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6">
            Let’s Build Financial <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#DFCA9B]">Confidence Together</span>
          </h2>
          <p className="text-sm md:text-base text-[#A1A1AA] font-light leading-relaxed max-w-xl mx-auto mb-10">
            Initiate a partner consultation. Our executive leadership will review your enterprise requirements under non-disclosure protocols and assemble a tailored response.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C5A059] hover:bg-[#DFCA9B] text-[#0A0A0B] text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl cursor-pointer"
            >
              Book a Consultation
            </button>
            <a
              href="mailto:partners@aureliaadvisory.com"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 hover:border-white/20 bg-white/2 hover:bg-white/5 text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 text-center"
            >
              Direct Partner Email
            </a>
          </div>
        </div>
      </section>

      {/* 9. Footer Section */}
      <footer className="bg-[#070708] border-t border-white/5 pt-20 pb-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

            {/* Col 1: Brand Info */}
            <div className="lg:col-span-4 flex flex-col items-start">
              <a href="#" className="flex items-center gap-2 tracking-[0.25em] text-lg font-bold text-white mb-6">
                <span className="text-[#C5A059] font-light">A U R E L I A</span>
              </a>
              <p className="text-xs text-[#A1A1AA] leading-relaxed font-light mb-6 max-w-xs">
                Aurelia Advisory is a premier boutique consulting firm providing elite audit, tax assurance, and strategic compliance structuring for multinational companies, luxury trusts, and private investment offices.
              </p>
              <div className="text-[10px] text-[#A1A1AA]/60 font-light max-w-xs border-l border-[#C5A059]/40 pl-3">
                Registered Office: 88 Park Avenue, Suite 1400, New York, NY 10022. Regulated under SEC and PCAOB framework standards.
              </div>
            </div>

            {/* Col 2: Services Quick Links */}
            <div className="lg:col-span-3 lg:col-start-6">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-6">Advisory Focus</h4>
              <ul className="space-y-3">
                {services.map(s => (
                  <li key={s.id}>
                    <a
                      href="#services"
                      onClick={() => setActiveServiceId(s.id)}
                      className="text-xs text-[#A1A1AA] hover:text-white transition-colors font-light"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Sectors */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-6">Key Sectors</h4>
              <ul className="space-y-3">
                {industries.map((ind, i) => (
                  <li key={i}>
                    <a href="#industries" className="text-xs text-[#A1A1AA] hover:text-white transition-colors font-light">
                      {ind.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Corporate / Contacts */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-6">Inquiries</h4>
              <ul className="space-y-3 text-xs text-[#A1A1AA] font-light">
                <li>
                  <span className="text-white block font-medium">Partner Desk</span>
                  <a href="tel:+12128889000" className="hover:text-white transition-colors">+1 (212) 888-9000</a>
                </li>
                <li>
                  <span className="text-white block font-medium">Secured Email</span>
                  <a href="mailto:partners@aureliaadvisory.com" className="hover:text-white transition-colors break-all">partners@aureliaadvisory.com</a>
                </li>
                <li>
                  <span className="text-white block font-medium">Response Protocol</span>
                  <span>Within 4 Business Hours</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Legal bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <span className="text-[10px] text-[#A1A1AA]/60 font-light text-center md:text-left">
              &copy; {new Date().getFullYear()} Aurelia Advisory Partners LLC. All rights reserved.
            </span>

            <div className="flex items-center gap-6 text-[10px] text-[#A1A1AA]/60 font-light">
              <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
              <a href="#" className="hover:text-white transition-colors">Transparency Disclosure</a>
              <a href="#" className="hover:text-white transition-colors">Global Regulatory Framework</a>
            </div>
          </div>

        </div>
      </footer>

      {/* 10. Interactive Consultation Booking Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 w-full h-full z-50 flex items-center justify-center px-4">
            {/* Dark glassmorphic overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={resetForm}
              className="absolute inset-0 w-full h-full bg-[#050506]/90 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl bg-[#121214] border border-white/10 rounded-[28px] overflow-hidden shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={resetForm}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/2 hover:bg-white/10 text-white hover:text-[#C5A059] transition-all cursor-pointer"
                aria-label="Close Modal"
              >
                <X size={18} />
              </button>

              <div className="p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {bookingStep === 1 ? (
                    <motion.div
                      key="form-step"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-[#C5A059] text-xs font-semibold uppercase tracking-widest block mb-2">Partner Engagement Desk</span>
                      <h3 className="text-2xl font-light text-white mb-6">Initiate Corporate Advisory</h3>

                      <form onSubmit={handleBookingSubmit} className="space-y-5">

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Name */}
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="modal-name" className="text-[10px] uppercase tracking-wider text-[#A1A1AA] font-semibold">Your Name</label>
                            <input
                              id="modal-name"
                              type="text"
                              required
                              placeholder="e.g. Sterling H. Croft"
                              value={bookingForm.name}
                              onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                              className="w-full px-4 py-3 rounded-[12px] bg-[#0A0A0B] border border-white/10 text-white text-xs placeholder-white/30 focus:border-[#C5A059] outline-none transition-colors"
                            />
                          </div>

                          {/* Company */}
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="modal-company" className="text-[10px] uppercase tracking-wider text-[#A1A1AA] font-semibold">Enterprise / Institution</label>
                            <input
                              id="modal-company"
                              type="text"
                              required
                              placeholder="e.g. Apex Wealth Fund LLC"
                              value={bookingForm.company}
                              onChange={(e) => setBookingForm({ ...bookingForm, company: e.target.value })}
                              className="w-full px-4 py-3 rounded-[12px] bg-[#0A0A0B] border border-white/10 text-white text-xs placeholder-white/30 focus:border-[#C5A059] outline-none transition-colors"
                            />
                          </div>
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="modal-email" className="text-[10px] uppercase tracking-wider text-[#A1A1AA] font-semibold">Secured Email</label>
                          <input
                            id="modal-email"
                            type="email"
                            required
                            placeholder="e.g. s.croft@apexwealth.com"
                            value={bookingForm.email}
                            onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-[12px] bg-[#0A0A0B] border border-white/10 text-white text-xs placeholder-white/30 focus:border-[#C5A059] outline-none transition-colors"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Financial Tier */}
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="modal-revenue" className="text-[10px] uppercase tracking-wider text-[#A1A1AA] font-semibold">Annual Capital Tier</label>
                            <select
                              id="modal-revenue"
                              value={bookingForm.revenue}
                              onChange={(e) => setBookingForm({ ...bookingForm, revenue: e.target.value })}
                              className="w-full px-4 py-3 rounded-[12px] bg-[#0A0A0B] border border-white/10 text-white text-xs focus:border-[#C5A059] outline-none transition-colors cursor-pointer"
                            >
                              <option className="bg-[#121214]" value="Under $10M">Under $10M USD</option>
                              <option className="bg-[#121214]" value="$10M - $100M">$10M - $100M USD</option>
                              <option className="bg-[#121214]" value="$100M - $500M">$100M - $500M USD</option>
                              <option className="bg-[#121214]" value="$500M+">$500M+ USD / Sovereign</option>
                            </select>
                          </div>

                          {/* Requested Service */}
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="modal-service" className="text-[10px] uppercase tracking-wider text-[#A1A1AA] font-semibold">Primary Focus Area</label>
                            <select
                              id="modal-service"
                              value={bookingForm.service}
                              onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })}
                              className="w-full px-4 py-3 rounded-[12px] bg-[#0A0A0B] border border-white/10 text-white text-xs focus:border-[#C5A059] outline-none transition-colors cursor-pointer"
                            >
                              {services.map(s => (
                                <option key={s.id} className="bg-[#121214]" value={s.title}>{s.title}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Brief Notes */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="modal-notes" className="text-[10px] uppercase tracking-wider text-[#A1A1AA] font-semibold">Context / Notes (Strictly Confidential)</label>
                          <textarea
                            id="modal-notes"
                            rows={3}
                            placeholder="Describe specific fiscal challenges or regulatory timelines (Optional)..."
                            value={bookingForm.notes}
                            onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                            className="w-full px-4 py-3 rounded-[12px] bg-[#0A0A0B] border border-white/10 text-white text-xs placeholder-white/30 focus:border-[#C5A059] outline-none transition-colors resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full mt-2 py-4 rounded-full bg-[#C5A059] hover:bg-[#DFCA9B] text-[#0A0A0B] text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Calendar size={14} />
                          <span>Initiate Secured Booking</span>
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success-step"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-center py-8 flex flex-col items-center"
                    >
                      {/* Success luxury ring */}
                      <div className="w-16 h-16 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] mb-6">
                        <Check size={28} />
                      </div>

                      <span className="text-[#C5A059] text-xs font-semibold uppercase tracking-widest block mb-2">Protocol Successful</span>
                      <h3 className="text-2xl font-light text-white mb-4">Request Logged Securely</h3>

                      <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-sm mb-8 font-light">
                        Thank you, <span className="font-semibold text-white">{bookingForm.name}</span>. Aurelia Advisory partners have received your request for <span className="font-semibold text-white">{bookingForm.service}</span> regarding <span className="font-semibold text-white">{bookingForm.company}</span>.
                      </p>

                      <div className="w-full bg-[#0A0A0B]/60 border border-white/5 rounded-[16px] p-4 text-left text-xs mb-8 flex items-start gap-3">
                        <Calendar size={18} className="text-[#C5A059] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[#A1A1AA] block text-[10px] uppercase font-semibold">Response Horizon</span>
                          <span className="text-white">A Senior Partner will call or email within 4 business hours to arrange a secure video connection.</span>
                        </div>
                      </div>

                      <button
                        onClick={resetForm}
                        className="px-8 py-3 rounded-full border border-white/10 hover:border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all"
                      >
                        Return to Site
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
