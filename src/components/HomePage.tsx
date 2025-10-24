import homePage from "../../public/images/homePage.png";

const HomePage = () => {
  const handleBuyClick = () => {
    window.open("https://wa.me/5519989984828", "_blank");
  };

  return (
    <section
      id="home"
      className="flex items-center justify-center bg-base-100 px-15"
    >
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full max-w-[1280px] mx-auto mb-20 mt-20 gap-8 md:gap-4">
        {/* Text Section */}
        <div className="text-center md:text-left md:w-1/2 space-y-4">
          <p className="text-3xl  text-base-content/70 max-w-md mx-auto md:mx-0 lg:text-4xl font-sans tracking-wider">
            Experimente
          </p>
          <h1 className="text-5xl lg:text-7xl  font-extrabold tracking-wider leading-tight">
            A Melhor Geléia da Região
          </h1>
          <p className="text-3xl lg:text-3xl leading-snug text-base-content/70 max-w-md mx-auto md:mx-0 font-sans tracking-wider">
            Sabores extraordinários com produtos selecionados
          </p>
          <div className="flex justify-center md:justify-start gap-4 pt-4">
            <button onClick={handleBuyClick} className="btn btn-success btn-lg">Comprar Agora</button>
          </div>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
          <img
            src={homePage}
            alt="Lucas illustration"
            className="w-xs  md:w-lg lg:w-lg object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default HomePage;
