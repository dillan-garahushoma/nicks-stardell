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
  ChevronDown,
  ChevronUp,
  ExternalLink,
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
        stroke="#10263D"
        strokeWidth="6"
        strokeLinejoin="miter"
      />
      <path
        d="M100 54 L63 148 L80 148 L89 124 L111 124 L120 148 L137 148 Z M94 109 L100 91 L106 109 Z"
        fill="#FFFFFF"
        stroke="#10263D"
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
    image: 'https://images.pexels.com/photos/5691642/pexels-photo-5691642.jpeg?auto=compress&cs=tinysrgb&w=1400',
    icon: HomeIcon,
    highlights: [
      'New plug points & dedicated stove/geyser circuits',
      'Full & partial house rewiring',
      'Earth leakage & surge protection upgrades',
    ],
  },
  {
    id: 'db-boards',
    category: 'Maintenance',
    title: 'DB Board Upgrades & Repairs',
    shortDesc:
      'Distribution board replacements, circuit breaker upgrades, earth leakage troubleshooting, and neat circuit labelling.',
    fullDesc:
      'Outdated or tripping distribution boards pose serious safety risks. We inspect, repair, and upgrade residential and small-business DB boards with clearly labelled breakers and compliant protection.',
    image: 'https://images.pexels.com/photos/38171184/pexels-photo-38171184/free-photo-of-close-up-of-electrical-circuit-breakers-panel.jpeg?auto=compress&cs=tinysrgb&w=1400',
    icon: ShieldCheck,
    highlights: [
      'Tripping breaker & earth leakage diagnosis',
      'Modern DIN-rail DB board replacements',
      'Clear circuit schedules & surge arrestors',
    ],
  },
  {
    id: 'coc',
    category: 'Compliance',
    title: 'Electrical Certificates of Compliance (COC)',
    shortDesc:
      'Thorough electrical safety inspections, fault rectification, and compliance certification for property transfers and insurance.',
    fullDesc:
      'Buying, selling, or insuring a property requires a valid Electrical Certificate of Compliance. We conduct full installation testing and assist with any required remedial repairs.',
    image: 'https://images.pexels.com/photos/5767595/pexels-photo-5767595.jpeg?auto=compress&cs=tinysrgb&w=1400',
    icon: FileText,
    highlights: [
      'Pre-sale & transfer electrical inspections',
      'Earth continuity & insulation resistance testing',
      'Remedial repairs to bring boards up to code',
    ],
  },
  {
    id: 'fault-finding',
    category: 'Maintenance',
    title: 'Fault Finding & Electrical Repairs',
    shortDesc:
      'Systematic diagnostics for power outages, tripping circuits, overheating plugs, and damaged cabling.',
    fullDesc:
      'When part of your home or business loses power or trips intermittently, we trace the root cause accurately and carry out lasting, compliant repairs.',
    image: 'https://images.pexels.com/photos/11679114/pexels-photo-11679114.jpeg?auto=compress&cs=tinysrgb&w=1400',
    icon: AlertTriangle,
    highlights: [
      'Short-circuit & open-neutral tracing',
      'Geyser thermostat & element electrical checks',
      'Damaged socket, switch & isolator replacement',
    ],
  },
  {
    id: 'lighting',
    category: 'Residential',
    title: 'Indoor, Outdoor & Security Lighting',
    shortDesc:
      'Energy-efficient LED downlights, day-night perimeter floodlights, garden lighting, and motion sensor installations.',
    fullDesc:
      'Improve visibility, security, and energy efficiency around your property with modern LED retrofits, automated day-night switches, and weatherproof exterior fittings.',
    image: 'https://images.pexels.com/photos/1253128/pexels-photo-1253128.jpeg?auto=compress&cs=tinysrgb&w=1400',
    icon: Lightbulb,
    highlights: [
      'LED downlight & indoor fixture upgrades',
      'Day-night & motion-sensor security floodlights',
      'Weatherproof exterior & perimeter wiring',
    ],
  },
  {
    id: 'commercial',
    category: 'Commercial',
    title: 'Commercial & Light Industrial Maintenance',
    shortDesc:
      'Reliable electrical maintenance, office lighting upgrades, three-phase checks, and distribution repairs for local businesses.',
    fullDesc:
      'Supporting shops, offices, workshops, and commercial premises in Queensburgh and surrounding KZN industrial hubs with reliable electrical installations and preventative maintenance.',
    image: 'https://cdn.prod.website-files.com/642651aa49a5edc4b845ab95/642e8541874aa76cc3eddda0_3.webp',
    icon: Building2,
    highlights: [
      'Office & retail lighting and power distribution',
      'Routine electrical safety & preventative checks',
      'Three-phase & workshop power maintenance',
    ],
  },
  {
    id: 'solar',
    category: 'Solar',
    title: 'New Solar Equipment Installation',
    shortDesc: 'Installation of brand-new solar equipment for residential and business properties.',
    fullDesc: 'Stardell Electrical installs new solar equipment and associated electrical components. The service is limited to brand-new equipment; pre-owned and second-hand solar equipment is not installed.',
    image: 'https://images.pexels.com/photos/17762230/pexels-photo-17762230/free-photo-of-solar-panels-on-house-roof.jpeg?auto=compress&cs=tinysrgb&w=1400',
    icon: Zap,
    highlights: ['Installation of brand-new solar equipment only', 'Solar system setup for homes and businesses', 'Electrical integration and safety checks'],
  },
  {
    id: 'inverters',
    category: 'Backup Power',
    title: 'Inverter Installation',
    shortDesc: 'Installation and electrical integration of inverter systems for backup power.',
    fullDesc: 'Installation of inverter systems for residential and commercial properties, with the configuration tailored to site conditions and power requirements.',
    image: 'https://ireland.apollo.olxcdn.com/v1/files/yj10ldfv4yzi-PL/image%3Bs%3D1080x1440',
    icon: Layers,
    highlights: ['New inverter system installation', 'Electrical connections and system integration', 'Site-specific backup power setup'],
  },
  {
    id: 'generators',
    category: 'Backup Power',
    title: 'Generator Installation',
    shortDesc: 'Generator installation and electrical integration for backup power requirements.',
    fullDesc: 'Generator installation services for homes and businesses, including electrical integration suited to the property and its backup power needs.',
    image: 'https://hga.com/wp-content/uploads/2017/12/General-Mitchell-International-Airport-interior-3.jpg',
    icon: Building2,
    highlights: ['Generator installation', 'Electrical integration and changeover arrangements', 'Backup power solutions for homes and businesses'],
  },
  {
    id: 'lightning-protection',
    category: 'Lightning Protection',
    title: 'Earthing & Lightning Protection',
    shortDesc: 'Installation and certification of earthing and lightning protection systems.',
    fullDesc: 'Installation and certification of earthing and lightning protection systems to help protect people, buildings and electrical assets from lightning-related risks.',
    image: 'https://www.earthcoreminerals.in/images/Earthing-Grade-Bentonite-th.jpg',
    icon: ShieldCheck,
    highlights: ['Lightning protection system installation', 'Earthing system installation', 'Inspection and certification of lightning protection systems'],
  },
];

