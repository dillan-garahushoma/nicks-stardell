import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  FileText,
  Home as HomeIcon,
  Building2,
  Wrench,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  Clock,
  Send,
  Info,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Camera,
  ImagePlus,
  Sparkles,
  Check,
  Zap,
  Award,
  Layers,
  PhoneCall,
} from 'lucide-react';

// Branded Star-"A" Emblem matching the uploaded Stardell Electrical logo
function StardellEmblemSvg({ className = 'w-10 h-10', animated = false }) {
  return (
    <svg
      viewBox="0 0 200 192"
      className={`${className} ${animated ? 'animate-emblem-float' : ''}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Stardell Electrical Emblem"
    >
      <polygon
        points="100,6 124,74 195,74 138,116 159,185 100,143 41,185 62,116 5,74 76,74"
        fill="#002EE6"
        stroke="#02083D"
        strokeWidth="6"
        strokeLinejoin="miter"
      />
      <path
        d="M100 54 L63 148 L80 148 L89 124 L111 124 L120 148 L137 148 Z M94 109 L100 91 L106 109 Z"
        fill="#FFFFFF"
        stroke="#02083D"
        strokeWidth="3.5"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

// Viewport-aware breathing wrapper so active sections gently come alive as you scroll
function ViewportBreatheSection({ children, className = '', id }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.14,
        rootMargin: '-40px 0px -40px 0px',
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        inView
          ? 'opacity-100 translate-y-0 scale-100 viewport-breathing'
          : 'opacity-80 translate-y-5 scale-[0.988]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const SERVICES_DATA = [
  {
    id: 'residential',
    category: 'Residential',
    title: 'Home Wiring & Rewiring',
    shortDesc:
      'Complete new-build residential wiring, partial home rewiring, plug point additions, and dedicated appliance circuits.',
    fullDesc:
      'Safe, SANS-compliant electrical installations for houses, townhouses, and apartments across Queensburgh, Malvern, and greater KZN. From adding extra wall sockets to full property rewires.',
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
    icon: HomeIcon,
    highlights: [
      'New plug points & dedicated stove/geyser circuits',
      'Full & partial house rewiring',
      'Earth leakage & surge protection upgrades',
    ],
    verificationNote: 'Confirm full residential scope with owner',
  },
  {
    id: 'db-boards',
    category: 'Maintenance',
    title: 'DB Board Upgrades & Repairs',
    shortDesc:
      'Distribution board replacements, circuit breaker upgrades, earth leakage troubleshooting, and neat circuit labelling.',
    fullDesc:
      'Outdated or tripping distribution boards pose serious safety risks. We inspect, repair, and upgrade residential and small-business DB boards with clearly labelled breakers and compliant protection.',
    image:
      'https://images.unsplash.com/photo-1558402529-d2638a7023e9?auto=format&fit=crop&w=900&q=80',
    icon: ShieldCheck,
    highlights: [
      'Tripping breaker & earth leakage diagnosis',
      'Modern DIN-rail DB board replacements',
      'Clear circuit schedules & surge arrestors',
    ],
    verificationNote: 'Standard electrical contracting capability',
  },
  {
    id: 'coc',
    category: 'Compliance',
    title: 'Electrical Certificates of Compliance (COC)',
    shortDesc:
      'Thorough electrical safety inspections, fault rectification, and compliance certification for property transfers and insurance.',
    fullDesc:
      'Buying, selling, or insuring a property requires a valid Electrical Certificate of Compliance. We conduct full installation testing and assist with any required remedial repairs.',
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80',
    icon: FileText,
    highlights: [
      'Pre-sale & transfer electrical inspections',
      'Earth continuity & insulation resistance testing',
      'Remedial repairs to bring boards up to code',
    ],
    verificationNote: 'Owner to confirm active ECA(SA) / DoEL registration details',
  },
  {
    id: 'fault-finding',
    category: 'Maintenance',
    title: 'Fault Finding & Electrical Repairs',
    shortDesc:
      'Systematic diagnostics for power outages, tripping circuits, overheating plugs, and damaged cabling.',
    fullDesc:
      'When part of your home or business loses power or trips intermittently, we trace the root cause accurately and carry out lasting, compliant repairs.',
    image:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80',
    icon: AlertTriangle,
    highlights: [
      'Short-circuit & open-neutral tracing',
      'Geyser thermostat & element electrical checks',
      'Damaged socket, switch & isolator replacement',
    ],
    verificationNote: 'Confirm after-hours / emergency call-out policy',
  },
  {
    id: 'lighting',
    category: 'Residential',
    title: 'Indoor, Outdoor & Security Lighting',
    shortDesc:
      'Energy-efficient LED downlights, day-night perimeter floodlights, garden lighting, and motion sensor installations.',
    fullDesc:
      'Improve visibility, security, and energy efficiency around your property with modern LED retrofits, automated day-night switches, and weatherproof exterior fittings.',
    image:
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=900&q=80',
    icon: Lightbulb,
    highlights: [
      'LED downlight & indoor fixture upgrades',
      'Day-night & motion-sensor security floodlights',
      'Weatherproof exterior & perimeter wiring',
    ],
    verificationNote: 'Draft service structure pending owner approval',
  },
  {
    id: 'commercial',
    category: 'Commercial',
    title: 'Commercial & Light Industrial Maintenance',
    shortDesc:
      'Reliable electrical maintenance, office lighting upgrades, three-phase checks, and distribution repairs for local businesses.',
    fullDesc:
      'Supporting shops, offices, workshops, and commercial premises in Queensburgh and surrounding KZN industrial hubs with dependable electrical installations and preventative maintenance.',
    image:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=900&q=80',
    icon: Building2,
    highlights: [
      'Office & retail lighting and power distribution',
      'Routine electrical safety & preventative checks',
      'Three-phase & workshop power maintenance',
    ],
    verificationNote: 'Confirm exact commercial & industrial scope with owner',
  },
  {
    id: 'solar',
    category: 'Solar',
    title: 'New Solar Equipment Installation',
    shortDesc: 'Installation of brand-new solar equipment for residential and business properties.',
    fullDesc: 'Stardell Electrical installs new solar equipment and associated electrical components. The service is limited to brand-new equipment; pre-owned and second-hand solar equipment is not installed.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
    icon: Zap,
    highlights: ['Installation of brand-new solar equipment only', 'Solar system setup for homes and businesses', 'Electrical integration and safety checks'],
    verificationNote: 'Confirm solar system design, supply options and certification scope',
  },
  {
    id: 'inverters',
    category: 'Backup Power',
    title: 'Inverter Installation',
    shortDesc: 'Installation and electrical integration of inverter systems for backup power.',
    fullDesc: 'Installation of inverter systems for residential and commercial properties, with the configuration tailored to site conditions and power requirements.',
    image: 'https://images.unsplash.com/photo-1473341304170-971938b524f3?auto=format&fit=crop&w=900&q=80',
    icon: Layers,
    highlights: ['New inverter system installation', 'Electrical connections and system integration', 'Site-specific backup power setup'],
    verificationNote: 'Confirm inverter brands, capacities and battery supply scope',
  },
  {
    id: 'generators',
    category: 'Backup Power',
    title: 'Generator Installation',
    shortDesc: 'Generator installation and electrical integration for backup power requirements.',
    fullDesc: 'Generator installation services for homes and businesses, including electrical integration suited to the property and its backup power needs.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
    icon: Building2,
    highlights: ['Generator installation', 'Electrical integration and changeover arrangements', 'Backup power solutions for homes and businesses'],
    verificationNote: 'Confirm generator supply, capacity range and changeover scope',
  },
  {
    id: 'lightning-protection',
    category: 'Lightning Protection',
    title: 'Earthing & Lightning Protection',
    shortDesc: 'Installation and certification of earthing and lightning protection systems.',
    fullDesc: 'Installation and certification of earthing and lightning protection systems to help protect people, buildings and electrical assets from lightning-related risks.',
    image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=900&q=80',
    icon: ShieldCheck,
    highlights: ['Lightning protection system installation', 'Earthing system installation', 'Inspection and certification of lightning protection systems'],
    verificationNote: 'Confirm applicable ELPA membership/certification details and certification authority',
  },
];

const PORTFOLIO_SLOTS = [
  {
    slotNumber: '01',
    title: 'Residential DB Board Upgrade',
    area: 'Queensburgh, KZN',
    category: 'Residential',
    instruction:
      'Replace with real before/after photograph of a completed distribution board installation.',
  },
  {
    slotNumber: '02',
    title: 'COC Inspection & Compliance Rectification',
    area: 'Malvern, KZN',
    category: 'Compliance',
    instruction:
      'Replace with approved client photo showing testing equipment or neat compliant board wiring.',
  },
  {
    slotNumber: '03',
    title: 'Commercial Office & Workshop Lighting',
    area: 'Cavendish / Queensburgh',
    category: 'Commercial',
    instruction:
      'Replace with real photograph of an indoor or commercial lighting project.',
  },
  {
    slotNumber: '04',
    title: 'Exterior Security & Perimeter Floodlights',
    area: 'Greater KZN',
    category: 'Residential',
    instruction:
      'Replace with real photo of outdoor weatherproof conduit and security lighting.',
  },
  {
    slotNumber: '05',
    title: 'Fault Finding & Circuit Restoration',
    area: 'Queensburgh / Malvern',
    category: 'Maintenance',
    instruction:
      'Replace with approved photo from a diagnostic or repair job.',
  },
  {
    slotNumber: '06',
    title: 'Stardell Electrical Team / Service Vehicle',
    area: 'Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 — ABOVE TOMS HARDWARE',
    category: 'Company',
    instruction:
      'Replace with an authentic team portrait or branded Stardell Electrical vehicle photo.',
  },
];

const FAQS_DATA = [
  {
    question: 'Which areas in KZN does Stardell Electrical service?',
    answer:
      'We are based at Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 (above Toms Hardware) and service residential and commercial clients across KZN. Contact us to confirm call-out availability for your specific suburb.',
    verified: true,
  },
  {
    question: 'How do I request a quotation for electrical work?',
    answer:
      'You can call our office directly on 031 464 5099, email info@stardell.co.za, or complete our online Quote Request form with your suburb and a brief description of the work needed.',
    verified: true,
  },
  {
    question: 'Can you assist with Electrical Certificates of Compliance (COC)?',
    answer:
      'Yes—we assist homeowners, buyers, and sellers with electrical safety inspections, remedial compliance work, and COC enquiries. (Note for owner: confirm active ECA(SA) / Department of Employment and Labour registration details before launch.)',
    verified: false,
  },
  {
    question: 'What happens if my distribution board keeps tripping?',
    answer:
      'Persistent tripping usually indicates an earth leakage fault, an overloaded circuit, or a faulty appliance/breaker. Switch off non-essential breakers and contact us on 031 464 5099 so we can safely trace and repair the fault.',
    verified: true,
  },
  {
    question: 'Do you handle both small residential repairs and larger installations?',
    answer:
      'Yes, from single plug point repairs and fault finding to distribution board upgrades, lighting installations, and commercial electrical maintenance. (Owner to confirm full service boundaries before launch.)',
    verified: false,
  },
];

const SERVICE_AREAS = [
  'Queensburgh',
  'Malvern',
  'Cavendish',
  'Escombe',
  'Northdene',
  'Moseley',
  'Bellair',
  'Hillary',
  'Yellowwood Park',
  'Pinetown & Westville',
  'KZN Central & South',
];

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScopeNotes, setShowScopeNotes] = useState(true);
  const [serviceFilter, setServiceFilter] = useState('All');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [homeFaqIndex, setHomeFaqIndex] = useState(0);

  // Quote Form State
  const [quoteForm, setQuoteForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    suburb: '',
    serviceType: 'Home Wiring & Rewiring',
    urgency: 'Standard Quotation',
    description: '',
  });
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Set page title and dynamic SVG favicon matching the uploaded Star-A logo
  useEffect(() => {
    document.title = 'Stardell Electrical | Queensburgh & KZN Electrical Contractors';
    const svgFavicon = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 192">
        <polygon points="100,6 124,74 195,74 138,116 159,185 100,143 41,185 62,116 5,74 76,74" fill="#002EE6" stroke="#02083D" stroke-width="6"/>
        <path d="M100 54 L63 148 L80 148 L89 124 L111 124 L120 148 L137 148 Z M94 109 L100 91 L106 109 Z" fill="#FFFFFF" stroke="#02083D" stroke-width="3.5"/>
      </svg>
    `.trim();
    const encoded = 'data:image/svg+xml,' + encodeURIComponent(svgFavicon);
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = encoded;
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [activePage]);

  const navigateTo = (page, preselectedService = null) => {
    if (preselectedService) {
      setQuoteForm((prev) => ({ ...prev, serviceType: preselectedService }));
    }
    setActivePage(page);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setQuoteSubmitted(true);
  };

  const filteredServices =
    serviceFilter === 'All'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === serviceFilter);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'work', label: 'Our Work' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const whatsappDemoUrl =
    'https://wa.me/27314645099?text=Hi%20Stardell%20Electrical%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20electrical%20work.';

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-700 selection:text-white">
      {/* Custom Keyframes & Viewport Breathing Styles */}
      <style>{`
        @keyframes emblemFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-7px) scale(1.03); }
        }
        @keyframes viewportBreathe {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-3px) scale(1.004);
          }
        }
        @keyframes pulseGlowRing {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(0, 46, 230, 0.22);
          }
          50% {
            box-shadow: 0 0 0 12px rgba(0, 46, 230, 0);
          }
        }
        .animate-emblem-float {
          animation: emblemFloat 2.6s ease-in-out infinite;
        }
        .viewport-breathing {
          animation: viewportBreathe 5.5s ease-in-out infinite;
        }
        .animate-pulse-ring {
          animation: pulseGlowRing 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* Client Mockup Presentation Bar */}
      <div className="bg-[#02083D] text-white text-xs border-b border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#002EE6] text-white font-semibold tracking-wide uppercase text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Website Demo
            </span>
            <span className="text-blue-100">
              Proposed design for <strong className="text-white">Stardell Electrical</strong> (
              <span className="text-emerald-300 font-medium">stardell.co.za</span>)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowScopeNotes(!showScopeNotes)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white transition-colors font-medium"
            >
              {showScopeNotes ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showScopeNotes ? 'Hide Scope Notes' : 'Show Scope Notes'}
            </button>
          </div>
        </div>
      </div>

      {/* Top Contact Strip */}
      <div className="hidden md:block bg-slate-50 border-b border-slate-200/80 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#002EE6]" />
              Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 — ABOVE TOMS HARDWARE
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Serving Residential &amp; Commercial Clients
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="mailto:info@stardell.co.za"
              className="flex items-center gap-1.5 hover:text-[#002EE6] transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-[#002EE6]" />
              info@stardell.co.za
            </a>
            <a
              href="tel:0314645099"
              className="flex items-center gap-1.5 font-semibold text-[#02083D] hover:text-[#002EE6] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              031 464 5099
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Official Star-"A" Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50/70 border border-blue-100 flex items-center justify-center group-hover:scale-105 group-hover:shadow-md transition-all">
              <StardellEmblemSvg className="w-9 h-9" />
            </div>
            <div>
              <span className="block font-extrabold text-lg sm:text-xl tracking-tight text-[#02083D] leading-none">
                STARDELL <span className="text-[#002EE6]">ELECTRICAL</span>
              </span>
              <span className="block text-[11px] font-semibold tracking-wider text-slate-500 uppercase mt-1">
                Electrical Contractors • KZN
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activePage === item.id
                    ? 'bg-blue-50 text-[#002EE6]'
                    : 'text-slate-600 hover:text-[#02083D] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={whatsappDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              WhatsApp
            </a>
            <button
              onClick={() => navigateTo('contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white text-sm font-bold shadow-sm transition-colors"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-1.5 shadow-xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-base font-semibold ${
                  activePage === item.id
                    ? 'bg-blue-50 text-[#002EE6]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 grid grid-cols-2 gap-2.5">
              <a
                href="tel:0314645099"
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-300 text-slate-800 font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-[#002EE6]" />
                031 464 5099
              </a>
              <button
                onClick={() => navigateTo('contact')}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#002EE6] text-white font-bold text-sm"
              >
                Get a Quote
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ===================================================================== */}
      {/* PAGE 1: HOME (HIGH-DENSITY LANDING PAGE WITH PREVIEWS OF ALL PAGES)    */}
      {/* ===================================================================== */}
      {activePage === 'home' && (
        <main className="space-y-4">
          {/* 1. HERO SECTION */}
          <section className="relative bg-gradient-to-b from-blue-50/75 via-white to-white border-b border-slate-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
              <div className="grid lg:grid-cols-12 gap-12 items-center">
                {/* Left Column */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 shadow-xs text-xs sm:text-sm font-semibold text-[#02083D]">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    Queensburgh • Malvern • Cavendish • Greater KZN
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#02083D] leading-[1.1]">
                    Safe, Compliant &amp; Reliable{' '}
                    <span className="text-[#002EE6]">Electrical Services</span> in KZN.
                  </h1>

                  <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                    From residential wiring, DB board upgrades, and electrical fault finding to
                    compliance inspections and commercial maintenance—Stardell Electrical delivers
                    workmanship built on safety and reliability.
                  </p>

                  {/* Primary Action Row */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <button
                      onClick={() => navigateTo('contact')}
                      className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white font-bold text-base shadow-lg shadow-blue-700/20 transition-all"
                    >
                      Request a Free Quote
                      <ArrowRight className="w-5 h-5" />
                    </button>

                    <a
                      href="tel:0314645099"
                      className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#02083D] font-bold text-base border border-slate-300 shadow-xs transition-all"
                    >
                      <Phone className="w-5 h-5 text-[#002EE6]" />
                      031 464 5099
                    </a>

                    <a
                      href={whatsappDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-base transition-all"
                    >
                      <MessageCircle className="w-5 h-5 text-emerald-600" />
                      WhatsApp Us
                    </a>
                  </div>

                  {/* Quick Navigation Jump Pills */}
                  <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                    <span>Jump to section:</span>
                    <a href="#preview-about" className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-[#002EE6] transition-colors">
                      About Stardell
                    </a>
                    <a href="#preview-services" className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-[#002EE6] transition-colors">
                      Electrical Services
                    </a>
                    <a href="#preview-work" className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-[#002EE6] transition-colors">
                      Work Gallery
                    </a>
                    <a href="#preview-faqs" className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-[#002EE6] transition-colors">
                      FAQs
                    </a>
                  </div>
                </div>

                {/* Right Column: Hero Visual + Branded Floating Card */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl">
                    <div className="relative h-72 sm:h-80 overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80"
                        alt="Qualified electrician inspecting distribution board wiring"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#02083D]/90 via-[#02083D]/25 to-transparent" />

                      {/* Branded Emblem Badge */}
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3 py-2 rounded-2xl shadow-md flex items-center gap-2.5 border border-blue-100">
                        <StardellEmblemSvg className="w-7 h-7" />
                        <div className="text-left">
                          <span className="block text-xs font-extrabold text-[#02083D] leading-none">
                            STARDELL
                          </span>
                          <span className="block text-[10px] font-semibold text-[#002EE6] mt-0.5">
                            stardell.co.za
                          </span>
                        </div>
                      </div>

                      {showScopeNotes && (
                        <span className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-white/95 text-slate-700 text-[11px] font-medium shadow-xs">
                          Sample image — swap with client photo
                        </span>
                      )}

                      <div className="absolute bottom-4 left-5 right-5 text-white">
                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                          Local KZN Electrical Contractors
                        </p>
                        <p className="text-lg font-bold mt-0.5">
                          Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 / Malvern
                        </p>
                      </div>
                    </div>

                    {/* Quick Info Footer inside Card */}
                    <div className="p-5 bg-white grid grid-cols-2 gap-4 border-t border-slate-100">
                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#002EE6] shrink-0">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-[#02083D]">
                            Safety &amp; SANS Standards
                          </span>
                          <span className="text-[11px] text-slate-500">
                            Neat, compliant installations
                          </span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-[#02083D]">
                            Direct Enquiries
                          </span>
                          <span className="text-[11px] text-slate-500">
                            info@stardell.co.za
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. KEY VALUE PILLARS STRIP */}
          <ViewportBreatheSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: MapPin,
                  title: 'Locally Based in KZN',
                  desc: 'Operating from 59 Carrick Road serving Queensburgh, Malvern & Cavendish.',
                  accent: 'blue',
                },
                {
                  icon: ShieldCheck,
                  title: 'SANS-Compliant Work',
                  desc: 'Safety-first wiring, earth leakage protection & circuit testing.',
                  accent: 'emerald',
                },
                {
                  icon: Layers,
                  title: 'Residential & Commercial',
                  desc: 'Tailored electrical support for homes, complexes, shops & offices.',
                  accent: 'blue',
                },
                {
                  icon: PhoneCall,
                  title: 'Direct Communication',
                  desc: 'Fast responses via 031 464 5099, WhatsApp, or info@stardell.co.za.',
                  accent: 'emerald',
                },
              ].map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex items-start gap-3.5"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        pillar.accent === 'emerald'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          : 'bg-blue-50 text-[#002EE6] border border-blue-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#02083D] text-sm">{pillar.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ViewportBreatheSection>

          {/* 3. ABOUT US PAGE PREVIEW SECTION */}
          <ViewportBreatheSection
            id="preview-about"
            className="py-14 bg-slate-50/75 border-y border-slate-200/70"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#002EE6] text-xs font-bold uppercase tracking-wider">
                    About Stardell Electrical
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#02083D] leading-tight">
                    Trusted Local Electrical Craftsmanship in Queensburgh &amp; KZN
                  </h2>
                  <p className="text-slate-600 text-base leading-relaxed">
                    Stardell Electrical provides dependable electrical installations, fault diagnostics,
                    and maintenance services for homeowners, landlords, and businesses. Based at{' '}
                    <strong className="text-slate-800">Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 (Above Toms Hardware)</strong>, we focus on clean
                    workmanship, transparent communication, and strict adherence to South African
                    wiring standards.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    {[
                      'Transparent quotations before work starts',
                      'Neat, clearly labelled DB board layouts',
                      'Residential, rental & commercial support',
                      'Direct owner accountability on every call-out',
                    ].map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-slate-700">{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => navigateTo('about')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#02083D] hover:bg-[#002EE6] text-white font-bold text-sm shadow-sm transition-colors"
                    >
                      Learn More About Us
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#002EE6] hover:text-[#02083D]"
                    >
                      View Location &amp; Service Areas →
                    </button>
                  </div>
                </div>

                {/* Right Snapshot Card */}
                <div className="lg:col-span-6">
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                      <div className="flex items-center gap-3.5">
                        <StardellEmblemSvg className="w-12 h-12" />
                        <div>
                          <h3 className="font-extrabold text-lg text-[#02083D]">
                            Stardell Electrical
                          </h3>
                          <p className="text-xs text-slate-500 font-medium">
                            Electrical Contractors • KwaZulu-Natal
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                        KZN Local
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Base Location
                        </span>
                        <p className="font-bold text-slate-900 text-sm mt-1">
                          Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 / Malvern
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Compliance &amp; COCs
                        </span>
                        <p className="font-bold text-slate-900 text-sm mt-1">
                          SANS 10142-1 Wiring &amp; COC Inspections*
                        </p>
                      </div>
                    </div>

                    {showScopeNotes && (
                      <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-[#002EE6] shrink-0 mt-0.5" />
                        <span>
                          <strong>Demo Note:</strong> On the full <em>About Us</em> page, we’ve
                          reserved space for the owner’s company history, years in operation, and
                          verified ECA(SA) membership number.
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </ViewportBreatheSection>

          {/* 4. SERVICES PAGE PREVIEW SECTION */}
          <ViewportBreatheSection id="preview-services" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#002EE6]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    What We Do
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#02083D] mt-1.5">
                    Core Electrical Services
                  </h2>
                  <p className="text-slate-600 mt-2 max-w-2xl">
                    Comprehensive electrical solutions for homeowners, property managers, and
                    businesses across Queensburgh and greater KZN.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('services')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-50 hover:bg-[#002EE6] text-[#002EE6] hover:text-white font-bold text-sm border border-blue-200 hover:border-[#002EE6] transition-all self-start md:self-auto"
                >
                  Explore All Services
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                {SERVICES_DATA.map((service) => {
                  const IconComponent = service.icon;
                  return (
                    <div
                      key={service.id}
                      className="group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 transition-all flex flex-col"
                    >
                      <div className="relative h-48 overflow-hidden bg-slate-100">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-3 py-1 rounded-full bg-white/95 text-[#02083D] text-xs font-bold shadow-xs">
                            {service.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#002EE6] mb-3.5">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold text-[#02083D]">{service.title}</h3>
                        <p className="text-slate-600 text-sm mt-2 leading-relaxed flex-1">
                          {service.shortDesc}
                        </p>

                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            onClick={() => navigateTo('services')}
                            className="text-xs font-bold text-slate-500 hover:text-[#02083D] transition-colors"
                          >
                            Service Details
                          </button>
                          <button
                            onClick={() => navigateTo('contact', service.title)}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#002EE6] hover:text-[#02083D] transition-colors"
                          >
                            Enquire Now
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 text-center">
                <button
                  onClick={() => navigateTo('services')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white font-bold text-sm shadow-md shadow-blue-700/15 transition-colors"
                >
                  View Full Service Breakdown &amp; Category Filter
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ViewportBreatheSection>

          {/* 5. OUR WORK / PORTFOLIO GALLERY PREVIEW (ZERO FAKE PROJECTS) */}
          <ViewportBreatheSection
            id="preview-work"
            className="py-16 bg-slate-50 border-y border-slate-200/80"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Authentic Project Showcase
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#02083D] mt-1.5">
                    Our Work &amp; Completed Installations
                  </h2>
                  <p className="text-slate-600 mt-2 max-w-2xl">
                    We never publish stock or fabricated project claims. Below is how Stardell
                    Electrical’s verified KZN installations will be showcased once you supply
                    your approved job photos.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('work')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-blue-50 text-[#02083D] font-bold text-sm border border-slate-300 shadow-xs transition-colors self-start md:self-auto"
                >
                  View Full Gallery Layout
                  <ArrowRight className="w-4 h-4 text-[#002EE6]" />
                </button>
              </div>

              {/* 3-Card Preview of the Honest Client Photo Slots */}
              <div className="grid md:grid-cols-3 gap-6">
                {PORTFOLIO_SLOTS.slice(0, 3).map((slot) => (
                  <div
                    key={slot.slotNumber}
                    className="rounded-2xl border-2 border-dashed border-blue-200 bg-white p-6 flex flex-col justify-between hover:border-[#002EE6] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-2.5 py-1 rounded-md bg-blue-50 text-[#002EE6] text-xs font-bold">
                          Photo Slot #{slot.slotNumber}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {slot.category}
                        </span>
                      </div>

                      <div className="h-36 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center text-center p-4 mb-4">
                        <Camera className="w-7 h-7 text-[#002EE6] mb-1.5" />
                        <span className="text-xs font-bold text-slate-700">
                          Your Real Project Photo Here
                        </span>
                        <span className="text-[11px] text-slate-400 mt-0.5">
                          Ready for client upload
                        </span>
                      </div>

                      <h3 className="font-bold text-[#02083D] text-base">{slot.title}</h3>
                      <p className="text-xs font-semibold text-[#002EE6] mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {slot.area}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ImagePlus className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-700">
                    <strong>6 dedicated gallery slots</strong> ready for your residential,
                    commercial, and DB board photographs.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('work')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#02083D] hover:bg-[#002EE6] text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  Open Our Work Page
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ViewportBreatheSection>

          {/* 6. SERVICE AREAS & FAQS PREVIEW SECTION */}
          <ViewportBreatheSection id="preview-faqs" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                {/* Left: Service Coverage Box */}
                <div className="lg:col-span-5 bg-gradient-to-br from-[#02083D] to-[#002EE6] rounded-3xl p-8 text-white shadow-xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold mb-4">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    KZN Coverage
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    Based in Queensburgh. Serving Greater KZN.
                  </h2>
                  <p className="text-blue-100 text-sm mt-3 leading-relaxed">
                    Strategically located at <strong className="text-white">Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 (Above Toms Hardware)</strong>{' '}
                    for convenient access to residential homes and commercial hubs across KZN.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {SERVICE_AREAS.map((area) => (
                      <span
                        key={area}
                        className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-white text-xs font-semibold"
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-blue-200">
                        Need an electrician in your suburb?
                      </span>
                      <span className="font-bold text-base">Call 031 464 5099</span>
                    </div>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#02083D] font-extrabold text-xs transition-colors"
                    >
                      Check Availability →
                    </button>
                  </div>
                </div>

                {/* Right: Interactive FAQ Preview */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#002EE6]">
                        Common Questions
                      </span>
                      <h2 className="text-3xl font-extrabold text-[#02083D] mt-1">
                        Frequently Asked Questions
                      </h2>
                    </div>
                    <button
                      onClick={() => navigateTo('faqs')}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#002EE6] hover:text-[#02083D]"
                    >
                      Read All FAQs
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {FAQS_DATA.slice(0, 3).map((faq, idx) => {
                      const isOpen = homeFaqIndex === idx;
                      return (
                        <div
                          key={idx}
                          className={`rounded-2xl border transition-all ${
                            isOpen
                              ? 'border-blue-300 bg-blue-50/35 shadow-xs'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <button
                            onClick={() => setHomeFaqIndex(isOpen ? -1 : idx)}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                          >
                            <span className="font-bold text-[#02083D] text-sm sm:text-base">
                              {faq.question}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-5 h-5 text-[#002EE6] shrink-0" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-3">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-1">
                    <button
                      onClick={() => navigateTo('faqs')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-[#02083D] hover:text-[#002EE6] font-bold text-sm transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-[#002EE6]" />
                      View All Frequently Asked Questions
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ViewportBreatheSection>

          {/* 7. CLOSING CONTACT & QUOTE CONVERSION BANNER */}
          <ViewportBreatheSection className="py-12 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-gradient-to-r from-blue-50 via-white to-emerald-50/70 border border-blue-200 p-8 sm:p-12 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-700 text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Fast Quotes &amp; Direct Assistance
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#02083D]">
                    Need an Electrician in Queensburgh or KZN?
                  </h2>
                  <p className="text-slate-600 text-base">
                    Contact Stardell Electrical today for a straightforward quotation, fault
                    inspection, or electrical compliance enquiry.
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-1 text-sm font-semibold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-[#002EE6]" />
                      031 464 5099
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-[#002EE6]" />
                      info@stardell.co.za
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                      59 Carrick Road
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
                  <button
                    onClick={() => navigateTo('contact')}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white font-bold text-base shadow-lg shadow-blue-700/20 transition-all"
                  >
                    Go to Contact &amp; Quote Form
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <a
                    href={whatsappDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </ViewportBreatheSection>
        </main>
      )}

      {/* ===================================================================== */}
      {/* PAGE 2: ABOUT US                                                      */}
      {/* ===================================================================== */}
      {activePage === 'about' && (
        <main className="py-14 bg-white">
          <ViewportBreatheSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#002EE6] text-xs font-bold uppercase tracking-wider">
                  About Stardell Electrical
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#02083D] leading-tight">
                  Dedicated Electrical Contractors Serving Queensburgh &amp; Greater KZN
                </h1>
                <p className="text-slate-600 text-base leading-relaxed">
                  Stardell Electrical provides reliable residential and commercial electrical
                  services from our base at <strong>Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 (Above Toms Hardware)</strong> in the
                  Queensburgh / Malvern / Cavendish area of KZN, KwaZulu-Natal.
                </p>
                <p className="text-slate-600 text-base leading-relaxed">
                  Whether troubleshooting a tripping distribution board, wiring a new renovation, or
                  conducting a pre-sale electrical inspection, we focus on neat workmanship, clear
                  communication, and strict adherence to South African electrical safety standards.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#02083D] text-white flex items-center justify-center">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#002EE6]">Professional Credential</p>
                        <p className="font-extrabold text-[#02083D]">Master Electrical Licence</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 mt-3">Stardell Electrical holds a Master Electrical Licence.</p>
                  </div>
                  <a href="https://elpasa.org.za/" target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-md transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-amber-100 text-[#02083D] flex items-center justify-center font-black text-sm">ELPA</div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#002EE6]">Industry Association</p>
                        <p className="font-extrabold text-[#02083D]">Earthing &amp; Lightning Protection Association</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 mt-3">Learn about the South African association for the lightning protection industry.</p>
                  </a>
                </div>

                {showScopeNotes && (
                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 space-y-1">
                    <p className="font-bold flex items-center gap-1.5">
                      <Info className="w-4 h-4 text-[#002EE6]" />
                      Owner Content Slot (To Be Confirmed Before Launch):
                    </p>
                    <p>
                      Once confirmed, we will insert your exact founding year, years of industry
                      experience, company registration number, and verified ECA(SA) / COC credentials
                      right here—with zero unverified claims.
                    </p>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => navigateTo('services')}
                    className="px-6 py-3 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white font-bold text-sm transition-colors"
                  >
                    View Our Services
                  </button>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors"
                  >
                    Contact Our Team
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=80"
                    alt="Electrical engineering and safety inspection"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                  <div className="bg-slate-900 text-white p-6 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                        KZN Service Hub
                      </span>
                      <p className="font-bold text-base mt-0.5">
                        Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 / Malvern
                      </p>
                    </div>
                    <a
                      href="tel:0314645099"
                      className="px-4 py-2 rounded-lg bg-[#002EE6] hover:bg-blue-600 text-white text-sm font-bold shrink-0"
                    >
                      031 464 5099
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Values Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Safety & SANS Compliance',
                  desc: 'Every circuit, breaker, and earth connection is tested to protect your family, tenants, and property.',
                  badge: 'Core Standard',
                },
                {
                  title: 'Honest, Clear Quoting',
                  desc: 'Straightforward assessments and transparent explanations of what needs repair or upgrading before work begins.',
                  badge: 'Client Trust',
                },
                {
                  title: 'Local KZN Accountability',
                  desc: 'As a Queensburgh-based electrical business, our reputation relies on dependable follow-through and tidy workmanship.',
                  badge: 'Local Presence',
                },
              ].map((val, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
                >
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#002EE6]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {val.badge}
                  </span>
                  <h3 className="text-xl font-bold text-[#02083D]">{val.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </ViewportBreatheSection>
        </main>
      )}

      {/* ===================================================================== */}
      {/* PAGE 3: SERVICES                                                      */}
      {/* ===================================================================== */}
      {activePage === 'services' && (
        <main className="py-14 bg-white">
          <ViewportBreatheSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#002EE6]">
                Electrical Capabilities
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#02083D] mt-1">
                Our Electrical Services
              </h1>
              <p className="text-slate-600 mt-3 text-base leading-relaxed">
                Explore our residential, commercial, maintenance, and compliance services. Select any
                category below or request a quote tailored to your property.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Residential', 'Maintenance', 'Compliance', 'Commercial', 'Solar', 'Backup Power', 'Lightning Protection'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setServiceFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    serviceFilter === cat
                      ? 'bg-[#002EE6] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Detailed Service Cards */}
            <div className="grid md:grid-cols-2 gap-8">
              {filteredServices.map((service) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={service.id}
                    className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#02083D] text-xs font-bold shadow-xs">
                        {service.category}
                      </span>
                    </div>

                    <div className="p-7 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#002EE6] flex items-center justify-center">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h2 className="text-xl font-bold text-[#02083D]">{service.title}</h2>
                      </div>

                      <p className="text-slate-600 text-sm leading-relaxed">{service.fullDesc}</p>

                      <ul className="mt-5 space-y-2">
                        {service.highlights.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {showScopeNotes && (
                        <div className="mt-4 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-500">
                          Scope Check: {service.verificationNote}
                        </div>
                      )}

                      <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                        <button
                          onClick={() => navigateTo('contact', service.title)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white text-sm font-bold transition-colors"
                        >
                          Request Quote for This Service
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ViewportBreatheSection>
        </main>
      )}

      {/* ===================================================================== */}
      {/* PAGE 4: OUR WORK (ZERO FAKE PROJECTS — HONEST CLIENT PHOTO SLOTS)     */}
      {/* ===================================================================== */}
      {activePage === 'work' && (
        <main className="py-14 bg-white">
          <ViewportBreatheSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Verified Client Portfolio Layout
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#02083D] mt-1">
                  Our Work &amp; Project Gallery
                </h1>
                <p className="text-slate-600 mt-3 text-base leading-relaxed">
                  To protect your business credibility, no fabricated or stock project claims are
                  displayed here. Once you supply your approved job photographs and captions, they
                  will populate these gallery slots.
                </p>
              </div>

              <button
                onClick={() => navigateTo('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white text-sm font-bold shrink-0 self-start lg:self-auto transition-colors"
              >
                Enquire About Similar Work
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Client Photo Slots Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PORTFOLIO_SLOTS.map((slot) => (
                <div
                  key={slot.slotNumber}
                  className="rounded-2xl border-2 border-dashed border-blue-200 bg-slate-50/70 p-6 flex flex-col justify-between hover:border-[#002EE6] hover:bg-blue-50/20 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="px-2.5 py-1 rounded-md bg-blue-100/80 text-[#002EE6] text-xs font-bold">
                        Photo Slot #{slot.slotNumber}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-semibold">
                        {slot.category}
                      </span>
                    </div>

                    {/* Empty Photo Frame Placeholder */}
                    <div className="h-44 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center text-center p-4 mb-5">
                      <div className="w-12 h-12 rounded-full bg-blue-50 text-[#002EE6] flex items-center justify-center mb-2.5">
                        <ImagePlus className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">
                        Awaiting Client Photograph
                      </span>
                      <span className="text-[11px] text-slate-400 mt-0.5">
                        High-res JPG / PNG supplied by owner
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-[#02083D]">{slot.title}</h2>
                    <p className="text-xs font-semibold text-[#002EE6] mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {slot.area}
                    </p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                      {slot.instruction}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Ready for real photo
                    </span>
                    <button
                      onClick={() => navigateTo('contact', slot.title)}
                      className="text-xs font-bold text-[#002EE6] hover:underline"
                    >
                      Request Quote →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </ViewportBreatheSection>
        </main>
      )}

      {/* ===================================================================== */}
      {/* PAGE 5: FAQS                                                          */}
      {/* ===================================================================== */}
      {activePage === 'faqs' && (
        <main className="py-14 bg-white">
          <ViewportBreatheSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-[#002EE6]">
                Helpful Answers
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#02083D] mt-1">
                Frequently Asked Questions
              </h1>
              <p className="text-slate-600 mt-3 text-base">
                Answers to common questions about quotations, call-outs, and electrical compliance in
                KZN.
              </p>
            </div>

            <div className="space-y-3.5">
              {FAQS_DATA.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'border-blue-300 bg-blue-50/30 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                    >
                      <span className="font-bold text-[#02083D] text-base">{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#002EE6] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-3.5">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-blue-100 text-[#002EE6] flex items-center justify-center shrink-0">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#02083D]">Have another electrical question?</h3>
                  <p className="text-sm text-slate-600">
                    Call us on 031 464 5099 or email info@stardell.co.za.
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigateTo('contact')}
                className="px-5 py-3 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white font-bold text-sm shrink-0"
              >
                Ask Us Directly
              </button>
            </div>
          </ViewportBreatheSection>
        </main>
      )}

      {/* ===================================================================== */}
      {/* PAGE 6: CONTACT US & QUOTATION ENGINE                                 */}
      {/* ===================================================================== */}
      {activePage === 'contact' && (
        <main className="py-14 bg-white">
          <ViewportBreatheSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#002EE6]">
                Get In Touch
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#02083D] mt-1">
                Contact Stardell Electrical &amp; Request a Quote
              </h1>
              <p className="text-slate-600 mt-3 text-base">
                Reach out by phone, email, WhatsApp, or complete the structured quotation form below.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Direct Contact Cards & Map */}
              <div className="lg:col-span-5 space-y-5">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#002EE6] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Telephone
                      </span>
                      <a
                        href="tel:0314645099"
                        className="block text-lg font-extrabold text-[#02083D] hover:text-[#002EE6]"
                      >
                        031 464 5099
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#002EE6] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Email Address
                      </span>
                      <a
                        href="mailto:info@stardell.co.za"
                        className="block text-base font-bold text-[#02083D] hover:text-[#002EE6]"
                      >
                        info@stardell.co.za
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        WhatsApp Direct
                      </span>
                      <a
                        href={whatsappDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:underline mt-0.5"
                      >
                        Start WhatsApp Chat
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#002EE6] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Location
                      </span>
                      <p className="text-sm font-bold text-[#02083D]">
                        Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 — ABOVE TOMS HARDWARE
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Operating Hours
                      </span>
                      <p className="text-sm text-slate-700 font-medium">
                        Mon – Fri: 07:30 – 17:00{' '}
                        <span className="text-xs text-slate-500">(To be confirmed by owner)</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Embedded Google Maps Frame */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
                  <iframe
                    title="Stardell Electrical Location - 59 Carrick Road Queensburgh KZN"
                    src="https://www.google.com/maps?q=Factory%202%2C%2059%20Carrick%20Road%2C%20Queensburgh%20Malvern%2C%204092&output=embed"
                    className="w-full h-60 border-0"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Right Column: Structured Quote Form */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm">
                  {quoteSubmitted ? (
                    <div className="py-10 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-9 h-9" />
                      </div>
                      <h2 className="text-2xl font-extrabold text-[#02083D]">
                        Enquiry Ready for info@stardell.co.za
                      </h2>
                      <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                        Thank you, <strong>{quoteForm.fullName || 'Client'}</strong>. In the live
                        website, this quotation request for{' '}
                        <strong>{quoteForm.serviceType}</strong> in{' '}
                        <strong>{quoteForm.suburb || 'KZN'}</strong> routes directly to{' '}
                        <strong>info@stardell.co.za</strong>.
                      </p>
                      <button
                        onClick={() => setQuoteSubmitted(false)}
                        className="px-6 py-3 rounded-xl bg-[#002EE6] text-white font-bold text-sm"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleQuoteSubmit} className="space-y-5">
                      <div>
                        <h2 className="text-2xl font-bold text-[#02083D]">Request a Quotation</h2>
                        <p className="text-sm text-slate-500 mt-1">
                          Tell us what electrical work you need and we will get back to you promptly.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Thabo Mkhize"
                            value={quoteForm.fullName}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, fullName: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#002EE6] focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. 082 123 4567"
                            value={quoteForm.phone}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, phone: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#002EE6] focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            placeholder="you@example.co.za"
                            value={quoteForm.email}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, email: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#002EE6] focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                            Property Suburb / Area *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Queensburgh / Malvern"
                            value={quoteForm.suburb}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, suburb: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#002EE6] focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                            Electrical Service Needed
                          </label>
                          <select
                            value={quoteForm.serviceType}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, serviceType: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#002EE6] focus:ring-2 focus:ring-blue-100 outline-none text-sm bg-white"
                          >
                            {SERVICES_DATA.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                            <option value="General Electrical Enquiry">
                              General Electrical Enquiry
                            </option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                            Timeframe
                          </label>
                          <select
                            value={quoteForm.urgency}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, urgency: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#002EE6] focus:ring-2 focus:ring-blue-100 outline-none text-sm bg-white"
                          >
                            <option value="Standard Quotation">Standard Quotation</option>
                            <option value="Urgent Fault / Repair">Urgent Fault / Repair</option>
                            <option value="Property Transfer / COC">Property Transfer / COC</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Description of Work or Electrical Issue *
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Please describe the electrical work, fault, or property details..."
                          value={quoteForm.description}
                          onChange={(e) =>
                            setQuoteForm({ ...quoteForm, description: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#002EE6] focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#002EE6] hover:bg-[#02083D] text-white font-bold text-base shadow-lg shadow-blue-700/20 transition-all"
                      >
                        <Send className="w-5 h-5" />
                        Submit Quotation Request
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </ViewportBreatheSection>
        </main>
      )}

      {/* ===================================================================== */}
      {/* FOOTER                                                                */}
      {/* ===================================================================== */}
      <footer className="bg-[#02083D] text-blue-100 border-t border-blue-950 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-sm">
                  <StardellEmblemSvg className="w-8 h-8" />
                </div>
                <div>
                  <span className="block font-extrabold text-white text-lg leading-none">
                    STARDELL ELECTRICAL
                  </span>
                  <span className="block text-[11px] text-emerald-400 font-semibold mt-1">
                    stardell.co.za
                  </span>
                </div>
              </div>
              <p className="text-sm text-blue-200 leading-relaxed">
                Electrical contractors serving Queensburgh, Malvern, Cavendish, and greater KZN.
              </p>
            </div>

            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => navigateTo(item.id)}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                Core Services
              </h3>
              <ul className="space-y-2.5 text-sm text-blue-200">
                <li>Home Wiring &amp; Rewiring</li>
                <li>DB Board Upgrades &amp; Repairs</li>
                <li>Fault Finding &amp; Diagnostics</li>
                <li>Electrical COC Inspections</li>
                <li>Commercial Maintenance</li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                Contact Details
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <a href="tel:0314645099" className="text-white font-semibold hover:underline">
                    031 464 5099
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <a href="mailto:info@stardell.co.za" className="hover:text-white">
                    info@stardell.co.za
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 — ABOVE TOMS HARDWARE</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-blue-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-300">
            <p>© {new Date().getFullYear()} Stardell Electrical. All rights reserved.</p>
            <p>Website Concept Mockup • stardell.co.za</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-3 py-2.5 grid grid-cols-3 gap-2 shadow-2xl">
        <a
          href="tel:0314645099"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 text-[#02083D] font-bold text-xs"
        >
          <Phone className="w-4 h-4 text-[#002EE6]" />
          Call
        </a>
        <a
          href={whatsappDemoUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600" />
          WhatsApp
        </a>
        <button
          onClick={() => navigateTo('contact')}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#002EE6] text-white font-bold text-xs"
        >
          Get Quote
        </button>
      </div>
    </div>
  );
}
