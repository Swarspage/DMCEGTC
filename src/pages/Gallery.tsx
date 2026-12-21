import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Gallery } from "@/components/Gallery";
import { Reveal } from "@/components/Reveal";
import { ReviewBadge } from "@/components/ReviewBadge";
import { Button } from "@/components/ui/button";
import {
  Archive,
  ArrowRight,
  Award,
  Calendar,
  Cpu,
  Medal,
  Radio,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  editionOrder,
  galleryByYear,
  type Achiever,
  type EditionYear,
} from "@/data/gallery";

const AchieverCard = ({ achiever }: { achiever: Achiever }) => {
  const getRankStyles = () => {
    switch (achiever.rank) {
      case "Winner":
        return {
          icon: Trophy,
          iconColor: "text-amber-500",
          bgColor: "bg-gradient-to-br from-amber-50 to-white border-amber-200",
          badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
        };
      case "1st Runner Up":
        return {
          icon: Medal,
          iconColor: "text-slate-400",
          bgColor: "bg-gradient-to-br from-slate-50 to-white border-slate-200",
          badgeColor: "bg-slate-100 text-slate-700 border-slate-200",
        };
      case "2nd Runner Up":
        return {
          icon: Award,
          iconColor: "text-amber-700/80",
          bgColor:
            "bg-gradient-to-br from-orange-50/40 to-white border-orange-200/60",
          badgeColor: "bg-orange-100/60 text-orange-800 border-orange-200/50",
        };
    }
  };

  const styles = getRankStyles();
  const Icon = styles.icon;

  return (
    <div
      className={`relative p-5 sm:p-6 rounded-3xl border shadow-sm flex flex-col sm:flex-row items-start gap-4 transition-all duration-300 hover:shadow-md w-full ${styles.bgColor}`}
    >
      <div
        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white border flex items-center justify-center shrink-0 shadow-sm ${styles.iconColor}`}
      >
        <Icon size={22} />
      </div>
      <div className="space-y-1.5 min-w-0 flex-1">
        <span
          className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border ${styles.badgeColor}`}
        >
          {achiever.rank}
        </span>
        <h4 className="text-sm sm:text-base font-black text-navy leading-normal break-words">
          {achiever.name}
        </h4>
        <p className="text-xs text-slate-500 font-semibold italic break-words">
          {achiever.affiliation}
        </p>
        <div className="pt-2 border-t border-slate-100/60 mt-2">
          <p className="text-[9px] sm:text-[10px] font-bold text-primary uppercase tracking-widest">
            {achiever.paperId}
          </p>
          <p className="text-xs sm:text-[13px] text-slate-600 font-bold leading-normal mt-1 break-words">
            {achiever.paperTitle}
          </p>
        </div>
      </div>
    </div>
  );
};

const GalleryPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const yearParam = searchParams.get("year");
  const activeYear: EditionYear = yearParam === "2026" ? "2026" : "2027";
  const activeData = galleryByYear[activeYear];

  const handleSelectYear = (year: EditionYear) => {
    setSearchParams({ year }, { replace: true });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-primary-foreground py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy/20 pointer-events-none" />
        <div className="container relative z-10 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <Reveal delay={100}>
              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold">
                Conference Gallery
              </h1>
            </Reveal>
            <Reveal delay={250}>
              <p className="text-sm sm:text-base md:text-lg text-primary-foreground/90 font-medium max-w-2xl mx-auto tracking-tight">
                Browse conference highlights, moments, and Best Paper Award
                achievers by edition year.
              </p>
            </Reveal>
            <div className="flex justify-center pt-1">
              <ReviewBadge label="Redesigned: 2026 Archive vs. 2027 Upcoming — Confirm with Faculty" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Layout: Left Edition Column + Right Content */}
      <section className="py-12 sm:py-16 bg-slate-50/70 min-h-[60vh]">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 max-w-7xl mx-auto items-start">
            {/* Left Sidebar Rail (Horizontal tabs on mobile, vertical sticky column on lg+) */}
            <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
              <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-2 mb-3">
                  Select Edition
                </p>
                <nav
                  aria-label="Gallery editions"
                  className="grid grid-cols-2 lg:grid-cols-1 gap-2.5"
                >
                  {editionOrder.map((year) => {
                    const data = galleryByYear[year];
                    const isActive = activeYear === year;
                    const Icon = year === "2027" ? Sparkles : Archive;

                    return (
                      <button
                        key={year}
                        type="button"
                        onClick={() => handleSelectYear(year)}
                        aria-pressed={isActive}
                        className={`w-full text-left rounded-2xl p-3.5 sm:p-4 border transition-all duration-300 flex items-start gap-3 ${
                          isActive
                            ? "bg-navy text-white border-navy shadow-lg shadow-navy/15"
                            : "bg-slate-50/70 text-navy border-slate-200 hover:bg-white hover:border-primary/30"
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            isActive
                              ? "bg-[#FFD700] text-navy"
                              : "bg-white text-primary border border-slate-200"
                          }`}
                        >
                          <Icon size={16} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-heading text-lg font-black leading-none">
                              {year}
                            </span>
                            <span
                              className={`hidden sm:inline-block text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                isActive
                                  ? "bg-white/15 text-[#FFD700]"
                                  : "bg-slate-200/70 text-slate-600"
                              }`}
                            >
                              {data.status}
                            </span>
                          </div>
                          <p
                            className={`text-[11px] font-semibold mt-1 truncate ${
                              isActive ? "text-white/70" : "text-slate-500"
                            }`}
                          >
                            {data.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-4 pt-4 border-t border-slate-100 px-2 hidden lg:block">
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Past 2026 photos and award winners are preserved under the{" "}
                    <span className="font-bold text-navy">2026</span> archive so
                    2027 remains clean until the event concludes.
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Content Area */}
            <div className="lg:col-span-9 space-y-12 min-w-0">
              {/* Edition Header */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary">
                    <Calendar size={12} />
                    {activeData.label} • {activeData.status}
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy mb-2">
                  DMCE-GTC {activeData.year} Gallery &amp; Highlights
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                  {activeData.summary}
                </p>
              </div>

              {/* Achievers Section */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-navy">
                    {activeData.achieverTitle}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium mt-1">
                    {activeData.achieverSubtitle}
                  </p>
                </div>

                {activeData.achieverGroups.length > 0 ? (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {activeData.achieverGroups.map((group) => {
                      const TrackIcon =
                        group.accent === "primary" ? Cpu : Radio;
                      const accentBg =
                        group.accent === "primary"
                          ? "bg-primary/10 text-primary"
                          : "bg-secondary/10 text-secondary";
                      const badgeText =
                        group.accent === "primary"
                          ? "text-primary"
                          : "text-secondary";

                      return (
                        <div
                          key={group.badge}
                          className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-5 shadow-sm"
                        >
                          <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accentBg}`}
                            >
                              <TrackIcon size={20} />
                            </div>
                            <div className="min-w-0">
                              <span
                                className={`text-[10px] font-black uppercase tracking-widest ${badgeText}`}
                              >
                                {group.badge}
                              </span>
                              <h4 className="font-heading text-base sm:text-lg font-bold text-navy leading-snug">
                                {group.title}
                              </h4>
                            </div>
                          </div>
                          <div className="grid gap-4">
                            {group.achievers.map((achiever, i) => (
                              <AchieverCard key={i} achiever={achiever} />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-8 sm:p-10 text-center space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                      <Trophy size={24} />
                    </div>
                    <h4 className="font-heading text-lg sm:text-xl font-bold text-navy">
                      2027 Award Winners Coming Soon
                    </h4>
                    <p className="text-sm text-slate-500 max-w-md mx-auto font-medium leading-relaxed">
                      Main Track winners and event photos for DMCE-GTC 2027 will
                      be uploaded here after the conference concludes.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => handleSelectYear("2026")}
                      className="rounded-full font-black text-[10px] uppercase tracking-widest px-6 border-slate-300"
                    >
                      View 2026 Archive
                      <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Media Highlights */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-navy">
                    Media Highlights
                  </h3>
                  <p className="text-sm text-slate-500 font-medium mt-1">
                    {activeYear === "2027"
                      ? "Official DMCE-GTC 2027 promotional material (more photos to be added post-event)."
                      : "Glimpses of DMCE-GTC 2026 sessions, committee moments, and award presentations."}
                  </p>
                </div>

                <Gallery items={activeData.items} edition={activeYear} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GalleryPage;