const FAQS_DATA = [
  {
    question: 'Which areas in KZN does Stardell Electrical service?',
    answer:
      'We are based at Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 (above Toms Hardware) and service residential and commercial clients across KZN. Contact us to confirm call-out availability for your specific suburb.',
  },
  {
    question: 'How do I request a quotation for electrical work?',
    answer:
      'You can call our office directly on 031 464 5099, email info@stardell.co.za, or complete our online Quote Request form with your suburb and a brief description of the work needed.',
  },
  {
    question: 'Can you assist with Electrical Certificates of Compliance (COC)?',
    answer:
      'Yes—we assist homeowners, buyers, and sellers with electrical safety inspections, remedial compliance work, and COC enquiries.',
  },
  {
    question: 'What happens if my distribution board keeps tripping?',
    answer:
      'Persistent tripping usually indicates an earth leakage fault, an overloaded circuit, or a faulty appliance/breaker. Switch off non-essential breakers and contact us on 031 464 5099 so we can safely trace and repair the fault.',
  },
  {
    question: 'Do you handle both small residential repairs and larger installations?',
    answer:
      'Yes, from single plug point repairs and fault finding to distribution board upgrades, lighting installations, and commercial electrical maintenance.',
  },
];



export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
        <polygon points="100,6 124,74 195,74 138,116 159,185 100,143 41,185 62,116 5,74 76,74" fill="#002EE6" stroke="#10263D" stroke-width="6"/>
        <path d="M100 54 L63 148 L80 148 L89 124 L111 124 L120 148 L137 148 Z M94 109 L100 91 L106 109 Z" fill="#FFFFFF" stroke="#10263D" stroke-width="3.5"/>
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
    { id: 'faqs', label: 'FAQs' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const whatsappUrl =
    'https://wa.me/27314645099?text=Hi%20Stardell%20Electrical%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20electrical%20work.';

  return (
    <div className="site-shell min-h-screen bg-white text-slate-900 font-sans selection:bg-[#123B63] selection:text-white">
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
            box-shadow: 0 0 0 0 rgba(18, 59, 99, 0.18);
          }
          50% {
            box-shadow: 0 0 0 12px rgba(18, 59, 99, 0);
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

      {/* Top Contact Strip */}
      <div className="hidden md:block bg-slate-50 border-b border-slate-200/80 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#123B63]" />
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
              className="flex items-center gap-1.5 hover:text-[#123B63] transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-[#123B63]" />
              info@stardell.co.za
            </a>
            <a
              href="tel:0314645099"
              className="flex items-center gap-1.5 font-semibold text-[#10263D] hover:text-[#123B63] transition-colors"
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
            <div className="w-12 h-12 rounded-xl bg-[#EAF1F6] border border-[#EAF1F6] flex items-center justify-center group-hover:scale-105 group-hover:shadow-md transition-all">
              <StardellEmblemSvg className="w-9 h-9" />
            </div>
            <div>
              <span className="block font-extrabold text-lg sm:text-xl tracking-tight text-[#10263D] leading-none">
                STARDELL <span className="text-[#123B63]">ELECTRICAL</span>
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
                    ? 'bg-[#EAF1F6] text-[#123B63]'
                    : 'text-slate-600 hover:text-[#10263D] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              WhatsApp
            </a>
            <button
              onClick={() => navigateTo('contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#123B63] hover:bg-[#10263D] text-white text-sm font-bold shadow-sm transition-colors"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu control */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg text-slate-700 hover:bg-slate-100" aria-label="Toggle Menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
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
                    ? 'bg-[#EAF1F6] text-[#123B63]'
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
                <Phone className="w-4 h-4 text-[#123B63]" />
                031 464 5099
              </a>
              <button
                onClick={() => navigateTo('contact')}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#123B63] text-white font-bold text-sm"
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
        <main className="bg-white">
          {/* Homepage introduction */}
          <section className="blueprint-surface border-b border-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-18">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#10263D] leading-[1.04]">
                    Safe, Compliant &amp; Reliable <span className="text-[#123B63]">Electrical Services</span> in KZN.
                  </h1>

                  <div className="mt-7 border-l-[3px] border-[#123B63] pl-5">
                    <p className="max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
                      Specialising in new solar equipment installation, inverter installation, generator installation, and earthing and lightning protection, alongside residential wiring, DB board upgrades, electrical fault finding, COC inspections, lighting, and commercial maintenance.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button onClick={() => navigateTo('contact')} className="inline-flex items-center gap-3 bg-[#123B63] hover:bg-[#10263D] text-white px-6 py-4 text-sm font-bold transition-colors">
                      Request a Quotation <ArrowRight className="w-4 h-4" />
                    </button>
                    <a href="tel:0314645099" className="inline-flex items-center gap-3 border border-slate-400 hover:border-[#123B63] text-[#10263D] px-6 py-4 text-sm font-bold transition-colors">
                      <Phone className="w-4 h-4 text-[#123B63]" /> 031 464 5099
                    </a>
                    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border border-slate-300 hover:border-[#123B63] text-[#10263D] px-6 py-4 text-sm font-bold transition-colors">
                      <MessageCircle className="w-4 h-4 text-[#123B63]" /> WhatsApp
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="h-full border border-slate-300 bg-slate-50 p-2">
                    <div className="relative h-full min-h-[280px] overflow-hidden">
                      <img
                        src="https://images.pexels.com/photos/28942196/pexels-photo-28942196/free-photo-of-detailed-interior-of-an-electrical-control-panel.jpeg?auto=compress&cs=tinysrgb&w=1600"
                        alt="Detailed interior of an electrical control panel with organised circuits and connections"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-[#10263D]/95 text-white grid grid-cols-2 divide-x divide-blue-800">
                        <div className="px-4 py-4 sm:px-5">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#AFC3D4]">Service focus</span>
                          <span className="block mt-1 text-sm font-bold">Installations &amp; protection</span>
                        </div>
                        <div className="px-4 py-4 sm:px-5">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#AFC3D4]">Based in</span>
                          <span className="block mt-1 text-sm font-bold">Queensburgh, KZN</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Practical service and business information */}
          <section className="border-b border-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-300">
              <div className="py-5 sm:px-5 lg:px-6">
                <ShieldCheck className="w-5 h-5 text-[#123B63] mb-3" />
                <h2 className="text-sm font-bold text-[#10263D]">Safety-led work</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">Electrical installations and maintenance with safety and compliance in focus.</p>
              </div>
              <div className="py-5 sm:px-5 lg:px-6">
                <HomeIcon className="w-5 h-5 text-[#123B63] mb-3" />
                <h2 className="text-sm font-bold text-[#10263D]">Residential services</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">Electrical work for homes, renovations and property maintenance.</p>
              </div>
              <div className="py-5 sm:px-5 lg:px-6">
                <Building2 className="w-5 h-5 text-[#123B63] mb-3" />
                <h2 className="text-sm font-bold text-[#10263D]">Commercial services</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">Electrical installations and maintenance for business premises.</p>
              </div>
              <div className="py-5 sm:px-5 lg:px-6">
                <PhoneCall className="w-5 h-5 text-[#123B63] mb-3" />
                <h2 className="text-sm font-bold text-[#10263D]">Direct enquiries</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">Speak to Stardell about quotations, inspections and electrical work.</p>
              </div>
            </div>
          </section>

          {/* Company introduction */}
          <section id="preview-about" className="border-b border-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-10 bg-[#123B63]" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#123B63]">About Stardell</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-[#10263D]">Electrical contracting built on safe, reliable work.</h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base leading-relaxed text-slate-600">
                  Stardell Electrical provides reliable electrical installations, fault diagnostics and maintenance for homeowners, landlords and businesses. Based at <strong className="text-slate-800">Factory 2, 59 Carrick Road, Queensburgh, Malvern, 4092 (Above Toms Hardware)</strong>, the business focuses on clean workmanship, clear communication and South African electrical standards.
                </p>
                <div className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-4">
                  {[
                    'Residential and commercial electrical work',
                    'New solar and backup power installations',
                    'Electrical inspections and COC enquiries',
                    'Earthing and lightning protection',
                  ].map((point) => (
                    <div key={point} className="flex items-start gap-3 border-t border-slate-300 pt-3">
                      <CheckCircle2 className="w-4 h-4 text-[#123B63] shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-slate-700">{point}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => navigateTo('about')} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#123B63] hover:text-[#10263D]">
                  More about Stardell <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="lg:col-span-3">
                <div className="blueprint-panel h-full border border-slate-300 p-6 flex flex-col">
                  <div>
                    <Award className="w-7 h-7 text-[#123B63]" />
                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Professional credential</p>
                    <h3 className="mt-2 text-xl font-extrabold text-[#10263D]">Master Electrical Licence</h3>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">A professional credential held by Stardell Electrical.</p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-slate-300">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Industry affiliations</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">Stardell Electrical is affiliated with recognised industry organisations.</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="min-w-0">
                        <div className="h-14 bg-white border border-slate-200 p-2 flex items-center justify-center">
                          <img src="/eca.png" alt="Electrical Contractors' Association of South Africa (ECA)" className="max-h-full max-w-full object-contain" />
                        </div>
                        <a href="https://ecasa.co.za/" target="_blank" rel="noreferrer" className="mt-2 inline-flex w-full items-center justify-center gap-1 border border-slate-300 px-2 py-2 text-[11px] font-bold text-[#123B63] hover:border-[#123B63] hover:bg-white transition-colors">
                          Visit ECA <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <div className="min-w-0">
                        <div className="h-14 bg-white border border-slate-200 p-2 flex items-center justify-center">
                          <img src="/elpa-email-logo.jpg" alt="Earthing and Lightning Protection Association (ELPA)" className="max-h-full max-w-full object-contain" />
                        </div>
                        <a href="https://elpasa.org.za/" target="_blank" rel="noreferrer" className="mt-2 inline-flex w-full items-center justify-center gap-1 border border-slate-300 px-2 py-2 text-[11px] font-bold text-[#123B63] hover:border-[#123B63] hover:bg-white transition-colors">
                          Visit ELPA <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Priority installation services */}
          <section id="preview-services" className="border-b border-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <div className="grid lg:grid-cols-12 gap-8 items-end mb-9">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-10 bg-[#123B63]" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#123B63]">Specialist installations</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.05] tracking-tight text-[#10263D]">Power, backup &amp; electrical protection.</h2>
                </div>
                <p className="lg:col-span-4 text-sm leading-relaxed text-slate-600">The principal installation services offered by Stardell Electrical, set out clearly by area of work.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px border border-slate-300 bg-slate-300">
                {SERVICES_DATA.filter((service) => ['solar', 'inverters', 'generators', 'lightning-protection'].includes(service.id)).map((service, index) => {
                  const IconComponent = service.icon;
                  return (
                    <article key={service.id} className="group bg-white flex flex-col">
                      <div className="relative aspect-[5/3] overflow-hidden border-b border-slate-200">
                        <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <span className="absolute top-0 left-0 bg-white border-r border-b border-slate-300 px-3 py-2 text-xs font-bold text-[#10263D]">0{index + 1}</span>
                      </div>
                      <div className="p-5 sm:p-6 flex flex-col flex-1">
                        <IconComponent className="w-5 h-5 text-[#123B63] mb-4" />
                        <h3 className="text-lg font-extrabold leading-tight text-[#10263D]">{service.title}</h3>
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{service.shortDesc}</p>
                        <button onClick={() => navigateTo('contact', service.title)} className="mt-6 pt-4 border-t border-slate-300 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wide text-[#123B63] text-left">
                          Enquire about this service <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Wider electrical service range */}
          <section className="border-b border-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <div className="grid lg:grid-cols-12 gap-8 items-end mb-8">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-10 bg-[#123B63]" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#123B63]">Additional services</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-[#10263D]">Electrical work for homes and businesses.</h2>
                </div>
                <p className="lg:col-span-4 text-sm leading-relaxed text-slate-600">Explore the wider range of electrical maintenance, repair and compliance services.</p>
              </div>
              <div className="border-y border-slate-300 divide-y divide-slate-300">
                {SERVICES_DATA.filter((service) => !['solar', 'inverters', 'generators', 'lightning-protection'].includes(service.id)).map((service, index) => {
                  const IconComponent = service.icon;
                  return (
                    <button key={service.id} onClick={() => navigateTo('contact', service.title)} className="w-full group py-5 grid grid-cols-[34px_1fr_auto] sm:grid-cols-[42px_1.1fr_1.5fr_auto] gap-3 sm:gap-6 items-center text-left hover:bg-slate-50 transition-colors">
                      <span className="text-xs font-bold text-slate-400">0{index + 1}</span>
                      <span className="flex items-center gap-3 min-w-0">
                        <IconComponent className="w-5 h-5 text-[#123B63] shrink-0" />
                        <span className="font-bold text-sm sm:text-base text-[#10263D]">{service.title}</span>
                      </span>
                      <span className="hidden sm:block text-sm leading-relaxed text-slate-500">{service.shortDesc}</span>
                      <ArrowRight className="w-4 h-4 text-[#123B63] group-hover:translate-x-1 transition-transform" />
                    </button>
                  );
                })}
              </div>
              <button onClick={() => navigateTo('services')} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#123B63] hover:text-[#10263D]">
                View all service details <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Compliance information */}
          <section className="blueprint-surface blueprint-surface--compliance border-b border-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-10 bg-[#123B63]" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#123B63]">Safety &amp; compliance</span>
                </div>
                <h2 className="max-w-3xl text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-[#10263D]">Electrical safety is central to every installation.</h2>
                <p className="mt-4 max-w-3xl text-slate-600 leading-relaxed">From electrical inspections and Certificates of Compliance enquiries to earthing and lightning protection, Stardell provides services focused on electrical safety and applicable standards.</p>
              </div>
              <div className="lg:col-span-4 border-l-2 border-[#123B63] pl-6">
                <ShieldCheck className="w-7 h-7 text-[#123B63] mb-4" />
                <h3 className="text-lg font-extrabold text-[#10263D]">Compliance enquiries</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">Discuss COC inspections, electrical testing and protection requirements.</p>
                <button onClick={() => navigateTo('services')} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#123B63]">Explore services <ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          </section>

          {/* Frequently asked questions */}
          <section id="preview-faqs" className="border-b border-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-10 bg-[#123B63]" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#123B63]">Information</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-[#10263D]">Frequently asked questions.</h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">Answers to common questions about electrical work, inspections and quotations.</p>
                <button onClick={() => navigateTo('faqs')} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#123B63]">All FAQs <ArrowRight className="w-4 h-4" /></button>
              </div>
              <div className="lg:col-span-8 border-t border-slate-300">
                {FAQS_DATA.slice(0, 4).map((faq, idx) => {
                  const isOpen = homeFaqIndex === idx;
                  return (
                    <div key={idx} className="border-b border-slate-300">
                      <button onClick={() => setHomeFaqIndex(isOpen ? -1 : idx)} className="w-full py-5 flex items-center justify-between gap-5 text-left">
                        <span className="font-bold text-[#10263D]">{faq.question}</span>
                        {isOpen ? <ChevronUp className="w-5 h-5 text-[#123B63] shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                      </button>
                      {isOpen && <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-600">{faq.answer}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Homepage quotation request */}
          <section className="bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-10 bg-[#123B63]" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#123B63]">Contact Stardell Electrical</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-[#10263D]">Discuss your electrical requirements.</h2>
                <p className="mt-4 text-slate-600 leading-relaxed">Provide a few details about the work you need. Stardell Electrical can then follow up with you about your quotation.</p>
              </div>

              <div className="mt-9 border border-slate-300">
                {quoteSubmitted ? (
                  <div className="p-8 sm:p-12 text-center">
                    <CheckCircle2 className="w-10 h-10 text-[#123B63] mx-auto" />
                    <h3 className="mt-4 text-2xl font-extrabold text-[#10263D]">Quotation request prepared</h3>
                    <p className="mt-3 max-w-xl mx-auto text-sm leading-relaxed text-slate-600">
                      Thank you, <strong>{quoteForm.fullName || 'Client'}</strong>. Your enquiry details are ready. This demo form does not transmit submissions; the live website will need an email or backend integration to deliver requests to Stardell.
                    </p>
                    <button onClick={() => setQuoteSubmitted(false)} className="mt-6 inline-flex items-center gap-2 border border-slate-400 px-5 py-3 text-sm font-bold text-[#10263D] hover:border-[#123B63] hover:text-[#123B63] transition-colors">
                      Submit another enquiry <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="p-6 sm:p-9 lg:p-10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-slate-300">
                      <div>
                        <h3 className="text-xl font-extrabold text-[#10263D]">Request a quotation</h3>
                        <p className="mt-1 text-sm text-slate-500">Fields marked with * are required.</p>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Stardell Electrical · KZN</span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 mt-7">
                      <div>
                        <label htmlFor="home-quote-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Full name *</label>
                        <input id="home-quote-name" type="text" required autoComplete="name" placeholder="Your full name" value={quoteForm.fullName} onChange={(e) => setQuoteForm({ ...quoteForm, fullName: e.target.value })} className="w-full px-4 py-3 border border-slate-300 bg-white text-sm text-[#10263D] placeholder:text-slate-400 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none" />
                      </div>
                      <div>
                        <label htmlFor="home-quote-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Phone / WhatsApp number *</label>
                        <input id="home-quote-phone" type="tel" required autoComplete="tel" placeholder="e.g. 082 123 4567" value={quoteForm.phone} onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })} className="w-full px-4 py-3 border border-slate-300 bg-white text-sm text-[#10263D] placeholder:text-slate-400 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none" />
                      </div>
                      <div>
                        <label htmlFor="home-quote-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Email address</label>
                        <input id="home-quote-email" type="email" autoComplete="email" placeholder="you@example.co.za" value={quoteForm.email} onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })} className="w-full px-4 py-3 border border-slate-300 bg-white text-sm text-[#10263D] placeholder:text-slate-400 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none" />
                      </div>
                      <div>
                        <label htmlFor="home-quote-suburb" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Property suburb / area *</label>
                        <input id="home-quote-suburb" type="text" required autoComplete="address-level2" placeholder="Where is the work required?" value={quoteForm.suburb} onChange={(e) => setQuoteForm({ ...quoteForm, suburb: e.target.value })} className="w-full px-4 py-3 border border-slate-300 bg-white text-sm text-[#10263D] placeholder:text-slate-400 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none" />
                      </div>
                      <div>
                        <label htmlFor="home-quote-service" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Electrical service needed *</label>
                        <select id="home-quote-service" required value={quoteForm.serviceType} onChange={(e) => setQuoteForm({ ...quoteForm, serviceType: e.target.value })} className="w-full px-4 py-3 border border-slate-300 bg-white text-sm text-[#10263D] focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none">
                          {SERVICES_DATA.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}
                          <option value="General Electrical Enquiry">General Electrical Enquiry</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="home-quote-timeframe" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Timeframe *</label>
                        <select id="home-quote-timeframe" required value={quoteForm.urgency} onChange={(e) => setQuoteForm({ ...quoteForm, urgency: e.target.value })} className="w-full px-4 py-3 border border-slate-300 bg-white text-sm text-[#10263D] focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none">
                          <option value="Standard Quotation">Standard quotation</option>
                          <option value="Urgent Fault / Repair">Urgent fault / repair</option>
                          <option value="Property Transfer / COC">Property transfer / COC</option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <label htmlFor="home-quote-description" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Description of work or electrical issue *</label>
                        <textarea id="home-quote-description" rows={5} required placeholder="Describe the work required, the property, or the electrical issue..." value={quoteForm.description} onChange={(e) => setQuoteForm({ ...quoteForm, description: e.target.value })} className="w-full px-4 py-3 border border-slate-300 bg-white text-sm text-[#10263D] placeholder:text-slate-400 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none resize-y" />
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-300 flex justify-center">
                      <button type="submit" className="inline-flex items-center justify-center gap-3 bg-[#123B63] hover:bg-[#10263D] text-white px-7 py-4 text-sm font-bold transition-colors shrink-0">
                        Submit quotation request <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
              <div className="mt-6 border border-slate-300 bg-white">
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-200">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#10263D]">Find Stardell Electrical</h3>
                    <p className="mt-1 text-xs text-slate-500">Factory 2, 59 Carrick Road, Queensburgh, Malvern, 4092</p>
                  </div>
                  <a href="https://www.google.com/maps/search/?api=1&query=Factory%202%2C%2059%20Carrick%20Road%2C%20Queensburgh%2C%20Malvern%2C%204092" target="_blank" rel="noreferrer" className="text-xs font-bold text-[#123B63] hover:underline shrink-0">Open in Google Maps</a>
                </div>
                <iframe title="Stardell Electrical location in Queensburgh, KwaZulu-Natal" src="https://www.google.com/maps?q=Factory%202%2C%2059%20Carrick%20Road%2C%20Queensburgh%2C%20Malvern%2C%204092&output=embed" className="w-full h-64 sm:h-80 border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </section>
        </main>
      )}

      {/* PAGE 2: ABOUT US                                                      */}
      {/* ===================================================================== */}
      {activePage === 'about' && (
        <main className="py-14 bg-white">
          <ViewportBreatheSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1F6] text-[#123B63] text-xs font-bold uppercase tracking-wider">
                  About Stardell Electrical
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10263D] leading-tight">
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

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                  <div className="rounded-2xl border border-[#52728C]/40 bg-[#EAF1F6] p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#10263D] text-white flex items-center justify-center">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#123B63]">Professional Credential</p>
                        <p className="font-extrabold text-[#10263D]">Master Electrical Licence</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 mt-3">Stardell Electrical holds a Master Electrical Licence.</p>
                  </div>

                  <a href="https://ecasa.co.za/" target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#52728C] hover:shadow-md transition-all flex flex-col">
                    <div className="h-20 w-full bg-white border border-slate-100 p-3 flex items-center justify-center">
                      <img src="/eca.png" alt="Electrical Contractors’ Association of South Africa logo" className="max-h-full max-w-full object-contain" />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#123B63] mt-4">Industry Association</p>
                    <h3 className="font-extrabold text-[#10263D] mt-1">Electrical Contractors’ Association of South Africa</h3>
                    <p className="text-xs text-slate-600 mt-3">Visit the ECA(SA) website.</p>
                  </a>

                  <a href="https://elpasa.org.za/" target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#52728C] hover:shadow-md transition-all flex flex-col">
                    <div className="h-20 w-full bg-white border border-slate-100 p-3 flex items-center justify-center">
                      <img src="/elpa-email-logo.jpg" alt="Earthing and Lightning Protection Association logo" className="max-h-full max-w-full object-contain" />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#123B63] mt-4">Industry Association</p>
                    <h3 className="font-extrabold text-[#10263D] mt-1">Earthing &amp; Lightning Protection Association</h3>
                    <p className="text-xs text-slate-600 mt-3">Visit the ELPA website.</p>
                  </a>
                </div>



                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => navigateTo('services')}
                    className="px-6 py-3 rounded-xl bg-[#123B63] hover:bg-[#10263D] text-white font-bold text-sm transition-colors"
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
                    src="https://images.pexels.com/photos/14129563/pexels-photo-14129563.jpeg?auto=compress&cs=tinysrgb&w=1400"
                    alt="Exposed electrical conduits and lighting infrastructure in a modern building"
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
                      className="px-4 py-2 rounded-lg bg-[#123B63] hover:bg-[#123B63] text-white text-sm font-bold shrink-0"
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
                  desc: 'As a Queensburgh-based electrical business, our reputation relies on reliable follow-through and tidy workmanship.',
                  badge: 'Local Presence',
                },
              ].map((val, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
                >
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#123B63]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {val.badge}
                  </span>
                  <h3 className="text-xl font-bold text-[#10263D]">{val.title}</h3>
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
              <span className="text-xs font-bold uppercase tracking-wider text-[#123B63]">
                Electrical Capabilities
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10263D] mt-1">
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
                      ? 'bg-[#123B63] text-white shadow-sm'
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
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#10263D] text-xs font-bold shadow-xs">
                        {service.category}
                      </span>
                    </div>

                    <div className="p-7 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#EAF1F6] text-[#123B63] flex items-center justify-center">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h2 className="text-xl font-bold text-[#10263D]">{service.title}</h2>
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



                      <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                        <button
                          onClick={() => navigateTo('contact', service.title)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#123B63] hover:bg-[#10263D] text-white text-sm font-bold transition-colors"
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
      {/* PAGE 5: FAQS                                                          */}
      {/* ===================================================================== */}
      {activePage === 'faqs' && (
        <main className="py-14 bg-white">
          <ViewportBreatheSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-[#123B63]">
                Helpful Answers
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10263D] mt-1">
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
                        ? 'border-[#52728C] bg-[#EAF1F6]/30 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                    >
                      <span className="font-bold text-[#10263D] text-base">{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#123B63] shrink-0" />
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
                <div className="w-11 h-11 rounded-xl bg-[#EAF1F6] text-[#123B63] flex items-center justify-center shrink-0">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#10263D]">Have another electrical question?</h3>
                  <p className="text-sm text-slate-600">
                    Call us on 031 464 5099 or email info@stardell.co.za.
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigateTo('contact')}
                className="px-5 py-3 rounded-xl bg-[#123B63] hover:bg-[#10263D] text-white font-bold text-sm shrink-0"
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
              <span className="text-xs font-bold uppercase tracking-wider text-[#123B63]">
                Get In Touch
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10263D] mt-1">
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
                    <div className="w-10 h-10 rounded-xl bg-[#EAF1F6] text-[#123B63] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Telephone
                      </span>
                      <a
                        href="tel:0314645099"
                        className="block text-lg font-extrabold text-[#10263D] hover:text-[#123B63]"
                      >
                        031 464 5099
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF1F6] text-[#123B63] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Email Address
                      </span>
                      <a
                        href="mailto:info@stardell.co.za"
                        className="block text-base font-bold text-[#10263D] hover:text-[#123B63]"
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
                        href={whatsappUrl}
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
                    <div className="w-10 h-10 rounded-xl bg-[#EAF1F6] text-[#123B63] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Location
                      </span>
                      <p className="text-sm font-bold text-[#10263D]">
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
                      <h2 className="text-2xl font-extrabold text-[#10263D]">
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
                        className="px-6 py-3 rounded-xl bg-[#123B63] text-white font-bold text-sm"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleQuoteSubmit} className="space-y-5">
                      <div>
                        <h2 className="text-2xl font-bold text-[#10263D]">Request a Quotation</h2>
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
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none text-sm"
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
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none text-sm"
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
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none text-sm"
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
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none text-sm"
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
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none text-sm bg-white"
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
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none text-sm bg-white"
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
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#123B63] focus:ring-2 focus:ring-[#EAF1F6] outline-none text-sm"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#123B63] hover:bg-[#10263D] text-white font-bold text-base shadow-lg shadow-[#123B63]/20 transition-all"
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
      {/* FOOTER */}
      <footer className="bg-[#10263D] text-[#EAF1F6] border-t-4 border-[#123B63] pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="grid lg:grid-cols-12 border-y border-[#52728C]/35 divide-y divide-blue-900/80 lg:divide-y-0">
            <div className="lg:col-span-4 py-8 lg:py-5 lg:pr-10 lg:border-r lg:border-[#52728C]/35">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border border-[#52728C]/30 bg-white p-1.5 flex items-center justify-center">
                  <StardellEmblemSvg className="w-9 h-9" />
                </div>
                <div>
                  <span className="block font-extrabold text-white text-lg leading-none tracking-tight">
                    STARDELL ELECTRICAL
                  </span>
                  <span className="block text-[11px] text-[#AFC3D4] font-semibold tracking-[0.18em] uppercase mt-1">
                    Electrical Contractors · KZN
                  </span>
                </div>
              </div>
              <p className="mt-6 max-w-sm text-sm text-[#D6E2EC] leading-7">
                Safe, compliant and reliable electrical services for residential and commercial properties.
              </p>
              <div className="mt-7 pt-4 border-t border-[#52728C]/35 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#AFC3D4]">
                <span className="w-1.5 h-1.5 bg-[#52728C]" />
                Safety · Compliance · Reliability
              </div>

              <div className="mt-6 flex items-center gap-4 text-[#D6E2EC]" aria-label="Social media">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#AFC3D4] mr-1">Social</span>
                <span aria-label="Instagram" aria-disabled="true" className="inline-flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span aria-label="Facebook" aria-disabled="true" className="inline-flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                    <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z" />
                  </svg>
                </span>
                <span aria-label="Twitter" aria-disabled="true" className="inline-flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                    <path d="M23.95 4.57a10 10 0 0 1-2.82.77 4.93 4.93 0 0 0 2.16-2.72 9.9 9.9 0 0 1-3.13 1.2 4.92 4.92 0 0 0-8.38 4.48A13.96 13.96 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.56 4.9 4.9 0 0 1-2.23-.62v.06a4.92 4.92 0 0 0 3.95 4.82 4.94 4.94 0 0 1-2.22.08 4.93 4.93 0 0 0 4.6 3.42A9.87 9.87 0 0 1 0 19.54a13.9 13.9 0 0 0 7.55 2.21c9.06 0 14.01-7.5 14.01-14.01 0-.21 0-.42-.01-.64a10 10 0 0 0 2.4-2.53Z" />
                  </svg>
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-[#52728C]/35">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#AFC3D4] mb-3">Industry affiliations</p>
                <div className="flex items-center gap-3">
                  <a href="https://ecasa.co.za/" target="_blank" rel="noreferrer" className="h-11 w-28 bg-white px-2 flex items-center justify-center">
                    <img src="/eca.png" alt="ECA(SA)" className="max-h-full max-w-full object-contain" />
                  </a>
                  <a href="https://elpasa.org.za/" target="_blank" rel="noreferrer" className="h-11 w-28 bg-white px-2 flex items-center justify-center">
                    <img src="/elpa-email-logo.jpg" alt="ELPA" className="max-h-full max-w-full object-contain" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 py-7 lg:py-5 px-0 lg:px-7 lg:border-r lg:border-[#52728C]/35">
              <h3 className="flex items-center justify-between gap-3 text-xs text-[#AFC3D4] font-bold uppercase tracking-[0.18em] pb-3 mb-4 border-b border-[#52728C]/35">
                <span>Explore</span>
                <span className="text-[10px] text-[#52728C] tabular-nums">01</span>
              </h3>
              <ul className="space-y-3 text-sm">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => navigateTo(item.id)}
                      className="text-[#EAF1F6] hover:text-white transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 py-7 lg:py-5 px-0 lg:px-7 lg:border-r lg:border-[#52728C]/35">
              <h3 className="flex items-center justify-between gap-3 text-xs text-[#AFC3D4] font-bold uppercase tracking-[0.18em] pb-3 mb-4 border-b border-[#52728C]/35">
                <span>Electrical Services</span>
                <span className="text-[10px] text-[#52728C] tabular-nums">02</span>
              </h3>
              <ul className="space-y-3 text-sm text-[#EAF1F6]">
                <li>New Solar Equipment Installation</li>
                <li>Inverter &amp; Generator Installation</li>
                <li>Earthing &amp; Lightning Protection</li>
                <li>Wiring, Rewiring &amp; DB Boards</li>
                <li>COC Inspections &amp; Fault Finding</li>
              </ul>
            </div>

            <div className="lg:col-span-3 py-7 lg:py-5 px-0 lg:pl-7">
              <h3 className="flex items-center justify-between gap-3 text-xs text-[#AFC3D4] font-bold uppercase tracking-[0.18em] pb-3 mb-4 border-b border-[#52728C]/35">
                <span>Get in Touch</span>
                <span className="text-[10px] text-[#52728C] tabular-nums">03</span>
              </h3>
              <ul className="text-sm divide-y divide-blue-900/80">
                <li className="flex items-start gap-3 py-3 first:pt-0">
                  <Phone className="w-4 h-4 text-[#AFC3D4] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-[#AFC3D4] uppercase tracking-[0.14em] mb-1">Telephone</span>
                    <a href="tel:0314645099" className="font-semibold text-white hover:underline">
                      031 464 5099
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 py-3">
                  <Mail className="w-4 h-4 text-[#AFC3D4] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-[#AFC3D4] uppercase tracking-[0.14em] mb-1">Email</span>
                    <a href="mailto:info@stardell.co.za" className="text-white hover:underline">
                      info@stardell.co.za
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 py-3 last:pb-0">
                  <MapPin className="w-4 h-4 text-[#AFC3D4] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-[#AFC3D4] uppercase tracking-[0.14em] mb-1">Visit</span>
                    <span className="text-[#EAF1F6] leading-6">
                      Factory 2, 59 Carrick Road<br />
                      Queensburgh, Malvern, 4092<br />
                      <span className="text-[#AFC3D4]">Above Toms Hardware</span>
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#AFC3D4]">
            <p>© {new Date().getFullYear()} Stardell Electrical. All rights reserved.</p>
            <p className="border-l-2 border-[#52728C] pl-3">Safe · Compliant · Reliable</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-3 py-2.5 grid grid-cols-3 gap-2 shadow-2xl">
        <a
          href="tel:0314645099"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 text-[#10263D] font-bold text-xs"
        >
          <Phone className="w-4 h-4 text-[#123B63]" />
          Call
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600" />
          WhatsApp
        </a>
        <button
          onClick={() => navigateTo('contact')}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#123B63] text-white font-bold text-xs"
        >
          Get Quote
        </button>
      </div>
    </div>
  );
}
