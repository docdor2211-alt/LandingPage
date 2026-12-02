import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import { ChevronLeft, ChevronRight, Percent } from "lucide-react";

import "swiper/css";

import { healthHighlights } from "./highlightsData";
import HighlightCard from "./HighlightCard";

const HealthHighlights = ({ isDarkMode, onOpenCarePlan }) => {
  const [swiperRef, setSwiperRef] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="health-packages"
      className={`scroll-mt-20 border-t py-16 sm:py-20 transition-colors duration-300 ${
        isDarkMode
          ? "border-slate-800/80 bg-[#060B17]"
          : "border-slate-200/80 bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                isDarkMode
                  ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                  : "border-sky-200 bg-sky-50 text-sky-700"
              }`}
            >
              <Percent size={13} className="shrink-0 text-sky-600 dark:text-sky-400" />
              <span>Best Care Offers</span>
            </span>

            <h2
              className={`mt-3.5 text-3xl font-extrabold tracking-tight sm:text-4xl ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Explore Deals, Diagnostics &amp; Care Packages
            </h2>

            <p
              className={`mt-3 max-w-xl text-base leading-relaxed ${
                isDarkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Save on first-time consultations, doorstep NABL diagnostics, authentic medicines,
              and family health plans.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span
              className={`text-xs font-semibold tabular-nums ${
                isDarkMode ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(healthHighlights.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef?.slidePrev()}
                aria-label="Previous offer"
                className={`flex h-10 w-10 items-center justify-center rounded-xl border transition cursor-pointer ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-500/50 hover:text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 shadow-2xs"
                }`}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef?.slideNext()}
                aria-label="Next offer"
                className={`flex h-10 w-10 items-center justify-center rounded-xl border transition cursor-pointer ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-500/50 hover:text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 shadow-2xs"
                }`}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <Swiper
          onSwiper={setSwiperRef}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          modules={[Autoplay, Keyboard, A11y]}
          keyboard={{ enabled: true }}
          spaceBetween={24}
          autoplay={{
            delay: 4600,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 2 },
          }}
        >
          {healthHighlights.map((item) => (
            <SwiperSlide key={item.id}>
              <HighlightCard
                {...item}
                isDarkMode={isDarkMode}
                onOpenCarePlan={onOpenCarePlan}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Slide Progress Bars */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {healthHighlights.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`View offer ${idx + 1}: ${item.title}`}
                onClick={() => swiperRef?.slideToLoop(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? "w-8 bg-sky-600 dark:bg-sky-400"
                    : isDarkMode
                      ? "w-3 bg-slate-700 hover:bg-slate-600"
                      : "w-3 bg-slate-200 hover:bg-slate-300"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HealthHighlights;
