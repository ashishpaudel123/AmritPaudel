import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Button } from "./ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ModeToggle } from "./mode-toggle";
import { useContactModal } from "../hooks/use-contact-modal";

export function Header() {
  const { openModal } = useContactModal();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: string
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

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

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
      window.scrollTo(0, 0);
    }
  };

  const marketingServices = [
    { name: "Graphics Design", section: "services" },
    { name: "Meta Ads", section: "services" },
    { name: "Social Media Marketing", section: "services" },
    { name: "SEO Optimization", section: "services" },
    { name: "Content Strategy & Writing", section: "services" },
  ];

  const consultingServices = [
    { name: "Digital Growth Package", section: "services" },
    { name: "Strategic Consultation", section: "services" },
    { name: "Analytics & Reporting", section: "services" },
  ];

  const navLinkClass =
    "inline-flex h-9 items-center px-3 py-2 text-sm font-medium text-stone-600 dark:text-stone-300 transition-colors hover:text-stone-950 dark:hover:text-white focus:outline-none";

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] w-full border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF8F5]/95 dark:bg-[#0F0F0E]/95 backdrop-blur-md">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Lockup */}
          <a
            href="/"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-2.5 flex-shrink-0 group"
          >
            <img
              src="/favicon.png"
              alt="Amritya mark"
              className="w-7 h-7 object-contain"
            />
            <div className="leading-none">
              <span className="block text-lg font-bold tracking-[-0.03em] text-[#E04D1F] dark:text-[#F06437]">
                Amritya
              </span>
              <span className="block text-[10px] font-medium tracking-[0.06em] uppercase text-stone-600 dark:text-stone-400 mt-0.5">
                Digital Marketing
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center justify-center">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                <NavigationMenuItem>
                  <NavigationMenuLink
                    className={navLinkClass}
                    href="/"
                    onClick={handleHomeClick}
                  >
                    Home
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    className={navLinkClass}
                    href="/#about"
                    onClick={(e) => handleSectionClick(e, "about")}
                  >
                    About
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white px-3 font-medium">
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[520px] grid-cols-2 gap-6 p-5 bg-white dark:bg-[#171715]">
                      <div>
                        <p className="mb-2.5 px-2 text-xs font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500">
                          Marketing & Design
                        </p>
                        <ul className="space-y-0.5">
                          {marketingServices.map((service) => (
                            <li key={service.name}>
                              <NavigationMenuLink
                                className="block select-none rounded-md px-2.5 py-2 text-sm font-medium text-stone-700 dark:text-stone-200 transition-colors hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-[#1B6B3A] dark:hover:text-[#38A866]"
                                href={`/#${service.section}`}
                                onClick={(e) =>
                                  handleSectionClick(e, service.section)
                                }
                              >
                                {service.name}
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="border-l border-stone-200 dark:border-stone-800 pl-5">
                        <p className="mb-2.5 px-2 text-xs font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500">
                          Advisory & Growth
                        </p>
                        <ul className="space-y-0.5">
                          {consultingServices.map((service) => (
                            <li key={service.name}>
                              <NavigationMenuLink
                                className="block select-none rounded-md px-2.5 py-2 text-sm font-medium text-stone-700 dark:text-stone-200 transition-colors hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-[#1B6B3A] dark:hover:text-[#38A866]"
                                href={`/#${service.section}`}
                                onClick={(e) =>
                                  handleSectionClick(e, service.section)
                                }
                              >
                                {service.name}
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    className={navLinkClass}
                    href="/#portfolio"
                    onClick={(e) => handleSectionClick(e, "portfolio")}
                  >
                    Work
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    className={navLinkClass}
                    href="/#testimonials"
                    onClick={(e) => handleSectionClick(e, "testimonials")}
                  >
                    Testimonials
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    className={navLinkClass}
                    href="/#blog"
                    onClick={(e) => handleSectionClick(e, "blog")}
                  >
                    Journal
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    className={navLinkClass}
                    href="/#contact"
                    onClick={(e) => handleSectionClick(e, "contact")}
                  >
                    Contact
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right Actions */}
          <div className="flex items-center flex-shrink-0 gap-2">
            <ModeToggle />
            <Button
              onClick={() => openModal("Get Free Consultation")}
              className="hidden xl:inline-flex bg-[#1B6B3A] hover:bg-[#15552E] dark:bg-[#238249] dark:hover:bg-[#1B6B3A] text-white h-9 px-4 text-sm font-medium rounded-lg"
            >
              Get Free Consultation
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden h-9 w-9 border border-stone-200/80 dark:border-stone-800"
              onClick={() => window.open("tel:+9779865846429", "_self")}
              title="Call +977 9865846429"
              aria-label="Call now"
            >
              <Phone className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden h-9 w-9 border border-stone-200/80 dark:border-stone-800"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden border-t border-stone-200 dark:border-stone-800 bg-[#FAF8F5] dark:bg-[#0F0F0E]">
          <div className="max-w-[1360px] mx-auto px-5 py-4 space-y-1">
            <a
              href="/"
              onClick={handleHomeClick}
              className="block px-3 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 rounded-lg transition-colors"
            >
              Home
            </a>
            <a
              href="/#about"
              onClick={(e) => handleSectionClick(e, "about")}
              className="block px-3 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 rounded-lg transition-colors"
            >
              About
            </a>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 rounded-lg transition-colors">
                Services
                <ChevronDown className="h-4 w-4 text-stone-500" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-60 bg-white dark:bg-[#171715] border-stone-200 dark:border-stone-800"
              >
                <div className="px-2 py-1.5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-stone-400 mb-1 px-2">
                    Marketing & Design
                  </p>
                  {marketingServices.map((service) => (
                    <DropdownMenuItem key={service.name} asChild>
                      <a
                        href={`/#${service.section}`}
                        onClick={(e) => handleSectionClick(e, service.section)}
                        className="text-sm"
                      >
                        {service.name}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </div>
                <div className="px-2 py-1.5 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-stone-400 mb-1 px-2">
                    Advisory & Growth
                  </p>
                  {consultingServices.map((service) => (
                    <DropdownMenuItem key={service.name} asChild>
                      <a
                        href={`/#${service.section}`}
                        onClick={(e) => handleSectionClick(e, service.section)}
                        className="text-sm"
                      >
                        {service.name}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <a
              href="/#portfolio"
              onClick={(e) => handleSectionClick(e, "portfolio")}
              className="block px-3 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 rounded-lg transition-colors"
            >
              Work
            </a>
            <a
              href="/#testimonials"
              onClick={(e) => handleSectionClick(e, "testimonials")}
              className="block px-3 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 rounded-lg transition-colors"
            >
              Testimonials
            </a>
            <a
              href="/#blog"
              onClick={(e) => handleSectionClick(e, "blog")}
              className="block px-3 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 rounded-lg transition-colors"
            >
              Journal
            </a>
            <a
              href="/#contact"
              onClick={(e) => handleSectionClick(e, "contact")}
              className="block px-3 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 rounded-lg transition-colors"
            >
              Contact
            </a>

            <div className="pt-3 mt-2 border-t border-stone-200 dark:border-stone-800">
              <Button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openModal("Get Free Consultation");
                }}
                className="w-full bg-[#1B6B3A] hover:bg-[#15552E] text-white"
              >
                Get Free Consultation
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
