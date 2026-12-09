import { ArrowUpRight } from "lucide-react";

export function CollabSection() {
  const companies = [
    {
      name: "VizaNation",
      role: "Social Media & Ads",
      logo: "collab/vnation.png",
      url: "https://www.facebook.com/profile.php?id=61571326718352",
    },
    {
      name: "getjobnepal.com",
      role: "Recruitment Creatives",
      logo: "collab/getjob.png",
      url: "https://www.facebook.com/getjobnep",
    },
    {
      name: "VizaNation Dhangadhi",
      role: "Consultancy Campaigns",
      logo: "collab/vnation-dhangadhi.png",
      url: "https://www.facebook.com/profile.php?id=61574117789962",
    },
  ];

  return (
    <section className="py-14 md:py-16 bg-[#F4EFE8] dark:bg-[#171715] border-y border-stone-200/80 dark:border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          data-aos="fade-up"
        >
          <div className="lg:max-w-xs space-y-1.5">
            <p className="font-mono-num text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Collaborations
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-[#F4F1EA]">
              Brands & teams I’ve worked with
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 flex-1 lg:max-w-3xl">
            {companies.map((company) => (
              <a
                key={company.name}
                href={company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl bg-white dark:bg-[#1E1E1B] border border-stone-200/90 dark:border-stone-800 px-4 py-3.5 transition-colors hover:border-stone-400 dark:hover:border-stone-600"
              >
                <div className="w-12 h-12 rounded-lg bg-[#FAF8F5] border border-stone-200/80 flex-shrink-0 flex items-center justify-center p-1.5 overflow-hidden">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {company.name}
                    </p>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] flex-shrink-0 transition-colors" />
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                    {company.role}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
