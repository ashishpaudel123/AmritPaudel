import { useState } from "react";
import { Button } from "./ui/button";
import { Send, CheckCircle, Mail, Phone, MapPin } from "lucide-react";
import { services } from "@/lib/utils";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    service: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        contact: "",
        service: "",
        message: "",
      });
    }, 3500);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const inputClass =
    "w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-[#1C1C19] text-stone-900 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-[#1B6B3A]/35 focus:border-[#1B6B3A] transition-colors";

  return (
    <section
      id="contact"
      className="py-14 md:py-20 bg-[#FAF8F5] dark:bg-[#0F0F0E] border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Editorial Contact Info */}
          <div className="lg:col-span-5 min-w-0 space-y-7">
            <div className="space-y-3.5">
              <p className="font-mono-num text-xs uppercase tracking-widest text-[#1B6B3A] dark:text-[#38A866]">
                06 / Get in Touch
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-stone-950 dark:text-[#F4F1EA]">
                Ready to grow your{" "}
                <span className="font-serif-display italic font-normal text-[#1B6B3A] dark:text-[#38A866]">
                  digital presence?
                </span>
              </h2>
              <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed max-w-[48ch]">
                Share a bit about your business, goals, and timeline. I reply
                to every inquiry within 24 hours with practical next steps.
              </p>
            </div>

            <div className="divide-y divide-stone-200/80 dark:divide-stone-800 border-y border-stone-200/80 dark:border-stone-800">
              <a
                href="mailto:paudelamrit2060@gmail.com"
                className="py-4 flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-600 dark:text-stone-400 group-hover:text-[#1B6B3A] transition-colors flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-stone-500 dark:text-stone-400 block">
                    Email
                  </span>
                  <span className="text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#1B6B3A] transition-colors break-all">
                    paudelamrit2060@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="tel:+9779865846429"
                className="py-4 flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-600 dark:text-stone-400 group-hover:text-[#1B6B3A] transition-colors flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-stone-500 dark:text-stone-400 block">
                    Phone / WhatsApp
                  </span>
                  <span className="text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#1B6B3A] transition-colors font-mono-num">
                    +977 9865846429
                  </span>
                </div>
              </a>

              <a
                href="https://maps.app.goo.gl/icKGjmbH3DqCEVqRA"
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-600 dark:text-stone-400 group-hover:text-[#1B6B3A] transition-colors flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-stone-500 dark:text-stone-400 block">
                    Location
                  </span>
                  <span className="text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#1B6B3A] transition-colors">
                    New Baneshwor, Kathmandu 44600, Nepal
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7 min-w-0 bg-white dark:bg-[#141412] rounded-2xl p-6 sm:p-9 border border-stone-200/90 dark:border-stone-800">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={inputClass}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={inputClass}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="contact"
                      value={formData.contact}
                      onChange={handleInputChange}
                      className={inputClass}
                      placeholder="+977 98XXXXXXXX"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className={inputClass}
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.slug}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className={`${inputClass} resize-none`}
                    placeholder="Tell me about your business goals, current challenges, and what success looks like..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#1B6B3A] hover:bg-[#15552E] dark:bg-[#238249] dark:hover:bg-[#1B6B3A] text-white h-12 text-sm sm:text-base font-medium rounded-lg"
                >
                  Send Message
                  <Send className="w-4 h-4 ml-1.5" />
                </Button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#1B6B3A]/10 dark:bg-[#38A866]/15 rounded-full">
                  <CheckCircle className="w-6 h-6 text-[#1B6B3A] dark:text-[#38A866]" />
                </div>
                <h3 className="text-xl font-semibold text-stone-950 dark:text-[#F4F1EA]">
                  Message Sent
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
                  Thank you for reaching out. I’ll review your note and get back
                  to you within 24 hours.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
