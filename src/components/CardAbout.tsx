import React from "react";
import logoRedondo from "../../public/images/logoRedondo.png"

interface CardAboutProps {
    title: string;
    content: string;
}

const CardAbout: React.FC<CardAboutProps> = ({ title, content}) => {
  return (
      <div className="card card-border bg-base-100 w-96">
        <img
            src={logoRedondo}
            alt="Lucas illustration"
            className="w-10 md:w-10 lg:w-15 ml-5 mt-5 object-contain"
          />
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p className="font-semibold text-amber-100">
            {content}
          </p>
        </div>
      </div>
  );
};

export default CardAbout;
