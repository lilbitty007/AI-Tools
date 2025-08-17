const Hero = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <img
          className="max-w-sm w-auto h-auto mx-auto mb-6"
          src="/images/Frame.png"
          alt="AI Tools Logo"
        />
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white animate-fade-in-up">
          产品经理的AI工具箱
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-400 animate-fade-in-up animation-delay-300">
          告别画图，不做PPT工程师，专注产品本质
        </p>
        <div className="mt-8 flex justify-center animate-fade-in-up animation-delay-600">
          <a
            href="#"
            className="inline-block px-8 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-300"
          >
            即刻体验
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;