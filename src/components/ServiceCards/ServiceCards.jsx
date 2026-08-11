import ServiceCard from "./ServiceCard";

const ServiceCards = ({ cards }) => {
  if (!cards || cards.length === 0) return null;

  return (
    <div className="grid md:grid-cols-3 gap-6 mt-16 md:mt-20">
      {cards.map((card) => (
        <ServiceCard
          key={card.id}
          title={card.title}
          description={card.description}
          highlight={card.mobileHighlight}
        />
      ))}
    </div>
  );
};

export default ServiceCards;
