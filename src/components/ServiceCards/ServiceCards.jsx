import ServiceCard from "./ServiceCard";

const ServiceCards = ({ cards }) => {
  if (!cards || cards.length === 0) return null;

  return (
    <>
      {/* Mobile: horizontal scroller with snap and clickable cards */}
      <div className="md:hidden -mx-8 mt-6">
        <div className="flex gap-4 px-8 overflow-x-auto no-scrollbar snap-x snap-mandatory">
          {cards.map((card) => (
            <div key={card.id} className="snap-start flex-shrink-0 w-[84%] sm:w-[60%]">
              <a href={`#service-${card.id}`}>
                <ServiceCard key={card.id} title={card.title} description={card.description} id={`service-${card.id}`} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop / Tablet: grid */}
      <div className="hidden md:grid md:grid-cols-3 gap-4 mt-6 md:mt-12">
        {cards.map((card) => (
          <ServiceCard key={card.id} title={card.title} description={card.description} id={`service-${card.id}`} />
        ))}
      </div>
    </>
  );
};

export default ServiceCards;
