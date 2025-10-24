import CardAbout from "./CardAbout";

const About = () => {
  return (
    <div className="mb-30">
      <h1 className="flex mt-20 md:mb-10 items-center justify-center font-extrabold tracking-wider text-4xl md:text-5xl lg:text-6xl">
        Sobre nós
      </h1>
      <div className="flex gap-5 flex-wrap items-center justify-center px-10 mb-10">
        <CardAbout
          title={"Ingredientes Selecionados"}
          content={"Utilizamos frutas frescas, maduras e de procedência confiável, garantindo o sabor e a qualidade de cada colherada."}
        />
        <CardAbout
          title={"Formulações Próprias"}
          content={"Cada receita é desenvolvida com carinho e exclusividade, buscando o equilíbrio ideal entre sabor, textura e aroma."}
        />
        <CardAbout
          title={"Produção Artesanal"}
          content={"Todas as geleias são feitas à mão, em pequenos lotes, com controle rigoroso de qualidade em cada etapa do preparo."}
        />
        <CardAbout
          title={"Compromisso com o Natural"}
          content={"Sem corantes, conservantes ou aditivos artificiais. Só o que é necessário para manter o sabor autêntico e natural."}
        />
      </div>
    </div>
  );
};

export default About;
