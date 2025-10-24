import React from "react";
import morango from "../../public/images/morango.png";
import manga from "../../public/images/manga.png";
import abacaxi from "../../public/images/abacaxi.png";
import pimenta from "../../public/images/pimenta.png";

interface CardData {
  id: number;
  title: string;
  price: string;
  image: string;
  badge?: string;
  features: string[];
}

const cardsData: CardData[] = [
  {
    id: 1,
    title: "Morango c/ Limão Siciliano",
    price: "R$20,00",
    image: morango,
    badge: "Mais Popular",
    features: ["Menos Açúcar", "Aroma e sabor cítrico", "Textura cremosa"],
  },
  {
    id: 2,
    title: "Manga c/ Maracujá",
    price: "R$20,00",
    image: manga,
    features: ["Refrescante e leve", "Combinação tropical", "Textura consistente"],
  },
  {
    id: 3,
    title: "Abacaxi c/ Pimenta",
    price: "R$20,00",
    image: abacaxi,
    features: ["Sabor agridoce", "Toque picante", "Equilíbrio perfeito"],
  },
  {
    id: 4,
    title: "Pimenta Tradicional",
    price: "R$20,00",
    image: pimenta,
    features: ["Picância marcante", "Ideal para carnes", "Sabor autêntico"],
  },
];

const Cards: React.FC = () => {
  const handleBuyClick = () => {
    window.open("https://wa.me/5519989984828", "_blank");
  };

  return (
    <div className="flex flex-wrap justify-center gap-10 py-10">
      {cardsData.map((card) => (
        <div
          key={card.id}
          className="card w-80 md:w-96 bg-base-200 shadow-sm transition-transform hover:scale-105 flex flex-col justify-between"
        >
          <div className="card-body flex flex-col justify-between h-full">
            <div className="h-5">
              {card.badge && (
                <span className="badge badge-xs badge-warning">{card.badge}</span>
              )}
            </div>

            <div className="flex justify-between items-start min-h-[60px]">
              <h2 className="text-2xl font-bold leading-tight">{card.title}</h2>
              <span className="text-xl">{card.price}</span>
            </div>

            <div className="w-full flex justify-center mt-4 mb-4">
              <img
                src={card.image}
                alt={card.title}
                className="w-40 md:w-48 object-contain"
              />
            </div>

            <ul className="mt-2 flex flex-col gap-2 text-xs flex-grow">
              {card.features.map((feature, index) => (
                <li key={index}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-4 me-2 inline-block text-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <button
                onClick={handleBuyClick}
                className="btn btn-secondary btn-block"
              >
                Comprar
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
