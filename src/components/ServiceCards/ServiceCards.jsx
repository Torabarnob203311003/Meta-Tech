import ServiceCard from "./ServiceCard";

const ServiceCards = ({ cards }) => {
  if (!cards || cards.length === 0) return null;

  return (
    <div className="grid md:grid-cols-3 gap-4 mt-8 md:mt-12">
      {cards.map((card) => (
        <ServiceCard
          key={card.id}
          title={card.title}
          description={card.description}
        />
      ))}
    </div>
  );
};

export default ServiceCards;
