import { useState } from "react";
import Button from "../common/Button";
import ServiceCards from "../ServiceCards/ServiceCards";

const Services = ({ services, serviceCards }) => {
  const [activeId, setActiveId] = useState(services?.[0]?.id);

  if (!services || services.length === 0) return null;

  const activeService = services.find((s) => s.id === activeId) || services[0];

  return (
    <section id="services" className="bg-surface py-12 md:py-16">
      <div className="container-max">
        <div className="grid md:grid-cols-[140px_1fr] gap-6 md:gap-64 items-center">
          {/* Left: number */}
          <div>
            <span className="services-number text-6xl md:text-9xl font-extrabold leading-none text-black">
              {activeService.number}
            </span>
          </div>

          {/* Right: tabs on top, then title/description/button below */}
          <div>
            {/* Tabs row */}
            <div className="mb-6  flex md:mb-8">
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar rounded-lg bg-white p-1 shadow-sm">
                {services.map((service) => {
                  const isActive = service.id === activeService.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setActiveId(service.id)}
                      className={`shrink-0 rounded-xl px-10 py-3.5 text-xl font-semibold transition-colors ${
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
                className="mb-3 text-xl md:text-5xl font-bold text-black"
                style={{ fontFamily: "Bricolage Grotesque" }}
              >
                {activeService.title}
              </h3>
              <p
                className="mb-6 max-w-lg text-2xl text-black/60 md:text-lg"
                style={{ fontFamily: "Manrope" }}
              >
                {activeService.description}
              </p>
              <Button
                href={activeService.cta.href}
                variant="dark"
                className="rounded-full bg-[#161616] px-5 py-2.5 text-md text-white hover:bg-accent   hover:text-black"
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