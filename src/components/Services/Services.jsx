import { useState } from "react";
import Button from "../common/Button";
import ServiceCards from "../ServiceCards/ServiceCards";

const Services = ({ services, serviceCards }) => {
  const [activeId, setActiveId] = useState(services?.[0]?.id);

  if (!services || services.length === 0) return null;

  const activeService = services.find((s) => s.id === activeId) || services[0];

  return (
    <section id="services" className="bg-surface py-16 md:py-24">
      <div className="container-max">
        {/* Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 mb-12 md:mb-16 md:justify-center">
          {services.map((service) => {
            const isActive = service.id === activeService.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-black text-accent"
                    : "bg-white text-black/70 hover:bg-black/5"
                }`}
              >
                {service.tab}
              </button>
            );
          })}
        </div>

        {/* Active service content */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
          <span className="text-[6rem] md:text-[9rem] leading-none font-bold text-black/10">
            {activeService.number}
          </span>
          <div>
            <h3 className="text-2xl md:text-4xl font-semibold mb-4">
              {activeService.title}
            </h3>
            <p className="text-black/60 text-base md:text-lg mb-8 max-w-xl">
              {activeService.description}
            </p>
            <Button href={activeService.cta.href} variant="dark">
              {activeService.cta.label}
            </Button>
          </div>
        </div>

        <ServiceCards cards={serviceCards} />
      </div>
    </section>
  );
};

export default Services;
