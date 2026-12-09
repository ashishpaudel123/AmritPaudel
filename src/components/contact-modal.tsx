import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { X, Send, CheckCircle } from "lucide-react";
import { services } from "@/lib/utils";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function ContactModal({
  isOpen,
  onClose,
  title = "Get Free Consultation",
}: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
      onClose();
    }, 2800);
  };

  if (!isOpen) return null;

  const inputClass =
    "w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-[#1C1C19] text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E04D1F]/35 focus:border-[#E04D1F] transition-colors";

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative bg-white dark:bg-[#141412] rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-800 w-full max-w-xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-[#141412] border-b border-stone-200 dark:border-stone-800 px-6 py-5 flex items-start justify-between gap-4 z-10">
          <div>
            <p className="font-mono-num text-[11px] uppercase tracking-widest text-[#E04D1F] dark:text-[#F06437] mb-1">
              Free Consultation
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-[#F4F1EA]">
              {title}
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close modal"
            className="text-stone-500 hover:text-stone-900 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Body */}
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                    Full Name *
                  </label>
                  <input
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
                  <label className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                    Email Address *
                  </label>
                  <input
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

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={inputClass}
                    placeholder="+977 98XXXXXXXX"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                    Service Interest
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className={inputClass}
                  >
                    <option value="">Select a service (optional)</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.slug}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className={`${inputClass} resize-none`}
                  placeholder="Describe your marketing goals, current challenges, and timeline..."
                />
              </div>

              <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/80 dark:border-stone-800 p-4 text-xs text-stone-600 dark:text-stone-400 space-y-1">
                <p className="font-semibold text-stone-800 dark:text-stone-200 mb-1">
                  What to expect:
                </p>
                <p>· Free 30-minute strategy discovery call</p>
                <p>· Quick audit of your current channels and creatives</p>
                <p>· Clear scope, timeline, and zero obligation</p>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={
                  isSubmitting ||
                  !formData.name ||
                  !formData.email ||
                  !formData.message
                }
                className="w-full bg-[#1B6B3A] hover:bg-[#15552E] dark:bg-[#238249] dark:hover:bg-[#1B6B3A] text-white h-11 rounded-lg"
              >
                {isSubmitting ? (
                  "Sending Request..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-1.5" />
                    Send Consultation Request
                  </>
                )}
              </Button>
            </form>
          ) : (
            <div className="text-center py-8 space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#1B6B3A]/10 dark:bg-[#38A866]/15 rounded-full">
                <CheckCircle className="w-6 h-6 text-[#1B6B3A] dark:text-[#38A866]" />
              </div>
              <h3 className="text-xl font-semibold text-stone-950 dark:text-[#F4F1EA]">
                Request Received
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-400 max-w-sm mx-auto">
                Thank you for reaching out. I’ll review your goals and get back
                to you within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
