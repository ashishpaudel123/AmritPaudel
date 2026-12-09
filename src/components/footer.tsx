import { useNavigate, useLocation } from "react-router-dom";
import { services } from "@/lib/utils";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const location = useLocation();

  const quickLinks = [
    { name: "About", section: "about" },
    { name: "Services", section: "services" },
    { name: "Portfolio", section: "portfolio" },
    { name: "Testimonials", section: "testimonials" },
    { name: "Journal", section: "blog" },
    { name: "Contact", section: "contact" },
  ];

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: string
  ) => {
    e.preventDefault();
    if (location.pathname === "/") {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(section)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#141412] text-[#F4F1EA] border-t border-stone-800">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-12 md:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Contact */}
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2.5"
            >
              <img
                src="/favicon.png"
                alt="Amritya mark"
                className="w-7 h-7 object-contain"
              />
              <div className="leading-none">
                <span className="block text-lg font-bold tracking-[-0.03em] text-[#F06437]">
                  Amritya
                </span>
                <span className="block text-[10px] font-medium tracking-[0.06em] uppercase text-stone-400 mt-0.5">
                  Digital Marketing
                </span>
              </div>
            </a>

            <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
              Digital marketing consultancy and visual design studio helping
              businesses turn consistent strategy into measurable growth.
            </p>

            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:paudelamrit2060@gmail.com"
                className="flex items-center gap-2.5 text-stone-300 hover:text-[#38A866] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#38A866] flex-shrink-0" />
                <span className="break-all">paudelamrit2060@gmail.com</span>
              </a>
              <a
                href="tel:+9779865846429"
                className="flex items-center gap-2.5 text-stone-300 hover:text-[#38A866] transition-colors font-mono-num"
              >
                <Phone className="w-4 h-4 text-[#38A866] flex-shrink-0" />
                <span>+977 9865846429</span>
              </a>
              <a
                href="https://maps.app.goo.gl/icKGjmbH3DqCEVqRA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-stone-300 hover:text-[#38A866] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#38A866] flex-shrink-0" />
                <span>New Baneshwor, Kathmandu 44600, Nepal</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 min-w-0">
            <h4 className="font-mono-num text-xs uppercase tracking-widest text-stone-400 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="/#services"
                    onClick={(e) => handleSectionClick(e, "services")}
                    className="text-stone-300 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 min-w-0">
            <h4 className="font-mono-num text-xs uppercase tracking-widest text-stone-400 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={`/#${link.section}`}
                    onClick={(e) => handleSectionClick(e, link.section)}
                    className="text-stone-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2 min-w-0 space-y-4">
            <h4 className="font-mono-num text-xs uppercase tracking-widest text-stone-400">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/amrit-paudel-9105722b0/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-800 bg-[#1C1C19] text-stone-300 hover:border-stone-600 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-5 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-400">
          <p>
            © {currentYear} Amritya · Designed & Developed by Ashish Paudel
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-stone-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
