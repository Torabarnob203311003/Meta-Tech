import { useState } from "react";
import Button from "../common/Button";
import ServiceCards from "../ServiceCards/ServiceCards";

const Services = ({ services, serviceCards }) => {
  const [activeId, setActiveId] = useState(services?.[0]?.id);

  if (!services || services.length === 0) return null;

  const activeService = services.find((s) => s.id === activeId) || services[0];

  return (
    <section id="services" className="bg-surface py-10 sm:py-12 md:py-14 lg:py-16">
      <div className="container-max">
        <div className="grid grid-cols-1 md:grid-cols-[100px_1fr] lg:grid-cols-[120px_1fr] xl:grid-cols-[140px_1fr] gap-6 sm:gap-8 md:gap-16 lg:gap-32 xl:gap-64 items-start md:items-center">
          {/* Left: number */}
          <div>
            <span className="services-number text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold leading-none text-black">
              {activeService.number}
            </span>
          </div>

          {/* Right: tabs on top, then title/description/button below */}
          <div>
            {/* Tabs row */}
            <div className="mb-5 sm:mb-6 md:mb-7 lg:mb-8 flex">
              <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar rounded-lg bg-white px-2 py-1 sm:px-3 md:px-4 shadow-sm max-w-full">
                {services.map((service) => {
                  const isActive = service.id === activeService.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setActiveId(service.id)}
                      className={`shrink-0 rounded-xl px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm md:px-6 md:py-2.5 md:text-base lg:px-8 lg:py-3 lg:text-lg xl:px-10 xl:py-3.5 xl:text-xl font-semibold transition-colors ${
                        isActive
                          ? "bg-black text-accent"
                          : "bg-transparent text-black/70 hover:text-black"
                      }`}
                    >
                      {service.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title, description, button */}
            <div>
              <h3
                className="mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-black"
                style={{ fontFamily: "Bricolage Grotesque" }}
              >
                {activeService.title}
              </h3>
              <p
                className="mb-6 max-w-full sm:max-w-md md:max-w-sm lg:max-w-md xl:max-w-sm text-sm sm:text-base md:text-md lg:text-lg text-black/60"
                style={{ fontFamily: "Manrope" }}
              >
                {activeService.description}
              </p>
              <Button
                href={activeService.cta.href}
                variant="dark"
                className="w-full sm:w-auto rounded-full bg-[#161616] px-4 py-3 sm:px-5 sm:py-3 md:px-6 md:py-3 text-sm md:text-md text-white hover:bg-accent hover:text-black"
              >
                {activeService.cta.label}
              </Button>
            </div>
          </div>
        </div>

        <ServiceCards cards={serviceCards} />
      </div>
    </section>
  );
};

export default Services;